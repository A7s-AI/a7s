---
title: Plausible
description: Plausible（Cloud またはセルフホスト CE）から A7s へ、スクリプト、カスタムイベント、売上、過去データ一式を一度に移行するための、人と AI エージェント向け完全ガイド。
---

A7s は Plausible（Plausible Cloud およびセルフホスト Plausible CE の両方）からのドロップインアップグレードとして設計されています。見やすい 1 画面ダッシュボードを維持し、既存の `plausible-event-name=` および `plausible-event-prop-*=` CSS クラスを HTML を編集せずにそのまま動かしつつ、Plausible の `.zip` アーカイブをワンクリックでインポートし、AI クローラー・エージェント計測、サーバー側売上帰属、MCP / API アクセスを利用できます。

> **AI エージェント向け：** このページは `https://a7s.ai/docs/migrate/plausible.md` でプレーンな Markdown としても配信されており、`https://a7s.ai/llms.txt` にも収録されています。A7s 内では、`/settings/integrations`（**Plausible から移行**タブ）と各サイトの `/dashboard/sites/<siteId>/settings#import-history` カードの両方で、サイトキーとインポート URL があらかじめ入力されたワンクリックの **Copy Plausible migration prompt** を利用できます。

**Plausible はヘッドレスブラウザーを訪問者に数えますか？** 自動化、ネットワーク、アクセスパターンの判定を通過すると、訪問者に含まれる場合があります。A7s でも見逃しはあり得ます。トラフィックの質で、操作のあった訪問を選び、静かに読む人を残して疑わしい訪問を調べられます。入力だけで人かどうかは判断できません。 [トラフィックの質](/ja/docs/traffic-quality) · [Plausible](https://plausible.io/docs/bot-traffic-filtering)

## 機能と API の対応表

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js">` |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })`（または `/api/collect` 経由の検証済みサーバー送信） |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **標準ネイティブ対応** — `a7s-privacy.js` が `plausible-event-name=` と `plausible-event-prop-*=` の両方を自動で読み取ります |
| `script.outbound-links.file-downloads.js` | `<script>` タグに `data-outbound-links` や `data-file-downloads` を追加 |
| `script.hash.js` / フォーム送信 / スクロール深度 | `data-hash-routing`、`data-form-submissions`、`data-scroll-depth` を追加 |
| Plausible の設定で手動登録するゴール | 設定不要 — すべてのカスタムイベントが名前とプロパティで自動インデックスされます |
| Plausible エクスポート CSV `.zip` アーカイブ | **サイト設定 → 履歴のインポート**（`#import-history`）でワンクリック `.zip` インポート（`custom_events` を含む 8 テーブル） |

> **並行運用時の直帰率に関する注意：** `data-outbound-links` / `data-file-downloads` / `data-form-submissions` は、現在の Plausible スクリプトですでに有効になっている場合のみオンにしてください。そうしないと余分なインタラクティブイベントにより、Plausible に比べて A7s の直帰率が低くなります。受動的な `data-scroll-depth` ハートビートは直帰率に一切影響しません。

Plausible はブラウザに何も保存しません（日次でハッシュをリセット）。A7s は既定でファーストパーティのランダム ID を使って複数日にわたる再訪者を重複排除します。Plausible と同じ日次リセットの訪問者集計が必要な場合は、[Cookie 不使用モード](/ja/docs/privacy-options)を有効にしてください。

---

## 方法 1 · AI エージェントで一気通貫に移行する（ブラウザ ＋ コード）

**Claude Code（Chrome DevTools / ブラウザ MCP 併用）**、**OpenClaw**、**Antigravity**、または **Codex** をお使いなら、下のプロンプトを 1 つ貼り付けるだけで、ブラウザ上での Plausible `.zip` 履歴のエクスポート・インポート**と**、コードベースへの A7s 並行計測の追加の**両方**を自動化できます。すでにサイトを作成済みであれば `SITE_KEY` を置き換えてください（未作成ならエージェントに A7s で作成させることもできます）。

```text
Help me migrate my site end-to-end from Plausible (Cloud or self-hosted CE) to A7s. Execute Phase 1 now (historical .zip export/import + side-by-side code dual-tracking), run checks, and STOP before removing Plausible.

Reference guide (plain Markdown): https://a7s.ai/docs/migrate/plausible.md
My A7s site key (if already created): SITE_KEY

Phase 1A — Historical data migration in the browser (when browser tools are available):
1. Open my Plausible dashboard in the browser (if sign-in or 2FA is needed, pause and ask me to sign in). Go to Site Settings -> Imports & Exports -> Export and download the full .zip export archive.
2. Open https://a7s.ai/dashboard (pause if I need to sign in). Open the matching site (or create it first and note its s_xxxxxxxx site key), then go to Site Settings -> Import history (#import-history).
3. Verify the auto-filled "Skip dates on/after" cutover date (set to the first local day A7s received live events so dual-tracking never double-counts), upload the downloaded .zip directly (no manual unzipping — A7s imports all 8 core tables in append-only mode and skips existing daily entries by date/dimension/key), click Import, and wait until every table shows OK.

Phase 1B — Side-by-side dual-tracking in code (do NOT remove Plausible yet):
1. Locate where the Plausible <script> tag is loaded (e.g. app/layout.tsx, app/[locale]/layout.tsx, index.html, or base template). Next to it, add these lines once in this order:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
   (In Next.js App Router, mount <Script id="a7s-analytics" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" data-site="SITE_KEY" strategy="afterInteractive" /> right beside the Plausible <Script>.)
   - a7s-privacy.js tracks initial pageviews and SPA pushState/popstate transitions automatically. Do NOT add manual pageview listeners.
   - Match the existing Plausible script's extensions only: add data-outbound-links, data-file-downloads, or data-hash-routing ONLY if the Plausible script URL currently enables them.
2. Find every wrapper or direct call to plausible(name, { props }):
   - Mirror each interactive call to window.a7s?.(name, props) inside a try/catch, reusing the EXACT same channel/filter guard that Plausible uses (do NOT forward passive impression events that Plausible skips, so bounce rates stay comparable).
   - Skip the reserved name 'visitor' if present. Leave all existing plausible() calls untouched.
3. For plausible(name, { revenue: { amount, currency } }), add window.a7s?.('revenue', { amount, currency, orderId }) using the real orderId available in context (never invent an orderId; tell me if none exists).
4. Leave existing class="plausible-event-name=..." and class="plausible-event-prop-*=..." attributes untouched — a7s-privacy.js tracks them natively.
5. Run the project's typecheck/analytics tests and report: modified files, mapped events, any unmapped events, imported historical row counts, and how to verify live dual-tracking.

Phase 2 — Clean cutover (ONLY when I explicitly ask after verifying parity):
Remove the Plausible script, queue stub, plausible() calls, and Plausible-only proxy routes/env vars (you may keep plausible-event-* CSS classes or migrate them to data-a7s-event).

Strict safety rules:
- NEVER send emails, names, or PII to A7s, and NEVER print, log, or commit deployment secrets or API keys.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and let me complete them in the browser.
```

---

## 方法 2 · 手動で過去データをインポートする

### Web アップロード（推奨・CSV 1 ファイルあたり最大 15 MB）

1. Plausible（Cloud またはセルフホスト CE）で **Site Settings → Imports & Exports → Export** を開き、**Download**（または **Prepare download**）をクリックします。Plausible は `example_com_20261209.zip` のような単一のアーカイブを出力します。
2. A7s で対象サイトを開き、**設定 → 履歴のインポート（Plausible ZIP / CSV）**（`/dashboard/sites/<siteId>/settings#import-history`）へ移動します。
3. **切替日の自動保護：** このサイトですでに A7s がライブイベントを受信している場合、切り替え日の二重計上を防ぐため、サイトの初回ライブ収集日（サイト現地日付）が **指定日以降をスキップ** に自動入力されます。
4. **ZIP または CSV を選択** をクリックし、ダウンロードした `.zip` アーカイブをそのまま選択します（手動解凍は不要です）。
5. A7s が対応する全 8 テーブルを自動で展開し、日次の履歴集計データへインポートします。
   - `imported_visitors_*.csv` → 日次の訪問者数とページビュー
   - `imported_pages_*.csv` → 上位ページ
   - `imported_sources_*.csv` → 流入元（`Direct / None` → `Direct`）
   - `imported_locations_*.csv` → 国（ISO-2）
   - `imported_devices_*.csv` → デバイス（`Laptop` → `desktop`）
   - `imported_browsers_*.csv` → ブラウザ
   - `imported_operating_systems_*.csv` → OS
   - `imported_custom_events_*.csv` → カスタムイベント / ゴール
   *（補助ファイルの `imported_entry_pages`、`imported_exit_pages`、`imported_custom_props` は安全にスキップされます。）*
6. **インポート** をクリックします。取り込んだ履歴は、過去 7 日間 / 30 日間 / 12 か月 / 全期間のビューにすぐ反映されます。CSV インポートは **追記専用（append-only）** で、既存の `(日付, ディメンション, キー)` 行を自動スキップします（既存行の二重計上や上書きは行われません。特定のテーブルや期間のインポート済み CSV を差し替えたい場合は、修正済み CSV をそのまま再アップロードせず `support@a7s.ai` までご連絡ください）。

### 非常に大規模な Plausible エクスポート（1 CSV あたり 15 MB 超または 150,000 行超）

ブラウザからのアップロードは 1 CSV ファイルあたり最大 **15 MB**・**150,000 行** まで対応しています。上限を超える CSV は期間別（年単位や四半期単位など、各ファイルにヘッダー行を保持）に分割して順番にアップロードしてください。追記専用の行単位重複排除により重複なく安全に結合されます。数百万行規模で手動分割が難しい場合は、`support@a7s.ai` までご連絡いただければ一括インポートを支援します。

---

## ステップ 3 · MCP または API で並行運用を自動検証する

A7s の **設定** からキーと OAuth 接続を管理できます。

- **API キー**：`/settings/apikeys`（`a7s_k_…` キーの作成・失効、およびクイック MCP コピーコマンド）。[API](/ja/docs/api)を参照してください。
- **連携済みアプリ（MCP）**：`/settings/connected-apps`（Claude Code、Antigravity、ChatGPT 向けの OAuth セッション）。[MCP サーバー](/ja/docs/mcp)を参照してください。

`https://a7s.ai/mcp` に接続したら、両方のツールを少なくとも丸 1 日（できれば 3〜7 日）並行して動かします。その後、下の検証プロンプトをエージェントに貼り付けてください。

```text
Using the A7s MCP server, check my A7s setup against the Plausible numbers I paste below.

Scope: use only full days that have ended and on which both tools ran from start to finish, with the same dates and the same timezone in both. In A7s, read the Humans view (lens "human").

1. Pageviews first: compare the total and the top 10 pages by pageviews. Look for a cause only where they differ by more than 5%.
2. Custom events: compare how many times each event name was recorded (in Plausible, total conversions, not unique ones). Look into every event that is missing in one tool or differs by more than 5%. In A7s, get_breakdown gives visitors per event; for the number of times, use get_timeseries with metric "events" and a filter on that event name.
3. Visitors: show both numbers without a threshold. Fewer visitors in A7s is normal: Plausible recognizes a visitor by a hash of the IP address and user agent that changes every day, so a person who changes networks or returns on another day counts again. A7s counts each browser once in the whole range, unless cookieless mode is on.
4. Visits, bounce rate and visit duration: show them without a threshold too. They also depend on how each tool recognizes a visitor.

If A7s is lower in 1 or 2, check first: pages without the A7s tag, a domain or alias missing from the site settings, a7s_ignore set in my own browser, different timezones.
If A7s is higher in 1 or 2, check first: content blockers that stop Plausible, bots that only one of the tools recognizes.
Where the numbers are small, a few views can exceed 5%; say so instead of reporting a fault.

Plausible numbers:
```

**A7s の訪問者数が少なめになるのは正常です。** Plausible は毎日変わるハッシュで訪問者を識別するため、ネットワークを切り替えた人や別の日に戻ってきた人はもう一度数えられます。A7s はブラウザにランダムな ID を保存し、期間全体で各ブラウザを 1 回だけ数えます。設定の確認には PV を使ってください。詳しくは[訪問者数が Plausible と異なる理由](/ja/docs/comparing-numbers#plausible)をご覧ください。
