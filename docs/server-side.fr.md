---
title: Collecte côté serveur
description: Comptez les robots d’exploration et les assistants IA qui n’exécutent jamais JavaScript, depuis votre serveur ou en périphérie du réseau.
---

[Confidentialité des URL](/fr/docs/privacy-options) · Les filtres d’URL du navigateur ne couvrent pas les requêtes du serveur. Réduisez les URL de page et de provenance avant l’envoi. Supprimez les chemins et les valeurs sensibles, y compris dans les propriétés personnalisées.

Les robots d’exploration des entreprises d’IA, et les assistants qui lisent une page en direct pour répondre à la question de quelqu’un, téléchargent votre HTML et repartent. Ils n’exécutent jamais le script A7s. Votre serveur, ou la couche placée devant lui en périphérie du réseau (edge), voit pourtant chacune de ces requêtes, et quelques lignes de code à cet endroit suffisent à les signaler à A7s.

## Fonctionnement

Votre code examine chaque requête. Quand le user agent semble automatisé ou que la requête porte un en-tête `Signature-Agent` nommant l’URL d’un agent, il envoie un court enregistrement à A7s :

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
| `sa` | En-tête `Signature-Agent` optionnel (256 caractères au plus, sans caractères de contrôle ; `signatureAgent` est aussi accepté) pour faciliter la classification des agents IA. |

