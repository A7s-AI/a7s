---
title: Peec AI
description: Peec AI에서 A7s로 안전하게 2단계 마이그레이션하는 에이전트 프롬프트 (이벤트, AI 크롤러, 매출 귀속 포함).
---

## 과거 데이터 가져오기 및 마이그레이션

Peec AI은 외부 시뮬레이션 도구로 실제 사이트 데이터가 없습니다. A7s 스크립트를 설치하면 실제 AI 크롤러(무료·할당량 미차감), AI 유입, Stripe/Creem/Waffo 매출을 즉시 추적합니다.

Peec AI has no tracking script on your site. A7s adds one script tag (plus optional Server-Side middleware for edge AI bots) to turn synthetic GEO guesses into first-party traffic and revenue proof.

| Peec AI | A7s |
| --- | --- |
| External synthetic prompt checks ($95–$495/mo) | A7s 1st-party AI crawler + referral + revenue dashboard ($0–$19/mo) |
| No real AI crawler access logs | 25+ AI bots tracked automatically (GPTBot, ClaudeBot, PerplexityBot — unbilled) |
| No real ChatGPT/Perplexity click & Stripe attribution | Native AI referrals → Stripe / Creem / Waffo revenue funnel |
| No developer coding-agent MCP | 46 native MCP tools for Claude Code, Antigravity & Codex |

브라우저 저장소 없는 추적이 필요하신가요? [개인정보 옵션](/ko/docs/privacy-options)과 전체 비교 [A7s vs Peec AI](/ko/vs/peec-ai)을 확인하세요.

## 에이전트 실행 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Peec AI to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the two A7s script lines inside `<head>` on every page to start tracking real human visitors, AI referrals (ChatGPT, Perplexity, Claude, Gemini), and conversions immediately.
- If this repo has a server middleware / edge proxy (Next.js, Cloudflare Workers, TanStack Start, Express), check https://a7s.ai/docs/server-side.md and suggest adding the lightweight AI-crawler forwarder so non-JS bots like GPTBot and ClaudeBot are captured with 100% precision.
- Do NOT remove any existing analytics yet; report modified files and verify the tag loads cleanly.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: cancel your $95–$495/mo Peec AI subscription once A7s first-party AI crawler & revenue numbers are flowing.
```
