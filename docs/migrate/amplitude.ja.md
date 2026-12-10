---
title: Amplitude
description: Amplitude から A7s へ安全に二段階移行するためのエージェント実行プロンプト（イベント・AI クローラー・収益計測対応）。
---

## 履歴データのインポートと移行

Amplitude から日次 CSV をエクスポートし、**サイト設定 → `#import-history`** にアップロードしてください。A7s は列名を自動認識し、切替日の二重計測防止と SHA-256 重複排除を自動適用します。

Amplitude loads a `34.69 KB` gzip (`129.2 KB` raw) browser SDK — **17.8× heavier than A7s** — using `amplitude.track(name, props)` and `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` gzip) | A7s script (`1.95 KB` gzip — 17.8× lighter, zero synthetic MTUs) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` or native Stripe/Paddle/Creem webhook |
| `amplitude.setUserId()` / `amplitude.identify()` | Skip PII — keep public pages cookieless |

ブラウザ保存ゼロが必要ですか？[プライバシー設定](/ja/docs/privacy-options)および詳細比較 [A7s vs Amplitude](/ja/vs/amplitude) もご覧ください。

## エージェント用プロンプト

```text
My A7s site key is SITE_KEY. Move this project's analytics from Amplitude to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror conversion/marketing `amplitude.track(name, props)` calls to `window.a7s?.(name, cleanProps)` (remove any PII).
- Skip `amplitude.setUserId()` and `amplitude.identify()`.
- Keep Amplitude untouched on Stage 1 so we can compare numbers cleanly.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `@amplitude/analytics-browser` / CDN tags, `amplitude.init()`, and public-site `amplitude.*()` calls.
```
