---
title: Install with an agent
description: A prompt for Claude Code, Codex or Cursor that adds A7s to your project.
---

A coding agent can add A7s to a project faster than you can find the right layout file. Paste the prompt below into Claude Code, Codex, Cursor or any agent that works in your repository. First replace `SITE_KEY` on the first line with your site key; A7s shows it when you add the site.

```text
My A7s site key is SITE_KEY. Add A7s web analytics to this project.

1. Find where the <head> of every page is rendered (for example app/layout.tsx in Next.js, index.html in a Vite app, the base template of a server-rendered site) and add these two lines inside <head>, once, in this order:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   The script counts page views by itself, route changes in single-page apps included. Do not add any other page view code.
2. If the project has a checkout that ends on its own success or thank-you page, report each payment there once:
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   with the real amount in currency units (not cents), the ISO currency code and the order id.
3. If payments are confirmed on the server (a payment webhook), take the visitor id with window.a7s('visitor', (id) => ...) when the checkout starts, pass it into the checkout (for example in the payment's metadata), and have the webhook report each payment, renewal and refund as described on https://a7s.ai/docs/revenue, with the same order id.
4. If the site has its own server or edge code (Next.js middleware or proxy, Express, Hono, a Cloudflare Worker), report requests from automated clients as described on https://a7s.ai/docs/server-side.
5. Read the secret key from the environment variable A7S_SECRET_KEY. Never put it in client code or in the repository; I will set the variable myself.
6. Do not send names, email addresses or user ids to A7s, and do not remove other analytics tools.
7. When you are done, list the files you changed and tell me how to check that it works.
```

## The whole setup from one address

The prompt above stops at the tag and revenue. For everything else, hand your agent the playbook, with your site key:

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

`https://a7s.ai/agent.md` is written for coding agents. It takes them through the tag, AI crawlers from your server, custom events for the actions that matter in your product (the agent proposes them and waits for your approval), revenue, funnels (you get a link per funnel and confirm it in A7s with one click), importing history from the tool you used before, and the MCP server. The install page of each site in A7s copies a prompt that already points to it.

## Check the result

- The stub and the tag are in the `<head>` of every page, once. A page that loads the tag twice counts each view twice.
- The key in the tag is the one A7s shows for this site.
- The secret key is only in your environment settings, never in a file the agent changed.
- After you deploy, open the site in a browser: the visit appears in the dashboard.

If you would rather do it by hand, follow [Getting started](/docs).
