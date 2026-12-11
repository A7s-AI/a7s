---
title: Instalar con un agente
description: Unas instrucciones para Claude Code, Codex o Cursor que agregan A7s a tu proyecto.
---

Un agente de programación puede agregar A7s a un proyecto antes de que tú encuentres el archivo de layout adecuado. Pega las instrucciones de abajo en Claude Code, Codex, Cursor o cualquier agente que trabaje en tu repositorio. Antes, sustituye `SITE_KEY` en la primera línea por la clave de tu sitio; A7s te la muestra cuando agregas el sitio.

```text
La clave de mi sitio en A7s es SITE_KEY. Agrega la analítica web de A7s a este proyecto.

1. Busca dónde se genera el <head> de todas las páginas (por ejemplo, app/layout.tsx en Next.js, index.html en una aplicación de Vite o la plantilla base de un sitio renderizado en el servidor) y agrega estas dos líneas dentro de <head>, una sola vez y en este orden:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   El script cuenta las páginas vistas por sí solo, incluidos los cambios de ruta en las aplicaciones de una sola página. No agregues ningún otro código de páginas vistas.
2. Si el proyecto tiene un proceso de pago que termina en su propia página de confirmación o de agradecimiento, registra ahí cada pago una vez:
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   con el importe real en unidades de la moneda (no en centavos), el código ISO de la moneda y el ID del pedido.
3. Si los pagos se confirman en el servidor (un webhook de pagos), obtén el ID de visitante con window.a7s('visitor', (id) => ...) cuando empiece el proceso de pago, pásalo al proceso de pago (por ejemplo, en los metadatos del pago) y haz que el webhook registre cada pago, renovación y reembolso como se explica en https://a7s.ai/es/docs/revenue, con el mismo ID de pedido.
4. Si el sitio tiene su propio código de servidor o de borde de red (middleware o proxy de Next.js, Express, Hono, un Cloudflare Worker), envía las solicitudes de clientes automatizados como se explica en https://a7s.ai/es/docs/server-side.
5. Lee la clave secreta de la variable de entorno A7S_SECRET_KEY. Nunca la pongas en código del lado del cliente ni en el repositorio; yo me encargo de configurar la variable.
6. No envíes a A7s nombres, direcciones de correo electrónico ni ID de usuario, y no quites otras herramientas de analítica.
7. Cuando termines, haz una lista de los archivos que cambiaste y dime cómo comprobar que funciona.
```

## Toda la configuración desde una sola dirección

El prompt de arriba termina en la etiqueta y los ingresos. Para todo lo demás, dale a tu agente el manual, junto con la clave de tu sitio:

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

`https://a7s.ai/agent.md` está escrito para agentes de programación. Los guía por la etiqueta, los rastreadores de IA desde tu servidor, los eventos personalizados para las acciones que importan en tu producto (el agente los propone y espera tu aprobación), los ingresos, los embudos (recibes un enlace por embudo y lo confirmas en A7s con un clic), la importación del historial de tu herramienta anterior y el servidor MCP. La página de instalación de cada sitio en A7s copia un prompt que ya apunta a él.

## Comprueba el resultado

- El código auxiliar y la etiqueta están en el `<head>` de todas las páginas, una sola vez. Una página que carga la etiqueta dos veces cuenta cada vista dos veces.
- La clave de la etiqueta es la que A7s muestra para este sitio.
- La clave secreta solo está en la configuración de tu entorno, nunca en un archivo que haya cambiado el agente.
- Después de desplegar, abre el sitio en un navegador: la visita aparece en el panel.

Si prefieres hacerlo a mano, sigue [Primeros pasos](/es/docs).
