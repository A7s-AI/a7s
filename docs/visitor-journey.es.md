---
title: Recorrido del visitante
description: Abre las sesiones de un visitante anónimo para ver cuándo llegó, desde dónde, qué páginas leyó, por dónde entró y salió y cuánto duró la visita.
---

El **recorrido del visitante** muestra a un visitante anónimo cada vez: cada una de sus sesiones, las páginas y eventos en orden y los pagos que se le atribuyen. Úsalo para revisar una visita concreta detrás de un número, como una venta, un abandono en un embudo o alguien que está en el sitio ahora mismo.

## Cómo abrirlo

El recorrido se abre desde una persona, no desde una lista. Debes haber iniciado sesión como miembro del espacio de trabajo.

- **Tiempo real**: elige **Tiempo real** en el selector de fechas. En el flujo en vivo al pie de la tarjeta, haz clic en una fila de una persona. Las filas de rastreadores y agentes de IA no abren un recorrido.
- **Ingresos**: en el panel de ingresos, haz clic en el icono de persona al final de un pedido atribuido a un visitante.
- **Embudos**: en el diagnóstico de un embudo, haz clic en uno de los visitantes de ejemplo que abandonaron.

No hay una lista de todos los visitantes o sesiones.

## Qué muestra

Arriba:

- país y ciudad, navegador, sistema operativo y tipo de dispositivo;
- la fuente de su primera y de su última visita;
- el número de sesiones, páginas vistas y eventos personalizados y, si puedes ver ingresos, los ingresos atribuidos al visitante.

Para cada sesión, la más reciente primero:

- **Inicio**: la fecha y la hora en que empezó la sesión.
- **Duración**: el tiempo desde la primera hasta la última página o evento de la sesión. Cuando en la sesión no hay nada que medir, como una sola página sin otro evento, muestra **—**: el tiempo pasado en la última página de una visita no se mide. Si la etiqueta tiene `data-scroll-depth`, la sesión muestra también el tiempo activo que informaron esas páginas.
- **Entrada → salida**: la ruta de la primera y de la última página vista en la sesión.
- **Referente**: el sitio del que llegó el visitante, tal como se recibió. La etiqueta predeterminada (`a7s-privacy.js`) envía solo el origen del sitio de referencia, como `www.google.com`, nunca la página. Una sesión sin referente muestra **—**.
- Las páginas, eventos personalizados y pagos de la sesión en orden, cada uno con su hora.

Todas las horas se muestran en la zona horaria del sitio, que el recorrido indica arriba. Puedes cambiarla en la configuración del sitio.

El recorrido mira 30 días atrás en el plan Free, 365 días en Indie y 90 días en Pro, y lista los últimos 250 eventos del visitante en ese periodo. Si tiene más, el recorrido lo indica. Los eventos más antiguos quedan fuera, pero las páginas de entrada y salida, las duraciones y los totales siguen abarcando cada sesión completa. Cuando se recortan eventos, la fuente de la primera visita mostrada arriba se basa en el evento (o pedido) más antiguo de la lista.

## Qué no muestra

- **Ninguna dirección IP.** A7s no guarda las direcciones IP de los visitantes.
- **Ningún user agent completo.** Solo el navegador, el sistema operativo y el tipo de dispositivo que se leen de él.
- **Ningún nombre, correo ni ID de cuenta propio.** Un visitante es un ID aleatorio guardado en su navegador, que se muestra como un código corto como `#3F2A1`. El mismo navegador tiene IDs sin relación en dos sitios distintos. Las rutas y las propiedades de los eventos personalizados se muestran tal como las envía tu sitio, así que no pongas datos personales en ellas; [Opciones de privacidad](/es/docs/privacy-options) explica cómo enmascarar rutas.
- **Ningún parámetro de consulta.** Las páginas se guardan como rutas.
- **No para invitados.** Los paneles públicos y los enlaces compartidos no muestran datos de visitantes individuales, y el flujo en vivo allí no abre recorridos.

En los sitios en [modo sin cookies](/es/docs/privacy-options), el ID del visitante cambia cada día, así que un recorrido abarca como mucho un día.

## Bots e IA

El recorrido incluye solo visitas contadas como personas. Los bots y rastreadores de IA reconocidos no forman parte de él, igual que no forman parte de **Visitantes** ni de **Páginas vistas**.
