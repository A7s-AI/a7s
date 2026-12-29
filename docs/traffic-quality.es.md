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

**No añadas el atributo `integrity` a esta etiqueta.** Hace que el navegador compare el archivo con un hash fijo, así que tras nuestra próxima actualización rechazaría el script y dejarían de llegar datos.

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

La primera página vista se registra de inmediato. Se envía como máximo una señal adicional por vista durante los primeros 30 minutos, sin teclas ni coordenadas. Se conserva como los datos sin procesar y no cambia la duración, el rebote ni la cuota. Con [`data-cookieless`](/es/docs/privacy-options) no se almacena nada en el navegador. Las visitas del grupo «Posible automatización» aún cuentan en la cuota humana. Los ingresos filtrados son `null`.

## Visitas que llegan en grupo

Algunos programas abren las páginas de un sitio una tras otra y cada vez se presentan como un visitante nuevo, a menudo con Google como fuente. Otros envían muchos visitantes a las mismas pocas páginas al mismo tiempo. La fila **Visitas posiblemente automatizadas**, en la parte superior de **Calidad del tráfico**, las cuenta. Funciona con cualquier versión del script y aparece cuando existen visitas así. Si suponen al menos el 5 % de los visitantes, un aviso bajo el número de visitantes lleva a ella.

**Cada uno en una página distinta.** Estas visitas se marcan cuando se cumple todo esto:

- Al menos 10 visitantes de escritorio del mismo buscador, o al menos 20 de cualquier otra fuente, llegaron en los mismos diez minutos con el mismo país y sistema operativo.
- Al menos el 90 % abrió páginas distintas.
- Como máximo el 10 % hizo algo más que abrir esa página. A quienes hicieron algo más nunca se les marca.

**Muchos en las mismas pocas páginas.** Muchos visitantes llegan de forma directa y al mismo tiempo, desde el mismo país y con el mismo sistema operativo, y abren una y otra vez las mismas pocas páginas. Se marcan cuando casi ninguno hace nada y hay otros indicios de que se trata de un programa. Aquí no decimos cuáles son esos indicios y límites, para que los programas no puedan esquivarlos. Si un visitante así abrió varias páginas, se marcan todas.

**Lo que significa «no hicieron nada» depende de tu script.** Con la calidad del tráfico activada, A7s ve los clics, toques, teclas y la rueda del ratón. Sin ella, A7s solo sabe qué páginas se abrieron y que nadie generó un evento personalizado. Puede haber personas que leyeron una página y se fueron, así que toma el número como una pista.

**El número de visitantes no cambia.** Se valora el grupo, no se demuestra nada sobre un visitante concreto, por eso los datos originales se conservan. Las páginas vistas marcadas **no se facturan** ni cuentan para los hitos de visitantes. Elige **Ocultar estas visitas** para ver el panel sin ellas. En la API, usa `filter=quality:is_not:batch`. Los paneles compartidos y públicos no muestran la fila.

Las marcas aparecen unos 45 minutos después de la visita y pueden retirarse si el visitante hace algo más ese mismo día. **Posible automatización** es otra cosa: examina visitas directas una a una. Una visita puede estar en ambas.

¿Crees que marcamos a personas reales? Escribe a [support@a7s.ai](mailto:support@a7s.ai) con el sitio y la fecha.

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
