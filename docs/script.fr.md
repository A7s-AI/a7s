---
title: La balise script
description: La balise du script, les options de confidentialité, les événements personnalisés et la fonction a7s().
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

La deuxième ligne est la balise : placez-la dans le `<head>` de chaque page que vous voulez compter. Avec `defer`, le navigateur affiche d’abord la page. La première ligne, une amorce, est facultative. Elle conserve les appels à `a7s()` que votre code effectue avant le chargement du script, et le script les envoie après sa première page vue.

**N’ajoutez pas d’attribut `integrity` à cette balise.** Le navigateur compare alors le fichier à une empreinte fixe : après notre prochaine mise à jour, il refuserait le script et vos données s’arrêteraient.

[Confidentialité des URL](/fr/docs/privacy-options) · Utilisez le script de confidentialité pour filtrer les URL dans le navigateur avant l’envoi. Remplacez la balise existante et conservez les contrôles de consentement et la configuration du proxy.

**[Qualité du trafic](/fr/docs/traffic-quality)** · Avec `a7s-quality-privacy.js`, comparez les visites avec ou sans interaction de confiance en conservant la première page vue. Remplacez la balise existante.

## Ce qu’il fait

- Il envoie une page vue au chargement d’une page, puis à chaque changement de chemin effectué via l’API History du navigateur, comme le font les applications monopages. Une nouvelle chaîne de requête ou un nouveau `#` sur le même chemin ne constitue pas une nouvelle page (sauf si vous activez `data-hash-routing`). Une page prérendue par le navigateur n’est comptée qu’au moment où quelqu’un la regarde.
- Il conserve un identifiant aléatoire dans le stockage local du navigateur, pour qu’un visiteur qui revient ne soit compté qu’une fois. [Options de confidentialité](/fr/docs/privacy-options) explique son rôle et comment le désactiver.
- Si un événement ne peut pas être transmis, il le renvoie et ne le compte qu’une fois. [Options de confidentialité](/fr/docs/privacy-options) explique ce qu’il conserve entre-temps.
- Il définit `a7s()` pour vos propres événements, pour les paiements et pour l’identifiant de visiteur.
- Il n’envoie rien depuis `localhost`, `127.0.0.1` ni les autres adresses locales, sauf si la balise porte `data-debug`.

Les événements peuvent inclure l’URL de la page, le référent, la largeur de la fenêtre, des signaux d’automatisation et un identifiant de visiteur. Consultez les règles et exemples dans [Confidentialité des URL](/fr/docs/privacy-options).

## Attributs

| Attribut | Signification |
| --- | --- |
| `data-site` | La clé du site. Obligatoire. |
| `data-url-privacy` | Réservé aux scripts de confidentialité. `standard` conserve les champs de campagne autorisés. `strict` retire tous les paramètres de requête et le référent. |
| `data-utm-allowlist` | Choix parmi cinq noms UTM séparés par des virgules. Une valeur vide retire tous les UTM. Les indicateurs de clic publicitaire restent en mode standard. |
| `data-referrer` | `origin` (par défaut en mode standard) ou `none`. Le mode strict omet toujours le référent. |
| `data-mask-paths` | Masque des segments de chemin avec des motifs tels que `/orders/:id,/users/:name`. |
| `data-before-send` | Nom d’une fonction synchrone de `window`, par exemple `filterA7s`. Renvoyez `null` pour ignorer un événement. |
| `referrerpolicy` | Utilisez `no-referrer` sur la balise du script, même avec votre propre proxy. |
| `data-cookieless` | Ne rien conserver dans le navigateur. À utiliser avec le réglage Sans cookie du site ; voir [Options de confidentialité](/fr/docs/privacy-options). |
| `data-debug` | Envoyer aussi depuis `localhost`, et afficher chaque événement dans la console du navigateur. |
| `data-api` | Envoyer les événements à cette adresse plutôt qu’à A7s, pour un proxy sur votre propre domaine. Voir plus bas. |
| `data-outbound-links` | Enregistre automatiquement les clics sur les liens externes `http(s)` en tant qu’événement `outbound` avec `{ url }`. |
| `data-file-downloads` | Enregistre automatiquement les clics sur les liens de fichiers téléchargeables courants (PDF, ZIP, CSV, DMG, etc.) en tant que `file_download` avec `{ url }`. |
| `data-scroll-depth` | Envoie un événement `engagement` conditionné à la visibilité (`{ scroll_depth, engagement_time_ms }`) lorsque le visiteur quitte la page ou change de vue. Exclu du calcul du taux de rebond. |
| `data-hash-routing` | Compte les changements d’ancre `#` comme des pages vues (pour les applications monopages routées par hash). |
| `data-form-submissions` | Enregistre automatiquement les soumissions de `<form>` natifs en tant que `form_submit` avec `{ form }` (en utilisant `data-a7s-form`, `id`, `name` ou le chemin). |

