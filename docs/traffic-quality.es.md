---
title: Calidad del tráfico
description: Investiga picos de tráfico directo y compara visitas con y sin interacción desde la página de entrada.
---

[Plausible](https://plausible.io/docs/bot-traffic-filtering) comprueba la automatización del navegador, los bots conocidos, las redes de centros de datos y los patrones inusuales. [Google Analytics](https://support.google.com/analytics/answer/18765056?hl=en) también excluye bots conocidos. Si una visita automatizada parece normal y supera los controles, ambos pueden contarla junto a visitantes reales. La vista predeterminada de A7s también puede incluirla. Calidad del tráfico permite comparar esas visitas por la interacción observada.

## Calidad del tráfico

Para medir la calidad del tráfico, sustituye `a7s-privacy.js` por `a7s-quality-privacy.js`. En modo compatible, cambia `a7s.js` por `a7s-quality.js`. Conserva la clave, los atributos, la cola y los controles de consentimiento. Actualiza la ruta del proxy si es necesario. Carga un solo script.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-quality-privacy.js"></script>
```

La primera vista de página no espera a que el visitante interactúe. Para dejar de recoger señales de calidad, vuelve a la versión correspondiente sin ellas. Los datos existentes caducan con los datos sin procesar. [Privacidad de las URL](/es/docs/privacy-options)

## Cómo funciona

Elige un período con datos sin procesar. Debajo del gráfico, abre Calidad del tráfico y elige un grupo para ver las visitas desde la primera página. Vuelve a pulsar para quitar el filtro. Una persona puede aparecer en varios grupos. Un clic en la segunda página conserva la primera y su origen.

Encima de los grupos se indica cuántas visitas se midieron. La tasa de interacción solo usa las visitas medidas. Si 40 tienen entrada, 10 no y 50 no se midieron, son el 40 % del total y el 80 % de las medidas.

| Calidad del tráfico | Cómo funciona |
| --- | --- |
| Interacción de confianza · `trusted` | Al menos una página registró una entrada de confianza. |
| Sin interacción observada · `quiet` | Todas las páginas tenían medición. No se observó entrada ni se cumplieron los criterios de sospecha. Una persona puede leer sin interactuar. |
| Posible automatización · `suspected` | Coinciden varias señales inusuales. Revisa las páginas de entrada. |
| Sin medir · `unknown` | Falta medición en alguna página y no se observó entrada, o no hubo páginas vistas. Los totales importados no incluyen sesiones filtrables. |

Cuentan las pulsaciones de teclas, toques, rueda y acciones del puntero que el navegador marca como fiables. El puntero debe moverse al menos dos píxeles CSS. El desplazamiento por sí solo no basta. [WebDriver](https://www.w3.org/TR/webdriver2/#actions) también puede generar eventos de confianza. Para señalar una visita directa de escritorio se exige una sola página medida, sin entrada ni eventos personalizados ordinarios y 30 minutos de inactividad. Además debe haber una ruta típica de máquinas, un documento inicial con estado 404 o 410, las cuatro dimensiones de ventana a cero o al menos diez visitas así a seis rutas profundas distintas por hora UTC, con el mismo host, país y versiones de navegador y sistema.

La primera página vista se registra de inmediato. Se envía como máximo una señal adicional por vista durante los primeros 30 minutos, sin teclas ni coordenadas. Se conserva como los datos sin procesar y no cambia la duración, el rebote ni la cuota. Con [`data-cookieless`](/es/docs/privacy-options) no se almacena nada en el navegador. Las visitas sospechosas aún cuentan en la cuota humana. Los ingresos filtrados son `null`.

## [API](/es/docs/api) · [MCP](/es/docs/mcp)

Usa `dim=quality` o `get_breakdown` con `dimension: "quality"`. Los operadores `is` e `is_not` seleccionan sesiones completas. Usa el ID del sitio de la URL del panel y tu clave de API.

```sh
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=quality"
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=entry_page&filter=quality:is:suspected"
```

`get_top_stats`

```json
{"site_id":"SITE_ID","period":"7d","lens":"human","filters":[{"dimension":"quality","operator":"is","value":"trusted"}]}
```
