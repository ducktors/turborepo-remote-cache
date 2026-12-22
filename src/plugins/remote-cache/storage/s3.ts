import { PassThrough, pipeline, Readable, Writable } from 'node:stream'
import {
  GetObjectCommand,
  HeadObjectCommand,
  S3Client,
  type S3ClientConfig,
} from '@aws-sdk/client-s3'
import { Upload } from '@aws-sdk/lib-storage'
import { parseArtifactSize } from './artifact-size.js'
import { ArtifactNotFoundError, type StorageProvider } from './index.js'

export interface S3Options {
  accessKey?: string
  secretKey?: string
  region?: string
  endpoint?: string
  bucket: string
  maxSockets?: number
  s3OptionsPassthrough?: S3ClientConfig
}

/**
 * Whether an S3 SDK error should be treated as a cache miss (the object isn't
 * available) rather than a real backend failure (throttling, network, 5xx).
 *
 * A missing object normally surfaces as 404 (`NotFound` for HeadObject,
 * `NoSuchKey` for GetObject). However, S3 returns **403** for a missing object
 * when the caller's IAM policy lacks `s3:ListBucket` — a common least-privilege
 * setup where only `GetObject`/`PutObject` are granted. In that configuration
 * every cache miss is a 403, so 403 must be treated as a miss too; otherwise
 * every miss would become a 5xx.
 *
 * Everything else — 5xx, throttling (`SlowDown`), timeouts, connection errors —
 * is a genuine backend failure and must NOT be masked as a miss, so it surfaces
 * as a 5xx instead of silently degrading the cache hit rate.
 *
 * Trade-off: because 403 is treated as a miss, a genuine auth failure (invalid
 * or expired credentials, a signature error, or a bucket policy that denies
 * access) is also reported as a cache miss rather than surfacing as an error.
 * This is deliberate — it keeps the common least-privilege setup working — but
 * it means a 404 from this server does not strictly guarantee the object is
 * absent; a persistent collapse in hit rate can indicate an auth problem.
 */
export function isCacheMissError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false
  }
  const err = error as {
    name?: string
    Code?: string
    $metadata?: { httpStatusCode?: number }
  }
  const statusCode = err.$metadata?.httpStatusCode
  return (
    err.name === 'NotFound' ||
    err.name === 'NoSuchKey' ||
    err.Code === 'NoSuchKey' ||
    statusCode === 404 ||
    statusCode === 403
  )
}

// AWS_ envs are default for aws-sdk
export function createS3({
  accessKey = process.env.S3_ACCESS_KEY,
  secretKey = process.env.S3_SECRET_KEY,
  bucket,
  region = process.env.S3_REGION,
  endpoint,
  maxSockets,
  s3OptionsPassthrough = {},
}: S3Options): StorageProvider {
  if (!bucket) {
    throw new Error(
      'S3 bucket is required; please set the STORAGE_PATH environment variable to the bucket name',
    )
  }

  const client = new S3Client({
    credentials:
      accessKey && secretKey
        ? {
            accessKeyId: accessKey,
            secretAccessKey: secretKey,
          }
        : undefined,
    region,
    endpoint,
    ...(maxSockets
      ? {
          requestHandler: {
            httpsAgent: { maxSockets },
          },
        }
      : {}),
    ...(process.env.NODE_ENV === 'test'
      ? { sslEnabled: false, s3ForcePathStyle: true }
      : {}),
    ...s3OptionsPassthrough,
  })

  return {
    exists: async (key, cb) => {
      try {
        await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
        return cb(null, true)
      } catch (error) {
        if (isCacheMissError(error)) {
          return cb(null, false)
        }
        // A real backend failure (throttling, network, 5xx). Propagate it
        // instead of reporting a cache miss, so it surfaces as a 5xx.
        return cb(error as Error)
      }
    },
    getMetadata: async (artifactPath) => {
      try {
        const { ContentLength } = await client.send(
          new HeadObjectCommand({ Bucket: bucket, Key: artifactPath }),
        )
        return { size: parseArtifactSize(ContentLength, artifactPath) }
      } catch (error) {
        if (isCacheMissError(error)) {
          throw new ArtifactNotFoundError(artifactPath)
        }
        throw error
      }
    },
    createReadStream: (key: string) => {
      const passThrough = new PassThrough()
      const controller = new AbortController()
      passThrough.once('close', () => {
        controller.abort()
      })

      client
        .send(new GetObjectCommand({ Bucket: bucket, Key: key }), {
          abortSignal: controller.signal,
        })
        .then((data) => {
          if (!data.Body) {
            throw new Error(`Artifact ${key} download returned no body.`)
          }
          const stream =
            data.Body instanceof Readable
              ? data.Body
              : Readable.from(data.Body as AsyncIterable<Uint8Array>)
          if (passThrough.destroyed) {
            stream.destroy()
            return
          }
          pipeline(stream, passThrough, () => {})
        })
        .catch((err) => passThrough.destroy(err))
      return passThrough
    },
    createWriteStream: (key: string) => {
      const passThrough = new PassThrough()
      const upload = new Upload({
        client,
        params: { Bucket: bucket, Key: key, Body: passThrough },
      })

      const uploadPromise = upload.done()
      let aborted = false
      let completed = false

      const writeStream = new Writable({
        write(chunk, encoding, callback) {
          passThrough.write(chunk, encoding, callback)
        },
        final(callback) {
          passThrough.end()
          uploadPromise
            .then(() => {
              completed = true
              callback()
            })
            .catch(callback)
        },
        /**
         * `pipeline()` destroys the destination when an upstream stage fails
         * (e.g. the BODY_LIMIT transform rejecting an oversized upload), and
         * destruction skips `final()`. Propagate it: end the internal
         * PassThrough that feeds the SDK and abort the multipart upload, so
         * uploaded parts are discarded instead of accruing storage cost.
         */
        destroy(err, callback) {
          // `autoDestroy` also calls this method after a successful upload.
          // Do not abort a completed upload.
          if (aborted || completed) {
            callback(err)
            return
          }
          aborted = true
          passThrough.destroy()
          // Fire-and-forget: abort() is a network round-trip to S3, and
          // blocking the destroy callback on it would stall `pipeline()` (and
          // therefore the HTTP response) until the remote cleanup returns.
          upload.abort().catch(() => {})
          callback(err)
        },
      })

      // When an UploadPart request fails, lib-storage stops reading the
      // PassThrough and aborts the multipart upload. A pending `write()` then
      // never calls back, so `pipeline()` stalls. Destroy the writable with
      // the upload error to fail the request. Attach this handler at creation
      // time, so the rejection after `destroy()` is not unhandled. A destroyed
      // writable ignores the second `destroy()` call.
      uploadPromise.catch((err) => writeStream.destroy(err))

      return writeStream
    },
  }
}
