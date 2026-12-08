# Changelog

## v0.0.7

[compare changes](https://github.com/xcvzmoon/open-fms/compare/v0.0.6...v0.0.7)

### 🚀 Enhancements

- **database:** Track S3 multipart upload ids on upload sessions ([14cdbb9](https://github.com/xcvzmoon/open-fms/commit/14cdbb9))
- **lifecycle:** Persist upload session mode on create ([5027f84](https://github.com/xcvzmoon/open-fms/commit/5027f84))
- **api:** Seal resumable parts with S3 multipart uploads ([1d8f932](https://github.com/xcvzmoon/open-fms/commit/1d8f932))

### 🔥 Performance

- **scan:** Index pending jobs in claim order ([fa4620b](https://github.com/xcvzmoon/open-fms/commit/fa4620b))

### 🩹 Fixes

- **ci:** Use RustFS image and self-create storage test buckets ([21c0c7f](https://github.com/xcvzmoon/open-fms/commit/21c0c7f))
- **ci:** Run RustFS as root so tmpfs data is writable ([a549e4e](https://github.com/xcvzmoon/open-fms/commit/a549e4e))
- **database:** Enforce caller ownership and atomic audit state ([a016f84](https://github.com/xcvzmoon/open-fms/commit/a016f84))
- **uploads:** Bound transfers and fence scan lifecycle recovery ([fd135a5](https://github.com/xcvzmoon/open-fms/commit/fd135a5))
- **auth:** Enforce credential policies and verified onboarding ([8cda9ad](https://github.com/xcvzmoon/open-fms/commit/8cda9ad))
- **auth:** Clone Nitro requests before setting trusted IP headers ([2b92ed0](https://github.com/xcvzmoon/open-fms/commit/2b92ed0))
- **docs:** Bundle icons and load the custom Nuxt config ([2fb783f](https://github.com/xcvzmoon/open-fms/commit/2fb783f))
- **ci:** Install docs dependencies before repository checks ([b0c4d3c](https://github.com/xcvzmoon/open-fms/commit/b0c4d3c))
- **docs:** Restore neutral feature grid background ([96bbbf1](https://github.com/xcvzmoon/open-fms/commit/96bbbf1))
- **test:** Await upload stream completion without lint errors ([cbcdd35](https://github.com/xcvzmoon/open-fms/commit/cbcdd35))
- **db:** Upgrade migration snapshots for Drizzle RC 6 ([8eebbe7](https://github.com/xcvzmoon/open-fms/commit/8eebbe7))
- **compose:** Resolve test port schema diagnostics ([2370d52](https://github.com/xcvzmoon/open-fms/commit/2370d52))
- **uploads:** Isolate advisory locks from the main database pool ([90d6f2b](https://github.com/xcvzmoon/open-fms/commit/90d6f2b))
- **downloads:** Require the promoted object ETag ([dede2c9](https://github.com/xcvzmoon/open-fms/commit/dede2c9))
- **scan:** Allow lease renewal during object promotion ([0159fe4](https://github.com/xcvzmoon/open-fms/commit/0159fe4))
- **cleanup:** Drain eligible files in bounded pages ([ddb6b9e](https://github.com/xcvzmoon/open-fms/commit/ddb6b9e))
- **reconcile:** Verify object identity in checkpointed batches ([ba2fb37](https://github.com/xcvzmoon/open-fms/commit/ba2fb37))
- **signup:** Reuse the transaction connection for policy reads ([a48af52](https://github.com/xcvzmoon/open-fms/commit/a48af52))
- **registration:** Make enrollment recovery safe ([bb39272](https://github.com/xcvzmoon/open-fms/commit/bb39272))
- **credentials:** Stage key rotation before revocation ([d8f3412](https://github.com/xcvzmoon/open-fms/commit/d8f3412))
- **auth:** Keep caller and key rate limits independent ([641ffde](https://github.com/xcvzmoon/open-fms/commit/641ffde))
- **readiness:** Bound and coalesce database probes ([e0689b4](https://github.com/xcvzmoon/open-fms/commit/e0689b4))
- **scan:** Unlink the spool before writing file contents ([c479b05](https://github.com/xcvzmoon/open-fms/commit/c479b05))
- **scan:** Persist diagnostics with file verdicts ([2607f80](https://github.com/xcvzmoon/open-fms/commit/2607f80))
- **scan:** Preserve attempts on shutdown and bound lease recovery ([94c2074](https://github.com/xcvzmoon/open-fms/commit/94c2074))
- **api:** Update the OpenAPI version to 0.0.6 ([22e41d9](https://github.com/xcvzmoon/open-fms/commit/22e41d9))

### 💅 Refactors

- **auth:** Use Better Auth native API key permissions ([de6afa1](https://github.com/xcvzmoon/open-fms/commit/de6afa1))

### 📖 Documentation

- Document audit resolutions and deployment requirements ([a26f4ce](https://github.com/xcvzmoon/open-fms/commit/a26f4ce))
- **auth:** Document permission cutover and verification evidence ([2dc6db0](https://github.com/xcvzmoon/open-fms/commit/2dc6db0))
- **examples:** Add curl Python and TypeScript integration guides ([c20945f](https://github.com/xcvzmoon/open-fms/commit/c20945f))
- **scan:** Describe worker shutdown and lease recovery ([68ccdc2](https://github.com/xcvzmoon/open-fms/commit/68ccdc2))
- **api:** Describe the readiness deadline ([36f0d76](https://github.com/xcvzmoon/open-fms/commit/36f0d76))
- **auth:** Clarify caller-wide rate limits ([ed1f3f1](https://github.com/xcvzmoon/open-fms/commit/ed1f3f1))

### 🏡 Chore

- Run storage integration suite against MinIO in CI ([68d1286](https://github.com/xcvzmoon/open-fms/commit/68d1286))
- Resolve runtime lint warnings without changing operation order ([e3a1ee3](https://github.com/xcvzmoon/open-fms/commit/e3a1ee3))
- Bump vite+ to v1.9.0 ([786ee6a](https://github.com/xcvzmoon/open-fms/commit/786ee6a))
- Pin the version of dependencies ([afe8ee9](https://github.com/xcvzmoon/open-fms/commit/afe8ee9))
- Update Open FMS package metadata ([f0c643c](https://github.com/xcvzmoon/open-fms/commit/f0c643c))
- **db:** Resolve database lint findings ([008f51c](https://github.com/xcvzmoon/open-fms/commit/008f51c))
- **files:** Resolve storage and scan pipeline lint findings ([16e46ac](https://github.com/xcvzmoon/open-fms/commit/16e46ac))
- **mailer:** Resolve mailer lint findings ([f96ff61](https://github.com/xcvzmoon/open-fms/commit/f96ff61))
- **api:** Resolve API lint findings ([ce78318](https://github.com/xcvzmoon/open-fms/commit/ce78318))
- **lint:** Expand the Oxlint ruleset ([639a9b8](https://github.com/xcvzmoon/open-fms/commit/639a9b8))
- **skills:** Add the new-line-spacing skill ([322e238](https://github.com/xcvzmoon/open-fms/commit/322e238))
- Remove brain dir ([7558e04](https://github.com/xcvzmoon/open-fms/commit/7558e04))

### ✅ Tests

- **storage:** Cover adapter and resumable flows on real S3 ([e9730d9](https://github.com/xcvzmoon/open-fms/commit/e9730d9))
- Clean up asynchronous fixtures and lint warnings ([0c49cf3](https://github.com/xcvzmoon/open-fms/commit/0c49cf3))

### 🎨 Styles

- Format compose.storage.yml ([fe7f018](https://github.com/xcvzmoon/open-fms/commit/fe7f018))
- Clarify TypeScript statement spacing ([a88e895](https://github.com/xcvzmoon/open-fms/commit/a88e895))

### 🤖 CI

- Validate audit resolutions with disposable service fixtures ([aa32bde](https://github.com/xcvzmoon/open-fms/commit/aa32bde))

### ❤️ Contributors

- Mon Albert Gamil ([@xcvzmoon](https://github.com/xcvzmoon))

## v0.0.6

[compare changes](https://github.com/xcvzmoon/open-fms/compare/v0.0.5...v0.0.6)

### 🚀 Enhancements

- **database:** Add readyz ping helper and otel deps ([c4b1797](https://github.com/xcvzmoon/open-fms/commit/c4b1797))
- **api:** Add health endpoints otel bootstrap and canary ([ef2612d](https://github.com/xcvzmoon/open-fms/commit/ef2612d))
- **lifecycle:** Add scanning transition and sealed etag promotion check ([ed6e651](https://github.com/xcvzmoon/open-fms/commit/ed6e651))
- **api:** Add openapi scalar docs and drop unused lru-cache ([ae09664](https://github.com/xcvzmoon/open-fms/commit/ae09664))
- **database:** Reconcile storage objects and upsert caller credentials ([a080f4f](https://github.com/xcvzmoon/open-fms/commit/a080f4f))
- **api:** Add reconcile sweeper and storage canary ([0ac82f8](https://github.com/xcvzmoon/open-fms/commit/0ac82f8))

### 🩹 Fixes

- **ci:** Build workspace packages before release checks ([0896ba1](https://github.com/xcvzmoon/open-fms/commit/0896ba1))
- **api:** Align scheduled task names with nitro scanner ([8979e17](https://github.com/xcvzmoon/open-fms/commit/8979e17))
- **docs:** Type-safe nuxt config for pages base url ([bf1b2db](https://github.com/xcvzmoon/open-fms/commit/bf1b2db))
- **docs:** Set pages base url for github pages assets ([f125513](https://github.com/xcvzmoon/open-fms/commit/f125513))

### 📖 Documentation

- Replace plan and todo with comprehensive project docs ([bdadd22](https://github.com/xcvzmoon/open-fms/commit/bdadd22))
- Add undocs documentation site ([fb28711](https://github.com/xcvzmoon/open-fms/commit/fb28711))
- Restyle undocs landing with geist and included grid ([a17b73b](https://github.com/xcvzmoon/open-fms/commit/a17b73b))

### 🏡 Chore

- **todo:** Mark t14 as completed ([17095d2](https://github.com/xcvzmoon/open-fms/commit/17095d2))
- **todo:** Mark t15 as completed ([f13bee7](https://github.com/xcvzmoon/open-fms/commit/f13bee7))
- **todo:** Mark t16 as completed ([cb854bf](https://github.com/xcvzmoon/open-fms/commit/cb854bf))

### ✅ Tests

- **lifecycle:** Cover integration scenarios with controllable storage ([4dfe371](https://github.com/xcvzmoon/open-fms/commit/4dfe371))
- Cover token email and scan edge cases ([d9c7143](https://github.com/xcvzmoon/open-fms/commit/d9c7143))

### 🎨 Styles

- **docs:** Format markdown ([9614dd9](https://github.com/xcvzmoon/open-fms/commit/9614dd9))

### 🤖 CI

- Deploy docs to github pages ([8c39a07](https://github.com/xcvzmoon/open-fms/commit/8c39a07))

### ❤️ Contributors

- Mon Albert Gamil ([@xcvzmoon](https://github.com/xcvzmoon))

## v0.0.5

[compare changes](https://github.com/xcvzmoon/open-fms/compare/v0.0.4...v0.0.5)

### 🚀 Enhancements

- **database:** Claim scan jobs and load files for workers ([cc81c5b](https://github.com/xcvzmoon/open-fms/commit/cc81c5b))
- **scan-worker:** Add claim checks clamav and lifecycle verdicts ([0bebb10](https://github.com/xcvzmoon/open-fms/commit/0bebb10))
- **storage:** Support range reads on get object ([c20184d](https://github.com/xcvzmoon/open-fms/commit/c20184d))
- **api:** Proxy clean downloads with range support ([2652761](https://github.com/xcvzmoon/open-fms/commit/2652761))
- **database:** Add sweep queries and lifecycle expire purge ([94631d7](https://github.com/xcvzmoon/open-fms/commit/94631d7))
- **api:** Schedule nitro sweep tasks for expiry and purge ([442254c](https://github.com/xcvzmoon/open-fms/commit/442254c))

### 🩹 Fixes

- **deps:** Pin typescript 6 so pack does not use experimental tsgo ([d4ce891](https://github.com/xcvzmoon/open-fms/commit/d4ce891))
- **packages:** Export dist entrypoints from built packages ([43055cb](https://github.com/xcvzmoon/open-fms/commit/43055cb))

### 🏡 Chore

- **todo:** Mark t11 as completed ([5daf80d](https://github.com/xcvzmoon/open-fms/commit/5daf80d))
- **todo:** Mark t12 as completed ([493e548](https://github.com/xcvzmoon/open-fms/commit/493e548))
- **todo:** Mark t13 as completed ([3453d73](https://github.com/xcvzmoon/open-fms/commit/3453d73))

### 🤖 CI

- Build scan-worker package before checks ([b47dc8f](https://github.com/xcvzmoon/open-fms/commit/b47dc8f))

### ❤️ Contributors

- Mon Albert Gamil ([@xcvzmoon](https://github.com/xcvzmoon))

## v0.0.4

[compare changes](https://github.com/xcvzmoon/open-fms/compare/v0.0.3...v0.0.4)

### 🚀 Enhancements

- **database:** Add registration tokens setup codes and upload passes ([0487fb4](https://github.com/xcvzmoon/open-fms/commit/0487fb4))
- **api:** Add registration flows for signup keys and passes ([0bce4bc](https://github.com/xcvzmoon/open-fms/commit/0bce4bc))
- **storage:** Add single s3 adapter with put presigning ([3922921](https://github.com/xcvzmoon/open-fms/commit/3922921))
- **database:** Load storage backend rows for adapter config ([249e086](https://github.com/xcvzmoon/open-fms/commit/249e086))
- **lifecycle:** Add guarded file state machine and quota ops ([4234c1d](https://github.com/xcvzmoon/open-fms/commit/4234c1d))
- **api:** Add upload routes with streaming hash and complete ([8ceee1e](https://github.com/xcvzmoon/open-fms/commit/8ceee1e))
- **database:** Load file records for upload ownership checks ([8b4cb8c](https://github.com/xcvzmoon/open-fms/commit/8b4cb8c))

### 🩹 Fixes

- **api:** Resolve tilde alias in nitro config ([91e1b46](https://github.com/xcvzmoon/open-fms/commit/91e1b46))
- **ci:** Build all open-fms packages and export source types ([d653278](https://github.com/xcvzmoon/open-fms/commit/d653278))

### 🏡 Chore

- **todo:** Mark t7 as completed ([af2f64b](https://github.com/xcvzmoon/open-fms/commit/af2f64b))
- **todo:** Mark t8 as completed ([f68fc9f](https://github.com/xcvzmoon/open-fms/commit/f68fc9f))
- **todo:** Mark t9 as completed ([33ed666](https://github.com/xcvzmoon/open-fms/commit/33ed666))
- **todo:** Mark t10 as completed ([1143a0f](https://github.com/xcvzmoon/open-fms/commit/1143a0f))

### ✅ Tests

- Cover token security signup domain and env ([8135ed2](https://github.com/xcvzmoon/open-fms/commit/8135ed2))

### ❤️ Contributors

- Mon Albert Gamil ([@xcvzmoon](https://github.com/xcvzmoon))

## v0.0.3

[compare changes](https://github.com/xcvzmoon/open-fms/compare/v0.0.2...v0.0.3)

### 🚀 Enhancements

- **database:** Add better auth schema and migration ([cbb9be0](https://github.com/xcvzmoon/open-fms/commit/cbb9be0))
- **mailer:** Add typed auth mail dispatch with mock and smtp ([88bf99e](https://github.com/xcvzmoon/open-fms/commit/88bf99e))
- **api:** Wire better auth middleware and auth email hooks ([d4d8b88](https://github.com/xcvzmoon/open-fms/commit/d4d8b88))
- **api:** Validate auth env and attach caller policy ([f302bf7](https://github.com/xcvzmoon/open-fms/commit/f302bf7))
- **database:** Add caller policy query for auth context ([aee5feb](https://github.com/xcvzmoon/open-fms/commit/aee5feb))

### 🩹 Fixes

- **plan:** Format file ([747d587](https://github.com/xcvzmoon/open-fms/commit/747d587))
- **api:** Validate auth context user with valibot ([abd8a20](https://github.com/xcvzmoon/open-fms/commit/abd8a20))
- **api:** Type h3 event context with direct h3 dependency ([035a8e6](https://github.com/xcvzmoon/open-fms/commit/035a8e6))
- **ci:** Build open-fms packages and export source entries ([14bc386](https://github.com/xcvzmoon/open-fms/commit/14bc386))
- **mailer:** Reuse transport and remove unused queue types ([0dce4df](https://github.com/xcvzmoon/open-fms/commit/0dce4df))
- **packages:** Export source entrypoints for workspace packages ([7610966](https://github.com/xcvzmoon/open-fms/commit/7610966))

### 📖 Documentation

- **plan:** Add registration rules build order invariants and get policy ([1310b4a](https://github.com/xcvzmoon/open-fms/commit/1310b4a))
- Record better auth mail env and plan notes ([cb5026c](https://github.com/xcvzmoon/open-fms/commit/cb5026c))

### 🏡 Chore

- **todo:** Mark t5 as completed ([c60d0ec](https://github.com/xcvzmoon/open-fms/commit/c60d0ec))

### ✅ Tests

- **api:** Cover auth env and public paths ([b3c39bb](https://github.com/xcvzmoon/open-fms/commit/b3c39bb))

### ❤️ Contributors

- Mon Albert Gamil ([@xcvzmoon](https://github.com/xcvzmoon))

## v0.0.2

[compare changes](https://github.com/xcvzmoon/open-fms/compare/v0.0.1...v0.0.2)

### 🚀 Enhancements

- **database:** Add postgres client, fms schema, and column helpers ([b8f5335](https://github.com/xcvzmoon/open-fms/commit/b8f5335))
- **database:** Define fms tables with indexes and audit helpers ([1c48962](https://github.com/xcvzmoon/open-fms/commit/1c48962))
- **database:** Add drizzle migration pipeline for fms schema ([b9b8e73](https://github.com/xcvzmoon/open-fms/commit/b9b8e73))

### 🏡 Chore

- **database:** Add uuid to catalog and package deps ([e084f09](https://github.com/xcvzmoon/open-fms/commit/e084f09))
- **todo:** Mark t2 as completed ([26d0c4f](https://github.com/xcvzmoon/open-fms/commit/26d0c4f))
- **todo:** Mark t3 as completed ([efb5b61](https://github.com/xcvzmoon/open-fms/commit/efb5b61))
- **todo:** Mark t4 as completed ([e43c347](https://github.com/xcvzmoon/open-fms/commit/e43c347))

### ✅ Tests

- **database:** Cover column helpers and fms schema ([a2f2057](https://github.com/xcvzmoon/open-fms/commit/a2f2057))
- **database:** Cover table placement columns and indexes ([b8112a1](https://github.com/xcvzmoon/open-fms/commit/b8112a1))
- **database:** Cover migration artifacts and handwritten sql ([c613b3e](https://github.com/xcvzmoon/open-fms/commit/c613b3e))

### 🤖 CI

- Validate database migrations on pull requests ([4be7d14](https://github.com/xcvzmoon/open-fms/commit/4be7d14))

### ❤️ Contributors

- Mon Albert Gamil ([@xcvzmoon](https://github.com/xcvzmoon))

## v0.0.1


### 🩹 Fixes

- **ci:** Add drizzle config for db test ([1afb4e4](https://github.com/xcvzmoon/open-fms/commit/1afb4e4))

### 📖 Documentation

- Update readme ([8f3d985](https://github.com/xcvzmoon/open-fms/commit/8f3d985))

### 🏡 Chore

- Initialize repository ([6cfbced](https://github.com/xcvzmoon/open-fms/commit/6cfbced))
- Use Open FMS name ([9ac1499](https://github.com/xcvzmoon/open-fms/commit/9ac1499))
- Change package names ([0edf362](https://github.com/xcvzmoon/open-fms/commit/0edf362))
- Resolve workspace package ([a112741](https://github.com/xcvzmoon/open-fms/commit/a112741))
- Remove placeholder workspace ([77a7988](https://github.com/xcvzmoon/open-fms/commit/77a7988))
- Add MIT license ([a10eb4b](https://github.com/xcvzmoon/open-fms/commit/a10eb4b))
- **agent:** Add rules for commiting and creating a PR ([6974da7](https://github.com/xcvzmoon/open-fms/commit/6974da7))
- Add PLAN and TODO ([da3bad6](https://github.com/xcvzmoon/open-fms/commit/da3bad6))
- **apps:** Initialize api ([aeece25](https://github.com/xcvzmoon/open-fms/commit/aeece25))
- **packages:** Initialize database ([d8569e3](https://github.com/xcvzmoon/open-fms/commit/d8569e3))
- **vite-config:** Disable test isolation ([1c5f1ce](https://github.com/xcvzmoon/open-fms/commit/1c5f1ce))
- **database:** Add drizzle kit and orm ([2f6ebd5](https://github.com/xcvzmoon/open-fms/commit/2f6ebd5))
- **todo:** Mark t1 as completed ([b10fe2f](https://github.com/xcvzmoon/open-fms/commit/b10fe2f))

### ❤️ Contributors

- Mon Albert Gamil ([@xcvzmoon](https://github.com/xcvzmoon))
