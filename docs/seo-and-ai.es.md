---
title: SEO e Inteligencia de Crecimiento IA
description: Audita la preparación para rastreadores de IA, ejecuta auditorías Live Lighthouse asíncronas con Core Web Vitals y Copy Fix Prompt, y explora la demo de solo lectura.
---

Cada sitio en **A7s Analytics** ofrece dos modos en su barra superior: **Analytics** para tráfico en vivo, recorridos de visitantes, embudos e ingresos, y **SEO & AI** para rastreabilidad técnica, posicionamiento, visibilidad en IA y velocidad de página.

Si quieres ver el flujo completo sin iniciar sesión, abre la [demo de solo lectura de SEO & AI](/es/share/demo/seo-ai) para `demo.a7s.ai`.

## Seis módulos en SEO & AI

Cambia a **SEO & AI** desde la barra superior de cualquier sitio o abre el menú desplegable contiguo para saltar directamente a un módulo. A7s recuerda la última subpágina de SEO & AI abierta en cada sitio.

| Módulo | Ruta | Qué incluye |
| --- | --- | --- |
| **AI Visibility** | `.../ai-visibility` | Menciones de marca, cuota de citas y seguimiento en motores de IA. |
| **Keywords & SEO** | `.../seo` | Investigación de palabras clave, SERP en vivo, competidores y perfil de backlinks. |
| **Rank Tracking** | `.../rank-tracking` | Posiciones diarias y bajo demanda en Google junto con monitoreo de AI Overviews. |
| **AEO & Speed** | `.../audit` | Permisos de rastreadores de IA (`robots.txt`), `/llms.txt`, JSON-LD, **Live Lighthouse** y Core Web Vitals, e IndexNow. |
| **Reports & Memory** | `.../reports` | Memoria persistente del sitio e informes HTML compartibles. |
| **Copilot** | `.../chat` | Asistente de crecimiento IA a pantalla completa con acceso a analítica, Search Console, Cloudflare y herramientas SEO. |

## Navegación rápida y accesos directos

Puedes abrir **AEO & Speed** y **Live Lighthouse** desde distintos puntos del panel:

- **Selector superior y menú**: Haz clic en **SEO & AI** para volver a tu última subpágina o despliega el menú para abrir cualquiera de los seis módulos o el acceso fijado **Live Lighthouse Audit** (`.../audit#lighthouse`).
- **Paleta de comandos (`⌘K`)**: Busca `lighthouse`, `speed`, `aeo`, `cwv` o `rank tracking` para ir directamente a la sección correspondiente.
- **Anclas de sección en AEO & Speed**: Accede directo a `#ai-bots` (**AI Crawlers**), `#lighthouse` (**Live Lighthouse**), `#findings` (**Findings**) o `#indexnow` (**IndexNow & GSC**).
- **Enlaces contextuales**: Disponibles en la lista de **Sites**, en la pantalla de espera del primer evento, en los paneles de **AI Traffic** y **Cloudflare**, y en las tarjetas de resultados de Lighthouse en **Copilot**.

## Auditorías Live Lighthouse asíncronas

En **AEO & Speed → Live Lighthouse** (`#lighthouse`) puedes auditar cualquier URL pública de tu sitio en modo **Mobile** o **Desktop**.

### Ejecución asíncrona y persistencia

- **Sondeo en segundo plano**: Al iniciar una auditoría se lanza una tarea asíncrona que consulta el estado cada 2,5 segundos (hasta ~2,5 minutos en el navegador, con un margen de 130 segundos para páginas más lentas). Cambiar de pestaña no cancela el análisis en curso.
- **Guardado por sitio**: Los resultados completados se guardan por sitio para que, al recargar o volver más tarde, veas las últimas puntuaciones Mobile y Desktop, Core Web Vitals, problemas y marca de tiempo.

### Créditos, caché de 24 horas y permisos

