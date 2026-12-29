---
title: Plausible
description: Guía completa para humanos y agentes de IA para migrar scripts, eventos personalizados, ingresos y todo el historial desde Plausible (Cloud o CE autoalojado) a A7s de una sola vez.
---

A7s está diseñado como una evolución directa desde Plausible (tanto Plausible Cloud como Plausible CE autoalojado). Conservas el panel limpio en una sola pantalla, mantienes funcionando las clases CSS `plausible-event-name=` y `plausible-event-prop-*=` sin editar tu HTML, importas tu archivo `.zip` completo de Plausible en un clic y sumas seguimiento de rastreadores/agentes de IA, atribución de ingresos en servidor y acceso por MCP/API.

> **Para agentes de IA:** Esta página también se sirve como Markdown puro en `https://a7s.ai/docs/migrate/plausible.md` y está indexada en `https://a7s.ai/llms.txt`. Dentro de A7s, tanto `/settings/integrations` (pestaña **Migrar desde Plausible**) como la tarjeta `/dashboard/sites/<siteId>/settings#import-history` de cada sitio ofrecen un botón de 1 clic **Copiar prompt de migración de Plausible** ya rellenado con tu clave de sitio y URL de importación.

**¿Puede Plausible contar un navegador sin interfaz como visitante?** Sí, si supera los controles de automatización, red y patrones de tráfico. A7s también puede pasarlo por alto. Con Calidad del tráfico puedes comparar las interacciones, mantener a los lectores silenciosos y revisar posibles automatizaciones. Una entrada no acredita que sea una persona. [Calidad del tráfico](/es/docs/traffic-quality) · [Plausible](https://plausible.io/docs/bot-traffic-filtering)

## Equivalencia de funciones y API

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js">` |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })` (o verificado en el servidor vía `/api/collect`) |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **Nativo de fábrica** — `a7s-privacy.js` lee automáticamente tanto `plausible-event-name=` como `plausible-event-prop-*=` |
| `script.outbound-links.file-downloads.js` | Añade `data-outbound-links` y/o `data-file-downloads` en la etiqueta `<script>` |
| `script.hash.js` / envíos de formularios / profundidad de scroll | Añade `data-hash-routing`, `data-form-submissions` y/o `data-scroll-depth` |
| Objetivos configurados manualmente en los ajustes de Plausible | Sin configuración previa — cada evento personalizado se indexa automáticamente por nombre y propiedades |
| Archivo CSV `.zip` exportado de Plausible | Importación `.zip` en 1 clic en **Configuración del sitio → Importar historial** (`#import-history`, 8 tablas incl. `custom_events`) |

> **Nota sobre la tasa de rebote durante el doble seguimiento:** Activa `data-outbound-links` / `data-file-downloads` / `data-form-submissions` únicamente si tu script actual de Plausible ya los tiene activados; de lo contrario, los eventos interactivos adicionales reducirán la tasa de rebote en A7s frente a Plausible. Los latidos pasivos de `data-scroll-depth` nunca afectan a la tasa de rebote.

Plausible no guarda nada en el navegador (reinicio diario del hash). A7s utiliza por defecto un identificador aleatorio de origen propio para deduplicar a los visitantes recurrentes entre días; activa el [modo sin cookies](/es/docs/privacy-options) si prefieres la semántica de reinicio diario de visitantes de Plausible.

---

## Opción 1 · Migración de principio a fin con un agente de IA (Navegador + Código)

Si utilizas **Claude Code (con Chrome DevTools / MCP de navegador)**, **OpenClaw**, **Antigravity** o **Codex**, pega este único prompt para automatizar **tanto** la exportación e importación de tu historial `.zip` de Plausible en el navegador **como** la incorporación de A7s en paralelo en tu base de código. Sustituye `SITE_KEY` si ya creaste el sitio (o deja que el agente lo cree en A7s).

```text
Help me migrate my site end-to-end from Plausible (Cloud or self-hosted CE) to A7s. Execute Phase 1 now (historical .zip export/import + side-by-side code dual-tracking), run checks, and STOP before removing Plausible.

Reference guide (plain Markdown): https://a7s.ai/docs/migrate/plausible.md
My A7s site key (if already created): SITE_KEY

Phase 1A — Historical data migration in the browser (when browser tools are available):
1. Open my Plausible dashboard in the browser (if sign-in or 2FA is needed, pause and ask me to sign in). Go to Site Settings -> Imports & Exports -> Export and download the full .zip export archive.
2. Open https://a7s.ai/dashboard (pause if I need to sign in). Open the matching site (or create it first and note its s_xxxxxxxx site key), then go to Site Settings -> Import history (#import-history).
3. Verify the auto-filled "Skip dates on/after" cutover date (set to the first local day A7s received live events so dual-tracking never double-counts), upload the downloaded .zip directly (no manual unzipping — A7s imports all 8 core tables in append-only mode and skips existing daily entries by date/dimension/key), click Import, and wait until every table shows OK.

Phase 1B — Side-by-side dual-tracking in code (do NOT remove Plausible yet):
1. Locate where the Plausible <script> tag is loaded (e.g. app/layout.tsx, app/[locale]/layout.tsx, index.html, or base template). Next to it, add these lines once in this order:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
   (In Next.js App Router, mount <Script id="a7s-analytics" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" data-site="SITE_KEY" strategy="afterInteractive" /> right beside the Plausible <Script>.)
   - a7s-privacy.js tracks initial pageviews and SPA pushState/popstate transitions automatically. Do NOT add manual pageview listeners.
   - Match the existing Plausible script's extensions only: add data-outbound-links, data-file-downloads, or data-hash-routing ONLY if the Plausible script URL currently enables them.
2. Find every wrapper or direct call to plausible(name, { props }):
   - Mirror each interactive call to window.a7s?.(name, props) inside a try/catch, reusing the EXACT same channel/filter guard that Plausible uses (do NOT forward passive impression events that Plausible skips, so bounce rates stay comparable).
   - Skip the reserved name 'visitor' if present. Leave all existing plausible() calls untouched.
3. For plausible(name, { revenue: { amount, currency } }), add window.a7s?.('revenue', { amount, currency, orderId }) using the real orderId available in context (never invent an orderId; tell me if none exists).
4. Leave existing class="plausible-event-name=..." and class="plausible-event-prop-*=..." attributes untouched — a7s-privacy.js tracks them natively.
5. Run the project's typecheck/analytics tests and report: modified files, mapped events, any unmapped events, imported historical row counts, and how to verify live dual-tracking.

Phase 2 — Clean cutover (ONLY when I explicitly ask after verifying parity):
Remove the Plausible script, queue stub, plausible() calls, and Plausible-only proxy routes/env vars (you may keep plausible-event-* CSS classes or migrate them to data-a7s-event).

Strict safety rules:
- NEVER send emails, names, or PII to A7s, and NEVER print, log, or commit deployment secrets or API keys.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and let me complete them in the browser.
```

---

## Opción 2 · Importación manual de datos históricos

### Subida web (recomendada, hasta 15 MB por CSV)

1. En Plausible (Cloud o CE autoalojado), abre **Site Settings → Imports & Exports → Export** y haz clic en **Download** (o **Prepare download**). Plausible exporta un único archivo como `example_com_20261209.zip`.
2. En A7s, abre tu sitio → **Configuración → Importar historial (ZIP / CSV de Plausible)** (`/dashboard/sites/<siteId>/settings#import-history`).
3. **Protección automática de fecha de corte:** Si A7s ya ha recibido eventos en vivo para este sitio, **Omitir fechas a partir de** se rellena automáticamente con el primer día local con datos en vivo del sitio, de modo que el día del cambio nunca se cuente dos veces.
4. Haz clic en **Elegir ZIP o CSV** y selecciona directamente el archivo `.zip` descargado (no hace falta descomprimirlo manualmente).
5. A7s descomprime e importa automáticamente las 8 tablas admitidas en resúmenes históricos diarios:
   - `imported_visitors_*.csv` → visitantes y páginas vistas diarias
   - `imported_pages_*.csv` → páginas principales
   - `imported_sources_*.csv` → fuentes de adquisición (`Direct / None` → `Direct`)
   - `imported_locations_*.csv` → países (ISO-2)
   - `imported_devices_*.csv` → dispositivos (`Laptop` → `desktop`)
   - `imported_browsers_*.csv` → navegadores
   - `imported_operating_systems_*.csv` → sistemas operativos
   - `imported_custom_events_*.csv` → eventos personalizados / objetivos
   *(Los archivos auxiliares `imported_entry_pages`, `imported_exit_pages` y `imported_custom_props` se omiten de forma segura.)*
6. Haz clic en **Importar**: el historial importado aparece al instante en las vistas de Últimos 7 d / 30 d / 12 m / Todo el periodo. Las importaciones CSV funcionan en **modo solo anexado (append-only)** y omiten automáticamente las entradas `(fecha, dimensión, clave)` que ya existen (nunca duplican ni sobrescriben filas existentes; si alguna vez necesitas reemplazar datos CSV ya importados de una tabla o rango de fechas concreto, no subas un CSV modificado encima — escribe a `support@a7s.ai` para realizar un reemplazo limpio y dirigido).

### Exportaciones de Plausible muy grandes (> 15 MB o > 150.000 filas por CSV)

Las cargas desde el navegador admiten hasta **15 MB** y **150.000 filas** por archivo CSV. Si un CSV supera ese límite, divídelo por rango de fechas (por ejemplo, por año o trimestre, conservando la fila de encabezado en cada parte) y sube los archivos uno tras otro: la deduplicación fila por fila en modo solo anexado los combina sin duplicados. Para exportaciones de varios millones de filas, escríbenos a `support@a7s.ai` y te ayudaremos con la importación masiva.

---

## Paso 3 · Verificar el doble seguimiento automáticamente con MCP o API

Gestiona tus claves y conexiones OAuth en A7s dentro de **Configuración**:

- **Claves API**: `/settings/apikeys` (crear/revocar claves `a7s_k_…`, además de comandos rápidos de copia para MCP). Consulta [API](/es/docs/api).
- **Aplicaciones conectadas (MCP)**: `/settings/connected-apps` (sesiones OAuth para Claude Code, Antigravity, ChatGPT). Consulta [Servidor MCP](/es/docs/mcp).

Una vez conectado a `https://a7s.ai/mcp`, deja que ambas herramientas funcionen en paralelo al menos un día completo (mejor de tres a siete). Después pega este prompt de verificación en tu agente:

```text
Using the A7s MCP server, check my A7s setup against the Plausible numbers I paste below.

Scope: use only full days that have ended and on which both tools ran from start to finish, with the same dates and the same timezone in both. In A7s, read the Humans view (lens "human").

1. Pageviews first: compare the total and the top 10 pages by pageviews. Look for a cause only where they differ by more than 5%.
2. Custom events: compare how many times each event name was recorded (in Plausible, total conversions, not unique ones). Look into every event that is missing in one tool or differs by more than 5%. In A7s, get_breakdown gives visitors per event; for the number of times, use get_timeseries with metric "events" and a filter on that event name.
3. Visitors: show both numbers without a threshold. Fewer visitors in A7s is normal: Plausible recognizes a visitor by a hash of the IP address and user agent that changes every day, so a person who changes networks or returns on another day counts again. A7s counts each browser once in the whole range, unless cookieless mode is on.
4. Visits, bounce rate and visit duration: show them without a threshold too. They also depend on how each tool recognizes a visitor.

If A7s is lower in 1 or 2, check first: pages without the A7s tag, a domain or alias missing from the site settings, a7s_ignore set in my own browser, different timezones.
If A7s is higher in 1 or 2, check first: content blockers that stop Plausible, bots that only one of the tools recognizes.
Where the numbers are small, a few views can exceed 5%; say so instead of reporting a fault.

Plausible numbers:
```

**Es normal ver menos visitantes en A7s.** Plausible reconoce a un visitante por un hash que cambia cada día, así que quien cambia de red o vuelve otro día se cuenta de nuevo. A7s guarda un ID aleatorio en el navegador y cuenta cada navegador una vez en todo el rango. Usa las páginas vistas para comprobar la instalación y consulta [por qué los visitantes difieren de Plausible](/es/docs/comparing-numbers#plausible).
