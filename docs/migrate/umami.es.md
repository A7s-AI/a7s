---
title: Umami
description: Unas instrucciones que pasan un sitio de Umami a A7s, eventos e ingresos incluidos.
---

## Importar historial de Umami (CSV de eventos dividido automáticamente en 8 tablas o CSV resumido)

Sube tu CSV bruto `website_event` de Umami (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`) directamente en **Ajustes del sitio → `#import-history`**: A7s lo agrupa automáticamente en el navegador en hasta **8 tablas diarias** con fecha de corte automática y deduplicación fila por fila en modo solo anexado.

Umami se carga con un script de Umami Cloud o de tu propio servidor, con un atributo `data-website-id`. Los eventos se envían con `umami.track('name', data)`, o mediante atributos `data-umami-event` en enlaces y botones. Los ingresos son un evento con `revenue` y `currency` en sus datos.

| Umami | A7s |
| --- | --- |
| el script de Umami | la etiqueta de script de A7s |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` con `data-umami-event-plan="pro"` | un controlador de clics que llama a `a7s('signup', { plan: 'pro' })` |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })`, con tu ID del pedido |
| `umami.identify(…)` | nada: A7s no identifica a las personas |

Umami no guarda nada en el navegador. A7s guarda un ID aleatorio de forma predeterminada; si quieres mantener esa característica, usa el [modo sin cookies](/es/docs/privacy-options).

## Las instrucciones

```text
La clave de mi sitio en A7s es SITE_KEY. Pasa la analítica de este proyecto de Umami a A7s en dos pasos. Haz ahora el paso 1 y luego detente.

Paso 1, en paralelo:
- Agrega estas dos líneas, en este orden, dentro de <head> en todas las páginas, una sola vez, junto al script de Umami:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  No añadas el atributo integrity a esta etiqueta. El script se actualiza y los navegadores se negarían a cargarlo.
  El script cuenta las páginas vistas por sí solo, incluidos los cambios de ruta. No agregues llamadas de páginas vistas.
- Junto a cada llamada umami.track(name, data), agrega window.a7s?.(name, data) con los mismos datos (cadenas, números o booleanos), 16 como máximo. Deja las llamadas a Umami donde están.
- Para los elementos con atributos data-umami-event, agrega un controlador de clics que llame a window.a7s?.(name, props), tomando props de los atributos data-umami-event-*.
- Donde Umami reciba revenue y currency, agrega window.a7s?.('revenue', { amount, currency, orderId }) con el ID del pedido que conozca el código de alrededor. Si no hay ninguno, dímelo en lugar de inventarte uno.
- No pases a A7s los datos de umami.identify(), direcciones de correo electrónico ni nombres.
- Al final, haz una lista de todos los eventos que trasladaste y de todos los que no pudiste trasladar.

Paso 2, solo cuando te lo pida: quita el script de Umami, todas las llamadas umami.* y los atributos data-umami-*, y cualquier variable de entorno relacionada.
```
