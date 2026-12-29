---
title: WordPress
description: Binden Sie A7s mit einem getesteten Snippet in WordPress ein, das angemeldete Nutzer, Vorschauen und Feeds auslässt und mit Seiten-Caching funktioniert.
---

Am schnellsten binden Sie A7s in WordPress ein, indem Sie das Tag in ein Plugin für Header-Code einfügen. Dann zählt A7s aber auch Sie und Ihr Team, sobald Sie die Website angemeldet besuchen, und jede Vorschau eines Beitrags. Jetpack Stats und WP Statistics lassen diese Besuche standardmäßig weg. Das ist der häufigste Grund, warum ihre Zahlen niedriger sind als die von A7s ([Vergleich mit anderen Tools](/de/docs/comparing-numbers)).

Das folgende Snippet gibt das A7s-Tag nur für Besucher aus, die nicht angemeldet sind. Es besteht aus wenigen Zeilen PHP und braucht kein eigenes Plugin.

## Das Snippet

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

**Fügen Sie diesem Tag kein `integrity`-Attribut hinzu.** Damit vergleicht der Browser die Datei mit einer festen Prüfsumme. Nach unserem nächsten Update würde er das Skript ablehnen, und es kämen keine Daten mehr an.

1. Öffnen Sie in A7s die Installationsseite der Website und kopieren Sie das Tag. Ersetzen Sie damit die Beispielzeile zwischen den beiden `A7S_TAG`-Zeilen. Fügen Sie alles genau so ein, wie Sie es kopiert haben, auch eine erste `<script>`-Zeile, falls vorhanden. Bauen Sie es nicht von Hand nach: Wenn Sie später Tracking-Optionen ändern, kopieren Sie das neue Tag und fügen es erneut ein.
2. Lassen Sie `$a7s_skip_roles` leer, um alle angemeldeten Nutzer auszulassen, wie es Jetpack Stats standardmäßig tut. Um nur einige Rollen auszulassen, listen Sie diese auf, zum Beispiel `array( 'administrator', 'editor' )`; Personen mit anderen Rollen, etwa Kunden oder Abonnenten, werden dann gezählt.
3. Legen Sie das Snippet an einer der unten beschriebenen Stellen ab.
4. **Entfernen Sie das Tag, das Sie vorher eingefügt haben.** Siehe nächster Abschnitt.
5. Leeren Sie Ihren Seiten-Cache, falls Sie einen nutzen.

Das Snippet gibt nichts aus für ausgelassene angemeldete Nutzer, für Vorschauen von Beiträgen und Seiten (auch Entwürfe), für die Customizer-Vorschau, für Feeds und für Einbettungen. Auf seinen Verwaltungsseiten und der Anmeldeseite gibt WordPress es nie aus.

Das Tag wird genau so ausgegeben, wie Sie es eingefügt haben. Es wird nicht maskiert, weil das Maskieren das Skript in Text verwandeln würde und der HTML-Filter von WordPress Skripte entfernt. Fügen Sie nur das Tag aus Ihrem A7s-Dashboard ein.

## Das alte Tag entfernen

**Entfernen Sie nach dem Einfügen des Snippets das A7s-Tag, das Sie vorher eingefügt haben**, wo immer es steht: in einem Plugin für Header- und Footer-Code, in einem Feld „eigener Code“ oder „Header-Skripte“ Ihres Themes oder in der `header.php` des Themes.

A7s läuft einmal pro Seite, zwei Tags zählen einen Besuch also nicht doppelt. Das alte Tag läuft aber weiter für angemeldete Nutzer, sie werden also wie bisher gezählt, und das Snippet scheint nichts zu bewirken. Unterscheiden sich die beiden Tags, entscheidet das zuerst geladene, welche Tracking-Optionen gelten.

## Wohin damit

### Als Must-Use-Plugin (empfohlen)

Legen Sie per SFTP oder über den Dateimanager Ihres Hosters die Datei `wp-content/mu-plugins/a7s-analytics.php` mit dem Snippet an. Legen Sie den Ordner `mu-plugins` an, falls er fehlt. WordPress lädt jede Datei in diesem Ordner auf jeder Seite. Ein Must-Use-Plugin funktioniert auch nach einem Theme-Wechsel weiter und lässt sich auf der Plugin-Seite nicht versehentlich deaktivieren.

### In der functions.php Ihres Themes

Fügen Sie alles nach der ersten Zeile (`<?php`) am Ende der `functions.php` Ihres Themes ein. Nutzen Sie ein Child-Theme: Ein Update des Themes ersetzt seine `functions.php`, und beim Wechsel zu einem anderen Theme bleibt das Snippet zurück. Endet die Datei mit `?>`, fügen Sie das Snippet oberhalb dieser Zeile ein.

### Mit einem Plugin für Code-Snippets

Legen Sie in einem Plugin für PHP-Snippets ein PHP-Snippet an, fügen Sie alles nach der ersten Zeile (`<?php`) ein, lassen Sie es überall ausführen und aktivieren Sie es. Getestet haben wir das mit Code Snippets 4.2.0; ähnliche Plugins wie WPCode funktionieren ganz ähnlich, wurden aber nicht einzeln geprüft — prüfen Sie die Einbindung daher unbedingt mit den Schritten unter **Prüfen** weiter unten.

