---
title: Comparar con otras herramientas
description: Por qué A7s, Plausible, Jetpack Stats, WP Statistics y Google Analytics muestran números distintos para el mismo sitio, y cómo comprobar de dónde viene una diferencia.
---

Dos herramientas de analítica en el mismo sitio rara vez coinciden. Cada una decide de forma distinta qué cuenta como visita, qué visitas deja fuera, qué es un visitante y a qué día pertenece un evento. Esta página reúne las diferencias que conocemos entre A7s y Plausible, Google Analytics y las herramientas que suelen instalarse junto a él en sitios WordPress, y cómo comprobar cuáles se aplican a ti.

## Qué cuenta A7s

- **Visitantes** y **Páginas vistas** cuentan solo las visitas que A7s clasifica como personas. Los bots y rastreadores de IA reconocidos quedan fuera. El panel se abre en la vista **Personas**; la vista **Todo** añade las visitas de IA.
- Un recuento de **eventos** (por ejemplo `metric=events` en la [API](/es/docs/api)) puede ser mayor que el de páginas vistas: incluye también los eventos personalizados y las señales de interacción que la etiqueta envía cuando `data-scroll-depth` está activo.

Al comparar, compara páginas vistas con páginas vistas y asegúrate de estar en la vista Personas.

## Tus propias visitas y las de tu equipo

Es la causa de diferencia más habitual en sitios WordPress. **A7s no sabe si alguien ha iniciado sesión en WordPress.** Cuando tú o tu equipo navegáis por el sitio con la sesión iniciada, o abrís la vista previa de una entrada, A7s cuenta esas páginas vistas como cualquier otra.

A7s tampoco tiene un ajuste a nivel de sitio para excluir direcciones IP o usuarios con sesión iniciada: por diseño no guarda las IP de los visitantes ni conoce el estado de inicio de sesión de tu sitio.

Los plugins de estadísticas de WordPress suelen dejarlas fuera de forma predeterminada:

- **Jetpack Stats** no cuenta a los usuarios con sesión iniciada salvo que elijas roles para contar, y no cuenta las vistas previas de entradas.
- **WP Statistics** no cuenta a los administradores, la página de inicio de sesión ni los feeds.

Para dejar tus propias visitas fuera de A7s, usa una de estas opciones:

- **Ignorar un navegador.** Abre tu sitio, luego la consola del navegador, y ejecuta `localStorage.setItem('a7s_ignore', 'true')`. Desde entonces ese navegador no envía nada para el sitio. Repítelo en cada navegador y dispositivo que uses. Consulta [Tus propias visitas](/es/docs/script).
- **En WordPress, usa el fragmento probado.** La [guía de WordPress](/es/docs/wordpress) incluye un fragmento para copiar que imprime la etiqueta de A7s solo para los visitantes sin sesión iniciada y deja fuera las vistas previas y los feeds. Explica dónde ponerlo, por qué quitar la etiqueta que añadiste antes y cómo funciona con la caché de páginas.
- **Cancelar eventos en el navegador.** La etiqueta predeterminada (`a7s-privacy.js`) puede llamar a una función tuya antes de enviar cada evento, indicada con `data-before-send` ([Opciones de privacidad](/es/docs/privacy-options)). Si devuelve `null`, el evento se cancela. La función debe existir para todos los visitantes: si falta, la etiqueta no envía nada. Defínela en todas las páginas de modo que devuelva el evento para los visitantes y `null` para quien tenga la sesión iniciada.

A7s también ignora las páginas en `localhost` y `127.0.0.1` y los archivos abiertos desde el disco, y descarta los eventos de nombres de host que no son ni el dominio del sitio, ni uno de sus subdominios, ni uno de sus alias. `a7s_ignore` se aplica a una sola dirección: configúralo por separado en `www`, en un subdominio de pruebas y en cada dirección que visites.

## Lo que la otra herramienta puede perder

Algunas visitas llegan a A7s pero nunca a la otra herramienta:

- **Bloqueadores de contenido.** La lista de filtros EasyPrivacy, que usan muchos bloqueadores de contenido, bloquea las peticiones de Jetpack Stats (`stats.wp.com`, `pixel.wp.com`) y las rutas de envío de WP Statistics. En el momento de escribir esto no bloquea A7s. Los visitantes con un bloqueador así solo los cuenta A7s.
- **Pestañas en segundo plano.** El script de Jetpack Stats espera a que la pestaña sea visible para informar de una vista. A7s informa de una página vista al cargar la página, también en una pestaña abierta en segundo plano. Solo espera mientras una página se está prerenderizando y aún no se muestra.
- **Aplicaciones de una sola página.** A7s cuenta una página vista cada vez que la ruta cambia mediante el historial del navegador (`pushState`, `replaceState`, atrás y adelante). Una herramienta que solo cuenta cargas completas de página cuenta menos.
- **Consentimiento.** Algunas herramientas esperan el consentimiento de un banner de cookies o de la WP Consent API antes de contar. A7s no tiene un paso de consentimiento propio. Si tu sitio pide consentimiento, decide si A7s se carga antes o después.

## Un visitante significa algo distinto en cada herramienta

