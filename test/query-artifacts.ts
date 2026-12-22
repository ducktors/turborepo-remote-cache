import assert from 'node:assert/strict'
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, describe, test } from 'node:test'
import type { FastifyInstance, InjectOptions } from 'fastify'
import { createApp } from '../src/app.js'
import type { Config } from '../src/env.js'

const root = mkdtempSync(join(tmpdir(), 'turborepo-remote-cache-query-'))
const team = 'query-team'
const auth = { authorization: 'Bearer changeme' }
const signature = { TURBO_REMOTE_CACHE_SIGNATURE_KEY: 'test-secret-key' }

async function start(overrides: Partial<Config> = {}, options = {}) {
  const app = createApp({
    logger: false,
    ...options,
    configOverrides: {
      NODE_ENV: 'test',
      AUTH_MODE: 'static',
      TURBO_TOKEN: 'changeme',
      STORAGE_PROVIDER: 'local',
      STORAGE_PATH: root,
      STORAGE_PATH_USE_TMP_FOLDER: false,
      ...overrides,
    },
  })
  await app.ready()
  return app
}

function query(
  app: FastifyInstance,
  payload: InjectOptions['payload'],
  options: InjectOptions = {},
) {
  return app.inject({
    method: 'POST',
    url: '/v8/artifacts',
    headers: auth,
    query: { slug: team },
    payload,
    ...options,
  })
}

async function put(
  app: FastifyInstance,
  id: string,
  body: string | Buffer,
  tag?: string,
  to = team,
) {
  const response = await app.inject({
    method: 'PUT',
    url: `/v8/artifacts/${id}`,
    headers: {
      ...auth,
      'content-type': 'application/octet-stream',
      ...(tag ? { 'x-artifact-tag': tag } : {}),
    },
    query: { slug: to },
    payload: body,
  })
  assert.equal(response.statusCode, 200)
}

function head(app: FastifyInstance, id: string) {
  return app.inject({
    method: 'HEAD',
    url: `/v8/artifacts/${id}`,
    headers: auth,
    query: { slug: team },
  })
}

after(() => rmSync(root, { recursive: true, force: true }))

