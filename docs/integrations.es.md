---
title: Integraciones
description: Conecta Google Search Console, Cloudflare, Google Analytics 4 y Waffo, Stripe, Creem o Dodo Payments — manualmente o con un solo prompt para un agente de IA con navegador.
---

Conecta fuentes de datos externas una sola vez en **Configuración → Integraciones** (`/settings/integrations`) y vincúlalas en todos los sitios de tu espacio de trabajo. Todos los conectores utilizan credenciales estrictamente de solo lectura o webhooks verificados.

| Integración | Acceso | Qué desbloquea | Sincronización e historial |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth (`webmasters.readonly`, `openid`, `email`) | Clics, impresiones, CTR, posición, consultas y páginas principales, radares de oportunidades SEO | 30 días en segundos; relleno automático de 16 meses en ~2–3 min; actualización diaria (retraso de 24–48 h de Google) |
| [Cloudflare](#cloudflare) | Token de API de solo lectura (`Zone:Read`, `Analytics:Read`) | Tráfico edge, tasa de acierto de caché, rutas 4xx/5xx, accesos de rastreadores y agentes de IA verificados | Sincroniza cada 6 h; Free archiva permanentemente 24 h de rastreadores / 30 días edge; los planes de pago rellenan hasta 365 días edge + 7 días de rastreadores |
| [Google Analytics 4](#google-analytics-4) | Google OAuth (`analytics.readonly`, `openid`, `email`) | Visitantes, páginas vistas, fuentes, países, dispositivos y páginas de destino históricos | Importación en un clic con fecha de corte automática para no duplicar nunca los datos en vivo de A7s |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | Webhooks verificados + claves API de producción (RSA sin secreto en Waffo; webhook automático en Waffo y Dodo) | Ingresos netos, ventas nuevas vs. renovaciones, reembolsos e ingresos atribuidos por fuente | Webhooks en tiempo real + Inspector de entregas en vivo + relleno histórico de 365 días y conciliación cada 6 h |

> **Para agentes de IA:** Esta página también se sirve como Markdown puro en `https://a7s.ai/docs/integrations.md` y está indexada en `https://a7s.ai/llms.txt`. Dentro de la aplicación de A7s, `/settings/integrations` también incluye un cuadro **Copiar prompt para agente** rellenado de antemano con los dominios reales y las URL de configuración de los sitios de tu espacio de trabajo.

## Conectar automáticamente con un agente de IA

Si utilizas **Claude Code (con Chrome DevTools / MCP de navegador)**, **OpenClaw**, **Antigravity**, **Codex** o cualquier agente de IA capaz de manejar un navegador, puedes delegar toda la configuración con un solo prompt. Copia el prompt de abajo, pégalo en tu agente e intervén únicamente si el navegador te pide iniciar sesión o completar la autenticación en dos pasos (2FA).

```text
Help me connect my A7s workspace integrations in the browser.

Reference doc (read-only Markdown): https://a7s.ai/docs/integrations.md
Workspace Integrations hub: https://a7s.ai/settings/integrations

Workflow:
1. Open https://a7s.ai/settings/integrations in the browser. If I am not signed in to A7s, pause and ask me to sign in first. Inspect the workspace's sites and which integrations are already connected.
2. Google Search Console:
   - Click "Connect Google Search Console".
   - If Google asks to pick an account, sign in, or complete 2FA, pause and let me do it.
   - Approve the read-only Search Console permission. Returning to A7s automatically binds matching workspace sites and kicks off a 16-month backfill.
   - Check the Workspace sites table: if any site still needs a manual property selection, pick the matching property and apply.
3. Cloudflare (Edge & AI Crawlers):
   - Open Cloudflare's pre-filled read-only API token template (Zone:Read + Analytics:Read, all zones):
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - If Cloudflare asks to sign in or pass a security check, pause and let me complete it.
   - Click "Continue to summary" -> "Create Token", copy the generated token, paste it into A7s's Cloudflare token field on /settings/integrations (or directly on /dashboard/sites/<siteId>/settings#cloudflare if a site belongs to a second Cloudflare account), and submit.
   - Close the Cloudflare token tab immediately after saving.
4. Google Analytics 4 (optional historical import):
   - Click "Connect Google Analytics" on /settings/integrations#ga4 and complete Google's read-only authorization.
   - For each site that has GA4 history to import, open /dashboard/sites/<siteId>/settings#ga4-import, confirm the auto-matched GA4 property and the auto-filled "Skip dates on/after" cutover date (so live A7s days are not double-counted), and click "Import GA4 history".
5. Payment Revenue (Waffo Pancake / Stripe / Creem / Dodo Payments):
   - For Waffo Pancake: on /settings/integrations#payments click "Add Waffo account" and enter your Merchant ID + Production Private Key once to auto-match all Waffo stores across your workspace, auto-register webhooks, and backfill 365 days of revenue history; or for zero-key webhook-only mode, open each site's /dashboard/sites/<siteId>/settings#payments -> Waffo tab, click "Enable Waffo webhook (no secret needed)" (A7s verifies signatures with Waffo's built-in RSA public key), and register that URL in Waffo for `order.completed`, `subscription.payment_succeeded`, and `refund.succeeded`.
   - For Dodo Payments: open each site's /dashboard/sites/<siteId>/settings#payments -> Dodo Payments tab, paste your Live API Key and save — A7s auto-registers the webhook, saves the Standard Webhooks `whsec_` signing secret, and backfills 365 days of history (or use webhook-only mode with `payment.succeeded` and `refund.succeeded`).
   - For Stripe / Creem: open each site's /dashboard/sites/<siteId>/settings#payments, paste your Live API Key (Stripe prefilled read-only template: https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read) for instant 365-day backfill & 6h sync, and register the generated webhook URL + signing secret for real-time updates.
   - If my app's repository is open, read `window.a7s?.('visitor')` synchronously in the browser, catching errors. Merge only a valid 32-character lowercase hex ID into metadata as `a7s_visitor_id`, validating that field on the server. Otherwise omit it. Never wait for analytics or let it interrupt checkout.
6. Verify live data:
   - Open each connected site's dashboard. Switch the date picker to "Last 7 days" or "Last 30 days" when checking Google Search Console (Google delays GSC data by 24–48 hours).
   - Report back a concise summary of every site and integration connected, plus anything left for me to finish.

Strict safety rules:
- NEVER print, echo, log, or commit any Cloudflare API token, Stripe key, or webhook signing secret in chat output or files.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and ask me to complete them in the browser.
```

## Google Search Console

Al conectar Google Search Console llegan directamente al panel de cada sitio los clics orgánicos, las impresiones, el CTR medio, la posición media, las consultas principales, las páginas de destino principales y cuatro radares de oportunidades SEO (**Altas impresiones / bajo CTR**, **Victorias rápidas**, **Consultas en descenso** y **Canibalización**).

### Configuración manual

1. Abre `/settings/integrations` (o **Configuración → Google Search Console** de un sitio concreto en `/dashboard/sites/<siteId>/settings#gsc`).
2. Haz clic en **Conectar Google Search Console**.
3. Elige la cuenta de Google propietaria de tus propiedades verificadas de Search Console y aprueba los permisos de solo lectura (`https://www.googleapis.com/auth/webmasters.readonly`, además de `openid` y `email` únicamente para identificar y mostrar la cuenta de Google conectada; no se solicita ningún permiso de escritura ni de administración de Search Console).
4. Al volver a A7s, todos los sitios coincidentes de tu espacio de trabajo (incluidos los sitios con **dominios alias** configurados) se vinculan automáticamente y empiezan a sincronizarse al instante.
5. Si un sitio está en una segunda cuenta de Google, haz clic en **Conectar otra cuenta de Google**. También puedes desplegar **Importar sitios no agregados** para crear sitios de A7s directamente desde propiedades verificadas de Search Console.

### Rangos de tiempo y relleno histórico

- **Retraso de 24–48 h de Google:** Google Search Console no publica datos de búsqueda del mismo día. Si seleccionas **Hoy** en el panel, normalmente aún no habrá filas de Search Console; cambia a **Últimos 7 días**, **Últimos 30 días** o un rango mayor.
- **Relleno automático de 16 meses:** La vinculación inicial descarga los últimos 30 días en cuestión de segundos y después rellena automáticamente en segundo plano el resto del historial (hasta la ventana de retención de 16 meses de Google) durante los siguientes 2–3 minutos.
- **Sincronización continua:** Los sitios conectados se actualizan automáticamente todos los días, o cuando hagas clic en **Sincronizar ahora**.

## Cloudflare

Conectar Cloudflare ofrece a A7s visibilidad a nivel de edge sobre el tráfico que nunca ejecuta JavaScript: rastreadores de IA verificados (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended`, etc.), bots de buscadores, tasa de acierto de caché, ancho de banda y rutas de error `4xx`/`5xx`.

### Configuración manual

1. Abre `/settings/integrations` y desplázate hasta **Cloudflare**, o abre **Configuración → Cloudflare** de un sitio (`/dashboard/sites/<siteId>/settings#cloudflare`).
2. Haz clic en **Crear token de solo lectura** — esto abre la plantilla oficial de Cloudflare ya rellenada con estrictamente dos permisos de solo lectura para todas las zonas (`Zone:Read` y `Zone Analytics:Read`):
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s no puede editar registros DNS, reglas de firewall, Workers ni ningún ajuste de la zona.
3. En Cloudflare, haz clic en **Continue to summary** → **Create Token** → **Copy**.
4. Pega el token en A7s y haz clic en **Conectar token**. Los sitios coincidentes del espacio de trabajo se vinculan automáticamente y arrancan su primera sincronización de inmediato.
5. **Varias cuentas de Cloudflare:** Si el dominio de un sitio está en otra cuenta de Cloudflare, abre **Configuración → Cloudflare** (`#cloudflare`) de ese sitio y pega directamente un token adicional de solo lectura — A7s admite varios tokens de Cloudflare por espacio de trabajo.

### Rangos de tiempo y límites por plan de Cloudflare

- **Zonas Free:** En los planes Free, la API GraphQL de Cloudflare conserva **24 horas** de registros adaptativos de rastreadores/errores y **30 días** de resúmenes diarios de edge. A7s guarda instantáneas cada 6 horas y archiva todos los datos de forma permanente en ClickHouse, de modo que los rangos a largo plazo se van llenando de manera continua desde el día en que conectas la integración.
- **Zonas Pro / Business / Enterprise:** Al conectar, A7s rellena automáticamente hasta **365 días** de tráfico edge y hasta **7 días** de desgloses adaptativos de rastreadores de IA y rutas `4xx`/`5xx`, y luego sigue archivando cada 6 horas.

## Google Analytics 4

Importa tu tráfico histórico desde Google Analytics 4 para que tus gráficos a largo plazo conserven años de tendencias pasadas junto a los datos en vivo de A7s.

### Configuración manual

1. Abre `/settings/integrations#ga4` y haz clic en **Conectar Google Analytics** (permisos de solo lectura: `https://www.googleapis.com/auth/analytics.readonly`, además de `openid` y `email` únicamente para identificar y mostrar la cuenta de Google conectada; no se solicita ningún permiso de escritura ni de administración de GA4).
2. Abre el sitio en el que quieres importar en `/dashboard/sites/<siteId>/settings#ga4-import`.
3. Confirma la propiedad de GA4 emparejada automáticamente (A7s comprueba tanto tu dominio principal como los **dominios alias** configurados).
4. Revisa el rango de fechas y el campo **Omitir fechas a partir de**:
   - A7s detecta automáticamente el primer día con datos propios del tracker para el sitio, rellena **Omitir fechas a partir de** con esa fecha de corte y fija como rango predeterminado de importación los 2 años inmediatamente anteriores.
   - Cualquier día igual o posterior a la fecha de corte se omite para que las métricas en vivo de A7s nunca se cuenten dos veces.
5. Haz clic en **Importar historial de GA4**. Las importaciones son idempotentes: volver a ejecutar el mismo rango sustituye las filas previas de GA4 para esos días sin duplicar los recuentos.

Para sustituir también `gtag.js` por el script de A7s en el código de tu sitio, sigue [Migrar desde Google Analytics 4](/es/docs/migrate/google-analytics). ¿Migras desde Plausible en su lugar? Sigue [Migrar desde Plausible](/es/docs/migrate/plausible) para importar tu historial `.zip` en un clic y usar un prompt integral de migración para agentes de IA.

## Waffo, Stripe, Creem, Dodo Payments

Conecta directamente tu proveedor de pagos para que A7s registre pagos verificados, renovaciones de suscripciones y reembolsos de forma automática, sin necesidad de escribir código propio de webhooks en el servidor. Todos los conectores incluyen **relleno histórico de 365 días**, **conciliación automática cada 6 horas**, **protección frente a claves de modo de prueba** y un **Inspector de entregas de webhooks en vivo** en la configuración del sitio.

### Configuración rápida de Waffo Pancake (recomendada)

Waffo Pancake admite dos modos de configuración:

- **Opción 1 · Sincronización multitienda del espacio de trabajo (webhook automático + relleno de 365 días):**
  1. Abre `/settings/integrations#payments` y haz clic en **Agregar cuenta de Waffo**.
  2. Introduce tu **Merchant ID** (`MER_…`) y tu **Production API Private Key** (se almacena cifrada en reposo con AES-256-GCM; se usa para el relleno de solo lectura vía GraphQL y el registro de webhooks).
  3. A7s descubre todas las tiendas asociadas a ese comercio, vincula automáticamente los sitios de tu espacio de trabajo, registra el webhook de producción por ti y rellena hasta **365 días** de pagos completados (separados con precisión entre ventas nuevas y renovaciones mediante `periodNumber`) y reembolsos, además de conciliaciones cada 6 horas.
- **Opción 2 · Modo solo webhook sin secreto (no requiere clave privada):**
  1. Abre `/dashboard/sites/<siteId>/settings#payments` en un sitio y cambia a la pestaña **Waffo**.
  2. Haz clic en **Activar webhook de Waffo (no requiere secreto)** — A7s verifica `X-Waffo-Signature: t=...,v1=...` automáticamente con la clave pública RSA oficial de producción de Waffo.
  3. Pega la URL generada en los Store Webhooks de Waffo y marca `order.completed`, `subscription.payment_succeeded` y `refund.succeeded`.

### Configuración rápida de Dodo Payments (webhook automático + relleno de 365 días)

1. Abre `/dashboard/sites/<siteId>/settings#payments` y selecciona **Dodo Payments**.
2. Pega tu **Live API Key** (desde Dodo Payments Dashboard → Developer → API Keys) y haz clic en **Guardar y conectar**.
3. A7s registra automáticamente su punto de conexión de webhook en Dodo Payments para `payment.succeeded` y `refund.succeeded`, obtiene y cifra el secreto de firma **Standard Webhooks** (`whsec_…`) e inicia un **relleno histórico de 365 días** más conciliación cada 6 horas.
4. *(Modo opcional solo webhook)* Haz clic en **Generar URL de webhook**, regístrala en Dodo Payments para `payment.succeeded` y `refund.succeeded` y pega el secreto de firma `whsec_…` en A7s.

### Configuración de Stripe y Creem

1. Abre **Configuración → Ingresos de pagos** de un sitio en `/dashboard/sites/<siteId>/settings#payments`.
2. Selecciona **Stripe** o **Creem**.
3. Pega una **Live API Key** para iniciar al instante el **relleno histórico de 365 días** y la conciliación cada 6 horas (en Stripe, usa el enlace de abajo con la plantilla de clave restringida de solo lectura; si tu clave de Stripe incluye además `webhook_write`, A7s registra automáticamente el webhook y guarda su secreto de firma):
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. Para webhooks en tiempo real (cuando no se registran automáticamente), copia la URL única de webhook de tu sitio:
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   Regístrala en el panel del proveedor para los eventos de la tabla siguiente y guarda el secreto de firma en A7s:

| Proveedor | Eventos a suscribir | Verificación de firma | Relleno por API |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **No requerida** (clave pública RSA oficial integrada) | 365 días + sincronización cada 6 h (webhook automático desde el centro del espacio de trabajo) |
| **Stripe** | `charge.succeeded`, `charge.refunded` | Secreto de firma de webhook (`whsec_…`) | 365 días + sincronización cada 6 h con Live Restricted Key |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Secreto de firma de webhook (`whsec_…`, `creem-signature`) | 365 días + sincronización cada 6 h con Live API Key |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks (`whsec_…`, guardado automáticamente con la clave API) | 365 días + sincronización cada 6 h (webhook automático con Live API Key) |

> **Consejo para Stripe:** Suscríbete solo a `charge.succeeded` y `charge.refunded`. Cuando hay datos y permisos coincidentes de facturas y Checkout, añadir la Live Restricted Key de solo lectura también ayuda a clasificar renovaciones y complementa la atribución de cobros (los reembolsos leen los metadatos de Charge/Refund directamente).

5. Revisa el inspector **Entregas recientes de webhooks** justo debajo de los ajustes del conector para comprobar en tiempo real las verificaciones de firma, los importes registrados y las atribuciones acertadas.

### Atribuir ingresos a fuentes de tráfico

Lee el ID del visitante una vez en el navegador al iniciar el pago. Añade los campos devueltos a los metadatos existentes y continúa con el pago de inmediato.

```js
function a7sMetadata() {
  try {
    const id = window.a7s?.('visitor');
    if (typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)) {
      return { a7s_visitor_id: id };
    }
  } catch {}
  return {};
}
```

Para eventos de pago personalizados en el servidor o llamadas de ingresos desde el navegador, consulta [Ingresos](/es/docs/revenue).

## Solución de problemas

- **Search Console aparece vacío en «Hoy»:** Google publica las métricas de Search Console con un retraso de 24–48 horas. Cambia el rango del panel a **Últimos 7 días** o **Últimos 30 días** (el estado vacío también incluye botones de cambio en un clic).
- **Cloudflare Free solo muestra los días recientes:** El nivel Free de Cloudflare solo retiene 24 horas de registros adaptativos de rastreadores en el edge. Mantén conectada la integración: A7s archiva cada 6 horas para que tu historial crezca de forma permanente a partir del día de conexión.
- **El dominio de un sitio no se emparejó automáticamente:** Agrega cualquier dominio anterior o secundario en **Configuración → General → Dominios alias** del sitio, o selecciona manualmente la propiedad o zona en el desplegable.
- **Revocar el acceso:** Puedes desvincular un sitio o desconectar cualquier cuenta en cualquier momento en `/settings/integrations` (esto elimina de inmediato las credenciales almacenadas en A7s). También puedes revocar el acceso de Google OAuth desde los ajustes de seguridad de tu cuenta de Google o eliminar los tokens de API en Cloudflare y Stripe.
