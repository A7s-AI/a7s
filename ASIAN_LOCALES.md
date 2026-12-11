# Additional Asian-language documentation and map data

This contribution adds Traditional Chinese (`zh-Hant`), Indonesian (`id`), Vietnamese (`vi`), Thai (`th`), and Hindi (`hi`). Each locale covers all 47 documentation topics. The existing eight locales are unchanged.

## Source and review status

Translations use upstream commit `9512d980cfc1a16146acbd288883c93ab61e348d`. Traditional Chinese is adapted from the existing Simplified Chinese pages with OpenCC conversion and terminology adjustments. The other four locales are machine-assisted translations of the English pages using TranslateGemma 4B, followed by a source-by-source AI editorial review of all 235 pages on 2026-12-11. Corrections cover technical meaning, negations, units, migration prompts, identifiers, links and inherited untranslated table cells. See the [review coverage](./TRANSLATION_REVIEW.md). No independent native-speaker approval is claimed.

Code examples retain their original syntax, identifiers, parameter names and values. Natural-language agent prompts are translated. Existing English and Simplified Chinese screenshots are reused. No translated screenshots are included. Product limits and migration claims are inherited from the source documents and have not been independently revalidated.

The five map tables use Unicode CLDR v48 territory names with localized wording for `CN` and `TW` following A7s's published geographic naming. Each table has 52 entries. See [map provenance and license](./i18n/asia/README.md).

## Maintainer integration

The locale identifiers and URL prefixes in these files are proposed conventions. In particular, `zh-Hant` denotes the Traditional Chinese script and does not claim to provide separate Hong Kong or Taiwan language variants.

The core web application, dashboard translations, map component and deployment workflow are outside this repository. Before publication, enable the new locales in the private application, include their document sources in the importer, and connect the JSON tables to map tooltips and country breakdowns. Check the language switcher, metadata, alternate-language links and documentation anchors in that application. Fall back to existing labels for map codes outside this contribution.

Public source files and passing tests do not imply that these routes work in production. This PR does not add complete dashboard UI translations, modify flags or geometry, or deploy A7s.

## Local checks

Run these commands from the repository root.

```sh
node scripts/validate-docs.mjs
node scripts/check-asia-locales.mjs
node --test scripts/check-asia-locales.test.mjs
```

The first command validates frontmatter, locale prefixes, media references and HTML safety. The second checks documentation and map coverage, unresolved placeholders, code fences, executable samples inline code, plain-text URLs and method names, and Markdown links. The final command tests that validation rejects missing pages, changed code, altered URL query parameters, corrupted prompt method names, broken Markdown links and mismatched map keys. Structural validation does not establish translation quality.
