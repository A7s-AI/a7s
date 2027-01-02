---
title: Claude Code・Codex・Cursor 対応のアクセス解析 MCP サーバー
navTitle: MCP サーバー
description: A7s 公式のリモートアクセス解析 MCP サーバー。Claude Code、Codex、Cursor、ChatGPT からトラフィック、AI クローラー、収益、ファネル、Google Search Console のデータを直接参照できます。
---

A7s 公式のリモート MCP サーバーは、Claude Code、Codex、Grok Build（旧 Cursor）、ChatGPT などの AI ツールから、人間と AI クローラーのトラフィック、流入元別の収益、ファネル、Google Search Console のデータを直接照会するためのサーバーです。OAuth または API キーを使って `https://a7s.ai/mcp` に接続するだけで利用でき、ローカルサーバーを起動する必要はありません。

MCP サーバーのアドレスは次のとおりです。

```text
https://a7s.ai/mcp
```

<div id="接続する"></div>

## MCP に接続する

ほとんどのアシスタントはこのアドレスだけで接続できます。追加すると A7s の同意画面が開くので、ログインしてアクセスを許可するワークスペースを選び、**許可（Allow）** をクリックしてください（[ログインと権限スコープ](#ログインと許可)を参照）。

### まだ A7s のアカウントやサイトをお持ちでない場合

- **ログイン時に無料でアカウント作成**：初めて接続すると A7s のログインページ（`/auth/login`）へ移動します。Google またはメール認証コードでログインするだけで無料アカウントが自動作成され、そのまま OAuth 同意画面に戻ってワークスペースを選び、**許可（Allow）** をクリックできます。
- **チャットからサイトを追加して導入**：接続後、AI に「自分のサイトを A7s に追加して導入して」と伝えてください。OAuth で `site:write` が許可され、サイト追加権限を持つロールであれば、AI が `create_site` でサイトを作成し、`https://a7s.ai/agent.md` に従ってタグを導入し、デプロイ後に `get_install_status` でデータ到達を確認します。

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

続けて Claude Code で `/mcp` を実行し、`a7s` を選んでログインします。

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex がブラウザでログインページを開きます。開かない場合は `codex mcp login a7s` を実行してください。

### Orca

Orca で一度 A7s を追加してログインすれば、そのマシンまたはリモート Orca サーバー上の全エージェントが同じ接続を共有できます（[Orca MCP ドキュメント](https://www.orca.dev/docs/agents/mcp-servers)）。

1. **Settings → MCP servers** を開き、**Add a server** → **Custom server** を選びます。
2. `https://a7s.ai/mcp` を貼り付けて **Add** をクリックします。
3. Orca 上で **Sign in** を一度クリックして OAuth ログインを完了します。

ホスト上の設定は `orca mcp list --json` で確認できます。Orca Bot から利用する場合は、Bot の **Tools** 設定で **Your MCP servers** を有効にしてください。

[Orca で A7s 成長アシスタント（中国語版）を開く](https://share.orca.dev/bots/share/4bb81783633a41858c4f40d10f5092cb)こともできます。インポート時に `a7s` ツールの使用を許可し、アシスタントのツール設定からご自身の A7s アカウントにログインします。次に `帮我看看网站`（サイトを見てください）と送信します。データが十分にあれば、アシスタントが改善策を 1 つ提案します。実行するかはご自身で決められます。週次レポートと毎日のチェックは個別に有効にできます。

### Grok Build（旧 Cursor）

Cursor は 2026 年 11 月 30 日に **Grok Build** へ名称変更されました（[公式発表](https://grok.com/news/cursor-is-now-grok-build)、[Grok Build MCP ドキュメント](https://docs.grok.com/build/agents-window/mcp)）。Agents Window はプロジェクトの `.cursor/mcp.json` またはグローバルの `~/.cursor/mcp.json` を読み込み、Grok Build TUI も互換性のため `.cursor/mcp.json` を読み込みます（`grok mcp add` も利用可能です）。

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp"
    }
  }
}
```

接続時に Grok Build が OAuth でログインを案内します。

<div id="claudeai-と-claude-desktop"></div>

### Claude（claude.ai と Claude Desktop）

claude.ai または Claude Desktop で **設定 → コネクタ**（Settings → Connectors）を開き、**カスタムコネクタを追加**（Add custom connector）を選びます。名前を **A7s** とし、`https://a7s.ai/mcp` を入力します。Claude がログインページを開き、許可するとチャットでツールを使えるようになります。

### ChatGPT

Web 版の ChatGPT で [Plugins](https://chatgpt.com/plugins) を開き、プラスボタンから **Add custom MCP server** を選びます。名前を **A7s** とし、**Server URL** に `https://a7s.ai/mcp` を入力し、**OAuth** を選択してください。リスクに関する注意を確認して **Create as a plugin** を選び、インストールします。チャットで `@` と入力すると A7s を選択できます。詳しくは [OpenAI カスタム MCP サーバーガイド](https://developers.openai.com/api/docs/guides/custom-mcp-server) を参照してください。

### Antigravity

MCP 設定の `mcp_config.json` で、ほかの設定を残したまま `mcpServers` に A7s を追加します（[Antigravity の設定方法](https://antigravity.google/docs/ide/mcp)）。

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

ファイルを保存しただけでは接続されません。Antigravity アプリでは **Plugins → Installed** を開き、MCP Servers の `a7s` の横にある **Authenticate** をクリックしてください。Antigravity CLI では `/mcp` を実行して `a7s` を選びます。ブラウザで許可し、コードが表示されたら Antigravity に貼り付けてください。

### VS Code

ワークスペース直下の `.mcp.json`（すべてのワークスペースで共有する場合は `~/.copilot/mcp-config.json`）に次を記述します。

```json
{
  "mcpServers": {
    "a7s": {
      "type": "http",
      "url": "https://a7s.ai/mcp",
      "tools": ["*"]
    }
  }
}
```

サーバーを初めて起動するときに、VS Code がログインを求めます。従来の `.vscode/mcp.json` 形式は非推奨となっており、2027 年 2 月に削除予定です。詳しくは [VS Code MCP 設定リファレンス](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) を参照してください。

<div id="その他のクライアント"></div>

### その他のクライアント（OpenClaw、カスタムエージェント）

Streamable HTTP 経由の MCP に対応したクライアントなら、OAuth 2.1 または [API キー](#api-キーを使う場合) で接続できます。

[Glama MCP Connectors ディレクトリ](https://glama.ai/mcp/connectors/ai.a7s/a7s) に掲載され、A7s 公式が管理しています。

[![A7s.ai（A7s Analytics）MCP コネクタ](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

<div id="ログインと許可"></div>
<div id="権限と利用枠"></div>

## ログインと権限スコープ

MCP と [HTTP API](/ja/docs/api) はどちらもダッシュボードとまったく同じ数値を返します。API キーは初期状態で `stats:read` のみ有効で、OAuth の同意画面では書き込み権限とクレジット消費権限が個別に表示されます。

| 権限 | 利用条件と動作 |
| --- | --- |
| `stats:read` | 基本権限：許可されたトラフィック、セッション、ファネル、導入状況、収益、GSC、Cloudflare、注釈を読む 20 のコアツールを利用できます。対象クエリは月間 MCP/API クエリ枠に計上されます。 |
| `site:write` | クレジット消費なしの書き込み：注釈、ファネル、サイトコンテキスト、キーワード、レポート、AEO クロール、IndexNow を実行できます（`create_annotation` は月間クエリ枠に計上されます）。OAuth でサイト追加権限のあるロールは `create_site` も利用できます。 |
| `intelligence:spend` | クレジットを消費する 9 ツールを追加します。実行前に見積もりと MCP の日次上限を確認し、承認を得てください。見積もりと実際の消費は別々に表示されます。 |

追加権限のいずれかがあると、見積もりを含むグロースインテリジェンス読み取りツール 7 種と、0 クレジットで残高を同期できる `get_credit_balance` が開放されます。全権限の API キーは 45 ツール、両方の追加権限とサイト追加権限を持つ OAuth ユーザーは最大 46 ツールを利用できます。

OAuth では、ワークスペースのロールが書き込みを許可しクライアントが要求した場合に書き込みが初期選択され、クレジット消費は初期状態で無効です。適格なクライアントが `site:write` と `intelligence:spend` の両方を要求した場合、消費を有効にすると書き込みも同時に選択され、消費が有効な間は解除できません。一方だけを要求した場合はそのスコープのみ付与されます。サイトへの書き込み権限がないロールにはどちらも付与されません。API キーは初期状態で `stats:read` のみ有効で、2 つの追加スコープは個別に有効化できます。サイトアクセス、連携状況、プラン条件は引き続き適用されます。書き込みの前には必ずエージェントから確認を求めるようにしてください。月間クエリ枠と A7s クレジットは別枠です。

`explore_ai_prompt` の見積もりには `estimate_action_credits` を `action: "prompt_explorer_chatgpt"`、比較する異なるエンジン数（1〜4）を `quantity` として呼び出します。この見積もりは上限です。利用可能な回答または有効な公開 HTTP(S) 引用を返したモデルのみ課金されます。同じリクエストを再送するときは同じ `idempotency_key` UUID を再利用してください。一部成功のあと再実行する場合は失敗したモデルだけを選択します。空出力や無効リンクは課金対象外です。有効な公開 HTTP(S) アドレスへの番号付き Markdown 引用は有効な結果として計上されます。同じ入力で新たに比較を実行すると、有効な結果に対して再度課金されることがあります。

`save_report` で保存したレポートはダッシュボードから共有するまで非公開です。JSON エンコード後の HTML 文字列（引用符とエスケープ含む）は UTF-8 で最大 245,760 バイト、MCP リクエスト全体の上限は 256 KiB です。

`run_page_lighthouse` は公開 HTTP(S) の `url` と `strategy`（`mobile` または `desktop`、既定 `mobile`）を受け取り、4 つのカテゴリ別スコア、5 つのラボ指標（LCP、FCP、CLS、TBT、Speed Index）、最大 15 件の失敗した監査の詳細を返します。費用は **4 クレジット**です（失敗や 90 秒タイムアウト時は無料、24 時間以内の同一 URL・`strategy` の再実行はキャッシュにより無料になる場合がありますが、前提にはしないでください）。詳細は [SEO & AI グロースインテリジェンス](/ja/docs/seo-and-ai) をご覧ください。

カスタム OAuth 2.1 クライアントで明示的な `resource` パラメータを指定する場合は `https://a7s.ai/mcp` を対象にしてください。

OAuth 連携は **設定 → 連携アプリ**、API キーの権限と日次クレジット上限は **設定 → API キー** でいつでも管理できます。

### API キーを使う場合

OAuth に対応していないクライアントや独自スクリプトでは、**設定 → API キー** で作成したキーを `Authorization: Bearer a7s_…` ヘッダーで送信できます。

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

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

Antigravity の `mcp_config.json` では `"url"` ではなく `"serverUrl"` を使用してください。

```json
{
  "mcpServers": {
    "a7s": {
      "serverUrl": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

<div id="ツール"></div>
<div id="全-46-のネイティブ-mcp-ツールコア-23-種--seo--ai-成長インテリジェンス-23-種"></div>

## 全 46 種のネイティブ MCP ツール

### トラフィック・ワークスペース・AI リーダー・収益（9 ツール）

| ツール | 返す内容 |
| --- | --- |
| `list_sites` | 読み取り可能なサイト一覧（ID、ドメイン、タイムゾーン）を返します（月間クエリ枠を消費しません）。ワークスペースの OAuth または API キーでは公開 `siteKey` と `cookieless` も返します。共有リンクでは省略されます。 |
| `get_workspace_overview` | 権限のある全サイトの訪問者、PV、AI 訪問、AI 経由の人間訪問者、収益を 1 回の呼び出しで比較します。 |
| `get_top_stats` | 訪問者、PV、AI 訪問、AI 比率、AI 経由の訪問者、収益を `previous`、`dow`（同曜日）、`yoy` と比較して返します。 |
| `get_session_stats` | セッション数、1 セッションあたりの閲覧ページ数、直帰率、平均滞在時間、カスタムイベント、スクロール深度、アクティブ滞在時間を返します。 |
| `get_timeseries` | `hour` / `day` / `week` / `month` 単位で人間と AI のトラフィックを並列の時系列で返します。 |
| `get_breakdown` | 流入元、チャネル、UTM、ページ、入口/出口ページ、地域、デバイス/ブラウザ/OS、トラフィックの質、AI エージェント、イベント、カスタムプロパティ別の上位値と直近 30 分のリアルタイム内訳を返します。 |
| `get_ai_readers` | AI クローラー（`ai_crawler`）、ライブフェッチャー（`ai_fetch`）、ブラウザエージェント（`ai_agent`）、その他ボットの重複排除ページ数と最終閲覧時刻を返します。 |
| `get_realtime` | 直近 5 分間のアクティブな人間と AI クライアント、および直近 30 分間の 1 分ごとの推移を返します。 |
| `get_revenue` | 初回流入元、チャネル、ランディングページ、国別の検証済み純収益、注文数、更新、返金を返します。 |

人間のセッションを品質別に絞り込む場合は [トラフィックの質](/ja/docs/traffic-quality) を参照してください。`get_breakdown`（`dimension: "quality"`）や `get_top_stats`（`filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`）を利用できます。

### Google Search Console と 4 大 SEO レーダー（4 ツール）

| ツール | 返す内容 |
| --- | --- |
| `get_search_console_summary` | 自然検索クリック数、表示回数、CTR、平均掲載順位、匿名化クエリ比率、前期比較を返します。 |
| `get_search_queries` | ページや部分一致で絞り込め、クリック・表示・CTR・順位で並べ替え可能な Google 検索クエリ一覧を返します。 |
| `get_search_pages` | 自然検索ランディングページに A7s の訪問者、PV、AI クローラー閲覧、収益を直接結合したレポートを返します。 |
| `get_seo_opportunities` | 4 つの自動 SEO レーダー（**あと一歩で上位（4〜20 位、Striking Distance）**、**AI Overview 影響疑い（AI Overview Risk）**、**コンテンツ劣化（Content Decay）**、**カニバリゼーション（Cannibalization）**）を返します。 |

### Cloudflare エッジと AI クロール制御（3 ツール）

| ツール | 返す内容 |
| --- | --- |
| `get_cloudflare_summary` | 永久アーカイブされたエッジリクエスト数、キャッシュヒット率、帯域幅、脅威、2xx/3xx/4xx/5xx 内訳、AI クローラー合計を返します。 |
| `get_cloudflare_ai_crawlers` | JS を実行しないエッジ AI クローラー＆ボット（GPTBot、ClaudeBot、PerplexityBot、OAI-SearchBot、Bytespider など）の 2xx/3xx 対 4xx/5xx 件数と帯域幅を返します。 |
| `get_cloudflare_edge_paths` | AI によくクロールされるパスと `4xx`/`5xx` エラーパスを GSC クリック数と照合し、SEO 機会損失のある壊れた URL を特定します。 |

### 注釈（2 ツール）

| ツール | 役割 |
| --- | --- |
| `list_annotations` | 指定期間のリリース・移行・障害などのタイムライン注釈一覧を返します。 |
| `create_annotation` | サイトのタイムラインにリリース・キャンペーン・障害マーカーを記録します（`site:write`、月間クエリ枠に計上されます）。 |

### サイト導入とファネル（5 ツール）

A7s を導入するコーディングエージェント向けです（[エージェント導入ガイド](/ja/docs/install-with-an-agent)を参照）。`get_funnel_report` 以外は月間クエリ枠を消費しません。

| ツール | 役割 |
| --- | --- |
| `create_site` | ワークスペースにサイトを追加し、公開サイトキーとスクリプトタグを返します（既存ドメインは既存サイトを返します）。このタグに `integrity` 属性を付けないでください。スクリプトは更新されるため、付けるとブラウザが読み込みを拒否します。OAuth・`site:write`・サイト追加権限が必要です。ドメインポリシーは公開 DNS を参照する場合があり、所有権の確認は行いません。自分が管理するドメインのみ追加してください。サーバーキーは返されません。 |
| `get_install_status` | イベント到達状況（初回・最終イベント時刻、直近 24 時間の件数）を確認します。 |
| `list_funnels` | サイトに保存されたファネル一覧（ステップと時間窓）を返します。 |
| `create_funnel` | 2〜8 ステップのページ／イベントファネルを保存します（`site:write`）。同名ファネルは重複作成せず既存のものを返します。 |
| `get_funnel_report` | 期間内に各ステップへ到達した訪問者数と離脱箇所を返します。 |

### SEO & AI グロースインテリジェンス（23 ツール）

AEO クロールと IndexNow は 0 クレジット書き込みです。ライブ SEO 調査、AI 可視性、Lighthouse、順位チェックには課金スコープが必要です。

| ツール | 役割 |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | ワークスペース残高を取得・同期し、課金ツール実行前のコストを見積もります。 |
| `get_site_context` / `update_site_context` | サイトコンテキストメモリ（事業概要、対象顧客、目標、トーン）を参照・更新します。 |
| `get_aeo_audit` / `run_aeo_audit` | 保存済みまたは新規の AEO / GEO 監査（`robots.txt`、`llms.txt`、構造化データ、クロール性）を取得・実行します。 |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | ChatGPT、Perplexity、Gemini、Google AI Overviews でのブランド言及率・引用率を計測・比較します。 |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | ターゲットキーワードの Google 順位を追跡し、推移をモニタリングします。 |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | 保存キーワードを管理し、ライブ Google SERP 順位と AI Overview 引用をチェックします。 |
| `research_keywords` / `enrich_keywords_metrics` | キーワード候補を発掘し、検索ボリューム・CPC・キーワード難易度（KD）を補完します。 |
| `get_competitor_overview` | 競合ドメインの推定自然トラフィック（ETV）、上位最大 50 件のランクインキーワード、最大 15 件の主要ページを調査します（**18 クレジット**、失敗時は無料、24 時間以内の再実行はキャッシュにより無料になる場合がありますが、前提にはしないでください）。 |
| `get_backlinks_profile` | ドメインの被リンク要約と上位最大 25 件の参照元ドメインを調査します（**15 クレジット**、失敗時は無料、24 時間以内の再実行はキャッシュにより無料になる場合がありますが、前提にはしないでください）。 |
| `run_page_lighthouse` | ライブ Lighthouse 監査を実行し、4 つのカテゴリ別スコア、5 つのラボ指標（LCP、FCP、CLS、TBT、Speed Index）、最大 15 件の失敗した監査の詳細を返します（**4 クレジット**、失敗または 90 秒タイムアウト時は無料、24 時間以内の同一 URL・`strategy` の再実行はキャッシュにより無料になる場合がありますが、前提にはしないでください）。 |
| `submit_indexnow_urls` | 参加検索エンジンへ完全な URL とキー情報を送信します。A7s が IndexNow キーを作成する場合があり、HTTP 202 はキー検証待ちを示します。 |
| `list_reports` / `save_report` | サンドボックス化された HTML レポートを一覧取得・保存します。共有はダッシュボードから別途行います。 |

日付はサイトのタイムゾーンにおけるローカル日です。訪問者由来のパス、流入元、クエリ、ボット名は信頼できないデータとして扱い、テキスト要約では引用符で囲み長い値を短縮します（構造化データには全文が含まれる場合があります）。

## エージェント向けクイックチェックリスト

最初に `list_sites` を呼び出します。ドメインが一致すれば `data-site` に `siteKey` を使い、`cookieless` が `true` の場合は `data-cookieless` を付与します。新規サイトを追加する場合のみ、OAuth・`site:write`・サイト追加権限がある状態で `create_site` を使用してください。書き込み可能な API キーではファネルを作成できますが、サイト追加はできません。必要なツールが利用できない場合はダッシュボードを使用します。デプロイ後は `get_install_status` で確認し、承認されたファネルのみ作成します。

1. `list_sites`（無料、枠消費なし）で `siteId`・ドメイン・タイムゾーンを取得します。
2. `get_top_stats` と `compare: "dow"` の `get_session_stats` で全体像を見てから、`get_breakdown` や `get_revenue` へ深掘りします。
3. SEO / GEO 診断には `get_seo_opportunities`、`get_cloudflare_edge_paths`（`error_4xx`）、`get_ai_readers` を併用します。
4. 書き込み前は必ず確認し、課金ツール実行前は見積もりと残高を確認して承認を得ます。

## 質問の例

- 「今週のトラフィックと収益を先週の同じ曜日（`dow`）と比べて、ChatGPT と Google のどちらがより高いコンバージョン率か教えて。」
- 「自分のサイトで `get_seo_opportunities` と `get_cloudflare_edge_paths`（`error_4xx`）を実行して、Google クリックを失っている壊れた URL や AI Overview で CTR が落ちたページを一覧化し、修正案を出して。」
- 「高収益のランディングページのうち、GPTBot と ClaudeBot がほとんど読んでいないページはどれ？」

## 上限

- **バースト / 時間あたりの保護上限**：API キーまたは OAuth 認可ごとに 10 秒間 60 リクエスト、1 時間 600 リクエスト（分析クエリタイムアウト 15 秒、リクエスト最大 256 KiB）。
- **ワークスペース月間クエリ枠**：MCP 呼び出し（`list_sites`、`list_annotations`、`get_install_status`、`list_funnels`、`create_funnel`、`create_site`、および全 23 種のグロースインテリジェンスツールを除く）と HTTP Stats API で共有 — **Free 100 回/月**、**Indie 1,000 回/月**、**Pro 10,000〜500,000 回/月**（詳細は [プランと上限](/ja/docs/plans-and-limits)）。

<div id="ask-ai19-セクション-markdown-パケット--読取専用-api-キー"></div>

## Ask AI（設定不要パケット + 読み取り専用 API キー）

MCP を設定せずに Web チャット（Claude、ChatGPT、Gemini）やコーディングエージェントへダッシュボードの全コンテキストを渡したい場合は、次の手順で出力できます。

![4 つの分析プリセットと 19 セクション診断パケット・読み取り専用キーを備えた A7s Ask AI 画面](./media/ask-ai-dialog-en.png)

1. 任意のサイトダッシュボードで **AI に聞く**（*Ask AI*）をクリックします（または `⌘K` → *Ask AI・エージェントデータを開く*）。
2. A7s 内で **A7s Copilot** と対話するか、**Agent パケット＆MCP ガイドを出力**（*Export Agent Packet & MCP Playbook*）に切り替えて 4 つの分析プリセット（**異常値・成長分析**（*Anomaly & Growth Audit*）、**GEO・AI可視性**（*GEO & AI Visibility*）、**コンバージョン・目標**（*Conversion & Goals*）、**エグゼクティブ要約**（*Executive Brief*））から選択します。
3. *（メンバーのみ）* API キーを作成する権限を持つロールの場合、A7s はワークスペースのデフォルトの読み取り専用キー（`stats:read`）を自動的に添付し、エクスポートされるパケットに平文で書き込むため、AI が自律的に追加クエリを実行できます。このパケットを受け取った人は誰でも、そのワークスペース内の全サイトの統計を閲覧できます。ほかの人と共有するためにパケットをコピーまたはダウンロードする前に **エクスポートするMarkdownに平文キーを埋め込む** のチェックを外してください。独自のキーを貼り付ける場合も、`stats:read` のみのキーを使用してください。キーは **設定 → API キー** からいつでも無効化できます。
4. **完全AIパケットをコピー**（*Copy Full AI Packet*、最大 **19 の Markdown セクション**：タスク指示、サイトコンテキスト、KPI＋前期比＆セッション品質、時系列＋ピーク／ボトム、チャネル／流入元／UTM／ページ／入口／出口／国／デバイス／ブラウザ／OS の 10 種内訳、CVR 付き目標、AI クローラー、GSC、Cloudflare、ライブ API/MCP ガイド）または **.md をダウンロード**（*Download `.md`*）をクリックします。

静的な Ask AI パケットのコピーは月間 MCP/API クエリ枠を**消費しません**。

## プロダクト変更の効果を検証する

1. [公開デモ](/ja/share/demo)を開き、直近 7 日間を選んで流入元で ChatGPT を選択します。
2. **AI に聞く**（*Ask AI*）を開き、コンバージョンプリセットを選んでエージェント用の例をコピーします（シミュレーションデータのためキー不要）。
3. 自社サイトでサインアップを計測し、入口ページを決めてエージェントに変更案と成功指標を提案させます。公開前に内容をレビューしてください。
4. リリース日を記録し、同じ流入元・ページ・目標でコンバージョン率とサンプルサイズを比較します。前後比較で分かるのは変化の有無であり、因果関係を立証するにはランダム化テストを行ってください。
