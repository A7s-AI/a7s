---
title: WordPress
description: 로그인한 사용자, 미리보기, 피드를 제외하고 페이지 캐시와도 함께 쓸 수 있는 검증된 코드로 WordPress 사이트에 A7s를 추가합니다.
---

WordPress에 A7s를 추가하는 가장 빠른 방법은 헤더 코드용 플러그인에 태그를 붙여 넣는 것입니다. 하지만 그러면 나와 팀이 로그인한 채로 사이트를 둘러볼 때나 글을 미리 볼 때도 A7s가 셉니다. Jetpack Stats와 WP Statistics는 기본적으로 이런 방문을 빼기 때문에, 이것이 두 도구의 숫자가 A7s보다 적게 나오는 가장 흔한 이유입니다([다른 도구와 숫자 비교](/ko/docs/comparing-numbers)).

아래 코드는 로그인하지 않은 방문자에게만 A7s 태그를 출력합니다. PHP 몇십 줄이며 별도의 플러그인이 필요 없습니다.

## 코드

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

**이 태그에 `integrity` 속성을 추가하지 마세요.** 브라우저가 파일을 고정된 해시 값과 비교하게 되어, 다음에 스크립트가 업데이트되면 로드를 거부하고 데이터가 더 이상 들어오지 않습니다.

1. A7s에서 사이트의 설치 페이지를 열고 태그를 복사합니다. 두 `A7S_TAG` 줄 사이의 예시 줄을 그것으로 바꿉니다. 첫 줄에 `<script>`가 있다면 그것까지 포함해, 복사한 그대로 전부 붙여 넣으세요. 손으로 다시 만들지 마세요. 나중에 추적 옵션을 바꾸면 새 태그를 복사해 다시 붙여 넣으면 됩니다.
2. `$a7s_skip_roles`를 비워 두면 로그인한 모든 사용자를 제외합니다(Jetpack Stats의 기본 동작과 같습니다). 일부 역할만 제외하려면 `array( 'administrator', 'editor' )`처럼 나열하세요. 그러면 고객이나 구독자처럼 다른 역할의 사용자는 집계됩니다.
3. 아래에 설명한 위치 중 한 곳에 코드를 넣습니다.
4. **예전에 추가한 태그를 삭제합니다.** 다음 절을 참고하세요.
5. 페이지 캐시를 쓴다면 캐시를 비웁니다.

제외 대상인 로그인 사용자, 글과 페이지의 미리보기(임시 글 포함), 사용자 정의하기(Customizer) 미리보기, 피드, 임베드에서는 이 코드가 아무것도 출력하지 않습니다. WordPress 관리자 화면과 로그인 페이지에서는 원래 출력되지 않습니다.

태그는 붙여 넣은 그대로 출력되며 이스케이프하지 않습니다. 이스케이프하면 스크립트가 일반 텍스트가 되고, WordPress의 HTML 필터는 스크립트를 지워 버리기 때문입니다. A7s 대시보드에서 받은 태그만 붙여 넣으세요.

## 예전 태그 삭제하기

**코드를 추가한 뒤에는 예전에 붙여 넣은 A7s 태그를 삭제하세요.** 헤더·푸터 코드 플러그인, 테마의 '사용자 정의 코드'나 '헤더 스크립트' 칸, 테마의 `header.php` 등 어디에 있든 마찬가지입니다.

A7s는 페이지마다 한 번만 실행되므로 태그가 두 개여도 방문 한 번이 두 번 집계되지는 않습니다. 하지만 예전 태그는 로그인한 사용자에게도 계속 실행되므로 그들은 전처럼 집계되고, 코드가 효과가 없는 것처럼 보입니다. 두 태그의 내용이 다르면 먼저 로드된 태그의 추적 옵션이 적용됩니다.

## 어디에 넣을까

### 필수 사용 플러그인으로(권장)

SFTP나 호스팅의 파일 관리자로 코드를 내용으로 하는 파일 `wp-content/mu-plugins/a7s-analytics.php`를 만듭니다. `mu-plugins` 폴더가 없으면 만드세요. WordPress는 이 폴더의 모든 파일을 모든 페이지에서 불러옵니다. 필수 사용 플러그인은 테마를 바꿔도 계속 동작하고, 플러그인 화면에서 실수로 비활성화될 일도 없습니다.

### 테마의 functions.php에

코드 첫 줄(`<?php`) 다음부터 전부를 테마 `functions.php`의 끝에 추가합니다. 자식 테마를 사용하세요. 테마를 업데이트하면 `functions.php`가 교체되고, 다른 테마로 바꾸면 코드는 그대로 남겨집니다. 파일이 `?>`로 끝난다면 그 줄 앞에 붙여 넣으세요.

### 코드 스니펫 플러그인으로

PHP 스니펫용 플러그인에서 PHP 스니펫을 만들고, 코드 첫 줄(`<?php`) 다음부터 전부를 붙여 넣은 뒤, 모든 곳에서 실행되도록 설정하고 활성화합니다. Code Snippets 4.2.0으로 검증했습니다. WPCode 같은 일반적인 유사 플러그인도 사용법은 비슷하지만 개별적으로 검증하지 않았으므로, 아래 **확인하기** 단계로 반드시 검증하세요.

