---
title: WordPress
description: Añade A7s a un sitio WordPress con un fragmento probado que deja fuera a los usuarios con sesión iniciada, las vistas previas y los feeds, y funciona con la caché de páginas.
---

La forma más rápida de añadir A7s a WordPress es pegar la etiqueta en un plugin para código de cabecera. Entonces A7s también te cuenta a ti y a tu equipo cada vez que navegáis por el sitio con la sesión iniciada, y cada vista previa de una entrada. Jetpack Stats y WP Statistics dejan fuera esas visitas por defecto, y es el motivo más habitual de que sus números sean más bajos que los de A7s ([Comparar con otras herramientas](/es/docs/comparing-numbers)).

El fragmento siguiente imprime la etiqueta de A7s solo para los visitantes que no han iniciado sesión. Son unas pocas líneas de PHP y no necesita un plugin propio.

## El fragmento

```php
<?php
/**
 * Plugin Name: A7s Analytics tag
 * Description: Adds the A7s Analytics tag to pages for visitors who are not logged in.
 * Version: 1.0.0
 *
 * @package A7s
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/*
 * 1. Paste the tag from your A7s dashboard between the two A7S_TAG lines,
 *    exactly as copied. Keep both A7S_TAG lines at the start of their line.
 */
// phpcs:disable WordPress.WP.EnqueuedResources -- the tag is printed as pasted.
$a7s_tag = <<<'A7S_TAG'
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s-privacy.js"></script>
A7S_TAG;
// phpcs:enable

/*
 * 2. Who is left out when logged in. Empty: everyone who is logged in.
 *    To leave out some roles only, list them, for example:
 *    $a7s_skip_roles = array( 'administrator', 'editor' );
 */
$a7s_skip_roles = array();

add_action(
	'wp_head',
	function () use ( $a7s_tag, $a7s_skip_roles ) {
		if ( is_feed() || is_preview() || is_customize_preview() || is_embed() ) {
			return;
		}
		if ( is_user_logged_in() ) {
			$user = wp_get_current_user();
			$skip = empty( $a7s_skip_roles ) || array_intersect( $a7s_skip_roles, (array) $user->roles );
			if ( apply_filters( 'a7s_skip_logged_in_user', (bool) $skip, $user ) ) {
				return;
			}
		}
		// The tag is a fixed value pasted by the site owner, not request data.
		// Escaping it would change the script, so it is printed as pasted.
		echo $a7s_tag . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	},
	1
);
```

**No añadas el atributo `integrity` a esta etiqueta.** Hace que el navegador compare el archivo con un hash fijo, así que tras nuestra próxima actualización rechazaría el script y dejarían de llegar datos.

1. En A7s, abre la página de instalación del sitio y copia la etiqueta. Sustituye con ella la línea de ejemplo entre las dos líneas `A7S_TAG`. Pégala entera, tal como la copiaste, incluida una primera línea `<script>` si la hay. No la reconstruyas a mano: si más adelante cambias las opciones de seguimiento, copia la etiqueta nueva y vuelve a pegarla.
2. Deja `$a7s_skip_roles` vacío para dejar fuera a todos los que han iniciado sesión, como hace Jetpack Stats por defecto. Para dejar fuera solo algunos roles, enuméralos, por ejemplo `array( 'administrator', 'editor' )`; las personas con otros roles, como clientes o suscriptores, se cuentan entonces.
3. Coloca el fragmento en uno de los lugares que se describen abajo.
4. **Quita la etiqueta que añadiste antes.** Consulta la sección siguiente.
5. Vacía la caché de páginas, si usas una.

El fragmento no imprime nada para los usuarios con sesión iniciada que quedan fuera, para las vistas previas de entradas y páginas (borradores incluidos), para la vista previa del Personalizador, para los feeds ni para los embebidos. WordPress nunca lo imprime en sus pantallas de administración ni en la página de acceso.

La etiqueta se imprime exactamente como la pegaste. No se escapa, porque escaparla convertiría el script en texto y el filtro HTML de WordPress elimina los scripts. Pega solo la etiqueta de tu panel de A7s.

## Quita la etiqueta antigua

**Después de añadir el fragmento, quita la etiqueta de A7s que pegaste antes**, esté donde esté: un plugin para código de cabecera y pie, un campo de «código personalizado» o «scripts de cabecera» de tu tema, o el `header.php` del tema.

A7s se ejecuta una vez por página, así que dos etiquetas no cuentan una visita dos veces. Pero la etiqueta antigua sigue ejecutándose para los usuarios con sesión iniciada, así que se cuentan como antes y parece que el fragmento no hace nada. Si las dos etiquetas son distintas, la que se carga primero decide qué opciones de seguimiento se aplican.

## Dónde ponerlo

### Como plugin imprescindible (recomendado)

Crea el archivo `wp-content/mu-plugins/a7s-analytics.php` con el fragmento, por SFTP o con el gestor de archivos de tu alojamiento. Crea la carpeta `mu-plugins` si no existe. WordPress carga todos los archivos de esa carpeta en cada página. Un plugin imprescindible sigue funcionando cuando cambias de tema y no se puede desactivar por error desde la pantalla de plugins.

