---
title: Instalar con un agente
description: Unas instrucciones para Claude Code, Codex o Antigravity que agregan A7s a tu proyecto.
---

Pega este prompt en Claude Code, Codex o Antigravity. Sustituye las dos apariciones de `SITE_KEY` por la clave pública (`s_…`) de la página de instalación del sitio. Si usas el modo sin cookies o un proxy, copia la etiqueta configurada en esa página. El agente puede completar la instalación básica sin acceso a internet.

```text
La clave de mi sitio en A7s es SITE_KEY. Agrega la analítica web de A7s a este proyecto.

1. Busca dónde se genera el <head> de todas las páginas (por ejemplo, app/layout.tsx en Next.js, index.html en una aplicación de Vite o la plantilla base de un sitio renderizado en el servidor) y agrega estas dos líneas dentro de <head>, una sola vez y en este orden:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   No añadas el atributo integrity a esta etiqueta. El script se actualiza y los navegadores se negarían a cargarlo.
   Usa el script configurado. Conserva la privacidad de URL, las máscaras, la función de filtrado y la política de referencia. Para activar la versión de privacidad, cambia la URL y los atributos.
   El script cuenta las páginas vistas por sí solo, incluidos los cambios de ruta en las aplicaciones de una sola página. No agregues ningún otro código de páginas vistas.
   Conserva la CSP, los controles de consentimiento y los atributos personalizados. Si no puedes leer la documentación, instala y verifica solo la etiqueta e indica qué pasos omitiste.
2. Para pagos, lee primero https://a7s.ai/es/docs/revenue.md. Usa una sola vía por pedido. Prioriza el conector nativo, luego un webhook propio. Solo si no hay ninguno, registra el pago confirmado una vez con el importe, la moneda y el ID de pedido reales.
3. Nunca retrases el pago. Lee window.a7s?.('visitor') de forma síncrona en el navegador con try/catch. Añade a7s_visitor_id a los metadatos solo si recibes un ID válido de 32 caracteres hexadecimales en minúsculas. En caso contrario, omítelo y continúa de inmediato. No esperes un callback.
4. Omite los sitios estáticos. Antes de registrar rastreadores, lee https://a7s.ai/es/docs/server-side.md e integra el ejemplo de tu entorno en el middleware existente. Si falta la plantilla, omite los cambios del servidor y explica por qué.
5. Lee la clave secreta de la variable de entorno A7S_SECRET_KEY. Nunca la pongas en código del lado del cliente ni en el repositorio; yo me encargo de configurar la variable.
6. No envíes a A7s nombres, direcciones de correo electrónico ni ID de usuario, y no quites otras herramientas de analítica.
7. Cuando termines, haz una lista de los archivos que cambiaste y dime cómo comprobar que funciona.
```

## Toda la configuración desde una sola dirección

Para la configuración completa, usa la guía en línea. Sustituye `SITE_KEY` por la clave pública o quita `?site=SITE_KEY` para que el agente te ayude a buscar o añadir el sitio. Si el sitio no usa cookies, añade `&cookieless=1` al final de la URL que contiene tu clave.

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

La guía en inglés pide al agente que responda en tu idioma y solicite tu aprobación antes de añadir eventos personalizados. MCP es opcional. Con las herramientas adecuadas, el agente puede añadir sitios y crear los embudos aprobados. Si no, recibirás enlaces de confirmación en A7s. Tu herramienta de analítica actual seguirá activa.

## Comprueba el resultado

- El código auxiliar y la etiqueta están en el `<head>` de todas las páginas, una sola vez. Una página que carga la etiqueta dos veces cuenta cada vista dos veces.
- La clave de la etiqueta es la que A7s muestra para este sitio.
- La clave secreta solo está en la configuración de tu entorno, nunca en un archivo que haya cambiado el agente.
- Después de desplegar, abre el sitio en un navegador: la visita aparece en el panel.

Si prefieres hacerlo a mano, sigue [Primeros pasos](/es/docs).

## ¿Empiezas un proyecto nuevo desde cero?

Si aún no tienes un sitio web y quieres que tu agente de programación construya un producto nuevo desde cero, utiliza [A7s Builder](https://builder.a7s.ai/es/?utm_source=a7s_docs&utm_medium=docs&utm_campaign=docs_install_with_agent&utm_content=es) (código abierto MIT · [GitHub](https://github.com/A7s-AI/a7s-builder) · Guía para agentes: `https://builder.a7s.ai/start.md`). Incluye Cloudflare Workers, D1, R2, integraciones de pago y analítica de A7s listos para usar.
