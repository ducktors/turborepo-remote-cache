## [3.0.8](https://github.com/ducktors/turborepo-remote-cache/compare/v3.0.7...v3.0.8) (2026-12-24)


### Bug Fixes

* **docker:** bump node from `0b01959` to `deb5d66` ([24510f2](https://github.com/ducktors/turborepo-remote-cache/commit/24510f23cbcef317fd7ad9fc24c950fb6268fb87))

## [3.0.7](https://github.com/ducktors/turborepo-remote-cache/compare/v3.0.6...v3.0.7) (2026-12-18)


### Bug Fixes

* **ci:** keep config-conventional at 20.x for commitlint action ([b29d429](https://github.com/ducktors/turborepo-remote-cache/commit/b29d4293f0c7a9fe163d52e982ab56c9e462d1fe))

## [3.0.6](https://github.com/ducktors/turborepo-remote-cache/compare/v3.0.5...v3.0.6) (2026-12-18)


### Bug Fixes

* **docker:** bump node from 24.23.0-alpine to 24.24.0-alpine ([af4e7a2](https://github.com/ducktors/turborepo-remote-cache/commit/af4e7a2d45ba499b9e293efaf3e5969bb6555e83))

## [3.0.5](https://github.com/ducktors/turborepo-remote-cache/compare/v3.0.4...v3.0.5) (2026-12-05)


### Bug Fixes

* **docker:** bump node from 24.22.3-alpine to 24.23.0-alpine ([ea12d54](https://github.com/ducktors/turborepo-remote-cache/commit/ea12d54928f98dedcb688891e783ebf00181e406))

## [3.0.4](https://github.com/ducktors/turborepo-remote-cache/compare/v3.0.3...v3.0.4) (2026-11-25)


### Bug Fixes

* **ci:** run semantic-release from the lockfile ([d08ebee](https://github.com/ducktors/turborepo-remote-cache/commit/d08ebeedeb0e8af5fe3b90cead0b838527d5f0a5))
* **deps:** override es-toolkit to 1.53.1 or later ([587cb7c](https://github.com/ducktors/turborepo-remote-cache/commit/587cb7c4955fda81bbfa6ebe0f1c21dbd97f4e06))
* **deps:** update dependencies to fix security advisories ([1b6eada](https://github.com/ducktors/turborepo-remote-cache/commit/1b6eada88b944475ffc92043a65e1dc3ae5e63f2))
* **docker:** bump node from 24.22.2-alpine to 24.22.3-alpine ([8f39563](https://github.com/ducktors/turborepo-remote-cache/commit/8f3956315d69a2a2ddfa1cf52e02440bccf0079a))
* **docker:** remove npm, corepack and yarn from the runtime image ([7977a43](https://github.com/ducktors/turborepo-remote-cache/commit/7977a435254da41c76901c318b9deed918c37fa3))
* **docker:** ship only production dependencies in the image ([ea52fe3](https://github.com/ducktors/turborepo-remote-cache/commit/ea52fe30a1fbec2a6d12ca255c1bc7c37c20242e))

## [3.0.3](https://github.com/ducktors/turborepo-remote-cache/compare/v3.0.2...v3.0.3) (2026-10-29)


### Bug Fixes

* bound artifact upload lifetime and join local cleanup ([d02087d](https://github.com/ducktors/turborepo-remote-cache/commit/d02087da36ab80feaea2108b6ee0f59631651ade))
* **gcs:** stop GCS reads that close early and keep tags on promote ([416a152](https://github.com/ducktors/turborepo-remote-cache/commit/416a152cad1353f264321915a086d6276cc6f914))
* **gcs:** write the legacy tag sidecar for older server versions ([dd7be7d](https://github.com/ducktors/turborepo-remote-cache/commit/dd7be7de8628a92556d468f08b49a3fc9590b8c2))
* merge the updated GCS change and fix the review findings ([9d2d126](https://github.com/ducktors/turborepo-remote-cache/commit/9d2d126b318b5b8bfb8d499ddb0806fd379e2b19))
* publish GCS artifact bodies and signature tags atomically ([a0ab19c](https://github.com/ducktors/turborepo-remote-cache/commit/a0ab19cc275fe232edb17c5fc0e9513668232034)), closes [#949](https://github.com/ducktors/turborepo-remote-cache/issues/949)

## [3.0.2](https://github.com/ducktors/turborepo-remote-cache/compare/v3.0.1...v3.0.2) (2026-10-29)


### Bug Fixes

* **docker:** pin the Node.js base image by digest ([9c02b11](https://github.com/ducktors/turborepo-remote-cache/commit/9c02b11dfac5944345423028a6a4dfbda33819ce)), closes [#952](https://github.com/ducktors/turborepo-remote-cache/issues/952)

## [3.0.1](https://github.com/ducktors/turborepo-remote-cache/compare/v3.0.0...v3.0.1) (2026-10-29)


### Bug Fixes

* **s3:** abort GetObject request and destroy response body on client disconnect ([ea39f99](https://github.com/ducktors/turborepo-remote-cache/commit/ea39f99112d6a7483ecfdc0f44facd7696dcb77c)), closes [#948](https://github.com/ducktors/turborepo-remote-cache/issues/948)
* **storage:** release download sockets and fix abort tests ([2cccc3b](https://github.com/ducktors/turborepo-remote-cache/commit/2cccc3b2e86656f1106a9b40c8a153a2a3b8d202))

# [3.0.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.14.5...v3.0.0) (2026-10-29)


### chore

* require Node.js 22 or later ([4f3c5f6](https://github.com/ducktors/turborepo-remote-cache/commit/4f3c5f60dec4f2fa065af982db4e6495a096d935))


### BREAKING CHANGES

* The package does not support Node.js 20. Use Node.js 22 or later.

## [2.14.5](https://github.com/ducktors/turborepo-remote-cache/compare/v2.14.4...v2.14.5) (2026-10-29)


### Bug Fixes

* **ci:** align CodeQL action versions ([625b73e](https://github.com/ducktors/turborepo-remote-cache/commit/625b73e0428942f1396e6754796da17c7c507582))

## [2.14.4](https://github.com/ducktors/turborepo-remote-cache/compare/v2.14.3...v2.14.4) (2026-10-23)


### Bug Fixes

* **deps:** bump fastify from 5.12.5 to 5.12.6 ([bd3da0e](https://github.com/ducktors/turborepo-remote-cache/commit/bd3da0e206e27a7b57c500940c034c8be7730f39))

## [2.14.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.14.2...v2.14.3) (2026-10-07)


### Bug Fixes

* **remote-cache:** log cache misses without the error object ([747c9d0](https://github.com/ducktors/turborepo-remote-cache/commit/747c9d067b5dfc0c85d18d7712a34e7cd3ec408c))
* **remote-cache:** log missing artifact tags without the error object ([caed3c9](https://github.com/ducktors/turborepo-remote-cache/commit/caed3c9c72e3e377766ac096cc56bfd532fca623))

## [2.14.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.14.1...v2.14.2) (2026-10-02)


### Bug Fixes

* **deps:** bump fastify from 5.12.1 to 5.12.5 ([35d7e93](https://github.com/ducktors/turborepo-remote-cache/commit/35d7e934bae61b3aac46873fd08cb989b336effc))

## [2.14.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.14.0...v2.14.1) (2026-09-17)


### Bug Fixes

* **remote-cache:** abort the Azure block upload when the write stream is destroyed ([9b7de13](https://github.com/ducktors/turborepo-remote-cache/commit/9b7de13a1d9561a8564ea88d9a8df0da722897a9))
* **remote-cache:** abort the S3 multipart upload when the write stream is destroyed ([094391a](https://github.com/ducktors/turborepo-remote-cache/commit/094391a487c0d473fc9cd83a9cbfc1fba616da23))
* **remote-cache:** close the connection when an upload fails before the body ends ([5cccf24](https://github.com/ducktors/turborepo-remote-cache/commit/5cccf24bf8577b9888d1fc7499b80fbd4be52628))
* **remote-cache:** do not abort a completed S3 upload on destroy ([429926a](https://github.com/ducktors/turborepo-remote-cache/commit/429926a0e97e00a31a4ed682b39f2287dccf87db))
* **remote-cache:** fail the write stream when the storage upload fails ([411d6bc](https://github.com/ducktors/turborepo-remote-cache/commit/411d6bc6e0f475cbc7018f29909991bbc662a230))
* **remote-cache:** ignore a negative content-length in the body-limit fast path ([0a015d9](https://github.com/ducktors/turborepo-remote-cache/commit/0a015d9854057c3f8afcf5b2b99ae039ab61977d))
* **remote-cache:** publish streamed artifacts atomically via a temporary key ([784c65d](https://github.com/ducktors/turborepo-remote-cache/commit/784c65de268aae9e7d9e729184c87c2c4391276c))
* **remote-cache:** stream artifact uploads to storage instead of buffering full body in memory ([c4a422f](https://github.com/ducktors/turborepo-remote-cache/commit/c4a422fc5a14fca0400ae869c66987dff6991098)), closes [#679](https://github.com/ducktors/turborepo-remote-cache/issues/679)

# [2.14.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.13.0...v2.14.0) (2026-09-17)


### Bug Fixes

* **jwt-auth:** ignore empty items in the required scopes and roles ([6745c16](https://github.com/ducktors/turborepo-remote-cache/commit/6745c160aa094764dbfbf25725c7d7596f4dc329))
* **jwt-auth:** read scopes, roles and teams with one claim parser ([7fbea56](https://github.com/ducktors/turborepo-remote-cache/commit/7fbea56bdfc1a569b8beb7b2d080e9702affd6c7))


### Features

* **jwt-auth:** support check on roles claim and support alternative scope claim name ([7af9743](https://github.com/ducktors/turborepo-remote-cache/commit/7af9743d5bd6a1fedf0e5157b5a5fa0c2990fbb1)), closes [#619](https://github.com/ducktors/turborepo-remote-cache/issues/619)

# [2.13.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.12.3...v2.13.0) (2026-09-17)


### Features

* **auth/jwt:** add JWT_TEAM_CLAIM to limit tokens to their teams ([34b925a](https://github.com/ducktors/turborepo-remote-cache/commit/34b925af6d94c208c36d96ceee815aad647c79f7))

## [2.12.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.12.2...v2.12.3) (2026-09-02)


### Bug Fixes

* **deps:** bump fastify from 5.8.5 to 5.12.1 ([082d8d1](https://github.com/ducktors/turborepo-remote-cache/commit/082d8d1a89df9ddc470ed932e71f6178aa5c86a7))

## [2.12.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.12.1...v2.12.2) (2026-09-01)


### Bug Fixes

* address review comment on [#889](https://github.com/ducktors/turborepo-remote-cache/issues/889) ([71930c5](https://github.com/ducktors/turborepo-remote-cache/commit/71930c5f27daefb36d025e11d269e0aca0773935))
* Running in Lambda has inherent 6mb request size limit ([#677](https://github.com/ducktors/turborepo-remote-cache/issues/677)) ([6cc0c1d](https://github.com/ducktors/turborepo-remote-cache/commit/6cc0c1d5d3b35790ed71a289e569b8a4bd6518f9))

## [2.12.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.12.0...v2.12.1) (2026-09-01)


### Bug Fixes

* **env:** use named Ajv export instead of default workaround ([c81d403](https://github.com/ducktors/turborepo-remote-cache/commit/c81d403d34f607be4ee1e18088d0268d61b73147))

# [2.12.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.11.7...v2.12.0) (2026-08-04)


### Bug Fixes

* **remote-cache:** address path traversal and validate CDN URL scheme ([0963658](https://github.com/ducktors/turborepo-remote-cache/commit/096365812e5b6addefd4c759e122d31730eecbe9))
* return correct x-artifact-tag header in HEAD route and restore test assertions ([5686f1a](https://github.com/ducktors/turborepo-remote-cache/commit/5686f1a0d0b7a9c56f561e538f4f76baa2a94e27))


### Features

* support separate read URL to use a CDN ([#557](https://github.com/ducktors/turborepo-remote-cache/issues/557)) ([e6b535f](https://github.com/ducktors/turborepo-remote-cache/commit/e6b535f0b76bdc3d1d39f4ee18aa4a73b2e8f348))

## [2.11.7](https://github.com/ducktors/turborepo-remote-cache/compare/v2.11.6...v2.11.7) (2026-08-03)


### Bug Fixes

* **storage:** propagate Azure download failures instead of hanging the request ([57a5502](https://github.com/ducktors/turborepo-remote-cache/commit/57a550283f6f4f5c0c879e4d00bbadc8f21cfc25))

## [2.11.6](https://github.com/ducktors/turborepo-remote-cache/compare/v2.11.5...v2.11.6) (2026-08-03)


### Bug Fixes

* **routes:** drop route-level error log before rethrow to avoid double logging ([c06af34](https://github.com/ducktors/turborepo-remote-cache/commit/c06af347a91638f55498cf629d295178e6a186a3))
* **storage:** address review feedback (preserve tag message, document 403 trade-off) ([2a72a91](https://github.com/ducktors/turborepo-remote-cache/commit/2a72a91e0e1fbf4ed8e6a353d11fbc15f70c998d))
* **storage:** surface backend failures as 5xx instead of masking as cache miss ([1b1581e](https://github.com/ducktors/turborepo-remote-cache/commit/1b1581edb126df6267b7985dc199083357658bb3)), closes [#815](https://github.com/ducktors/turborepo-remote-cache/issues/815)

## [2.11.5](https://github.com/ducktors/turborepo-remote-cache/compare/v2.11.4...v2.11.5) (2026-07-21)


### Bug Fixes

* override shell-quote ([e03a32b](https://github.com/ducktors/turborepo-remote-cache/commit/e03a32ba712f94fd6638f2e5f5b5eb12b8b2fb00))

## [2.11.4](https://github.com/ducktors/turborepo-remote-cache/compare/v2.11.3...v2.11.4) (2026-07-21)


### Bug Fixes

* **storage:** use POSIX separators for artifact keys ([1e5fa6f](https://github.com/ducktors/turborepo-remote-cache/commit/1e5fa6f3dc4427a33a7935d0c9dcffda09032b29)), closes [#800](https://github.com/ducktors/turborepo-remote-cache/issues/800)

## [2.11.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.11.2...v2.11.3) (2026-07-21)


### Bug Fixes

* **azure-blob-storage:** await block blob upload so signed .tag writes persist ([66289c1](https://github.com/ducktors/turborepo-remote-cache/commit/66289c1a70591727f34adfa539e53e455cd2af7b)), closes [#831](https://github.com/ducktors/turborepo-remote-cache/issues/831) [#791](https://github.com/ducktors/turborepo-remote-cache/issues/791) [#656](https://github.com/ducktors/turborepo-remote-cache/issues/656) [#815](https://github.com/ducktors/turborepo-remote-cache/issues/815)

## [2.11.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.11.1...v2.11.2) (2026-06-15)


### Bug Fixes

* **deps:** bump fast-xml-parser override to >=5.7.0 (GHSA-fj3w-jwp8-x2g3, GHSA-8gc5-j5rx-235r, GHSA-jp2q-39xq-3w4g, GHSA-gh4j-gqv2-49f6) ([e5fed7b](https://github.com/ducktors/turborepo-remote-cache/commit/e5fed7b83e599eee627c64c1a77c650416471de4))
* **deps:** cap uuid override to v11 for CJS compatibility ([966e6ec](https://github.com/ducktors/turborepo-remote-cache/commit/966e6ec53ab700b3311af17a78048600bf99150b))
* **deps:** override fast-uri to >=3.1.2 (GHSA-v39h-62p7-jpjc, GHSA-q3j6-qgpj-74h6) ([4a4e232](https://github.com/ducktors/turborepo-remote-cache/commit/4a4e2328819a41c0ca2262d8d159360ba19d5970))
* **deps:** override picomatch to >=2.3.2 (GHSA-3v7f-55p6-f55p) ([fda644c](https://github.com/ducktors/turborepo-remote-cache/commit/fda644c61c0b11c437023f777ee6554ed33c6ea5))
* **deps:** override uuid to >=11.1.1 (GHSA-w5hq-g745-h8pq) ([50687a6](https://github.com/ducktors/turborepo-remote-cache/commit/50687a6f69126bb49637f3903282a145e3fc96c2))

## [2.11.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.11.0...v2.11.1) (2026-05-23)


### Bug Fixes

* **auth/jwt:** log 5xx errors at error level with distinct message ([0e9fc9c](https://github.com/ducktors/turborepo-remote-cache/commit/0e9fc9ca18dd913c0baccb93b78df1aaaa370d89))
* **auth/jwt:** surface upstream JWT errors and log every auth failure ([5bcb024](https://github.com/ducktors/turborepo-remote-cache/commit/5bcb0244c82c9d209820b4d4291bea39f8141392)), closes [#757](https://github.com/ducktors/turborepo-remote-cache/issues/757)

# [2.11.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.10.0...v2.11.0) (2026-05-23)


### Bug Fixes

* **app:** forward non-500 status codes from fastify errors ([e58ebe4](https://github.com/ducktors/turborepo-remote-cache/commit/e58ebe433007e3e736ba728c9fab3eae6103f6df))
* **remote-cache:** use resolveBodyLimit for octet-stream parser bodyLimit ([768e02e](https://github.com/ducktors/turborepo-remote-cache/commit/768e02ed81952339ac24e170ab574308b5a0fac9))
* **server:** wire BODY_LIMIT through resolveBodyLimit and log resolved value ([406f680](https://github.com/ducktors/turborepo-remote-cache/commit/406f68023c57b7d48f4d8676aaa743b70430665a))


### Features

* **env:** add resolveBodyLimit helper and BODY_LIMIT_DEFAULT constant ([28bf392](https://github.com/ducktors/turborepo-remote-cache/commit/28bf3920d9ebb6418a7d5f4338708cd2043f16ba))

# [2.10.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.9.0...v2.10.0) (2026-05-23)


### Bug Fixes

* allow artifacts events in read-only mode ([3c74943](https://github.com/ducktors/turborepo-remote-cache/commit/3c74943933e4cdab3db072b12f7a036bf3bcf21e))
* remove unsupported semver cooldown props from github-actions and docker dependabot config ([c018c20](https://github.com/ducktors/turborepo-remote-cache/commit/c018c20fc68f6aa9e5093f70730f4d03d7fd559b))


### Features

* support read-only mode to prevent unwanted cache update ([103e04a](https://github.com/ducktors/turborepo-remote-cache/commit/103e04ad9d4f7d6814501f5a48b1da15698dfdfb))

# [2.9.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.9...v2.9.0) (2026-05-22)


### Bug Fixes

* add local cache cleanup endpoint: fix lint ([7eb9fdf](https://github.com/ducktors/turborepo-remote-cache/commit/7eb9fdf6f2c0c8731b90f39b135d80ba30dd5743))
* add local cache cleanup endpoint: fix PR comments ([c1f3332](https://github.com/ducktors/turborepo-remote-cache/commit/c1f3332d4cbdf6d03554a6b11b0b936fbf844085))
* add local cache cleanup endpoint: fix PR comments: remove unused file ([1ea2e29](https://github.com/ducktors/turborepo-remote-cache/commit/1ea2e29b0366e1dcd559cdd88cabdaad832ee864))


### Features

* add local cache cleanup endpoint ([f96b497](https://github.com/ducktors/turborepo-remote-cache/commit/f96b4974a26ed7e4ff9150e46245de550a3503db))

## [2.8.9](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.8...v2.8.9) (2026-05-21)


### Bug Fixes

* **deps:** bump @tootallnate/once from 2.0.0 to 2.0.1 ([9da875f](https://github.com/ducktors/turborepo-remote-cache/commit/9da875f69ed7394f5ddb244251b0d79dbafc1e79))

## [2.8.8](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.7...v2.8.8) (2026-05-14)


### Bug Fixes

* **deps:** bump bn.js from 4.12.2 to 4.12.3 ([cb20c1e](https://github.com/ducktors/turborepo-remote-cache/commit/cb20c1eeec376f61635b3c53292e04223d6f359f))

## [2.8.7](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.6...v2.8.7) (2026-05-14)


### Bug Fixes

* **deps:** bump koa from 3.1.1 to 3.2.0 ([7f5ad66](https://github.com/ducktors/turborepo-remote-cache/commit/7f5ad66e09e29c11d475e7258d0b3279c5ce91e5))

## [2.8.6](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.5...v2.8.6) (2026-05-05)


### Bug Fixes

* bump @fastify/jwt to 10.0.0 and fastify-jwt-jwks to 3.0.0 ([c3dde35](https://github.com/ducktors/turborepo-remote-cache/commit/c3dde35d09e08e8c75c7005a8461768c01d6ad75))

## [2.8.5](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.4...v2.8.5) (2026-05-01)


### Bug Fixes

* **deps:** bump picomatch from 2.3.1 to 2.3.2 ([89d53f7](https://github.com/ducktors/turborepo-remote-cache/commit/89d53f7775a9e08fbe1f0edaa0340d39b44c0ade))

## [2.8.4](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.3...v2.8.4) (2026-04-15)


### Bug Fixes

* **deps:** bump fastify from 5.8.3 to 5.8.5 ([11de616](https://github.com/ducktors/turborepo-remote-cache/commit/11de616c18c9f569a97ff9f50abe6bfb722c114b))

## [2.8.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.2...v2.8.3) (2026-04-13)


### Bug Fixes

* move to node24 as default version ([b1ec9b9](https://github.com/ducktors/turborepo-remote-cache/commit/b1ec9b9b694a0658f880af0938256101bf7f615d))

## [2.8.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.1...v2.8.2) (2026-03-25)


### Bug Fixes

* **deps:** bump fastify from 5.8.1 to 5.8.3 ([cb3e8c9](https://github.com/ducktors/turborepo-remote-cache/commit/cb3e8c9b756ac47961fd6ca8a87f11f854561520))

## [2.8.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.8.0...v2.8.1) (2026-03-05)


### Bug Fixes

* **deps:** bump fastify from 5.7.3 to 5.8.1 ([78a53d9](https://github.com/ducktors/turborepo-remote-cache/commit/78a53d93b98176b7581770771b947c75bb6b1f96))

# [2.8.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.7.4...v2.8.0) (2026-02-27)


### Bug Fixes

* use 0.0.0.0 as default HOST and document HOST env var ([37be088](https://github.com/ducktors/turborepo-remote-cache/commit/37be0884e52cbda1c0b28c51453c136cbfb98645))


### Features

* add option to specify host via environment variable ([4880a4e](https://github.com/ducktors/turborepo-remote-cache/commit/4880a4e13849ca076ac7340c1bcc6e6cd44f7bac))

## [2.7.4](https://github.com/ducktors/turborepo-remote-cache/compare/v2.7.3...v2.7.4) (2026-02-24)


### Bug Fixes

* **deps:** bump ajv from 8.12.0 to 8.18.0 ([e3cb8b9](https://github.com/ducktors/turborepo-remote-cache/commit/e3cb8b9993de3b800889230943f1533502e49df9))

## [2.7.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.7.2...v2.7.3) (2026-02-12)


### Bug Fixes

* **deps:** bump jws from 4.0.0 to 4.0.1 ([f08e2ab](https://github.com/ducktors/turborepo-remote-cache/commit/f08e2abcce83c0ddafa34aade08f9adf4346c1c5))

## [2.7.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.7.1...v2.7.2) (2026-02-04)


### Bug Fixes

* bump nodejs to 20.20.0-alpine ([4cbb8fb](https://github.com/ducktors/turborepo-remote-cache/commit/4cbb8fb769535ee876db12693137bcfb5b4dd075))

## [2.7.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.7.0...v2.7.1) (2026-02-04)


### Bug Fixes

* **deps:** bump fastify from 5.3.2 to 5.7.3 ([2713c74](https://github.com/ducktors/turborepo-remote-cache/commit/2713c74ab007877518b8761d0e154f2748b8c3f6))
* update deps and release step ([4d0c6eb](https://github.com/ducktors/turborepo-remote-cache/commit/4d0c6ebf34e2b699333925b047efa17e48f9f5bd))

## [2.7.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.7.0...v2.7.1) (2026-02-04)


### Bug Fixes

* **deps:** bump fastify from 5.3.2 to 5.7.3 ([2713c74](https://github.com/ducktors/turborepo-remote-cache/commit/2713c74ab007877518b8761d0e154f2748b8c3f6))

# [2.7.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.6.2...v2.7.0) (2025-12-22)


### Bug Fixes

* **deps:** bump js-yaml from 4.1.0 to 4.1.1 ([21246ec](https://github.com/ducktors/turborepo-remote-cache/commit/21246ec918de8dde1ff1f9cc8f0893cdfb2080d2))
* linting ([8ada468](https://github.com/ducktors/turborepo-remote-cache/commit/8ada4686716bfdb982808eb9298d1c7fd1036435))


### Features

* add artifact signature verification ([69ffc31](https://github.com/ducktors/turborepo-remote-cache/commit/69ffc31f57cbc962b317092c698fc6ec77610601))
* add AUTH_MODE none ([f048db8](https://github.com/ducktors/turborepo-remote-cache/commit/f048db8962646d2b670948bfda53ab5183cea2c6))

## [2.6.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.6.1...v2.6.2) (2025-11-05)


### Bug Fixes

* **deps:** bump koa from 2.16.2 to 2.16.3 ([a17cb3e](https://github.com/ducktors/turborepo-remote-cache/commit/a17cb3e54b39da88a3b341c44ae994722442f3db))

## [2.6.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.6.0...v2.6.1) (2025-07-11)


### Bug Fixes

* update devDeps and fix lint error on s3.ts ([b6374e2](https://github.com/ducktors/turborepo-remote-cache/commit/b6374e2abcf0af121fa85823914db5b2d757c8a3))

# [2.6.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.5.0...v2.6.0) (2025-05-27)


### Bug Fixes

* clean-up request handler instantiation following latest version of aws sdk 3 recommendations ([5d17d46](https://github.com/ducktors/turborepo-remote-cache/commit/5d17d461b3e203c1240080bd0e662db11315e4af))
* make maxSockets as provider option ([9a1d0c5](https://github.com/ducktors/turborepo-remote-cache/commit/9a1d0c555dba5f7313ac9c78dd9e5411016fd1b7))


### Features

* **s3:** customize maxSockets parameter for the aws sdk ([250216e](https://github.com/ducktors/turborepo-remote-cache/commit/250216e0601d9a0949b2f39886364f5e2a4bfe01))

# [2.5.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.4.0...v2.5.0) (2025-04-22)


### Features

* add SSL support ([cc73331](https://github.com/ducktors/turborepo-remote-cache/commit/cc733310309d6acddc8245102a9c770a269c3fbe))
* add SSL support ([b78af84](https://github.com/ducktors/turborepo-remote-cache/commit/b78af84d1d47634eaca2bd41dee334a0b3f79815))
* add SSL support ([ad5409c](https://github.com/ducktors/turborepo-remote-cache/commit/ad5409cc53e7ded8edfd67ea18e98c4ea4c4d2a1))

# [2.4.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.9...v2.4.0) (2025-04-22)


### Features

* add HTTP/2 support via environment variable ([33e5efb](https://github.com/ducktors/turborepo-remote-cache/commit/33e5efb65b7d5e2fb3b1d93ed683c2af3ebac6fd))
* add HTTP2 flag to environment configuration and update app initialization ([04a43bc](https://github.com/ducktors/turborepo-remote-cache/commit/04a43bc398b0b17c48ee7271a714db08be4b2ac4))

## [2.3.9](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.8...v2.3.9) (2025-04-18)


### Bug Fixes

* **deps:** bump fastify from 5.3.1 to 5.3.2 ([ca2db8a](https://github.com/ducktors/turborepo-remote-cache/commit/ca2db8aaba98f7af2f6dfaeb1e56979080da280a))

## [2.3.8](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.7...v2.3.8) (2025-04-18)


### Bug Fixes

* **deps:** bump fastify from 5.1.0 to 5.3.1 ([12b3de9](https://github.com/ducktors/turborepo-remote-cache/commit/12b3de9fcc2c20f4e3d183e4828ff914e4a07d7a))

## [2.3.7](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.6...v2.3.7) (2025-04-14)


### Bug Fixes

* S3 - store upload promise early in order to complete createWriteStream ([a81cc85](https://github.com/ducktors/turborepo-remote-cache/commit/a81cc85fd235805ebe00b6da0d132ce4f73ca4f4))

## [2.3.6](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.5...v2.3.6) (2025-04-11)


### Bug Fixes

* **deps:** Migrate aws sdk to v3 ([7f33b6a](https://github.com/ducktors/turborepo-remote-cache/commit/7f33b6afd0e623bf0b8d04eeae8eecaef763954b))

## [2.3.5](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.4...v2.3.5) (2025-03-19)


### Bug Fixes

* remove expose port from dockerfile ([34e7272](https://github.com/ducktors/turborepo-remote-cache/commit/34e72726284308d3223b1f1d694762144c29799f))

## [2.3.4](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.3...v2.3.4) (2025-03-05)


### Bug Fixes

* simplify dockerfile and fix ghr docker image name ([4495504](https://github.com/ducktors/turborepo-remote-cache/commit/44955044efb5ad4bc1c3895e28b554c0d18df693))

## [2.3.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.2...v2.3.3) (2025-03-05)


### Bug Fixes

* change name of LOG_LEVEL_PROBE ([7e0641c](https://github.com/ducktors/turborepo-remote-cache/commit/7e0641cb48faa5a060ea5571ca02d895c105a2df))

## [2.3.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.1...v2.3.2) (2025-03-05)


### Bug Fixes

* pnpm audit fix ([4f64569](https://github.com/ducktors/turborepo-remote-cache/commit/4f645694d9ee292849cdab3e1057d54a2c63efce))

## [2.3.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.3.0...v2.3.1) (2025-02-20)


### Bug Fixes

* remove package.json import on status page ([ad63d6e](https://github.com/ducktors/turborepo-remote-cache/commit/ad63d6e057c883b888065139e037a2401186395f))

# [2.3.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.12...v2.3.0) (2025-02-20)


### Features

* Add JWT Authentication and Authorization ([4828fed](https://github.com/ducktors/turborepo-remote-cache/commit/4828fed5d4d9a1a8acd1c9be4be1c94b87521219))

## [2.2.12](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.11...v2.2.12) (2025-02-10)


### Bug Fixes

* update aws-sdk to patch GHSA-776f-qx25-q3cc ([96d3d71](https://github.com/ducktors/turborepo-remote-cache/commit/96d3d71a2322b17b130ef5f660e64b976960cc05))

## [2.2.11](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.10...v2.2.11) (2025-02-08)


### Bug Fixes

* Do not allow logger and loggerInstance to simultaneously exist in fastifyOptions ([6c69249](https://github.com/ducktors/turborepo-remote-cache/commit/6c6924997f7b81ef7e4745fdd54572c1331971bc))

## [2.2.10](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.9...v2.2.10) (2025-02-08)


### Bug Fixes

* remove corepack ([a4288f8](https://github.com/ducktors/turborepo-remote-cache/commit/a4288f8cd15cfdfdd07535bff167edd1f37856f6))

## [2.2.9](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.8...v2.2.9) (2025-02-08)


### Bug Fixes

* **deps:** update version of duplexify to 4.1.3 ([cb69b32](https://github.com/ducktors/turborepo-remote-cache/commit/cb69b32fc7786342b139a685fe4dc54d09808c57))

## [2.2.8](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.7...v2.2.8) (2024-11-29)


### Bug Fixes

* update node on dockerfile ([a9dd8cb](https://github.com/ducktors/turborepo-remote-cache/commit/a9dd8cb0269c1e2f5f4dc689e214c3b1e0042fdb))

## [2.2.7](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.6...v2.2.7) (2024-11-27)


### Bug Fixes

* change logger config ([5c7d495](https://github.com/ducktors/turborepo-remote-cache/commit/5c7d495d1e811f9fe4456b10e0f039d3e76bd9eb))
* logger options only accepts a configuration object [#479](https://github.com/ducktors/turborepo-remote-cache/issues/479) ([705d9bf](https://github.com/ducktors/turborepo-remote-cache/commit/705d9bfc31b78e2aaf49829c42e0ab3c7726451d))

## [2.2.6](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.5...v2.2.6) (2024-11-27)


### Bug Fixes

* update fastify and plugins to 5.0 ([d0be6ed](https://github.com/ducktors/turborepo-remote-cache/commit/d0be6edf336919e900091f14f6b5494d45777419))

## [2.2.5](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.4...v2.2.5) (2024-11-19)


### Bug Fixes

* **deps:** bump cross-spawn from 6.0.5 to 6.0.6 ([cba4fbd](https://github.com/ducktors/turborepo-remote-cache/commit/cba4fbdc4bafc366a39eb87143d950470ec0f33f))

## [2.2.4](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.3...v2.2.4) (2024-11-15)


### Bug Fixes

* **deps:** bump path-to-regexp from 6.2.1 to 6.3.0 ([60edba9](https://github.com/ducktors/turborepo-remote-cache/commit/60edba97e2faa6d3423111a36ae165384f7f7557))

## [2.2.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.2...v2.2.3) (2024-11-15)


### Bug Fixes

* **deps:** bump micromatch from 4.0.5 to 4.0.8 ([b24e0d3](https://github.com/ducktors/turborepo-remote-cache/commit/b24e0d3fe60439674de888dcee9889cd8451f888))

## [2.2.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.1...v2.2.2) (2024-11-15)


### Bug Fixes

* Use BODY_LIMIT when creating app ([c0d999f](https://github.com/ducktors/turborepo-remote-cache/commit/c0d999f7d8ef69950b2fb13374eef65901a1c712))

## [2.2.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.2.0...v2.2.1) (2024-06-11)


### Bug Fixes

* raise the bodyLimit to 50MB from 1MB ([968f422](https://github.com/ducktors/turborepo-remote-cache/commit/968f42254053988157cbfef147c73f5d76c22c9a))

# [2.2.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.1.5...v2.2.0) (2024-06-10)


### Features

* **ABS:** replace legacy azure-storage lib with @azure/storage-blob ([806f3c7](https://github.com/ducktors/turborepo-remote-cache/commit/806f3c712477256b4fbad708d73d5dc41773e30f))

## [2.1.5](https://github.com/ducktors/turborepo-remote-cache/compare/v2.1.4...v2.1.5) (2024-06-04)


### Bug Fixes

* use team or fallback to teamId ([85e1bdb](https://github.com/ducktors/turborepo-remote-cache/commit/85e1bdb9900380598cadd721aa097679649cd910))

## [2.1.4](https://github.com/ducktors/turborepo-remote-cache/compare/v2.1.3...v2.1.4) (2024-05-22)


### Bug Fixes

* **docker:** bump node from 20.13.0-alpine3.18 to 20.13.1-alpine3.18 ([716e82c](https://github.com/ducktors/turborepo-remote-cache/commit/716e82c944bb632e451ff43b324a6a0a4529981a))

## [2.1.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.1.2...v2.1.3) (2024-05-09)


### Bug Fixes

* **docker:** bump node from 20.11.1-alpine3.18 to 20.13.0-alpine3.18 ([43d49b5](https://github.com/ducktors/turborepo-remote-cache/commit/43d49b56ca2c873332f97dbbaff389e8d8851399))

## [2.1.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.1.1...v2.1.2) (2024-04-08)


### Bug Fixes

* package.json to reduce vulnerabilities ([473f191](https://github.com/ducktors/turborepo-remote-cache/commit/473f191ca2545b7fe299d2881e401f0e6bf59220))

## [2.1.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.1.0...v2.1.1) (2024-04-08)


### Bug Fixes

* bump node on dockerfile ([d130524](https://github.com/ducktors/turborepo-remote-cache/commit/d130524e300633ff06ecde8ba0d1b9ecf1df00e9))

# [2.1.0](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.9...v2.1.0) (2024-03-29)


### Features

* support minio ([0fb851f](https://github.com/ducktors/turborepo-remote-cache/commit/0fb851f9a142df1da64e73149d655f36acbe7e57))

## [2.0.9](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.8...v2.0.9) (2024-03-21)


### Bug Fixes

* **docs:** use recommended docker config for remote cache ([2f23bf4](https://github.com/ducktors/turborepo-remote-cache/commit/2f23bf4b60c167686307f401f90edb0c547e7832))

## [2.0.8](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.7...v2.0.8) (2023-12-05)


### Bug Fixes

* add pnpm overrides ([e0eecad](https://github.com/ducktors/turborepo-remote-cache/commit/e0eecad383a862dd700d34f00ee24ffb238c0ffc))

## [2.0.7](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.6...v2.0.7) (2023-12-04)


### Bug Fixes

* **docker:** bump node from `4b30609` to `984d561` ([7e66ca3](https://github.com/ducktors/turborepo-remote-cache/commit/7e66ca31c48960f5fc839accf298a6ad043573f9))

## [2.0.6](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.5...v2.0.6) (2023-11-30)


### Bug Fixes

* **docker:** bump node from 20.9.0-alpine3.17 to 20.10.0-alpine3.17 ([96a9f04](https://github.com/ducktors/turborepo-remote-cache/commit/96a9f0485b36df62d26a82a48817a3bc49acb08a))

## [2.0.5](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.4...v2.0.5) (2023-11-21)


### Bug Fixes

* **docker:** bump node from 21.1.0-alpine3.17 to 21.2.0-alpine3.17 ([adde832](https://github.com/ducktors/turborepo-remote-cache/commit/adde8327e8a5056e175b42282fd68532448c19cd))

## [2.0.4](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.3...v2.0.4) (2023-11-03)


### Bug Fixes

* **docker:** bump node from 21.0.0-alpine3.17 to 21.1.0-alpine3.17 ([bc97812](https://github.com/ducktors/turborepo-remote-cache/commit/bc9781232112c1809ea4d7f3afabe378a41cc8e4))

## [2.0.3](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.2...v2.0.3) (2023-10-24)


### Bug Fixes

* **docker:** bump node from 18.18.1-alpine3.17 to 18.18.2-alpine3.17 ([e993fdf](https://github.com/ducktors/turborepo-remote-cache/commit/e993fdf79545ee0a3cdceab9886cc8de8a5635b2))

## [2.0.2](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.1...v2.0.2) (2023-10-13)


### Bug Fixes

* **docker:** bump node from 18.18.0-alpine3.17 to 18.18.1-alpine3.17 ([5f00985](https://github.com/ducktors/turborepo-remote-cache/commit/5f00985bffab16e861ab06c0d1f2faea7b79130a))

## [2.0.1](https://github.com/ducktors/turborepo-remote-cache/compare/v2.0.0...v2.0.1) (2023-09-25)


### Bug Fixes

* update Vercel function handler ([8f9d5bb](https://github.com/ducktors/turborepo-remote-cache/commit/8f9d5bb1bca9c583fa7d698148e0f96bd81cc2b1))

# [2.0.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.15.1...v2.0.0) (2023-09-22)


### Features

* update package.json exports field ([17f9c6f](https://github.com/ducktors/turborepo-remote-cache/commit/17f9c6ff67bd30f433dcb63d73c642464d8a6344))
* use tsx, biome and node --test ([61f018a](https://github.com/ducktors/turborepo-remote-cache/commit/61f018a10aaa6bd833b3a9055c1c596c6b00037c))


### BREAKING CHANGES

* use ES2022 and ESM as compile target

## [1.15.1](https://github.com/ducktors/turborepo-remote-cache/compare/v1.15.0...v1.15.1) (2023-09-20)


### Bug Fixes

* **docker:** bump node from 18.17.1-alpine3.17 to 18.18.0-alpine3.17 ([57b84e8](https://github.com/ducktors/turborepo-remote-cache/commit/57b84e85b6d541679f55993213cee9509ccf8a13))

# [1.15.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.14.7...v1.15.0) (2023-08-25)


### Features

* allow logging on file ([2f0b9c0](https://github.com/ducktors/turborepo-remote-cache/commit/2f0b9c07834b7798dba14b1475eb4420a52c325b))

## [1.14.7](https://github.com/ducktors/turborepo-remote-cache/compare/v1.14.6...v1.14.7) (2023-08-21)


### Bug Fixes

* **docker:** bump node from 18.17.0-alpine3.17 to 18.17.1-alpine3.17 ([940f4e9](https://github.com/ducktors/turborepo-remote-cache/commit/940f4e9417007123055e3e3b68f33f46ba5cf92e))

## [1.14.6](https://github.com/ducktors/turborepo-remote-cache/compare/v1.14.5...v1.14.6) (2023-08-09)


### Bug Fixes

* **docker:** bump node from `e2a7e89` to `e0641d0` ([b534b64](https://github.com/ducktors/turborepo-remote-cache/commit/b534b64dba3b79481adac979ca4d1b680bc070ad))

## [1.14.5](https://github.com/ducktors/turborepo-remote-cache/compare/v1.14.4...v1.14.5) (2023-08-09)


### Bug Fixes

* **docker:** bump node from `d04e594` to `e2a7e89` ([3163a05](https://github.com/ducktors/turborepo-remote-cache/commit/3163a05dcae5f753e992111058b28c800b3547ce))

## [1.14.4](https://github.com/ducktors/turborepo-remote-cache/compare/v1.14.3...v1.14.4) (2023-08-03)


### Bug Fixes

* remove pnpm from package engine ([ce435e0](https://github.com/ducktors/turborepo-remote-cache/commit/ce435e0566e73498bb09e02144d8478e8428cbc1))

## [1.14.3](https://github.com/ducktors/turborepo-remote-cache/compare/v1.14.2...v1.14.3) (2023-07-21)


### Bug Fixes

* **docker:** bump node from 18.16.1-alpine3.17 to 18.17.0-alpine3.17 ([e247c19](https://github.com/ducktors/turborepo-remote-cache/commit/e247c19abd2cce093bec6a9c3a05cb2ab08b97fa))

## [1.14.2](https://github.com/ducktors/turborepo-remote-cache/compare/v1.14.1...v1.14.2) (2023-06-23)


### Bug Fixes

* **docker:** bump node from 18.15.0-alpine3.17 to 18.16.1-alpine3.17 ([8a97f95](https://github.com/ducktors/turborepo-remote-cache/commit/8a97f95177abc8ef0c982fd7a9925796595513b3))

## [1.14.1](https://github.com/ducktors/turborepo-remote-cache/compare/v1.14.0...v1.14.1) (2023-03-27)


### Bug Fixes

* **docker:** bump node from `f605fcd` to `ffc770c` ([3524d08](https://github.com/ducktors/turborepo-remote-cache/commit/3524d088e4fa730bd3203c4d0426d2e12aa73851))
* **docker:** bump node from `f605fcd` to `ffc770c` ([b731acd](https://github.com/ducktors/turborepo-remote-cache/commit/b731acdc3c9f062b5c9609689337417549df249f))
* update fastify/aws-lambda ([45cc851](https://github.com/ducktors/turborepo-remote-cache/commit/45cc85185ede652d5b20e2ea05eeba553f4e6c21))

# [1.14.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.13.3...v1.14.0) (2023-03-21)


### Features

* unprotected health route ([7f68884](https://github.com/ducktors/turborepo-remote-cache/commit/7f6888494ae0e5e23a440df6c811e684ec6fa7ef))
* unprotected unversioned health route ([3fe7e2c](https://github.com/ducktors/turborepo-remote-cache/commit/3fe7e2cc5f3028ddcdd927e9c020c0772304c719))

## [1.13.3](https://github.com/ducktors/turborepo-remote-cache/compare/v1.13.2...v1.13.3) (2023-03-21)


### Bug Fixes

* **docker:** bump node from 18.14.2-alpine3.17 to 18.15.0-alpine3.17 ([f9d6260](https://github.com/ducktors/turborepo-remote-cache/commit/f9d62600dcf4a714d13909d7d040ad30759e387b))

## [1.13.2](https://github.com/ducktors/turborepo-remote-cache/compare/v1.13.1...v1.13.2) (2023-02-26)


### Bug Fixes

* **docker:** bump node from 18.14.1-alpine3.17 to 18.14.2-alpine3.17 ([c4099cc](https://github.com/ducktors/turborepo-remote-cache/commit/c4099ccc4aa97dfaf72823c0294339268778ebef))

## [1.13.1](https://github.com/ducktors/turborepo-remote-cache/compare/v1.13.0...v1.13.1) (2023-02-20)


### Bug Fixes

* **docker:** bump node from 18.14.0-alpine3.17 to 18.14.1-alpine3.17 ([872226f](https://github.com/ducktors/turborepo-remote-cache/commit/872226f62f0f29f5f046ef8787b320b56c954b3c))

# [1.13.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.12.3...v1.13.0) (2023-02-10)


### Bug Fixes

* return the reply object ([4d0b3cb](https://github.com/ducktors/turborepo-remote-cache/commit/4d0b3cbf42a735c5581c1b5567f71e220e29afee))
* Set content type explicitly ([8f87111](https://github.com/ducktors/turborepo-remote-cache/commit/8f87111ad727ecf4ddc2e7660e750126f47268ec))


### Features

* update to fastify 4 ([0384fb4](https://github.com/ducktors/turborepo-remote-cache/commit/0384fb4362a0364771c0c9c3644df59f4aaa096f))

## [1.12.3](https://github.com/ducktors/turborepo-remote-cache/compare/v1.12.2...v1.12.3) (2023-02-08)


### Bug Fixes

* **deps:** bump @google-cloud/storage from 6.4.1 to 6.9.1 ([c6901c8](https://github.com/ducktors/turborepo-remote-cache/commit/c6901c84ac39f58ae9e2d4ec10eed69ca089a03c))
* **deps:** bump @google-cloud/storage to 6.9.2 ([8e5c327](https://github.com/ducktors/turborepo-remote-cache/commit/8e5c327cb197dfbb356ae6fa4771b6c1fe286a27))
* **deps:** bump @hapi/boom from 9.1.4 to 10.0.0 ([6efbff4](https://github.com/ducktors/turborepo-remote-cache/commit/6efbff4bef3aa6979935dce34050fe35e693170d))
* **deps:** bump @sinclair/typebox from 0.23.1 to 0.25.21 ([48b0047](https://github.com/ducktors/turborepo-remote-cache/commit/48b0047cb54dd22b7be395eaa141706e949e2e15))
* **deps:** bump aws-sdk from 2.1053.0 to 2.1308.0 ([a34ab72](https://github.com/ducktors/turborepo-remote-cache/commit/a34ab725d73e7cd94708062dd8df7fc651e77be4))
* **deps:** bump pino-pretty from 7.3.0 to 9.1.1 ([207a9e6](https://github.com/ducktors/turborepo-remote-cache/commit/207a9e65a8eda33fda6f3f8b68933056f877c16c))

## [1.12.2](https://github.com/ducktors/turborepo-remote-cache/compare/v1.12.1...v1.12.2) (2023-02-06)


### Bug Fixes

* **deps:** bump tslib from 2.3.1 to 2.5.0 ([18cffd8](https://github.com/ducktors/turborepo-remote-cache/commit/18cffd83338378e8ac2a0b4e5e20d7afbda1db67))

## [1.12.1](https://github.com/ducktors/turborepo-remote-cache/compare/v1.12.0...v1.12.1) (2023-02-05)


### Bug Fixes

* **deps:** update fastify-autoload, ajv and env-schema ([b2ded8f](https://github.com/ducktors/turborepo-remote-cache/commit/b2ded8fd8a2ed1ac00462a725b06236a61079ae7))

# [1.12.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.11.0...v1.12.0) (2023-02-03)


### Features

* **docker:** update nodejs on docker image ([f24352e](https://github.com/ducktors/turborepo-remote-cache/commit/f24352ef107dbb8d1894e92c4b79326400a91a4a))

# [1.11.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.10.2...v1.11.0) (2023-02-02)


### Features

* add azure blob storage support ([c4bd04d](https://github.com/ducktors/turborepo-remote-cache/commit/c4bd04dfc0b1c987f8eb954e387750edf9d61b0b))

## [1.10.2](https://github.com/ducktors/turborepo-remote-cache/compare/v1.10.1...v1.10.2) (2023-01-16)


### Bug Fixes

* update fastify to v3.29.4 ([b2133a5](https://github.com/ducktors/turborepo-remote-cache/commit/b2133a58f3e7fa2074cd2bdef63c2fecf42c0dfd))


## [1.10.1](https://github.com/ducktors/turborepo-remote-cache/compare/v1.10.0...v1.10.1) (2022-12-20)


### Bug Fixes

* minor doc fixes ([4c5e166](https://github.com/ducktors/turborepo-remote-cache/commit/4c5e166e405551db577615023e72ebd11718d07b))

# [1.10.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.9.0...v1.10.0) (2022-12-14)


### Bug Fixes

* fix navigation ([9aa97f2](https://github.com/ducktors/turborepo-remote-cache/commit/9aa97f2e2c52ff81907f0bcc87f010fe36768b62))
* Move lambda docs into deployment instructions ([65a42ec](https://github.com/ducktors/turborepo-remote-cache/commit/65a42ecdc25713bd81a0357e922a74ad21cce123))


### Features

* add docs on local environment variables ([cb0c35f](https://github.com/ducktors/turborepo-remote-cache/commit/cb0c35fae323d722c1180eb2a21c2ded4b808b11))
* how to run in aws lambda ([ff30348](https://github.com/ducktors/turborepo-remote-cache/commit/ff30348b6d132116e641ae1c5fd5cbe32ad84b19))
* provide aws proxy handler ([9dcf280](https://github.com/ducktors/turborepo-remote-cache/commit/9dcf280d478e9289c6e44d3afa73c80e27725422))

# [1.9.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.8.0...v1.9.0) (2022-12-13)


### Features

* use AWS_SESSION_TOKEN ([90cadc6](https://github.com/ducktors/turborepo-remote-cache/commit/90cadc6a51b39847d166e85ba6ed1be9ea09a412))

# [1.8.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.7.4...v1.8.0) (2022-11-12)


### Bug Fixes

* add missing comma, silent is not a valid loglevel, log only errors instead ([a8ec568](https://github.com/ducktors/turborepo-remote-cache/commit/a8ec5680e04cb8c090e1ba05ab13f72feeb70ce0))
* use file for commitizen config ([7623239](https://github.com/ducktors/turborepo-remote-cache/commit/762323949bcf928480a74695063c71573211e769))


### Features

* add status endpoint ([a0a1cd7](https://github.com/ducktors/turborepo-remote-cache/commit/a0a1cd7c8cba310ed71719e8a15575dc6273b1c7))

## [1.7.4](https://github.com/ducktors/turborepo-remote-cache/compare/v1.7.3...v1.7.4) (2022-11-05)


### Bug Fixes

* replace npm ci with npm i to allow build on arm ([76f895d](https://github.com/ducktors/turborepo-remote-cache/commit/76f895d64fe41d7df220d6e181ce7ebef0c6ba09))

## [1.7.3](https://github.com/ducktors/turborepo-remote-cache/compare/v1.7.2...v1.7.3) (2022-11-05)


### Bug Fixes

* [#32](https://github.com/ducktors/turborepo-remote-cache/issues/32), [#62](https://github.com/ducktors/turborepo-remote-cache/issues/62) ([1052cb7](https://github.com/ducktors/turborepo-remote-cache/commit/1052cb7aaa97d8f4411af82a09234d65d0f54941))
* remove mapped envs ([ea614b3](https://github.com/ducktors/turborepo-remote-cache/commit/ea614b370bcdf9c62e9bbd88c193693d84ce5054))
* typescript ([2f2902e](https://github.com/ducktors/turborepo-remote-cache/commit/2f2902ec7b8a3f0f12a994ea7da3cc8d3e5c17ed))
* update dockerfile ([e03a900](https://github.com/ducktors/turborepo-remote-cache/commit/e03a9007bb327cca61563fe9a7783ef97b369b70))

## [1.7.2](https://github.com/ducktors/turborepo-remote-cache/compare/v1.7.1...v1.7.2) (2022-11-04)


### Bug Fixes

* remove need for VERCEL_* ([9e6dd06](https://github.com/ducktors/turborepo-remote-cache/commit/9e6dd0621d4786da0456d3cab254e29bb4c03d63))

## [1.7.1](https://github.com/ducktors/turborepo-remote-cache/compare/v1.7.0...v1.7.1) (2022-11-03)


### Bug Fixes

* Fixed problem with GCS_PRIVATE_KEY being escaped and causing an error ([59d5d5d](https://github.com/ducktors/turborepo-remote-cache/commit/59d5d5df8a236894854a840922c05e864e35cca1))

# [1.7.0](https://github.com/ducktors/turborepo-remote-cache/compare/v1.6.7...v1.7.0) (2022-10-14)


### Features

* trigger release of head support [#50](https://github.com/ducktors/turborepo-remote-cache/issues/50) ([bc3bd8a](https://github.com/ducktors/turborepo-remote-cache/commit/bc3bd8a4b83b87e65805f7a982201125436d1ccb))

## [1.6.7](https://github.com/ducktors/turborepo-remote-cache/compare/v1.6.6...v1.6.7) (2022-10-11)


### Bug Fixes

* don't require AWS env vars ([33ffe5e](https://github.com/ducktors/turborepo-remote-cache/commit/33ffe5e18083e65a3f084e103cf0e5054b136d41))

## [1.6.6](https://github.com/ducktors/turborepo-remote-cache/compare/v1.6.5...v1.6.6) (2022-09-27)


### Bug Fixes

* update node ([cf0db61](https://github.com/ducktors/turborepo-remote-cache/commit/cf0db6194d9bf2e25b5ce1e273308c52d6110632))

## [1.6.5](https://github.com/ducktors/turborepo-remote-cache/compare/v1.6.4...v1.6.5) (2022-09-15)


### Bug Fixes

* enable npm autopublish ([11c01d9](https://github.com/ducktors/turborepo-remote-cache/commit/11c01d951580829a5d5f09e601727058900a214d))

## [1.6.4](https://github.com/ducktors/turborepo-remote-cache/compare/v1.6.3...v1.6.4) (2022-09-15)


### Bug Fixes

* adds ignore-script on dockerimage ([2e4f4d2](https://github.com/ducktors/turborepo-remote-cache/commit/2e4f4d2639d0dcd94598935e4bb558f29b2379f7))

## [1.6.3](https://github.com/ducktors/turborepo-remote-cache/compare/v1.6.2...v1.6.3) (2022-09-15)


### Bug Fixes

* updates docker workflow event trigger ([7a96374](https://github.com/ducktors/turborepo-remote-cache/commit/7a9637475c55f9954e4025502fd1d1e46148bae6))

## [1.6.2](https://github.com/ducktors/turborepo-remote-cache/compare/v1.6.1...v1.6.2) (2022-09-15)


### Bug Fixes

* renames workflows ([9495a8f](https://github.com/ducktors/turborepo-remote-cache/commit/9495a8fe78827858c9d7f15a847c7632e895ac75))
* updates release workflow ([3741bac](https://github.com/ducktors/turborepo-remote-cache/commit/3741bac136e907e0f8d6f9dc6e5e5e28d39be115))
