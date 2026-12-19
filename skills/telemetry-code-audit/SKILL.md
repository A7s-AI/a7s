---
name: telemetry-code-audit
description: "Run an offline static code audit on any web repository to catch analytics double-counting, PII passed into tracking events, hardcoded analytics secrets, passive bounce-rate traps, and first-party proxy or CSP misconfigurations. Works locally with zero external dependencies and no account required."
license: MIT
---

# Telemetry Code Audit

Audit a local web codebase for instrumentation bugs and privacy leaks before they ship to production. This skill works completely offline against any framework (Next.js, Astro, Vite, Remix, SvelteKit, Nuxt, or plain HTML) and any analytics provider (GA4, Plausible, Umami, Fathom, Simple Analytics, PostHog, Cloudflare, or A7s) — no account or network access is required.

## When to Use

- Before shipping analytics changes in a pull request, or when diagnosing inflated pageviews, broken bounce rates, or missing events.
- When reviewing whether custom event calls (`a7s`, `gtag`, `plausible`, `umami.track`, `posthog.capture`, `fathom.trackEvent`) leak personal data (`email`, `phone`, `userId`, names, tokens).
- When checking first-party analytics proxies (`data-api`, Next.js `rewrites`, Nginx/Cloudflare proxy) and `Content-Security-Policy` headers.
- Do **not** use for server-side APM or OpenTelemetry distributed tracing, or as a general backend, desktop, or multi-language secret scanner (such as auditing Rust, Go, or Java source files for hardcoded secrets, log leaks, or git-tracked `.env` files — use a dedicated secret scanner or language-specific security auditor for those).

## Workflow

### 1. Run the bundled read-only static auditor

Run the bundled zero-dependency Node.js script [scripts/audit-telemetry.js](scripts/audit-telemetry.js) (Node.js 18+; reads source and web config files only, never executes project code, and never accesses the network).

`<skill-dir>` is the directory containing this `SKILL.md` (shown on the **"Base directory for this skill"** line when loaded from an installed Copilot CLI or Agent Skills plugin, e.g. `~/.copilot/installed-plugins/<marketplace>/a7s-analytics/skills/telemetry-code-audit`). Pass the target repository path (`.` when your shell is at the user's repo root) as the argument — do **not** run a bare relative `scripts/audit-telemetry.js` path inside the target repository:

```bash
node "<skill-dir>/scripts/audit-telemetry.js" .
```

Pass `--json` when you need machine-readable findings to cross-reference with other checks or CI annotations:

```bash
node "<skill-dir>/scripts/audit-telemetry.js" . --json
```

### 2. Triage findings by rule

Review every finding reported by `scripts/audit-telemetry.js` directly in the referenced `file:line`:

| Rule | Severity | What went wrong | Safe fix pattern |
| :--- | :---: | :--- | :--- |
| `DOUBLE_MOUNT` | High / Med | Script tag mounted multiple times in one layout or nested route layouts, or manual `pageview` calls added on top of an auto-SPA tracker. | Consolidate into a single shared root `<head>` / layout and remove redundant manual `pageview` listeners. |
| `PII_IN_EVENT` | High | Emails, phone numbers, names, or raw user IDs passed into analytics properties. | Remove PII fields completely or bucket non-identifying attributes (e.g., `plan: "pro"` instead of `email`). |
| `SECRET_EXPOSURE` | High | Hardcoded secret key or bearer token committed to source, or exposed via a client-bundled env prefix (`NEXT_PUBLIC_*`, `VITE_*`). | Move secret keys to server-only environment variables, remove the literal, and advise rotating any committed key. |
| `PASSIVE_BOUNCE_TRAP` | Med / Low | Viewport, scroll, or impression listeners firing custom events, causing session-based analytics tools to treat single-page bounces as engaged visits. | Keep custom events strictly for deliberate user actions (clicks, form submits, checkouts); rely on built-in scroll/engagement metrics for passive views. |
| `PROXY_CSP_IP_NOTICE` | Med / Info | CSP header omits the analytics host without a same-origin proxy, or a same-origin proxy forwards analytics events without verifying `User-Agent` / client-IP forwarding behavior. | Align `script-src` and `connect-src` with the analytics endpoint (or same-origin proxy), preserve `User-Agent`, and document any IP/country trade-off of the proxy chain. |

### 3. Propose minimal patches & re-verify

1. Inspect surrounding component or middleware context before editing (confirm whether multi-file script mounts are actually mutually exclusive route groups).
2. Present concrete diffs for user confirmation before applying destructive edits or secret rotations.
3. Re-run `node "<skill-dir>/scripts/audit-telemetry.js" .` after applying fixes and verify that all high/medium findings are resolved alongside the project's own typecheck/build.

## Limitations

- Static pattern matching inspects supported web source and config files up to 512 KB, skips build and dependency directories (including `node_modules/`, `dist/`, `build/`, and `target/`) as well as test/fixture directories, and never reads local credential files; dynamically assembled strings or third-party tag manager containers configured only in a web UI are outside static visibility.
- Zero findings in a non-web repository only indicates that no web telemetry rules matched — it does **not** mean backend or non-web code passed a general secret or security audit.
- Verify runtime network payloads in browser DevTools after deployment for tag-manager-injected scripts.