describe('POST /v8/artifacts', async () => {
  let app: FastifyInstance

  before(async () => {
    app = await start()
    await put(app, 'aaaa', 'hello')
    await put(app, 'bbbb', Buffer.alloc(70_000, 1))
    await put(app, 'empty', '')
  })
  after(() => app.close())

  await test('returns the exact size of each hit and null for each miss', async () => {
    const response = await query(app, { hashes: ['aaaa', 'miss', 'bbbb'] })
    assert.equal(response.statusCode, 200)
    assert.match(
      response.headers['content-type'] as string,
      /application\/json/,
    )
    assert.deepEqual(response.json(), {
      aaaa: { size: 5, taskDurationMs: 0 },
      miss: null,
      bbbb: { size: 70_000, taskDurationMs: 0 },
    })
  })

  await test('returns only hits, or only misses', async () => {
    assert.deepEqual((await query(app, { hashes: ['aaaa'] })).json(), {
      aaaa: { size: 5, taskDurationMs: 0 },
    })
    assert.deepEqual((await query(app, { hashes: ['m1', 'm2'] })).json(), {
      m1: null,
      m2: null,
    })
  })

  await test('returns a zero-byte artifact as a hit', async () => {
    assert.deepEqual((await query(app, { hashes: ['empty'] })).json(), {
      empty: { size: 0, taskDurationMs: 0 },
    })
  })

  await test('returns an empty map for an empty list', async () => {
    const response = await query(app, { hashes: [] })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, '{}')
  })

  await test('returns one entry for a duplicate hash', async () => {
    const response = await query(app, { hashes: ['aaaa', 'aaaa', 'miss'] })
    assert.equal(
      response.body,
      '{"aaaa":{"size":5,"taskDurationMs":0},"miss":null}',
    )
  })

  await test('ignores unknown body properties', async () => {
    const response = await query(app, { hashes: ['aaaa'], future: true })
    assert.equal(response.statusCode, 200)
  })

  await test('returns hashes that are names of Object.prototype properties', async () => {
    await put(app, '__proto__', 'proto')
    const response = await query(app, {
      hashes: ['__proto__', 'constructor', 'toString'],
    })
    assert.equal(
      response.body,
      '{"__proto__":{"size":5,"taskDurationMs":0},"constructor":null,"toString":null}',
    )
  })

  await test('accepts each team parameter, in the same order as GET', async () => {
    await put(app, 'cccc', 'other team', undefined, 'other')
    const hit = { cccc: { size: 10, taskDurationMs: 0 } }
    for (const [params, expected] of [
      [{ teamId: 'other' }, hit],
      [{ team: 'other' }, hit],
      [{ slug: 'other' }, hit],
      [{ teamId: 'other', team, slug: team }, hit],
      [{ team: 'other', slug: team }, hit],
      [{ teamId: team, team: 'other', slug: 'other' }, { cccc: null }],
    ] as const) {
      const response = await query(app, { hashes: ['cccc'] }, { query: params })
      assert.deepEqual(response.json(), expected, JSON.stringify(params))
    }
  })

  await test('rejects a missing or unsafe team', async () => {
    const missing = await query(app, { hashes: ['aaaa'] }, { query: {} })
    assert.equal(missing.statusCode, 400)
    assert.equal(
      missing.json().message,
      "querystring should have required property 'team'",
    )
    for (const slug of ['..', '.', 'a/b', 'a\\b', 'a\0b']) {
      const response = await query(app, { hashes: ['a'] }, { query: { slug } })
      assert.equal(response.statusCode, 400, JSON.stringify(slug))
      assert.equal(response.json().message, 'Invalid team')
    }
  })

  await test('rejects a malformed body without type coercion', async () => {
    for (const payload of [
      {},
      [],
      ['aaaa'],
      { hashes: null },
      { hashes: 'aaaa' },
      { hashes: { 0: 'aaaa' } },
      { hashes: [1] },
      { hashes: [true] },
      { hashes: [null] },
      { hashes: ['aaaa', ['bbbb']] },
      { hashes: [{ hash: 'aaaa' }] },
    ]) {
      const response = await query(app, payload)
      assert.equal(response.statusCode, 400, JSON.stringify(payload))
    }
    for (const payload of ['', '{"hashes":', 'null', '"aaaa"', '1']) {
      const response = await query(app, payload, {
        headers: { ...auth, 'content-type': 'application/json' },
      })
      assert.equal(response.statusCode, 400, JSON.stringify(payload))
    }
    assert.equal((await query(app, undefined)).statusCode, 400)
  })

  await test('rejects a body that is not JSON', async () => {
    const payload = JSON.stringify({ hashes: ['aaaa'] })
    for (const [type, status] of [
      ['application/octet-stream', 400],
      ['text/plain', 400],
      ['application/xml', 415],
    ] as const) {
      const response = await query(app, payload, {
        headers: { ...auth, 'content-type': type },
      })
      assert.equal(response.statusCode, status, type)
    }
  })

  await test('rejects the whole batch when one hash is unsafe', async () => {
    for (const hash of [
      '',
      '.',
      '..',
      '../other/cccc',
      'a/b',
      'a\\b',
      'a\0b',
      'a'.repeat(101),
    ]) {
      const response = await query(app, { hashes: ['aaaa', hash] })
      assert.equal(response.statusCode, 400, JSON.stringify(hash))
    }
    // A longer id cannot exist: Fastify rejects it on PUT, GET, and HEAD.
    const longest = 'a'.repeat(100)
    assert.deepEqual((await query(app, { hashes: [longest] })).json(), {
      [longest]: null,
    })
  })

  await test('accepts 100 hashes and rejects 101', async () => {
    const hashes = Array.from({ length: 101 }, (_, index) => `hash${index}`)
    const response = await query(app, { hashes: hashes.slice(0, 100) })
    assert.equal(response.statusCode, 200)
    assert.equal(Object.keys(response.json()).length, 100)
    assert.equal((await query(app, { hashes })).statusCode, 400)
  })

  await test('accepts the largest valid batch and rejects a larger body', async () => {
    // Every character of these hashes is a six-byte escape in the JSON body.
    const hashes = Array.from({ length: 100 }, (_, index) =>
      String.fromCharCode(0x100 + index).repeat(100),
    )
    const body = JSON.stringify({ hashes }).replace(
      /[\u0100-\uffff]/g,
      (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`,
    )
    const headers = { ...auth, 'content-type': 'application/json' }
    assert.equal((await query(app, body, { headers })).statusCode, 200)
    const large = JSON.stringify({ hashes: [], pad: 'a'.repeat(64 * 1024) })
    assert.equal((await query(app, large, { headers })).statusCode, 413)
  })

  await test('uses the same authentication as the other artifact routes', async () => {
    const body = { hashes: ['aaaa'] }
    const missing = await query(app, body, { headers: {} })
    assert.equal(missing.statusCode, 400)
    assert.equal(missing.json().message, 'Missing Authorization header')
    const invalid = await query(app, body, {
      headers: { authorization: 'Bearer wrong' },
    })
    assert.equal(invalid.statusCode, 401)
  })

  await test('works in read-only mode', async () => {
    const readOnly = await start({ READ_ONLY: true })
    const response = await query(readOnly, { hashes: ['aaaa', 'miss'] })
    assert.equal(response.statusCode, 200)
    assert.deepEqual(response.json(), {
      aaaa: { size: 5, taskDurationMs: 0 },
      miss: null,
    })
    await readOnly.close()
  })

  await test('returns a sanitized 500 when the storage fails', async () => {
    const file = join(root, 'not-a-folder')
    writeFileSync(file, '')
    const lines: string[] = []
    const broken = await start(
      { STORAGE_PATH: file },
      { logger: { level: 'info', stream: { write: (l) => lines.push(l) } } },
    )
    const response = await query(broken, { hashes: ['aaaa'] })
    assert.equal(response.statusCode, 500)
    assert.equal(response.body.includes(file), false)
    assert.equal(response.body.includes('ENOTDIR'), false)
    const log = lines.join('')
    assert.equal(log.includes(file), false)
    // The error code stays in the log, so that an operator can find the cause.
    assert.equal(log.includes('ENOTDIR'), true)
    await broken.close()
  })
})

describe('POST /v8/artifacts with signatures', async () => {
  let app: FastifyInstance

  before(async () => {
    app = await start(signature)
    await put(app, 'signed', 'signed body', 'tag-1')
    await put(app, 'unsigned', 'unsigned body')
  })
  after(() => app.close())

  await test('returns a hit only when the tag is present', async () => {
    const response = await query(app, {
      hashes: ['signed', 'unsigned', 'miss'],
    })
    assert.equal(response.statusCode, 200)
    assert.deepEqual(response.json(), {
      signed: { size: 11, taskDurationMs: 0 },
      unsigned: null,
      miss: null,
    })
  })

  await test('returns null when only the tag is present', async () => {
    writeFileSync(join(root, team, 'orphan.tag'), 'tag-2')
    assert.equal((await head(app, 'orphan')).statusCode, 404)
    assert.deepEqual((await query(app, { hashes: ['orphan'] })).json(), {
      orphan: null,
    })
  })

  await test('ignores the tag when signatures are disabled', async () => {
    const unsignedApp = await start()
    assert.deepEqual(
      (await query(unsignedApp, { hashes: ['signed', 'unsigned'] })).json(),
      {
        signed: { size: 11, taskDurationMs: 0 },
        unsigned: { size: 13, taskDurationMs: 0 },
      },
    )
    await unsignedApp.close()
  })

  await test('fails when the tag exists but cannot be read, as HEAD does', {
    skip: process.getuid?.() === 0 && 'root can read every file',
  }, async () => {
    await put(app, 'locked', 'locked body', 'tag-3')
    const tagPath = join(root, team, 'locked.tag')
    chmodSync(tagPath, 0)
    try {
      assert.equal((await head(app, 'locked')).statusCode, 500)
      const response = await query(app, { hashes: ['signed', 'locked'] })
      assert.equal(response.statusCode, 500)
      assert.equal(response.body.includes(tagPath), false)
    } finally {
      chmodSync(tagPath, 0o600)
    }
  })

  await test('fails when the tag is not a valid header value, as HEAD does', async () => {
    await put(app, 'badtag', 'body', 'tag-4')
    // The second value starts with a byte order mark.
    for (const tag of ['line\nbreak', '\ufefftag']) {
      writeFileSync(join(root, team, 'badtag.tag'), tag)
      assert.equal((await head(app, 'badtag')).statusCode, 500)
      assert.equal((await query(app, { hashes: ['badtag'] })).statusCode, 500)
    }
  })
})

describe('POST /v8/artifacts with TURBO_CACHE_READ_URL', async () => {
  const cdn = { TURBO_CACHE_READ_URL: 'https://cdn.example.com' }

  for (const [name, overrides] of [
    ['unsigned', cdn],
    ['signed', { ...cdn, ...signature }],
  ] as const) {
    await test(`returns 404 when ${name} HEAD requests redirect`, async () => {
      const app = await start(overrides)
      await put(app, 'cdn-hash', 'cdn body', 'tag-5')
      assert.equal((await head(app, 'cdn-hash')).statusCode, 302)
      const response = await query(app, { hashes: ['cdn-hash'] })
      assert.equal(response.statusCode, 404)
      assert.equal(response.headers.location, undefined)
      const denied = await query(app, { hashes: ['cdn-hash'] }, { headers: {} })
      assert.equal(denied.statusCode, 400)
      await app.close()
    })
  }
})
