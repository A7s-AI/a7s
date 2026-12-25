---
title: API
description: API キーまたは公開ダッシュボードから、統計を JSON で取得します。
---

A7s の API は、ダッシュボードの数字を JSON で返します。主要な数字、時系列、上位のページと流入元、サイトを読んだ AI、現在の状況、そして収益です。エンドポイントはすべて読み取り専用です。リクエストを書く代わりに AI アシスタントに質問したい場合は、同じ数字で答える [MCP サーバー](/ja/docs/mcp)に接続してください。

[トラフィックの質](/ja/docs/traffic-quality) · `dim=quality` · `filter=quality:is:trusted` · `is` / `is_not` · `trusted`, `quiet`, `suspected`, `unknown`

## キーを作成する

**設定 → API キー**で **API キーを作成**を選び、名前を付けてキーをコピーします。キーが表示されるのは一度だけです。保存されるのはキーのハッシュだけなので、なくしたキーを再び表示することはできません。その場合は無効化して、新しいキーを作成してください。ワークスペースのオーナー、管理者、メンバーはキーを作成・無効化できます。閲覧者は、どのキーがあるかを確認できます。

キーは、作成した人ではなくワークスペースに属します。ワークスペースのすべてのサイトを読み取れますが、それ以外は読み取れず、何も変更できません。最後に使われた日時が表示され、無効化した瞬間に使えなくなります。

## 認証

キーをベアラートークンとして送信します。

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

