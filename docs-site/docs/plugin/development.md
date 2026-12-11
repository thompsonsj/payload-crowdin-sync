---
sidebar_position: 5
description: Build, lint and test the plugin in the Nx monorepo.
---

# Development

- [Monorepo](#monorepo)
- [Build](#build)
- [Lint](#lint)
- [Test](#test)
- [Import maps](#import-maps)
- [Run a Payload install locally](#run-a-payload-install-locally)

## Monorepo

The repository is an [Nx](https://nx.dev) monorepo with these projects:

- `plugin`: the `payload-crowdin-sync` package published to npm.
- `document`: workspace library `payload-localized-fields` — Payload field walks used by the plugin and by other import/export plugins in this repo.
- `adapters`: workspace library `payload-localization-adapters` — vendor-neutral `SourceWriter` / `TranslationReader` contracts. A second vendor plugin in this repo would depend on it; we are not writing one. See [future of the plugin](../repo/future.md).
- `dev`: a Payload install that uses the plugin, for integration tests. Tests that need a different plugin config pass `pluginOptionsOverride` to `initPayloadInt`.
- `docs-site`: this documentation site.
- `tools`: build scripts (vendor workspace libraries into the plugin tarball, rewrite published entrypoints).

How `document/`, `adapters/`, and `plugin/` call each other, and what a "document slice" is, is in [packages](../repo/packages.md).

## Build

In the root of the repository:

- `nx build plugin` compiles TypeScript to `dist/plugin`. That output still imports the workspace libraries by package name.
- `nx run plugin:package` then copies compiled `document/` and `adapters/` into `dist/plugin/vendor`, rewrites those imports, and points `package.json` at `.js` / `.d.ts`. That is the layout published to npm.
- `nx build document` / `nx build adapters` compile the workspace libraries.
- `nx build plugin --watch` rebuilds when files change.
- `nx run plugin:native-esm` runs `plugin:package`, then loads that tarball layout with Node's native ESM resolver. `document` and `adapters` native-esm targets still check those libraries in isolation.

## Lint

- `nx lint plugin`
- `nx lint dev`

## Test

Tests use [Vitest](https://vitest.dev). In the root of the repository:

- `npm run test` runs all tests.
- `npm run test:coverage` runs all tests with coverage. Reports are written to `coverage/<project>`.
- `nx test plugin` runs plugin unit tests only.
- `nx test document` runs `payload-localized-fields` unit tests.
- `nx test adapters` runs `payload-localization-adapters` unit tests.
- `nx test tools` runs tests for the vendor and entrypoint scripts.
- `nx test dev` runs integration tests against the Payload install.

Plugin unit tests (`*.spec.ts`) sit next to the code they test in `plugin/src`. `payload-localized-fields` specs sit in `document/src`. Writer/reader specs sit in `adapters/src`. Payload field walks and the json/html document slice (`getLocalizedFields`, `traverseFields`, `restoreOrder`, `buildJsonObject`, `buildHtmlObject`, `buildUpdateObject`) live in the `payload-localized-fields` library (`document/`). Vendor-neutral upload/download orchestration (`syncDocumentSource`, `applyDocumentSlice`) lives in `payload-localization-adapters` (`adapters/`). Crowdin wrappers and rich-text HTML conversion stay in `plugin/src/lib/utilities/`. The Crowdin plugin re-exports the adapter contracts.

Integration tests (`*.test.ts`) are in `dev/src/tests`. They use Payload's [Local API](https://payloadcms.com/docs/local-api/overview) against a real Payload install with an in-memory MongoDB database. Calls to the Crowdin API are intercepted with [`nock`](https://github.com/nock/nock), so tests check which requests the plugin makes without needing a Crowdin account.

To start Payload with a different plugin config, pass `pluginOptionsOverride` to `initPayloadInt`. The override is shallow-merged over the default test options, so `{ collections: undefined }` replaces the default collections list. Pass the same override to `pluginConfig` when setting up Crowdin mocks.

CI runs `npm run test:coverage` and uploads the results to [Codecov](https://about.codecov.io). Plugin coverage also includes `document/src` and `adapters/src` so Crowdin wrapper specs still count hits on the shared libraries. This needs the `CODECOV_TOKEN` repository secret.

## Import maps

Payload finds custom admin components through an import map. After changing admin components in `dev/`, regenerate it:

```bash
npm run generate:importmaps
```

CI fails if the committed import map is missing or out of date.

Running the integration tests can overwrite `dev/src/app/(payload)/admin/importMap.js` with an empty map. Restore it with `git restore` before committing.

## Run a Payload install locally

```bash
cd dev
npm run dev
```

A local install is useful for trying out changes in the admin panel, and for generating fixtures for integration tests.