Vous pouvez aussi suivre des clics directement en HTML sans écrire de JavaScript grâce à `data-a7s-event="signup"` (avec les attributs facultatifs `data-a7s-prop-<key>="value"`) — ou via des classes existantes `class="plausible-event-name=Signup plausible-event-prop-plan=pro"`, où `+` devient un espace.

## La fonction a7s()

```js
a7s('signup');                                                          // un événement personnalisé
a7s('signup', { plan: 'pro' });                                         // avec des propriétés
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // un paiement
a7s('visitor');                                                         // l'identifiant de visiteur de ce navigateur
a7s('visitor', (id) => {});                                             // appelée uniquement si le script se charge
```

[Événements personnalisés](/fr/docs/custom-events) et [Revenus](/fr/docs/revenue) décrivent ces appels.

Sans l’amorce, `a7s` n’existe qu’une fois le script exécuté. Appelez alors la fonction sous la forme `window.a7s?.()`, après l’événement `load` de la page, pour que rien n’échoue si un bloqueur de contenu a arrêté le script :

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

En TypeScript, déclarez-la une fois, par exemple dans `a7s.d.ts` :

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null | undefined;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Pourquoi mes données se sont-elles soudain arrêtées ?

Ouvrez votre site et regardez la console du navigateur. Si elle indique que le script A7s a été bloqué à cause de son attribut `integrity`, la balise contient l’empreinte d’une ancienne version du script. Les agents de code en ajoutent parfois une.

1. Trouvez la balise A7s, dans votre HTML ou dans le code qui l’insère.
2. Supprimez uniquement la partie `integrity="…"`. Ne touchez à rien d’autre.
3. Redéployez. Les nouvelles visites arrivent aussitôt.

Les visites de cette période n’ont jamais été envoyées et ne peuvent pas être récupérées.

Si la console n’affiche pas ce message, vérifiez que la balise est toujours sur la page. Une refonte ou un nouveau modèle la fait souvent disparaître.

## Vos propres visites

Pour exclure vos propres visites des chiffres, ouvrez votre site, puis la console du navigateur, et exécutez :

```js
localStorage.setItem('a7s_ignore', 'true');
```

Dès lors, ce navigateur n’envoie plus rien pour le site. Supprimez l’entrée pour être de nouveau compté.

A7s ne dispose pas de réglage par site pour exclure des adresses IP ou les utilisateurs connectés. Pour exclure votre équipe ou les utilisateurs connectés sur tous les appareils :

- **WordPress :** utilisez l’extrait testé du [guide WordPress](/fr/docs/wordpress) pour ne pas afficher la balise aux utilisateurs connectés, ni sur les aperçus et les flux.
- **Autres frameworks rendus côté serveur** (comme Rails, Django, Laravel ou Next.js SSR) : n’émettez tout simplement pas la balise `<script>` A7s dans votre gabarit pour les utilisateurs connectés.
- **Filtrage côté navigateur :** utilisez `data-before-send` dans [Options de confidentialité](/fr/docs/privacy-options) pour renvoyer `null` pour les visites à exclure (définissez la fonction sur chaque page).

