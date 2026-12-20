---
title: SEO & AI グロースインテリジェンス
description: AI クローラー対応の監査、Core Web Vitals と Copy Fix Prompt を備えた非同期 Live Lighthouse 計測、およびログイン不要の読み取り専用デモを解説します。
---

**A7s Analytics** の各サイトでは、上部バーから 2 つのモードを切り替えられます。リアルタイムトラフィック・訪問者ジャーニー・ファネル・売上を見る **Analytics** と、技術的なクロール適性・検索順位・AI 可視性・ページ速度を扱う **SEO & AI** です。

サインイン前に全体像を試したい場合は、`demo.a7s.ai` 向けの読み取り専用 [SEO & AI デモ](/ja/share/demo/seo-ai) を開いてください。

## SEO & AI の 6 つのモジュール

サイト上部バーの **SEO & AI** に切り替えるか、横のドロップダウンから目的のモジュールへ直接移動できます。A7s はサイトごとに最後に開いた SEO & AI サブページを記憶します。

| モジュール | パス | 主な内容 |
| --- | --- | --- |
| **AI Visibility** | `.../ai-visibility` | ブランド言及率、引用シェア、主要 AI エンジンでの可視性トラッキング。 |
| **Keywords & SEO** | `.../seo` | キーワード調査、ライブ SERP チェック、競合スナップショット、被リンク分析。 |
| **Rank Tracking** | `.../rank-tracking` | Google 検索順位の定期・オンデマンド監視と AI Overview 追跡。 |
| **AEO & Speed** | `.../audit` | AI クローラー許可設定（`robots.txt`）、`/llms.txt`、JSON-LD、**Live Lighthouse** と Core Web Vitals、IndexNow。 |
| **Reports & Memory** | `.../reports` | 永続的なサイトコンテキスト記憶と共有可能な HTML レポート。 |
| **Copilot** | `.../chat` | アナリティクス、Search Console、Cloudflare、SEO ツールを横断して使える全画面 AI アシスタント。 |

## クイックナビゲーションとショートカット

**AEO & Speed** や **Live Lighthouse** へは複数の入口からすぐ移動できます。

- **上部モード切替とドロップダウン**：**SEO & AI** をクリックすると前回開いたサブページに戻り、メニューからは 6 モジュールと固定ショートカット **Live Lighthouse Audit**（`.../audit#lighthouse`）へ直接ジャンプできます。
- **コマンドパレット（`⌘K`）**：`lighthouse`、`speed`、`aeo`、`cwv`、`rank tracking` などで検索して即座に移動できます。
- **AEO & Speed のセクションアンカー**：`#ai-bots`（AI Crawlers）、`#lighthouse`（Live Lighthouse）、`#findings`（Findings）、`#indexnow`（IndexNow & GSC）へ直接移動可能です。
- **画面内リンク**：**Sites** 一覧、初回イベント待機画面、**AI Traffic** / **Cloudflare** パネル、および **Copilot** の Lighthouse 結果カードから直接開けます。

## 非同期 Live Lighthouse 監査

**AEO & Speed → Live Lighthouse**（`#lighthouse`）で、サイトの公開 URL を **Mobile** または **Desktop** 戦略で計測できます。

### バックグラウンド実行と結果の永続化

- **非同期ポーリング**：実行するとバックグラウンドジョブとして開始され、ブラウザが 2.5 秒ごとに進捗を確認します（クライアント待機は最大約 2.5 分、重いページ向けに上流タイムアウトは 130 秒）。タブを切り替えても計測は中断されません。
- **サイト単位で保存**：完了した結果はサイトごとに保存されるため、再読み込みや再訪問時に最新の Mobile / Desktop スコア、Core Web Vitals、問題一覧、計測時刻をそのまま確認できます。

### クレジット・24 時間キャッシュ・権限

