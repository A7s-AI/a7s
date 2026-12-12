---
title: Collecte côté serveur
description: Comptez les robots d’exploration et les assistants IA qui n’exécutent jamais JavaScript, depuis votre serveur ou en périphérie du réseau.
---

[Confidentialité des URL](/fr/docs/privacy-options) · Les filtres d’URL du navigateur ne couvrent pas les requêtes du serveur. Réduisez les URL de page et de provenance avant l’envoi. Supprimez les chemins et les valeurs sensibles, y compris dans les propriétés personnalisées.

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

L’en-tête `Authorization` contient la clé secrète du site (`a7s_sk_…`). Le tableau de bord l’affiche une seule fois à l’ajout du site. MCP ne la renvoie jamais. Vérifiez d’abord l’environnement d’hébergement. Générer une clé dans les paramètres du site invalide l’ancienne. Utilisez uniquement la variable d’environnement du serveur `A7S_SECRET_KEY`. Gardez la clé hors du code client et du dépôt.

## Ce qu’envoient les exemples

Tous les exemples ci-dessous utilisent les deux mêmes motifs. `AUTOMATED` reconnaît les user agents qui valent la peine d’être envoyés, et aucun navigateur ordinaire ; A7s classe ce qui arrive avec sa propre liste, plus longue. `ASSET` ignore les images, les scripts et les feuilles de style, mais pas `robots.txt`, les sitemaps ni `llms.txt`, que lisent les robots d’exploration IA.

Intégrez l’exemple adapté au middleware existant en conservant le routage et les contrôles d’accès. N’utilisez `waitUntil` que si l’environnement le propose. Express utilise `finish`. L’envoi se fait en arrière-plan avec un délai maximal de cinq secondes et les erreurs sont ignorées.

Utilisez uniquement une IP client fournie par l’hébergeur ou un proxy de confiance et protégée contre la falsification. L’exemple Next.js suppose que Vercel définit `x-forwarded-for`. Adaptez cette ligne aux autres environnements sans utiliser `request.ip`. Pour Hono, fournissez une fonction qui lit l’adresse vérifiée dans votre environnement. Si elle est inconnue, ignorez l’envoi.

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
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (key && ip && AUTOMATED.test(ua) && !ASSET.test(request.nextUrl.pathname)) {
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
              ip,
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
    const ip = req.ip;
    if (key && ip && AUTOMATED.test(ua) && !ASSET.test(req.path)) {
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
                ip,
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
// app.set('trust proxy', 1); // derrière un seul proxy, pour que req.ip soit l'adresse du client
app.use(a7s());
```

## Hono

Fonctionne sur Node.js, Bun, Deno et Cloudflare Workers.

```ts
import type { Context, MiddlewareHandler } from 'hono';
import { env } from 'hono/adapter';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export const a7s = (
  clientIp: (c: Context) => string | undefined,
): MiddlewareHandler => async (c, next) => {
  await next();
  const key = env<{ A7S_SECRET_KEY?: string }>(c).A7S_SECRET_KEY;
  const ua = c.req.header('user-agent') ?? '';
  if (!key || !AUTOMATED.test(ua) || ASSET.test(c.req.path)) return;
  let ip: string | undefined;
  try {
    ip = clientIp(c);
  } catch {
    return;
  }
  if (!ip) return;
  const sent = fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      events: [
        {
          t: Math.floor(Date.now() / 1000),
          u: c.req.url,
          ua,
          ip,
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
// Cloudflare Workers
import { Hono } from 'hono';
import { a7s } from './a7s';

const app = new Hono();
app.use(a7s((c) => c.req.header('cf-connecting-ip')));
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
    const ip = request.headers.get('cf-connecting-ip');
    if (env.A7S_SECRET_KEY && ip && AUTOMATED.test(ua) && !ASSET.test(pathname)) {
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
                ip,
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
