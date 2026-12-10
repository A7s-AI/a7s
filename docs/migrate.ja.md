---
title: 他のツールからの移行
description: サイト、カスタムイベント、過去データを A7s へ移行し、API や MCP で並行検証できる、人と AI エージェント向けの実践ガイド。
---

A7s への移行は、人間にもコーディングエージェント（Claude Code、Cursor、Codex）にも扱いやすいように設計されています。以下の各ガイドには、機能対応表とそのまま貼り付けて使えるプロンプトが含まれており、**安全な 2 段階**でサイトを移行できます。

1. **並行運用（デュアルトラッキング）。** エージェントが現在のアクセス解析ツールの隣に A7s を追加し、インタラクティブなイベントを両方にミラーリングします。この段階では何も削除しません。
2. **検証と切り替え。** 過去データをインポートし、数日間かけて数値を比較（手動、または A7s MCP / API 経由で自動比較）したうえで、エージェントに古いツールの削除を依頼します。

## AI エージェント向け

A7s のすべてのドキュメントページは、末尾に `.md` を付けると生 Markdown として取得できます（例：`https://a7s.ai/docs/migrate/plausible.md`）。機械可読な全体インデックスは `https://a7s.ai/llms.txt` にあります。

エージェントは、読み取り専用の分析アクセスを使って移行結果を自動検証することもできます。

- **MCP サーバー（`https://a7s.ai/mcp`）**：Claude Code、Cursor、VS Code、ChatGPT を OAuth で接続し、**設定 → 連携済みアプリ**（`/settings/connected-apps`）で認可済みクライアントを管理できます。[MCP サーバー](/ja/docs/mcp)を参照してください。
- **API キー（`a7s_k_…`）**：スクリプト、CI での数値整合チェック、OAuth 非対応の MCP クライアント向けに、**設定 → API キー**（`/settings/apikeys`）でワークスペースの API キーを作成・確認・失効できます。[API](/ja/docs/api)を参照してください。

## 現在お使いのツールを選ぶ

- [Plausible](/ja/docs/migrate/plausible) *（ワンクリック `.zip` / CSV 過去データインポート対応）*
- [Google Analytics 4](/ja/docs/migrate/google-analytics)
- [Umami](/ja/docs/migrate/umami)
- [DataFast](/ja/docs/migrate/datafast)
- [Vercel Web Analytics](/ja/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/ja/docs/migrate/cloudflare-web-analytics)
- [PostHog](/ja/docs/migrate/posthog)
- [Matomo](/ja/docs/migrate/matomo)
- [Fathom Analytics](/ja/docs/migrate/fathom)
- [Simple Analytics](/ja/docs/migrate/simple-analytics)
- [Microsoft Clarity](/ja/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/ja/docs/migrate/baidu-tongji)

## 始める前に

A7s にサイトを追加し、公開サイトキー（`s_` で始まります）をコピーしてください。各プロンプトは `My A7s site key is SITE_KEY.` で始まるため、エージェントへ貼り付ける前に `SITE_KEY` を置き換えてください。AI クローラーや検証済み売上 Webhook 向けに[サーバーサイド計測](/ja/docs/server-side)も有効にする場合は、シークレットキー（`a7s_sk_…`）をご自身でサーバー環境変数に設定し、プロンプトへの貼り付けや git へのコミットは絶対に行わないでください。

## 過去データのインポート

A7s はすべてのプランで日次集計データを無期限に保持しており、**サイト設定 → 履歴のインポート（Plausible ZIP / CSV）**から過去データを直接取り込めます。

- **Plausible から**：Plausible でサイトの `.zip` アーカイブをエクスポートし、その `.zip` をそのまま A7s にドロップしてください。8 つの主要テーブル（`visitors`、`pages`、`sources`、`locations`、`devices`、`browsers`、`operating_systems`、`custom_events`）がワンクリックで展開・インポートされます。
- **GA4、Umami、Fathom、Matomo、その他のツールから**：`date`（`YYYY-MM-DD`）列と `visitors` / `pageviews` 列（さらに任意のディメンション列として `page`、`source`、`country`、`device`、`browser`、`operating_system`、または `name` + `events`）を含む日次サマリー CSV をエクスポートし、同じ画面からアップロードしてください。
- **並行運用中の二重計上を防ぐ**：任意の **指定日以降をスキップ** に、A7s がライブトラフィックの収集を開始した最初の日付を設定してください。まったく同じファイルを再アップロードしても、ClickHouse によって自動的に重複排除されます。

## 並行運用中のわずかな差異について

2 つのアクセス解析ツールの数値が訪問者 1 人単位で一致することはめったにありません。

- **人間と AI の分離**：A7s は人間の訪問者と、AI クローラー・フェッチャー・エージェント・ボットを分けて集計します。ほかのツールは AI トラフィックを完全に除外するか、ヘッドレスブラウザを人間の数値に混ぜて集計します。
- **7〜30 日間のユニーク訪問者数**：Cookie を使わないツール（Plausible など）は毎日午前 0 時に訪問者ハッシュをリセットします。A7s は既定でファーストパーティのランダム ID を使用するため、複数日にまたがる再訪者が重複排除されます（当日の数値は近く、30 日間のユニーク訪問者数は[Cookie 不使用モード](/ja/docs/privacy-options)を有効にしない限り A7s の方がやや少なくなるのが一般的です）。
- **直帰率の一致**：以前のツールがスキップしていた受動的なビューポート表示・インプレッション系イベントを A7s にミラーリングしないでください。インタラクティブなカスタムイベントは、Plausible と A7s の両方でエンゲージメントとして扱われます。
