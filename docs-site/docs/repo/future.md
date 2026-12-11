---
sidebar_position: 0
sidebar_label: Future of the plugin
description: payload-crowdin-sync is in maintenance mode. Crowdin and Payload 3 only. No other translation services unless someone contributes them.
---

# Future of the plugin

`payload-crowdin-sync` is in maintenance mode.

The plugin still does the job it was built for. Nested Payload documents, including Lexical blocks inside rich text, become a small set of HTML and JSON files in Crowdin. Translators work in Crowdin. Translations come back into the same nested structure. We keep that working on Payload 3. We are not adding other translation services, and we are not treating this as a growth project.

## Why

The plugin was written so [Teamtailor](https://www.teamtailor.com) could send Payload content to Crowdin. Nested groups, arrays, and Lexical blocks are a poor fit for a translation tool unless you rebuild them as files. That rebuild is what this repo is.

Payload already localises natively, and now offers AI translate in the CMS. Most Payload sites do not also run Crowdin. The overlap is teams that already have translators, translation memory, and review, not a general Payload audience.

As of December 2026 the npm package has under 800 weekly downloads and no public dependents. The GitHub repo has 14 stars. Almost every commit is from the original author. That is a few production installs and CI, not a product that is about to take off.

Phrase or Lokalise plugins would sit in the same small overlap. The writer/reader contracts in `payload-localization-adapters` exist if someone wants to add one. We are not building those plugins. Better docs, including pages aimed at coding agents, help the next person who already wants Payload and Crowdin. They do not create that person.

## What we still do

- Keep the plugin on current Payload 3.
- Security fixes and dependency bumps that would otherwise leave installs stuck.
- Bugs reported by people running it.
- Features that arrive as a pull request we can maintain.

Releases still go through release-please on `main`.

## What we are not doing

- Phrase, Lokalise, or other TMS plugins, unless someone contributes one and is prepared to help maintain it.
- New admin UI, such as Crowdin stats on the document, unless it comes in as a PR.
- Treating [planned features](./planned-features.md) as a roadmap we will finish.

The Crowdin HTML round-trip for Lexical blocks stays. That is the part worth keeping.

## If you use this plugin

Install it, file bugs, send PRs. Do not plan a product around a second vendor or a large feature list from this repo.

The npm README and this site still describe how the Crowdin plugin works. That has not been abandoned.
