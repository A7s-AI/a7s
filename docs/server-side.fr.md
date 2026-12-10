---
title: Collecte côté serveur
description: Comptez les robots d’exploration et les assistants IA qui n’exécutent jamais JavaScript, depuis votre serveur ou en périphérie du réseau.
---

Les robots d’exploration des entreprises d’IA, et les assistants qui lisent une page en direct pour répondre à la question de quelqu’un, téléchargent votre HTML et repartent. Ils n’exécutent jamais le script A7s. Votre serveur, ou la couche placée devant lui en périphérie du réseau (edge), voit pourtant chacune de ces requêtes, et quelques lignes de code à cet endroit suffisent à les signaler à A7s.

## Fonctionnement

Votre code examine chaque requête. Quand le user agent semble automatisé, il envoie un court enregistrement à A7s :

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| Champ | Signification |
| --- | --- |
| `t` | Le moment d’arrivée de la requête, en secondes depuis 1970 (temps Unix). Maintenant s’il est absent ; 7 jours d’ancienneté au plus. |
| `u` | L’adresse complète demandée. |
| `ua` | L’en-tête `User-Agent`. |
| `ip` | L’adresse IP du client. |
| `r` | L’en-tête `Referer`, ou une chaîne vide. |
| `st` | Le statut de la réponse. Envoyez `0`, ou omettez-le, quand votre code s’exécute avant que la réponse existe. |

Une requête transporte jusqu’à 500 événements et 256 Ko au plus. A7s répond `202` en indiquant ce qu’il a conservé, par exemple `{"accepted": 3, "dropped": 0}`. Au-delà de 600 requêtes par minute pour un même site, d’où qu’elles viennent, la réponse est `429`, avec un en-tête `Retry-After` ; un serveur dont l’adresse est partagée avec d’autres clients (un Cloudflare Worker, une fonction serverless) a donc son propre quota. Une requête avec une clé secrète erronée reçoit `401`, et `429` dès qu’une même adresse en envoie plus de 60 en une minute.

La même adresse reçoit aussi les paiements, les renouvellements et les remboursements, dans la même requête si vous le souhaitez ; voir [Revenus](/fr/docs/revenue).

A7s détermine la nature de chaque client : robot d’exploration IA, assistant IA qui lit une page en direct, agent IA ou autre robot. Les requêtes qui s’avèrent provenir d’humains sont écartées, puisque le script compte déjà les humains. L’adresse IP aide à distinguer les clients et n’est pas conservée.

## La clé secrète

L’en-tête `Authorization` transporte la clé secrète du site, qui commence par `a7s_sk_`. A7s l’affiche une seule fois, quand vous ajoutez le site. Vous pouvez en générer une nouvelle dans les paramètres du site, ce qui désactive l’ancienne. Conservez-la dans une variable d’environnement (les exemples lisent `A7S_SECRET_KEY`), jamais dans du code exécuté par le navigateur ni dans votre dépôt.

## Ce qu’envoient les exemples

Tous les exemples ci-dessous utilisent les deux mêmes motifs. `AUTOMATED` reconnaît les user agents qui valent la peine d’être envoyés, et aucun navigateur ordinaire ; A7s classe ce qui arrive avec sa propre liste, plus longue. `ASSET` ignore les images, les scripts et les feuilles de style, mais pas `robots.txt`, les sitemaps ni `llms.txt`, que lisent les robots d’exploration IA.

Chaque exemple envoie une fois la requête traitée, abandonne au bout de cinq secondes et ignore les erreurs : un A7s lent ou injoignable ne ralentit donc jamais votre site et ne le casse pas.

## Next.js

Dans `proxy.ts`, à la racine du projet. Avant Next.js 16, le fichier s’appelle `middleware.ts` et la fonction `middleware`.

