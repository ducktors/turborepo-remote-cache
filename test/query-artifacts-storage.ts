import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { connect, constants } from 'node:http2'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, beforeEach, describe, mock, test } from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'
import { Storage } from '@google-cloud/storage'
import { createApp } from '../src/app.js'
import { type Config, env } from '../src/env.js'
import { createStorageStub } from './helpers/storage-stub.js'

type Stub = Awaited<ReturnType<typeof createStorageStub>>
const signature = { TURBO_REMOTE_CACHE_SIGNATURE_KEY: 'test-secret-key' }
const headers = { authorization: 'Bearer changeme' }

async function start(overrides: Partial<Config>, options = {}) {
  const app = createApp({
    logger: false,
    ...options,
    configOverrides: {
      NODE_ENV: 'test',
      AUTH_MODE: 'static',
      TURBO_TOKEN: 'changeme',
      STORAGE_PATH: 'bucket',
      ...overrides,
    },
  })
  await app.ready()
  return {
    app,
    batch: (hashes: string[]) =>
      app.inject({
        method: 'POST',
        url: '/v8/artifacts?slug=team',
        headers,
        payload: { hashes },
      }),
    head: (id: string) =>
      app.inject({
        method: 'HEAD',
        url: `/v8/artifacts/${id}?slug=team`,
        headers,
      }),
  }
}

function fail(response: ServerResponse, status: number) {
  response.statusCode = status
  response.end()
}

const s3Config = (stub: Stub) => ({
  STORAGE_PROVIDER: 's3' as const,
  S3_ENDPOINT: stub.url,
  S3_REGION: 'us-east-1',
  S3_ACCESS_KEY: 'access',
  S3_SECRET_KEY: 'secret',
})

// A promise that never settles must fail its test and not block the run.
async function within<T>(promise: PromiseLike<T>, label: string): Promise<T> {
  const timer = new AbortController()
  const expired = delay(3000, undefined, { signal: timer.signal }).then(() => {
    throw new Error(`No sign of ${label} after 3 s`)
  })
  try {
    return await Promise.race([promise, expired])
  } finally {
    timer.abort()
  }
}

test('parseArtifactSize accepts only a valid byte count', async () => {
  const { parseArtifactSize } = await import(
    '../src/plugins/remote-cache/storage/artifact-size.js'
  )
  assert.equal(parseArtifactSize(0, 'a'), 0)
  assert.equal(parseArtifactSize(1234, 'a'), 1234)
  assert.equal(parseArtifactSize('0', 'a'), 0)
  assert.equal(parseArtifactSize('1234', 'a'), 1234)
  for (const value of [
    undefined,
    null,
    '',
    ' ',
    '12a',
    '-1',
    '1.5',
    '1e3',
    '0x10',
    '9007199254740993',
    -1,
    1.5,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.MAX_SAFE_INTEGER + 1,
    true,
    [1],
    {},
  ]) {
    assert.throws(
      () => parseArtifactSize(value, 'a'),
      (error: Error) => error.name !== 'ArtifactNotFoundError',
      String(value),
    )
  }
})

describe('batch query on local storage', async () => {
  await test('fails for a path that is not a regular file', async () => {
    const root = mkdtempSync(join(tmpdir(), 'query-local-'))
    mkdirSync(join(root, 'team', 'folder'), { recursive: true })
    writeFileSync(join(root, 'team', 'file'), 'body')
    const { app, batch } = await start({
      STORAGE_PROVIDER: 'local',
      STORAGE_PATH: root,
      STORAGE_PATH_USE_TMP_FOLDER: false,
    })
    assert.equal((await batch(['file'])).statusCode, 200)
    assert.equal((await batch(['file', 'folder'])).statusCode, 500)
    await app.close()
    rmSync(root, { recursive: true, force: true })
  })
})