- **無料の AEO チェック**：通常の AEO クロール（`robots.txt`、`/llms.txt`、構造化データ、技術チェック）および IndexNow 送信は **0 クレジット** です。
- **Live Lighthouse の消費**：新規の Live Lighthouse 計測は **4 クレジット** を消費します。
- **24 時間ウォームキャッシュ**：同一ワークスペース内で **24 時間以内** に同じ URL と戦略を再実行すると、キャッシュがヒットし **0 クレジット** で取得できます。
- **失敗・タイムアウト時は非課金**：対象ページのタイムアウト、自動テストのブロック、または上流サービスの一時的な混雑・障害が発生した場合、**クレジットは消費されません**。
- **読み取り専用メンバー**：Viewer 権限では保存済み結果の閲覧と Fix Prompt のコピーが可能ですが、クレジット消費チェックの実行や設定変更はできません。プラン別の月間クレジット上限は [プランと上限](/ja/docs/plans-and-limits) を参照してください。

## Core Web Vitals と対応優先度付き問題リスト

最新の Live Lighthouse 監査結果には以下が表示されます。

- **カテゴリ別スコア**：Performance、Accessibility、Best Practices、SEO（0–100）。
- **Core Web Vitals ストリップ**（**Good** / **Needs improvement** / **Poor** 評価付き）：
  - **LCP**：Good `<= 2.5s`、Needs improvement `<= 4.0s`
  - **FCP**：Good `<= 1.8s`、Needs improvement `<= 3.0s`
  - **CLS**：Good `<= 0.10`、Needs improvement `<= 0.25`
  - **TBT**：Good `<= 200 ms`、Needs improvement `<= 600 ms`
  - **Speed Index**：Good `<= 3.4s`、Needs improvement `<= 5.8s`
- **アクション可能な問題一覧**：重要度（**Critical** / **Warning**）ごとに失敗項目を整理し、推定短縮時間（ms/s）・削減サイズ（KB/MB）・該当リソースの根拠を表示します。

## Copy Fix Prompt ワークフロー

Lighthouse の検出項目をそのままコーディングエージェントの修正につなげられます。

1. **AEO & Speed** で **Live Lighthouse** を実行するか、保存済みの結果を開きます。
2. **Copy Fix Prompt** で全優先課題の構造化プロンプトをコピーするか、**Preview** で中身を確認、あるいは各行から単一課題の修正プロンプトをコピーします。
3. **Claude Code**、**Codex**、**Cursor** に貼り付けて原因箇所を特定し、最小限の修正を適用します。
4. デプロイ後、キャッシュ期限切れ後（または別ルート）に再計測して改善を確認します。

[MCP サーバー](/ja/docs/mcp) の `run_page_lighthouse` ツールを使ってエージェントから直接計測することも可能です（`intelligence:spend` 権限が必要、4 クレジット、24 時間キャッシュヒット時は 0 クレジット）。

## ログイン不要の公式読み取り専用デモ

公式公開デモ（`/ja/share/demo`）では、読み取り専用の **SEO & AI ショーケース** を [/ja/share/demo/seo-ai](/ja/share/demo/seo-ai) で公開しています。

- `?tab=ai-visibility`、`?tab=seo`、`?tab=rank-tracking`、`?tab=audit`、`?tab=reports`、`?tab=chat`（`audit` タブでは `#lighthouse` も有効）で全 6 モジュールを切り替えられます。
- `demo.a7s.ai` のサンプルデータ閲覧、タブ切替、Lighthouse Fix Prompt のコピーはサインイン不要で自由に試せます。ライブ計測や保存・Copilot 送信などの実行操作ではサインイン案内が表示されます。
- このショーケースは公式 `/share/demo` 限定です。顧客の公開ダッシュボードや共有リンクには SEO & AI は表示されず、`/share/demo/seo-ai` での `?embed=true` 埋め込みは無効です。

## 関連ドキュメント

- [連携](/ja/docs/integrations)：Google Search Console や Cloudflare を連携し、自然検索クリックやエッジクローラー情報を SEO & AI に取り込みます。
- [MCP サーバーと Ask AI](/ja/docs/mcp)：`get_aeo_audit`、`run_aeo_audit`、`run_page_lighthouse` を含む全 46 種のネイティブツールをエージェントから利用できます。
- [プランと上限](/ja/docs/plans-and-limits)：プランごとの月間 SEO & AI クレジット上限を確認できます。
