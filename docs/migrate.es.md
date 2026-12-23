---
title: Migrar desde otra herramienta
description: Guías listas para humanos y agentes para trasladar tu sitio, tus eventos personalizados y tus datos históricos a A7s, con verificación en paralelo mediante API o MCP.
---

Pasarse a A7s está pensado tanto para personas como para agentes de programación (Claude Code, Antigravity, Codex). Cada guía de abajo incluye una tabla de equivalencias de funciones y un prompt listo para pegar que migra tu sitio en **dos fases seguras**:

1. **En paralelo (doble seguimiento).** El agente añade A7s junto a tu herramienta de analítica actual y refleja los eventos interactivos en ambas. Todavía no se elimina nada.
2. **Verificar y cambiar.** Importa tus datos históricos, compara las cifras durante unos días (manualmente o de forma automática mediante MCP o la API de A7s) y después pide al agente que retire la herramienta antigua.

## Para agentes de IA

Todas las páginas de documentación de A7s están disponibles en Markdown puro añadiendo `.md` (por ejemplo, `https://a7s.ai/docs/migrate/plausible.md`), y el índice completo legible por máquina está en `https://a7s.ai/llms.txt`.

Los agentes también pueden verificar tu migración automáticamente usando acceso de analítica de solo lectura:

- **Servidor MCP (`https://a7s.ai/mcp`)**: Conecta Claude Code, Antigravity, VS Code o ChatGPT con OAuth y gestiona los clientes autorizados en **Configuración → Aplicaciones conectadas** (`/settings/connected-apps`). Consulta [Servidor MCP](/es/docs/mcp).
- **Claves API (`a7s_k_…`)**: Crea, consulta o revoca claves API del espacio de trabajo en **Configuración → Claves API** (`/settings/apikeys`) para scripts, comprobaciones de paridad en CI o clientes MCP sin OAuth. Consulta [API](/es/docs/api).

## Elige tu herramienta actual

- [Plausible](/es/docs/migrate/plausible) *(incluye importación histórica `.zip` / CSV en 1 clic)*
- [Google Analytics 4](/es/docs/migrate/google-analytics)
- [Umami](/es/docs/migrate/umami)
- [DataFast](/es/docs/migrate/datafast)
- [Vercel Web Analytics](/es/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/es/docs/migrate/cloudflare-web-analytics)
- [PostHog](/es/docs/migrate/posthog)
- [Matomo](/es/docs/migrate/matomo)
- [Fathom Analytics](/es/docs/migrate/fathom)
- [Simple Analytics](/es/docs/migrate/simple-analytics)
- [Microsoft Clarity](/es/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/es/docs/migrate/baidu-tongji)

## Antes de empezar

Agrega tu sitio en A7s y copia su clave pública del sitio (empieza por `s_`). Cada prompt comienza con `My A7s site key is SITE_KEY.` — sustituye `SITE_KEY` antes de pegarlo en tu agente. Si también activas la [recopilación en el servidor](/es/docs/server-side) para rastreadores de IA o webhooks verificados de ingresos, configura la clave secreta (`a7s_sk_…`) por tu cuenta en el entorno del servidor; nunca la pegues en un prompt ni la subas a git.

## Importar datos históricos

A7s conserva los totales diarios agregados para siempre en todos los planes y permite importar datos históricos directamente desde **Configuración del sitio → Importar historial (ZIP / CSV de Plausible)**:

- **Desde Plausible**: Exporta el archivo `.zip` de tu sitio en Plausible y suéltalo directamente en A7s. Las 8 tablas principales (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) se descomprimen e importan en un solo clic.
- **Desde GA4, Umami, Fathom, Matomo o cualquier otra herramienta**: Exporta archivos CSV con resúmenes diarios que incluyan una columna `date` (`YYYY-MM-DD`) más `visitors` / `pageviews` (y una columna de dimensión opcional: `page`, `source`, `country`, `device`, `browser`, `operating_system`, o `name` + `events`), y súbelos en la misma página.
- **Evitar el doble conteo durante el doble seguimiento**: Establece la fecha opcional **Omitir fechas a partir de** en el primer día en que A7s empezó a recopilar tráfico en vivo. Si vuelves a subir exactamente el mismo archivo, ClickHouse lo deduplica automáticamente.
- **Totales diarios en fechas importadas y salto en un clic a datos en vivo**: Los rangos que incluyen días importados leen automáticamente de los totales diarios (los días importados suman estimaciones diarias mientras que los días en vivo se deduplican entre días, con filtros y vista por hora en pausa). Desde el aviso del panel del sitio, haz clic en **Ver datos en vivo desde …** para cambiar al rango en vivo con filtros y gráficos por hora.

## Cuenta con pequeñas diferencias durante el doble seguimiento

Dos herramientas de analítica rara vez coinciden hasta el último visitante:

