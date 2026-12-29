---
title: Das Skript-Tag
description: Das Skript-Tag, Datenschutzoptionen, eigene Ereignisse und die Funktion a7s().
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

Die zweite Zeile ist das Tag: Setzen Sie es auf jeder Seite, die gezählt werden soll, in den `<head>`. Mit `defer` rendert der Browser zuerst die Seite. Die erste Zeile, ein Platzhalter, ist optional. Sie merkt sich die Aufrufe von `a7s()`, die Ihr Code ausführt, bevor das Skript geladen ist, und das Skript sendet sie nach seinem ersten Seitenaufruf.

**Fügen Sie diesem Tag kein `integrity`-Attribut hinzu.** Damit vergleicht der Browser die Datei mit einer festen Prüfsumme. Nach unserem nächsten Update würde er das Skript ablehnen, und es kämen keine Daten mehr an.

[URL-Datenschutz](/de/docs/privacy-options) · Mit dem Datenschutzskript filtert der Browser URLs vor dem Versand. Ersetzen Sie das bisherige Tag und behalten Sie Einwilligungsregeln und Proxy-Einstellungen bei.

**[Traffic-Qualität](/de/docs/traffic-quality)** · Mit `a7s-quality-privacy.js` vergleichst du Besuche mit und ohne vertrauenswürdige Eingabe. Der erste Seitenaufruf bleibt erhalten. Ersetze das bisherige Tag.

## Was es tut

- Es sendet einen Seitenaufruf, wenn eine Seite lädt, und erneut, wenn sich der Pfad über die History API des Browsers ändert, wie es Single-Page-Apps tun. Ein neuer Query-String oder ein `#` auf demselben Pfad gilt nicht als neue Seite (es sei denn, Sie aktivieren ausdrücklich `data-hash-routing`). Eine vom Browser vorab gerenderte Seite zählt erst, sobald jemand sie ansieht.
- Es speichert eine zufällige Kennung im Local Storage des Browsers, damit ein wiederkehrender Besucher einmal gezählt wird. [Datenschutzoptionen](/de/docs/privacy-options) erklärt dies und wie Sie es abschalten.
- Kann ein Ereignis nicht zugestellt werden, sendet es dieses erneut und zählt es einmal. Was es bis dahin aufbewahrt, erklären die [Datenschutzoptionen](/de/docs/privacy-options).
- Es definiert `a7s()` für Ihre eigenen Ereignisse, für Zahlungen und für die Besucher-ID.
- Es sendet nichts von `localhost`, `127.0.0.1` und anderen lokalen Adressen, es sei denn, das Tag enthält `data-debug`.

Ereignisse können Seitenadresse, Verweisadresse, Fensterbreite, Automatisierungssignale und eine Besucher-ID enthalten. Filterregeln und Beispiele finden Sie unter [URL-Datenschutz](/de/docs/privacy-options).

## Attribute

