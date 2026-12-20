---
title: フィードバックとサポート
description: バグ報告、機能リクエスト、ドキュメントの改善方法、およびメールでの問い合わせ窓口。
---

A7s の公式ドキュメント（全 8 言語）と公開 Issue トラッカーは、GitHub の公開リポジトリ [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s) で管理しています。

製品の不具合報告、機能のご要望、ドキュメントの修正については GitHub が最も迅速です。既存の議論を検索したり、進捗を追いかけたりすることもできます。アカウント・請求・セキュリティに関する個別のご相談はメールでお問い合わせください。

| ご用件 | 窓口 |
| --- | --- |
| ダッシュボード、スクリプト、API、MCP の不具合報告 | [バグ報告を作成](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| 新機能、外部連携、MCP ツールの提案 | [機能リクエストを作成](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| 誤字修正、スクリーンショット／動画追加、翻訳改善 | [ドキュメント Issue を作成](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) または Pull Request |
| アカウント、請求・返金、プライバシー、セキュリティ | [support@a7s.ai](mailto:support@a7s.ai) へメール |

## GitHub でバグ報告や機能提案を送る

[Issue テンプレート選択ページ](https://github.com/A7s-AI/a7s/issues/new/choose)から作成するか、まず[既存の Issue](https://github.com/A7s-AI/a7s/issues)を検索してください。**英語**または**中国語**で投稿できます。

- **バグ報告**：`a7s.ai` の各ページから **バグを報告** を開くと、現在稼働中のリリースバージョンが自動入力されます。GitHub から直接作成してバージョン欄を空欄にした場合も、[`https://a7s.ai/api/version`](https://a7s.ai/api/version) から自動で補完されます。再現手順、該当エリア、利用中のブラウザや AI エージェントを添えていただくと修正が早まります。
- **機能リクエスト**：計測・自動化したいユースケース（新しい決済連携、移行ガイド、レポート軸、MCP ツールなど）をぜひお聞かせください。

## GitHub でドキュメントを改善する

`a7s.ai/ja/docs` の全ページ（AI エージェント向けの `.md` エンドポイント、画像、解説動画を含む）は、`A7s-AI/a7s` リポジトリの [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) ディレクトリから直接同期されています。

- 各ページ上部・下部の **GitHub で編集** をクリックすると、閲覧中の言語ファイル（英語は `docs/<slug>.md`、日本語は `docs/<slug>.ja.md`）を直接開けます。
- 画像（`.png` / `.jpg` / `.webp` / `.gif` / `.svg` / `.avif`）や短い動画（`.mp4` / `.webm`、50 MB 以下）は `docs/media/` に配置し、相対パスで参照します。
- Pull Request を送る前に `node scripts/validate-docs.mjs` でローカル検証が可能です。詳しいルールは [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md) をご覧ください。

## 更新履歴と稼働バージョン

- **更新履歴**：[CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) に各公開リリースの変更内容をまとめています。
- **バージョン確認エンドポイント**：[`https://a7s.ai/api/version`](https://a7s.ai/api/version) で認証不要のまま現在の本番バージョンを確認できます。

## メールサポートとセキュリティ上の注意

非公開のやり取りが必要な場合は [support@a7s.ai](mailto:support@a7s.ai) までご連絡ください。

- 請求、領収書、初回決済から 14 日以内の全額返金（詳細は[プランと上限](/ja/docs/plans-and-limits)を参照）
- ワークスペース所有権の移管、アカウント復旧、データ削除のご依頼
- セキュリティ上の脆弱性や機密情報を含む報告

> **セキュリティのお願い：** 公開の GitHub Issue や Pull Request には、サーバーシークレットキー（`a7s_sk_...`）、ワークスペース API キー（`a7s_...`）、OAuth トークン、Webhook 署名シークレット、非公開共有トークン（`#auth=a7s_share_...`）を絶対に貼り付けないでください。
