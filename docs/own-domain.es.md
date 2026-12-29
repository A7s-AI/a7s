---
title: Cargar A7s desde tu propio dominio
description: Sirve el script y recibe los eventos en una dirección propia, con un registro DNS y sin servidor.
---

Algunas redes no llegan a `a7s.ai`. Los visitantes que están en ellas abren tu sitio, pero A7s no se entera. Con una dirección propia, como `s.example.com`, el script y los eventos viajan por tu dominio, así que se puede contar a todo el que pueda abrir tu sitio. A7s mantiene la dirección y su certificado. Tú añades un registro DNS.

## Esto o un proxy

|  | Dominio propio (esta página) | [Tu propio proxy](/es/docs/script) |
| --- | --- | --- |
| Qué configuras | Un registro CNAME | Una ruta en tu servidor, Worker o framework, y un token |
| Dirección | Un subdominio, como `s.example.com` | Rutas de tu sitio, como `example.com/js/…` |
| Quién lo mantiene | A7s | Tú |
| Elígelo si | Quieres que funcione sin mantenimiento. Sirve para la mayoría de los sitios | No puedes añadir registros DNS, o las peticiones deben quedarse en el mismo host |

Necesitas uno de los dos, no ambos. Si tus eventos ya pasan por un proxy, déjalo como está.

## Configuración

1. Abre **Ajustes → Cargar A7s desde tu propio dominio**. La dirección ya aparece como `s.` y tu dominio. Cambia la primera parte si ya usas ese nombre.
2. Pulsa **Configurar** y copia el registro que aparece en tu proveedor de DNS.
3. Deja la página abierta o vuelve más tarde. Comprueba sola, obtiene el certificado y avisa cuando la dirección está lista. Suele tardar unos minutos desde que el registro es visible.
4. Sustituye la etiqueta de script de tu sitio por la nueva.

## Añadir el registro DNS

El registro es igual en todas partes: tipo `CNAME`, nombre `s`, valor `cname.a7s.ai`. Solo cambian los nombres de los campos.

| Proveedor | Dónde | Campo del nombre | Campo del valor |
| --- | --- | --- | --- |
| Cloudflare | DNS → Registros → Agregar registro | Nombre: `s` | Destino: `cname.a7s.ai`, estado del proxy **Con proxy** (nube naranja) |
| GoDaddy | Dominio → DNS → Agregar nuevo registro | Nombre: `s` | Valor: `cname.a7s.ai` |
| Namecheap | Domain List → Manage → Advanced DNS | Host: `s` | Target: `cname.a7s.ai` |
| Amazon Route 53 | Zonas alojadas → Crear registro | Nombre del registro: `s` | Valor: `cname.a7s.ai` |
| Otros | Zona DNS del dominio | Nombre o host: `s` | Valor o destino: `cname.a7s.ai` |

Escribe solo `s` como nombre, no la dirección completa: la mayoría de los proveedores añaden tu dominio. Ese nombre no puede tener otro registro. Si `s` está ocupado, elige otra primera parte en A7s.

## Sustituir la etiqueta

Cuando la dirección está lista, las páginas **Ajustes** e **Instalación**, las instrucciones para agentes de código y el servidor MCP te dan la etiqueta con tu dirección:

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://s.example.com/js/a7s-privacy.js" onerror="…"></script>
```

**No añadas el atributo `integrity` a esta etiqueta.** Hace que el navegador compare el archivo con un hash fijo, así que tras nuestra próxima actualización rechazaría el script y dejarían de llegar datos.

Copia la etiqueta desde los ajustes, porque su parte `onerror` es más larga que aquí. Si tu dirección no responde, esa parte carga el script desde `a7s.ai`. La visita se cuenta una sola vez. La etiqueta antigua sigue funcionando, así que no hay prisa ni se pierden datos. En el [fragmento de WordPress](/es/docs/wordpress), cambia `https://a7s.ai` en la dirección del script por la tuya. Si tu sitio envía una Content-Security-Policy, permite tu dirección en `script-src` y `connect-src`.

En JSX (React, Next.js), omite el atributo `onerror`. Solo carga el script desde `a7s.ai` cuando la dirección propia del sitio no responde.

## Si algo falla

| Los ajustes dicen | Qué hacer |
| --- | --- |
| Todavía no vemos el registro DNS | Compara tipo, nombre y valor. Algunos proveedores tardan horas. |
| Tu dominio no permite el certificado | Los registros CAA limitan quién puede emitir certificados. Añade uno con la etiqueta `issue` por cada uno de estos valores, o elimina los registros CAA: `letsencrypt.org`, `pki.goog; cansignhttpexchanges=yes`, `ssl.com`. |
| La protección de tu dominio bloquea a los visitantes | Desactiva el modo Under Attack de Cloudflare o añade una regla de configuración para la dirección con el nivel de seguridad **Essentially Off**. Revisa también las reglas de firewall, de bots y de límite de peticiones. |
| Otra cosa responde | El nombre aún apunta a otro servidor. Sustituye ese registro o elige otro nombre. |

## Quitarla

1. En la etiqueta de tu sitio, cambia tu dirección por `a7s.ai` y publica.
2. Pulsa **Quitar dirección** en los ajustes y confirma. Las páginas que aún carguen desde ella dejan de enviar datos.
3. Elimina el registro DNS.

## Conviene saber

- La dirección debe ser un subdominio del dominio del sitio. No se aceptan el propio dominio, `www` ni las direcciones que usa tu sitio, porque el registro lo dejaría fuera de línea.
- Los sitios de un mismo espacio de trabajo con el mismo dominio pueden compartir una dirección. Espacios distintos, no.
- Una dirección sin su registro DNS se quita a los 7 días. Puedes volver a configurarla.
- A7s comprueba la dirección continuamente. Si falla, lo dicen el panel y los ajustes, y los códigos de instalación nuevos usan `a7s.ai` hasta que vuelva.
- Los bloqueadores de contenido también pueden bloquear por ruta. Esta función es para redes que no llegan a `a7s.ai`.
