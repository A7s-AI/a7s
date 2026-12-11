# AI Crawler & Search Fetcher Policy Matrix

When configuring `robots.txt` or edge WAF rules, separate **live search/citation fetchers** (which send referral traffic and cite your docs) from **model training crawlers**.

| User-Agent | Vendor | Category | Blocking Impact | Typical Policy (Balanced) |
| :--- | :--- | :--- | :--- | :--- |
| `OAI-SearchBot` | OpenAI | Search & citation | Removes site from ChatGPT Search results | **Allow** public pages |
| `ChatGPT-User` | OpenAI | User-initiated live fetch | Breaks on-demand page reading when a user pastes your URL | **Allow** public pages |
| `Claude-SearchBot` | Anthropic | Search & citation | Removes site from Claude web search citations | **Allow** public pages |
| `Claude-User` | Anthropic | User-initiated live fetch | Prevents Claude from fetching user-shared URLs | **Allow** public pages |
| `PerplexityBot` | Perplexity | Search & citation | Removes site from Perplexity search index | **Allow** public pages |
| `Perplexity-User` | Perplexity | User-initiated live fetch | Prevents live answers from reading your page | **Allow** public pages |
| `GPTBot` | OpenAI | Model training | Opts out of OpenAI training corpora (does not block `OAI-SearchBot`) | Allow or Disallow per org policy |
| `ClaudeBot` | Anthropic | Model training | Opts out of Anthropic training corpora | Allow or Disallow per org policy |
| `Google-Extended` | Google | AI training / grounding control | Opts out of Gemini training without affecting standard Google Search (`Googlebot`) | Allow or Disallow per org policy |
| `CCBot` | Common Crawl | Open web archive / training | Excludes site from Common Crawl datasets | Allow or Disallow per org policy |

## Example Balanced `robots.txt` Pattern (Allow AI Search, Disallow Training)

```text
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

Sitemap: https://example.com/sitemap.xml
```

## Common Failure Modes

1. **Cloudflare Bot Fight Mode / WAF `403` mismatch**: `robots.txt` allows `OAI-SearchBot` and `PerplexityBot`, but an aggressive edge rule challenges non-JS clients and returns `403`. Always verify edge status codes, not just `robots.txt`.
2. **Client-side-only rendering (empty HTML shell)**: Non-JS fetchers read initial HTML only. Pages that render core headings and pricing exclusively via client-side `useEffect` appear blank to AI search bots.
3. **Stale `llms.txt` links**: Linking moved documentation paths in `llms.txt` wastes crawler fetch budget on `404` responses. Keep `llms.txt` synced with canonical routes or `.md` endpoints.