for (const provider of ['s3', 'minio'] as const) {
  describe(`batch query on ${provider}`, async () => {
    let stub: Stub
    // Objects in the bucket. HEAD and GET read this map.
    const objects = new Map<string, string>()
    function serve(request: IncomingMessage, response: ServerResponse) {
      const key = decodeURIComponent(
        new URL(request.url ?? '', 'http://stub').pathname,
      ).replace('/bucket/', '')
      const body = objects.get(key)
      if (body === undefined) return fail(response, 404)
      response.setHeader('content-length', Buffer.byteLength(body))
      response.end(request.method === 'HEAD' ? undefined : body)
    }
    const config = () => ({ ...s3Config(stub), STORAGE_PROVIDER: provider })

    before(async () => {
      stub = await createStorageStub(serve)
    })
    beforeEach(() => {
      objects.clear()
      stub.reset(serve)
    })
    after(() => stub.close())

    await test('reads sizes with one HEAD request for each distinct hash', async () => {
      objects.set('team/one', 'x'.repeat(321))
      objects.set('team/zero', '')
      const { app, batch } = await start(config())
      const response = await batch(['one', 'zero', 'miss', 'one', 'miss'])
      assert.deepEqual(response.json(), {
        one: { size: 321, taskDurationMs: 0 },
        zero: { size: 0, taskDurationMs: 0 },
        miss: null,
      })
      assert.deepEqual(
        stub.requests.map(({ method, path }) => `${method} ${path}`).sort(),
        [
          'HEAD /bucket/team/miss',
          'HEAD /bucket/team/one',
          'HEAD /bucket/team/zero',
        ],
      )
      await app.close()
    })

    await test('treats 403 as a miss, as HEAD does', async () => {
      stub.reset((_request, response) => fail(response, 403))
      const { app, batch, head } = await start(config())
      assert.equal((await head('hidden')).statusCode, 404)
      assert.deepEqual((await batch(['hidden'])).json(), { hidden: null })
      await app.close()
    })

    await test('fails the batch for throttling and connection errors', async () => {
      objects.set('team/one', 'body')
      for (const failure of [
        (response: ServerResponse) => fail(response, 503),
        (response: ServerResponse) => response.destroy(),
      ]) {
        stub.reset((request, response) =>
          request.url?.includes('bad')
            ? failure(response)
            : serve(request, response),
        )
        const { app, batch } = await start(config())
        assert.equal((await batch(['one', 'bad'])).statusCode, 500)
        await app.close()
      }
    })

    await test('fails the batch when the size is missing', async () => {
      stub.reset((_request, response) => {
        response.setHeader('transfer-encoding', 'chunked')
        response.end()
      })
      const { app, batch } = await start(config())
      assert.equal((await batch(['one'])).statusCode, 500)
      await app.close()
    })

    await test('needs a readable tag when signatures are enabled', async () => {
      objects.set('team/signed', 'signed body')
      objects.set('team/signed.tag', 'tag')
      objects.set('team/unsigned', 'body')
      objects.set('team/orphan.tag', 'tag')
      const { app, batch, head } = await start({ ...config(), ...signature })
      const response = await batch(['signed', 'unsigned', 'orphan'])
      assert.deepEqual(response.json(), {
        signed: { size: 11, taskDurationMs: 0 },
        unsigned: null,
        orphan: null,
      })
      // Tags are small. The artifact bodies are never downloaded.
      assert.ok(
        stub.requests.every(
          ({ method, path }) => method === 'HEAD' || path.endsWith('.tag'),
        ),
      )
      // The server stops the download of a tag that is over 16 KiB. This
      // download never ends without that.
      let stopped = () => {}
      const downloadStopped = new Promise<void>((resolve) => {
        stopped = resolve
      })
      stub.reset((request, reply) => {
        if (request.method === 'HEAD') return serve(request, reply)
        reply.on('close', stopped)
        reply.write('x'.repeat(24 * 1024))
      })
      const large = await within(batch(['signed']), 'the batch response')
      assert.equal(large.statusCode, 500)
      await within(downloadStopped, 'the end of the tag download')
      // The tag exists, but the download fails.
      for (const status of [403, 404, 500]) {
        stub.reset((request, reply) =>
          request.method === 'GET'
            ? fail(reply, status)
            : serve(request, reply),
        )
        assert.equal((await head('signed')).statusCode, 500, String(status))
        assert.equal((await batch(['signed'])).statusCode, 500, String(status))
      }
      await app.close()
    })
  })
}

