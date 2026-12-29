import { once } from 'node:events'
import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from 'node:http'

type Handler = (
  request: IncomingMessage,
  response: ServerResponse,
) => void | Promise<void>

/**
 * A local HTTP server that takes the place of a cloud storage API. The real
 * SDK clients send their requests to it, so a test can count the requests, see
 * how many run at the same time, and return any failure.
 */
export async function createStorageStub(handler: Handler) {
  const requests: Array<{ method: string; path: string }> = []
  const state = { active: 0, maxActive: 0, handler }

  const server = createServer(async (request, response) => {
    requests.push({
      method: request.method ?? '',
      path: decodeURIComponent(
        new URL(request.url ?? '', 'http://stub').pathname,
      ),
    })
    state.active++
    state.maxActive = Math.max(state.maxActive, state.active)
    // Count a request as done before its response leaves. The client can send
    // the next request before this side sees the end of the last one.
    let done = false
    const finish = () => {
      if (!done) state.active--
      done = true
    }
    response.once('close', finish)
    const end = response.end.bind(response) as ServerResponse['end']
    response.end = ((...args: Parameters<ServerResponse['end']>) => {
      finish()
      return end(...args)
    }) as ServerResponse['end']
    await state.handler(request, response)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  if (!address || typeof address === 'string') {
    throw new Error('The storage stub has no port')
  }

  return {
    url: `http://127.0.0.1:${address.port}`,
    requests,
    state,
    reset(next: Handler) {
      requests.length = 0
      state.maxActive = 0
      state.handler = next
    },
    async close() {
      server.closeAllConnections()
      await new Promise<void>((resolve) => server.close(() => resolve()))
    },
  }
}