- **Personas vs. IA**: A7s separa a los visitantes humanos de los rastreadores, lectores, agentes de IA y bots. Otras herramientas descartan por completo el tráfico de IA o mezclan navegadores headless en las cifras de personas.
- **Visitantes únicos en 7–30 días**: Las herramientas sin cookies (como Plausible) reinician los hashes de visitantes cada día a medianoche. A7s utiliza por defecto un identificador aleatorio de origen propio para deduplicar a los visitantes recurrentes entre varios días. Incluso en un solo día los visitantes pueden diferir en más de un 10 %, y la diferencia suele crecer con el número de días; lo que debería ser parecido son las páginas vistas. Consulta [por qué los visitantes difieren de Plausible](/es/docs/comparing-numbers#plausible). En [modo sin cookies](/es/docs/privacy-options), A7s también cambia su ID cada día.
- **Paridad en la tasa de rebote**: Nunca reflejes eventos pasivos de impresión o viewport en A7s si tu herramienta anterior los omitía: los eventos personalizados interactivos cuentan como interacción tanto en Plausible como en A7s.

## Importación histórica en un clic (GA4, Plausible, Umami, Fathom, Simple Analytics, Matomo)

En **Ajustes del sitio** (`#ga4-import` y `#import-history`), A7s importa el historial de las principales herramientas con protección automática de fecha de corte (`Skip dates on/after`) y deduplicación fila por fila en modo solo anexado (omite entradas `(fecha, dimensión, clave)` existentes sin sobrescribirlas):

- **Google Analytics 4**: Importación directa con Google OAuth en 1 clic (hasta 2 años y 7 dimensiones) o subida de CSV de GA4 (omite comentarios `#`, convierte `YYYYMMDD` y nombres de países).
- **Plausible**: Sube directamente el archivo `.zip` completo (descomprime e importa las 8 tablas principales automáticamente).
- **Umami**: Sube un único CSV bruto de `website_event` (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_name`) — A7s lo agrupa y divide automáticamente en el navegador en hasta 8 tablas diarias; también admite CSV resumidos.
- **Fathom, Simple Analytics y Matomo**: Sube los CSV directamente (admite delimitadores `,` y `;`, `uniques`, `nb_uniq_visitors`, `pathname` y nombres de países).

### Playbook ejecutable para Agentes IA (Claude Code, Codex, Antigravity)

1. Detecta la herramienta instalada en el repositorio y lee su guía Markdown en `https://a7s.ai/es/docs/migrate/<provider>.md`.
2. **Fase 1A**: Importa el historial desde `/es/dashboard/sites/<siteId>/settings#ga4-import` (GA4) o `#import-history` (Plausible/Umami/Fathom/Simple Analytics/Matomo); pausa ante inicio de sesión, 2FA o CAPTCHA.
3. **Fase 1B**: Añade el script de A7s en paralelo sin eliminar la herramienta anterior, replica eventos interactivos dentro de `try/catch` (sin PII), ejecuta pruebas y **detente para revisión**.
4. **Fase 2 (solo tras aprobación explícita)**: Verifica paridad tras 24–72 h vía MCP (`https://a7s.ai/mcp`) y elimina la herramienta antigua.

### Más herramientas (comparativas 2026 y guías de migración)

**Lightweight & Privacy**

- [Pirsch Analytics](/es/docs/migrate/pirsch) · [comparativa](/es/vs/pirsch)
- [Swetrix](/es/docs/migrate/swetrix) · [comparativa](/es/vs/swetrix)
- [Cabin Analytics](/es/docs/migrate/cabin) · [comparativa](/es/vs/cabin)
- [GoatCounter](/es/docs/migrate/goatcounter) · [comparativa](/es/vs/goatcounter)
- [Clicky Web Analytics](/es/docs/migrate/clicky) · [comparativa](/es/vs/clicky)
- [Statcounter](/es/docs/migrate/statcounter) · [comparativa](/es/vs/statcounter)
- [Ahrefs Web Analytics](/es/docs/migrate/ahrefs-web-analytics) · [comparativa](/es/vs/ahrefs-web-analytics)

**Indie & Revenue Analytics**

- [Seline](/es/docs/migrate/seline) · [comparativa](/es/vs/seline)
- [OpenPanel](/es/docs/migrate/openpanel) · [comparativa](/es/vs/openpanel)
- [Vemetric](/es/docs/migrate/vemetric) · [comparativa](/es/vs/vemetric)
- [Rybbit](/es/docs/migrate/rybbit) · [comparativa](/es/vs/rybbit)

**Product, Enterprise & Session Replay**

- [Mixpanel](/es/docs/migrate/mixpanel) · [comparativa](/es/vs/mixpanel)
- [Amplitude](/es/docs/migrate/amplitude) · [comparativa](/es/vs/amplitude)
- [Hotjar (Contentsquare)](/es/docs/migrate/hotjar) · [comparativa](/es/vs/hotjar)
- [Piwik PRO](/es/docs/migrate/piwik-pro) · [comparativa](/es/vs/piwik-pro)

**AI Visibility & GEO Monitors**

- [Peec AI](/es/docs/migrate/peec-ai) · [comparativa](/es/vs/peec-ai)
- [Otterly.AI](/es/docs/migrate/otterly-ai) · [comparativa](/es/vs/otterly-ai)
- [Profound](/es/docs/migrate/profound) · [comparativa](/es/vs/profound)
- [Semrush AI Visibility](/es/docs/migrate/semrush) · [comparativa](/es/vs/semrush)

**China & Asia**

- [51.la (51LA)](/es/docs/migrate/51la) · [comparativa](/es/vs/51la)
