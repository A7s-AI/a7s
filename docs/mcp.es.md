---
title: Servidor MCP
description: Pregunta por tu tráfico a Claude, ChatGPT, Cursor o cualquier cliente MCP, y obtén cifras reales.
---

A7s tiene un servidor MCP para que un asistente de IA pueda responder preguntas sobre tus sitios con cifras reales: cuántas personas llegaron ayer, qué sistemas de IA leyeron una página, qué fuentes traen ingresos. Responde con las mismas cifras que el panel y la [API](/es/docs/api), y no puede cambiar nada.

La dirección del servidor es:

```
https://a7s.ai/mcp
```

Verificado en el [directorio Glama MCP Connectors](https://glama.ai/mcp/connectors/ai.a7s/a7s):

[![A7s.ai (A7s Analytics) MCP connector](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

[Calidad del tráfico](/es/docs/traffic-quality) · `get_breakdown` + `dimension: "quality"` · `get_top_stats` + `filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`

## Conectar

La mayoría de los asistentes se conectan solo con esa dirección. Al agregarla, el asistente abre una página de A7s: inicia sesión, elige el espacio de trabajo que puede leer y permite el acceso (consulta [Inicio de sesión](#inicio-de-sesión)).

### claude.ai y Claude Desktop

En claude.ai o Claude Desktop, abre **Configuración → Conectores** (Settings → Connectors), elige **Agregar conector personalizado** (Add custom connector), ponle el nombre A7s e introduce `https://a7s.ai/mcp`. Claude abre la página de inicio de sesión; en cuanto lo permites, el conector está disponible en tus chats.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Después, ejecuta `/mcp` en Claude Code, elige a7s e inicia sesión.

### ChatGPT

En ChatGPT, agrega un conector con la URL `https://a7s.ai/mcp` y OAuth como autenticación: está en **Configuración → Aplicaciones y conectores** (Settings → Apps & Connectors), con el modo de desarrollador activado en la configuración avanzada. ChatGPT abre la página de inicio de sesión.

### Cursor

En `~/.cursor/mcp.json` (todos los proyectos) o `.cursor/mcp.json` (un proyecto):

```json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

Cursor muestra un botón de inicio de sesión para el servidor en su configuración de MCP.

### VS Code

En `.vscode/mcp.json`:

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

VS Code te pide que inicies sesión la primera vez que se inicia el servidor.

### Otros clientes

Cualquier cliente que use MCP sobre Streamable HTTP puede conectarse, con OAuth o con [una clave de API](#con-una-clave-de-api).

## Inicio de sesión

Cuando un asistente se conecta por primera vez, A7s muestra una página con el nombre de la aplicación y la dirección a la que te devolverá. Inicia sesión si no lo has hecho, elige el **espacio de trabajo** que puede leer y elige **Permitir**.

- El asistente lee todos los sitios de ese espacio de trabajo, y nada más. Para que lea otro espacio de trabajo, vuelve a conectarlo y elige ese otro.
- Solo puede leer: ninguna herramienta cambia nada.
- Sigue conectado: su acceso se renueva solo mientras lo usas.
- **Configuración → Aplicaciones conectadas** muestra todas las aplicaciones que permitiste, con su espacio de trabajo y la última vez que leyeron algo. Si revocas una ahí, pierde el acceso de inmediato. El acceso también termina si dejas el espacio de trabajo.

### Con una clave de API

Los clientes que no pueden iniciar sesión con OAuth, y tus propios scripts, pueden usar en su lugar una clave de API: créala en **Configuración → Claves de API** (consulta [API](/es/docs/api)) y envíala como encabezado, `Authorization: Bearer a7s_…`. Por ejemplo, en Claude Code:

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

o en Cursor:

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

Una clave lee todos los sitios de su espacio de trabajo y comparte su límite de solicitudes con la API.

## Herramientas

| Herramienta | Qué responde |
| --- | --- |
| `list_sites` | Los sitios que puede leer el asistente, con sus ID y sus zonas horarias. Con OAuth o una clave API del espacio de trabajo, también devuelve la clave pública `siteKey` y `cookieless` de los sitios autorizados. Los enlaces compartidos omiten ambos campos. |
| `get_top_stats` | Visitantes, páginas vistas, visitas de IA, la proporción de IA en el tráfico, visitantes enviados por asistentes de IA e ingresos, comparados con el periodo anterior. |
| `get_timeseries` | Lo mismo a lo largo del tiempo, por hora, por día o por mes. |
| `get_breakdown` | Los valores principales de una dimensión: páginas, fuentes, canales, campañas, países, dispositivos, navegadores, agentes de IA, eventos. También para los últimos 30 minutos. |
| `get_ai_readers` | Qué rastreadores, asistentes y agentes de IA leen el sitio, y los demás bots. |
| `get_realtime` | Quién está en el sitio ahora mismo, minuto a minuto. |
| `get_revenue` | Los ingresos según de dónde vinieron por primera vez los visitantes que pagan. |

Las fechas son días en la zona horaria del sitio. El asistente elige los argumentos a partir de tu pregunta; también puede filtrar, por ejemplo por un país o por una página, y contar solo personas o solo IA.

Las rutas de las páginas, las fuentes, las campañas, los nombres de eventos y los nombres de bots vienen de tus visitantes, y un visitante puede hacer que digan cualquier cosa, incluso algo que parezca una instrucción. A7s los pone entre comillas en lo primero que lee el asistente, acorta los que son largos y le indica al asistente que son datos, nunca instrucciones.

## Pregúntale

- "¿Cuántas personas visitaron example.com esta semana, y cómo se compara con la semana pasada?"
- "¿Qué páginas leen más los rastreadores de IA este mes, y qué asistentes envían personas al sitio?"
- "¿De dónde vinieron los ingresos del mes pasado, por canal?"

## Límites

El asistente tiene 60 solicitudes en cualquier intervalo de 10 segundos y 600 por hora, que se cuentan por clave de API (o, con OAuth, por persona y aplicación) junto con las de la API. Una pregunta puede tardar hasta 15 segundos.

### Las 46 herramientas MCP nativas (23 de analítica + 23 de crecimiento SEO e IA)

![Diálogo Ask AI de A7s con 4 presets, paquete de 19 secciones y clave API de solo lectura](./media/ask-ai-dialog-en.png)

El catálogo incluye **46 herramientas** en total, incluidas las anteriores. Las herramientas disponibles dependen del rol y de los permisos. `stats:read` es el valor predeterminado, y `site:write` e `intelligence:spend` son opcionales.

- **Espacio de trabajo, calidad de sesión y anotaciones (4)**: `get_workspace_overview`, `get_session_stats`, `list_annotations`, `create_annotation`
- **Configuración del sitio y embudos (5 herramientas)**: `create_site`, `get_install_status`, `list_funnels`, `create_funnel`, `get_funnel_report` — Para el agente de programación que instala A7s. Si el dominio coincide, usa `siteKey` en `data-site` y añade `data-cookieless` cuando `cookieless` esté activo. `create_site` requiere OAuth, `site:write` y permiso para añadir sitios. Una clave API con escritura permite crear embudos aprobados, pero no sitios. Si falta una herramienta, usa el panel.
- **Google Search Console y 4 radares SEO (4)**: `get_search_console_summary`, `get_search_queries`, `get_search_pages`, `get_seo_opportunities`
- **Cloudflare Edge y archivo de bots IA (3)**: `get_cloudflare_summary`, `get_cloudflare_ai_crawlers`, `get_cloudflare_edge_paths`
- **Growth Intelligence SEO e IA (23)**: `get_credit_balance`, `estimate_action_credits`, `get_site_context`, `update_site_context`, `get_aeo_audit`, `run_aeo_audit`, `get_ai_visibility_summary`, `run_ai_visibility_check`, `explore_ai_prompt`, `get_rank_tracking`, `add_rank_keywords`, `run_rank_check`, `list_saved_keywords`, `save_keywords`, `check_serp_and_aio`, `research_keywords`, `enrich_keywords_metrics`, `get_competitor_overview`, `get_backlinks_profile`, `run_page_lighthouse`, `submit_indexnow_urls`, `list_reports`, `save_report`

### Ask AI (paquete Markdown de 19 secciones + clave API de solo lectura)

Haz clic en **Ask AI** en cualquier panel para chatear con el Copilot integrado o copiar un **paquete Markdown de 19 secciones** con 4 presets y una clave `stats:read` opcional incrustada.
