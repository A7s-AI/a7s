---
title: Otterly.AI
description: Guía y prompt en dos pasos para migrar de Otterly.AI a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Otterly.AI funciona de forma externa sin datos first-party de tu web. Instala el script de A7s y mide al instante bots de IA reales (sin coste), clics desde LLMs e ingresos de Stripe/Creem/Waffo.

Otterly.AI installs no site script and locks API/MCP behind $189/mo Standard. A7s gives you a tag with optional cookieless mode + 46 MCP tools from `$0`.

| Otterly.AI | A7s |
| --- | --- |
| 16–400 synthetic prompts ($29 → $189 → $489/mo) | A7s 1st-party web + AI crawlers + AI referrals ($0–$19/mo) |
| API/MCP gated at $189/mo Standard | 46 native MCP tools included on every plan (even $0 Free) |
| Cannot measure real AI clicks or dollars | Real ChatGPT / Perplexity / Claude → Stripe / Creem / Waffo revenue |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs Otterly.AI](/es/vs/otterly-ai).

## El prompt para tu agente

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
