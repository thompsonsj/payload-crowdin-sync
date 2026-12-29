---
sidebar_position: 0
sidebar_label: Future of the plugin
description: payload-crowdin-sync stays on Crowdin. We keep it on the current Payload. Other translation services only if someone contributes them.
---

# Future of the plugin

`payload-crowdin-sync` stays on Crowdin. We keep it working on the current Payload.

The plugin still does the job it was built for. Nested Payload documents, including Lexical blocks inside rich text, become a small set of HTML and JSON files in Crowdin. Translators work in Crowdin. Translations come back into the same nested structure. When Payload ships a new major and the upgrade is straightforward, this plugin follows it. A site that stays on an older Payload stays on an older plugin version. We are not adding other translation services, and we are not treating this as a growth project.

## Why

Nested groups, arrays, and Lexical blocks are a poor fit for a translation tool unless you rebuild them as files. That rebuild is what this repo is.

Payload's open-source core already localises: you mark fields `localized: true` and store a value per locale. It does not translate those values. Payload markets AI translation as an Enterprise feature (their [enterprise AI](https://payloadcms.com/enterprise/enterprise-ai) page still says coming soon). Community plugins can call OpenAI or similar from the admin panel. Those fill locales in Payload. They are not Crowdin: no translation memory, no translator workflow, no review queue.

Most Payload sites do not also run Crowdin. The overlap is teams that already have translators, translation memory, and review, not a general Payload audience.

As of December 2026 the npm package has under 800 weekly downloads and no public dependents. The GitHub repo has 14 stars. Almost every commit is from the original author. That is a few production installs and CI, not a product that is about to take off.

Phrase or Lokalise plugins would sit in the same small overlap. The writer/reader contracts in `payload-localization-adapters` exist if someone wants to add one. We are not building those plugins. Better docs, including pages aimed at coding agents, help the next person who already wants Payload and Crowdin. They do not create that person.

## What we still do

Keep the plugin on the current Payload. When a new major is a straightforward upgrade, current plugin releases take it. A site that stays on Payload 3 stays on an older plugin version.

- Security fixes and dependency bumps that would otherwise leave installs stuck.
- Bugs reported by people running it.
- Features that arrive as a pull request we can keep.

Releases still go through release-please on `main`.

## What we are not doing

- Phrase, Lokalise, or other TMS plugins, unless someone contributes one and is prepared to help keep it.
- New admin UI, such as Crowdin stats on the document, unless it comes in as a PR.
- Treating [planned features](./planned-features.md) as a roadmap we will finish.

The Crowdin HTML round-trip for Lexical blocks stays. That is the part worth keeping.

## If you use this plugin

Install it, file bugs, send PRs. Do not plan a product around a second vendor or a large feature list from this repo.

The npm README and this site still describe how the Crowdin plugin works.