describe('batch query limits', async () => {
  const hashes = Array.from({ length: 100 }, (_, index) => `h${index}`)
  let stub: Stub
  const slow = async (request: IncomingMessage, response: ServerResponse) => {
    await delay(10)
    response.setHeader('content-length', '3')
    response.end(request.method === 'HEAD' ? undefined : 'tag')
  }
  before(async () => {
    stub = await createStorageStub(slow)
  })
  beforeEach(() => stub.reset(slow))
  after(() => stub.close())

  for (const [name, overrides] of [
    ['unsigned', {}],
    ['signed', signature],
  ] as const) {
    await test(`runs at most 16 ${name} lookups at the same time`, async () => {
      // The first 16 requests wait until all of them are here. The delay gives
      // a 17th request the time to arrive.
      let open = () => {}
      const gate = new Promise<void>((resolve) => {
        open = resolve
      })
      // Without 16 requests, the test must fail and not wait forever.
      setTimeout(open, 2000).unref()
      stub.reset(async (request, response) => {
        if (stub.requests.length === 16) setTimeout(open, 50)
        await gate
        return slow(request, response)
      })
      const { app, batch } = await start({ ...s3Config(stub), ...overrides })
      const response = await batch(hashes)
      assert.equal(Object.keys(response.json()).length, 100)
      assert.equal(stub.state.maxActive, 16)
      await app.close()
    })
  }

  await test('does no lookup for a rejected request', async () => {
    const { app, batch } = await start(s3Config(stub))
    const url = '/v8/artifacts?slug=team'
    const payload = { hashes: ['h1'] }
    const post = (options: object) =>
      app.inject({ method: 'POST', url, headers, payload, ...options })
    const statuses = [
      (await post({ headers: {} })).statusCode,
      (await post({ headers: { authorization: 'Bearer x' } })).statusCode,
      (await post({ url: '/v8/artifacts' })).statusCode,
      (await post({ url: '/v8/artifacts?slug=..' })).statusCode,
      (await post({ payload: { hashes: 'h1' } })).statusCode,
      (await batch(['h1', '../h2'])).statusCode,
      (await batch([...hashes, 'h100'])).statusCode,
    ]
    assert.deepEqual(statuses, [400, 401, 400, 400, 400, 400, 400])
    const empty = await batch([])
    assert.equal(empty.statusCode, 200)
    assert.deepEqual(stub.requests, [])
    await app.close()
  })

  await test('starts no more lookups after a failure', async (t) => {
    const unhandled = t.mock.fn()
    process.on('unhandledRejection', unhandled)
    stub.reset(async (request, response) => {
      const { pathname } = new URL(request.url ?? '', 'http://stub')
      if (pathname.endsWith('/h0')) return fail(response, 400)
      await delay(30)
      // This failure comes after the response is sent.
      if (pathname.endsWith('/h1')) return fail(response, 400)
      return slow(request, response)
    })
    const { app, batch } = await start(s3Config(stub))
    assert.equal((await batch(hashes)).statusCode, 500)
    await delay(200)
    assert.ok(stub.requests.length <= 17, `${stub.requests.length} requests`)
    assert.equal(unhandled.mock.calls.length, 0)
    process.off('unhandledRejection', unhandled)
    await app.close()
  })

  // Sends a batch over the network and returns a function that cancels it.
  function sendBatch(address: string, http2: boolean) {
    const body = JSON.stringify({ hashes })
    const path = '/v8/artifacts?slug=team'
    const type = { 'content-type': 'application/json' }
    if (!http2) {
      const controller = new AbortController()
      fetch(`${address}${path}`, {
        method: 'POST',
        headers: type,
        body,
        signal: controller.signal,
      }).catch(() => {})
      return () => controller.abort()
    }
    const session = connect(address)
    const stream = session.request({
      ':method': 'POST',
      ':path': path,
      ...type,
    })
    stream.on('error', () => {})
    stream.on('close', () => session.destroy())
    stream.end(body)
    return () => stream.close(constants.NGHTTP2_CANCEL)
  }

  for (const [when, http2, expected] of [
    ['before the handler runs', false, 0],
    ['before the handler runs', true, 0],
    ['during the lookups', false, 16],
    ['during the lookups', true, 16],
  ] as const) {
    const protocol = http2 ? 'HTTP/2' : 'HTTP/1'
    await test(`starts no lookup after the client leaves ${when} (${protocol})`, {
      timeout: 10_000,
    }, async (t) => {
      const current = env.get()
      t.mock.method(env, 'get', () => ({ ...current, HTTP2: http2 }))
      const app = createApp({
        logger: false,
        configOverrides: {
          AUTH_MODE: 'none',
          STORAGE_PATH: 'bucket',
          ...s3Config(stub),
        },
      })
      let leave = () => {}
      t.after(() => {
        leave()
        return app.close()
      })
      let closed: Promise<unknown> = Promise.resolve()
      // The handler calls hijack() last, when it knows that the client left.
      let ended = () => {}
      const handlerEnded = new Promise<void>((resolve) => {
        ended = resolve
      })
      // The storage answers only after the server sees that the client left.
      stub.reset(async (request, response) => {
        if (stub.requests.length === 16) leave()
        await closed
        return slow(request, response)
      })
      app.addHook('preHandler', async (_request, reply) => {
        closed = once(reply.raw, 'close')
        const hijack = reply.hijack.bind(reply)
        t.mock.method(reply, 'hijack', () => {
          ended()
          return hijack()
        })
        if (expected === 0) {
          leave()
          await closed
        }
      })
      leave = sendBatch(await app.listen({ host: '127.0.0.1', port: 0 }), http2)
      await within(handlerEnded, 'the end of the handler')
      assert.equal(stub.requests.length, expected)
    })
  }

  await test('keeps SDK error text out of the response and the log', async () => {
    const secret = 'AKIA-SECRET-SESSION'
    stub.reset((request, response) => {
      if (request.method === 'HEAD') return slow(request, response)
      response.statusCode = 400
      response.end(
        `<Error><Code>ExpiredToken</Code><Message>${secret}</Message></Error>`,
      )
    })
    const lines: string[] = []
    const { app, batch } = await start(
      { ...s3Config(stub), ...signature },
      { logger: { level: 'info', stream: { write: (l) => lines.push(l) } } },
    )
    const response = await batch(['h1'])
    assert.equal(response.statusCode, 500)
    assert.equal(response.body.includes(secret), false)
    const log = lines.join('')
    assert.equal(log.includes(secret), false)
    assert.equal(log.includes('ExpiredToken'), true)
    await app.close()
  })
})