## 사용자마다 정하기

로그인한 사용자마다 따로 정하려면 필터를 추가하세요. 필터는 기본 판정 결과(`$skip`, 초기값은 `$a7s_skip_roles`에서 계산됨)와 사용자를 받습니다. 아래 예시는 불리언 값을 명시적으로 반환하므로 위에서 `$a7s_skip_roles`에 일부 역할만 지정했더라도 관리자는 집계하고 나머지 모든 로그인 사용자는 제외합니다(`$skip`을 그대로 반환하면 해당 목록의 결과만 유지됩니다).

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

## 페이지 캐시

페이지 캐시는 페이지를 한 번 저장한 뒤 이후 방문자에게 그 사본을 보냅니다. 로그인한 사용자의 페이지를 로그인하지 않은 방문자에게 보내지 않고, 방문자용 사본을 로그인한 사용자에게 보내지 않는다면(보내면 그 사용자가 집계됩니다) 이 코드는 페이지 캐시와 함께 동작합니다.

WP Super Cache의 알려진 사용자 관련 설정 두 가지를 모두 검증했습니다.

- **로그인한 방문자는 캐시하지 않기**(플러그인 권장 설정): 로그인하지 않은 방문자는 태그가 있는 캐시 페이지를 받고, 로그인한 사용자는 태그가 없는 새 페이지를 받습니다.
- **모든 방문자에 대해 캐시 사용**: 플러그인이 로그인한 사용자마다 별도 사본을 보관합니다. 방문자는 여전히 태그가 있는 사본을, 로그인한 사용자는 자신의 태그 없는 사본을 받습니다.

두 경우 모두, 로그인한 사용자가 먼저 페이지를 열었다는 이유로 방문자가 태그 없는 페이지를 받은 일은 없었습니다.

코드를 추가하거나, 예전 태그를 삭제하거나, `$a7s_skip_roles`를 바꾼 뒤에는 **페이지 캐시를 비우세요**. 그 전까지는 캐시된 페이지가 이전 버전으로 남아, 방문자가 태그가 없거나 예전 태그가 있는 페이지를 받을 수 있습니다. '모든 방문자에 대해 캐시 사용' 설정에서는 로그인한 사용자도 자신의 예전 사본을 계속 받을 수 있습니다.

다른 캐시 플러그인(W3 Total Cache, LiteSpeed Cache, WP Rocket 등)과 호스팅·CDN의 캐시는 검증하지 않았습니다. 아래 단계로 확인하세요.

## 확인하기

1. 로그인하지 않은 **시크릿 창**에서 사이트를 엽니다. 페이지 소스를 보고 `data-site`를 검색하면 한 번 나옵니다. A7s에서 **실시간**을 고르면 이 방문이 보입니다.
2. 이 코드가 제외하는 계정으로 **로그인한** 창에서 사이트를 엽니다. 페이지 소스에 `data-site`가 없고, **실시간**에도 내 새 방문이 나타나지 않습니다.
3. 페이지 캐시를 쓴다면 2단계 뒤에 1단계를 한 번 더 합니다. 시크릿 창에는 여전히 태그가 있습니다.

## data-before-send 함수를 일부 방문자에게만 정의하지 마세요

기본 태그는 각 이벤트를 보내기 전에 `data-before-send`로 지정한 함수를 호출할 수 있습니다([개인정보 옵션](/ko/docs/privacy-options)). 이 함수를 로그인한 사용자에게만 정의해 `null`을 반환하게 하는 편이 간단해 보일 수 있습니다. **그렇게 하지 마세요. 로그인하지 않은 방문자에 대해 태그가 아무것도 보내지 않아 사이트 전체가 집계되지 않습니다.** WordPress에서 재현해 보니 모든 방문자에게 스크립트가 로드되었지만 누구에게서도 페이지뷰가 전송되지 않았습니다.

`data-before-send`를 쓴다면 모든 페이지에 함수를 정의해, 일반 방문자에게는 이벤트를 그대로 반환하고 로그인한 사용자에게는 `null`을 반환하게 하세요. WordPress에서는 위 코드가 더 간단합니다. 로그인한 사용자는 스크립트를 아예 불러오지 않습니다.

## 검증 환경

2026년 12월, WordPress 공식 Docker 이미지(Apache)에서 검증했습니다.

| WordPress | PHP | 페이지 캐시 | 위치 |
| --- | --- | --- | --- |
| 7.2 | 8.3.38 | WP Super Cache 3.1.7 | 필수 사용 플러그인, 테마 `functions.php`, Code Snippets 4.2.0 |
| 6.1.1 | 7.4.33 | WP Super Cache 1.9.4 | 필수 사용 플러그인 |

이 코드는 PHP 7.4.33과 8.4.29의 `php -l`, WordPress Coding Standards 3.4, PHP 7.4 이상용 호환성 검사를 통과했습니다. 다른 버전의 WordPress와 PHP, Nginx나 LiteSpeed 서버, 다른 캐시 플러그인, 멀티사이트 네트워크는 검증하지 않았습니다.
