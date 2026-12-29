---
title: Install with an agent
description: A prompt for Claude Code, Codex or Antigravity that adds A7s to your project.
---

For a basic installation, paste this prompt into Claude Code, Codex or Antigravity. Replace both instances of `SITE_KEY` with the public key (`s_…`) from your site's installation page. If you use cookieless mode or a proxy, copy the configured tag from that page instead. The basic step works even if the agent cannot access the web.

```text
My A7s site key is SITE_KEY. Add A7s web analytics to this project.

1. Find where the <head> of every page is rendered (for example app/layout.tsx in Next.js, index.html in a Vite app, the base template of a server-rendered site) and add these two lines inside <head>, once, in this order:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
   Use the configured script. Preserve URL privacy, path masks, the callback and referrer policy. If you need the privacy variant, change the script URL as well as the attributes.
   The script counts page views by itself, route changes in single-page apps included. Do not add any other page view code.
   Keep the site's CSP, consent checks and custom script attributes. If you cannot access the documentation, install and verify only the tag, then list the steps you skipped.
2. For payments, read https://a7s.ai/docs/revenue.md first. Use one method per order. Prefer a native connector, then a custom webhook. If neither is available, report the real amount, currency and order ID once on the payment confirmation page.
3. Never delay checkout. Read window.a7s?.('visitor') synchronously in a try/catch in the browser. Add a7s_visitor_id to existing metadata only for a valid 32-character lowercase hex ID. Otherwise omit it and proceed immediately. Never wait for a callback.
4. Skip static sites. Before adding crawler reporting, read https://a7s.ai/docs/server-side.md and merge the matching runtime example into existing middleware. If unavailable, skip server changes and explain why.
5. Read the secret key from the environment variable A7S_SECRET_KEY. Never put it in client code or in the repository; I will set the variable myself.
6. Do not send names, email addresses or user ids to A7s, and do not remove other analytics tools.
7. When you are done, list the files you changed and tell me how to check that it works.
```

## The whole setup from one address

For the full setup, use the online playbook. Replace `SITE_KEY` with the public key or remove `?site=SITE_KEY` to let the agent help you find or add a site. For a cookieless site, append `&cookieless=1` to the URL containing your key.

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

The English playbook asks the agent to reply in your language and get your approval before adding custom events. MCP is optional. When the necessary tools are available, the agent can add sites and create approved funnels. Otherwise it provides links for you to confirm in A7s. Existing analytics stay in place.

## Check the result

- The stub and the tag are in the `<head>` of every page, once. A page that loads the tag twice counts each view twice.
- The key in the tag is the one A7s shows for this site.
- The secret key is only in your environment settings, never in a file the agent changed.
- After you deploy, open the site in a browser: the visit appears in the dashboard.

If you would rather do it by hand, follow [Getting started](/docs).

## Starting a new project from scratch?

If you do not have an existing site yet and want your coding agent to build a new product from zero, use [MIT open-source A7s Builder](https://builder.a7s.ai/?utm_source=a7s_docs&utm_medium=docs&utm_campaign=docs_install_with_agent&utm_content=en) ([GitHub](https://github.com/A7s-AI/a7s-builder) · Agent playbook: `https://builder.a7s.ai/start.md`). It ships with Cloudflare Workers, D1, R2, payment integrations, and A7s analytics ready out of the box.