- **Comprobaciones AEO gratuitas**: Los rastreos AEO estándar (`robots.txt`, `/llms.txt`, datos estructurados e higiene técnica) y los envíos de IndexNow cuestan **0 créditos**.
- **Coste de Live Lighthouse**: Una auditoría Live Lighthouse nueva consume **4 créditos**.
- **Caché de 24 horas**: Volver a comprobar la misma URL y estrategia dentro de las **24 horas** en el mismo espacio de trabajo usa la caché con **0 créditos**.
- **Sin cobro en caso de fallo**: Si la página excede el tiempo de espera, bloquea pruebas automatizadas o el servicio de auditoría está temporalmente ocupado o no disponible, **no se descuentan créditos**.
- **Miembros de solo lectura**: Los miembros con rol de lectura pueden revisar resultados guardados y copiar prompts de corrección, pero no pueden iniciar análisis con consumo de créditos ni modificar ajustes. Consulta [Planes y límites](/es/docs/plans-and-limits) para ver las cuotas mensuales de créditos.

## Core Web Vitals y lista de problemas accionables

Cada resultado enriquecido de Live Lighthouse muestra:

- **Puntuaciones por categoría**: Performance, Accessibility, Best Practices y SEO (0–100).
- **Franja de Core Web Vitals** con calificación (**Good**, **Needs improvement**, **Poor**):
  - **LCP**: Good `<= 2.5s`, Needs improvement `<= 4.0s`
  - **FCP**: Good `<= 1.8s`, Needs improvement `<= 3.0s`
  - **CLS**: Good `<= 0.10`, Needs improvement `<= 0.25`
  - **TBT**: Good `<= 200 ms`, Needs improvement `<= 600 ms`
  - **Speed Index**: Good `<= 3.4s`, Needs improvement `<= 5.8s`
- **Problemas priorizados**: Auditorías fallidas clasificadas por gravedad (**Critical** y **Warning**) con ahorro estimado en tiempo y bytes y evidencias de recursos afectados.

## Flujo de Copy Fix Prompt

Convierte los hallazgos de Lighthouse en cambios de código con tu agente de programación:

1. Ejecuta o abre una auditoría **Live Lighthouse** guardada en **AEO & Speed**.
2. Haz clic en **Copy Fix Prompt** para copiar un prompt estructurado con todos los problemas prioritarios, usa **Preview** para revisarlo o copia el prompt de un problema individual desde su fila.
3. Pégalo en **Claude Code**, **Codex** o **Cursor** para localizar la causa raíz y aplicar correcciones mínimas.
4. Despliega el cambio y vuelve a comprobarlo tras expirar la caché para confirmar la mejora.

También puedes invocar `run_page_lighthouse` desde tu agente mediante el [servidor MCP](/es/docs/mcp) (requiere `intelligence:spend`, 4 créditos, 0 créditos si acierta la caché de 24 horas del espacio de trabajo).

## Demo oficial de solo lectura

La demo pública oficial (`/es/share/demo`) incluye una vista de solo lectura de **SEO & AI** en [/es/share/demo/seo-ai](/es/share/demo/seo-ai):

- Explora los seis módulos con `?tab=ai-visibility`, `?tab=seo`, `?tab=rank-tracking`, `?tab=audit`, `?tab=reports` o `?tab=chat` (y `#lighthouse` en `audit`).
- Navegar por los datos simulados de `demo.a7s.ai`, cambiar de pestaña y copiar Fix Prompts funciona libremente sin cuenta; las acciones en vivo muestran un aviso para iniciar sesión en tu propio sitio.
- Esta vista solo está habilitada en el sitio oficial `/share/demo`: los enlaces compartidos de clientes no muestran SEO & AI y el modo `?embed=true` está desactivado en `/share/demo/seo-ai`.

## Documentación relacionada

- [Integraciones](/es/docs/integrations): Conecta Google Search Console y Cloudflare para alimentar SEO & AI con clics orgánicos y rastreadores en el borde.
- [Servidor MCP y Ask AI](/es/docs/mcp): Usa `get_aeo_audit`, `run_aeo_audit`, `run_page_lighthouse` y otras 43 herramientas nativas desde tu agente.
- [Planes y límites](/es/docs/plans-and-limits): Créditos mensuales de SEO & AI según tu plan.
