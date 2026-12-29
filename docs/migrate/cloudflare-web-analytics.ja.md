---
title: Cloudflare Web Analytics
description: Cloudflare のビーコンを A7s に置き換え、AI クローラーをエッジで計測します。
---

Cloudflare Web Analytics はビーコンスクリプトで、`data-cf-beacon` のトークンを付けた `static.cloudflareinsights.com/beacon.min.js` です。Cloudflare のプロキシを経由するサイトでは自動で挿入することもでき、その場合はコードに何も含まれません。カスタムイベントはないため、対応づけるイベントもありません。

| Cloudflare Web Analytics | A7s |
| --- | --- |
| ビーコンスクリプト | A7s のスクリプトタグ |
| プロキシ経由のサイトへの自動挿入 | 挿入の仕組みはありません。タグを追加し、切り替えるときに Cloudflare で自動挿入をオフにします |
| ページビュー | ページビュー（シングルページアプリを含む） |

Cloudflare がゾーンごとに示すトラフィックの数字は、人間、クローラー、静的アセットを区別せず、すべてのリクエストを数えたものです。A7s は人間をスクリプトで、AI を[サーバーサイド計測](/ja/docs/server-side)で数えます。サイトが Cloudflare 上にある場合は、そのページにある Worker の例で、AI クローラーをエッジで直接送信できます。

このビーコンはブラウザに何も保存しません。A7s は初期設定でランダムな ID を保存します。この点をビーコンと同じにしたい場合は、[Cookie 不使用モード](/ja/docs/privacy-options)を使ってください。

## プロンプト

```text
私の A7s サイトキーは SITE_KEY です。このプロジェクトのアクセス解析を、2 つのステップで Cloudflare Web Analytics から A7s に移行してください。今はステップ 1 だけを行い、そこで止めてください。

ステップ 1（並行運用）：
- すべてのページの <head> の中に、次の 2 行をこの順番で 1 回だけ追加してください：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  このタグに integrity 属性を付けないでください。スクリプトは更新されるため、付けるとブラウザが読み込みを拒否します。
  ページビューはスクリプトが自動で数えます。ルート遷移も含みます。ページビューの呼び出しは追加しないでください。
- 既存の beacon.min.js のタグはそのまま残してください。コードの中に見つからない場合は、私に知らせてください。おそらく Cloudflare が自動で挿入しているので、私がダッシュボードで確認します。
- 最後に、変更したファイルを挙げてください。

ステップ 2（私が依頼したときだけ）：beacon.min.js のタグとそのトークンを削除してください。自動挿入がオンになっていた場合は、Cloudflare のダッシュボードでオフにするよう私に念押ししてください。
```