| Attribut | Bedeutung |
| --- | --- |
| `data-site` | Der Website-Schlüssel. Pflichtangabe. |
| `data-url-privacy` | Nur für Datenschutzskripte. `standard` behält zugelassene Kampagnenfelder bei. `strict` entfernt alle Abfrageparameter und die Verweisadresse. |
| `data-utm-allowlist` | Kommagetrennte Auswahl aus fünf UTM-Namen. Ein leerer Wert entfernt alle UTM-Felder. Anzeigenklick-Markierungen bleiben im Standardmodus erhalten. |
| `data-referrer` | `origin` (Vorgabe im Standardmodus) oder `none`. Der strenge Modus entfernt die Verweisadresse immer. |
| `data-mask-paths` | Maskiert Pfadsegmente mit Mustern wie `/orders/:id,/users/:name`. |
| `data-before-send` | Name einer synchronen Funktion auf `window`, etwa `filterA7s`. Mit `null` als Rückgabe wird das Ereignis übersprungen. |
| `referrerpolicy` | Setzen Sie `no-referrer` am Skript, auch bei einem eigenen Proxy. |
| `data-cookieless` | Nichts im Browser speichern. Verwenden Sie es zusammen mit der Website-Einstellung „Cookielos“; siehe [Datenschutzoptionen](/de/docs/privacy-options). |
| `data-debug` | Auch von `localhost` senden und jedes Ereignis in der Browser-Konsole protokollieren. |
| `data-api` | Ereignisse stattdessen an diese Adresse senden, für einen Proxy auf Ihrer eigenen Domain. Siehe unten. |
| `data-outbound-links` | Erfasst Klicks auf externe `http(s)`-Links automatisch als `outbound` mit `{ url }`. |
| `data-file-downloads` | Erfasst Klicks auf gängige herunterladbare Dateien (PDF, ZIP, CSV, DMG usw.) automatisch als `file_download` mit `{ url }`. |
| `data-scroll-depth` | Sendet beim Verlassen oder Navigieren einmalig ein sichtbarkeitsgesteuertes `engagement`-Ereignis (`{ scroll_depth, engagement_time_ms }`). Wird aus der Absprungrate ausgeschlossen. |
| `data-hash-routing` | Zählt `#`-Hash-Navigationswechsel als Seitenaufrufe (für Hash-basierte SPAs). |
| `data-form-submissions` | Erfasst native `<form>`-Übermittlungen automatisch als `form_submit` mit `{ form }` (über `data-a7s-form`, `id`, `name` oder Pfad). |

Sie können Klicks auch ohne JavaScript direkt im HTML über `data-a7s-event="signup"` erfassen (mit optionalen `data-a7s-prop-<key>="value"`-Attributen) — oder bestehende Klassen wie `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` weiterverwenden, bei denen `+` zu einem Leerzeichen wird.

## Die Funktion a7s()

```js
a7s('signup');                                                          // ein eigenes Ereignis
a7s('signup', { plan: 'pro' });                                         // mit Eigenschaften
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // eine Zahlung
a7s('visitor');                                                         // die Besucher-ID dieses Browsers
a7s('visitor', (id) => {});                                             // nur bei geladenem Skript
```

[Eigene Ereignisse](/de/docs/custom-events) und [Umsatz](/de/docs/revenue) beschreiben diese Aufrufe.

Ohne den Platzhalter existiert `a7s` erst, wenn das Skript ausgeführt wurde. Rufen Sie es dann nach dem `load`-Ereignis der Seite als `window.a7s?.()` auf, damit nichts fehlschlägt, wenn ein Content-Blocker das Skript gestoppt hat:

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

In TypeScript deklarieren Sie die Funktion einmal, zum Beispiel in `a7s.d.ts`:

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null | undefined;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Warum kommen plötzlich keine Daten mehr an?

Öffnen Sie Ihre Website und sehen Sie in die Konsole des Browsers. Steht dort, dass das A7s-Skript wegen seines `integrity`-Attributs blockiert wurde, enthält das Tag die Prüfsumme einer älteren Version. Coding-Agenten fügen sie manchmal hinzu.

1. Suchen Sie das A7s-Tag in Ihrem HTML oder in dem Code, der es einfügt.
2. Löschen Sie nur den Teil `integrity="…"`. Alles andere bleibt, wie es ist.
3. Stellen Sie die Website neu bereit. Neue Besuche kommen sofort an.

Besuche aus der Zwischenzeit wurden nie gesendet und lassen sich nicht wiederherstellen.

Zeigt die Konsole keine solche Meldung, prüfen Sie, ob das Tag noch auf der Seite ist. Bei einem neuen Design oder einer neuen Vorlage geht es oft verloren.

## Ihre eigenen Besuche

Damit Ihre eigenen Besuche nicht in den Zahlen erscheinen, öffnen Sie Ihre Website, dann die Konsole des Browsers, und führen Sie Folgendes aus:

```js
localStorage.setItem('a7s_ignore', 'true');
```

Ab dann sendet dieser Browser nichts mehr für diese Website. Entfernen Sie den Eintrag, um wieder gezählt zu werden.

A7s hat keine Website-Einstellung zum Ausschließen von IP-Adressen oder angemeldeten Nutzern. Um Ihr Team oder angemeldete Nutzer geräteübergreifend auszuschließen:

