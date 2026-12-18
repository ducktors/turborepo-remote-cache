import type { Server } from 'node:http'
import { badRequest } from '@hapi/boom'
import type {
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RouteOptions,
} from 'fastify'
import { ArtifactNotFoundError } from '../storage/index.js'
import {
  artifactsRouteSchema,
  type Params,
  type Querystring,
} from './schema.js'
import {
  assertSafePathSegment,
  buildCdnRedirectUrl,
  getTeamFromQuery,
} from './utils.js'

export const getArtifact: RouteOptions<
  Server,
  RawRequestDefaultExpression,
  RawReplyDefaultExpression,
  {
    Querystring: Querystring
    Params: Params
  }
> = {
  method: 'GET',
  exposeHeadRoute: false,
  url: '/artifacts/:id',
  schema: artifactsRouteSchema,
  authorization: 'read',
  async handler(req, reply) {
    const artifactId = req.params.id
    const team = getTeamFromQuery(req.query)
    if (!team) {
      throw badRequest(`querystring should have required property 'team'`)
    }
    assertSafePathSegment(team, 'team')
    assertSafePathSegment(artifactId, 'id')

    try {
      if (
        this.location.getCachedArtifactSnapshot &&
        (!this.config.TURBO_CACHE_READ_URL ||
          this.config.TURBO_REMOTE_CACHE_SIGNATURE_KEY)
      ) {
        const requireTag = Boolean(this.config.TURBO_REMOTE_CACHE_SIGNATURE_KEY)
        const snapshot = await this.location.getCachedArtifactSnapshot(
          artifactId,
          team,
          requireTag,
        )
        const artifact = await snapshot.open()
        if (requireTag) reply.header('x-artifact-tag', snapshot.tag)
        reply.header('Content-Type', 'application/octet-stream')
        return reply.send(artifact)
      }

      // If signature verification is enabled, check for artifact tag first
      if (this.config.TURBO_REMOTE_CACHE_SIGNATURE_KEY) {
        try {
          const artifactTag = await this.location.getCachedArtifactTag(
            artifactId,
            team,
          )
          reply.header('x-artifact-tag', artifactTag)
        } catch (err) {
          // A missing tag is treated as a cache miss. Any other error is a real
          // backend failure and is rethrown to surface as a 5xx.
          if (!(err instanceof ArtifactNotFoundError)) {
            throw err
          }
          req.log.info({ artifactId, team }, 'Artifact tag not found')
          return reply.code(404).send({
            statusCode: 404,
            error: 'Not Found',
            message: 'Artifact tag not found',
          })
        }
      }

      if (this.config.TURBO_CACHE_READ_URL) {
        const artifactUrl = buildCdnRedirectUrl(
          this.config.TURBO_CACHE_READ_URL,
          team,
          artifactId,
        )
        return reply.redirect(artifactUrl)
      }

      const artifact = await this.location.getCachedArtifact(artifactId, team)
      reply.header('Content-Type', 'application/octet-stream')
      return reply.send(artifact)
    } catch (err) {
      // Only a genuine "not found" is a cache miss (404). Any other error is a
      // real backend failure: rethrow it so the app-level error handler logs
      // it and returns a 5xx instead of masquerading as a cache miss.
      if (err instanceof ArtifactNotFoundError) {
        req.log.info({ artifactId, team }, 'Artifact not found')
        return reply.code(404).send({
          statusCode: 404,
          error: 'Not Found',
          message: 'Artifact not found',
        })
      }
      throw err
    }
  },
}
