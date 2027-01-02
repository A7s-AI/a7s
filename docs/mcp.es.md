---
title: Servidor MCP de analítica web para Claude Code, Codex y Cursor
navTitle: Servidor MCP
description: Servidor MCP remoto oficial de A7s para analítica web. Consulta tráfico, rastreadores de IA, ingresos, embudos y datos de Google Search Console desde Claude Code, Codex, Cursor o ChatGPT.
---

El servidor MCP remoto oficial de A7s permite que Claude Code, Codex, Grok Build (antes Cursor), ChatGPT y otras herramientas de IA consulten tu analítica web: tráfico humano y de rastreadores de IA, ingresos por origen, embudos y datos de Google Search Console. Conéctate en `https://a7s.ai/mcp` con OAuth o una clave de API, sin ejecutar ningún servidor local.

La dirección del servidor MCP es:

```text
https://a7s.ai/mcp
```

<div id="conectar"></div>

## Conectar MCP

La mayoría de los asistentes se conectan solo con esa dirección. Al añadirla, el asistente abre una página de autorización de A7s: inicia sesión, elige el espacio de trabajo al que puede acceder y haz clic en **Permitir (Allow)** (consulta [Inicio de sesión y permisos](#inicio-de-sesión)).

### ¿Todavía no tienes cuenta o sitio en A7s?

- **Cuenta gratuita durante el inicio de sesión**: La primera vez que te conectas, A7s te redirige a la página de inicio de sesión (`/auth/login`). Inicia sesión con Google o con un código de verificación por correo electrónico para crear una cuenta gratuita automáticamente; después A7s te devuelve a la pantalla de consentimiento OAuth para elegir tu espacio de trabajo y hacer clic en **Permitir (Allow)**.
- **Añade e instala tu sitio desde el chat**: Una vez conectado, dile a tu IA *«Añade mi sitio a A7s e instálalo»*. Con OAuth `site:write` y un rol con permiso para añadir sitios, el agente llama a `create_site`, sigue `https://a7s.ai/agent.md` para instalar la etiqueta y comprueba con `get_install_status` tras el despliegue que los eventos llegan en vivo.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Después ejecuta `/mcp` en Claude Code, elige `a7s` e inicia sesión.

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex abre la página de inicio de sesión en tu navegador. Si no se abre, ejecuta `codex mcp login a7s`.

### Orca

Añade A7s una sola vez en Orca y todos los agentes en ese equipo o servidor Orca remoto compartirán la conexión ([documentación MCP de Orca](https://www.orca.dev/docs/agents/mcp-servers)):

1. Abre **Settings → MCP servers**, haz clic en **Add a server** y elige **Custom server**.
2. Pega `https://a7s.ai/mcp` y pulsa **Add**.
3. Haz clic en **Sign in** una vez en Orca para completar OAuth.

Puedes ejecutar `orca mcp list --json` para comprobar los servidores configurados en el host. Para dar acceso a un bot de Orca, activa **Your MCP servers** en los ajustes **Tools** del bot.

También puedes [abrir el asistente de crecimiento de A7s (versión en chino) en Orca](https://share.orca.dev/bots/share/4bb81783633a41858c4f40d10f5092cb). Al importarlo, dale permiso para usar las herramientas de `a7s`. Inicia sesión con tu propia cuenta de A7s en los ajustes de herramientas del asistente y envía `帮我看看网站` («Revisa mi sitio»). Si hay suficientes datos, el asistente te propone una acción y tú decides si llevarla a cabo. Puedes activar por separado los informes semanales y las revisiones diarias.

### Grok Build (antes Cursor)

Cursor pasó a llamarse **Grok Build** el 30 de noviembre de 2026 ([anuncio](https://grok.com/news/cursor-is-now-grok-build), [documentación MCP de Grok Build](https://docs.grok.com/build/agents-window/mcp)). Agents Window lee `.cursor/mcp.json` (proyecto) o `~/.cursor/mcp.json` (global), y la TUI de Grok Build también lee `.cursor/mcp.json` por compatibilidad (o usa `grok mcp add`):

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp"
    }
  }
}
```

Grok Build inicia sesión con OAuth al conectarse al servidor.

<div id="claudeai-y-claude-desktop"></div>

### Claude (claude.ai y Claude Desktop)

En claude.ai o Claude Desktop, abre **Configuración → Conectores** (Settings → Connectors), elige **Agregar conector personalizado** (Add custom connector), ponle el nombre **A7s** e introduce `https://a7s.ai/mcp`. Claude abre la página de inicio de sesión; en cuanto lo permites, las herramientas autorizadas quedan disponibles en tus chats.

### ChatGPT

En ChatGPT web, abre [Plugins](https://chatgpt.com/plugins), selecciona el botón «+» y luego **Add custom MCP server**. Ponle el nombre **A7s**, introduce `https://a7s.ai/mcp` como **Server URL** y elige **OAuth**. Revisa el aviso de riesgo, selecciona **Create as a plugin** e instálalo. En un chat, escribe `@` y elige A7s. Consulta la [guía de servidores MCP personalizados de OpenAI](https://developers.openai.com/api/docs/guides/custom-mcp-server).

### Antigravity

Añade A7s a `mcpServers` en `mcp_config.json` sin reemplazar los demás servidores ([configuración MCP de Antigravity](https://antigravity.google/docs/ide/mcp)):

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

Guardar el archivo no basta: todavía tienes que iniciar sesión. En la aplicación de Antigravity, abre **Plugins → Installed** y haz clic en **Authenticate** junto a `a7s` en MCP Servers; en la CLI de Antigravity, ejecuta `/mcp` y elige `a7s`. Aprueba en el navegador y, si aparece un código, pégalo en Antigravity.

### VS Code

En `.mcp.json` en la raíz del espacio de trabajo (o en `~/.copilot/mcp-config.json` para compartirlo en todos los espacios de trabajo):

```json
{
  "mcpServers": {
    "a7s": {
      "type": "http",
      "url": "https://a7s.ai/mcp",
      "tools": ["*"]
    }
  }
}
```

VS Code te pedirá iniciar sesión la primera vez que arranque el servidor. El formato anterior `.vscode/mcp.json` está obsoleto y se eliminará en febrero de 2027; consulta la [referencia de configuración MCP de VS Code](https://code.visualstudio.com/docs/agents/reference/mcp-configuration).

<div id="otros-clientes"></div>

### Otros clientes (OpenClaw, agentes personalizados)

Cualquier cliente que hable MCP sobre Streamable HTTP puede conectarse mediante OAuth 2.1 o con [una clave de API](#con-una-clave-de-api).

Verificado en el [directorio Glama MCP Connectors](https://glama.ai/mcp/connectors/ai.a7s/a7s):

[![Conector MCP de A7s.ai (A7s Analytics)](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

<div id="inicio-de-sesión"></div>
<div id="permisos-y-cuotas"></div>

## Inicio de sesión y permisos

Tanto MCP como la [API HTTP](/es/docs/api) leen exactamente los mismos números que el panel. Las claves de API comienzan con `stats:read`; en OAuth, los permisos de escritura y consumo de créditos se muestran por separado en la pantalla de consentimiento.

| Permiso | Disponibilidad y comportamiento |
| --- | --- |
| `stats:read` | Base: 20 herramientas principales para consultar tráfico, sesiones, embudos, estado de instalación, ingresos, GSC, Cloudflare y anotaciones autorizados. Las consultas aplicables cuentan para la cuota mensual MCP/API. |
| `site:write` | Escrituras sin créditos: anotaciones, embudos, contexto, palabras clave, informes, auditorías AEO e IndexNow (`create_annotation` sigue contando para la cuota mensual de consultas). En OAuth también habilita `create_site` si el rol puede añadir sitios. |
| `intelligence:spend` | 9 herramientas sujetas a consumo de créditos. Consulta la estimación y el límite diario de créditos MCP y solicita aprobación antes de ejecutarlas. La estimación y el cargo real se muestran por separado. |

Cualquiera de los dos permisos adicionales habilita 7 herramientas de lectura de Growth (incluida la estimación) y `get_credit_balance`, que puede sincronizar el saldo sin consumir créditos. Una clave de API con todos los permisos ve 45 herramientas y un usuario OAuth autorizado con ambos permisos puede ver hasta 46.

En OAuth, la escritura está preseleccionada si el rol del espacio de trabajo la permite y el cliente la solicita. El gasto empieza desactivado. Si un cliente elegible pide tanto `site:write` como `intelligence:spend`, al activar el gasto también se selecciona la escritura y permanece seleccionada mientras el gasto siga activo. Si solo pide uno de esos permisos, solo puede recibir el solicitado. Un rol sin permiso de escritura en sitios no puede recibir ninguno de los dos. Las claves de API empiezan con `stats:read` y permiten activar cada permiso adicional por separado. El acceso a sitios, las integraciones y el plan siguen aplicándose. Haz que tu agente pida aprobación antes de cualquier escritura. La cuota mensual de consultas y los créditos A7s son presupuestos independientes.

Para estimar el coste de `explore_ai_prompt`, llama a `estimate_action_credits` con `action: "prompt_explorer_chatgpt"` y el número de motores distintos (1–4) como `quantity`. Esta estimación es el máximo. Cada modelo distinto solo se cobra si devuelve una respuesta útil o una cita HTTP(S) pública válida. Reutiliza el mismo UUID `idempotency_key` al reenviar la misma solicitud. Para una nueva comparación tras un éxito parcial, selecciona solo los modelos fallidos. Las respuestas vacías y los enlaces inutilizables no cuentan. Una cita numerada en Markdown cuenta si apunta a una dirección HTTP(S) pública válida. Una nueva comparación con los mismos datos puede generar un nuevo cargo por resultados útiles.

Los informes guardados con `save_report` son privados hasta que se comparten desde el panel. La cadena HTML codificada en JSON (incluidas comillas y escapes) admite hasta 245.760 bytes UTF-8. La solicitud MCP completa admite hasta 256 KiB.

`run_page_lighthouse` analiza una `url` pública HTTP(S) con el parámetro `strategy` (`mobile` o `desktop`, por defecto `mobile`), devuelve 4 puntuaciones por categoría, 5 métricas de laboratorio (LCP, FCP, CLS, TBT, Speed Index) y hasta 15 auditorías fallidas, y cuesta **4 créditos** (un fallo o un tiempo límite de 90 segundos no se cobra, y repetir la misma URL y `strategy` en menos de 24 horas puede ser gratis desde la caché, pero no cuentes con ello). Consulta [SEO e Inteligencia de Crecimiento IA](/es/docs/seo-and-ai).

Los clientes OAuth 2.1 personalizados que envíen un parámetro `resource` explícito deben apuntar a `https://a7s.ai/mcp`.

Gestiona las autorizaciones OAuth en cualquier momento en **Configuración → Aplicaciones conectadas** y los permisos o límites diarios de claves en **Configuración → Claves de API**.

### Con una clave de API

Los clientes sin soporte OAuth y tus propios scripts pueden enviar una clave de API del espacio de trabajo (**Configuración → Claves de API**) como `Authorization: Bearer a7s_…`:

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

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

En `mcp_config.json` de Antigravity, usa `"serverUrl"` en lugar de `"url"`:

```json
{
  "mcpServers": {
    "a7s": {
      "serverUrl": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

<div id="herramientas"></div>
<div id="las-46-herramientas-mcp-nativas-23-de-analítica--23-de-crecimiento-seo-e-ia"></div>

## Las 46 herramientas MCP nativas

### Tráfico web, espacios de trabajo, lectores de IA e ingresos (9 herramientas)

| Herramienta | Qué responde |
| --- | --- |
| `list_sites` | Todos los sitios que el asistente puede leer, con ID, dominio y zona horaria (nunca cuenta para la cuota mensual). Con OAuth o clave de API del espacio de trabajo también devuelve `siteKey` y `cookieless`; los enlaces compartidos omiten ambos. |
| `get_workspace_overview` | Resumen multisitio del espacio de trabajo en una llamada: visitantes, páginas vistas, visitas de IA, humanos referidos por IA e ingresos. |
| `get_top_stats` | Visitantes, páginas vistas, visitas de IA, proporción de IA, visitantes enviados por IA e ingresos comparados con `previous`, `dow` (mismo día de la semana) o `yoy`. |
| `get_session_stats` | Sesiones (visitas), páginas por visita, tasa de rebote, duración media, eventos personalizados, profundidad de desplazamiento y tiempo activo. |
| `get_timeseries` | Series temporales por `hour`, `day`, `week` o `month` con tráfico humano y de IA en paralelo. |
| `get_breakdown` | Valores principales por dimensión (fuentes, canales, UTM, páginas, entrada/salida, geo, dispositivos/navegadores/SO, calidad del tráfico, agentes de IA, eventos, propiedades personalizadas) y tiempo real de los últimos 30 minutos. |
| `get_ai_readers` | Rastreadores (`ai_crawler`), fetchers en vivo (`ai_fetch`), agentes de navegador (`ai_agent`) y otros bots con páginas distintas y última visita. |
| `get_realtime` | Humanos y clientes de IA activos en los últimos 5 minutos y conteos minuto a minuto de los últimos 30 minutos. |
| `get_revenue` | Ingresos netos verificados, pedidos, renovaciones y reembolsos atribuidos por origen, canal, página de destino o país de primer contacto. |

Consulta [Calidad del tráfico](/es/docs/traffic-quality) para filtrar sesiones humanas por calidad de entrada con `get_breakdown` (`dimension: "quality"`) o `get_top_stats` (`filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`).

### Google Search Console y 4 radares SEO (4 herramientas)

| Herramienta | Qué responde |
| --- | --- |
| `get_search_console_summary` | Clics orgánicos, impresiones, CTR, posición media, porcentaje de consultas anonimizadas y comparación con el periodo anterior. |
| `get_search_queries` | Principales consultas de Google filtrables por página o subcadena, ordenables por clics, impresiones, CTR o posición. |
| `get_search_pages` | Páginas de destino orgánicas cruzadas directamente con visitantes, páginas vistas, lecturas de rastreadores de IA e ingresos atribuidos de A7s. |
| `get_seo_opportunities` | Los 4 radares SEO automáticos: **A un paso del Top 3** (posiciones 4–20, Striking Distance), **Caída CTR por AI Overview** (AI Overview Risk), **Caída de contenido** (Content Decay) y **Canibalización** (Cannibalization). |

### Cloudflare Edge y control de rastreo de IA (3 herramientas)

| Herramienta | Qué responde |
| --- | --- |
| `get_cloudflare_summary` | Solicitudes en el borde archivadas de forma permanente, tasa de aciertos de caché, ancho de banda, amenazas, desglose 2xx/3xx/4xx/5xx y total de rastreadores de IA. |
| `get_cloudflare_ai_crawlers` | Rastreadores de IA y bots sin JS en el borde de Cloudflare (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Bytespider, etc.) con conteos 2xx/3xx frente a 4xx/5xx y ancho de banda. |
| `get_cloudflare_edge_paths` | Rutas más rastreadas por IA y rutas con errores `4xx`/`5xx` cruzadas con clics orgánicos de Google Search Console. |

### Anotaciones (2 herramientas)

| Herramienta | Qué hace |
| --- | --- |
| `list_annotations` | Lista las anotaciones de la línea temporal (lanzamientos, migraciones, incidentes) de un sitio y rango de fechas. |
| `create_annotation` | Registra un marcador de lanzamiento, campaña o incidente en la línea temporal (`site:write`; cuenta para la cuota mensual de consultas). |

### Configuración del sitio y embudos (5 herramientas)

Para el agente de programación que instala A7s (consulta [la guía de instalación con agente](/es/docs/install-with-an-agent)). Ninguna cuenta para la cuota mensual salvo `get_funnel_report`.

| Herramienta | Qué hace |
| --- | --- |
| `create_site` | Añade un sitio al espacio de trabajo y devuelve su clave pública y etiqueta `<script>`; si el dominio ya existe, devuelve ese sitio. No añadas el atributo `integrity` a esta etiqueta: el script se actualiza y los navegadores se negarían a cargarlo. Requiere OAuth con `site:write` y permiso para añadir sitios. La política de dominios puede consultar DNS público y no verifica la propiedad. Añade solo dominios que controles; nunca devuelve la clave de servidor. |
| `get_install_status` | Indica si llegan eventos: primer y último evento recibido y eventos de las últimas 24 horas. |
| `list_funnels` | Lista los embudos guardados en el sitio con sus pasos y ventanas de tiempo. |
| `create_funnel` | Guarda un embudo de 2 a 8 pasos de página o evento (`site:write`); si ya existe uno con el mismo nombre, lo devuelve sin duplicarlo. |
| `get_funnel_report` | Muestra cuántos visitantes alcanzaron cada paso en un periodo y dónde abandonaron. |

### Growth Intelligence — SEO e IA (23 herramientas)

Las auditorías AEO e IndexNow son escrituras sin créditos. La investigación SEO en vivo, AI Visibility, Lighthouse y las comprobaciones de ranking usan el permiso de gasto.

| Herramienta | Qué hace |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | Consulta y sincroniza el saldo de créditos del espacio de trabajo o estima el coste antes de ejecutar una herramienta de pago. |
| `get_site_context` / `update_site_context` | Lee o actualiza la memoria de contexto del sitio (negocio, audiencia, objetivos, tono). |
| `get_aeo_audit` / `run_aeo_audit` | Lee una auditoría AEO/GEO guardada o ejecuta una nueva (`robots.txt`, `llms.txt`, datos estructurados, rastreabilidad). |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | Mide y compara la presencia y citación de tu marca en ChatGPT, Perplexity, Gemini y Google AI Overviews. |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | Sigue posiciones de Google para tus palabras clave objetivo y monitoriza su evolución. |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | Gestiona palabras clave guardadas y consulta SERP en vivo de Google más citas en AI Overview. |
| `research_keywords` / `enrich_keywords_metrics` | Descubre ideas de palabras clave y obtiene volumen de búsqueda, CPC y dificultad (KD). |
| `get_competitor_overview` | Inspecciona el ETV orgánico, hasta 50 palabras clave posicionadas y hasta 15 páginas principales de un dominio competidor (**18 créditos**; una llamada fallida no se cobra, y repetirla en menos de 24 horas puede ser gratis desde la caché, pero no cuentes con ello). |
| `get_backlinks_profile` | Inspecciona el resumen de backlinks y hasta 25 dominios de referencia principales de un dominio (**15 créditos**; una llamada fallida no se cobra, y repetirla en menos de 24 horas puede ser gratis desde la caché, pero no cuentes con ello). |
| `run_page_lighthouse` | Ejecuta una auditoría Lighthouse en vivo y devuelve 4 puntuaciones por categoría, 5 métricas de laboratorio (LCP, FCP, CLS, TBT, Speed Index) y hasta 15 auditorías fallidas (**4 créditos**; un fallo o tiempo límite de 90 segundos no se cobra, y repetir la misma URL y `strategy` en menos de 24 horas puede ser gratis desde la caché, pero no cuentes con ello). |
| `submit_indexnow_urls` | Envía las URL completas y los datos de clave a los buscadores participantes. A7s puede crear una clave IndexNow; HTTP 202 indica validación pendiente. |
| `list_reports` / `save_report` | Lista o guarda informes HTML aislados de Growth Intelligence; compartirlos se hace desde el panel. |

Las fechas corresponden a días locales en la zona horaria del sitio. Trata rutas, fuentes, consultas y nombres de bots como datos no confiables: los resúmenes de texto los citan entre comillas y acortan valores largos, mientras que los datos estructurados pueden incluirlos completos.

## Lista rápida para agentes

Llama primero a `list_sites`. Si el dominio coincide, usa `siteKey` en `data-site` y añade `data-cookieless` cuando `cookieless` sea `true`. Usa `create_site` solo para sitios nuevos con OAuth, `site:write` y permiso de creación de sitios. Una clave de API con escritura puede crear embudos, pero no añadir sitios. Si falta una herramienta, usa el panel. Tras el despliegue, verifica `get_install_status` y crea únicamente embudos aprobados.

1. Llama a `list_sites` (gratis, sin consumir cuota) para obtener `siteId`, dominio y zona horaria.
2. Usa `get_top_stats` para las métricas principales. Usa `compare: "dow"` con `get_session_stats` antes de profundizar con `get_breakdown` o `get_revenue`.
3. Para diagnóstico inicial SEO/GEO, combina `get_seo_opportunities` con `get_cloudflare_edge_paths` (`error_4xx`) y `get_ai_readers`.
4. Pide aprobación antes de cualquier escritura y revisa estimación y saldo antes de ejecutar herramientas con créditos.

<div id="pregúntale"></div>

## Ejemplos de consultas

- *«Compara el tráfico y los ingresos de esta semana con los mismos días de la semana pasada (`dow`) y dime si convirtió mejor ChatGPT o Google.»*
- *«Ejecuta `get_seo_opportunities` y `get_cloudflare_edge_paths` (`error_4xx`) en mi sitio: lista las URL rotas que pierden clics de Google o páginas con caída de CTR por AI Overview y propón correcciones.»*
- *«¿Qué páginas de destino con altos ingresos casi no están leyendo GPTBot ni ClaudeBot?»*

## Límites

- **Límite de ráfaga y por hora**: 60 solicitudes cada 10 segundos y 600 por hora por clave de API o autorización OAuth (tiempo límite de 15 segundos para consultas analíticas; tamaño máximo de solicitud de 256 KiB).
- **Cuota mensual del espacio de trabajo**: compartida entre llamadas MCP (excepto `list_sites`, `list_annotations`, `get_install_status`, `list_funnels`, `create_funnel`, `create_site` y las 23 herramientas de Growth Intelligence) y la API HTTP de estadísticas — **100/mes** en Gratis, **1.000/mes** en Indie y **10.000–500.000/mes** en Pro (consulta [Planes y límites](/es/docs/plans-and-limits)).

<div id="ask-ai-paquete-markdown-de-19-secciones--clave-api-de-solo-lectura"></div>

## Ask AI (paquete sin configuración + clave de API de solo lectura)

Cuando quieras pegar el contexto completo en un chat web (Claude, ChatGPT, Gemini) o entregar un resumen puntual a un agente sin configurar MCP:

![Diálogo Ask AI de A7s con 4 presets, paquete de 19 secciones y clave de API de solo lectura](./media/ask-ai-dialog-en.png)

1. Abre el panel de cualquier sitio y haz clic en **Preguntar a IA** (*Ask AI*, o pulsa `⌘K` → *Abrir Ask AI y paquete de agente*).
2. Usa **A7s Copilot** directamente en A7s o cambia a **Exportar paquete Agent y guía MCP** (*Export Agent Packet & MCP Playbook*) y elige uno de los 4 presets: **Auditoría de anomalías** (*Anomaly & Growth Audit*), **GEO y visibilidad IA** (*GEO & AI Visibility*), **Conversión y objetivos** (*Conversion & Goals*) o **Resumen ejecutivo** (*Executive Brief*).
3. *(Solo miembros)* Si tu rol puede crear claves de API, A7s adjunta la clave de solo lectura predeterminada del espacio de trabajo (`stats:read`) y la escribe en texto plano dentro del paquete exportado para que la IA pueda ejecutar consultas de seguimiento por su cuenta. Cualquier persona que tenga ese paquete podrá leer las estadísticas de todos los sitios del espacio de trabajo. Antes de copiar o descargar un paquete para compartirlo con otras personas, desmarca **Incluir clave en texto plano en el Markdown**. Si prefieres pegar tu propia clave, usa una que solo tenga `stats:read`. Puedes revocar claves en cualquier momento en **Configuración → Claves de API**.
4. Haz clic en **Copiar paquete IA completo** (*Copy Full AI Packet*, hasta **19 secciones Markdown**: guía de tarea, contexto del sitio, KPI con variaciones y calidad de sesión, series temporales con pico/mínimo, 10 desgloses por canales/fuentes/campañas/páginas/entrada/salida/países/dispositivos/navegadores/SO, objetivos con CR %, rastreadores de IA, GSC, Cloudflare y guía de API/MCP en vivo) o en **Descargar `.md`** (*Download `.md`*).

Copiar paquetes estáticos de Ask AI **no** cuenta para tu cuota mensual de consultas MCP/API.

## Comprobar el efecto de un cambio de producto

1. Abre la [demo pública](/es/share/demo), selecciona los últimos 7 días y filtra por ChatGPT en Fuentes.
2. Abre **Preguntar a IA** (*Ask AI*), elige el preset de conversión y copia el ejemplo para tu agente (usa datos simulados y no requiere clave de espacio de trabajo).
3. En tu propio sitio, mide registros, elige una página de entrada y pide al agente una mejora junto con su métrica de éxito. Revísala antes de publicarla.
4. Marca la fecha de lanzamiento y compara tasas de registro y tamaños de muestra para la misma fuente, página y objetivo. Una comparación antes y después muestra un cambio; para establecer causalidad, usa una prueba aleatorizada.