- **WordPress:** Nutzen Sie das getestete Snippet in der [WordPress-Anleitung](/de/docs/wordpress), um das Tag für angemeldete Nutzer, Vorschauen und Feeds wegzulassen.
- **Andere serverseitige Frameworks** (z. B. Rails, Django, Laravel oder Next.js SSR): Geben Sie das A7s-`<script>`-Tag in Ihrem Layout für angemeldete Nutzer serverseitig gar nicht erst aus.
- **Clientseitige Filterung:** Verwenden Sie `data-before-send` unter [Datenschutzoptionen](/de/docs/privacy-options), um für auszuschließende Besuche `null` zurückzugeben (definieren Sie die Funktion auf jeder Seite).

Weitere Hinweise zu Ausschlüssen und zur Prüfung finden Sie unter [Vergleich mit anderen Tools](/de/docs/comparing-numbers).

## Ein Proxy auf Ihrer eigenen Domain

Für die meisten Websites geht es einfacher, mit einem DNS-Eintrag und ohne Server: [A7s über Ihre eigene Domain laden](/de/docs/own-domain). Einen Proxy brauchen Sie, wenn Sie keine DNS-Einträge anlegen können oder Anfragen auf demselben Hostnamen bleiben müssen.

Manche Content-Blocker stoppen Anfragen an Drittanbieter-Analysedomains. Wenn Sie Skript und Event-Endpunkt über Ihre eigene Domain ausliefern möchten, richten Sie das Tag auf Ihre Proxy-Pfade aus:

```html
<script defer data-site="SITE_KEY" data-api="/api/event" data-url-privacy="standard" referrerpolicy="no-referrer" src="/js/a7s-privacy.js"></script>
```

### Vertrauenswürdiger First-Party-Proxy (empfohlen)

Erzeugen Sie unter **Website-Einstellungen → First-Party-Proxy** (`#proxy-token`) ein eigenes Proxy-Token für die Website. Das Klartext-Token (`a7s_px_...`) wird beim Erstellen oder Rotieren **nur einmal** angezeigt. Bewahren Sie es ausschließlich in serverseitigen Umgebungsvariablen oder einer geschützten Secret-Datei auf — niemals im Browser-Code.

Ihr Proxy leitet `POST /api/event` mit unverändertem Body, dem `User-Agent`-Header des Besuchers und den folgenden Headern an `https://a7s.ai/api/event` weiter:

| Header | Anforderung | Beschreibung |
| --- | --- | --- |
| `X-A7s-Proxy-Token` | Erforderlich (Einzelwert) | Das serverseitige Proxy-Token Ihrer Website (`a7s_px_...`). |
| `X-A7s-Client-IP` | Erforderlich bei gültigem Token (Einzelwert) | Öffentliche Unicast-IP-Adresse des echten Besuchers. Fehlende, mehrwertige oder private/reservierte IPs liefern `400 Bad Request`, statt auf die IP Ihres Proxys zurückzufallen. |
| `X-A7s-Country` | Optional (Einzelwert) | ISO-3166-1-Alpha-2-Ländercode (z. B. `US`, `DE`, `JP`). |
| `X-A7s-Region`, `X-A7s-City` | Optional (Einzelwert) | Region und Stadt aus Ihrer vertrauenswürdigen Edge-Schicht. Muss sichtbares ASCII oder einfach UTF-8-prozentkodiert ohne unkodierte Kommas sein. |

