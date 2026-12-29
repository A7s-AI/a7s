---
title: WordPress
description: Ajoutez A7s à un site WordPress avec un extrait testé qui exclut les utilisateurs connectés, les aperçus et les flux, et fonctionne avec le cache de pages.
---

Le moyen le plus rapide d'ajouter A7s à WordPress est de coller la balise dans une extension de code d'en-tête. A7s vous compte alors aussi, vous et votre équipe, chaque fois que vous parcourez le site en étant connectés, ainsi que chaque aperçu d'article. Jetpack Stats et WP Statistics excluent ces visites par défaut ; c'est la raison la plus fréquente pour laquelle leurs chiffres sont plus bas que ceux d'A7s ([Comparer avec d'autres outils](/fr/docs/comparing-numbers)).

L'extrait ci-dessous n'affiche la balise A7s que pour les visiteurs non connectés. Il tient en quelques lignes de PHP et ne nécessite aucune extension dédiée.

## L'extrait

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

**N’ajoutez pas d’attribut `integrity` à cette balise.** Le navigateur compare alors le fichier à une empreinte fixe : après notre prochaine mise à jour, il refuserait le script et vos données s’arrêteraient.

1. Dans A7s, ouvrez la page d'installation du site et copiez la balise. Remplacez par elle la ligne d'exemple entre les deux lignes `A7S_TAG`. Collez-la entièrement, telle que copiée, y compris une première ligne `<script>` s'il y en a une. Ne la reconstruisez pas à la main : si vous modifiez plus tard les options de suivi, copiez la nouvelle balise et collez-la de nouveau.
2. Laissez `$a7s_skip_roles` vide pour exclure toute personne connectée, comme le fait Jetpack Stats par défaut. Pour n'exclure que certains rôles, listez-les, par exemple `array( 'administrator', 'editor' )` ; les personnes ayant d'autres rôles, comme les clients ou les abonnés, sont alors comptées.
3. Placez l'extrait à l'un des endroits décrits ci-dessous.
4. **Supprimez la balise ajoutée auparavant.** Voir la section suivante.
5. Videz votre cache de pages, si vous en utilisez un.

L'extrait n'affiche rien pour les utilisateurs connectés exclus, pour les aperçus d'articles et de pages (brouillons compris), pour l'aperçu de l'outil de personnalisation, pour les flux ni pour les contenus embarqués. WordPress ne l'affiche jamais sur ses écrans d'administration ni sur sa page de connexion.

La balise est affichée exactement telle que vous l'avez collée. Elle n'est pas échappée, car l'échappement transformerait le script en texte et le filtre HTML de WordPress supprime les scripts. Ne collez que la balise de votre tableau de bord A7s.

## Supprimer l'ancienne balise

**Après avoir ajouté l'extrait, supprimez la balise A7s que vous aviez collée**, où qu'elle se trouve : extension de code d'en-tête et de pied de page, champ « code personnalisé » ou « scripts d'en-tête » de votre thème, ou fichier `header.php` du thème.

A7s ne s'exécute qu'une fois par page : deux balises ne comptent donc pas une visite deux fois. Mais l'ancienne balise continue de s'exécuter pour les utilisateurs connectés, qui sont comptés comme avant ; l'extrait semble alors sans effet. Si les deux balises diffèrent, celle qui se charge en premier décide des options de suivi appliquées.

## Où le placer

### En extension indispensable (recommandé)

Créez le fichier `wp-content/mu-plugins/a7s-analytics.php` avec l'extrait, par SFTP ou avec le gestionnaire de fichiers de votre hébergeur. Créez le dossier `mu-plugins` s'il n'existe pas. WordPress charge chaque fichier de ce dossier sur chaque page. Une extension indispensable continue de fonctionner quand vous changez de thème et ne peut pas être désactivée par erreur depuis l'écran des extensions.

### Dans le functions.php de votre thème

Ajoutez tout ce qui suit la première ligne (`<?php`) à la fin du `functions.php` de votre thème. Utilisez un thème enfant : une mise à jour du thème remplace son `functions.php`, et en passant à un autre thème l'extrait reste derrière. Si le fichier se termine par `?>`, collez l'extrait avant cette ligne.

### Avec une extension d'extraits de code

Dans une extension d'extraits PHP, créez un extrait PHP, collez tout ce qui suit la première ligne (`<?php`), faites-le s'exécuter partout et activez-le. Nous l'avons testé avec Code Snippets 4.2.0 ; les extensions similaires comme WPCode fonctionnent de façon comparable mais n'ont pas été vérifiées une à une — vérifiez donc toujours avec les étapes de la section **Vérifier** ci-dessous.

