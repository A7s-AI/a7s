---
title: API
description: Consulta tus estadísticas en JSON, con una clave de API o desde un panel público.
---

La API de A7s devuelve en JSON las cifras de tu panel: las cifras principales, las series temporales, las páginas y fuentes principales, los sistemas de IA que leen tu sitio, lo que está pasando ahora mismo y los ingresos. Todos los endpoints son de solo lectura. Si prefieres preguntarle a un asistente de IA en lugar de escribir solicitudes, conéctalo al [servidor MCP](/es/docs/mcp), que responde con las mismas cifras.

[Calidad del tráfico](/es/docs/traffic-quality) · `dim=quality` · `filter=quality:is:trusted` · `is` / `is_not` · `trusted`, `quiet`, `suspected`, `unknown`

## Obtener una clave

En **Configuración → Claves de API**, elige **Crear clave de API**, ponle un nombre y copia la clave. Solo se muestra una vez: únicamente se guarda un hash de ella, así que una clave perdida no se puede volver a mostrar; revócala y crea otra. El propietario, los administradores y los miembros de un espacio de trabajo pueden crear y revocar claves; los lectores pueden ver qué claves existen.

Una clave pertenece al espacio de trabajo, no a la persona que la creó. Lee todos los sitios del espacio de trabajo y nada más, no puede cambiar nada, muestra cuándo se usó por última vez y deja de funcionar en cuanto se revoca.

## Autenticación

Envía la clave como token de portador (bearer):

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

