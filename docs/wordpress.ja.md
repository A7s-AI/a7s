---
title: WordPress
description: ログイン中のユーザー、プレビュー、フィードを除外し、ページキャッシュとも併用できる検証済みのコードで、WordPress サイトに A7s を追加します。
---

WordPress に A7s を追加するいちばん手早い方法は、ヘッダーコード用のプラグインにタグを貼り付けることです。ただしその場合、あなたやチームがログインしたままサイトを閲覧したときや、投稿をプレビューしたときにも A7s は数えます。Jetpack Stats と WP Statistics は既定でこれらの訪問を除外するため、これらのツールの数値が A7s より少なくなるもっとも多い原因になっています（[他のツールとの数値の違い](/ja/docs/comparing-numbers)）。

次のコードは、ログインしていない訪問者に対してだけ A7s のタグを出力します。数十行の PHP で、専用のプラグインは必要ありません。

## コード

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

**このタグに `integrity` 属性を付けないでください。** ブラウザがファイルを固定のハッシュ値と照合するようになり、次にスクリプトが更新されると読み込みが拒否され、データが届かなくなります。

1. A7s でサイトのインストールページを開き、タグをコピーします。2 つの `A7S_TAG` 行の間にある例の行を、それで置き換えます。最初に `<script>` の行があればそれも含め、コピーしたとおりにすべて貼り付けてください。手で組み立て直さないでください。あとでトラッキングのオプションを変えたら、新しいタグをコピーして貼り直します。
2. `$a7s_skip_roles` を空のままにすると、ログイン中のユーザー全員を除外します（Jetpack Stats の既定と同じ）。一部の権限グループだけを除外するには、たとえば `array( 'administrator', 'editor' )` のように列挙します。その場合、顧客や購読者など他の権限グループのユーザーは数えられます。
3. 下で説明するいずれかの場所にコードを置きます。
4. **以前に追加したタグを削除します。** 次の節を参照してください。
5. ページキャッシュを使っている場合は、キャッシュを削除します。

除外対象のログイン中ユーザー、投稿や固定ページのプレビュー（下書きを含む）、カスタマイザーのプレビュー、フィード、埋め込みでは、このコードは何も出力しません。WordPress の管理画面とログインページでは、もともと出力されません。

タグは貼り付けたとおりに出力され、エスケープはしません。エスケープするとスクリプトがただの文字列になり、WordPress の HTML フィルターはスクリプトを削除してしまうためです。貼り付けるのは A7s のダッシュボードにあるタグだけにしてください。

## 古いタグを削除する

**コードを追加したら、以前に貼り付けた A7s のタグを削除してください。** ヘッダー・フッター用のコードプラグイン、テーマの「カスタムコード」や「ヘッダースクリプト」の欄、テーマの `header.php` など、どこにあっても同じです。

A7s は 1 ページにつき 1 回だけ動くため、タグが 2 つあっても 1 回の訪問が 2 回数えられることはありません。しかし古いタグはログイン中のユーザーに対しても動き続けるので、これまでどおり数えられ、コードが効いていないように見えます。2 つのタグの内容が違う場合は、先に読み込まれた方のトラッキングオプションが使われます。

## どこに置くか

### Must Use プラグインとして（推奨）

SFTP またはホスティングのファイルマネージャーで、コードを内容とするファイル `wp-content/mu-plugins/a7s-analytics.php` を作成します。`mu-plugins` フォルダーがなければ作成してください。WordPress はこのフォルダー内のすべてのファイルを、すべてのページで読み込みます。Must Use プラグインはテーマを変えても動き続け、プラグイン画面からうっかり無効化されることもありません。

### テーマの functions.php に

コードの 1 行目（`<?php`）より後をすべて、テーマの `functions.php` の末尾に追加します。子テーマを使ってください。テーマを更新すると `functions.php` が置き換えられ、別のテーマに切り替えるとコードは置き去りになります。ファイルの末尾に `?>` がある場合は、その行より前に貼り付けてください。

### コードスニペット用プラグインで

PHP スニペット用のプラグインで PHP スニペットを作成し、コードの 1 行目（`<?php`）より後をすべて貼り付け、すべての場所で実行する設定にして有効化します。Code Snippets 4.2.0 で検証済みです。WPCode など同様の一般的なプラグインも使い方は似ていますが個別には未検証のため、必ず下の「確認する」の手順で動作を確かめてください。

