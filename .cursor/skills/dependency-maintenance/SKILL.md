---
name: dependency-maintenance
description: Run this repo's recurring maintenance — Dependabot alerts, same-major npm upgrades, and Nx migrate — and open a PR. Use when the user asks to check Dependabot, upgrade dependencies, run nx migrate, do maintenance, or when a scheduled agent should keep the toolchain current.
---

# Dependency maintenance

Read `.cursor/rules/dependency-maintenance.mdc` first. Work from an up-to-date `main`. Use `gh`, not GitKraken.

Owner/repo: `thompsonsj/payload-crowdin-sync`. Default branch: `main`.

Root npm workspaces: `plugin`, `document`, `adapters`, `dev`. `docs-site` is **not** a workspace; it has its own `docs-site/package-lock.json`. Run the alert and `npm outdated` pass in **both** trees.

release-please packages: `.`, `plugin`, `document`, `adapters`, `dev`. Only `plugin` publishes to npm as `payload-crowdin-sync`. `chore:` / `docs:` do not release. `fix:` in that published package does.

## When this runs

- User: "check dependabot", "dependency upgrade", "nx migrate", "maintenance", "merged, next".
- Scheduled / cloud agent: same pass, then open a PR. Never merge. Never touch a release-please branch.

If the playbook files already exist, Dependabot is empty, `npm outdated` has no `Wanted` bumps, and Nx migrate is skipped, stop. Do not open an empty PR.

## Order

Do all three in one `chore(deps):` PR unless Nx migrate is a large, separate change (then two PRs). Do not mix with release-please.

### 1. Dependabot alerts

```bash
gh api 'repos/thompsonsj/payload-crowdin-sync/dependabot/alerts?state=open&per_page=100'
# root tree
npm ls <pkg>
# docs-site tree
npm ls <pkg> --prefix docs-site
```

Alerts: https://github.com/thompsonsj/payload-crowdin-sync/security/dependabot

For each open alert:

1. Find the parent. Prefer a same-major parent upgrade, `npm update <pkg>` when the declared range already includes the patch, or drop an unused optional peer from the lockfile (do not `npm uninstall` a peer that is not a direct dep; strip the installed package from the lockfile and `npm install` so it is not re-added).
2. If that cannot work and Dependabot already opened a security PR, take that version (merge theirs, or take it here and close theirs as superseded with a comment).
3. Override only for an exact parent pin when a patched version exists, tests pass, and there is no Dependabot PR. Keep overrides scoped to that parent. Do not blanket-override `minimatch`. Do not `--force` Jest / sprintf-js.
4. Keep or drop existing `overrides` in root `package.json` and `docs-site/package.json` with the same parent-first rule. Bump an override when it is the parent pin and a newer patched version exists (for example `mongoose` 8.24.9 → 8.24.10, `dompurify` 3.4.17 → 3.5.x). Drop an override when a parent bump already lands the patch.
5. Otherwise dismiss with a reason (`tolerable_risk`, `not_used`, or `inaccurate`). GitHub requires `state` and `dismissed_reason`. Dismiss **after** the fix PR merges when the remaining copy is toolchain-only:

```bash
gh api --method PATCH repos/thompsonsj/payload-crowdin-sync/dependabot/alerts/<n> \
  -f state=dismissed \
  -f dismissed_reason=tolerable_risk \
  -f dismissed_comment='<why>'
```

### 2. Same-major upgrades

```bash
npm outdated
npm outdated --prefix docs-site
```

Bump every `Wanted` in the relevant `package.json`, then `npm install` (and `npm install` in `docs-site`). Also `npm update <pkg>` patched transitives whose parent range already allows them.

Skip majors unless asked:

- Nx 25
- TypeScript 7
- Next majors (`next`, `eslint-config-next`) unless a Payload bump requires them
- Babel 8
- Docusaurus majors
- GraphQL 17
- jsdom 31
- nock 15 (broke Crowdin HTTP mocks on a previous pass)
- mongodb-memory-server 12
- nodemailer 11
- `@types/node` 26
- mermaid 13 (docs-site; `theme-mermaid` allows `>=11.6.0` but 13 is a major)
- any other `Latest` that is not `Wanted` on this run — list them on the PR

**Payload:** take current `Wanted` and Payload majors when the upgrade is straightforward. Pin `payload` and `@payloadcms/*` together (do not mix 3.93 with 3.97). Current plugin releases follow current Payload. A site that stays on Payload 3 stays on an older plugin version. If the next Payload major is not simple (tests fail, large API breaks), stop and say so on the PR. Do not freeze the plugin on Payload 3.

Exact-pinned `next` / `eslint-config-next` 16.4.6 vs 16.5.x, `eslint` 10.15.0 vs 10.17.0, and `@typescript-eslint/*` 8.72.2 (8.79 failed peer resolution with `eslint-config-next`) stay aligned unless a Payload bump needs them.

Do not run `npm audit fix --force`.

### 3. Nx migrate

```bash
npm view nx version
```

Inspect that release's migrations **before** generating them (`npm pack nx@<ver>` and read `package/migrations.json`, plus `@nx/eslint`, `@nx/js`, `@nx/workspace`). Only run `npx nx migrate <ver>` when you are taking it.

**This tree (Nx 24.2.x, ESLint 10, `eslint-config-next` 16.4.x):** take same-major 24.x. 24.1 / 24.2 migrations were a no-op here except stripping the Nx guidelines block from `AGENTS.md` (keep the docs and dependency-maintenance pointers). Skip applying `tools/ai-migrations/@nx/eslint/24.2.1/finish-eslint-v10-migration.md`: eslint is already 10 with flat configs, and `eslint-config-next` still registers `eslint-plugin-import` / `jsx-a11y` / `react`. Still **commit** that prompt file. This repo already tracks `tools/ai-migrations/` from earlier Nx versions; do not leave the generated file untracked. Skip Nx **25** unless asked.

Skip **without** running `npx nx migrate` when it is an Nx **major** and nobody asked for it, or published migrations are not safe for this tree.

If you skip, say so on the PR.

If you already ran `npx nx migrate` and then skip: undo **only** the migrate edits. Put `nx` / `@nx/*` versions in `package.json` back to the post-step-2 values, restore this repo's existing `migrations.json` (or delete it if migrate created a new one), then `npm install`. Do not `git checkout package.json`; that would drop the same-major bumps from step 2.

After generators finish, delete `migrations.json` only if they left a completed file you no longer need, then validate.

### 4. Import maps

Plugin tests can empty `dev/src/app/(payload)/admin/importMap.js`. After tests, restore with `npm run generate:importmaps` and commit that file if it changed. CI fails if it is stale.

## Validate

Match CI as closely as is cheap:

```bash
npx nx run document:build
npx nx run adapters:build
npx nx run plugin:build
npx nx run-many --target=native-esm --projects=document,adapters,plugin
npx tsc -p plugin/tsconfig.spec.json --noEmit
npx tsc -p document/tsconfig.spec.json --noEmit
npx tsc -p adapters/tsconfig.spec.json --noEmit
npm test
npx nx run-many --all --target=lint
npm run generate:importmaps
```

Docs-site if cheap: `npm run docs:build`.

Do not invent commands from other repos.

## After merge

Confirm alerts auto-closed. Dismiss what remains. Close leftover Dependabot PRs that conflict with `main` (`gh pr close`, comment that this repo already took the version).

## Scheduled agent

Open a PR from `chore/deps-maintenance-YYYY-MM-DD`. Title like `chore(deps): same-major batch and toolchain advisories`. Never merge, never `--force`, never edit a release-please branch. If Nx migrate is skipped, one sentence on the PR is enough.
