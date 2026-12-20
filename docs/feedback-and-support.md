---
title: Feedback and support
description: Where to report bugs, request features, improve the documentation, and reach us by email.
---

A7s keeps its official documentation (across all 8 languages) and public issue tracker in a public GitHub repository: [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s).

For product bugs, feature requests, and documentation fixes, GitHub is the fastest path — everyone can search existing threads, upvote ideas, and follow progress. For private account, billing, or security matters, write to us by email.

| What you need | Where to go |
| --- | --- |
| Report a bug in the dashboard, script, API, or MCP | [Open a bug report](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| Suggest a new feature, integration, or MCP tool | [Submit a feature request](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| Fix a typo, add screenshots/videos, or improve a translation | [Open a docs issue](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) or submit a pull request |
| Account, billing, refunds, privacy, or security | Email [support@a7s.ai](mailto:support@a7s.ai) |

## Report bugs and request features on GitHub

Start from the [issue chooser](https://github.com/A7s-AI/a7s/issues/new/choose) or browse [existing issues](https://github.com/A7s-AI/a7s/issues) first. You can write in **English** or **Chinese**.

- **Bug reports**: clicking **Report a bug** from any page on `a7s.ai` automatically fills in the live release version. If you open an issue directly on GitHub and leave the version blank, our automation populates it from [`https://a7s.ai/api/version`](https://a7s.ai/api/version). Including reproduction steps, the affected area, and your browser or AI agent client helps us reproduce and ship a fix faster.
- **Feature requests**: tell us what you are trying to measure or automate — for example, a new payment connector, migration source, dashboard breakdown, or MCP tool.

## Improve these docs on GitHub

Every page under `a7s.ai/docs` — including its agent-readable `.md` endpoint, screenshots, and walkthrough videos — is synced directly from the [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) directory of `A7s-AI/a7s`.

- Click **Edit on GitHub** at the top or bottom of any page to jump straight to that exact file in your current language (`docs/<slug>.md` for English, `docs/<slug>.<locale>.md` for translations).
- Images (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.avif`) and short videos (`.mp4`, `.webm`, up to 50 MB) live in `docs/media/` and are referenced with relative paths so they render both on GitHub and on `a7s.ai`.
- Before opening a pull request, you can run `node scripts/validate-docs.mjs` locally. Full formatting and translation guidelines live in [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md).

## Changelog and live version

- **Release notes**: [CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) tracks every public release.
- **Live version endpoint**: [`https://a7s.ai/api/version`](https://a7s.ai/api/version) returns the currently deployed CalVer release without authentication.

## Email support and security

Write to [support@a7s.ai](mailto:support@a7s.ai) for anything private:

- Billing questions, invoices, and 14-day first-payment refunds (see [Plans and limits](/docs/plans-and-limits))
- Workspace ownership transfers, account recovery, or data deletion requests
- Security vulnerabilities or anything that involves private data

> **Keep secrets out of public issues:** never paste server secret keys (`a7s_sk_...`), workspace API keys (`a7s_...`), OAuth tokens, webhook signing secrets, or private share tokens (`#auth=a7s_share_...`) into GitHub issues or pull requests.