サイトの `id` は、すべての統計エンドポイントで指定する値です。ほかにも 2 つの方法があり、[後述](#公開ダッシュボードと共有リンク)します。ダッシュボードが公開されているサイトは認証情報なしで読み取れ、共有リンクを使えば、そのリンクの対象となるサイトを開けます。

## 統計

統計エンドポイントは、すべて次の形式です。

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

レスポンスは `{ "data": …, "meta": … }` です。`meta` には、どの日付をどのように読み取ったかが入ります（[レスポンス](#レスポンス)を参照）。

### 主要な数字

`top`：訪問者、ページビュー、AI の訪問、トラフィックに占める AI の割合、AI アシスタント経由の訪問者、収益と、直前の期間の同じ数字です。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| フィールド | 意味 |
| --- | --- |
| `visitors` | 重複を除いた人数。 |
| `pageviews` | 人間のページビュー。 |
| `aiVisits` | AI クローラー、AI アシスタントによる即時取得、AI エージェントのリクエスト。 |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`。0 から 1 の値。 |
| `aiReferredVisitors` | AI アシスタントから訪れた、重複を除いた人数。 |
| `revenueUsd` | 支払いと更新から返金を差し引いた額（米ドル）。 |

検索エンジン、SEO ツール、その他のボットは、これらの数字に含まれません。

### 時系列

`timeseries`：1 時間、1 日、1 か月ごとに 1 点ずつ、人間と AI の訪問を並べて返します。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` は人間の系列が数えるもので、`visitors`（既定）、`pageviews`、`events`、`aiReferredVisitors`、`revenueUsd` のいずれかです。`interval` は `hour`（31 日まで）、`day`（1100 日まで）、`month` のいずれかで、既定では 1〜2 日なら時間ごと、1 年までなら日ごと、それより長ければ月ごとになります。各点は `{ "t": …, "human": …, "ai": … }` です。

### 上位の値

`breakdown`：1 つのディメンションの値を多い順に返します。上位のページ、流入元、国、キャンペーン、AI エージェントなどです。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` には[ディメンション](#フィルター)のいずれかを指定します。`limit` は 1〜1000 行（既定は 100）、`offset` は次のページのために行を読み飛ばし、`search` は指定した文字列を含む値だけを残し、`orderBy` は `visitors`、`pageviews`、`aiVisits` のいずれかで並べ替えます。各行には `key`、`visitors`、`pageviews`、`aiVisits`、`revenueUsd` があります。収益は支払った訪問者のファーストタッチに帰属し、流入元、チャネル、ランディングページ、国についてのみ値があります。

### AI 読者

`ai-readers`：サイトを読んだ自動化されたクライアントを、エージェントごとに 1 行で返します。各行には、ベンダー、分類（`ai_crawler`、`ai_fetch`、`ai_agent`、またはその他のボットを表す `bot`。その他のボットは最後に並びます）、訪問数、読んだページ、最後に来た日時が入ります。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### 現在の状況

`realtime`：直近 5 分間にアクティブな人と AI クライアント、そして直近 30 分間の 1 分ごとの数字です。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

直近 30 分間の人がどこから来たか、何を読んだかを知るには、`breakdown` や `ai-readers` に `period=realtime` を指定します。

### 収益

`revenue`：支払った訪問者の最初の流入元ごとの収益と、注文と返金です。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` は `source`（既定）、`channel`、`page`（ランディングページ）、`country` のいずれかです。支払いの送信方法と帰属のしかたは[収益](/ja/docs/revenue)を参照してください。

## 期間

日付はサイトのタイムゾーンでの日で、両端を含みます。名前付きの `period` か、`from` と `to` を指定します。

| パラメータ | 値 |
| --- | --- |
| `period` | `today`、`yesterday`、`24h`（昨日の 0:00 から現在まで）、`month`（1 日から）、`year`（1 月 1 日から）、または今日で終わる日数（`7d`、`30d`、`90d`…）。既定は `30d`。 |
| `from`、`to` | `YYYY-MM-DD` 形式の日付。間隔は最大 3660 日。 |
| `period=realtime` | 直近 30 分間。`breakdown` と `ai-readers` で使えます。 |

期間がまだ続いている間は、比較対象の期間も同じ時刻で区切られます。10 時 30 分の時点では、`today` は昨日の 10 時 30 分までと比較されます。どこで区切ったかは `meta.previousRange.until` に示されます。

## 集計対象

`lens` は何を数えるかを選びます。どの数字も意味は変わりません。

| `lens` | 数えるもの |
| --- | --- |
| `all`（既定） | 人間と AI |
| `human` | 人間のみ。`aiVisits` は 0 |
| `ai` | AI のみ。人間に関する数字は 0 |

## フィルター

`filter` は、数える対象を `dimension:operator:value` の形で絞り込みます。繰り返し指定できます。

```
filter=country:is:US&filter=page:is_not:/admin
```

異なるディメンションへのフィルターは、すべて満たす必要があります。同じディメンションに `is` フィルターを複数指定すると、いずれかの値に一致すれば対象になります。値は大文字・小文字を含めて完全に一致するものだけが対象です。演算子は `is` と `is_not` です。

| ディメンション | 値 |
| --- | --- |
| `source` | 人がどこから来たか。`Google`、`ChatGPT`、`Direct`、または参照元のドメイン。 |
| `channel` | `direct`、`search`、`ai`、`social`、`referral`、`email`、`paid` |
| `campaign` | 訪問に付いていた `utm_campaign`。 |
| `page` | `/pricing` などのパス。 |
| `country` | `US` などの 2 文字のコード。 |
| `device` | `desktop`、`mobile`、`tablet` |
| `browser`、`os` | `Chrome` や `iOS` などの名前。 |
| `agent` | `GPTBot` などの AI クライアントまたはボット。 |
| `event` | `pageview` または[カスタムイベント](/ja/docs/custom-events)の名前。 |

支払いが持つ情報は、流入元、チャネル、ランディングページ、国だけです。それ以外のディメンションでフィルターすると、収益は `null` になります。

## レスポンス

レスポンスは JSON です。1 KiB 以上のレスポンスでは `Accept-Encoding: br`（優先）と `gzip` による圧縮ネゴシエーションに対応しています。大きな内訳や時系列を取得する際は、`Accept-Encoding: br, gzip`（または `curl --compressed`）を指定すると転送量を抑えられます。

成功レスポンスは繰り返し読み取りを高速化するため短時間キャッシュされます。認証付きリクエストでは `Cache-Control` によりクライアント側で 30 秒間再利用できます（パスワード付き共有リンクは常に `no-store`）。サーバー側では、リアルタイムエンドポイントは約 10 秒、当日を含む期間は約 15〜60 秒で更新され、確定済みの過去期間や Search Console / Cloudflare ビューはより長くキャッシュされたうえで新規インポートや同期の完了後に自動失効します。トラフィックの質による内訳は常に再検証され、古いスナップショットは返しません。

期間についてのレスポンスでは、`meta` に次の情報が入ります。

| フィールド | 意味 |
| --- | --- |
| `source` | 数字が生イベントから算出され、ユニーク数が正確なときは `events`。日次集計から算出され、ユニーク数が誤差 0.5% 程度の推定値のときは `daily`。 |
| `dailyOnly` | 期間の開始がサイトの最も古い完全な生イベントより前のときは `true`（保持期間または過去のインポート履歴による）。この場合は日次集計だけから読み取るため、フィルター、キャンペーン、時間ごとの点は受け付けられません。 |
| `rawFrom` | 完全な生イベントがある最初の現地日付（`YYYY-MM-DD`。保持期間、以前の短い保持期間、またはライブ計測開始前のインポート履歴に依存）。全履歴に生イベントがある場合は `null`。 |
| `dailyReason` | 任意。`source` が `daily` のときのみ返り、`events` のときは省略されます。`retention`（プランの生イベント保持期間外）、`pre_live`（最初の完全な生イベント日より前。インポート履歴など）、`long_range`（高速化のため日次集計を使う 31 日超のフィルターなし期間）。 |
| `hasRevenue` | 一度も収益を送信していないサイトでは `false`。収益を $0 と表示せずに省けるようにするためです。 |

生イベントの保持期間はプランによって異なります。[プランと上限](/ja/docs/plans-and-limits)を参照してください。日次集計はどのプランでも無期限に保持されます。フィルターなしの 31 日超の期間は高速化のため自動的に日次集計から読み取られ（`dailyReason: "long_range"`）、フィルターを追加すると生イベントの正確な集計に切り替わります。他ツールからインポートされた日付を含む場合、インポート日は日別推定値の合算、ライブ日は期間横断の推定重複排除で算出されます。

## 公開ダッシュボードと共有リンク

サイトのダッシュボードが公開されている場合、すべての統計エンドポイントは、サイトの id だけで認証情報なしに応答します。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

公開ダッシュボードでは、所有者が表示を選ぶまで収益は表示されません。それまでは収益のフィールドは `null`、`meta.hasRevenue` は `false` で、収益エンドポイントは `revenue_hidden` を返します。支払いはイベントとしても数えられず、`revenue` イベントでフィルターすると `revenue_hidden` が返るため、注文数も非公開のままです。公開ダッシュボードは `/api/sites` には含まれず、非公開に戻すとすぐに閉じられます。

共有リンクを使うと、ダッシュボードが公開かどうかにかかわらず、アカウントを持たない人も 1 つのサイト、またはワークスペースのすべてのサイトを閲覧できます。トークンは `?share=a7s_share_…` として、またはベアラートークンとして渡します。リンクによっては、パスワード（`X-Share-Password` として送信）が求められたり、上と同じしくみで収益が非表示になっていたりします。リンクは無効化されると使えなくなります。

## エラー

拒否されたリクエストへの応答は、すべて同じ形です。

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` はプログラム向けの変わらない値、`message` は人向けの説明です。`parameter` は、問題のあるパラメータがある場合にその名前を示します。

| ステータス | コード | 状況 |
| --- | --- | --- |
| 400 | `invalid_parameter`、`invalid_range`、`invalid_filter`、`invalid_dimension`、`invalid_metric`、`invalid_option`、`range_too_long` | パラメータが不明、重複、または受け付けられない値です。どれが問題かはメッセージに示されます。 |
| 400 | `filters_unavailable`、`dimension_unavailable`、`interval_unavailable` | 日次集計しかない日付に対して、フィルター、キャンペーン別の内訳、時間ごとの点を求めました。 |
| 401 | `unauthorized`、`invalid_api_key`、`invalid_share_token`、`share_password_required` | 公開されていないサイトに認証情報がないか、認証情報が無効です。 |
| 403 | `revenue_hidden` | この認証情報には収益が表示されません。 |
| 404 | `site_not_found` | サイトが存在しないか、認証情報で読み取れないサイトです。 |
| 429 | `rate_limited` | リクエストが多すぎます。いつ再試行できるかは `Retry-After` に示されます。 |
| 503 | `unavailable` | 統計が一時的に利用できないか、混み合っています。`Retry-After` がある場合は、いつ再試行できるかが示されます。 |
| 504 | `query_timeout` | 問い合わせに 15 秒以上かかりました。期間を短くするか、フィルターを外してください。 |

不明なパラメータは無視されず、拒否されます。そのため、フィルターを打ち間違えても、気づかないうちにフィルターなしの数字が返ることはありません。

## レート制限

| 対象 | 上限 |
| --- | --- |
| API キーごとのリクエスト | 任意の 10 秒間に 60 回、1 時間に 600 回（MCP サーバーと共通） |
| クライアントのアドレスごとのリクエスト | 1 分間に 600 回（認証情報の有無にかかわらず） |
| クライアントのアドレスごとの `search` 付きの内訳 | 1 分間に 60 回（上の上限に加えて） |
| 1 つの公開ダッシュボードとその共有リンクへの問い合わせ | 同時に 4 件、ほかに数件まで待機。それを超えると `Retry-After` 付きの `429` |
| 共有リンクのパスワード試行 | アドレスごとに 10 分間で 10 回、リンクごとに 1 時間で 100 回 |
| 行数 | 内訳と収益は 1 回のレスポンスで最大 1000 行、AI 読者は 500 行 |

## 追加エンドポイントと比較モード（GSC・Cloudflare・DoW）

- `GET /api/sites/{id}/stats/sessions?period=30d&compare=dow` — セッション品質指標（スクロール深度・アクティブ時間含む）。
- `GET /api/sites/{id}/stats/gsc?period=30d&view=summary|timeseries|queries|pages|countries|devices|opportunities` — Search Console と 4 大 SEO レーダー。
- `GET /api/sites/{id}/stats/cloudflare?period=30d&view=summary|timeseries|crawlers|paths&kind=ai_crawl|error_4xx|error_5xx` — Cloudflare エッジと AI クローラー永久保存。
- `compare=previous|dow|yoy`（前週同曜日／前年同日）、`interval=hour|day|week|month`、演算子 `is` / `is_not` / `contains` / `is_not_contains`、全 21 ディメンション（`utm_*`・`entry_page`・`exit_page`・`region`・`city`・`browser_version`・`os_version`・`prop_key`）に対応。

## 公開ライブ SVG バッジ & バージョン API

公開ダッシュボードを有効にしたサイトでは、認証不要のライブ SVG バッジを README やフッターに埋め込めます：

```markdown
![A7s Live Analytics](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

パラメータ：`theme=dark|light`、`metric=auto|live|30d`。

本番リリースバージョンの公開 API（認証不要・CORS 対応）：

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```
