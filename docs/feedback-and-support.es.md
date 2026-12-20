---
title: Comentarios y soporte
description: Dónde informar de errores, proponer funciones, mejorar la documentación y escribirnos por correo.
---

La documentación oficial de A7s (en los 8 idiomas) y el seguimiento público de incidencias se alojan en un repositorio público de GitHub: [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s).

Para errores del producto, sugerencias de funciones y mejoras en la documentación, GitHub es la vía más rápida: permite buscar hilos existentes y seguir el avance en abierto. Para asuntos privados de cuenta, facturación o seguridad, escríbenos por correo electrónico.

| Qué necesitas | A dónde ir |
| --- | --- |
| Informar de un error en el panel, el script, la API o MCP | [Abrir un informe de error](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| Proponer una función, integración o herramienta MCP | [Enviar una sugerencia](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| Corregir textos, añadir capturas/vídeos o mejorar traducciones | [Abrir una incidencia de documentación](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) o enviar un pull request |
| Cuenta, facturación, reembolsos, privacidad o seguridad | Escribir a [support@a7s.ai](mailto:support@a7s.ai) |

## Informar de errores y proponer funciones en GitHub

Empieza desde el [selector de plantillas](https://github.com/A7s-AI/a7s/issues/new/choose) o revisa antes las [incidencias existentes](https://github.com/A7s-AI/a7s/issues). Puedes escribir en **inglés** o **chino**.

- **Informes de errores**: al hacer clic en **Informar de un error** desde cualquier página de `a7s.ai`, la versión activa se rellena automáticamente. Si abres la incidencia directamente en GitHub y dejas el campo vacío, nuestra automatización lo completará desde [`https://a7s.ai/api/version`](https://a7s.ai/api/version). Incluir los pasos para reproducirlo, el módulo afectado y el navegador o cliente de agente de IA acelera la solución.
- **Sugerencias de funciones**: cuéntanos qué quieres medir o automatizar, por ejemplo un nuevo conector de pagos, una guía de migración, un desglose del panel o una herramienta MCP.

## Mejorar esta documentación en GitHub

Cada página de `a7s.ai/es/docs` —incluidos sus endpoints `.md` para agentes, capturas de pantalla y vídeos demostrativos— se sincroniza directamente desde la carpeta [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) de `A7s-AI/a7s`.

- Haz clic en **Editar en GitHub** en la parte superior o inferior de cualquier página para abrir directamente el archivo en tu idioma actual (`docs/<slug>.md` para inglés, `docs/<slug>.es.md` para español).
- Las imágenes (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.avif`) y los vídeos breves (`.mp4`, `.webm`, hasta 50 MB) se guardan en `docs/media/` y se referencian con rutas relativas.
- Antes de abrir un pull request, puedes validar tus cambios localmente con `node scripts/validate-docs.mjs`. La guía completa está en [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md).

## Historial de cambios y versión en producción

- **Notas de lanzamiento**: [CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) recoge cada publicación pública.
- **Endpoint de versión**: [`https://a7s.ai/api/version`](https://a7s.ai/api/version) devuelve la versión desplegada actualmente sin necesidad de autenticación.

## Soporte por correo y seguridad

Escribe a [support@a7s.ai](mailto:support@a7s.ai) para cualquier asunto privado:

- Consultas de facturación, facturas y reembolsos completos del primer pago dentro de los 14 días (ver [Planes y límites](/es/docs/plans-and-limits))
- Transferencias de espacios de trabajo, recuperación de cuentas o solicitudes de eliminación de datos
- Vulnerabilidades de seguridad o casos con información confidencial

> **No publiques secretos en incidencias abiertas:** nunca pegues claves secretas de servidor (`a7s_sk_...`), claves de API del espacio de trabajo (`a7s_...`), tokens OAuth, secretos de firma de webhooks ni tokens privados de enlaces compartidos (`#auth=a7s_share_...`) en incidencias o pull requests de GitHub.
