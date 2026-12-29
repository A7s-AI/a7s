---
title: WordPress
description: Add A7s to a WordPress site with a tested snippet that leaves out logged-in users, previews and feeds, and works with page caching.
---

The quickest way to add A7s to WordPress is to paste the tag into a plugin for header code. A7s then also counts you and your team whenever you browse the site while logged in, and every preview of a post. Jetpack Stats and WP Statistics leave those visits out by default, which is the most common reason their numbers are lower than those of A7s ([Comparing with other tools](/docs/comparing-numbers)).

The snippet below prints the A7s tag only for visitors who are not logged in. It is a few lines of PHP and needs no plugin of its own.

## The snippet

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

**Do not add an `integrity` attribute to this tag.** It makes the browser compare the file with a fixed hash, so after our next update the browser would refuse the script and your data would stop.

1. In A7s, open the site's installation page and copy the tag. Replace the example line between the two `A7S_TAG` lines with it. Paste all of it, exactly as copied, including a first `<script>` line if there is one. Don't rebuild it by hand: when you change tracking options later, copy the new tag and paste it again.
2. Leave `$a7s_skip_roles` empty to leave out everyone who is logged in, as Jetpack Stats does by default. To leave out only some roles, list them, for example `array( 'administrator', 'editor' )`; people with other roles, such as customers or subscribers, are then counted.
3. Put the snippet in one of the places described below.
4. **Remove the tag you added before.** See the next section.
5. Clear your page cache, if you use one.

The snippet prints nothing for logged-in users who are left out, for previews of posts and pages (drafts included), for the Customizer preview, for feeds and for embeds. WordPress never prints it on its admin screens or its login page.

The tag is printed exactly as you pasted it. It is not escaped, because escaping would turn the script into text and WordPress's HTML filter removes scripts. Paste only the tag from your A7s dashboard.

## Remove the old tag

**After you add the snippet, remove the A7s tag you pasted before**, wherever it is: a plugin for header and footer code, a "custom code" or "header scripts" field of your theme, or the theme's `header.php`.

A7s runs once per page, so two tags do not count a visit twice. But the old tag still runs for logged-in users, so they are counted as before and the snippet seems to do nothing. If the two tags differ, the one that loads first decides which tracking options apply.

## Where to put it

### As a must-use plugin (recommended)

Create the file `wp-content/mu-plugins/a7s-analytics.php` with the snippet, through SFTP or your host's file manager. Create the `mu-plugins` folder if it does not exist. WordPress loads every file in that folder on every page. A must-use plugin keeps working when you change themes and cannot be deactivated by accident from the Plugins screen.

### In your theme's functions.php

Add everything after the first line (`<?php`) to the end of your theme's `functions.php`. Use a child theme: an update of the theme replaces its `functions.php`, and switching to another theme leaves the snippet behind. If the file ends with `?>`, paste the snippet above that line.

### With a code snippets plugin

In a plugin for PHP snippets, create a PHP snippet, paste everything after the first line (`<?php`), let it run everywhere and activate it. We tested this with Code Snippets 4.2.0; similar plugins such as WPCode work much the same way but have not been individually verified, so be sure to verify using the **Check it** steps below.

## Decide per user

To decide for each logged-in user, add a filter. It receives the default decision (`$skip`, initially derived from `$a7s_skip_roles`) and the user. This example returns an explicit boolean so it counts administrators and leaves out every other logged-in user, even if `$a7s_skip_roles` lists only specific roles (returning `$skip` instead would preserve that list's decision):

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

## Page caching

A page cache stores a page once and serves the copy to later visitors. The snippet works with it as long as the cache never gives a logged-in user's page to visitors who are not logged in, and never gives the visitors' copy to logged-in users, who would then be counted.

We tested WP Super Cache with both of its settings for known users:

- **Disable caching for logged in visitors** (the plugin's recommendation): visitors who are not logged in get the cached page with the tag; logged-in users get a fresh page without it.
- **Enable caching for all visitors**: the plugin keeps a separate copy for each logged-in user. Visitors still get the copy with the tag, and logged-in users their copy without it.

In both cases no visitor received a page without the tag because a logged-in user had opened it first.

**Clear the page cache** after you add the snippet, remove the old tag or change `$a7s_skip_roles`. Until then, cached pages keep the previous version: visitors can get a page without the tag or with the old one, and with caching for all visitors a logged-in user can keep getting their old copy.

Other caching plugins (W3 Total Cache, LiteSpeed Cache, WP Rocket and others) and caches at your host or CDN are not verified. Check them with the steps below.

## Check it

1. Open your site in a **private window** without logging in. View the page source and search for `data-site`: it appears once. In A7s, choose **Real time**: your visit is listed.
2. Open the site in a window where you are **logged in** with an account the snippet leaves out. View the page source: `data-site` does not appear, and **Real time** shows nothing new from you.
3. If you use a page cache, do step 1 again after step 2: the private window still gets the tag.

## Don't hide the function of data-before-send from some visitors

The default tag can call a function of yours before it sends each event, set with `data-before-send` ([Privacy options](/docs/privacy-options)). It might seem simpler to define that function only for logged-in users, returning `null`. **Don't: the tag then sends nothing for visitors who are not logged in, so the whole site stops being counted.** We reproduced this on WordPress: the script loaded for every visitor, and no pageview was sent for anyone.

If you use `data-before-send`, define the function on every page, so that it returns the event for visitors and `null` for logged-in users. On WordPress, the snippet above is simpler: logged-in users do not load the script at all.

## Tested with

Tested in December 2026 on the official WordPress Docker images (Apache):

| WordPress | PHP | Page cache | Placement |
| --- | --- | --- | --- |
| 7.2 | 8.3.38 | WP Super Cache 3.1.7 | must-use plugin, theme `functions.php`, Code Snippets 4.2.0 |
| 6.1.1 | 7.4.33 | WP Super Cache 1.9.4 | must-use plugin |

The snippet passes `php -l` on PHP 7.4.33 and 8.4.29, the WordPress Coding Standards 3.4 and the PHP compatibility checks for PHP 7.4 and later. Other versions of WordPress and PHP, Nginx or LiteSpeed servers, other caching plugins and multisite networks are not verified.
