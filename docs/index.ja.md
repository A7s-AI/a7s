---
title: クイックスタート
description: 数分で A7s をサイトに導入し、人間と AI を分けて計測します。
---

A7s は、サイトの訪問者を 2 つのグループに分けて数えます。ブラウザで閲覧する人間と、ページを読む AI です。どの AI アシスタントから人が来ているかもわかり、支払いを送信すれば、流入元ごとの収益も確認できます。

[信頼できる操作があった訪問を見る →](/ja/docs/traffic-quality)

## 1. アカウントを作成する

Google アカウントか、メールで届くコードを使って[新規登録](/ja/auth/register)します。無料プランならカードは不要です。アカウントを作るとワークスペースが 1 つ用意され、サイトはそこで管理します。

## 2. サイトを追加する

ダッシュボードで、ドメイン（例：`example.com`）を指定してサイトを追加します。サブドメインへの訪問も同じサイトとしてカウントされます。レポートで使うタイムゾーンも選んでください。1 日はそのタイムゾーンの午前 0 時に始まります。

追加すると、A7s がそのサイト用のスクリプトタグを表示します。`data-site` の値がサイトキーです。サイトキーは公開情報です。ページに含まれますが、イベントがどのサイトのものかを A7s に伝えるだけのものです。

## 3. スクリプトタグを追加する

サイトのすべてのページで、`<head>` の中にタグを入れます。

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**このタグに `integrity` 属性を付けないでください。** ブラウザがファイルを固定のハッシュ値と照合するようになり、次にスクリプトが更新されると読み込みが拒否され、データが届かなくなります。

[URL のプライバシー](/ja/docs/privacy-options) · プライバシー版を使うと、ブラウザで送信前に URL を絞り込めます。既存のタグを差し替え、同意管理とプロキシの設定を維持してください。

`SITE_KEY` を自分のサイトキーに置き換えてください。ページの読み込み中にコードから `a7s()` を呼び出す場合は、[スクリプトタグ](/ja/docs/script)にある 1 行のスタブをタグの前に置きます。通常は共通のレイアウトやテンプレートがすべてのページの `<head>` を出力しているので、タグはそこに 1 度入れるだけで済みます。タグの働きは[スクリプトタグ](/ja/docs/script)で、主なフレームワークでの置き場所は[シングルページアプリ](/ja/docs/single-page-apps)で説明しています。

このステップはコーディングエージェントに任せることもできます。[エージェントで導入](/ja/docs/install-with-an-agent)に、Claude Code、Codex、Antigravity 向けのプロンプトがあります。

## 4. 動作を確認する

デプロイしたら、ブラウザでサイトを開き、続けて A7s でそのサイトのダッシュボードを開きます。あなた自身の訪問が記録されているはずです。

![人間の訪問者・AIクローラー・流入元・収益を1画面で表示する A7s ライブダッシュボード](./media/dashboard-overview-en.png)

以前は届いていたデータが届かなくなった場合は、[データが突然届かなくなったのはなぜですか？](/ja/docs/script#データが突然届かなくなったのはなぜですか)をご覧ください。

スクリプトは `localhost` などのローカルアドレスからは何も送信しないため、開発サーバーで配信したページはカウントされません。ローカルで試すには、ドメインを `localhost` にした 2 つ目のサイトを追加し、開発中はタグに `data-debug` を付けてください。こうすると `localhost` からも送信され、各イベントがブラウザのコンソールに出力されます。

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. JavaScript を実行しない AI も見る

スクリプトが数えるのは、人間と、ブラウザを操作する AI エージェントです。AI クローラーや、誰かの質問に答えるためにページを取得する AI アシスタントは、たいてい HTML をダウンロードするだけでスクリプトを実行しないため、どのスクリプトからも見えません。一方で、サーバーにはすべてのリクエストが届いています。それらのリクエストを数行のコードで送信する方法は、[サーバーサイド計測](/ja/docs/server-side)で説明しています。

## 次のステップ

- [WordPress](/ja/docs/wordpress)：ログイン済みユーザー・プレビュー・フィードを除外し、ページキャッシュと両立する検証済み PHP スニペット。
- [訪問者ジャーニー](/ja/docs/visitor-journey)と[他ツールとの数値比較](/ja/docs/comparing-numbers)：セッションごとの入口・出口ページを確認し、他ツールとの差異を切り分けます。
- [SEO & AI グロースインテリジェンス](/ja/docs/seo-and-ai)：Core Web Vitals と Copy Fix Prompt を備えた非同期 Live Lighthouse 計測や、読み取り専用 [SEO & AI デモ](/ja/share/demo/seo-ai)を試せます。
- [カスタムイベント](/ja/docs/custom-events)：新規登録やダウンロードなど、数えたいあらゆる操作。
- [収益](/ja/docs/revenue)：支払いを、それぞれの購入者を連れてきた流入元と並べて表示します。
- [連携](/ja/docs/integrations)：Google Search Console・Cloudflare・GA4・Stripe / Creem / Waffo を手動または AI エージェントで連携します。
- [プランと上限](/ja/docs/plans-and-limits)：プランの使用量にカウントされるもの。
- [フィードバックとサポート](/ja/docs/feedback-and-support)：GitHub でのバグ報告、機能リクエスト、ドキュメントの改善方法。
