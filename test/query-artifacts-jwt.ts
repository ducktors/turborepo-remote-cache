import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import mockJWKS from 'mock-jwks'
import { createApp } from '../src/app.js'
import type { Config } from '../src/env.js'

const root = mkdtempSync(join(tmpdir(), 'turborepo-remote-cache-query-jwt-'))
const jwks = mockJWKS.createJWKSMock('http://test.com')
let stopJwks: ReturnType<typeof jwks.start> | undefined
before(() => {
  stopJwks = jwks.start()
})
after(() => {
  stopJwks?.()
  rmSync(root, { recursive: true, force: true })
})

async function start(overrides: Partial<Config> = {}) {
  const app = createApp({
    logger: false,
    configOverrides: {
      NODE_ENV: 'test',
      AUTH_MODE: 'jwt',
      JWKS_URL: 'http://test.com/.well-known/jwks.json',
      STORAGE_PROVIDER: 'local',
      STORAGE_PATH: root,
      STORAGE_PATH_USE_TMP_FOLDER: false,
      ...overrides,
    },
  })
  await app.ready()
  async function send(
    claims: Record<string, unknown> | undefined,
    query: Record<string, string>,
    payload: object = { hashes: ['miss'] },
  ) {
    return app.inject({
      method: 'POST',
      url: '/v8/artifacts',
      headers: claims ? { authorization: `Bearer ${jwks.token(claims)}` } : {},
      query,
      payload,
    })
  }
  return { app, send }
}

test('batch queries need the read scope and the read role', async () => {
  const { app, send } = await start({
    JWT_READ_SCOPES: 'cache:read',
    JWT_WRITE_SCOPES: 'cache:write',
    JWT_READ_ROLES: 'reader',
  })
  const team = { slug: 'team-a' }
  const roles = ['reader']
  const allowed = await send({ scope: 'cache:read', roles }, team)
  assert.equal(allowed.statusCode, 200)
  assert.deepEqual(allowed.json(), { miss: null })
  for (const claims of [
    { scope: 'cache:write', roles },
    { scope: 'cache:read' },
    {},
  ]) {
    assert.equal((await send(claims, team)).statusCode, 403)
  }
  assert.equal((await send(undefined, team)).statusCode, 401)
  await app.close()
})

test('batch queries need a team from the token', async () => {
  const { app, send } = await start({ JWT_TEAM_CLAIM: 'teams' })
  const claims = { teams: ['team-a'] }
  for (const name of ['teamId', 'team', 'slug']) {
    assert.equal((await send(claims, { [name]: 'team-a' })).statusCode, 200)
    assert.equal((await send(claims, { [name]: 'team-b' })).statusCode, 403)
  }
  // The check and the lookup use the same parameter.
  const mixed = { teamId: 'team-b', slug: 'team-a' }
  assert.equal((await send(claims, mixed)).statusCode, 403)
  assert.equal((await send(claims, {})).statusCode, 400)
  await app.close()
})

test('a storage failure is a 500 and not a 401', async () => {
  const file = join(root, 'not-a-folder')
  writeFileSync(file, '')
  const { app, send } = await start({ STORAGE_PATH: file })
  assert.equal((await send({}, { slug: 'team-a' })).statusCode, 500)
  await app.close()
})
