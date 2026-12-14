---
layout: default
title: Running on Prisma Compute (Community Contribution)
parent: Deployment Environments
nav_order: 2
---

# Running on Prisma Compute (Community Contribution)

> **Note:** This guide is a community contribution, so it's not officially supported by the maintainers of this repository.

> **Warning:** Prisma Compute rejects a request body above 20 MiB (20,971,520
> bytes) with `413 Request Entity Too Large` before the server receives it. Turbo
> cannot upload an artifact above this size. It prints a `failed to contact
> remote cache` warning and the task stays uncached. The `BODY_LIMIT` variable
> does not change this limit. The limit applies to uploads only. It was measured
> on a deployment and is not listed in the Prisma documentation, so it can change.

The server can be deployed to [Prisma Compute](https://www.prisma.io/docs/compute),
which runs a bundled JavaScript server on Bun and scales it to zero while it is
idle. Compute has no persistent disk, so the artifacts are stored in an
S3-compatible [Prisma Storage](https://www.prisma.io/docs/storage) bucket that
lives in the same project. The following steps take you through creating:

- A package that wraps `turborepo-remote-cache` and declares the bucket it needs
- The `TURBO_TOKEN` secret
- The deployment, which creates the bucket and passes its credentials to the server
- Configuring your repository to use the new API

You need a Node.js version that the Prisma CLI supports (22.18 or later on the
22 line, 24.11 or later on the 24 line, or 26 or later), [Bun](https://bun.sh)
for the build step and a Prisma account.

## Create the package

Create a new package and add `turborepo-remote-cache` as a dependency, together
with the Prisma packages that describe and deploy the service:

```sh
mkdir turbo-cache && cd turbo-cache
npm init -y
npm pkg set type=module
npm pkg set scripts.build="bun build src/server.ts --target=bun --outfile dist/server.mjs"
npm install turborepo-remote-cache @prisma/composer @prisma/composer-prisma-cloud arktype
npm install -D prisma
```

Compute runs one self-contained file, so the `build` script bundles the server
and its dependencies into `dist/server.mjs`.

`prisma` currently installs a release candidate of Prisma ORM 8, and the
Composer packages are still 0.x, so their APIs can change between releases. To
keep the setup reproducible, add `--save-exact` to the `npm install` commands
above so `package.json` records the exact versions you tested.

### Service declaration

`src/service.ts` names the service, declares that it needs a bucket and a secret
token, and points at the bundled file:

```ts
import { secretString } from '@prisma/composer/arktype'
import node from '@prisma/composer/node'
import { bucket, compute } from '@prisma/composer-prisma-cloud'
import { type } from 'arktype'

export default compute({
  name: 'cache',
  deps: { store: bucket() },
  input: type({ turboToken: secretString() }),
  build: node({ module: import.meta.url, entry: '../dist/server.mjs' }),
})
```

### Server code

`src/server.ts` starts the server with the bucket credentials and the port that
Compute provides. The values are passed as `configOverrides`, which use the same
names as the [environment variables](https://ducktors.github.io/turborepo-remote-cache/environment-variables):

```ts
import { createApp } from 'turborepo-remote-cache'
import service from './service.ts'

const { store } = service.load()
const { turboToken } = service.input()

const app = createApp({
  trustProxy: true,
  configOverrides: {
    TURBO_TOKEN: turboToken.expose(),
    STORAGE_PROVIDER: 's3',
    STORAGE_PATH: store.bucket,
    S3_ENDPOINT: store.url,
    S3_ACCESS_KEY: store.accessKeyId,
    S3_SECRET_KEY: store.secretAccessKey,
    S3_REGION: 'auto',
  },
})

await app.listen({ host: '0.0.0.0', port: service.port() })
```

*Note: The AWS SDK needs a region even with a custom endpoint. Without
`S3_REGION` every request to the storage fails with `Region is missing`.*

### Bucket and deploy configuration

`module.ts` is the application. It creates the bucket, reads `TURBO_TOKEN` from
the project's variables and connects both to the service. Its name becomes the
name of the Prisma project:

```ts
import { appRoot } from '@prisma/composer'
import { bucket, variable } from '@prisma/composer-prisma-cloud'
import cacheService from './src/service.ts'

export default appRoot('turbo-cache', ({ provision }) => {
  const store = provision(bucket({ name: 'artifacts' }))
  const turboToken = provision(variable.secret({ name: 'TURBO_TOKEN' }))
  provision(cacheService, { deps: { store }, input: { turboToken } })
})
```

`prisma.config.ts` holds the deploy settings. Set `region` to the
[region](https://www.prisma.io/docs/compute/limitations#runtime) closest to your
CI runners before the first deploy:

```ts
import { defineConfig as composer } from '@prisma/composer/config'
import { nodeBuild } from '@prisma/composer/node/control'
import { prismaCloud, prismaState } from '@prisma/composer-prisma-cloud/control'
import { definePrismaConfig } from 'prisma/config'

export default definePrismaConfig({
  composer: composer({
    entry: './module.ts',
    extensions: [prismaCloud({ region: 'eu-central-1' }), nodeBuild()],
    state: prismaState(),
  }),
})
```

## Deploy

Sign in, build the bundle and deploy:

```sh
npx prisma auth login
npm run build
npx prisma deploy
```

The first deploy creates the project and then stops, because `TURBO_TOKEN` has no
value yet:

```
Deploy failed. 1 platform variable a service needs has no value:
  - TURBO_TOKEN  (read by service "turbo-cache.cache", field "turboToken")
```

Set the token for the project and deploy again:

```sh
npx prisma project env add 'TURBO_TOKEN=<your_secret_key>' --project turbo-cache --role production
npx prisma deploy
```

*Note: Replace `<your_secret_key>` with a strong, randomly-generated secret, for
example the output of `openssl rand -hex 32`.*

The second deploy creates the bucket and the service, and prints the public URL
of the server:

```
turbo-cache.cache: https://<id>.fra.prisma.build
```

Check that the server responds. The response contains `"status":"enabled"`:

```sh
curl -H 'Authorization: Bearer <your_secret_key>' https://<id>.fra.prisma.build/v8/artifacts/status
```

### Changing the configuration

To change the token, run `npx prisma project env update` with the same arguments
as above and deploy again. The new value reaches the server at that deploy.

To change another setting, add it to `configOverrides` in `src/server.ts`, for
example `READ_ONLY: true`, then build and deploy again.

## Configuring your repository to use the new API

You will need to enable custom remote caching in your Turborepo repository. The
URL that the deploy printed is your Turborepo API URL, and the token is the value
you set for `TURBO_TOKEN`. See [Enable custom remote caching in a Turborepo
monorepo](https://ducktors.github.io/turborepo-remote-cache/custom-remote-caching)
for more information on how to configure this. For example, with environment
variables:

```sh
export TURBO_API=https://<id>.fra.prisma.build
export TURBO_TEAM=my-team
export TURBO_TOKEN=<your_secret_key>
turbo run build
```

The first run uploads the artifacts. A later run of the same commit in a clean
checkout prints `cache hit, replaying logs` for each task.