- **Präzise lokale Geolokalisierung ohne externe IP-Abfragen:** Wenn Ihr Proxy gültige Geo-Header mitsendet, übernimmt A7s diese vorrangig. Fehlen Geo-Header — oder wird nur `X-A7s-Country` geliefert und Region/Stadt werden innerhalb desselben Landes ergänzt — bestimmt A7s Land, Region und Stadt serverseitig über die integrierte **DB-IP City Lite**-Datenbank (CC BY 4.0, [db-ip.com](https://db-ip.com)) anhand von `X-A7s-Client-IP`. A7s sendet Besucher-IP-Adressen niemals an externe Geolokalisierungs-APIs.
- **Rotation, Widerruf und Geltungsbereich:** Das Rotieren oder Widerrufen eines Proxy-Tokens wird innerhalb von **höchstens 60 Sekunden** wirksam. Der vertrauenswürdige Proxy-Modus gilt ausschließlich für **neue Ereignisse** ab Aktivierung und verändert keine historischen Daten.
- **Abwärtskompatibilität für Proxys ohne Token:** Bisherige Proxys ohne `X-A7s-Proxy-Token` funktionieren weiterhin, aber A7s sieht dabei nur die IP-Adresse Ihres Proxys (Ratenlimits pro Adresse werden von allen Besuchern geteilt, eine besucherbezogene Geolokalisierung ist nicht möglich, und im cookielosen Modus werden Besucher mit gleichem `User-Agent` zusammengeführt). Details finden Sie unter [Datenschutzoptionen](/de/docs/privacy-options).

### Produktionsreife Proxy-Vorlagen

Nutzen Sie eine der folgenden produktionsreifen Vorlagen. Keine davon enthält Klartext-Tokens; hinterlegen Sie das Token stets in einer geschützten Secret-Datei oder als serverseitige Umgebungsvariable.

#### Nginx

Wählen Sie **genau eine** IP-Quelle — Option A (`$remote_addr` bei direkt aus dem Internet erreichbarem Nginx) oder Option B (`$http_cf_connecting_ip` + `$http_cf_ipcountry` hinter Ihrer eigenen Cloudflare-Zone mit Zone-/Hostname-gebundenem AOP oder Cloudflare Tunnel, niemals global geteiltem AOP). Setzen Sie `X-A7s-Client-IP` niemals doppelt. 3xx-Weiterleitungen vom Upstream werden bewusst in `502` umgewandelt, um Token-Lecks zu verhindern.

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

Erfordert `export const runtime = 'nodejs'`. Isolieren Sie bei Self-Hosting den Next.js-Node-Listener vom direkten öffentlichen Internetzugriff (z. B. `127.0.0.1` hinter Ihrem Reverse-Proxy) und/oder erzwingen Sie `A7S_TRUSTED_PROXY_HOP_SECRET`. Ihr vorgelagerter Reverse-Proxy muss `x-trusted-client-ip` bedingungslos als Einzelwert überschreiben; fallen Sie niemals auf den ersten Eintrag von `X-Forwarded-For` zurück. Verwendet einen nicht blockierenden 8-KB-Body-Reader (`readBoundedBody`).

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

Belassen Sie `compatibility_date >= "2026-11-17"` und `compatibility_flags = ["enable_request_signal"]` in `wrangler.toml`, damit Client-Abbrüche sauber an den Upstream weitergegeben werden. Setzen Sie das Secret per `wrangler secret put A7S_PROXY_TOKEN` und lassen Sie Cloudflare Pseudo IPv4 „Overwrite headers“ deaktiviert.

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

Belassen Sie `supportsCancellation: true` in `vercel.json` und hinterlegen Sie `A7S_PROXY_TOKEN` als verschlüsselte Vercel-Umgebungsvariable. Verwenden Sie diese Vorlage nur bei direktem Internetzugang auf Vercel (hinter einer Cloudflare-Orange-Cloud nutzen Sie stattdessen die Cloudflare-Worker-Vorlage). Leitet Einzelwert-`x-real-ip` und `x-vercel-ip-country` weiter; Region und Stadt ergänzt A7s über DB-IP City Lite.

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

## Welche Ereignisse behalten werden

Ein Ereignis wird nur gespeichert, wenn die Seite zur Website gehört: zu ihrer primären Domain, zu einer ihrer Subdomains oder zu einer konfigurierten **Alias-Domain** (einstellbar unter Website-Einstellungen → Allgemein). Kopien Ihres Tags auf fremden Domains zählen nichts.

Browser mit Content-Blockern können das Skript stoppen, sodass diese Besuche nicht gezählt werden. Die [serverseitige Erfassung](/de/docs/server-side) und die [Cloudflare-Integration](/de/docs/integrations#cloudflare) sind von Blockern nicht betroffen und erfassen automatisierte KI-Crawler sowie verifizierte Server-Ereignisse zuverlässig.
