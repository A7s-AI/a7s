---
title: 連携
description: Google Search Console、Cloudflare、Google Analytics 4、および Waffo・Stripe・Creem・Dodo Payments を接続します。手動設定にも、ブラウザ操作可能な AI エージェントへの 1 つのプロンプトでの設定にも対応しています。
---

外部データソースは **設定 → 連携**（`/settings/integrations`）で一度接続するだけで、ワークスペース内のすべてのサイトに自動紐付けできます。すべてのコネクタは、厳格な読み取り専用認証情報または署名検証済みの Webhook のみを使用します。

| 連携先 | アクセス権限 | 利用可能になるデータ | 同期と履歴範囲 |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth（`webmasters.readonly`、`openid`、`email`） | クリック数、表示回数、CTR、平均掲載順位、上位クエリ・ページ、SEO 機会レーダー | 数秒で直近 30 日を取得、約 2〜3 分で 16 か月分を自動バックフィル、毎日更新（Google 側で 24〜48 時間遅延） |
| [Cloudflare](#cloudflare) | 読み取り専用 API トークン（`Zone:Read`、`Analytics:Read`） | エッジトラフィック、キャッシュヒット率、4xx/5xx エラーパス、検証済み AI クローラー・エージェントのヒット数 | 6 時間ごとに同期。Free プランは 24 時間分のクローラー / 30 日分のエッジを永続アーカイブ、有料プランは最大 365 日分のエッジ + 7 日分のクローラーをバックフィル |
| [Google Analytics 4](#google-analytics-4) | Google OAuth（`analytics.readonly`、`openid`、`email`） | 過去の訪問者数、ページビュー、流入元、国、デバイス、ランディングページ | 切替日を自動判定するワンクリックインポート（A7s のライブデータと二重計上されません） |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | 署名検証済み Webhook + 本番 API キー（Waffo はシークレット不要の RSA、Waffo・Dodo は Webhook 自動登録対応） | 純売上、新規と更新の売上内訳、返金、流入元別の売上帰属 | リアルタイム Webhook + ライブ配信インスペクタ + 365 日バックフィルと 6 時間ごとの照合同期 |

> **AI エージェント向け：** このページは `https://a7s.ai/docs/integrations.md` でプレーンな Markdown としても配信されており、`https://a7s.ai/llms.txt` にも収録されています。A7s アプリ内の `/settings/integrations` では、ワークスペースの実際のサイトドメインと設定 URL があらかじめ入力された **Copy Agent Prompt** ボックスも利用できます。

## AI エージェントで自動的に接続する

**Claude Code（Chrome DevTools / ブラウザ MCP 併用）**、**OpenClaw**、**Antigravity**、**Codex** など、ブラウザを操作できる AI エージェントをお使いなら、1 つのプロンプトで設定作業を丸ごと任せられます。下のプロンプトをコピーしてエージェントに貼り付けてください。ブラウザでログインや 2 段階認証（2FA）を求められたときだけ、ご自身で操作します。

```text
Help me connect my A7s workspace integrations in the browser.

Reference doc (read-only Markdown): https://a7s.ai/docs/integrations.md
Workspace Integrations hub: https://a7s.ai/settings/integrations

Workflow:
1. Open https://a7s.ai/settings/integrations in the browser. If I am not signed in to A7s, pause and ask me to sign in first. Inspect the workspace's sites and which integrations are already connected.
2. Google Search Console:
   - Click "Connect Google Search Console".
   - If Google asks to pick an account, sign in, or complete 2FA, pause and let me do it.
   - Approve the read-only Search Console permission. Returning to A7s automatically binds matching workspace sites and kicks off a 16-month backfill.
   - Check the Workspace sites table: if any site still needs a manual property selection, pick the matching property and apply.
3. Cloudflare (Edge & AI Crawlers):
   - Open Cloudflare's pre-filled read-only API token template (Zone:Read + Analytics:Read, all zones):
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - If Cloudflare asks to sign in or pass a security check, pause and let me complete it.
   - Click "Continue to summary" -> "Create Token", copy the generated token, paste it into A7s's Cloudflare token field on /settings/integrations (or directly on /dashboard/sites/<siteId>/settings#cloudflare if a site belongs to a second Cloudflare account), and submit.
   - Close the Cloudflare token tab immediately after saving.
4. Google Analytics 4 (optional historical import):
   - Click "Connect Google Analytics" on /settings/integrations#ga4 and complete Google's read-only authorization.
   - For each site that has GA4 history to import, open /dashboard/sites/<siteId>/settings#ga4-import, confirm the auto-matched GA4 property and the auto-filled "Skip dates on/after" cutover date (so live A7s days are not double-counted), and click "Import GA4 history".
5. Payment Revenue (Waffo Pancake / Stripe / Creem / Dodo Payments):
   - For Waffo Pancake: on /settings/integrations#payments click "Add Waffo account" and enter your Merchant ID + Production Private Key once to auto-match all Waffo stores across your workspace, auto-register webhooks, and backfill 365 days of revenue history; or for zero-key webhook-only mode, open each site's /dashboard/sites/<siteId>/settings#payments -> Waffo tab, click "Enable Waffo webhook (no secret needed)" (A7s verifies signatures with Waffo's built-in RSA public key), and register that URL in Waffo for `order.completed`, `subscription.payment_succeeded`, and `refund.succeeded`.
   - For Dodo Payments: open each site's /dashboard/sites/<siteId>/settings#payments -> Dodo Payments tab, paste your Live API Key and save — A7s auto-registers the webhook, saves the Standard Webhooks `whsec_` signing secret, and backfills 365 days of history (or use webhook-only mode with `payment.succeeded` and `refund.succeeded`).
   - For Stripe / Creem: open each site's /dashboard/sites/<siteId>/settings#payments, paste your Live API Key (Stripe prefilled read-only template: https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read) for instant 365-day backfill & 6h sync, and register the generated webhook URL + signing secret for real-time updates.
   - If my app's repository is open, read `window.a7s?.('visitor')` synchronously in the browser, catching errors. Merge only a valid 32-character lowercase hex ID into metadata as `a7s_visitor_id`, validating that field on the server. Otherwise omit it. Never wait for analytics or let it interrupt checkout.
6. Verify live data:
   - Open each connected site's dashboard. Switch the date picker to "Last 7 days" or "Last 30 days" when checking Google Search Console (Google delays GSC data by 24–48 hours).
   - Report back a concise summary of every site and integration connected, plus anything left for me to finish.

Strict safety rules:
- NEVER print, echo, log, or commit any Cloudflare API token, Stripe key, or webhook signing secret in chat output or files.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and ask me to complete them in the browser.
```

## Google Search Console

Google Search Console を接続すると、自然検索のクリック数、表示回数、平均 CTR、平均掲載順位、上位クエリ、上位ランディングページ、さらに 4 種類の SEO 機会レーダー（**高表示・低 CTR**、**クイックウィン**、**下落中のクエリ**、**カニバリゼーション**）が各サイトのダッシュボードに直接表示されます。

### 手動設定

1. `/settings/integrations`（または特定サイトの **設定 → Google Search Console**：`/dashboard/sites/<siteId>/settings#gsc`）を開きます。
2. **Google Search Console を接続** をクリックします。
3. 確認済みの Search Console プロパティを所有している Google アカウントを選択し、読み取り専用スコープ（`https://www.googleapis.com/auth/webmasters.readonly` に加え、接続した Google アカウントの識別・表示のみに使う `openid` と `email`。Search Console への書き込み・管理権限は一切要求しません）を承認します。
4. A7s に戻ると、ワークスペース内で一致するすべてのサイト（**エイリアスドメイン**を設定しているサイトを含む）が自動的に紐付けられ、すぐに同期が始まります。
5. 別の Google アカウント配下にサイトがある場合は、**別の Google アカウントを接続** をクリックします。また、**未追加のサイトをインポート** を展開すると、確認済みの Search Console プロパティから直接 A7s サイトを作成できます。

### 期間フィルタとバックフィル

- **Google 側の 24〜48 時間遅延：** Google Search Console は当日の検索データを公開しません。ダッシュボードで **今日** を選んでいると通常はまだ Search Console の行が表示されないため、**過去 7 日間**、**過去 30 日間**、またはそれ以上の期間に切り替えてください。
- **16 か月分の自動バックフィル：** 初回の紐付け時に数秒で直近 30 日間を取得し、その後 2〜3 分かけてバックグラウンドで残りの履歴（Google の保持上限である 16 か月分まで）を自動的にバックフィルします。
- **継続的な同期：** 接続済みのサイトは毎日のスケジュールで自動更新されるほか、**今すぐ同期** をクリックしていつでも手動更新できます。

## Cloudflare

Cloudflare を接続すると、JavaScript を実行しないトラフィックをエッジレベルで把握できます。検証済みの AI クローラー（`GPTBot`、`ClaudeBot`、`PerplexityBot`、`OAI-SearchBot`、`Google-Extended` など）、検索エンジンボット、キャッシュヒット率、帯域幅、`4xx`/`5xx` エラーパスが確認できます。

### 手動設定

1. `/settings/integrations` を開いて **Cloudflare** までスクロールするか、対象サイトの **設定 → Cloudflare**（`/dashboard/sites/<siteId>/settings#cloudflare`）を開きます。
2. **読み取り専用トークンを作成** をクリックします。すべてのゾーンに対して読み取り専用権限 2 つ（`Zone:Read` と `Zone Analytics:Read`）のみがあらかじめ入力された Cloudflare 公式テンプレートが開きます。
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s が DNS レコード、ファイアウォールルール、Workers、その他のゾーン設定を変更することはできません。
3. Cloudflare 画面で **Continue to summary** → **Create Token** → **Copy** の順にクリックします。
4. トークンを A7s に貼り付け、**トークンを接続** をクリックします。一致するワークスペース内のサイトが自動で紐付けられ、すぐに初回同期が始まります。
5. **複数の Cloudflare アカウント：** サイトのドメインが別の Cloudflare アカウントにある場合は、そのサイトの **設定 → Cloudflare**（`#cloudflare`）を開いて追加の読み取り専用トークンを直接貼り付けてください。A7s は 1 つのワークスペースで複数の Cloudflare トークンに対応しています。

### 期間範囲と Cloudflare プランの上限

- **Free ゾーン：** Cloudflare の GraphQL API は、Free プランでは **24 時間分** のアダプティブクローラー・エラーログと **30 日分** の日次エッジ集計のみを保持します。A7s は 6 時間ごとにスナップショットを取得し、すべてのデータを ClickHouse に永続アーカイブするため、接続した日から長期データが途切れず蓄積されていきます。
- **Pro / Business / Enterprise ゾーン：** 接続時に最大 **365 日分** のエッジトラフィックと最大 **7 日分** のアダプティブ AI クローラー・`4xx`/`5xx` パス内訳を自動でバックフィルし、その後も 6 時間ごとにアーカイブを続けます。

## Google Analytics 4

Google Analytics 4 から過去のトラフィック履歴をインポートすることで、A7s のライブデータと並べて数年分の長期推移をチャート上で維持できます。

### 手動設定

1. `/settings/integrations#ga4` を開き、**Google Analytics を接続** をクリックします（読み取り専用スコープ `https://www.googleapis.com/auth/analytics.readonly` に加え、接続した Google アカウントの識別・表示のみに使う `openid` と `email` を要求します。GA4 への書き込み・管理権限は一切要求しません）。
2. インポート先のサイトの設定画面 `/dashboard/sites/<siteId>/settings#ga4-import` を開きます。
3. 自動マッチした GA4 プロパティを確認します（A7s はプライマリドメインと設定済みの**エイリアスドメイン**の両方を照合します）。
4. 日付範囲と **指定日以降をスキップ** を確認します。
   - A7s はそのサイトでネイティブトラッカーのデータが最初に記録された日を自動検出し、その切替日を **指定日以降をスキップ** に自動入力したうえで、直前 2 年間を既定のインポート期間に設定します。
   - 切替日以降のデータはスキップされるため、A7s のライブ指標と二重計上されることはありません。
5. **GA4 履歴をインポート** をクリックします。インポートは冪等なので、同じ期間を再実行しても以前の GA4 行が置き換わるだけで重複は起きません。

サイトのコード上で `gtag.js` を A7s スクリプトへ置き換える手順は、[Google Analytics 4 からの移行](/ja/docs/migrate/google-analytics) を参照してください。Plausible から移行する場合は、ワンクリックの `.zip` 履歴インポートと一気通貫の AI エージェント移行プロンプトを備えた [Plausible からの移行](/ja/docs/migrate/plausible) を参照してください。

## Waffo, Stripe, Creem, Dodo Payments

決済プロバイダを直接接続すると、A7s が確定済みの決済、サブスクリプション更新、返金を自動で記録します。独自のサーバー側 Webhook コードを書く必要はありません。すべてのコネクタが **365 日間の履歴バックフィル**、**6 時間ごとの自動照合同期**、**テストモードキーの誤設定防止**、およびサイト設定内の **ライブ Webhook 配信インスペクタ** に対応しています。

### Waffo Pancake のクイック設定（推奨）

Waffo Pancake では 2 つの接続モードを選べます。

- **方法 1 · ワークスペース複数ストア一括同期（Webhook 自動登録 + 365 日バックフィル）：**
  1. `/settings/integrations#payments` を開き、**Waffo アカウントを追加** をクリックします。
  2. **Merchant ID**（`MER_…`）と **本番 API 秘密鍵（Production API Private Key）** を入力します（保存時は AES-256-GCM で暗号化され、読み取り専用 GraphQL バックフィルと Webhook 登録にのみ使用されます）。
  3. A7s が該当マーチャント配下のすべてのストアを検出し、ワークスペース内のサイトと自動照合して本番 Webhook を自動登録したうえ、最大 **365 日分** の成功決済（`periodNumber` により新規と更新を正確に分類）と返金をバックフィルし、6 時間ごとの照合同期を開始します。
- **方法 2 · シークレット不要の Webhook 専用モード（秘密鍵の入力不要）：**
  1. 対象サイトの `/dashboard/sites/<siteId>/settings#payments` を開き、**Waffo** タブに切り替えます。
  2. **Waffo Webhook を有効化（シークレット不要）** をクリックします。A7s は Waffo 公式の本番 RSA 公開鍵を使って `X-Waffo-Signature: t=...,v1=...` を自動検証します。
  3. 生成された URL を Waffo の Store Webhooks に貼り付け、`order.completed`、`subscription.payment_succeeded`、`refund.succeeded` を選択します。

### Dodo Payments のクイック設定（Webhook 自動登録 + 365 日バックフィル）

1. `/dashboard/sites/<siteId>/settings#payments` を開き、**Dodo Payments** を選択します。
2. Dodo Payments 管理画面の **Developer → API Keys** で発行した **Live API Key** を貼り付け、**保存して接続** をクリックします。
3. A7s が Dodo Payments 上に `payment.succeeded` と `refund.succeeded` 向けの Webhook エンドポイントを自動登録し、**Standard Webhooks** 署名シークレット（`whsec_…`）を取得・暗号化保存したうえ、**365 日間の履歴バックフィル** と 6 時間ごとの照合同期を開始します。
4. *（任意の Webhook 専用モード）* **Webhook URL を生成** をクリックし、Dodo Payments に `payment.succeeded` と `refund.succeeded` 向けとして登録したあと、`whsec_…` 署名シークレットを A7s に貼り付けます。

### Stripe・Creem の設定

1. 対象サイトの **設定 → 決済売上**（`/dashboard/sites/<siteId>/settings#payments`）を開きます。
2. **Stripe** または **Creem** を選択します。
3. 即時の **365 日間履歴バックフィル** と 6 時間ごとの照合同期を有効にするため、**Live API Key** を貼り付けます（Stripe の場合は下の読み取り専用制限キーのテンプレートリンクをご利用ください。キーに `webhook_write` 権限も含まれている場合、A7s は Webhook エンドポイントの登録と署名シークレットの保存も自動で行います）。
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. リアルタイム Webhook を有効にする場合（自動登録されない場合）、サイト固有の Webhook URL をコピーします。
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   プロバイダの管理画面で下の表にあるイベントを指定して URL を登録し、署名シークレットを A7s に保存します。

| プロバイダ | 購読するイベント | 署名検証 | API バックフィル |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **設定不要**（公式 RSA 公開鍵を内蔵） | 365 日 + 6 時間ごと自動同期（ワークスペース連携画面から Webhook 自動登録） |
| **Stripe** | `charge.succeeded`, `charge.refunded` | Webhook 署名シークレット（`whsec_…`） | 365 日 + 6 時間ごと自動同期（本番制限キー経由） |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Webhook 署名シークレット（`whsec_…`、`creem-signature`） | 365 日 + 6 時間ごと自動同期（本番 API キー経由） |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks（`whsec_…`、API キー保存時に自動取得） | 365 日 + 6 時間ごと自動同期（本番 API キーで Webhook 自動登録） |

> **Stripe ヒント：** 購読するイベントは `charge.succeeded` と `charge.refunded` のみにしてください。対応する Invoice / Checkout Session のデータと権限がある場合、読み取り専用の本番制限キー（Restricted Key）を設定すると、サブスクリプション更新の判定補助や決済の帰属補完も利用できます（返金は Charge / Refund のメタデータを直接参照します）。

5. コネクタ設定のすぐ下にある **最近の Webhook 配信** インスペクタを確認し、署名検証の結果、記録された金額、帰属ヒット状況をリアルタイムで検証します。

### 売上を流入元に帰属させる

決済開始時にブラウザで訪問者 ID を一度だけ取得します。返されたフィールドを既存のメタデータに追加し、すぐに決済に進みます。

```js
function a7sMetadata() {
  try {
    const id = window.a7s?.('visitor');
    if (typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)) {
      return { a7s_visitor_id: id };
    }
  } catch {}
  return {};
}
```

独自のサーバー側決済イベントやブラウザ側からの売上送信については、[収益](/ja/docs/revenue) を参照してください。

## トラブルシューティング

- **「今日」を選ぶと Search Console が空になる：** Google は Search Console の指標を 24〜48 時間遅れて公開します。ダッシュボードの期間を **過去 7 日間** または **過去 30 日間** に切り替えてください（空状態画面にもワンクリックの期間切替ボタンがあります）。
- **Cloudflare Free で直近数日分しか表示されない：** Cloudflare の Free プランは、エッジ側で 24 時間分のアダプティブクローラーログしか保持しません。接続を維持しておけば、A7s が 6 時間ごとにアーカイブするため、接続日以降の履歴が永続的に蓄積されます。
- **サイトのドメインが自動で一致しない：** サイトの **設定 → 一般 → エイリアスドメイン** に旧ドメインやサブ用途のドメインを追加するか、ドロップダウンからプロパティやゾーンを手動で選択してください。
- **アクセス権の取り消し：** `/settings/integrations` からいつでもサイトの紐付け解除やアカウント切断ができます（A7s に保存された認証情報は即座に削除されます）。また、Google アカウントのセキュリティ設定で OAuth 権限を取り消したり、Cloudflare や Stripe 側で API トークンを削除したりすることもできます。
