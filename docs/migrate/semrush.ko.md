---
title: Semrush AI Visibility
description: Semrush AI Visibility에서 A7s로 안전하게 2단계 마이그레이션하는 에이전트 프롬프트 (이벤트, AI 크롤러, 매출 귀속 포함).
---

## 과거 데이터 가져오기 및 마이그레이션

Semrush AI Visibility은 외부 시뮬레이션 도구로 실제 사이트 데이터가 없습니다. A7s 스크립트를 설치하면 실제 AI 크롤러(무료·할당량 미차감), AI 유입, Stripe/Creem/Waffo 매출을 즉시 추적합니다.

Semrush provides external estimates and synthetic prompts; A7s adds a first-party tracker + optional edge AI crawler forwarder + 46 MCP tools.

| Semrush AI Visibility | A7s |
| --- | --- |
| $99/mo PER DOMAIN AI Visibility (25 prompts) | A7s $0 Free / $9 (10 sites) / $19/mo (unlimited sites) |
| Estimated third-party traffic guesses | 100% real unsampled human sessions & 25+ unbilled AI crawlers |
| Zero revenue attribution | Native Stripe, Creem & Waffo webhook attribution |

브라우저 저장소 없는 추적이 필요하신가요? [개인정보 옵션](/ko/docs/privacy-options)과 전체 비교 [A7s vs Semrush AI Visibility](/ko/vs/semrush)을 확인하세요.

## 에이전트 실행 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Semrush AI Visibility to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the two A7s script lines inside `<head>` on every page to capture 100% real human traffic, AI referrals, and conversions across all domains.
- If the repo uses edge/server middleware, check https://a7s.ai/docs/server-side.md to capture headless AI crawlers (GPTBot, ClaudeBot, PerplexityBot) directly.
- Report modified files and verify the script loads cleanly.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: cancel the $99/domain Semrush AI Visibility add-on once A7s first-party AI & revenue tracking is live.
```