## ユーザーごとに決める

ログイン中のユーザーごとに決めたい場合は、フィルターを追加します。フィルターは既定の判定結果（`$skip`、初期値は `$a7s_skip_roles` から決まります）とユーザーを受け取ります。次の例は明示的に真偽値を返すため、上で `$a7s_skip_roles` に一部の権限グループを指定していても管理者を数えてそれ以外のログイン中ユーザーをすべて除外します（`$skip` をそのまま返すと、そのリストの判定結果のみが引き継がれます）。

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

## ページキャッシュ

ページキャッシュはページを一度保存し、以後の訪問者にはそのコピーを返します。ログイン中ユーザーのページをログインしていない訪問者に返さず、訪問者用のページをログイン中のユーザーに返さない（返すとそのユーザーが数えられます）限り、このコードはページキャッシュと併用できます。

WP Super Cache の、既知のユーザーに関する 2 つの設定の両方で検証しました。

- **ログインしている訪問者のキャッシュを無効にする**（プラグインの推奨設定）：ログインしていない訪問者には、タグ付きのキャッシュページが返ります。ログイン中のユーザーには、タグのない新しいページが返ります。
- **すべての訪問者に対してキャッシュを有効にする**：プラグインはログイン中のユーザーごとに別のコピーを保持します。訪問者には引き続きタグ付きのコピーが、ログイン中のユーザーには本人用のタグなしのコピーが返ります。

どちらの場合も、ログイン中のユーザーが先にページを開いたせいで、訪問者がタグのないページを受け取ることはありませんでした。

コードを追加したとき、古いタグを削除したとき、`$a7s_skip_roles` を変えたときは、**ページキャッシュを削除してください**。それまではキャッシュされたページが古いままで、訪問者がタグのないページや古いタグのページを受け取ることがあります。「すべての訪問者に対してキャッシュを有効にする」の場合は、ログイン中のユーザーにも本人用の古いコピーが返り続けることがあります。

その他のキャッシュプラグイン（W3 Total Cache、LiteSpeed Cache、WP Rocket など）や、ホスティング・CDN 側のキャッシュは未検証です。下の手順で確認してください。

## 確認する

1. ログインせずに **プライベートウィンドウ** でサイトを開きます。ページのソースを表示して `data-site` を検索すると、1 回だけ見つかります。A7s で **リアルタイム** を選ぶと、この訪問が表示されます。
2. このコードで除外されるアカウントで **ログイン中** のウィンドウでサイトを開きます。ページのソースに `data-site` はなく、**リアルタイム** にもあなたの新しい訪問は表示されません。
3. ページキャッシュを使っている場合は、手順 2 の後にもう一度手順 1 を行います。プライベートウィンドウでは引き続きタグが見つかります。

## data-before-send の関数を一部の訪問者にだけ定義しない

既定のタグは、各イベントを送る前に `data-before-send` で指定した独自の関数を呼び出せます（[プライバシーオプション](/ja/docs/privacy-options)）。この関数をログイン中のユーザーにだけ定義して `null` を返させる方が簡単に見えるかもしれません。**そうしないでください。ログインしていない訪問者についてタグが何も送らなくなり、サイト全体が数えられなくなります。** WordPress で再現したところ、スクリプトはすべての訪問者で読み込まれましたが、誰についても PV は送信されませんでした。

`data-before-send` を使う場合は、すべてのページで関数を定義し、一般の訪問者にはイベントをそのまま返し、ログイン中のユーザーには `null` を返すようにしてください。WordPress では上のコードの方が簡単です。ログイン中のユーザーはスクリプト自体を読み込みません。

## 検証環境

2026 年 12 月、WordPress 公式 Docker イメージ（Apache）で検証しました。

| WordPress | PHP | ページキャッシュ | 置き場所 |
| --- | --- | --- | --- |
| 7.2 | 8.3.38 | WP Super Cache 3.1.7 | Must Use プラグイン、テーマの `functions.php`、Code Snippets 4.2.0 |
| 6.1.1 | 7.4.33 | WP Super Cache 1.9.4 | Must Use プラグイン |

このコードは PHP 7.4.33 と 8.4.29 の `php -l`、WordPress Coding Standards 3.4、PHP 7.4 以降向けの互換性チェックに合格しています。その他の WordPress と PHP のバージョン、Nginx や LiteSpeed のサーバー、その他のキャッシュプラグイン、マルチサイトは未検証です。
