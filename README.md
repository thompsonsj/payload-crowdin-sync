# Payload Crowdin Sync

Reorganise nested [Payload CMS](https://payloadcms.com) documents into compact HTML and JSON files for [Crowdin](https://crowdin.com) translators.

**Documentation: [thompsonsj.github.io/payload-crowdin-sync](https://thompsonsj.github.io/payload-crowdin-sync/)**

Nested Payload documents, including blocks embedded in Lexical rich text, become HTML and JSON in Crowdin. File count stays low: one `fields.json`, one HTML file per rich text field, and a small folder per Lexical block. Numbers, selects, dates, uploads, relationships, and fields you exclude stay in Payload. Translations are written back into the same nested structure.

## Features

- **Uploads on save.** Localized fields in collections and globals are sent to Crowdin when you save a draft or publish. Only fields that changed are uploaded again.
- **Rich text as HTML.** Slate and Lexical fields become HTML files that translators can edit in Crowdin's editor. Lexical blocks, uploads, relationships and tables are all converted back into Lexical when translations come in.
- **Nested fields.** Localized fields inside groups, arrays, blocks, tabs, collapsibles and rows are collected into a single `fields.json` per document.
- **Only translatable fields.** Numbers, selects, dates, uploads and relationships stay in Payload. You can exclude individual text fields (slugs, for example) so translators never see them.
- **Tidy Crowdin projects.** Each collection gets a folder, and each document gets a subfolder. File count is kept down: one `fields.json` plus HTML for rich text. Blocks inside a Lexical field get their own nested folders.
- **Translations back in one click.** Tick a checkbox in the admin panel to load translations for one locale or all of them, as a draft or published. You can also review changes first over REST, or run the sync as a Payload job.
- **Plugin data stays in three collections.** Records live in `crowdin-files`, `crowdin-article-directories` and `crowdin-collection-directories`. The sync checkboxes are Payload virtual fields (`virtual: true`) and never get a column on your documents.
- **Safe updates.** A translation that is missing a required field isn't applied, and validation errors are reported.
- **Self-healing.** If files or folders are deleted in Crowdin, the plugin removes its stale records and creates them again on the next save.
- **Fine-grained control.** Enable collections conditionally based on document data, and exclude individual fields from Crowdin.

## Quick start

```bash
npm install payload-crowdin-sync
```

```ts
import { buildConfig } from 'payload';
import { crowdinSync } from 'payload-crowdin-sync';

export default buildConfig({
  plugins: [
    crowdinSync({
      projectId: 323731,
      token: process.env.CROWDIN_TOKEN,
      sourceLocale: 'en',
      localeMap: {
        de_DE: { crowdinId: 'de' },
        fr_FR: { crowdinId: 'fr' },
      },
    }),
  ],
  // The rest of your config goes here
});
```

Save a document with localized fields, and its content appears in your Crowdin project:

<img width="1000" alt="Payload documents organised into folders and files in a Crowdin project" src="https://github.com/thompsonsj/payload-crowdin-sync/assets/44806974/2c31050d-fee4-4275-bca2-7e4b48743999">

When translations are ready, tick **Sync all translations** on the document and save:

<img width="766" alt="The Sync all translations checkbox in the Payload admin panel" src="https://github.com/thompsonsj/payload-crowdin-sync/assets/44806974/2aa9c493-7792-422f-bf8d-a91c23893682">

**Next: [read the documentation](https://thompsonsj.github.io/payload-crowdin-sync/)** for all options, supported fields and API endpoints.

The plugin is in [maintenance mode](https://thompsonsj.github.io/payload-crowdin-sync/docs/repo/future): Payload 3 and Crowdin only. Security and compatibility fixes continue. Other translation services are not planned unless someone contributes them.

[npm](https://www.npmjs.com/package/payload-crowdin-sync) · [Changelog](plugin/CHANGELOG.md)

## Repository

This monorepo contains:

- [`plugin/`](plugin): the `payload-crowdin-sync` package published to npm
- [`dev/`](dev): Payload install used for integration tests
- [`docs-site/`](docs-site): the documentation site

```bash
npm install
npm run test
npm run docs:serve
```

See [development](https://thompsonsj.github.io/payload-crowdin-sync/plugin/development) and [repository notes](https://thompsonsj.github.io/payload-crowdin-sync/repo) for testing, coverage, import maps and releases.
