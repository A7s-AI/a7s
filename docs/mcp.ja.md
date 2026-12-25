---
title: MCP サーバー
description: Claude、ChatGPT、Antigravity などの MCP クライアントから、トラフィックについて実際の数字で質問できます。
---

A7s の MCP サーバーでは、ダッシュボードと同じデータをエージェントから参照できます。初期設定は読み取り専用で、書き込みとクレジットの利用には別途許可が必要です。

サーバーのアドレスは次のとおりです。

```
https://a7s.ai/mcp
```

[Glama MCP Connectors ディレクトリ](https://glama.ai/mcp/connectors/ai.a7s/a7s) で公式認証・稼働監視されています：

[![A7s.ai (A7s Analytics) MCP connector](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

[トラフィックの質](/ja/docs/traffic-quality) · `get_breakdown` + `dimension: "quality"` · `get_top_stats` + `filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`

## 接続する

ほとんどのアシスタントは、このアドレスだけで接続できます。追加すると、アシスタントが A7s のページを開きます。ログインして、読み取りを許可するワークスペースを選び、許可してください（[ログインと許可](#ログインと許可)を参照）。

### claude.ai と Claude Desktop

claude.ai または Claude Desktop で **設定 → コネクタ**（Settings → Connectors）を開き、**カスタムコネクタを追加**（Add custom connector）を選びます。名前を A7s とし、`https://a7s.ai/mcp` を入力します。Claude がログインページを開き、許可するとチャットでコネクタを使えるようになります。

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

続けて Claude Code で `/mcp` を実行し、a7s を選んでログインします。

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex がブラウザでログインページを開きます。開かない場合は `codex mcp login a7s` を実行してください。

### ChatGPT

ChatGPT で、URL を `https://a7s.ai/mcp`、認証方式を OAuth にしてコネクタを追加します。場所は **設定 → アプリとコネクタ**（Settings → Apps & Connectors）で、詳細設定で開発者モードをオンにしておく必要があります。ChatGPT がログインページを開きます。

### Antigravity

MCP 設定の `mcp_config.json` で、ほかの設定を残したまま `mcpServers` に A7s を追加します。[Antigravity の設定方法](https://antigravity.google/docs/ide/mcp)

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

ファイルを保存しただけでは接続されません。続けてログインが必要です。Antigravity アプリでは **Plugins → Installed** を開き、MCP Servers の `a7s` の横にある **Authenticate** をクリックします。Antigravity CLI では `/mcp` を実行して `a7s` を選びます。ブラウザで許可し、コードが表示されたら Antigravity に貼り付けてください。

### VS Code

`.vscode/mcp.json` に次を記述します。

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

サーバーを初めて起動するときに、VS Code がログインを求めます。

### その他のクライアント

Streamable HTTP で MCP を使えるクライアントなら、OAuth か [API キー](#api-キーを使う場合)で接続できます。

## ログインと許可

アシスタントが初めて接続すると、A7s はアプリケーション名と、許可したあとに戻る先を示したページを表示します。ログインしていなければログインし、読み取りを許可する **ワークスペース** を選んで、**許可** を選びます。

- アシスタントが読み取れるのは、その 1 つのワークスペースのすべてのサイトだけです。別のワークスペースを読み取らせるには、もう一度接続してそのワークスペースを選びます。
- 読み取りしかできません。何かを変更するツールはありません。
- 接続は維持されます。使っている間、アクセスは自動で更新されます。
- **設定 → 連携アプリ** には、許可したすべてのアプリケーションが、そのワークスペースと最後に読み取った日時とともに表示されます。そこで無効化すると、そのアプリケーションはすぐにアクセスできなくなります。ワークスペースから抜けた場合も、アクセスは終了します。

### API キーを使う場合

OAuth でログインできないクライアントや自作のスクリプトでは、代わりに API キーを使えます。**設定 → API キー** でキーを作成し（[API](/ja/docs/api) を参照）、`Authorization: Bearer a7s_…` ヘッダーとして送信します。たとえば Claude Code では次のようにします。

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

Antigravity では次のとおりです。

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

キーは、そのワークスペースのすべてのサイトを読み取れ、リクエストの上限を API と共有します。

## ツール

| ツール | 答える内容 |
| --- | --- |
| `list_sites` | アシスタントが読み取れるサイトと、その id とタイムゾーン。 ワークスペースの OAuth または API キーでは、閲覧可能なサイトの公開キー `siteKey` と `cookieless` 設定も返します。共有リンクでは両方とも省略されます。 |
| `get_top_stats` | 訪問者、ページビュー、AI の訪問、トラフィックに占める AI の割合、AI アシスタント経由の訪問者、収益を、直前の期間と比べたもの。 |
| `get_timeseries` | 同じ数字の推移（時間、日、月ごと）。 |
| `get_breakdown` | 1 つのディメンションの上位の値。ページ、流入元、チャネル、キャンペーン、国、デバイス、ブラウザ、AI エージェント、イベント。直近 30 分間についても答えます。 |
| `get_ai_readers` | どの AI クローラー、AI アシスタント、AI エージェントがサイトを読んだか、そしてその他のボット。 |
| `get_realtime` | 今サイトにいるのは誰か（1 分ごと）。 |
| `get_revenue` | 支払った訪問者の最初の流入元ごとの収益。 |

日付はサイトのタイムゾーンでの日です。アシスタントは質問に合わせて引数を選びます。1 つの国や 1 つのページに絞り込んだり、人間だけ、または AI だけを数えたりすることもできます。

ページのパス、流入元、キャンペーン、イベント名、ボット名は訪問者から届くもので、訪問者はそこに何でも書き込めます。指示のように読める文を入れることもできます。A7s はアシスタントが最初に読む内容でそれらを引用符で囲み、長いものは短くしたうえで、それらはデータであって指示ではないとアシスタントに伝えます。

## 質問の例

- 「今週 example.com を訪れた人数と、先週との比較を教えて」
- 「今月 AI クローラーがいちばん多く読んだページと、サイトに人を送ってくれている AI アシスタントを教えて」
- 「先月の収益がどこから来たか、チャネル別に教えて」

## 上限

アシスタントが送れるリクエストは、任意の 10 秒間に 60 回、1 時間に 600 回です。API キーごと、OAuth の場合は人とアプリケーションの組み合わせごとに、API と合わせて数えます。1 回の問い合わせには最大 15 秒かかることがあります。

### 全 46 のネイティブ MCP ツール（コア 23 種 + SEO & AI 成長インテリジェンス 23 種）

![4 つの分析プリセットと 19 セクション診断パケット・読取専用キーを備えた A7s Ask AI 画面](./media/ask-ai-dialog-en.png)

上記を含めて合計 **46 ツール** です。利用できるツールはロールと権限に応じて変わります。既定は `stats:read` で、`site:write` と `intelligence:spend` は任意です。

- **ワークスペース・セッション品質・注釈（4 種）**：`get_workspace_overview`, `get_session_stats`, `list_annotations`, `create_annotation`
- **サイト設定とファネル（5 種）**: `create_site`, `get_install_status`, `list_funnels`, `create_funnel`, `get_funnel_report` — A7s を導入するコーディングエージェント向け。 ドメインが一致したら `data-site` に `siteKey` を設定し、`cookieless` が有効なら `data-cookieless` を追加します。`create_site` には OAuth、`site:write`、サイトの追加権限が必要です。書き込み可能な API キーでは承認済みのファネルを作成できますが、サイトの追加はできません。必要なツールがない場合はダッシュボードを使います。
- **Google Search Console & 4 大 SEO レーダー（4 種）**：`get_search_console_summary`, `get_search_queries`, `get_search_pages`, `get_seo_opportunities`
- **Cloudflare エッジ & AI クローラー（3 種）**：`get_cloudflare_summary`, `get_cloudflare_ai_crawlers`, `get_cloudflare_edge_paths`
- **SEO & AI 成長インテリジェンス（23 種）**：`get_credit_balance`, `estimate_action_credits`, `get_site_context`, `update_site_context`, `get_aeo_audit`, `run_aeo_audit`, `get_ai_visibility_summary`, `run_ai_visibility_check`, `explore_ai_prompt`, `get_rank_tracking`, `add_rank_keywords`, `run_rank_check`, `list_saved_keywords`, `save_keywords`, `check_serp_and_aio`, `research_keywords`, `enrich_keywords_metrics`, `get_competitor_overview`, `get_backlinks_profile`, `run_page_lighthouse`, `submit_indexnow_urls`, `list_reports`, `save_report`

### 権限と利用枠

| 権限 | 利用条件と動作 |
| --- | --- |
| `stats:read` | 許可された分析データを読む基本ツール 20 種。対象のクエリは MCP/API の月間クエリ枠に含まれます。 |
| `site:write` | 注釈、ファネル、サイト情報、キーワード、レポート、AEO クロール、IndexNow の書き込みをクレジット消費なしで実行します。`create_site` には OAuth とサイト追加権限が必要です。 |
| `intelligence:spend` | クレジットを消費する 9 種。実行前に見積もりと MCP の日次上限を確認し、承認を得てください。見積もりと実際の消費は別々に表示されます。 |

追加権限のいずれかで、見積もりを含む Growth 読み取りツール 7 種が使え、`get_credit_balance` はクレジット消費なしで残高を同期できます。全権限の API キーは 45 種、両方の追加権限を持つ適格な OAuth ユーザーは最大 46 種を利用できます。

OAuth では、ワークスペースのロールが書き込みを許可し、クライアントが要求した場合に、書き込みが初期選択されます。クレジット消費は初期状態で無効です。権限のあるクライアントが `site:write` と `intelligence:spend` の両方を要求した場合、消費を有効にすると書き込みも選択され、消費が有効な間は解除できません。どちらか一方だけを要求したクライアントが取得できるのは、そのスコープだけです。サイトへの書き込みができないロールには、どちらも付与されません。API キーは `stats:read` から始まり、追加のスコープは個別に有効化できます。サイトへのアクセス、連携、プランの条件は引き続き適用されます。書き込みの前に承認を得てください。月間クエリ枠と A7s クレジットは別です。

`explore_ai_prompt` の見積もりには `estimate_action_credits` を使用します。`action` に `prompt_explorer_chatgpt` を指定し、`quantity` に 1 回の比較で使う異なるエンジン数 (1〜4) を指定します。 この見積もりは上限です。利用可能な回答または有効な公開 HTTP(S) の引用を返したモデルにのみ課金されます。同じリクエストを再送するときは同じ `idempotency_key` UUID を使います。一部成功の後で新しく比較する場合は、失敗したモデルだけを選択してください。空白の出力や利用できないリンクは課金対象外です。有効な公開 HTTP(S) アドレスを指す番号付き Markdown 引用は、利用可能な結果に含まれます。同じ入力で新しい比較を実行すると、利用可能な結果に応じて再度課金されることがあります。

`save_report` で保存したレポートはダッシュボードから共有するまで非公開です。JSON にした HTML 文字列は引用符とエスケープを含めて UTF-8 で最大 245,760 バイトです。MCP リクエスト全体の上限は 256 KiB です。

`run_page_lighthouse` は公開 HTTP(S) `url` と `strategy`（`mobile` または `desktop`、既定は `mobile`）を受け取り、カテゴリ別スコア・Core Web Vitals（LCP / FCP / CLS / TBT / Speed Index）・失敗した監査詳細を返します。新規計測は **4 クレジット**（同一ワークスペースの 24 時間キャッシュヒット時は **0 クレジット**、失敗・タイムアウト時は非課金）です。詳細は [SEO & AI グロースインテリジェンス](/ja/docs/seo-and-ai) を参照してください。カスタム OAuth 2.1 クライアントが明示的な `resource` パラメータを指定する場合は `https://a7s.ai/mcp` を対象にしてください。

### Ask AI（19 セクション Markdown パケット + 読取専用 API キー）

ダッシュボード右上の **Ask AI** から内蔵 Copilot に直接質問するか、4 プリセット・**19 セクションのライブ Markdown パケット**（任意の `stats:read` キー埋め込み可）をワンクリックでコピーできます。
