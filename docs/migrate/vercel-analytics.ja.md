---
title: Vercel Web Analytics
description: Vercel Web Analytics から A7s へサイトを移行するプロンプト。
---

Vercel Web Analytics は `@vercel/analytics` パッケージで導入します。ルートレイアウトに置く `<Analytics />` コンポーネントと、ブラウザやサーバーでカスタムイベントを送る `track(name, properties)` です。

| Vercel Web Analytics | A7s |
| --- | --- |
| `@vercel/analytics` の `<Analytics />` | ルートレイアウトに置く A7s のスクリプトタグ |
| ブラウザでの `track('Signup', { plan: 'pro' })` | `a7s('Signup', { plan: 'pro' })` |
| `@vercel/analytics/server` の `track()` | サーバー側の同等機能はありません。その操作のあとに表示されるページからイベントを送信します |
| ページを除外するための `beforeSend` | 計測したいページにだけタグを入れる |

Speed Insights（`@vercel/speed-insights`）はパフォーマンスを計測するもので、A7s にはない機能です。使っている場合はそのまま残してください。

Vercel Web Analytics はブラウザに何も保存しません。A7s は初期設定でランダムな ID を保存します。この点を Vercel Web Analytics と同じにしたい場合は、[Cookie 不使用モード](/ja/docs/privacy-options)を使ってください。

サイトが Vercel 上で動いている場合は、[サーバーサイド計測](/ja/docs/server-side)の Next.js の例で、JavaScript を実行しない AI クローラーを送信できます。

## プロンプト

```text
私の A7s サイトキーは SITE_KEY です。このプロジェクトのアクセス解析を、2 つのステップで Vercel Web Analytics から A7s に移行してください。今はステップ 1 だけを行い、そこで止めてください。

ステップ 1（並行運用）：
- ルートレイアウトの <head> の中、<Analytics /> の横に、次の 2 行をこの順番で 1 回だけ追加してください：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  このタグに integrity 属性を付けないでください。スクリプトは更新されるため、付けるとブラウザが読み込みを拒否します。
  ページビューはスクリプトが自動で数えます。ルート遷移も含みます。ページビューの呼び出しは追加しないでください。
- @vercel/analytics のブラウザ側の track(name, properties) の呼び出しごとに、その横に同じプロパティで window.a7s?.(name, properties) を追加してください。元の呼び出しはそのまま残してください。
- @vercel/analytics/server の track() の呼び出しについては、その操作のあとに表示されるページを探し、そこに a7s() の呼び出しを追加する案を出してください。サーバー側の呼び出しは追加しないでください。
- メールアドレス、名前、ユーザー ID を A7s に送らないでください。
- @vercel/speed-insights には手を付けないでください。
- 最後に、対応づけたイベントと、対応づけられなかったイベントをすべて挙げてください。

ステップ 2（私が依頼したときだけ）：<Analytics />、すべての track() 呼び出し、@vercel/analytics パッケージを削除してください。
```
