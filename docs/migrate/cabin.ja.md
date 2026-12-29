---
title: Cabin Analytics
description: Cabin Analytics から A7s へ安全に二段階移行するためのエージェント実行プロンプト（イベント・AI クローラー・収益計測対応）。
---

## 履歴データのインポートと移行

Cabin Analytics から日次 CSV をエクスポートし、**サイト設定 → `#import-history`** にアップロードしてください。A7s は列名を自動認識し、切替日の二重計測防止と追記専用の行単位重複排除を自動適用します。

Cabin loads `hello.js` from `scripts.withcabin.com` (`1.93 KB` gzip measured) and tracks events via `cabin.event(name)`.

| Cabin Analytics | A7s |
| --- | --- |
| `scripts.withcabin.com/hello.js` | `a7s-privacy.js` (`data-site`) |
| `cabin.event('Newsletter Signup')` | `a7s('Newsletter Signup')` |
| Basic hits only | A7s adds 25+ AI crawlers, Stripe/Creem/Waffo revenue & 46 MCP tools |

ブラウザ保存ゼロが必要ですか？[プライバシー設定](/ja/docs/privacy-options)および詳細比較 [A7s vs Cabin Analytics](/ja/vs/cabin) もご覧ください。

## エージェント用プロンプト

```text
My A7s site key is SITE_KEY. Move this project's analytics from Cabin Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `window.cabin?.event(name)` call to `window.a7s?.(name)`.
- No manual pageview calls needed — A7s tracks SPA transitions automatically.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `scripts.withcabin.com/hello.js` and all `cabin.event()` calls.
```