Voir [Comparer avec d'autres outils](/fr/docs/comparing-numbers) pour tous les détails sur les exclusions et leur vérification.

## Un proxy sur votre propre domaine

Pour la plupart des sites, il existe plus simple, avec un enregistrement DNS et sans serveur : [Charger A7s depuis votre propre domaine](/fr/docs/own-domain). Utilisez un proxy si vous ne pouvez pas ajouter d’enregistrement DNS ou si les requêtes doivent rester sur le même hôte.

Certains bloqueurs de contenu arrêtent les requêtes adressées directement aux domaines d’analyse tiers. Pour servir à la fois le script et le point de collecte depuis votre propre origine, pointez la balise vers les chemins de votre proxy :

```html
<script defer data-site="SITE_KEY" data-api="/api/event" data-url-privacy="standard" referrerpolicy="no-referrer" src="/js/a7s-privacy.js"></script>
```

### Proxy propriétaire de confiance (recommandé)

Générez un jeton de proxy dédié par site dans **Paramètres du site → Proxy propriétaire** (`#proxy-token`). Le jeton en clair (`a7s_px_...`) n’est affiché **qu’une seule fois** lors de sa création ou rotation. Conservez-le exclusivement dans des variables d’environnement côté serveur ou un fichier secret à accès restreint — ne l’exposez jamais dans le code exécuté par le navigateur.

Votre proxy transmet `POST /api/event` vers `https://a7s.ai/api/event` avec le corps intact, l’en-tête `User-Agent` du visiteur et les en-têtes ci-dessous :

| En-tête | Exigence | Description |
| --- | --- | --- |
| `X-A7s-Proxy-Token` | Obligatoire (valeur unique) | Le jeton de proxy côté serveur de votre site (`a7s_px_...`). |
| `X-A7s-Client-IP` | Obligatoire avec un jeton valide (valeur unique) | Adresse IP publique unicast réelle du visiteur. Une valeur absente, multiple ou privée/réservée renvoie `400 Bad Request` au lieu de se rabattre sur l’IP du proxy. |
| `X-A7s-Country` | Facultatif (valeur unique) | Code pays ISO 3166-1 alpha-2 (par exemple `US`, `DE`, `JP`). |
| `X-A7s-Region`, `X-A7s-City` | Facultatif (valeur unique) | Région et ville fournies par votre couche périphérique de confiance. Doit être en ASCII visible ou encodé une seule fois en pourcentage UTF-8, sans virgule brute. |

- **Géolocalisation locale précise sans appel d’API externe :** Si votre proxy transmet des en-têtes géographiques valides, A7s les utilise en priorité. En leur absence — ou si seul `X-A7s-Country` est fourni et que région/ville doivent être complétées dans le même pays — A7s détermine le pays, la région et la ville à partir de `X-A7s-Client-IP` grâce à la base locale intégrée **DB-IP City Lite** (CC BY 4.0, [db-ip.com](https://db-ip.com)). A7s n’envoie jamais les adresses IP des visiteurs à des API tierces de géolocalisation.
- **Rotation, révocation et portée :** La rotation ou la révocation d’un jeton prend effet en **60 secondes au maximum**. Ce mode s’applique uniquement aux **nouveaux événements** collectés par la suite et ne réécrit pas l’historique.
- **Rétrocompatibilité des anciens proxys sans jeton :** Les proxys existants sans `X-A7s-Proxy-Token` continuent de fonctionner, mais A7s ne voit alors que l’adresse IP du proxy (les limites par adresse sont partagées entre tous les visiteurs, la géolocalisation par visiteur n’est pas résolue et le mode sans cookie fusionne les visiteurs partageant le même `User-Agent`). Consultez [Options de confidentialité](/fr/docs/privacy-options) pour l’ensemble des garanties.

### Modèles de proxy prêts pour la production

Utilisez l’un des modèles prêts pour la production ci-dessous. Aucun ne contient de jeton en clair dans le code ; injectez toujours le jeton via un fichier restreint ou un secret côté serveur.

#### Nginx

Choisissez **exactement une** source d’IP : Option A (`$remote_addr` pour un Nginx exposé directement sur Internet) ou Option B (`$http_cf_connecting_ip` + `$http_cf_ipcountry` derrière votre propre zone Cloudflare avec AOP dédié à la zone/au nom d’hôte ou Cloudflare Tunnel, jamais d’AOP global partagé). Ne définissez jamais `X-A7s-Client-IP` deux fois. Les redirections 3xx en amont sont converties en `502` afin d’éviter toute fuite du jeton.

```nginx
# /etc/nginx/conf.d/a7s-proxy.conf
# Token file (/etc/nginx/secrets/a7s-proxy-token.conf, root:nginx 0640):
#   set $a7s_proxy_token "a7s_px_your_token_here";
#
# Option B ONLY: in your `server { ... }` block, require Zone/Hostname-scoped AOP
# (NEVER global shared AOP) or isolate origin behind Cloudflare Tunnel:
#   ssl_verify_client on;
#   ssl_client_certificate /etc/nginx/certs/cf-zone-aop-ca.pem;

location @a7s_bad_gateway {
    internal;
    add_header Cache-Control "no-store" always;
    return 502;
}

location = /js/a7s-privacy.js {
    limit_except GET HEAD { deny all; }

    proxy_pass https://a7s.ai/js/a7s-privacy.js;
    proxy_http_version 1.1;
    proxy_redirect off;
    proxy_intercept_errors on;
    error_page 301 302 303 307 308 =502 @a7s_bad_gateway;
    proxy_pass_request_headers off;

    proxy_set_header Host a7s.ai;
    proxy_set_header Accept-Encoding $http_accept_encoding;
    proxy_set_header If-None-Match $http_if_none_match;
    proxy_set_header If-Modified-Since $http_if_modified_since;
    proxy_ssl_server_name on;
    proxy_ssl_verify on;
    proxy_ssl_verify_depth 2;
    proxy_ssl_trusted_certificate /etc/ssl/certs/ca-certificates.crt;

    proxy_connect_timeout 3s;
    proxy_send_timeout 5s;
    proxy_read_timeout 5s;
}

location = /api/event {
    limit_except POST { deny all; }

    include /etc/nginx/secrets/a7s-proxy-token.conf;
    if ($a7s_proxy_token = "") { return 500; }

    client_max_body_size 8k;
    client_body_buffer_size 8k;
    client_body_timeout 10s; # per-read interval; enforce total request deadline at outer LB

    proxy_pass https://a7s.ai/api/event;
    proxy_http_version 1.1;
    proxy_redirect off;
    proxy_intercept_errors on;
    error_page 301 302 303 307 308 =502 @a7s_bad_gateway;
    proxy_pass_request_headers off;

    proxy_set_header Host a7s.ai;
    proxy_set_header Content-Type $http_content_type;
    proxy_set_header User-Agent $http_user_agent;
    proxy_set_header X-A7s-Proxy-Token $a7s_proxy_token;

    # === Choose EXACTLY ONE option (mutually exclusive — never set X-A7s-Client-IP twice) ===

    # Option A — Direct Nginx (no CDN in front; A7s resolves geo via built-in DB-IP City Lite):
    proxy_set_header X-A7s-Client-IP $remote_addr;

    # Option B — Behind YOUR Cloudflare Zone with Zone/Hostname-scoped AOP or Cloudflare Tunnel
    #            (Pseudo IPv4 Overwrite disabled; Region/City filled by A7s DB-IP City Lite;
    #            NEVER forward raw $http_cf_region or $http_cf_ipcity without ASCII percent-encoding):
    # proxy_set_header X-A7s-Client-IP $http_cf_connecting_ip;
    # proxy_set_header X-A7s-Country   $http_cf_ipcountry;
    proxy_ssl_server_name on;
    proxy_ssl_verify on;
    proxy_ssl_verify_depth 2;
    proxy_ssl_trusted_certificate /etc/ssl/certs/ca-certificates.crt;

    proxy_connect_timeout 3s;
    proxy_send_timeout 5s;
    proxy_read_timeout 5s;
}
```

#### Next.js App Router

Requiert `export const runtime = 'nodejs'`. En auto-hébergement, isolez le serveur Node Next.js de l’accès public direct (par exemple `127.0.0.1` derrière votre reverse proxy) et/ou imposez `A7S_TRUSTED_PROXY_HOP_SECRET`. Votre reverse proxy frontal doit supprimer et écraser `x-trusted-client-ip` avec une valeur unique ; ne vous rabattez jamais sur la première entrée de `X-Forwarded-For`. Utilise une lecture bornée non bloquante de 8 Ko (`readBoundedBody`).

```ts
// app/js/a7s-privacy.js/route.ts
import { type NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const UPSTREAM_SCRIPT = 'https://a7s.ai/js/a7s-privacy.js';

async function proxyScript(req: NextRequest, method: 'GET' | 'HEAD') {
  const headers = new Headers();
  const inm = req.headers.get('if-none-match');
  if (inm) headers.set('if-none-match', inm);
  const ims = req.headers.get('if-modified-since');
  if (ims) headers.set('if-modified-since', ims);

  try {
    const upstream = await fetch(UPSTREAM_SCRIPT, {
      method,
      headers,
      redirect: 'manual',
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(5_000)]),
    });
    if (upstream.status === 304) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 304 });
    }
    if (upstream.status !== 200) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 502 });
    }
    const out = new Headers({
      'content-type': 'text/javascript; charset=utf-8',
      'cache-control':
        upstream.headers.get('cache-control') ??
        'public, max-age=86400, stale-while-revalidate=604800',
      'x-content-type-options': 'nosniff',
    });
    const etag = upstream.headers.get('etag');
    if (etag) out.set('etag', etag);
    if (method === 'HEAD') {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 200, headers: out });
    }
    return new NextResponse(await upstream.arrayBuffer(), {
      status: 200,
      headers: out,
    });
  } catch {
    if (req.signal.aborted) return new NextResponse(null, { status: 499 });
    return new NextResponse(null, { status: 502 });
  }
}

export const GET = (req: NextRequest) => proxyScript(req, 'GET');
export const HEAD = (req: NextRequest) => proxyScript(req, 'HEAD');
```

```ts
// app/api/event/route.ts
// Self-hosted hard prerequisites:
// 1. Isolate the Next.js Node listener from direct public internet access (firewall / 127.0.0.1)
//    and/or enforce A7S_TRUSTED_PROXY_HOP_SECRET between your reverse proxy and Next.js.
// 2. Your controlled reverse proxy must unconditionally strip and overwrite x-trusted-client-ip
//    (single value) and optional pre-encoded ASCII x-trusted-client-{country,region,city}.
//    NEVER fall back to the first entry of X-Forwarded-For.
import { type NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const UPSTREAM_EVENT = 'https://a7s.ai/api/event';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);
const VISIBLE_ASCII_NO_COMMA = /^[\x20-\x2B\x2D-\x7E]+$/;
const BAD_PERCENT_SEQ = /%(?![0-9A-Fa-f]{2})/;

const _textEncoder = new TextEncoder();

function constantTimeEqual(a: string, b: string): boolean {
  const bytesA = _textEncoder.encode(a);
  const bytesB = _textEncoder.encode(b);
  const len = Math.max(bytesA.length, bytesB.length);
  let diff = bytesA.length ^ bytesB.length;
  for (let i = 0; i < len; i++) {
    diff |= (bytesA[i] ?? 0) ^ (bytesB[i] ?? 0);
  }
  return diff === 0;
}

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

function readSingleTrustedIp(req: NextRequest): string | null {
  const name = process.env.A7S_TRUSTED_IP_HEADER || 'x-trusted-client-ip';
  const raw = req.headers.get(name)?.trim();
  if (!raw || raw.includes(',') || /\s/.test(raw)) return null;
  return raw;
}

/** Validates single pre-encoded ASCII value from trusted proxy; never re-encodes. */
function readPreEncodedAsciiHeader(
  req: NextRequest,
  name: string
): string | null | 'invalid' {
  const raw = req.headers.get(name);
  if (raw === null) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!VISIBLE_ASCII_NO_COMMA.test(trimmed) || BAD_PERCENT_SEQ.test(trimmed)) {
    return 'invalid';
  }
  return trimmed;
}

export async function POST(req: NextRequest) {
  const token = process.env.A7S_PROXY_TOKEN?.trim();
  if (!token) {
    return NextResponse.json(
      { error: 'Proxy token not configured' },
      { status: 500 }
    );
  }
  const hopSecret = process.env.A7S_TRUSTED_PROXY_HOP_SECRET?.trim();
  if (hopSecret) {
    const provided = req.headers.get('x-trusted-proxy-secret') ?? '';
    if (!constantTimeEqual(provided, hopSecret)) {
      return NextResponse.json(
        { error: 'Untrusted direct access' },
        { status: 403 }
      );
    }
  }
  const clientIp = readSingleTrustedIp(req);
  if (!clientIp) {
    return NextResponse.json(
      { error: 'Trusted single client IP unavailable' },
      { status: 400 }
    );
  }

  const headers = new Headers({
    'content-type':
      req.headers.get('content-type') || 'text/plain; charset=utf-8',
    'user-agent': req.headers.get('user-agent') || '',
    'x-a7s-proxy-token': token,
    'x-a7s-client-ip': clientIp,
  });

  if (process.env.A7S_TRUST_EDGE_GEO === 'true') {
    const country = readPreEncodedAsciiHeader(req, 'x-trusted-client-country');
    const region = readPreEncodedAsciiHeader(req, 'x-trusted-client-region');
    const city = readPreEncodedAsciiHeader(req, 'x-trusted-client-city');
    if (country === 'invalid' || region === 'invalid' || city === 'invalid') {
      return NextResponse.json(
        { error: 'Malformed trusted geo header' },
        { status: 400 }
      );
    }
    if (country) headers.set('x-a7s-country', country);
    if (region) headers.set('x-a7s-region', region);
    if (city) headers.set('x-a7s-city', city);
  }

  const bodyRes = await readBoundedBody(req, {
    maxBytes: 8 * 1024,
    timeoutMs: 10_000,
  });
  if (!bodyRes.ok) {
    if (bodyRes.reason === 'aborted') {
      return new NextResponse(null, { status: 499 });
    }
    return new NextResponse(null, { status: bodyRes.status });
  }

  try {
    const upstream = await fetch(UPSTREAM_EVENT, {
      method: 'POST',
      headers,
      body: bodyRes.bytes as unknown as BodyInit,
      redirect: 'manual',
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(5_000)]),
    });
    if (!FORWARDED_STATUSES.has(upstream.status)) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 502 });
    }
    const out = new Headers({ 'cache-control': 'no-store' });
    const retryAfter = upstream.headers.get('retry-after');
    if (retryAfter) out.set('retry-after', retryAfter);
    if (
      upstream.status === 202 ||
      upstream.status === 408 ||
      upstream.status === 413
    ) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: upstream.status, headers: out });
    }
    out.set('content-type', 'application/json; charset=utf-8');
    return new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: out,
    });
  } catch {
    if (req.signal.aborted) return new NextResponse(null, { status: 499 });
    return new NextResponse(null, { status: 502 });
  }
}
```

#### Cloudflare Worker

Conservez `compatibility_date >= "2026-11-17"` et `compatibility_flags = ["enable_request_signal"]` dans `wrangler.toml` pour propager les déconnexions client via `request.signal`. Injectez le secret via `wrangler secret put A7S_PROXY_TOKEN` et laissez l’option « Overwrite headers » de Cloudflare Pseudo IPv4 désactivée.

```toml
# wrangler.toml — Cloudflare Worker first-party proxy for A7s
# Inject your site proxy token via:
#   wrangler secret put A7S_PROXY_TOKEN

name = "a7s-first-party-proxy"
main = "worker.ts"
compatibility_date = "2026-11-17"
compatibility_flags = ["enable_request_signal"]

# Bind routes to your own domain, for example:
# routes = [
#   { pattern = "example.com/js/a7s-privacy.js", zone_name = "example.com" },
#   { pattern = "example.com/api/event", zone_name = "example.com" }
# ]
```

```ts
// worker.ts
// Deploy prerequisites:
// 1. Keep compatibility_date >= "2026-11-17" and compatibility_flags = ["enable_request_signal"]
//    in wrangler.toml so client disconnect cancellation propagates via request.signal.
// 2. Inject secret via: wrangler secret put A7S_PROXY_TOKEN
// 3. Keep Cloudflare Pseudo IPv4 "Overwrite headers" disabled; do not front other Zone Workers.

interface Env {
  A7S_PROXY_TOKEN?: string;
}

const UPSTREAM_ORIGIN = 'https://a7s.ai';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

function readCfString(
  cf: Record<string, unknown> | undefined,
  key: string
): string | null {
  const val = cf?.[key];
  return typeof val === 'string' && val.trim() ? val.trim() : null;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/js/a7s-privacy.js') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response(null, { status: 405 });
      }
      const headers = new Headers();
      const inm = request.headers.get('if-none-match');
      if (inm) headers.set('if-none-match', inm);
      const ims = request.headers.get('if-modified-since');
      if (ims) headers.set('if-modified-since', ims);
      try {
        const res = await fetch(`${UPSTREAM_ORIGIN}/js/a7s-privacy.js`, {
          method: request.method,
          headers,
          redirect: 'manual',
          signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
        });
        if (res.status !== 200 && res.status !== 304) {
          void res.body?.cancel().catch(() => {});
          return new Response(null, { status: 502 });
        }
        const out = new Headers({
          'content-type': 'text/javascript; charset=utf-8',
          'cache-control':
            res.headers.get('cache-control') ??
            'public, max-age=86400, stale-while-revalidate=604800',
          'x-content-type-options': 'nosniff',
        });
        const etag = res.headers.get('etag');
        if (etag) out.set('etag', etag);
        if (res.status === 304 || request.method === 'HEAD') {
          void res.body?.cancel().catch(() => {});
          return new Response(null, { status: res.status, headers: out });
        }
        return new Response(res.body, { status: 200, headers: out });
      } catch {
        if (request.signal.aborted) return new Response(null, { status: 499 });
        return new Response(null, { status: 502 });
      }
    }

    if (url.pathname === '/api/event') {
      if (request.method !== 'POST') return new Response(null, { status: 405 });
      const token = env.A7S_PROXY_TOKEN?.trim();
      if (!token) {
        return Response.json(
          { error: 'Proxy token not configured' },
          { status: 500 }
        );
      }
      const clientIp = request.headers.get('cf-connecting-ip')?.trim();
      if (!clientIp || clientIp.includes(',') || /\s/.test(clientIp)) {
        return Response.json(
          { error: 'Single CF-Connecting-IP unavailable' },
          { status: 400 }
        );
      }

      const bodyRes = await readBoundedBody(request, {
        maxBytes: 8 * 1024,
        timeoutMs: 10_000,
      });
      if (!bodyRes.ok) {
        if (bodyRes.reason === 'aborted') {
          return new Response(null, { status: 499 });
        }
        return new Response(null, { status: bodyRes.status });
      }

      const headers = new Headers({
        'content-type':
          request.headers.get('content-type') || 'text/plain; charset=utf-8',
        'user-agent': request.headers.get('user-agent') || '',
        'x-a7s-proxy-token': token,
        'x-a7s-client-ip': clientIp,
      });

      const cf = (request as Request & { cf?: Record<string, unknown> }).cf;
      const country = readCfString(cf, 'country');
      const region = readCfString(cf, 'region');
      const city = readCfString(cf, 'city');
      if (country && !country.includes(',')) {
        headers.set('x-a7s-country', country);
      }
      if (region) headers.set('x-a7s-region', encodeURIComponent(region));
      if (city) headers.set('x-a7s-city', encodeURIComponent(city));

      try {
        const upstream = await fetch(`${UPSTREAM_ORIGIN}/api/event`, {
          method: 'POST',
          headers,
          body: bodyRes.bytes as unknown as BodyInit,
          redirect: 'manual',
          signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
        });
        if (!FORWARDED_STATUSES.has(upstream.status)) {
          void upstream.body?.cancel().catch(() => {});
          return new Response(null, { status: 502 });
        }
        const out = new Headers({ 'cache-control': 'no-store' });
        const retryAfter = upstream.headers.get('retry-after');
        if (retryAfter) out.set('retry-after', retryAfter);
        if (
          upstream.status === 202 ||
          upstream.status === 408 ||
          upstream.status === 413
        ) {
          void upstream.body?.cancel().catch(() => {});
          return new Response(null, { status: upstream.status, headers: out });
        }
        out.set('content-type', 'application/json; charset=utf-8');
        return new Response(await upstream.text(), {
          status: upstream.status,
          headers: out,
        });
      } catch {
        if (request.signal.aborted) return new Response(null, { status: 499 });
        return new Response(null, { status: 502 });
      }
    }

    return fetch(request);
  },
};
```

#### Vercel

Conservez `supportsCancellation: true` dans `vercel.json` et configurez `A7S_PROXY_TOKEN` en variable d’environnement chiffrée sur Vercel. N’utilisez ce modèle que lorsque Vercel est exposé directement sur Internet (derrière le nuage orange Cloudflare, utilisez plutôt le modèle Cloudflare Worker). Transmet `x-real-ip` à valeur unique et `x-vercel-ip-country` ; A7s complète région et ville via DB-IP City Lite.

```json
{
  "functions": {
    "api/event.ts": {
      "supportsCancellation": true,
      "maxDuration": 15
    },
    "api/js/a7s.ts": {
      "supportsCancellation": true,
      "maxDuration": 10
    }
  },
  "rewrites": [
    {
      "source": "/js/a7s-privacy.js",
      "destination": "/api/js/a7s"
    }
  ]
}
```

```ts
// api/js/a7s.ts (standalone Vercel Web API Function — GET / HEAD)
const UPSTREAM_SCRIPT = 'https://a7s.ai/js/a7s-privacy.js';

async function handleScript(
  request: Request,
  method: 'GET' | 'HEAD'
): Promise<Response> {
  const headers = new Headers();
  const inm = request.headers.get('if-none-match');
  if (inm) headers.set('if-none-match', inm);
  const ims = request.headers.get('if-modified-since');
  if (ims) headers.set('if-modified-since', ims);

  try {
    const upstream = await fetch(UPSTREAM_SCRIPT, {
      method,
      headers,
      redirect: 'manual',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
    });
    if (upstream.status === 304) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 304 });
    }
    if (upstream.status !== 200) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 502 });
    }
    const out = new Headers({
      'content-type': 'text/javascript; charset=utf-8',
      'cache-control':
        upstream.headers.get('cache-control') ??
        'public, max-age=86400, stale-while-revalidate=604800',
      'x-content-type-options': 'nosniff',
    });
    const etag = upstream.headers.get('etag');
    if (etag) out.set('etag', etag);
    if (method === 'HEAD') {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 200, headers: out });
    }
    return new Response(await upstream.arrayBuffer(), {
      status: 200,
      headers: out,
    });
  } catch {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    return new Response(null, { status: 502 });
  }
}

export const GET = (request: Request) => handleScript(request, 'GET');
export const HEAD = (request: Request) => handleScript(request, 'HEAD');
```

```ts
// api/event.ts (standalone Vercel Web API Function — POST)
// Deploy prerequisites:
// 1. Only for Vercel deployments directly facing the public internet (if behind Cloudflare orange
//    cloud, use the Cloudflare Worker template instead).
// 2. Reads single-value x-real-ip ONLY (NEVER split(',').[0]).
// 3. Forwards x-vercel-ip-country ONLY; A7s built-in DB-IP City Lite fills English region/city.
const UPSTREAM_EVENT = 'https://a7s.ai/api/event';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

export async function POST(request: Request): Promise<Response> {
  const token = process.env.A7S_PROXY_TOKEN?.trim();
  if (!token) {
    return Response.json(
      { error: 'Proxy token not configured' },
      { status: 500 }
    );
  }
  const clientIp = request.headers.get('x-real-ip')?.trim();
  if (!clientIp || clientIp.includes(',') || /\s/.test(clientIp)) {
    return Response.json(
      { error: 'Single Vercel client IP unavailable' },
      { status: 400 }
    );
  }

  const bodyRes = await readBoundedBody(request, {
    maxBytes: 8 * 1024,
    timeoutMs: 10_000,
  });
  if (!bodyRes.ok) {
    if (bodyRes.reason === 'aborted') return new Response(null, { status: 499 });
    return new Response(null, { status: bodyRes.status });
  }

  const headers = new Headers({
    'content-type':
      request.headers.get('content-type') || 'text/plain; charset=utf-8',
    'user-agent': request.headers.get('user-agent') || '',
    'x-a7s-proxy-token': token,
    'x-a7s-client-ip': clientIp,
  });

  const country = request.headers.get('x-vercel-ip-country')?.trim();
  if (country && !country.includes(',') && !/\s/.test(country)) {
    headers.set('x-a7s-country', country);
  }

  try {
    const upstream = await fetch(UPSTREAM_EVENT, {
      method: 'POST',
      headers,
      body: bodyRes.bytes as unknown as BodyInit,
      redirect: 'manual',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
    });
    if (!FORWARDED_STATUSES.has(upstream.status)) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 502 });
    }
    const out = new Headers({ 'cache-control': 'no-store' });
    const retryAfter = upstream.headers.get('retry-after');
    if (retryAfter) out.set('retry-after', retryAfter);
    if (
      upstream.status === 202 ||
      upstream.status === 408 ||
      upstream.status === 413
    ) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: upstream.status, headers: out });
    }
    out.set('content-type', 'application/json; charset=utf-8');
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: out,
    });
  } catch {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    return new Response(null, { status: 502 });
  }
}
```

## Événements conservés

Un événement n’est conservé que si la page appartient au site : son domaine principal, l’un de ses sous-domaines ou tout **domaine alias** configuré (dans Paramètres du site → Général). Une copie de votre balise sur un domaine sans rapport ne compte rien.

Les navigateurs équipés d’un bloqueur de contenu peuvent arrêter le script ; ces visites ne sont alors pas comptées. La [collecte côté serveur](/fr/docs/server-side) et [l’intégration Cloudflare](/fr/docs/integrations#cloudflare) ne sont pas affectées par les bloqueurs et capturent proprement les robots d’exploration IA automatisés ainsi que les événements serveur vérifiés.
