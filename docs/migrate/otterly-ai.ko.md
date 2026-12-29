---
title: Otterly.AI
description: Otterly.AI에서 A7s로 안전하게 2단계 마이그레이션하는 에이전트 프롬프트 (이벤트, AI 크롤러, 매출 귀속 포함).
---

## 과거 데이터 가져오기 및 마이그레이션

Otterly.AI은 외부 시뮬레이션 도구로 실제 사이트 데이터가 없습니다. A7s 스크립트를 설치하면 실제 AI 크롤러(무료·할당량 미차감), AI 유입, Stripe/Creem/Waffo 매출을 즉시 추적합니다.

Otterly.AI installs no site script and locks API/MCP behind $189/mo Standard. A7s gives you a tag with optional cookieless mode + 46 MCP tools from `$0`.

| Otterly.AI | A7s |
| --- | --- |
| 16–400 synthetic prompts ($29 → $189 → $489/mo) | A7s 1st-party web + AI crawlers + AI referrals ($0–$19/mo) |
| API/MCP gated at $189/mo Standard | 46 native MCP tools included on every plan (even $0 Free) |
| Cannot measure real AI clicks or dollars | Real ChatGPT / Perplexity / Claude → Stripe / Creem / Waffo revenue |

브라우저 저장소 없는 추적이 필요하신가요? [개인정보 옵션](/ko/docs/privacy-options)과 전체 비교 [A7s vs Otterly.AI](/ko/vs/otterly-ai)을 확인하세요.

## 에이전트 실행 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Otterly.AI to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the two A7s script lines inside `<head>` on every page to capture real human visits and AI referrals immediately.
- If the project runs edge/server middleware, check https://a7s.ai/docs/server-side.md and propose the lightweight AI crawler forwarder so headless bots (GPTBot, ClaudeBot, PerplexityBot) are captured with zero JS dependency.
- Connect A7s MCP (https://a7s.ai/docs/mcp.md) so you can query live AI traffic and revenue directly from the IDE.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: cancel your $29–$489/mo Otterly.AI subscription once A7s first-party AI & revenue dashboards are live.
```
