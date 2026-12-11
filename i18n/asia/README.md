# Country and territory labels for the Asia map

Each JSON file maps an uppercase ISO 3166-1 alpha-2 code to one display label. The five BCP 47 locales are Traditional Chinese (`zh-Hant`), Indonesian (`id`), Vietnamese (`vi`), Thai (`th`), and Hindi (`hi`). The maps contain the same 52 keys. For example, key `JP` in `vi.json` gives the Vietnamese label for Japan.

The set includes the 51 codes under region 142 (Asia) in [Unicode CLDR v48 territory containment](https://github.com/unicode-org/cldr-json/blob/48.0.0/cldr-json/cldr-core/supplemental/territoryContainment.json), plus `RU` for the transcontinental map. Scope is for display only. Use the region code for joins, filtering and persistence.

Names come from the [CLDR v48 territory tables](https://github.com/unicode-org/cldr-json/tree/48.0.0/cldr-json/cldr-localenames-full/main), with localized wording for `CN` and `TW` following the [A7s geographic labels published on 2026-12-10](../../CHANGELOG.md). The Unicode data license is included in [LICENSE-UNICODE](./LICENSE-UNICODE).

For the proprietary dashboard, use the same lookup for map tooltips and country breakdown rows. Retain the dashboard’s existing fallback for codes outside this set. Merging these files does not enable a production locale, change flags, or modify map geometry.
