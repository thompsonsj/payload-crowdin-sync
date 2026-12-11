# Changelog

## [0.46.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.46.1...payload-crowdin-sync-v0.46.2) (2026-12-11)


### Bug Fixes

* **plugin:** use Payload virtual: true for Crowdin fields ([#420](https://github.com/thompsonsj/payload-crowdin-sync/issues/420)) ([96a1703](https://github.com/thompsonsj/payload-crowdin-sync/commit/96a1703fc362d95a4eafe8dfa093bd26c48c8beb))

## [0.46.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.46.0...payload-crowdin-sync-v0.46.1) (2026-11-14)


### Bug Fixes

* **plugin:** write published docs in a human voice ([#417](https://github.com/thompsonsj/payload-crowdin-sync/issues/417)) ([440062b](https://github.com/thompsonsj/payload-crowdin-sync/commit/440062bede3f5b70e6e3a85601530e2cb690d199))

## [0.46.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.45.0...payload-crowdin-sync-v0.46.0) (2026-11-13)


### Features

* **packages:** Stop publishing document and adapters; vendor them into the plugin ([#412](https://github.com/thompsonsj/payload-crowdin-sync/issues/412)) ([fb941c2](https://github.com/thompsonsj/payload-crowdin-sync/commit/fb941c2ba1b492a36175436bfa10313ee9315031))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * payload-localization-adapters bumped from * to 1.1.0
    * payload-localized-fields bumped from * to 1.2.0

## [0.45.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.44.0...payload-crowdin-sync-v0.45.0) (2026-10-26)


### Features

* **adapters:** extract writer/reader contracts into payload-localization-adapters ([#393](https://github.com/thompsonsj/payload-crowdin-sync/issues/393)) ([30c10ff](https://github.com/thompsonsj/payload-crowdin-sync/commit/30c10ff0f6237fc5a114b5f8bc9add935c66ff3c))
* **document:** move json/html document slice into payload-localized-fields ([#390](https://github.com/thompsonsj/payload-crowdin-sync/issues/390)) ([703775b](https://github.com/thompsonsj/payload-crowdin-sync/commit/703775b6f14a0c877b01b5d35daab6cd2de6e1f8))
* **plugin:** add vendor-neutral source-writer and translation-reader adapters ([#392](https://github.com/thompsonsj/payload-crowdin-sync/issues/392)) ([f98b1ad](https://github.com/thompsonsj/payload-crowdin-sync/commit/f98b1ad62d8fd034c7d56a9f348b53a7044533be))


### Bug Fixes

* delete crowdin html when a rich-text path is removed ([#400](https://github.com/thompsonsj/payload-crowdin-sync/issues/400)) ([8d37036](https://github.com/thompsonsj/payload-crowdin-sync/commit/8d370366fee6252c0a8fada9645e542a71bd3932))
* load published packages under native Node ESM ([#397](https://github.com/thompsonsj/payload-crowdin-sync/issues/397)) ([cbeb738](https://github.com/thompsonsj/payload-crowdin-sync/commit/cbeb73813bd5c6fa7697a4bfb2febadcdb74e394))
* **plugin:** draft source and collection condition on translation sync ([#395](https://github.com/thompsonsj/payload-crowdin-sync/issues/395)) ([1ed368f](https://github.com/thompsonsj/payload-crowdin-sync/commit/1ed368f78e0b0a72c497bffe2cddce85c054dbfb))
* **plugin:** sync translations when the article directory id is numeric ([#398](https://github.com/thompsonsj/payload-crowdin-sync/issues/398)) ([378d3d4](https://github.com/thompsonsj/payload-crowdin-sync/commit/378d3d4ef8213e399e8570c086e0fd1d3ed990a2))
* surface html write failures after allSettled ([#399](https://github.com/thompsonsj/payload-crowdin-sync/issues/399)) ([bbc726b](https://github.com/thompsonsj/payload-crowdin-sync/commit/bbc726b43613ba2e79e44754e811c9b8cc00f00c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * payload-localization-adapters bumped from 0.0.0 to 1.0.0
    * payload-localized-fields bumped from 1.0.0 to 1.1.0

## [0.44.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.43.0...payload-crowdin-sync-v0.44.0) (2026-10-14)


### Features

* **document:** extract Payload field walk into payload-document ([#387](https://github.com/thompsonsj/payload-crowdin-sync/issues/387)) ([7b28f7d](https://github.com/thompsonsj/payload-crowdin-sync/commit/7b28f7ddfba9f1c898d3cf93cfa66e2d2485a455))


### Bug Fixes

* **plugin:** load Lexical translations without a Slate hop ([#386](https://github.com/thompsonsj/payload-crowdin-sync/issues/386)) ([348f9ae](https://github.com/thompsonsj/payload-crowdin-sync/commit/348f9ae8c90356c4aec28c47ed31aba334f79b92))
* **plugin:** skip locale-map arrays in Crowdin builders ([#384](https://github.com/thompsonsj/payload-crowdin-sync/issues/384)) ([58c2609](https://github.com/thompsonsj/payload-crowdin-sync/commit/58c26099ad116f3e97bc5cc4083f4f2f63bdb8f2))
* **releaseplease:** write changelogs next to each package so tagging can resume ([#388](https://github.com/thompsonsj/payload-crowdin-sync/issues/388)) ([635fd40](https://github.com/thompsonsj/payload-crowdin-sync/commit/635fd403d74aa3c71c8ed832a892de52717abaec))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * payload-localized-fields bumped from 0.1.0 to 1.0.0

## [0.43.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.42.2...payload-crowdin-sync-v0.43.0) (2026-10-09)


### ⚠ BREAKING CHANGES

* **plugin:** article directories from earlier versions are no longer found unless you opt in ([#377](https://github.com/thompsonsj/payload-crowdin-sync/issues/377))

If you already use this plugin, set `legacyArticleDirectoryLookup: true` until you have run `backfillArticleDirectoryPolymorphicLinks`. Without that option, the plugin only finds directories linked with `collectionDocument` or `globalSlug`. Saving a document whose directory is still unlinked will throw instead of creating a second Crowdin folder.

See [Upgrading from older versions](https://thompsonsj.github.io/payload-crowdin-sync/plugin/crowdin#upgrading-from-older-versions).


### Features

* **plugin:** link collection article directories to their documents ([#376](https://github.com/thompsonsj/payload-crowdin-sync/issues/376)) ([0b39e72](https://github.com/thompsonsj/payload-crowdin-sync/commit/0b39e72a474a1ee89fe2e8a6bc29d64522fc658a))
* **plugin:** skip legacy article directory lookups unless opted in ([#377](https://github.com/thompsonsj/payload-crowdin-sync/issues/377)) ([2aa706d](https://github.com/thompsonsj/payload-crowdin-sync/commit/2aa706dc699e2fd6998dde65f13c1e8e40bfb13a))


### Bug Fixes

* **plugin:** reading a document whose article directory is linked never returns ([#375](https://github.com/thompsonsj/payload-crowdin-sync/issues/375)) ([34f3ba8](https://github.com/thompsonsj/payload-crowdin-sync/commit/34f3ba8aebdc970c958bbe158f49fa47a2cd225f))
* **plugin:** scope article directory lookups to the document's collection ([#372](https://github.com/thompsonsj/payload-crowdin-sync/issues/372)) ([4d21102](https://github.com/thompsonsj/payload-crowdin-sync/commit/4d2110256efa3b4e1f95bb22442f6c6d521f89cd))
* **plugin:** send only strings to Crowdin createDirectory ([#380](https://github.com/thompsonsj/payload-crowdin-sync/issues/380)) ([94b2b6a](https://github.com/thompsonsj/payload-crowdin-sync/commit/94b2b6a0fc918a1a6511072e25d61334a6692dac)), closes [#323](https://github.com/thompsonsj/payload-crowdin-sync/issues/323)

## [0.42.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.42.1...payload-crowdin-sync-v0.42.2) (2026-09-11)


### Bug Fixes

* **plugin:** self-clean stale Crowdin directory records on 404 ([#361](https://github.com/thompsonsj/payload-crowdin-sync/issues/361)) ([648af70](https://github.com/thompsonsj/payload-crowdin-sync/commit/648af708f65ff13306f04cd6b6d79e123fa74f6e))

## [0.42.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.42.0...payload-crowdin-sync-v0.42.1) (2026-06-08)


### Bug Fixes

* **plugin:** collections: undefined causes QueryError on page load ([#342](https://github.com/thompsonsj/payload-crowdin-sync/issues/342)) ([#348](https://github.com/thompsonsj/payload-crowdin-sync/issues/348)) ([97169ca](https://github.com/thompsonsj/payload-crowdin-sync/commit/97169ca1fe4df81658cc991bbd7ee0cd71bf5199))

## [0.42.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.41.1...payload-crowdin-sync-v0.42.0) (2026-05-18)


### Features

* store doc relationships on CrowdinArticleDirectory ([#270](https://github.com/thompsonsj/payload-crowdin-sync/issues/270)) ([a71c626](https://github.com/thompsonsj/payload-crowdin-sync/commit/a71c62681affd25c44c6dbc518d4454fe5373b73))


### Bug Fixes

* **bydocument:** article directory not found prevents delete ([#341](https://github.com/thompsonsj/payload-crowdin-sync/issues/341)) ([2c9bbbb](https://github.com/thompsonsj/payload-crowdin-sync/commit/2c9bbbb204b0bf6ab71d6d2cd57803da3eca5dd9))

## [0.41.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.41.0...payload-crowdin-sync-v0.41.1) (2026-04-17)


### Bug Fixes

* **tsconfig:** type fixes and implement ci check ([#337](https://github.com/thompsonsj/payload-crowdin-sync/issues/337)) ([6f4e06a](https://github.com/thompsonsj/payload-crowdin-sync/commit/6f4e06a3ff7677f551f51ef8c778a21ec4901e54))

## [0.41.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.40.0...payload-crowdin-sync-v0.41.0) (2026-04-17)


### Features

* upgrade dependencies, migrate to vitest ([#335](https://github.com/thompsonsj/payload-crowdin-sync/issues/335)) ([dda03cd](https://github.com/thompsonsj/payload-crowdin-sync/commit/dda03cd9d4fc20f3d6790642cfcf5babfbbe0f21))

## [0.40.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.39.0...payload-crowdin-sync-v0.40.0) (2026-04-16)


### Features

* **row:** support nested, improve test resilience ([#331](https://github.com/thompsonsj/payload-crowdin-sync/issues/331)) ([ea6ab09](https://github.com/thompsonsj/payload-crowdin-sync/commit/ea6ab0995accf02c8bce01c51ed085de60fc2e06))


### Bug Fixes

* **packagejson:** restore plugin urls and name ([#333](https://github.com/thompsonsj/payload-crowdin-sync/issues/333)) ([568a98c](https://github.com/thompsonsj/payload-crowdin-sync/commit/568a98c7b37944ad5c8299cd00484fa68dd6b052))

## [0.39.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.38.4...payload-crowdin-sync-v0.39.0) (2025-10-15)


### Features

* **richtextconversion:** support relationship lexical node type ([#324](https://github.com/thompsonsj/payload-crowdin-sync/issues/324)) ([4a2ef01](https://github.com/thompsonsj/payload-crowdin-sync/commit/4a2ef01ac4d7b1f02f7ee35f44b2f8c13abbfd7e))

## [0.38.4](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.38.3...payload-crowdin-sync-v0.38.4) (2025-10-03)


### Bug Fixes

* **crowdinapiresponse:** revise data structures/types ([#319](https://github.com/thompsonsj/payload-crowdin-sync/issues/319)) ([f421660](https://github.com/thompsonsj/payload-crowdin-sync/commit/f421660f0f1e52d0b19bb25cd9f553e744a41cd0))

## [0.38.3](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.38.2...payload-crowdin-sync-v0.38.3) (2025-10-02)


### Bug Fixes

* **translations:** sync translation from draft to draft ([#315](https://github.com/thompsonsj/payload-crowdin-sync/issues/315)) ([6a3898a](https://github.com/thompsonsj/payload-crowdin-sync/commit/6a3898ab40a6c943a5fb678238c099747379a8e8))

## [0.38.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.38.1...payload-crowdin-sync-v0.38.2) (2025-08-08)


### Bug Fixes

* **bydocument:** nested lexical fields source translation ([#309](https://github.com/thompsonsj/payload-crowdin-sync/issues/309)) ([71c5648](https://github.com/thompsonsj/payload-crowdin-sync/commit/71c5648feeb05ce065395efed1efda0ac18af038))

## [0.38.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.38.0...payload-crowdin-sync-v0.38.1) (2025-07-30)


### Bug Fixes

* **pluginfields:** unset crowdinArticleDirectory on duplicate ([#294](https://github.com/thompsonsj/payload-crowdin-sync/issues/294)) ([2e97237](https://github.com/thompsonsj/payload-crowdin-sync/commit/2e9723777e85f7cda57318feba3a87822841a802))

## [0.38.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.37.1...payload-crowdin-sync-v0.38.0) (2025-07-18)


### Features

* **richtextconversion:** support text formatting ([#303](https://github.com/thompsonsj/payload-crowdin-sync/issues/303)) ([379dc9d](https://github.com/thompsonsj/payload-crowdin-sync/commit/379dc9dcfd3b882092caf6ef8be5bdde0d5048d4))

## [0.37.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.37.0...payload-crowdin-sync-v0.37.1) (2025-07-09)


### Bug Fixes

* **richtextconversion:** remove the table wrapper div added to HTML ([#300](https://github.com/thompsonsj/payload-crowdin-sync/issues/300)) ([cd0022b](https://github.com/thompsonsj/payload-crowdin-sync/commit/cd0022b024a57171de8771d55edc99357f736769))

## [0.37.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.36.2...payload-crowdin-sync-v0.37.0) (2025-07-09)


### Features

* **richtextconversion:** support lexical table feature ([#295](https://github.com/thompsonsj/payload-crowdin-sync/issues/295)) ([5efdd19](https://github.com/thompsonsj/payload-crowdin-sync/commit/5efdd192c58bcf0ac9ff9d92bc38ae6025593a8d))

## [0.36.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.36.1...payload-crowdin-sync-v0.36.2) (2025-06-09)


### Bug Fixes

* **islocalized:** always exclude blockName ([#292](https://github.com/thompsonsj/payload-crowdin-sync/issues/292)) ([7fa17ed](https://github.com/thompsonsj/payload-crowdin-sync/commit/7fa17ed757dc7911b03072b2011edd68e1dffbb3))

## [0.36.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.36.0...payload-crowdin-sync-v0.36.1) (2025-05-13)


### Bug Fixes

* **getlocalizedfields:** respect exclude prop on group fields ([#290](https://github.com/thompsonsj/payload-crowdin-sync/issues/290)) ([c8fbf78](https://github.com/thompsonsj/payload-crowdin-sync/commit/c8fbf78d23b435d32e2289314ac1a21216a008a8))

## [0.36.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.35.2...payload-crowdin-sync-v0.36.0) (2025-05-12)


### Features

* **utilities:** support fields in tab in localized parent ([#288](https://github.com/thompsonsj/payload-crowdin-sync/issues/288)) ([0c80382](https://github.com/thompsonsj/payload-crowdin-sync/commit/0c8038256fe87e414c1ab1e05888a7dd28e4bba4))

## [0.35.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.35.1...payload-crowdin-sync-v0.35.2) (2025-05-02)


### Bug Fixes

* **richtextconversion:** pass upload value id not block id ([#286](https://github.com/thompsonsj/payload-crowdin-sync/issues/286)) ([dcebac7](https://github.com/thompsonsj/payload-crowdin-sync/commit/dcebac7931f40aa8e65dbfabb585a1bfad839398))

## [0.35.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.35.0...payload-crowdin-sync-v0.35.1) (2025-05-01)


### Bug Fixes

* **bydocument:** check lexical blocks article directory exists ([#283](https://github.com/thompsonsj/payload-crowdin-sync/issues/283)) ([4bc32b8](https://github.com/thompsonsj/payload-crowdin-sync/commit/4bc32b8eaf4a12863c54a636f1f8f91717f7332f))

## [0.35.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.34.5...payload-crowdin-sync-v0.35.0) (2025-04-29)


### Features

* **lexical:** update lexical html fn, load translation restore uploads ([#281](https://github.com/thompsonsj/payload-crowdin-sync/issues/281)) ([f694df0](https://github.com/thompsonsj/payload-crowdin-sync/commit/f694df03b747d0b9742370e9be1503ea482df324))

## [0.34.5](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.34.4...payload-crowdin-sync-v0.34.5) (2025-04-16)


### Bug Fixes

* **pluginfields:** sync translations prevent infinite loop ([#275](https://github.com/thompsonsj/payload-crowdin-sync/issues/275)) ([a543486](https://github.com/thompsonsj/payload-crowdin-sync/commit/a543486c66bed367d519ab00dcd002aadb9f035f))

## [0.34.4](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.34.3...payload-crowdin-sync-v0.34.4) (2025-03-27)


### Bug Fixes

* **packagejson:** remove main entry ([#273](https://github.com/thompsonsj/payload-crowdin-sync/issues/273)) ([2eda1fd](https://github.com/thompsonsj/payload-crowdin-sync/commit/2eda1fd318279960a41a256a15e9c9bf8e07353a))

## [0.34.3](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.34.2...payload-crowdin-sync-v0.34.3) (2025-03-26)


### Bug Fixes

* **pluginfields:** sync all translations infinite loop ([#271](https://github.com/thompsonsj/payload-crowdin-sync/issues/271)) ([5f318d6](https://github.com/thompsonsj/payload-crowdin-sync/commit/5f318d65ec787cfa2f0cc8d90be8071d9e800a5c))

## [0.34.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.34.1...payload-crowdin-sync-v0.34.2) (2025-03-26)


### Bug Fixes

* **translations:** organization parameter credentials ([#268](https://github.com/thompsonsj/payload-crowdin-sync/issues/268)) ([4558795](https://github.com/thompsonsj/payload-crowdin-sync/commit/455879598f927d0e990e6b515b18daeb3e9fb883))

## [0.34.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.34.0...payload-crowdin-sync-v0.34.1) (2025-03-13)


### Bug Fixes

* **translations:** sync all translations infinite loop ([#263](https://github.com/thompsonsj/payload-crowdin-sync/issues/263)) ([e45e859](https://github.com/thompsonsj/payload-crowdin-sync/commit/e45e859cc51ce86cd5c686ace27187a83a0935f2))

## [0.34.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.33.0...payload-crowdin-sync-v0.34.0) (2025-03-13)


### Features

* **getlocalizedfields:** exclude based on custom prop ([#261](https://github.com/thompsonsj/payload-crowdin-sync/issues/261)) ([6c3263c](https://github.com/thompsonsj/payload-crowdin-sync/commit/6c3263cb8f47432f09be384fd1c1d827c87c829b))


### Bug Fixes

* **tsconfig:** add declarationMap for typescript support ([#254](https://github.com/thompsonsj/payload-crowdin-sync/issues/254)) ([26e01e1](https://github.com/thompsonsj/payload-crowdin-sync/commit/26e01e18b3c21e0d1188efa0800672b081c0e5d1))

## [0.33.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.32.0...payload-crowdin-sync-v0.33.0) (2025-03-13)


### Features

* **utilities:** support deep nested localized fields ([#257](https://github.com/thompsonsj/payload-crowdin-sync/issues/257)) ([1a6aca2](https://github.com/thompsonsj/payload-crowdin-sync/commit/1a6aca2ea050a28a38fd8e0027493bec209db3c6))


### Bug Fixes

* **tsconfig:** add declarationMap for typescript support ([#254](https://github.com/thompsonsj/payload-crowdin-sync/issues/254)) ([26e01e1](https://github.com/thompsonsj/payload-crowdin-sync/commit/26e01e18b3c21e0d1188efa0800672b081c0e5d1))

## [0.32.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.31.7...payload-crowdin-sync-v0.32.0) (2025-01-14)


### Features

* **tasks:** option to sync translations as jobs ([#251](https://github.com/thompsonsj/payload-crowdin-sync/issues/251)) ([b962ffe](https://github.com/thompsonsj/payload-crowdin-sync/commit/b962ffee2c2e4389e9cc7016ce4785d2d4a09f20))

## [0.31.7](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.31.6...payload-crowdin-sync-v0.31.7) (2025-01-14)


### Bug Fixes

* **package.json:** add lexical as peerDependency ([#249](https://github.com/thompsonsj/payload-crowdin-sync/issues/249)) ([3846483](https://github.com/thompsonsj/payload-crowdin-sync/commit/3846483c0e0eda8bd9d5d33e7baef184758f2608))

## [0.31.6](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.31.5...payload-crowdin-sync-v0.31.6) (2025-01-13)


### Bug Fixes

* **document:** reorganise createOrUpdateHtmlFile ([#246](https://github.com/thompsonsj/payload-crowdin-sync/issues/246)) ([b9c08ca](https://github.com/thompsonsj/payload-crowdin-sync/commit/b9c08ca4b9ad357c3659ff7d1c27823cb387ab19))

## [0.31.5](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.31.4...payload-crowdin-sync-v0.31.5) (2025-01-13)


### Bug Fixes

* **document:** verbose environment variable ([#245](https://github.com/thompsonsj/payload-crowdin-sync/issues/245)) ([1168fb4](https://github.com/thompsonsj/payload-crowdin-sync/commit/1168fb427a8461ed39a29ba6067596ccccf21754))

## [0.31.4](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.31.3...payload-crowdin-sync-v0.31.4) (2025-01-11)


### Bug Fixes

* **crowdinclient:** esm require ([#238](https://github.com/thompsonsj/payload-crowdin-sync/issues/238)) ([13fbf5b](https://github.com/thompsonsj/payload-crowdin-sync/commit/13fbf5b61c10fa6f62b25cd55933ad6af3c7b38c))

## [0.31.3](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.31.2...payload-crowdin-sync-v0.31.3) (2025-01-10)


### Bug Fixes

* **crowdin:** move from import to require ([#235](https://github.com/thompsonsj/payload-crowdin-sync/issues/235)) ([33f5cf9](https://github.com/thompsonsj/payload-crowdin-sync/commit/33f5cf9c40feb6544cd94076f6f07d4554e747c5))

## [0.31.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.31.1...payload-crowdin-sync-v0.31.2) (2025-01-10)


### Bug Fixes

* **package.json:** payload dependencies as peer ([#230](https://github.com/thompsonsj/payload-crowdin-sync/issues/230)) ([1b43816](https://github.com/thompsonsj/payload-crowdin-sync/commit/1b438168d369e7f357d3d0a33049072f0cbef6f1))

## [0.31.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.31.0...payload-crowdin-sync-v0.31.1) (2025-01-10)


### Bug Fixes

* **projectjson:** build plugin ([#228](https://github.com/thompsonsj/payload-crowdin-sync/issues/228)) ([6bea3ae](https://github.com/thompsonsj/payload-crowdin-sync/commit/6bea3ae789616e82b22e13ffba349066aa7acad3))

## [0.31.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.30.1...payload-crowdin-sync-v0.31.0) (2025-01-10)


### Features

* add transaction support ([#225](https://github.com/thompsonsj/payload-crowdin-sync/issues/225)) ([e01c885](https://github.com/thompsonsj/payload-crowdin-sync/commit/e01c8857a782a6d7e9c509f2997393cee593c930))
* upgrade to Payload 3 ([#227](https://github.com/thompsonsj/payload-crowdin-sync/issues/227)) ([9066689](https://github.com/thompsonsj/payload-crowdin-sync/commit/9066689d992d9d65dd3e3cc0d62bebb2a023dc10))

## [0.30.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.30.0...payload-crowdin-sync-v0.30.1) (2024-10-29)


### Bug Fixes

* **translations:** use lexical block folder prefix from config ([#223](https://github.com/thompsonsj/payload-crowdin-sync/issues/223)) ([09e0b07](https://github.com/thompsonsj/payload-crowdin-sync/commit/09e0b0740c9b3f45c62d572f10d424c9ec7c7c3c))

## [0.30.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.29.2...payload-crowdin-sync-v0.30.0) (2024-10-29)


### Features

* **plugin:** deep merge source lexical block values into translation ([#221](https://github.com/thompsonsj/payload-crowdin-sync/issues/221)) ([8354f56](https://github.com/thompsonsj/payload-crowdin-sync/commit/8354f56e394ad69df4b4fae5cca845dbf2800ccd))

## [0.29.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.29.1...payload-crowdin-sync-v0.29.2) (2024-10-28)


### Bug Fixes

* **translations:** shallow merge lexical block source fields ([#218](https://github.com/thompsonsj/payload-crowdin-sync/issues/218)) ([5161ec1](https://github.com/thompsonsj/payload-crowdin-sync/commit/5161ec18e60327ea120312a1ec2b1eb4dc259342))

## [0.29.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.29.0...payload-crowdin-sync-v0.29.1) (2024-10-28)


### Bug Fixes

* **translations:** faulty logic to lookup lexical block files ([#215](https://github.com/thompsonsj/payload-crowdin-sync/issues/215)) ([d1c9206](https://github.com/thompsonsj/payload-crowdin-sync/commit/d1c92069b5ec838585278857cffb4152d1bbb1c9))

## [0.29.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.28.3...payload-crowdin-sync-v0.29.0) (2024-10-28)


### Features

* **crowdinfiles:** delete document if Crowdin API returns 404 ([#213](https://github.com/thompsonsj/payload-crowdin-sync/issues/213)) ([3976a33](https://github.com/thompsonsj/payload-crowdin-sync/commit/3976a334e3438f04cd86a4b4f59a5545a22e2684))

## [0.28.3](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.28.2...payload-crowdin-sync-v0.28.3) (2024-10-24)


### Bug Fixes

* **bydocument:** use useAsTitle for Crowdin friendly folder name ([#211](https://github.com/thompsonsj/payload-crowdin-sync/issues/211)) ([d67afbf](https://github.com/thompsonsj/payload-crowdin-sync/commit/d67afbfb0f2d1c3cd14c71150434f93df662736c))

## [0.28.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.28.1...payload-crowdin-sync-v0.28.2) (2024-10-22)


### Bug Fixes

* **pluginfields:** error in sync translations single locale logic ([#209](https://github.com/thompsonsj/payload-crowdin-sync/issues/209)) ([ae55ce5](https://github.com/thompsonsj/payload-crowdin-sync/commit/ae55ce5aaa0ffe0b0a914e9d9444c293a3585545))

## [0.28.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.28.0...payload-crowdin-sync-v0.28.1) (2024-10-22)


### Bug Fixes

* **api:** more informative console log errors from try catch ([#206](https://github.com/thompsonsj/payload-crowdin-sync/issues/206)) ([03cf7b4](https://github.com/thompsonsj/payload-crowdin-sync/commit/03cf7b4f5c4b91aeec941a478e08a38d9c9542e4))

## [0.28.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.27.1...payload-crowdin-sync-v0.28.0) (2024-10-21)


### Features

* **reviewtranslation:** locale parameter ([#203](https://github.com/thompsonsj/payload-crowdin-sync/issues/203)) ([34352b8](https://github.com/thompsonsj/payload-crowdin-sync/commit/34352b8f34dac710033e5e805916c35f571868e4))

## [0.27.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.27.0...payload-crowdin-sync-v0.27.1) (2024-10-21)


### Bug Fixes

* **document:** detect lexical field collection inside a lexical block ([#198](https://github.com/thompsonsj/payload-crowdin-sync/issues/198)) ([77ee0b2](https://github.com/thompsonsj/payload-crowdin-sync/commit/77ee0b2b010959d6fb5738670a55cb81c0721e4b))
* **utilities:** crowdin object filtered fields logic ([#196](https://github.com/thompsonsj/payload-crowdin-sync/issues/196)) ([2d788e5](https://github.com/thompsonsj/payload-crowdin-sync/commit/2d788e50f0308891344a4198c128138a0b9dcfca))

## [0.27.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.8...payload-crowdin-sync-v0.27.0) (2024-10-18)


### Features

* **translations:** receive translations for lexical blocks ([#194](https://github.com/thompsonsj/payload-crowdin-sync/issues/194)) ([866e62c](https://github.com/thompsonsj/payload-crowdin-sync/commit/866e62c8bd26a00be95a1212e02950471e193311))

## [0.26.8](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.7...payload-crowdin-sync-v0.26.8) (2024-08-16)


### Bug Fixes

* **pluginfields:** additional flag for translation sync checkboxes ([#188](https://github.com/thompsonsj/payload-crowdin-sync/issues/188)) ([8480024](https://github.com/thompsonsj/payload-crowdin-sync/commit/84800242a4e9eea3962ed1d1e3999c6ba5efd75b))

## [0.26.7](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.6...payload-crowdin-sync-v0.26.7) (2024-08-13)


### Bug Fixes

* **richtextconversion:** use slate convertor to generate lexical ([#184](https://github.com/thompsonsj/payload-crowdin-sync/issues/184)) ([16fdc2a](https://github.com/thompsonsj/payload-crowdin-sync/commit/16fdc2a13d6926730f5326086851604596963d13))

## [0.26.6](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.5...payload-crowdin-sync-v0.26.6) (2024-07-26)


### Bug Fixes

* **utilities:** relocalize fn for tabs and collapsibles ([#182](https://github.com/thompsonsj/payload-crowdin-sync/issues/182)) ([de62e80](https://github.com/thompsonsj/payload-crowdin-sync/commit/de62e8029486fab9ff83a61928c60da278ed9da2))

## [0.26.5](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.4...payload-crowdin-sync-v0.26.5) (2024-07-26)


### Bug Fixes

* **bydocument:** lexical blocks article directory has parent ([#180](https://github.com/thompsonsj/payload-crowdin-sync/issues/180)) ([35d7fbd](https://github.com/thompsonsj/payload-crowdin-sync/commit/35d7fbd18b2fe7ace493be0e3b6016d36a6e941f))

## [0.26.4](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.3...payload-crowdin-sync-v0.26.4) (2024-07-26)


### Bug Fixes

* **document:** do not update lexical blocks if empty ([#178](https://github.com/thompsonsj/payload-crowdin-sync/issues/178)) ([4e4f8bf](https://github.com/thompsonsj/payload-crowdin-sync/commit/4e4f8bf9919a15d3dce42dcb654219642b03419f))

## [0.26.3](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.2...payload-crowdin-sync-v0.26.3) (2024-07-26)


### Bug Fixes

* **document:** existing lexical folder check ([#176](https://github.com/thompsonsj/payload-crowdin-sync/issues/176)) ([598ca6c](https://github.com/thompsonsj/payload-crowdin-sync/commit/598ca6cd7e9528eb4f6a84b978287b062eea59cf))

## [0.26.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.1...payload-crowdin-sync-v0.26.2) (2024-07-26)


### Bug Fixes

* **document:** unique lexical blocks folder names ([#174](https://github.com/thompsonsj/payload-crowdin-sync/issues/174)) ([677bd9a](https://github.com/thompsonsj/payload-crowdin-sync/commit/677bd9a791926f761a2118c287390a46fd300335))

## [0.26.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.26.0...payload-crowdin-sync-v0.26.1) (2024-07-26)


### Bug Fixes

* **document:** check article directory exists lexical blocks ([#172](https://github.com/thompsonsj/payload-crowdin-sync/issues/172)) ([c0f0273](https://github.com/thompsonsj/payload-crowdin-sync/commit/c0f02736a2e72a5816995235cad3b79fe59c2826))

## [0.26.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.25.0...payload-crowdin-sync-v0.26.0) (2024-07-26)


### Features

* **crowdinarticledirectories:** add parent field ([#171](https://github.com/thompsonsj/payload-crowdin-sync/issues/171)) ([9f330f2](https://github.com/thompsonsj/payload-crowdin-sync/commit/9f330f2f1785d04cf6b771db42307fcf8eb595f9))
* **document:** send Lexical blocks for translation ([#161](https://github.com/thompsonsj/payload-crowdin-sync/issues/161)) ([2cb4f1c](https://github.com/thompsonsj/payload-crowdin-sync/commit/2cb4f1c1d6df555d353c5aca691f06974bca71c8))
* **translations:** load lexical translations from Crowdin ([#164](https://github.com/thompsonsj/payload-crowdin-sync/issues/164)) ([71d2665](https://github.com/thompsonsj/payload-crowdin-sync/commit/71d266525c34b269a351a3d6e8766376798b95e3))
* **utilities:** reference blocks in Crowdin HTML ([#163](https://github.com/thompsonsj/payload-crowdin-sync/issues/163)) ([8f01501](https://github.com/thompsonsj/payload-crowdin-sync/commit/8f01501b85e364e82d02574c93601c07753c5944))


### Bug Fixes

* **richtextconversion:** remove accidental right curly brace ([#166](https://github.com/thompsonsj/payload-crowdin-sync/issues/166)) ([05e7a54](https://github.com/thompsonsj/payload-crowdin-sync/commit/05e7a548bca66d997bda765248d7ec3249ebd075))

## [0.25.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.24.3...payload-crowdin-sync-v0.25.0) (2024-02-22)


### Features

* **lexical:** methods to detect and extract config from lexical ([#155](https://github.com/thompsonsj/payload-crowdin-sync/issues/155)) ([eceb403](https://github.com/thompsonsj/payload-crowdin-sync/commit/eceb403c2b8817ad048b50302d349948d446c514))


### Bug Fixes

* **crowdinfiles:** add arbitrarily high max length for html ([#158](https://github.com/thompsonsj/payload-crowdin-sync/issues/158)) ([3a84a77](https://github.com/thompsonsj/payload-crowdin-sync/commit/3a84a773b3008a1863e1dcc5601af37ff469f48a))

## [0.24.3](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.24.2...payload-crowdin-sync-v0.24.3) (2024-01-17)


### Bug Fixes

* **pluginfields:** update translations afterChange ([#152](https://github.com/thompsonsj/payload-crowdin-sync/issues/152)) ([0995a6d](https://github.com/thompsonsj/payload-crowdin-sync/commit/0995a6d69339d87810989bc6dcbbab7788e48398))

## [0.24.2](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.24.1...payload-crowdin-sync-v0.24.2) (2023-12-31)


### Bug Fixes

* **lexical:** support lexical editor configs in nested fields ([#150](https://github.com/thompsonsj/payload-crowdin-sync/issues/150)) ([645778c](https://github.com/thompsonsj/payload-crowdin-sync/commit/645778c4a1279b6aed9e58eb45066f4c827c2252))

## [0.24.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.24.0...payload-crowdin-sync-v0.24.1) (2023-12-21)


### Bug Fixes

* **payload-types:** clashing type names ([#145](https://github.com/thompsonsj/payload-crowdin-sync/issues/145)) ([5a7d2db](https://github.com/thompsonsj/payload-crowdin-sync/commit/5a7d2db96efe5ab5adb808de8834b7e65e32b849))

## [0.24.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.23.0...payload-crowdin-sync-v0.24.0) (2023-12-21)


### Features

* **plugin:** add ability to define a condition to globals/collections ([#143](https://github.com/thompsonsj/payload-crowdin-sync/issues/143)) ([5cc577a](https://github.com/thompsonsj/payload-crowdin-sync/commit/5cc577aa17ffcf52f0c1ae7b1aee5a35745cc335))

## [0.23.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.22.1...payload-crowdin-sync-v0.23.0) (2023-12-20)


### Features

* **lexical:** support lexical rich text ([#140](https://github.com/thompsonsj/payload-crowdin-sync/issues/140)) ([4921e4d](https://github.com/thompsonsj/payload-crowdin-sync/commit/4921e4dbc6221f27dae9fa282de09506b3124863))

## [0.22.1](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.22.0...payload-crowdin-sync-v0.22.1) (2023-12-19)


### Bug Fixes

* **pluginfields:** ensure syncAllTranslations is virtual ([#138](https://github.com/thompsonsj/payload-crowdin-sync/issues/138)) ([13c3f3e](https://github.com/thompsonsj/payload-crowdin-sync/commit/13c3f3e1f68331aeff53c1045b90ec86886baa85))

## [0.22.0](https://github.com/thompsonsj/payload-crowdin-sync/compare/payload-crowdin-sync-v0.21.0...payload-crowdin-sync-v0.22.0) (2023-12-15)


### Features

* migrate to nx monorepo ([#125](https://github.com/thompsonsj/payload-crowdin-sync/issues/125)) ([3fbd3c5](https://github.com/thompsonsj/payload-crowdin-sync/commit/3fbd3c551ec0a73fd3deb18f860da6f02dafe5db))
* **pluginfields:** sync from Crowdin virtual fields ([#127](https://github.com/thompsonsj/payload-crowdin-sync/issues/127)) ([87c3c15](https://github.com/thompsonsj/payload-crowdin-sync/commit/87c3c15b70d06641756c096520828e171417f27c))
