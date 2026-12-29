---
title: PostHog
description: サイトのアクセス解析を PostHog から A7s へ移行するプロンプト。
---

PostHog は `posthog-js` かそのスニペットで読み込まれ、`posthog.init('phc_…', { … })` で起動します。ページビューを記録し、オートキャプチャを有効にするとクリックやフォームの変更も記録します。独自のイベントは `posthog.capture(name, properties)` で送信します。

PostHog には、プロダクト分析、セッションリプレイ、フィーチャーフラグ、実験の機能もありますが、A7s にはありません。そのどれかを使っている場合は、その用途には PostHog を残し、アクセス解析（ページビュー、流入元、主要なイベント）だけを移行してください。

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | A7s のスクリプトタグ |
| 自動でキャプチャされる `$pageview` | 自動送信されるページビュー（シングルページアプリを含む） |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| クリックや入力のオートキャプチャ | 自動では計測されません。必要な箇所に `a7s()` の呼び出しを追加します |
| `posthog.identify(…)`、グループ、パーソンプロパティ | なし（A7s は個人を識別しません） |
| サーバー用ライブラリの `capture()` | サーバー側の同等機能はありません。その操作のあとに表示されるページからイベントを送信します |
| 金額付きの購入イベント | `a7s('revenue', { amount, currency, orderId })` |

## プロンプト

```text
私の A7s サイトキーは SITE_KEY です。このプロジェクトに、アクセス解析用として PostHog と並べて A7s を追加してください。今はステップ 1 だけを行い、そこで止めてください。

ステップ 1（並行運用）：
- すべてのページの <head> の中に、次の 2 行をこの順番で 1 回だけ追加してください：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  このタグに integrity 属性を付けないでください。スクリプトは更新されるため、付けるとブラウザが読み込みを拒否します。
  ページビューはスクリプトが自動で数えます。ルート遷移も含みます。ページビューの呼び出しは追加しないでください。
- 主要なイベント（新規登録、購入、アップグレードなど）を送るブラウザ側の posthog.capture(name, properties) の呼び出しごとに、その横に window.a7s?.(name, props) を追加してください。props には、その呼び出しのプロパティ（文字列、数値、真偽値）を最大 16 個まで入れます。プロダクト分析のためだけのイベントは対象外とし、PostHog の呼び出しはすべてそのまま残してください。
- 購入については、window.a7s?.('revenue', { amount, currency, orderId }) を、通貨単位での実際の金額と注文 ID を指定して追加してください。
- identify() のデータ、パーソンプロパティ、メールアドレス、名前を A7s に渡さないでください。
- 最後に、対応づけたイベントと、対象外にしたイベントをすべて挙げてください。

ステップ 2（私が依頼したときだけ）：PostHog をほかの用途で使い続ける場合は、PostHog のページビュー計測（capture_pageview）を無効にしてください。使い続けない場合は、PostHog を完全に削除してください。
```