describe('batch query on Google Cloud Storage', async () => {
  let stub: Stub
  const objects = new Map<
    string,
    { size?: string; tag?: string; generation?: string }
  >()
  function serve(request: IncomingMessage, response: ServerResponse) {
    const name = decodeURIComponent(
      new URL(request.url ?? '', 'http://stub').pathname,
    ).replace('/storage/v1/b/bucket/o/', '')
    const object = objects.get(name)
    if (!object) return fail(response, 404)
    response.setHeader('content-type', 'application/json')
    response.end(
      JSON.stringify({
        generation: '1',
        ...object,
        size: object.size,
        metadata: object.tag ? { 'artifact-tag': object.tag } : undefined,
      }),
    )
  }
  const config = { STORAGE_PROVIDER: 'google-cloud-storage' as const }

  before(async () => {
    stub = await createStorageStub(serve)
    const bucket = new Storage({
      apiEndpoint: stub.url,
      useAuthWithCustomEndpoint: false,
      projectId: 'test',
      retryOptions: { autoRetry: false },
    }).bucket('bucket')
    // The provider creates its own client. Send it to the stub.
    mock.method(Storage.prototype, 'bucket', () => bucket)
  })
  beforeEach(() => {
    objects.clear()
    stub.reset(serve)
  })
  after(() => stub.close())

  await test('reads each size with one metadata request', async () => {
    objects.set('team/one', { size: '1234' })
    objects.set('team/zero', { size: '0' })
    const { app, batch } = await start(config)
    assert.deepEqual((await batch(['one', 'zero', 'miss'])).json(), {
      one: { size: 1234, taskDurationMs: 0 },
      zero: { size: 0, taskDurationMs: 0 },
      miss: null,
    })
    assert.equal(stub.requests.length, 3)
    await app.close()
  })

  await test('uses only the embedded tag when signatures are enabled', async () => {
    objects.set('team/signed', { size: '10', tag: 'tag' })
    objects.set('team/legacy', { size: '20' })
    objects.set('team/legacy.tag', { size: '3' })
    const { app, batch, head } = await start({ ...config, ...signature })
    assert.equal((await head('signed')).statusCode, 200)
    assert.equal((await head('legacy')).statusCode, 404)
    stub.reset(serve)
    assert.deepEqual((await batch(['signed', 'legacy'])).json(), {
      signed: { size: 10, taskDurationMs: 0 },
      legacy: null,
    })
    assert.deepEqual(
      stub.requests.map(({ path }) => path.split('/o/')[1]).sort(),
      ['team/legacy', 'team/signed'],
    )
    await app.close()
  })

  await test('fails when the embedded tag is not a valid header value, as HEAD does', async () => {
    objects.set('team/one', { size: '10', tag: 'line\nbreak' })
    const { app, batch, head } = await start({ ...config, ...signature })
    assert.equal((await head('one')).statusCode, 500)
    assert.equal((await batch(['one'])).statusCode, 500)
    await app.close()
  })

  await test('fails for a backend error or an invalid size', async () => {
    const { app, batch, head } = await start(config)
    // HEAD also fails without a generation.
    objects.set('team/one', { size: '1', generation: '' })
    assert.equal((await head('one')).statusCode, 500)
    assert.equal((await batch(['one'])).statusCode, 500)
    for (const size of [undefined, '-1', 'abc']) {
      objects.set('team/one', { size })
      assert.equal((await batch(['one'])).statusCode, 500, String(size))
    }
    for (const status of [403, 503]) {
      stub.reset((_request, response) => fail(response, status))
      assert.equal((await batch(['one'])).statusCode, 500, String(status))
    }
    await app.close()
  })

  await test('returns 404 with a CDN only when HEAD redirects', async () => {
    objects.set('team/signed', { size: '10', tag: 'tag' })
    const cdn = { ...config, TURBO_CACHE_READ_URL: 'https://cdn.example.com' }
    const unsigned = await start(cdn)
    assert.equal((await unsigned.head('signed')).statusCode, 302)
    assert.equal((await unsigned.batch(['signed'])).statusCode, 404)
    await unsigned.app.close()
    const signed = await start({ ...cdn, ...signature })
    assert.equal((await signed.head('signed')).statusCode, 200)
    assert.deepEqual((await signed.batch(['signed'])).json(), {
      signed: { size: 10, taskDurationMs: 0 },
    })
    await signed.app.close()
  })
})

