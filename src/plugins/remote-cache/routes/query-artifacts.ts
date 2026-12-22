import type { Server } from 'node:http'
import { badRequest, internal, notFound } from '@hapi/boom'
import type {
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RouteOptions,
} from 'fastify'
import { ArtifactNotFoundError } from '../storage/index.js'
import { artifactsRouteSchema, type Querystring } from './schema.js'
import { assertSafePathSegment, getTeamFromQuery } from './utils.js'

const BODY_LIMIT = 64 * 1024
const MAX_HASHES = 100
const MAX_HASH_LENGTH = 100
const MAX_CONCURRENCY = 16

interface ArtifactInfo {
  size: number
  taskDurationMs: number
}

// Validate manually because Fastify's Ajv coerces scalars and nulls into arrays
// and strings.
function parseHashes(body: unknown): string[] {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw badRequest('Request body must be a JSON object')
  }
  const { hashes } = body as { hashes?: unknown }
  if (!Array.isArray(hashes)) {
    throw badRequest("Body property 'hashes' must be an array")
  }
  if (hashes.length > MAX_HASHES) {
    throw badRequest(`At most ${MAX_HASHES} hashes are allowed`)
  }
  const unique = new Set<string>()
  for (const hash of hashes) {
    if (typeof hash !== 'string') {
      throw badRequest('Each hash must be a string')
    }
    // Fastify rejects a longer :id on PUT, GET, and HEAD.
    if (hash.length > MAX_HASH_LENGTH) {
      throw badRequest('Invalid hash')
    }
    assertSafePathSegment(hash, 'hash')
    unique.add(hash)
  }
  return [...unique]
}

export const queryArtifacts: RouteOptions<
  Server,
  RawRequestDefaultExpression,
  RawReplyDefaultExpression,
  {
    Querystring: Querystring
    Body: unknown
  }
> = {
  method: 'POST',
  url: '/artifacts',
  authorization: 'read',
  bodyLimit: BODY_LIMIT,
  schema: {
    querystring: artifactsRouteSchema.querystring,
  },
  async handler(req, reply) {
    // HEAD redirects to the CDN in this case, so the storage cannot tell what is
    // a hit. The client sends HEAD requests when this route returns 404.
    if (
      this.config.TURBO_CACHE_READ_URL &&
      !(
        this.location.getCachedArtifactSnapshot &&
        this.config.TURBO_REMOTE_CACHE_SIGNATURE_KEY
      )
    ) {
      throw notFound(
        'Artifact queries are not available when reads redirect to a CDN',
      )
    }

    const team = getTeamFromQuery(req.query)
    if (!team) {
      throw badRequest("querystring should have required property 'team'")
    }
    assertSafePathSegment(team, 'team')

    const hashes = parseHashes(req.body)
    const requireTag = Boolean(this.config.TURBO_REMOTE_CACHE_SIGNATURE_KEY)
    const results = new Array<ArtifactInfo | null>(hashes.length)
    let hits = 0
    let misses = 0
    let nextIndex = 0
    let failed = false
    // Watch reply.raw rather than req.raw, which closes once the body is read.
    // An HTTP/2 response has no `closed` property, but its stream has.
    const raw: { closed: boolean; stream?: { closed: boolean } } = reply.raw
    let disconnected = (raw.stream ?? raw).closed
    const onClose = () => {
      disconnected = true
    }
    reply.raw.on('close', onClose)

    const worker = async () => {
      while (!failed && !disconnected && nextIndex < hashes.length) {
        const index = nextIndex
        nextIndex += 1
        const hash = hashes[index]
        try {
          const { size } = await this.location.getCachedArtifactMetadata(
            hash,
            team,
            requireTag,
          )
          // The server does not store durations, but the client needs a value.
          results[index] = { size, taskDurationMs: 0 }
          hits += 1
        } catch (err) {
          if (err instanceof ArtifactNotFoundError) {
            results[index] = null
            misses += 1
            continue
          }
          failed = true
          throw err
        }
      }
    }

    try {
      // The first failure rejects. Promise.all() also handles later ones.
      const workerCount = Math.min(MAX_CONCURRENCY, hashes.length)
      const workers = Array.from({ length: workerCount }, worker)
      await Promise.all(workers)
    } catch (err) {
      if (disconnected) return reply.hijack()
      // Log only name and code; SDK error messages can contain credentials.
      const { name, code } = (err ?? {}) as { name?: string; code?: unknown }
      req.log.warn({ error: { name, code } }, 'Artifact query failed')
      throw internal('Error during the artifact query')
    } finally {
      reply.raw.removeListener('close', onClose)
    }

    // There is no client left to answer.
    if (disconnected) return reply.hijack()

    // Use a null-prototype map so a hash named '__proto__' is preserved.
    const artifacts: Record<string, ArtifactInfo | null> = Object.create(null)
    for (let i = 0; i < hashes.length; i += 1) {
      artifacts[hashes[i]] = results[i]
    }

    req.log.info({ team, hits, misses }, 'Artifact query completed')
    return reply.send(artifacts)
  },
}
