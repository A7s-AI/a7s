---
title: WordPress
description: 用一段经过实测的代码把 A7s 装进 WordPress，自动排除已登录用户、预览页和 RSS 订阅源，并兼容页面缓存。
---

把 A7s 装进 WordPress，最快的办法是把脚本标签粘贴进一个「插入页头代码」类的插件。但这样一来，你和团队登录 WordPress 后浏览前台、预览文章，A7s 都会统计。Jetpack Stats 和 WP Statistics 默认不统计这些访问，这正是它们的数字比 A7s 少的最常见原因（见[和其他工具的数字对不上](/zh/docs/comparing-numbers)）。

下面这段代码只对未登录的访客输出 A7s 脚本标签。它只有几十行 PHP，不需要额外安装插件。

## 代码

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

**不要给这个标签加 `integrity` 属性。** 它会让浏览器拿脚本和一个写死的校验值比对；我们的脚本会更新，更新后对不上，浏览器就拒绝加载，访问数据也会停。

1. 在 A7s 里打开该站点的安装页，复制脚本标签，用它替换两行 `A7S_TAG` 之间的示例行。请整段原样粘贴，包括可能存在的第一行 `<script>`。不要手工改写：以后在仪表盘里改了统计选项，重新复制新的标签再粘贴一次即可。
2. `$a7s_skip_roles` 留空，表示排除所有已登录用户，与 Jetpack Stats 的默认做法一致。如果只想排除部分角色，就把它们列出来，例如 `array( 'administrator', 'editor' )`；这时其他角色（例如顾客、订阅者）登录后仍会被统计。
3. 把代码放到下面介绍的某一个位置。
4. **删除你以前加的那行脚本标签。** 见下一节。
5. 如果用了页面缓存，清空一次缓存。

对于被排除的已登录用户、文章和页面的预览（包括草稿）、外观自定义（Customizer）预览、RSS 订阅源和嵌入页，这段代码都不输出任何内容。WordPress 的后台页面和登录页本来就不会输出它。

脚本标签会按你粘贴的内容原样输出，不做转义：转义会把脚本变成普通文字，而 WordPress 的 HTML 过滤会直接删掉脚本。请只粘贴 A7s 仪表盘里给出的标签。

## 删除旧的标签

**加上这段代码后，请删除你以前粘贴的 A7s 脚本标签**，无论它在哪里：页头页脚代码插件、主题设置里的「自定义代码」或「页头脚本」，还是主题的 `header.php`。

A7s 每个页面只运行一次，所以两个标签并不会把一次访问算两次。但旧标签对已登录用户照样运行，他们仍会被统计，看起来就像这段代码没有生效。如果两个标签的内容不同，先加载的那个决定使用哪些统计选项。

## 放在哪里

### 作为必用插件（推荐）

通过 SFTP 或主机的文件管理器，新建文件 `wp-content/mu-plugins/a7s-analytics.php`，内容就是上面的代码；如果没有 `mu-plugins` 文件夹就先建一个。WordPress 会在每个页面自动加载这个文件夹里的所有文件。必用插件在更换主题后照样生效，也不会在「插件」页面被误停用。

### 放进主题的 functions.php

把代码第一行（`<?php`）之后的全部内容，加到主题 `functions.php` 的末尾。请使用子主题：主题更新会覆盖它的 `functions.php`，换用别的主题后代码也就不在了。如果文件末尾有 `?>`，请把代码粘贴在这一行之前。

### 用代码片段插件

在 PHP 代码片段类插件里新建一个 PHP 片段，粘贴代码第一行（`<?php`）之后的全部内容，设为在所有地方运行并启用。我们用 Code Snippets 4.2.0 测试过；WPCode 等常见同类插件用法类似但尚未逐一实测，请务必按下方「自查」步骤验证。

## 按用户逐个决定

如果想对每个已登录用户单独决定，可以加一个过滤器。它会收到默认判定结果（`$skip`，初始值来自 `$a7s_skip_roles`）和用户对象。下面这段显式返回布尔值，因此即使上面配置了 `$a7s_skip_roles` 角色列表，也会统计管理员并排除其他所有已登录用户（如果返回 `$skip`，则只会沿用该列表的排除结果）：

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

## 页面缓存

页面缓存会把页面存一份，之后直接把这份副本发给访客。只要缓存不会把已登录用户看到的页面发给未登录的访客，也不会把访客那份页面发给已登录用户（否则他们会被统计），这段代码就能正常工作。

我们测试了 WP Super Cache 针对已知用户的两种设置：

- **对已登录访客禁用缓存**（插件推荐的设置）：未登录的访客拿到带标签的缓存页；已登录用户拿到不带标签的新页面。
- **对所有访客启用缓存**：插件会为每个已登录用户单独保存一份副本。未登录访客拿到的仍是带标签的副本，已登录用户拿到他自己那份不带标签的副本。

两种设置下，都没有出现因为已登录用户先打开了某页、导致未登录访客拿到不带标签页面的情况。

加上代码、删除旧标签或修改 `$a7s_skip_roles` 之后，请**清空页面缓存**。在此之前，缓存页面还是旧版本：未登录访客可能拿到没有标签或带旧标签的页面；在「对所有访客启用缓存」的设置下，已登录用户也可能一直拿到自己的旧副本。

其他缓存插件（W3 Total Cache、LiteSpeed Cache、WP Rocket 等）以及主机或 CDN 层面的缓存未验证，请用下面的步骤自行检查。

## 自查

1. 打开一个**无痕窗口**，不要登录，访问你的网站。查看网页源代码，搜索 `data-site`：应出现一次。在 A7s 里选 **实时**：能看到这次访问。
2. 用一个会被这段代码排除的账号，在**已登录**的窗口里打开网站。查看网页源代码：找不到 `data-site`，**实时** 里也没有你的新访问。
3. 如果用了页面缓存，在第 2 步之后再做一次第 1 步：无痕窗口里仍然有标签。

## 不要只给部分访客定义 data-before-send 函数

默认脚本可以在发送每个事件前调用你自己的函数，用 `data-before-send` 指定（见[隐私选项](/zh/docs/privacy-options)）。看起来只给已登录用户定义这个函数、让它返回 `null` 更省事。**不要这样做：这样一来，脚本对未登录访客什么都不发送，整个网站都不再被统计。** 我们在 WordPress 上复现过：每位访客都加载了脚本，但没有任何人发出页面浏览。

如果你使用 `data-before-send`，请在每个页面都定义这个函数，对普通访客返回原事件，对已登录用户返回 `null`。在 WordPress 上，上面的代码更简单：已登录用户根本不会加载脚本。

## 已测试的环境

2026 年 12 月，在 WordPress 官方 Docker 镜像（Apache）上测试：

| WordPress | PHP | 页面缓存 | 放置方式 |
| --- | --- | --- | --- |
| 7.2 | 8.3.38 | WP Super Cache 3.1.7 | 必用插件、主题 `functions.php`、Code Snippets 4.2.0 |
| 6.1.1 | 7.4.33 | WP Super Cache 1.9.4 | 必用插件 |

这段代码在 PHP 7.4.33 和 8.4.29 上通过 `php -l`，通过 WordPress Coding Standards 3.4 以及针对 PHP 7.4 及以上版本的兼容性检查。其他版本的 WordPress 和 PHP、Nginx 或 LiteSpeed 服务器、其他缓存插件以及多站点网络未验证。