### En el functions.php de tu tema

Añade todo lo que va después de la primera línea (`<?php`) al final del `functions.php` de tu tema. Usa un tema hijo: una actualización del tema sustituye su `functions.php`, y al cambiar a otro tema el fragmento se queda atrás. Si el archivo termina con `?>`, pega el fragmento antes de esa línea.

### Con un plugin de fragmentos de código

En un plugin de fragmentos PHP, crea un fragmento PHP, pega todo lo que va después de la primera línea (`<?php`), haz que se ejecute en todas partes y actívalo. Lo probamos con Code Snippets 4.2.0; otros plugins similares como WPCode funcionan de forma parecida pero no se han verificado uno por uno, así que comprueba siempre el resultado con los pasos de **Compruébalo** más abajo.

## Decidir por usuario

Para decidir para cada usuario con sesión iniciada, añade un filtro. Recibe la decisión inicial (`$skip`, calculada a partir de `$a7s_skip_roles`) y el usuario. Este ejemplo devuelve un booleano explícito para contar a los administradores y dejar fuera a todos los demás usuarios con sesión iniciada, incluso si `$a7s_skip_roles` solo enumera algunos roles (devolver `$skip` mantendría únicamente el resultado de esa lista):

```php
add_filter(
	'a7s_skip_logged_in_user',
	function ( $skip, $user ) {
		return ! in_array( 'administrator', (array) $user->roles, true );
	},
	10,
	2
);
```

## Caché de páginas

Una caché de páginas guarda una página una vez y sirve la copia a los visitantes siguientes. El fragmento funciona con ella siempre que la caché nunca entregue la página de un usuario con sesión iniciada a visitantes sin sesión, ni la copia de los visitantes a usuarios con sesión, que entonces se contarían.

Probamos WP Super Cache con sus dos ajustes para usuarios conocidos:

- **Desactivar la caché para visitantes con sesión iniciada** (la recomendación del plugin): los visitantes sin sesión reciben la página en caché con la etiqueta; los usuarios con sesión reciben una página nueva sin ella.
- **Activar la caché para todos los visitantes**: el plugin guarda una copia aparte para cada usuario con sesión iniciada. Los visitantes siguen recibiendo la copia con la etiqueta, y los usuarios con sesión su copia sin ella.

En ningún caso un visitante recibió una página sin la etiqueta porque un usuario con sesión la hubiera abierto antes.

**Vacía la caché de páginas** después de añadir el fragmento, quitar la etiqueta antigua o cambiar `$a7s_skip_roles`. Hasta entonces, las páginas en caché conservan la versión anterior: los visitantes pueden recibir una página sin la etiqueta o con la antigua, y con la caché para todos los visitantes un usuario con sesión puede seguir recibiendo su copia antigua.

Otros plugins de caché (W3 Total Cache, LiteSpeed Cache, WP Rocket y otros) y las cachés de tu alojamiento o CDN no están verificados. Compruébalos con los pasos siguientes.

## Compruébalo

1. Abre tu sitio en una **ventana privada** sin iniciar sesión. Mira el código fuente de la página y busca `data-site`: aparece una vez. En A7s, elige **Tiempo real**: tu visita aparece.
2. Abre el sitio en una ventana con la **sesión iniciada** con una cuenta que el fragmento deja fuera. En el código fuente no aparece `data-site`, y **Tiempo real** no muestra nada nuevo tuyo.
3. Si usas una caché de páginas, repite el paso 1 después del paso 2: la ventana privada sigue recibiendo la etiqueta.

## No ocultes la función de data-before-send a parte de los visitantes

La etiqueta predeterminada puede llamar a una función tuya antes de enviar cada evento, indicada con `data-before-send` ([Opciones de privacidad](/es/docs/privacy-options)). Puede parecer más sencillo definir esa función solo para los usuarios con sesión iniciada y que devuelva `null`. **No lo hagas: la etiqueta deja entonces de enviar nada para los visitantes sin sesión, y el sitio entero deja de contarse.** Lo reprodujimos en WordPress: el script se cargó para todos los visitantes y no se envió ninguna página vista de nadie.

Si usas `data-before-send`, define la función en todas las páginas, de modo que devuelva el evento para los visitantes y `null` para los usuarios con sesión iniciada. En WordPress, el fragmento de arriba es más sencillo: los usuarios con sesión ni siquiera cargan el script.

## Probado con

Probado en diciembre de 2026 con las imágenes Docker oficiales de WordPress (Apache):

| WordPress | PHP | Caché de páginas | Ubicación |
| --- | --- | --- | --- |
| 7.2 | 8.3.38 | WP Super Cache 3.1.7 | plugin imprescindible, `functions.php` del tema, Code Snippets 4.2.0 |
| 6.1.1 | 7.4.33 | WP Super Cache 1.9.4 | plugin imprescindible |

El fragmento pasa `php -l` con PHP 7.4.33 y 8.4.29, los WordPress Coding Standards 3.4 y las comprobaciones de compatibilidad para PHP 7.4 y posteriores. Otras versiones de WordPress y PHP, servidores Nginx o LiteSpeed, otros plugins de caché y las redes multisitio no están verificados.