- **A7s** reconoce a un visitante que vuelve por un ID aleatorio guardado en el almacenamiento local del navegador. Dura hasta que el visitante lo borra. En [modo sin cookies](/es/docs/privacy-options) el ID cambia cada día.
- **WP Statistics** identifica por defecto a un visitante con un hash de la fecha local del sitio, la dirección IP (acortada para anonimizarla) y el user agent. La misma persona otro día es otro visitante, y personas que comparten la dirección acortada y el mismo navegador pueden contar como una.
- **Jetpack Stats** no publica cómo identifica a los visitantes.

En un rango de varios días, A7s cuenta a cada visitante una vez en todo el rango, siempre que el navegador conserve su ID. En modo sin cookies el ID cambia cada día, y los totales diarios importados cuentan visitantes por día. Una herramienta que identifica visitantes por día puede contar tres veces a alguien que vino tres días.

Por eso **los recuentos de visitantes no se pueden comparar directamente entre estas herramientas. Las páginas vistas sí.**

## Fechas, zonas horarias y sitios nuevos

- A7s asigna cada evento a un día en la **zona horaria del sitio** (configuración del sitio). Los plugins de WordPress usan la zona horaria configurada en WordPress. Si no coinciden, o si los rangos de fechas son distintos, las cifras diarias se desplazan de un día a otro.
- En un sitio con uno o dos días de vida, **Últimos 7 días** y **Últimos 30 días** contienen los mismos datos, y unas pocas visitas cambian cualquier porcentaje. Espera de tres a siete días completos en la zona horaria del sitio antes de comparar.
- Algunas herramientas muestran los datos nuevos con retraso. Jetpack indica en su documentación que sus estadísticas no se actualizan al instante, así que las cifras del día pueden ser más bajas allí durante un rato.

## Plausible

Plausible y A7s reconocen a los visitantes de formas distintas, así que sus recuentos responden a preguntas diferentes. En un solo día la diferencia puede superar fácilmente el 10 %, y suele crecer con el número de días que mires.

- **Cómo se reconoce a un visitante.** Plausible usa [un hash de una sal diaria, el dominio del sitio, la dirección IP y el user agent](https://plausible.io/data-policy). La sal se reemplaza y se elimina cada 24 horas. A7s usa el ID aleatorio descrito arriba y cuenta cada navegador una vez en todo el rango.
- **Por qué Plausible puede mostrar más visitantes.** Quien cambia de red durante el día, por ejemplo de Wi-Fi a datos móviles, se cuenta de nuevo. También quien [vuelve otro día](https://plausible.io/docs/metrics-definitions): en 7 o 30 días, alguien que entra a diario cuenta una vez por cada día.
- **Por qué Plausible puede mostrar menos.** Varias personas que comparten una dirección IP y usan la misma versión del navegador cuentan como una.
- **Bloqueadores de contenido.** EasyPrivacy y la lista de protección contra el rastreo de AdGuard bloquean las peticiones de terceros a `plausible.io`. Puede que a los visitantes con un bloqueador así solo los cuente A7s. Esa regla no afecta a un Plausible autoalojado en tu propio dominio, pero ambas listas tienen también reglas para otras direcciones, entre ellas muchas que empiezan por `plausible.`.
- **Bots.** Cada herramienta reconoce los bots a su manera. Un Plausible autoalojado solo conoce los rastreadores incluidos en la versión instalada, así que una versión antigua puede contar rastreadores más nuevos como visitantes.

Compara **páginas vistas con páginas vistas**, y los eventos personalizados por el número de veces que se registró cada nombre. Las visitas, la tasa de rebote y la duración de la visita también dependen de cómo se reconoce a un visitante, así que no tienen por qué coincidir. En [modo sin cookies](/es/docs/privacy-options) el ID de A7s cambia cada día, lo que se acerca más a la forma de contar de Plausible.

## Google Analytics

Las mismas preguntas valen para Google Analytics: si espera el consentimiento, si los bloqueadores de contenido lo detienen en tu público, qué zona horaria usa la propiedad y si comparas sus vistas con las páginas vistas de A7s. GA4 tiene además su propia definición de usuarios y sesiones.

## Compruébalo tú mismo

1. Elige **un día completo** ya terminado y pon A7s y la otra herramienta en **la misma zona horaria y las mismas fechas**.
2. Compara **páginas vistas con páginas vistas**, en la vista **Personas** de A7s. Deja de lado los recuentos de visitantes.
3. Anota cuáles de tus navegadores tienen la sesión de WordPress iniciada y si la otra herramienta excluye a usuarios con sesión iniciada o administradores.
4. Abre una **ventana privada** sin bloqueador de contenido y sin iniciar sesión. Visita tres páginas. Comprueba cuántas páginas vistas registra cada herramienta; en A7s, en **Tiempo real** — haz clic en la visita del flujo en vivo para abrir su [Recorrido del visitante](/es/docs/visitor-journey) y comprobar la página de entrada, la de salida y la duración.
5. Repite con un bloqueador de contenido activo y con una pestaña abierta en segundo plano.
6. Si la diferencia parece deberse a visitas directas de una sola página o posible automatización, revisa [Calidad del tráfico](/es/docs/traffic-quality) para separar las visitas con interacción de confianza del tráfico directo sospechoso de ser automatizado.
7. Si nos preguntas por una diferencia, dinos qué herramienta, qué métrica, qué fechas y zona horaria, y qué exclusiones tiene configuradas la otra herramienta. Escribe a [support@a7s.ai](mailto:support@a7s.ai).