## Pro Nutzer entscheiden

Um für jeden angemeldeten Nutzer einzeln zu entscheiden, fügen Sie einen Filter hinzu. Er erhält die Standardentscheidung (`$skip`, zunächst aus `$a7s_skip_roles` abgeleitet) und den Nutzer. Dieses Beispiel gibt ausdrücklich einen Wahrheitswert zurück, sodass Administratoren gezählt und alle anderen angemeldeten Nutzer ausgelassen werden — selbst wenn `$a7s_skip_roles` nur bestimmte Rollen nennt (würden Sie stattdessen `$skip` zurückgeben, bliebe es bei der Entscheidung dieser Liste):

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

## Seiten-Caching

Ein Seiten-Cache speichert eine Seite einmal und liefert die Kopie an spätere Besucher aus. Das Snippet funktioniert damit, solange der Cache die Seite eines angemeldeten Nutzers nie an nicht angemeldete Besucher ausliefert und die Kopie der Besucher nie an angemeldete Nutzer, die sonst gezählt würden.

Wir haben WP Super Cache mit beiden Einstellungen für bekannte Nutzer getestet:

- **Caching für angemeldete Besucher deaktivieren** (die Empfehlung des Plugins): Nicht angemeldete Besucher erhalten die gecachte Seite mit dem Tag; angemeldete Nutzer erhalten eine frische Seite ohne.
- **Caching für alle Besucher aktivieren**: Das Plugin hält für jeden angemeldeten Nutzer eine eigene Kopie. Besucher erhalten weiterhin die Kopie mit dem Tag, angemeldete Nutzer ihre Kopie ohne.

In beiden Fällen erhielt kein Besucher eine Seite ohne Tag, weil ein angemeldeter Nutzer sie zuerst geöffnet hatte.

**Leeren Sie den Seiten-Cache**, nachdem Sie das Snippet eingefügt, das alte Tag entfernt oder `$a7s_skip_roles` geändert haben. Bis dahin behalten gecachte Seiten die vorige Fassung: Besucher können eine Seite ohne Tag oder mit dem alten Tag erhalten, und beim Caching für alle Besucher kann ein angemeldeter Nutzer weiter seine alte Kopie bekommen.

Andere Caching-Plugins (W3 Total Cache, LiteSpeed Cache, WP Rocket und andere) sowie Caches bei Ihrem Hoster oder CDN sind nicht geprüft. Prüfen Sie sie mit den folgenden Schritten.

## Prüfen

1. Öffnen Sie Ihre Website in einem **privaten Fenster**, ohne sich anzumelden. Sehen Sie sich den Seitenquelltext an und suchen Sie nach `data-site`: Es erscheint einmal. Wählen Sie in A7s **Echtzeit**: Ihr Besuch ist aufgeführt.
2. Öffnen Sie die Website in einem Fenster, in dem Sie mit einem Konto **angemeldet** sind, das das Snippet auslässt. Im Seitenquelltext erscheint `data-site` nicht, und **Echtzeit** zeigt nichts Neues von Ihnen.
3. Wenn Sie einen Seiten-Cache nutzen, wiederholen Sie Schritt 1 nach Schritt 2: Das private Fenster erhält weiterhin das Tag.

## Die Funktion für data-before-send nicht vor einem Teil der Besucher verbergen

Das Standard-Tag kann vor jedem Ereignis eine eigene Funktion aufrufen, festgelegt mit `data-before-send` ([Datenschutzoptionen](/de/docs/privacy-options)). Es mag einfacher wirken, diese Funktion nur für angemeldete Nutzer zu definieren und `null` zurückzugeben. **Tun Sie das nicht: Das Tag sendet dann für nicht angemeldete Besucher nichts, und die ganze Website wird nicht mehr gezählt.** Wir haben das in WordPress nachgestellt: Das Skript wurde für jeden Besucher geladen, und für niemanden wurde ein Aufruf gesendet.

Wenn Sie `data-before-send` nutzen, definieren Sie die Funktion auf jeder Seite, sodass sie für Besucher das Ereignis und für angemeldete Nutzer `null` zurückgibt. In WordPress ist das Snippet oben einfacher: Angemeldete Nutzer laden das Skript gar nicht erst.

## Getestet mit

Getestet im Dezember 2026 mit den offiziellen WordPress-Docker-Images (Apache):

| WordPress | PHP | Seiten-Cache | Ablage |
| --- | --- | --- | --- |
| 7.2 | 8.3.38 | WP Super Cache 3.1.7 | Must-Use-Plugin, `functions.php` des Themes, Code Snippets 4.2.0 |
| 6.1.1 | 7.4.33 | WP Super Cache 1.9.4 | Must-Use-Plugin |

Das Snippet besteht `php -l` mit PHP 7.4.33 und 8.4.29, die WordPress Coding Standards 3.4 und die Kompatibilitätsprüfungen für PHP 7.4 und neuer. Andere Versionen von WordPress und PHP, Nginx- oder LiteSpeed-Server, andere Caching-Plugins und Multisite-Netzwerke sind nicht geprüft.
