---
title: Statcounter
description: Statcounter から A7s へ安全に二段階移行するためのエージェント実行プロンプト（イベント・AI クローラー・収益計測対応）。
---

## 履歴データのインポートと移行

Statcounter から日次 CSV をエクスポートし、**サイト設定 → `#import-history`** にアップロードしてください。A7s は列名を自動認識し、切替日の二重計測防止と追記専用の行単位重複排除を自動適用します。

Statcounter loads `counter.js` (`18.65 KB` gzip / `55 KB` raw measured) along with `sc_project` and `sc_security` globals.

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| 500-pageview free log cap | A7s 100K human PV/mo free forever |
| Legacy noscript image pixel | Remove in Stage 2; A7s is modern cookieless telemetry |

ブラウザ保存ゼロが必要ですか？[プライバシー設定](/ja/docs/privacy-options)および詳細比較 [A7s vs Statcounter](/ja/vs/statcounter) もご覧ください。

## エージェント用プロンプト

```text
My A7s site key is SITE_KEY. Move this project's analytics from Statcounter to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the A7s snippet next to the existing Statcounter `sc_project` / `counter.js` block without deleting Statcounter yet.
- Check for any custom Statcounter click handlers and mirror them to `window.a7s?.(name)`.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `statcounter.com/counter/counter.js`, `sc_project`/`sc_security`/`sc_invisible` globals, and `<noscript>` Statcounter pixels.
```
