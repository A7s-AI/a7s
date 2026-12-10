---
title: Planes y límites
description: Qué incluye cada plan, qué cuenta para él y qué pasa cuando un espacio de trabajo lo supera.
---

Empieza gratis con analítica web y de IA, sube a **Indie** para atribución de ingresos, Search Console completo y límites mayores, o escala con **Pro** para gran volumen, datos sin procesar ilimitados y archivo permanente de Cloudflare.

| Plan | Mes | Año | Páginas vistas por personas al mes | Sitios | Puestos | Eventos sin procesar |
| --- | --- | --- | --- | --- | --- | --- |
| Gratis | 0 $ | 0 $ | 100.000 | 5 | 1 | 30 días |
| Indie | 9 $ | 90 $ | 500.000 | 15 | 2 | 365 días |
| Pro · 2 M | 19 $ | 190 $ | 2 millones | 50 | 5 | Sin límite |
| Pro · 5 M | 29 $ | 290 $ | 5 millones | 100 | 10 | Sin límite |
| Pro · 10 M | 49 $ | 490 $ | 10 millones | Sin límite | Sin límite | Sin límite |
| Pro · 20 M | 79 $ | 790 $ | 20 millones | Sin límite | Sin límite | Sin límite |
| Pro · 50 M | 129 $ | 1290 $ | 50 millones | Sin límite | Sin límite | Sin límite |
| Pro · 100 M | 199 $ | 1990 $ | 100 millones | Sin límite | Sin límite | Sin límite |

Un año cuesta lo mismo que diez meses. Los precios están en dólares estadounidenses. Los planes de pago son suscripciones que se cobran por adelantado; se renuevan hasta que los canceles, algo que puedes hacer en cualquier momento en la configuración de facturación del espacio de trabajo.

## Funciones y límites de API por plan

| Función | Gratis | Indie | Pro |
| --- | --- | --- | --- |
| Consultas MCP y API HTTP / mes | 100 | 1.000 | 10.000 – 500.000 |
| Claves API activas | 1 | 5 | Sin límite |
| Enlaces compartidos | 3 (con distintivo) | 20 (sin distintivo) | 100 (sin distintivo) |
| Embudos por sitio | 1 | Sin límite | Sin límite |
| Google Search Console | 30 días, 5.000 filas/día, top 5 por radar | 16 meses, 25.000 filas/día, 4 radares sin límite | 16 meses, 25.000 filas/día, 4 radares sin límite |
| Conectores de ingresos (Stripe, Creem, Waffo, Dodo Payments) | — | Incluido | Incluido |
| Archivo permanente de Cloudflare y cruce 4xx/5xx | — | — | Incluido |
| Créditos mensuales de SEO e IA | 100 créditos de prueba (al conectar GSC) | 1.800 / mes | 4.000 – 40.000 / mes |

## Qué cuenta

Solo cuentan para un plan las páginas vistas por personas: las páginas vistas que A7s clasifica como humanas, sumadas durante un mes calendario en UTC en todos los sitios del espacio de trabajo.

Las visitas de rastreadores, asistentes y agentes de IA, y de otros bots, aparecen en tus informes y nunca se cobran. Tampoco los eventos personalizados. Para que el servicio sea justo, cada uno tiene un límite mensual de diez veces las páginas vistas del plan: un espacio de trabajo en el plan gratuito puede registrar hasta 1 millón de visitas de IA y de bots en un mes calendario (UTC) y, por separado, hasta 1 millón de eventos personalizados. Cuando un espacio de trabajo alcanza uno de estos límites, A7s deja de guardar ese tipo de evento hasta que empieza el mes siguiente o un plan mayor amplía el límite. Las páginas vistas por personas y los pagos se siguen registrando, y los propietarios y administradores del espacio de trabajo reciben un correo electrónico.

Las llamadas MCP (salvo `list_sites`) y las consultas de la API HTTP comparten la cuota mensual de API del espacio de trabajo (mes calendario UTC). Ver el panel web, paneles públicos, enlaces compartidos y resúmenes Markdown de Ask AI no cuentan.

## Si superas la cuota

Cuando un espacio de trabajo ha usado el 80 % de sus páginas vistas del mes, sus propietarios y administradores reciben un correo electrónico. Superarlas no detiene nada ni cuesta nada extra; reciben otro correo. Si en siete días el espacio de trabajo no ha pasado a un plan superior, A7s deja de recopilar eventos nuevos de sus sitios hasta que cambie de plan o empiece el mes siguiente, y se les avisa. Si pasa a un plan mayor y las páginas vistas del mes ya superan también ese plan, vuelve a tener siete días de margen. Las estadísticas ya recopiladas se pueden seguir consultando.

Los sitios, puestos, enlaces compartidos, claves API y embudos son límites estrictos: crear por encima del límite se rechaza hasta liberar espacio o subir de plan. Cada cuenta puede ser propietaria de un espacio de trabajo gratuito; al pasar a un plan de pago puedes crear más (hasta diez en total).

## Datos que se conservan

Los eventos sin procesar te permiten filtrar y combinar los informes como quieras. En el plan gratuito se conservan 30 días, en Indie 365 días (1 año) y en Pro sin límite. Los totales diarios se conservan para siempre en todos los planes, así que los periodos más antiguos siguen mostrando visitantes, páginas vistas, fuentes y páginas por día. Si un espacio de trabajo pasa a un plan inferior, se eliminan los eventos sin procesar anteriores a su nueva retención.

## Prueba y reembolsos

No hay una prueba aparte: el plan gratuito no caduca y no pide tarjeta. El primer pago de un espacio de trabajo se reembolsa por completo si lo pides en un plazo de 14 días; escribe a [support@a7s.ai](mailto:support@a7s.ai).
