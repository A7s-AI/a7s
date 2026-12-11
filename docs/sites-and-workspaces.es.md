---
title: Sitios y espacios de trabajo
description: Cómo encajan los sitios, los dominios alias, los espacios de trabajo, los permisos por sitio e ingresos de cada miembro, los enlaces para compartir y las herramientas del panel.
---

## Espacios de trabajo

Un espacio de trabajo reúne sitios y a las personas que trabajan en ellos. Tu cuenta incluye un espacio de trabajo gratuito (cada cuenta puede ser propietaria de un espacio de trabajo gratuito; al subir de plan puedes crear hasta diez espacios de trabajo propios), y puedes ser miembro de todos los demás que quieras. El plan, sus límites, las integraciones, las claves API y la facturación pertenecen al espacio de trabajo, no a una persona.

Invita a otras personas por correo electrónico desde la configuración de miembros del espacio de trabajo. Una invitación ocupa un puesto hasta que se acepta o se retira.

| Rol | Qué puede hacer |
| --- | --- |
| Propietario | Todo, incluida la gestión de propietarios y la eliminación del espacio de trabajo |
| Administrador | Acceso total a todos los sitios, ingresos, integraciones, claves API, miembros, invitaciones y facturación |
| Miembro | Ver analíticas y editar ajustes del sitio, embudos y enlaces para compartir en los **sitios asignados**; no puede crear ni eliminar sitios, invitar miembros, gestionar la facturación ni modificar integraciones del espacio de trabajo |
| Lector | Acceso de solo lectura a las analíticas de los **sitios asignados**; no puede cambiar ajustes ni invitar miembros |

Una invitación puede otorgar el rol de Administrador, Miembro o Lector. La propiedad se transfiere, no se asigna mediante una invitación.

### Alcance de sitios y visibilidad de ingresos por miembro

Al invitar o editar a un **Miembro** o **Lector**, los propietarios y administradores eligen:

- **Alcance de sitios:** ya sea **Todos los sitios** (incluidos los futuros) o una lista explícita de sitios asignados.
- **Visibilidad de ingresos:** desactivada por defecto para quienes no son administradores. Cuando está desactivada, los KPI de ingresos, columnas de atribución, paneles de pagos, exportaciones, enlaces para compartir creados por ese miembro y respuestas de ingresos vía MCP ocultan automáticamente las cifras de ingresos.

## Sitios

Un sitio representa un dominio principal con estos ajustes:

- **Dominio**, por ejemplo `example.com`. Las visitas a subdominios como `blog.example.com` cuentan para el mismo sitio. Se elimina el `www.` inicial y cada dominio solo se puede agregar una vez por espacio de trabajo.
- **Dominios alias.** Dominios adicionales opcionales separados por comas (como `old.example.com` o un dominio regional) cuyo tráfico se suma a este mismo sitio y comparte la misma clave del sitio. La vinculación automática de Google Search Console, Cloudflare y GA4 también reconoce los dominios alias configurados.
- **Nombre**, el que aparece en el panel.
- **Zona horaria.** Los días de los informes van de medianoche a medianoche en esta zona. Un cambio se aplica a partir de ese momento; los días ya contados conservan sus fechas.
- **Sin cookies.** Consulta [Opciones de privacidad](/es/docs/privacy-options).
- **Panel público.** Cuando está activado, el panel del sitio se puede leer sin iniciar sesión (con interruptores independientes para los paneles de Ingresos, Search Console y Cloudflare).

Los **enlaces para compartir** dan a terceros acceso de solo lectura al panel de un sitio sin necesidad de cuenta: **3** en Gratis (Free), **20** sin distintivo en Indie y **100** sin distintivo en Pro. Los enlaces admiten protección opcional por contraseña (fragmento de token `#auth=` para que los secretos nunca lleguen a los registros del servidor), ocultación de ingresos e iframes sin marco con `?embed=true`.

Cada sitio tiene dos claves:

- La **clave del sitio** (`s_…`) va en la etiqueta de script. Es pública.
- La **clave secreta** (`a7s_sk_…`) es para la [recopilación en el servidor](/es/docs/server-side). Se muestra una sola vez. Puedes rotarla en la configuración del sitio y la anterior deja de funcionar de inmediato.

Para probar el script en tu propio equipo, agrega un sitio con el dominio `localhost` e incluye `data-debug` en la etiqueta de script.

Eliminar un sitio borra todas sus estadísticas, embudos y enlaces para compartir. Esta acción no se puede deshacer.

## Flujo de trabajo del panel y embudos

El panel de cada sitio permanece en una sola página rápida e incluye:

- **Embudos de conversión:** define embudos multipaso de páginas vistas o eventos personalizados (**1** por sitio en Gratis, **sin límite** en Indie y Pro) con tasas de abandono entre pasos.
- **Gráficos interactivos:** haz clic y arrastra sobre el gráfico principal de serie temporal para hacer zoom directo a un rango personalizado, o compara con el periodo anterior, el **mismo día de la semana** (`compare=dow`) o el año anterior.
- **Actualización en vivo:** todos los paneles del dashboard se actualizan a la vez en segundo plano: cada 30 segundos en tiempo real, cada minuto para hoy y las últimas 24 horas, y cada 5 minutos para rangos más largos que incluyen hoy. Un rango que ya terminó no cambia, así que no se actualiza. Puedes pausarla en cualquier momento desde la barra de herramientas.
- **Atajos:** pulsa `⌘K` (o `Ctrl+K`) para saltar entre sitios, rangos de fechas y acciones, o pulsa `?` para ver todos los atajos de teclado.
- **Ask AI:** haz clic en **Ask AI** en la barra de herramientas del panel para exportar un paquete de diagnóstico en vivo en Markdown de 19 secciones (con una clave API de solo lectura opcional y una guía `curl`) listo para pegar en ChatGPT, Claude o Cursor. Consulta [Servidor MCP](/es/docs/mcp).

## Límites de los planes

El plan gratuito (Free) incluye **5 sitios**, **100.000 páginas vistas por personas al mes** y **1 puesto**; **Indie** ofrece **15 sitios** y **2 puestos**; **Pro** parte de **50 sitios** y **5 puestos** (escalando a sitios y puestos ilimitados a partir de 10 M+). Consulta [Planes y límites](/es/docs/plans-and-limits). Agregar un sitio o invitar a alguien por encima del límite se rechaza hasta que el espacio de trabajo suba de plan.