## Décider par utilisateur

Pour décider pour chaque utilisateur connecté, ajoutez un filtre. Il reçoit la décision par défaut (`$skip`, initialement calculée à partir de `$a7s_skip_roles`) et l'utilisateur. Cet exemple renvoie un booléen explicite afin de compter les administrateurs et d'exclure tous les autres utilisateurs connectés, même si `$a7s_skip_roles` ne liste que certains rôles (renvoyer `$skip` conserverait seulement le résultat de cette liste) :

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

## Cache de pages

Un cache de pages enregistre une page une fois et sert la copie aux visiteurs suivants. L'extrait fonctionne avec lui tant que le cache ne sert jamais la page d'un utilisateur connecté à des visiteurs non connectés, ni la copie des visiteurs à des utilisateurs connectés, qui seraient alors comptés.

Nous avons testé WP Super Cache avec ses deux réglages pour les utilisateurs connus :

- **Désactiver le cache pour les visiteurs connectés** (la recommandation de l'extension) : les visiteurs non connectés reçoivent la page en cache avec la balise ; les utilisateurs connectés reçoivent une page fraîche sans elle.
- **Activer le cache pour tous les visiteurs** : l'extension garde une copie distincte pour chaque utilisateur connecté. Les visiteurs reçoivent toujours la copie avec la balise, et les utilisateurs connectés leur copie sans elle.

Dans aucun cas un visiteur n'a reçu une page sans la balise parce qu'un utilisateur connecté l'avait ouverte en premier.

**Videz le cache de pages** après avoir ajouté l'extrait, supprimé l'ancienne balise ou modifié `$a7s_skip_roles`. D'ici là, les pages en cache gardent la version précédente : des visiteurs peuvent recevoir une page sans la balise ou avec l'ancienne, et avec le cache pour tous les visiteurs, un utilisateur connecté peut continuer à recevoir son ancienne copie.

Les autres extensions de cache (W3 Total Cache, LiteSpeed Cache, WP Rocket et autres) et les caches de votre hébergeur ou de votre CDN ne sont pas vérifiés. Contrôlez-les avec les étapes ci-dessous.

## Vérifier

1. Ouvrez votre site dans une **fenêtre privée**, sans vous connecter. Affichez le code source de la page et cherchez `data-site` : il apparaît une fois. Dans A7s, choisissez **Temps réel** : votre visite y figure.
2. Ouvrez le site dans une fenêtre où vous êtes **connecté** avec un compte que l'extrait exclut. Dans le code source, `data-site` n'apparaît pas, et **Temps réel** ne montre rien de nouveau de votre part.
3. Si vous utilisez un cache de pages, refaites l'étape 1 après l'étape 2 : la fenêtre privée reçoit toujours la balise.

## Ne cachez pas la fonction de data-before-send à une partie des visiteurs

La balise par défaut peut appeler une fonction à vous avant d'envoyer chaque événement, indiquée avec `data-before-send` ([Options de confidentialité](/fr/docs/privacy-options)). Il peut sembler plus simple de ne définir cette fonction que pour les utilisateurs connectés, en renvoyant `null`. **Ne le faites pas : la balise n'envoie alors plus rien pour les visiteurs non connectés, et le site entier cesse d'être compté.** Nous l'avons reproduit sur WordPress : le script s'est chargé pour chaque visiteur, et aucune vue n'a été envoyée pour personne.

Si vous utilisez `data-before-send`, définissez la fonction sur chaque page, pour qu'elle renvoie l'événement pour les visiteurs et `null` pour les utilisateurs connectés. Sur WordPress, l'extrait ci-dessus est plus simple : les utilisateurs connectés ne chargent même pas le script.

## Testé avec

Testé en décembre 2026 avec les images Docker officielles de WordPress (Apache) :

| WordPress | PHP | Cache de pages | Emplacement |
| --- | --- | --- | --- |
| 7.2 | 8.3.38 | WP Super Cache 3.1.7 | extension indispensable, `functions.php` du thème, Code Snippets 4.2.0 |
| 6.1.1 | 7.4.33 | WP Super Cache 1.9.4 | extension indispensable |

L'extrait passe `php -l` avec PHP 7.4.33 et 8.4.29, les WordPress Coding Standards 3.4 et les contrôles de compatibilité pour PHP 7.4 et versions ultérieures. Les autres versions de WordPress et de PHP, les serveurs Nginx ou LiteSpeed, les autres extensions de cache et les réseaux multisites ne sont pas vérifiés.