```ts
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const key = process.env.A7S_SECRET_KEY;
  const ua = request.headers.get('user-agent') ?? '';
  if (key && AUTOMATED.test(ua) && !ASSET.test(request.nextUrl.pathname)) {
    event.waitUntil(
      fetch('https://a7s.ai/api/collect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events: [
            {
              t: Math.floor(Date.now() / 1000),
              u: request.url,
              ua,
              // Sur Vercel, la première adresse est celle du client. Derrière
              // un autre proxy, utilisez l'en-tête que ce proxy définit.
              ip: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '',
              r: request.headers.get('referer') ?? '',
              st: 0, // la page n'a pas encore été rendue
            },
          ],
        }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => {})
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
```

## Express

```js
// a7s.js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export function a7s(key = process.env.A7S_SECRET_KEY) {
  return (req, res, next) => {
    const ua = req.get('user-agent') ?? '';
    if (key && AUTOMATED.test(ua) && !ASSET.test(req.path)) {
      const t = Math.floor(Date.now() / 1000);
      res.on('finish', () => {
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            events: [
              {
                t,
                u: `${req.protocol}://${req.get('host')}${req.originalUrl}`,
                ua,
                ip: req.ip ?? '',
                r: req.get('referer') ?? '',
                st: res.statusCode,
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        }).catch(() => {});
      });
    }
    next();
  };
}
```

```js
// app.js
import express from 'express';
import { a7s } from './a7s.js';

const app = express();
app.set('trust proxy', 1); // derrière un seul proxy, pour que req.ip soit l'adresse du client
app.use(a7s());
```

## Hono

Fonctionne sur Node.js, Bun, Deno et Cloudflare Workers.

```ts
import type { MiddlewareHandler } from 'hono';
import { env } from 'hono/adapter';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export const a7s = (): MiddlewareHandler => async (c, next) => {
  await next();
  const key = env<{ A7S_SECRET_KEY?: string }>(c).A7S_SECRET_KEY;
  const ua = c.req.header('user-agent') ?? '';
  if (!key || !AUTOMATED.test(ua) || ASSET.test(c.req.path)) return;
  const sent = fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      events: [
        {
          t: Math.floor(Date.now() / 1000),
          u: c.req.url,
          ua,
          ip:
            c.req.header('cf-connecting-ip') ??
            c.req.header('x-forwarded-for')?.split(',')[0]?.trim() ??
            '',
          r: c.req.header('referer') ?? '',
          st: c.res.status,
        },
      ],
    }),
    signal: AbortSignal.timeout(5000),
  }).catch(() => {});
  try {
    c.executionCtx.waitUntil(sent); // Cloudflare Workers
  } catch {
    // Node.js, Bun et Deno n'ont pas de contexte d'exécution ; la requête se termine d'elle-même.
  }
};
```

```ts
const app = new Hono();
app.use(a7s());
```

## Cloudflare Worker

Un Worker placé sur une route devant votre site (par exemple `example.com/*`) transmet chaque requête à votre origine et signale les requêtes automatisées. Si votre site est lui-même un Worker, ajoutez les mêmes lignes à son gestionnaire `fetch`.

```js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request);
    const ua = request.headers.get('user-agent') ?? '';
    const { pathname } = new URL(request.url);
    if (env.A7S_SECRET_KEY && AUTOMATED.test(ua) && !ASSET.test(pathname)) {
      ctx.waitUntil(
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.A7S_SECRET_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            events: [
              {
                t: Math.floor(Date.now() / 1000),
                u: request.url,
                ua,
                ip: request.headers.get('cf-connecting-ip') ?? '',
                r: request.headers.get('referer') ?? '',
                st: response.status,
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        }).catch(() => {})
      );
    }
    return response;
  },
};
```

Enregistrez la clé comme secret du Worker, par exemple avec `wrangler secret put A7S_SECRET_KEY`.

## Vérifier

Après le déploiement, demandez une page avec le user agent d’un robot d’exploration :

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Ouvrez ensuite le tableau de bord du site et passez sur IA : la requête y figure.
