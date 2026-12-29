---
title: Primeros pasos
description: Agrega A7s a un sitio web en pocos minutos y cuenta por separado a las personas y a la IA.
---

A7s cuenta a los visitantes de tu sitio web en dos grupos: las personas que usan un navegador y los sistemas de IA que leen tus páginas. Te muestra qué asistentes de IA te envían visitantes y, si registras los pagos, cuánto genera cada fuente.

[Ver visitas con interacción de confianza →](/es/docs/traffic-quality)

## 1. Crea una cuenta

[Regístrate](/es/auth/register) con Google o con un código que te enviamos por correo electrónico. El plan gratuito no pide tarjeta. Tu cuenta incluye un espacio de trabajo, que es donde están tus sitios.

## 2. Agrega tu sitio

En el panel, agrega un sitio con su dominio, por ejemplo `example.com`. Las visitas a sus subdominios cuentan para el mismo sitio. Elige la zona horaria de tus informes: los días empiezan a medianoche en esa zona.

Después, A7s muestra la etiqueta de script del sitio. Su valor `data-site` es la clave del sitio. La clave es pública: acaba en tus páginas y solo le indica a A7s a qué sitio pertenece un evento.

## 3. Agrega la etiqueta de script

Pon la etiqueta dentro de `<head>` en todas las páginas del sitio:

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**No añadas el atributo `integrity` a esta etiqueta.** Hace que el navegador compare el archivo con un hash fijo, así que tras nuestra próxima actualización rechazaría el script y dejarían de llegar datos.

[Privacidad de las URL](/es/docs/privacy-options) · Usa el script de privacidad para filtrar las URL en el navegador antes del envío. Sustituye la etiqueta anterior y conserva los controles de consentimiento y la configuración del proxy.

Sustituye `SITE_KEY` por tu clave. Si tu código llama a `a7s()` mientras las páginas aún se están cargando, pon antes el código auxiliar de una línea que aparece en [La etiqueta de script](/es/docs/script). Normalmente, una plantilla o un layout compartido genera un solo `<head>` para todas las páginas, así que la etiqueta va ahí una vez. [La etiqueta de script](/es/docs/script) explica qué hace, y [Aplicaciones de una sola página](/es/docs/single-page-apps) muestra dónde va en los frameworks más comunes.

También puedes encargarle este paso a un agente de programación: [Instalar con un agente](/es/docs/install-with-an-agent) tiene unas instrucciones para Claude Code, Codex o Antigravity.

## 4. Comprueba que funciona

Despliega los cambios, abre tu sitio en un navegador y luego abre el panel del sitio en A7s. Ahí está tu visita.

![Panel en vivo de A7s con visitantes humanos, rastreadores de IA, fuentes e ingresos en una sola pantalla](./media/dashboard-overview-en.png)

Si antes llegaban datos y ahora no, consulta [¿Por qué han dejado de llegar datos de repente?](/es/docs/script#por-qué-han-dejado-de-llegar-datos-de-repente).

El script no envía nada desde `localhost` ni desde otras direcciones locales, así que las páginas que sirve un servidor de desarrollo no se cuentan. Para probarlo en local, agrega un segundo sitio con el dominio `localhost` y pon `data-debug` en la etiqueta mientras desarrollas. Así envía desde `localhost` y muestra cada evento en la consola del navegador:

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. Detecta la IA que nunca ejecuta JavaScript

El script cuenta a las personas y a los agentes de IA que manejan un navegador. Los rastreadores de IA, y los asistentes que leen una página para responder a la pregunta de alguien, suelen descargar el HTML sin ejecutar sus scripts, así que ningún script puede verlos. Tu servidor sí ve cada solicitud. [Recopilación en el servidor](/es/docs/server-side) explica cómo enviar esas solicitudes a A7s con unas pocas líneas de código.

## Siguientes pasos

- [WordPress](/es/docs/wordpress): usa el fragmento PHP probado para excluir usuarios conectados, vistas previas y feeds con caché de páginas.
- [Recorrido del visitante](/es/docs/visitor-journey) y [Comparar con otras herramientas](/es/docs/comparing-numbers): revisa las páginas de entrada y salida de cada sesión y comprueba diferencias con otras herramientas.
- [SEO e Inteligencia de Crecimiento IA](/es/docs/seo-and-ai): ejecuta auditorías Live Lighthouse asíncronas con Core Web Vitals y Copy Fix Prompt, o explora la [demo de SEO & AI](/es/share/demo/seo-ai).
- [Eventos personalizados](/es/docs/custom-events): registros, descargas y cualquier otra cosa que quieras contar.
- [Ingresos](/es/docs/revenue): los pagos junto a la fuente que trajo a cada comprador.
- [Integraciones](/es/docs/integrations): conecta Google Search Console, Cloudflare, GA4 y Stripe/Creem/Waffo/Dodo Payments, manualmente o con un agente de IA.
- [Planes y límites](/es/docs/plans-and-limits): qué cuenta para tu plan.
- [Comentarios y soporte](/es/docs/feedback-and-support): informa de errores, propón funciones o mejora esta documentación en GitHub.
