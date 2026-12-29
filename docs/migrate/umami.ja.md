---
title: Umami
description: Umami から A7s へサイトを移行するプロンプト。イベントと収益も移行します。
---

## Umami 履歴データの一括インポート（生イベント CSV 自動 8 テーブル分解 / 集計 CSV）

**サイト設定 → `#import-history`** に Umami の `website_event` 生イベント CSV（`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`）をそのままアップロードすると、ブラウザ内で最大 **8 つの日次テーブル**へ自動分解・重複排除して取り込めます。

Umami は、Umami Cloud または自前のサーバーにあるスクリプトで、`data-website-id` 属性を付けて読み込まれます。イベントは `umami.track('name', data)` で送信するか、リンクやボタンの `data-umami-event` 属性で送信します。収益は、データに `revenue` と `currency` を含むイベントです。

| Umami | A7s |
| --- | --- |
| Umami のスクリプト | A7s のスクリプトタグ |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` と `data-umami-event-plan="pro"` | `a7s('signup', { plan: 'pro' })` を呼び出すクリックハンドラー |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })`。注文 ID は自分のものを指定 |
| `umami.identify(…)` | なし（A7s は個人を識別しません） |

Umami はブラウザに何も保存しません。A7s は初期設定でランダムな ID を保存します。この点を Umami と同じにしたい場合は、[Cookie 不使用モード](/ja/docs/privacy-options)を使ってください。

## プロンプト

```text
私の A7s サイトキーは SITE_KEY です。このプロジェクトのアクセス解析を、2 つのステップで Umami から A7s に移行してください。今はステップ 1 だけを行い、そこで止めてください。

ステップ 1（並行運用）：
- すべてのページの <head> の中、Umami のスクリプトの横に、次の 2 行をこの順番で 1 回だけ追加してください：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  このタグに integrity 属性を付けないでください。スクリプトは更新されるため、付けるとブラウザが読み込みを拒否します。
  ページビューはスクリプトが自動で数えます。ルート遷移も含みます。ページビューの呼び出しは追加しないでください。
- umami.track(name, data) の呼び出しごとに、その横に window.a7s?.(name, data) を追加してください。data には同じデータ（文字列、数値、真偽値）を最大 16 個まで入れます。Umami の呼び出しはそのまま残してください。
- data-umami-event 属性を持つ要素には、window.a7s?.(name, props) を呼び出すクリックハンドラーを追加してください。props は data-umami-event-* 属性から取ります。
- Umami に revenue と currency を渡している箇所には、window.a7s?.('revenue', { amount, currency, orderId }) を追加してください。orderId には、周囲のコードが持っている注文 ID を使います。注文 ID がない場合は、推測で作らずに私に知らせてください。
- umami.identify() のデータ、メールアドレス、名前を A7s に渡さないでください。
- 最後に、対応づけたイベントと、対応づけられなかったイベントをすべて挙げてください。

ステップ 2（私が依頼したときだけ）：Umami のスクリプト、すべての umami.* 呼び出しと data-umami-* 属性、関連する環境変数を削除してください。
```
