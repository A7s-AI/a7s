---
title: Google Analytics 4
description: Unas instrucciones que pasan un sitio de GA4 a A7s, eventos y compras incluidos.
---

## Importar historial de GA4 en un clic (OAuth o CSV)

Abre **Ajustes del sitio → `#ga4-import`**, conecta Google Analytics 4 con OAuth de solo lectura (`analytics.readonly`, más `openid` y `email` únicamente para identificar y mostrar la cuenta de Google conectada; sin permisos de escritura ni administración de GA4) e importa hasta **2 años** de datos diarios (páginas, fuentes, canales, países, dispositivos, navegadores, SO y eventos) con protección automática de fecha de corte. También puedes subir archivos CSV de GA4 en `#import-history`.

GA4 se carga con el fragmento `gtag.js` (`googletagmanager.com/gtag/js?id=G-…`) o mediante Google Tag Manager. Los eventos se envían con `gtag('event', …)`, y las compras son el evento `purchase` con `value`, `currency` y `transaction_id`.

| GA4 | A7s |
| --- | --- |
| el fragmento `gtag.js` | la etiqueta de script de A7s |
| páginas vistas, enviadas automáticamente | páginas vistas, enviadas automáticamente, incluidas las aplicaciones de una sola página |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID y propiedades de usuario | nada: A7s no identifica a las personas |
| medición mejorada (desplazamientos, clics salientes, descargas) | nada automático; agrega una llamada a `a7s()` donde la necesites |

## Las instrucciones

```text
La clave de mi sitio en A7s es SITE_KEY. Pasa la analítica de este proyecto de Google Analytics 4 a A7s en dos pasos. Haz ahora el paso 1 y luego detente.

Paso 1, en paralelo:
- Agrega estas dos líneas, en este orden, dentro de <head> en todas las páginas, una sola vez, junto al código de GA4 que ya existe:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  No añadas el atributo integrity a esta etiqueta. El script se actualiza y los navegadores se negarían a cargarlo.
  El script cuenta las páginas vistas por sí solo, incluidos los cambios de ruta. No agregues llamadas de páginas vistas.
- Junto a cada llamada gtag('event', name, params), agrega window.a7s?.(name, props), donde props conserva los mismos parámetros (cadenas, números o booleanos), 16 como máximo. Deja las llamadas a gtag donde están.
- Junto a gtag('event', 'purchase', ...), agrega window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }).
- No pases a A7s user_id, direcciones de correo electrónico, nombres ni otros datos personales.
- Si GA4 funciona a través de Google Tag Manager, no cambies el contenedor. En su lugar, dime qué etiquetas y activadores tengo que revisar.
- Al final, haz una lista de todos los eventos que trasladaste y de todos los que no pudiste trasladar.

Paso 2, solo cuando te lo pida: quita gtag.js, el ID de medición de GA4, todas las llamadas a gtag() y cualquier paquete o variable de entorno de GA4.
```

## Después del cambio

La configuración que vive en la interfaz de Google, como los eventos clave, las audiencias o las vinculaciones con Google Ads, no tiene nada que trasladar en tu código; el agente no puede llevársela. Si Google Tag Manager solo servía para GA4, quita también su fragmento en el paso 2.

## Importación histórica de GA4 en 1 clic (OAuth) y eventos automáticos

Abre **Ajustes → Integraciones**, conecta **Google Analytics 4** por OAuth de solo lectura e importa tu historial diario sin duplicados en el día de cambio. Además, `a7s-privacy.js` soporta atributos nativos: `data-outbound-links`, `data-file-downloads`, `data-scroll-depth` y `data-form-submissions`.