El `id` de un sitio es lo que recibe cada endpoint de estadísticas. Hay otras dos formas de acceder, que se describen [más abajo](#paneles-públicos-y-enlaces-para-compartir): un sitio cuyo panel es público se lee sin credenciales, y un enlace para compartir abre los sitios que cubre.

## Estadísticas

Todos los endpoints de estadísticas tienen la forma

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

y responden `{ "data": …, "meta": … }`. `meta` indica qué fechas se leyeron y cómo (consulta [Respuestas](#respuestas)).

### Cifras principales

`top`: visitantes, páginas vistas, visitas de IA, la proporción de IA en el tráfico, visitantes enviados por asistentes de IA e ingresos, con las mismas cifras del periodo inmediatamente anterior.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| Campo | Significado |
| --- | --- |
| `visitors` | Personas únicas. |
| `pageviews` | Páginas vistas por personas. |
| `aiVisits` | Solicitudes de rastreadores de IA, de asistentes de IA que leen una página para alguien y de agentes de IA. |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`, de 0 a 1. |
| `aiReferredVisitors` | Personas únicas que llegaron desde un asistente de IA. |
| `revenueUsd` | Pagos y renovaciones menos reembolsos, en dólares estadounidenses. |

Los buscadores, las herramientas de SEO y los demás bots nunca cuentan en estas cifras.

### Series temporales

`timeseries`: un punto por hora, por día o por mes, con las personas y las visitas de IA lado a lado.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` es lo que cuenta la serie de personas: `visitors` (el valor predeterminado), `pageviews`, `events`, `aiReferredVisitors` o `revenueUsd`. `interval` es `hour` (hasta 31 días), `day` (hasta 1100 días) o `month`; de forma predeterminada, horas para uno o dos días, días hasta un año y meses a partir de ahí. Cada punto es `{ "t": …, "human": …, "ai": … }`.

### Valores principales

`breakdown`: los valores de una dimensión, de mayor a menor: páginas principales, fuentes, países, campañas, agentes de IA, etc.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` es una de las [dimensiones](#filtros). `limit` admite de 1 a 1000 filas (100 de forma predeterminada), `offset` omite filas para pasar a la página siguiente, `search` conserva los valores que contienen un texto y `orderBy` ordena por `visitors`, `pageviews` o `aiVisits`. Cada fila tiene `key`, `visitors`, `pageviews`, `aiVisits` y `revenueUsd`; los ingresos se atribuyen según el primer contacto del visitante que paga y solo existen para fuentes, canales, páginas de entrada y países.

### Lectores de IA

`ai-readers`: qué clientes automatizados leen el sitio, una fila por agente con su proveedor, su clase (`ai_crawler`, `ai_fetch`, `ai_agent`, o `bot` para los demás bots, que aparecen al final), sus visitas, las páginas que leyó y cuándo vino por última vez.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### Ahora mismo

`realtime`: las personas y los clientes de IA activos en los últimos cinco minutos, y los últimos treinta minutos, minuto a minuto.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

Para ver de dónde vinieron las personas de los últimos treinta minutos o qué leyeron, consulta `breakdown` o `ai-readers` con `period=realtime`.

### Ingresos

`revenue`: los ingresos según de dónde vinieron por primera vez los visitantes que pagan, con pedidos y reembolsos.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` es `source` (el valor predeterminado), `channel`, `page` (la página de entrada) o `country`. Consulta [Ingresos](/es/docs/revenue) para saber cómo se registran y se atribuyen los pagos.

## Periodos

Las fechas son días en la zona horaria del sitio, con ambos extremos incluidos. Indica un `period` con nombre, o bien `from` y `to`:

| Parámetro | Valor |
| --- | --- |
| `period` | `today`, `yesterday`, `24h` (desde las 00:00 de ayer hasta ahora), `month` (desde el día 1), `year` (desde el 1 de enero) o un número de días que termina hoy: `7d`, `30d`, `90d`… El valor predeterminado es `30d`. |
| `from`, `to` | Fechas como `YYYY-MM-DD`, separadas por 3660 días como máximo. |
| `period=realtime` | Los últimos treinta minutos, para `breakdown` y `ai-readers`. |

Mientras un periodo sigue en curso, el periodo con el que se compara se detiene a la misma hora del día: a las 10:30, `today` se compara con ayer hasta las 10:30. `meta.previousRange.until` indica dónde se detuvo.

## Enfoque

`lens` elige qué se cuenta, y cada cifra conserva su significado:

| `lens` | Cuenta |
| --- | --- |
| `all` (predeterminado) | personas e IA |
| `human` | solo personas; `aiVisits` es 0 |
| `ai` | solo IA; las cifras sobre personas son 0 |

## Filtros

`filter` acota lo que se cuenta, con la forma `dimension:operator:value`, y se puede repetir:

```
filter=country:is:US&filter=page:is_not:/admin
```

Los filtros sobre dimensiones distintas deben cumplirse todos; varios filtros `is` sobre una misma dimensión coinciden con cualquiera de sus valores. Los valores se comparan de forma exacta, mayúsculas y minúsculas incluidas. Los operadores son `is` e `is_not`.

| Dimensión | Valores |
| --- | --- |
| `source` | De dónde vinieron las personas: `Google`, `ChatGPT`, `Direct` o el dominio de referencia. |
| `channel` | `direct`, `search`, `ai`, `social`, `referral`, `email`, `paid` |
| `campaign` | El `utm_campaign` con el que llegó una visita. |
| `page` | Una ruta, como `/pricing`. |
| `country` | Un código de dos letras, como `US`. |
| `device` | `desktop`, `mobile`, `tablet` |
| `browser`, `os` | Nombres como `Chrome` o `iOS`. |
| `agent` | Un cliente de IA o un bot, como `GPTBot`. |
| `event` | `pageview` o el nombre de un [evento personalizado](/es/docs/custom-events). |

Un pago lleva solo su fuente, su canal, su página de entrada y su país: con un filtro sobre cualquier otra cosa, los ingresos son `null`.

## Respuestas

Las respuestas son JSON. A partir de 1 KiB admiten `Accept-Encoding: br` (preferido) y `gzip`: envía `Accept-Encoding: br, gzip` (o usa `curl --compressed`) para reducir el tamaño transferido en desgloses grandes y series temporales.

Las respuestas exitosas se almacenan brevemente en caché para acelerar lecturas repetidas: `Cache-Control` permite que el cliente las reutilice durante 30 segundos en solicitudes autenticadas (y `no-store` en enlaces compartidos con contraseña). En el servidor, los endpoints en tiempo real se actualizan cada ~10 segundos, los rangos que incluyen el día actual cada 15–60 segundos, y los rangos históricos cerrados o las vistas de Search Console / Cloudflare permanecen más tiempo en caché y se invalidan automáticamente tras nuevas importaciones o sincronizaciones. Los desgloses de calidad del tráfico siempre se revalidan sin devolver instantáneas obsoletas.

Cada respuesta sobre un intervalo de fechas te indica, en `meta`:

| Campo | Significado |
| --- | --- |
| `source` | `events` cuando las cifras salen de los eventos sin procesar, con recuentos únicos exactos; `daily` cuando salen de los totales diarios, cuyos recuentos únicos son estimaciones con un margen de alrededor del 0,5 %. |
| `dailyOnly` | `true` cuando el intervalo empieza antes de los eventos sin procesar completos más antiguos del sitio (por retención o historial importado anterior). Ese intervalo se lee solo de los totales diarios: se rechazan los filtros, las campañas y los puntos por hora. |
| `rawFrom` | La primera fecha local (`YYYY-MM-DD`) con eventos sin procesar completos — debido a la retención, una retención anterior más corta o totales diarios importados antes del inicio en vivo — o `null` cuando los eventos sin procesar cubren todo el historial. |
| `dailyReason` | Opcional; presente cuando `source` es `daily` y omitido cuando es `events`. `retention` (fuera de la retención del plan), `pre_live` (anterior a los primeros eventos sin procesar completos, como historial importado) o `long_range` (periodo sin filtros de más de 31 días leído desde totales diarios por velocidad). |
| `hasRevenue` | `false` para un sitio que nunca ha registrado ingresos, de modo que los ingresos se puedan omitir en lugar de mostrarse como 0 $. |

El tiempo que se conservan los eventos sin procesar depende del plan; consulta [Planes y límites](/es/docs/plans-and-limits). Los totales diarios se conservan para siempre en todos los planes. Los periodos sin filtros de más de 31 días usan totales diarios automáticamente (`dailyReason: "long_range"`); añadir cualquier filtro vuelve a eventos sin procesar exactos. En las fechas importadas desde otra herramienta, los visitantes se suman por estimación diaria mientras que los días en vivo se deduplican entre días.

## Paneles públicos y enlaces para compartir

Cuando el panel de un sitio es público, todos los endpoints de estadísticas responden para él sin credenciales, mediante el id del sitio:

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

Los ingresos no aparecen en un panel público hasta que su propietario decide mostrarlos también: hasta entonces, los campos de ingresos son `null`, `meta.hasRevenue` es `false` y el endpoint de ingresos responde `revenue_hidden`. Los pagos tampoco se cuentan como eventos, y un filtro sobre el evento `revenue` responde `revenue_hidden`, así que el número de pedidos también sigue siendo privado. Un panel público no aparece en `/api/sites`, y si vuelve a ser privado se cierra de inmediato.

Un enlace para compartir abre un sitio, o todos los sitios de un espacio de trabajo, a personas sin cuenta, tanto si el panel es público como si no. Pasa su token como `?share=a7s_share_…` o como token de portador. Un enlace puede pedir una contraseña, que se envía como `X-Share-Password`, y puede ocultar los ingresos, de la misma forma que arriba. Un enlace deja de funcionar cuando se revoca.

## Errores

Un rechazo siempre tiene la misma forma:

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` es estable, para los programas; `message` es para las personas; `parameter` indica el parámetro que falla, cuando lo hay.

| Estado | Códigos | Cuándo |
| --- | --- | --- |
| 400 | `invalid_parameter`, `invalid_range`, `invalid_filter`, `invalid_dimension`, `invalid_metric`, `invalid_option`, `range_too_long` | Un parámetro es desconocido, está repetido o no se acepta; el mensaje indica cuál. |
| 400 | `filters_unavailable`, `dimension_unavailable`, `interval_unavailable` | Un filtro, un desglose por campaña o puntos por hora en fechas que solo cubren los totales diarios. |
| 401 | `unauthorized`, `invalid_api_key`, `invalid_share_token`, `share_password_required` | No hay credenciales para un sitio que no es público, o las credenciales no son válidas. |
| 403 | `revenue_hidden` | Los ingresos no se muestran con estas credenciales. |
| 404 | `site_not_found` | El sitio no existe, o tus credenciales no pueden leerlo. |
| 429 | `rate_limited` | Demasiadas solicitudes; `Retry-After` indica cuándo volver a intentarlo. |
| 503 | `unavailable` | Las estadísticas no están disponibles o están ocupadas por un momento; `Retry-After`, cuando aparece, indica cuándo volver a intentarlo. |
| 504 | `query_timeout` | La consulta tardó más de 15 segundos; acorta el intervalo o quita filtros. |

Los parámetros desconocidos se rechazan en lugar de ignorarse, para que un filtro mal escrito no pueda devolver sin avisar cifras sin filtrar.

## Límites de solicitudes

| Qué | Límite |
| --- | --- |
| Solicitudes por clave de API | 60 en cualquier intervalo de 10 segundos y 600 por hora, compartidas con el servidor MCP |
| Solicitudes por dirección de cliente | 600 por minuto, con o sin credenciales |
| Desgloses con `search` por dirección de cliente | 60 por minuto, además de lo anterior |
| Consultas a un mismo panel público o a sus enlaces para compartir | 4 a la vez y unas pocas más en espera; por encima de eso, `429` con `Retry-After` |
| Intentos de contraseña en un enlace para compartir | 10 en 10 minutos por dirección, y 100 por hora por enlace |
| Filas | Hasta 1000 por respuesta de desglose o de ingresos, y 500 lectores de IA |

## Endpoints adicionales y modos de comparación (GSC, Cloudflare, DoW)

- `GET /api/sites/{id}/stats/sessions?period=30d&compare=dow` — métricas de sesión (incl. scroll y tiempo activo).
- `GET /api/sites/{id}/stats/gsc?period=30d&view=summary|timeseries|queries|pages|countries|devices|opportunities` — Search Console y 4 radares SEO.
- `GET /api/sites/{id}/stats/cloudflare?period=30d&view=summary|timeseries|crawlers|paths&kind=ai_crawl|error_4xx|error_5xx` — borde de Cloudflare y rastreadores IA.
- `compare=previous|dow|yoy`, `interval=hour|day|week|month`, operadores `is`, `is_not`, `contains`, `is_not_contains` y las 21 dimensiones (`utm_*`, `entry_page`, `exit_page`, `region`, `city`, `browser_version`, `os_version`, `prop_key`).

## Insignia SVG en vivo y API de versión pública

Cualquier sitio con panel público ofrece una insignia SVG en vivo sin credenciales:

```markdown
![A7s Live Analytics](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

Parámetros: `theme=dark|light` y `metric=auto|live|30d`.

Versión pública en producción (CalVer, sin autenticación, con CORS):

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```
