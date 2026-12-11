# Asian locale translation review

Review date: 2026-12-11. Source snapshot: `9512d980cfc1a16146acbd288883c93ab61e348d`.

All 47 topics were reviewed against the English source for Indonesian, Vietnamese, Thai and Hindi, and against the Simplified Chinese source for Traditional Chinese. Repeated migration instructions were checked as shared templates and in their page-specific context. This is an AI editorial review, not independent native-speaker certification.

The review corrected reversed negations and deduplication, data-retention and currency units, event/visitor terminology, API permissions, migration sequencing, executable identifiers inside prompts, untranslated Traditional Chinese comparison rows, Markdown links and translated heading anchors. All 260 map labels were inspected; their CLDR provenance and existing A7s naming conventions remain unchanged.

Product claims, competitor pricing and screenshots follow the source snapshot; they have not been independently revalidated. The GoatCounter comparison keeps the stated file sizes and omits the source table’s inconsistent percentage reduction. The private application still needs to register and publish these locales.

## Coverage

“Reviewed” covers all five locales: `zh-Hant`, `id`, `vi`, `th`, `hi`.

| Topic | Five-locale review |
| --- | --- |
| [api](./docs/api.md) | Reviewed |
| [custom-events](./docs/custom-events.md) | Reviewed |
| [feedback-and-support](./docs/feedback-and-support.md) | Reviewed |
| [index](./docs/index.md) | Reviewed |
| [install-with-an-agent](./docs/install-with-an-agent.md) | Reviewed |
| [integrations](./docs/integrations.md) | Reviewed |
| [mcp](./docs/mcp.md) | Reviewed |
| [migrate](./docs/migrate.md) | Reviewed |
| [migrate/51la](./docs/migrate/51la.md) | Reviewed |
| [migrate/ahrefs-web-analytics](./docs/migrate/ahrefs-web-analytics.md) | Reviewed |
| [migrate/amplitude](./docs/migrate/amplitude.md) | Reviewed |
| [migrate/baidu-tongji](./docs/migrate/baidu-tongji.md) | Reviewed |
| [migrate/cabin](./docs/migrate/cabin.md) | Reviewed |
| [migrate/clicky](./docs/migrate/clicky.md) | Reviewed |
| [migrate/cloudflare-web-analytics](./docs/migrate/cloudflare-web-analytics.md) | Reviewed |
| [migrate/datafast](./docs/migrate/datafast.md) | Reviewed |
| [migrate/fathom](./docs/migrate/fathom.md) | Reviewed |
| [migrate/goatcounter](./docs/migrate/goatcounter.md) | Reviewed |
| [migrate/google-analytics](./docs/migrate/google-analytics.md) | Reviewed |
| [migrate/hotjar](./docs/migrate/hotjar.md) | Reviewed |
| [migrate/matomo](./docs/migrate/matomo.md) | Reviewed |
| [migrate/microsoft-clarity](./docs/migrate/microsoft-clarity.md) | Reviewed |
| [migrate/mixpanel](./docs/migrate/mixpanel.md) | Reviewed |
| [migrate/openpanel](./docs/migrate/openpanel.md) | Reviewed |
| [migrate/otterly-ai](./docs/migrate/otterly-ai.md) | Reviewed |
| [migrate/peec-ai](./docs/migrate/peec-ai.md) | Reviewed |
| [migrate/pirsch](./docs/migrate/pirsch.md) | Reviewed |
| [migrate/piwik-pro](./docs/migrate/piwik-pro.md) | Reviewed |
| [migrate/plausible](./docs/migrate/plausible.md) | Reviewed |
| [migrate/posthog](./docs/migrate/posthog.md) | Reviewed |
| [migrate/profound](./docs/migrate/profound.md) | Reviewed |
| [migrate/rybbit](./docs/migrate/rybbit.md) | Reviewed |
| [migrate/seline](./docs/migrate/seline.md) | Reviewed |
| [migrate/semrush](./docs/migrate/semrush.md) | Reviewed |
| [migrate/simple-analytics](./docs/migrate/simple-analytics.md) | Reviewed |
| [migrate/statcounter](./docs/migrate/statcounter.md) | Reviewed |
| [migrate/swetrix](./docs/migrate/swetrix.md) | Reviewed |
| [migrate/umami](./docs/migrate/umami.md) | Reviewed |
| [migrate/vemetric](./docs/migrate/vemetric.md) | Reviewed |
| [migrate/vercel-analytics](./docs/migrate/vercel-analytics.md) | Reviewed |
| [plans-and-limits](./docs/plans-and-limits.md) | Reviewed |
| [privacy-options](./docs/privacy-options.md) | Reviewed |
| [revenue](./docs/revenue.md) | Reviewed |
| [script](./docs/script.md) | Reviewed |
| [server-side](./docs/server-side.md) | Reviewed |
| [single-page-apps](./docs/single-page-apps.md) | Reviewed |
| [sites-and-workspaces](./docs/sites-and-workspaces.md) | Reviewed |

## Validation

- 235 translated pages, all 47 topics in each of five locales.
- Five maps with 52 matching ISO region keys each.
- Original fenced executable examples, inline code, embedded scripts, plain-text URLs and method names preserved.
- Local Markdown link structure and heading anchors checked.
- Repository documentation validator (611 Markdown files and five media assets) and all 11 locale regression tests passed.

No production application deployment or dashboard UI translation is included.