Une requête transporte jusqu’à 500 événements et 256 Ko au plus. A7s répond `202` en indiquant ce qu’il a conservé, par exemple `{"accepted": 3, "dropped": 0}`. S’il écarte quelque chose, `reasons` indique pourquoi (voir [Vérifier](#vérifier)). Au-delà de 600 requêtes par minute pour un même site, d’où qu’elles viennent, la réponse est `429`, avec un en-tête `Retry-After` ; un serveur dont l’adresse est partagée avec d’autres clients (un Cloudflare Worker, une fonction serverless) a donc son propre quota. Les sites à fort trafic approchant 600 requêtes automatisées par minute peuvent regrouper jusqu’à 500 événements par requête sur un serveur persistant ou utiliser l’[intégration Cloudflare](/fr/docs/integrations#cloudflare). Une requête avec une clé secrète erronée reçoit `401`, et `429` dès qu’une même adresse en envoie plus de 60 en une minute.

La même adresse reçoit aussi les paiements, les renouvellements et les remboursements, dans la même requête si vous le souhaitez ; voir [Revenus](/fr/docs/revenue).

A7s détermine la nature de chaque client : robot d’exploration IA, assistant IA qui lit une page en direct, agent IA ou autre robot. Les requêtes qui s’avèrent provenir d’humains sont écartées, puisque le script compte déjà les humains. L’adresse IP aide à distinguer les clients et n’est pas conservée.

## La clé secrète

L’en-tête `Authorization` contient la clé secrète du site (`a7s_sk_…`). Le tableau de bord l’affiche une seule fois à l’ajout du site. MCP ne la renvoie jamais. Vérifiez d’abord l’environnement d’hébergement. Générer une clé dans les paramètres du site invalide l’ancienne. Utilisez uniquement la variable d’environnement du serveur `A7S_SECRET_KEY`. Gardez la clé hors du code client et du dépôt.

## Ce qu’envoient les exemples

Tous les exemples ci-dessous appliquent les mêmes règles. `AUTOMATED` reconnaît les user agents qui valent la peine d’être envoyés, et aucun navigateur ordinaire ; A7s classe ce qui arrive avec sa propre liste, plus longue. `SIGNATURE_AGENT` laisse également passer les requêtes dont l’en-tête `Signature-Agent` contient une URL entre guillemets (nettoyée et transmise dans `sa`), afin de ne pas manquer les agents IA qui envoient un `User-Agent` de navigateur classique. Tous les exemples ne signalent que les requêtes `GET` et `HEAD` et envoient par défaut `origin + pathname` sans paramètres de requête. `ASSET` ignore les images, les scripts et les feuilles de style, tout en conservant `robots.txt`, les sitemaps et `llms.txt`, que lisent les robots d’exploration IA. `SKIP_PATH` ignore les endpoints `/api/` et les sondes courantes des scanners de vulnérabilités, et l’exemple Next.js ignore aussi les requêtes prefetch du routeur.

Intégrez l’exemple adapté au middleware existant en conservant le routage et les contrôles d’accès. N’utilisez `waitUntil` que si l’environnement le propose. Express utilise `finish`. L’envoi se fait en arrière-plan avec un délai maximal de cinq secondes et ne retarde aucune page. Si A7s refuse un envoi, les exemples écrivent son statut et sa réponse dans votre journal.

Utilisez uniquement une IP client à valeur unique fournie par l’hébergeur ou un proxy inverse de confiance et protégée contre la falsification, et rejetez les valeurs contenant des virgules ou des espaces. Ne retombez jamais sur la première entrée de `X-Forwarded-For`. L’exemple Next.js lit l’en-tête à valeur unique `x-real-ip` défini par Vercel lorsque le site fait directement face à Internet ; si votre site est derrière le nuage orange de Cloudflare, utilisez plutôt l’exemple Cloudflare Worker ; en auto-hébergement, lisez l’en-tête à valeur unique écrasé sans condition par votre proxy inverse externe (par exemple `A7S_TRUSTED_IP_HEADER` / `x-trusted-client-ip`) au lieu de `request.ip` (voir les [modèles de proxy first-party](/fr/docs/script)). Pour Hono, fournissez une fonction qui lit l’adresse unique de confiance de votre environnement. Si l’adresse manque ou n’est pas unique, ignorez l’envoi.

## Next.js

Dans `proxy.ts`, à la racine du projet. Avant Next.js 16, le fichier s’appelle `middleware.ts` et la fonction `middleware`.

```ts
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const key = process.env.A7S_SECRET_KEY;
  const method = request.method;
  const isPrefetch =
    Boolean(request.headers.get('next-router-prefetch')) ||
    Boolean(request.headers.get('next-router-segment-prefetch')) ||
    /prefetch/i.test(request.headers.get('purpose') ?? '') ||
    /prefetch/i.test(request.headers.get('sec-purpose') ?? '');
  const { pathname } = request.nextUrl;
  // L'hôte demandé par le visiteur : si vous hébergez Next.js vous-même, nextUrl.origin peut valoir localhost ou le nom d'un conteneur.
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim();
  const ua = request.headers.get('user-agent') ?? '';
  const sa = (request.headers.get('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  // Pour Vercel exposé directement sur Internet (ne jamais utiliser x-forwarded-for.split(',')[0]).
  // Derrière le nuage orange de Cloudflare, utilisez l'exemple Cloudflare Worker ; en auto-hébergement, lisez l'en-tête unique écrasé par votre proxy.
  const ip = request.headers.get('x-real-ip')?.trim();
  const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

  if (
    key &&
    host &&
    singleIp &&
    (method === 'GET' || method === 'HEAD') &&
    !isPrefetch &&
    !ASSET.test(pathname) &&
    !SKIP_PATH.test(pathname) &&
    (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
  ) {
    event.waitUntil(
      fetch('https://a7s.ai/api/collect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events: [
            {
              t: Math.floor(Date.now() / 1000),
              u: `https://${host}${pathname}`,
              ua,
              ip: singleIp,
              r: request.headers.get('referer') ?? '',
              st: 0, // la page n'a pas encore été rendue
              ...(sa ? { sa } : {}),
            },
          ],
        }),
        signal: AbortSignal.timeout(5000),
      })
        .then(async (res) => {
          if (!res.ok) console.warn('A7s', res.status, await res.text());
        })
        .catch(() => {})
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
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export function a7s(key = process.env.A7S_SECRET_KEY) {
  return (req, res, next) => {
    const method = req.method;
    const host = req.get('host');
    const pathname = req.originalUrl.split('?')[0] || req.path;
    const ua = req.get('user-agent') ?? '';
    const sa = (req.get('signature-agent') ?? '')
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .trim()
      .slice(0, 256);
    const ip = req.ip?.trim();
    const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

    if (
      key &&
      host &&
      singleIp &&
      (method === 'GET' || method === 'HEAD') &&
      !ASSET.test(pathname) &&
      !SKIP_PATH.test(pathname) &&
      (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
    ) {
      const t = Math.floor(Date.now() / 1000);
      res.on('finish', () => {
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            events: [
              {
                t,
                u: `${req.protocol}://${host}${pathname}`,
                ua,
                ip: singleIp,
                r: req.get('referer') ?? '',
                st: res.statusCode,
                ...(sa ? { sa } : {}),
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        })
          .then(async (res) => {
            if (!res.ok) console.warn('A7s', res.status, await res.text());
          })
          .catch(() => {});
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
// app.set('trust proxy', 1); // indiquez le nombre exact de proxies de confiance (jamais `true`) pour que req.ip soit l'adresse du client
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
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export const a7s = (
  clientIp: (c: Context) => string | undefined,
): MiddlewareHandler => async (c, next) => {
  await next();
  const method = c.req.method;
  if (method !== 'GET' && method !== 'HEAD') return;
  const key = env<{ A7S_SECRET_KEY?: string }>(c).A7S_SECRET_KEY;
  if (!key) return;
  const url = new URL(c.req.url);
  if (ASSET.test(url.pathname) || SKIP_PATH.test(url.pathname)) return;
  const ua = c.req.header('user-agent') ?? '';
  const sa = (c.req.header('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  if (!AUTOMATED.test(ua) && !SIGNATURE_AGENT.test(sa)) return;
  let ip: string | undefined;
  try {
    ip = clientIp(c)?.trim();
  } catch {
    return;
  }
  if (!ip || ip.includes(',') || /\s/.test(ip)) return;
  const sent = fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      events: [
        {
          t: Math.floor(Date.now() / 1000),
          u: `${url.origin}${url.pathname}`,
          ua,
          ip,
          r: c.req.header('referer') ?? '',
          st: c.res.status,
          ...(sa ? { sa } : {}),
        },
      ],
    }),
    signal: AbortSignal.timeout(5000),
  })
    .then(async (res) => {
      if (!res.ok) console.warn('A7s', res.status, await res.text());
    })
    .catch(() => {});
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
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return response;
    const url = new URL(request.url);
    const ua = request.headers.get('user-agent') ?? '';
    const sa = (request.headers.get('signature-agent') ?? '')
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .trim()
      .slice(0, 256);
    // Gardez l'option « Overwrite headers » de Cloudflare Pseudo IPv4 désactivée afin que cf-connecting-ip reste l'IP réelle du client.
    const ip = request.headers.get('cf-connecting-ip')?.trim();
    const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

    if (
      env.A7S_SECRET_KEY &&
      singleIp &&
      !ASSET.test(url.pathname) &&
      !SKIP_PATH.test(url.pathname) &&
      (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
    ) {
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
                u: `${url.origin}${url.pathname}`,
                ua,
                ip: singleIp,
                r: request.headers.get('referer') ?? '',
                st: response.status,
                ...(sa ? { sa } : {}),
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        })
          .then(async (res) => {
            if (!res.ok) console.warn('A7s', res.status, await res.text());
          })
          .catch(() => {})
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

Elle n’y est pas ? Consultez le journal de votre serveur. Quand A7s refuse un envoi, les exemples écrivent une ligne qui commence par `A7s`, avec le statut et ce qu’il faut changer. Un `401` signifie que `A7S_SECRET_KEY` est absente, incomplète ou qu’il s’agit d’une autre clé.

Un `202` peut aussi écarter des événements. Pour le voir, écrivez la réponse une fois dans le journal pendant vos tests. `reasons` les compte, par exemple `{"accepted": 0, "dropped": 1, "reasons": {"wrong_host": 1}}` :

| Raison | Signification |
| --- | --- |
| `wrong_host` | L’hôte dans `u` n’est ni le domaine du site, ni un sous-domaine, ni un alias. Envoyez l’hôte public, ou ajoutez le domaine sous **Domaines supplémentaires (alias)** dans les paramètres du site. |
| `human_on_collect` | La requête ressemble à celle d’une personne. Le script compte déjà les personnes : c’est normal. |
| `bad_timestamp` | `t` date de plus de 7 jours ou est en avance de plus de 5 minutes. |
| `invalid` | Un champ manque ou est mal formé. |
| `paused`, `fair_use` | Votre espace de travail a atteint sa limite pour ce mois. |
| `buffer_full` | A7s n’a pas pu prendre l’événement à ce moment-là. |

Sur `/api/collect`, `localhost`, les adresses privées et les noms sans point comptent comme le domaine du site.