describe('batch query on Azure Blob Storage', async () => {
  let stub: Stub
  before(async () => {
    stub = await createStorageStub(() => {})
  })
  after(() => stub.close())
  const config = () => ({
    STORAGE_PROVIDER: 'azure-blob-storage' as const,
    ABS_CONNECTION_STRING: `DefaultEndpointsProtocol=http;AccountName=account;AccountKey=${Buffer.from('key').toString('base64')};BlobEndpoint=${stub.url}/account;`,
  })

  await test('reads each size with one properties request', async () => {
    const sizes: Record<string, number> = { one: 77, zero: 0 }
    stub.reset((request, response) => {
      const size = sizes[request.url?.split('/').pop() ?? '']
      if (size === undefined) return fail(response, 404)
      response.setHeader('content-length', size)
      response.end()
    })
    const { app, batch } = await start(config())
    assert.deepEqual((await batch(['one', 'zero', 'miss'])).json(), {
      one: { size: 77, taskDurationMs: 0 },
      zero: { size: 0, taskDurationMs: 0 },
      miss: null,
    })
    assert.deepEqual(
      stub.requests.map(({ method }) => method),
      ['HEAD', 'HEAD', 'HEAD'],
    )
    await app.close()
  })

  await test('needs a readable tag when signatures are enabled', async () => {
    let tagStatus = 200
    stub.reset((request, response) => {
      const name = request.url?.split('/').pop() ?? ''
      if (name === 'unsigned.tag') return fail(response, 404)
      if (request.method === 'GET' && tagStatus !== 200) {
        return fail(response, tagStatus)
      }
      // The SDK rejects a download without an ETag, which Azure always sends.
      response.setHeader('etag', '"1"')
      response.setHeader('content-length', 3)
      response.end(request.method === 'HEAD' ? undefined : 'tag')
    })
    const { app, batch } = await start({ ...config(), ...signature })
    assert.deepEqual((await batch(['signed', 'unsigned'])).json(), {
      signed: { size: 3, taskDurationMs: 0 },
      unsigned: null,
    })
    tagStatus = 403
    assert.equal((await batch(['signed'])).statusCode, 500)
    await app.close()
  })

  await test('fails with 500 for a backend error or a missing size', async () => {
    const { app, batch } = await start(config())
    // HEAD returns the 403 of Azure to the client. The batch must not.
    stub.reset((_request, response) => fail(response, 403))
    assert.equal((await batch(['one'])).statusCode, 500)
    stub.reset((_request, response) => {
      response.setHeader('transfer-encoding', 'chunked')
      response.end()
    })
    assert.equal((await batch(['one'])).statusCode, 500)
    await app.close()
  })
})
