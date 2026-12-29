---
title: Google Analytics 4
description: GA4 から A7s へサイトを移行するプロンプト。イベントと購入も移行します。
---

## GA4 履歴のワンクリックインポート（OAuth または CSV）

**サイト設定 → `#ga4-import`** から読み取り専用 Google OAuth（`analytics.readonly` に加え、接続した Google アカウントの識別・表示のみに使う `openid`・`email`。GA4 への書き込み・管理権限は要求しません）で接続し、最大 **2 年分**の日次データ（ページ・流入元・チャネル・国・デバイス・ブラウザ・OS・イベント）を切替日保護付きで取り込めます。`#import-history` への GA4 CSV 直接アップロードにも対応しています。

GA4 は、`gtag.js` のスニペット（`googletagmanager.com/gtag/js?id=G-…`）か Google Tag Manager で読み込まれます。イベントは `gtag('event', …)` で送信され、購入は `value`、`currency`、`transaction_id` を持つ `purchase` イベントです。

| GA4 | A7s |
| --- | --- |
| `gtag.js` のスニペット | A7s のスクリプトタグ |
| 自動送信されるページビュー | 自動送信されるページビュー（シングルページアプリを含む） |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID とユーザープロパティ | なし（A7s は個人を識別しません） |
| 拡張計測機能（スクロール、離脱クリック、ダウンロード） | 自動では計測されません。必要な箇所に `a7s()` の呼び出しを追加します |

## プロンプト

```text
私の A7s サイトキーは SITE_KEY です。このプロジェクトのアクセス解析を、2 つのステップで Google Analytics 4 から A7s に移行してください。今はステップ 1 だけを行い、そこで止めてください。

ステップ 1（並行運用）：
- すべてのページの <head> の中、既存の GA4 のコードの横に、次の 2 行をこの順番で 1 回だけ追加してください：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  このタグに integrity 属性を付けないでください。スクリプトは更新されるため、付けるとブラウザが読み込みを拒否します。
  ページビューはスクリプトが自動で数えます。ルート遷移も含みます。ページビューの呼び出しは追加しないでください。
- gtag('event', name, params) の呼び出しごとに、その横に window.a7s?.(name, props) を追加してください。props には同じパラメータ（文字列、数値、真偽値）を最大 16 個まで入れます。gtag の呼び出しはそのまま残してください。
- gtag('event', 'purchase', ...) の横には、window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }) を追加してください。
- user_id、メールアドレス、名前などの個人情報を A7s に渡さないでください。
- GA4 が Google Tag Manager 経由で動いている場合は、コンテナを変更しないでください。代わりに、私が確認すべきタグとトリガーを教えてください。
- 最後に、対応づけたイベントと、対応づけられなかったイベントをすべて挙げてください。

ステップ 2（私が依頼したときだけ）：gtag.js、GA4 の測定 ID、すべての gtag() 呼び出し、GA4 関連のパッケージと環境変数を削除してください。
```

## 切り替えたあと

キーイベント、オーディエンス、Google Ads とのリンクなど、Google の管理画面にある設定は、コードに移すものがないため、エージェントには移行できません。Google Tag Manager を GA4 のためだけに使っていた場合は、ステップ 2 でそのスニペットも削除してください。

## ワンクリック GA4 履歴インポート（OAuth）と自動イベント

**設定 → 連携** から **Google Analytics 4** を読み取り専用 OAuth で接続すると、切替日の重複を自動防止しながら過去の日次データを一括取り込みできます。また `a7s-privacy.js` は `data-outbound-links`・`data-file-downloads`・`data-scroll-depth`・`data-form-submissions` を標準サポートしています。
