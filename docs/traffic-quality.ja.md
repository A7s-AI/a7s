---
title: トラフィックの質
description: 直接流入が急増したとき、入力があった訪問とそうでない訪問を最初のページから比較します。
---

[Plausible](https://plausible.io/docs/bot-traffic-filtering) はブラウザーの自動操作、既知のボット、データセンターのネットワークや不自然なアクセスパターンを調べます。[Google Analytics](https://support.google.com/analytics/answer/18765056?hl=en) も既知のボットを除外します。通常のブラウザーに見える自動アクセスが判定を通過すると、どちらも人の訪問として数えることがあります。A7s の通常の集計にも含まれる可能性があります。トラフィックの質を使うと、操作を観測できた訪問と比較できます。

## トラフィックの質

トラフィックの質を測るには `a7s-privacy.js` を `a7s-quality-privacy.js` に差し替えます。互換モードでは `a7s.js` を `a7s-quality.js` に差し替えます。サイトキー、属性、キュー、同意管理を維持し、必要に応じてプロキシのルートも更新します。スクリプトは 1 つだけ読み込んでください。

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-quality-privacy.js"></script>
```

初回のページビューは操作を待たずに計測します。操作シグナルの収集を停止するには、品質測定機能のない元のスクリプトに戻してください。既存の記録は生データの保持期間が終わると消えます。 [URL のプライバシー](/ja/docs/privacy-options)

## 判定方法

生データの保存期間内の日付を選び、グラフの下の「トラフィックの質」を開きます。グループを選択すると入口ページから訪問を確認できます。もう一度選択すると解除されます。同じ人が複数回訪問して別々のグループに入ることがあります。2 ページ目でのクリックでも最初のページと流入元が残ります。

グループの上に計測済みの訪問数が表示されます。操作率の分母は計測済みの訪問だけです。操作あり 40 件、操作なし 10 件、未計測 50 件なら、操作ありの割合は全体の 40%、計測済みの 80% です。

| トラフィックの質 | 判定方法 |
| --- | --- |
| 信頼できる操作あり · `trusted` | 少なくとも 1 ページで信頼できる入力が記録されました。 |
| 操作の記録なし · `quiet` | 全ページで計測済みですが、操作の記録も自動化の十分な兆候もありません。操作せずに読む人もいます。 |
| 自動化の疑い · `suspected` | 複数の異常な兆候が重なりました。入口ページを確認してください。 |
| 未計測 · `unknown` | 操作を確認できず、一部ページが未計測か、ページビューがありません。取り込んだ集計値には絞り込めるセッションがありません。 |

ブラウザーが信頼できると判定したポインターの押下、タッチ、ホイール、キー入力を記録します。ポインター移動は最初の位置から 2 CSS ピクセル以上が条件です。スクロールだけでは該当しません。[WebDriver](https://www.w3.org/TR/webdriver2/#actions) でも信頼できる入力は生成できます。自動化の疑いは、PC からの直接流入で計測済みの 1 ページのみ、入力も通常のカスタムイベントもなく 30 分以上操作がない訪問が対象です。さらに機械向けパス、初回文書の 404 または 410、ウィンドウの内外の幅と高さがすべてゼロ、または同一ホスト、国、ブラウザーと OS のバージョンで UTC の同じ 1 時間に 6 種類以上の深いパスに合計 10 件以上の同様の訪問という条件のいずれかが必要です。

最初のページビューをすぐに記録します。各ページビューで 30 分以内に追加送信する信号は最大 1 回です。キーの内容や座標は送信しません。保存期間は生データと同じで、滞在時間、直帰率、利用枠に影響しません。[`data-cookieless`](/ja/docs/privacy-options) ではブラウザーに保存しません。疑いの段階では人のページビューに含まれます。絞り込み時の収益は `null` です。

## [API](/ja/docs/api) · [MCP](/ja/docs/mcp)

`dim=quality` または `get_breakdown` の `dimension: "quality"` を使います。`is` と `is_not` でセッションを選択します。ダッシュボードの URL にあるサイト ID と自分の API キーを指定してください。

```sh
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=quality"
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=entry_page&filter=quality:is:suspected"
```

`get_top_stats`

```json
{"site_id":"SITE_ID","period":"7d","lens":"human","filters":[{"dimension":"quality","operator":"is","value":"trusted"}]}
```
