import type { RouteOptions } from 'fastify'
import { statusRouteSchema } from './status-schema.js'

export const getHealth: RouteOptions = {
  method: 'GET',
  url: '/health',
  schema: statusRouteSchema,
  logLevel: process.env.ENABLE_STATUS_LOG === 'true' ? 'info' : 'silent',
  async handler(_req, reply) {
    reply.send({ status: 'ok' })
  },
}
