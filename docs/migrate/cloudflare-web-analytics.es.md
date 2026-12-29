---
title: Cloudflare Web Analytics
description: Sustituye el beacon de Cloudflare por A7s y cuenta los rastreadores de IA en el borde de la red.
---

Cloudflare Web Analytics es un script beacon, `static.cloudflareinsights.com/beacon.min.js`, con un token `data-cf-beacon`. En los sitios que pasan por el proxy de Cloudflare también se puede inyectar automáticamente, y en ese caso no hay nada de él en tu código. No tiene eventos personalizados, así que no hay ninguno que trasladar.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| el script beacon | la etiqueta de script de A7s |
| inyección automática en los sitios con proxy | nada que inyectar: agrega la etiqueta y desactiva la inyección en Cloudflare cuando cambies |
| páginas vistas | páginas vistas, incluidas las aplicaciones de una sola página |

Las cifras de tráfico que da Cloudflare para una zona cuentan todas las solicitudes, sin distinguir entre personas, rastreadores o recursos estáticos. A7s cuenta a las personas con el script y a la IA con la [recopilación en el servidor](/es/docs/server-side). Si tu sitio está en Cloudflare, el ejemplo del Worker de esa página envía los rastreadores de IA directamente desde el borde de la red.

El beacon no guarda nada en el navegador. A7s guarda un ID aleatorio de forma predeterminada; si quieres mantener esa característica, usa el [modo sin cookies](/es/docs/privacy-options).

## Las instrucciones

```text
La clave de mi sitio en A7s es SITE_KEY. Pasa la analítica de este proyecto de Cloudflare Web Analytics a A7s en dos pasos. Haz ahora el paso 1 y luego detente.

Paso 1, en paralelo:
- Agrega estas dos líneas, en este orden, dentro de <head> en todas las páginas, una sola vez:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  No añadas el atributo integrity a esta etiqueta. El script se actualiza y los navegadores se negarían a cargarlo.
  El script cuenta las páginas vistas por sí solo, incluidos los cambios de ruta. No agregues llamadas de páginas vistas.
- Deja donde está cualquier etiqueta beacon.min.js que ya exista. Si no hay ninguna en el código, dímelo: probablemente Cloudflare la está inyectando, y yo revisaré el panel.
- Al final, haz una lista de los archivos que cambiaste.

Paso 2, solo cuando te lo pida: quita la etiqueta beacon.min.js y su token. Recuérdame desactivar la inyección automática en el panel de Cloudflare si estaba activada.
```
