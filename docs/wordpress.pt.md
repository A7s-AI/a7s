---
title: WordPress
description: Adicione a A7s a um site WordPress com um trecho testado que deixa de fora usuários conectados, pré-visualizações e feeds, e funciona com cache de páginas.
---

O jeito mais rápido de adicionar a A7s ao WordPress é colar a tag num plugin de código de cabeçalho. Só que aí a A7s também conta você e sua equipe sempre que navegam pelo site conectados, e cada pré-visualização de um post. O Jetpack Stats e o WP Statistics deixam essas visitas de fora por padrão, e esse é o motivo mais comum de os números deles serem menores que os da A7s ([Comparar com outras ferramentas](/pt/docs/comparing-numbers)).

O trecho abaixo imprime a tag da A7s só para visitantes que não estão conectados. São poucas linhas de PHP e não precisa de um plugin próprio.

## O trecho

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

**Não adicione o atributo `integrity` a esta tag.** Ele faz o navegador comparar o arquivo com um hash fixo, então, depois da nossa próxima atualização, o navegador recusaria o script e os dados parariam de chegar.

1. Na A7s, abra a página de instalação do site e copie a tag. Substitua com ela a linha de exemplo entre as duas linhas `A7S_TAG`. Cole tudo, exatamente como copiou, incluindo uma primeira linha `<script>`, se houver. Não a reconstrua à mão: se mudar as opções de rastreamento depois, copie a tag nova e cole de novo.
2. Deixe `$a7s_skip_roles` vazio para deixar de fora todos os usuários conectados, como o Jetpack Stats faz por padrão. Para deixar de fora só algumas funções, liste-as, por exemplo `array( 'administrator', 'editor' )`; pessoas com outras funções, como clientes ou assinantes, passam a ser contadas.
3. Coloque o trecho num dos lugares descritos abaixo.
4. **Remova a tag que você adicionou antes.** Veja a próxima seção.
5. Limpe o cache de páginas, se usar um.

O trecho não imprime nada para usuários conectados deixados de fora, para pré-visualizações de posts e páginas (rascunhos incluídos), para a pré-visualização do Personalizador, para feeds nem para incorporações. O WordPress nunca o imprime nas telas de administração nem na página de login.

A tag é impressa exatamente como você a colou. Ela não é escapada, porque escapá-la transformaria o script em texto e o filtro HTML do WordPress remove scripts. Cole só a tag do seu painel da A7s.

## Remova a tag antiga

**Depois de adicionar o trecho, remova a tag da A7s que você colou antes**, onde quer que esteja: num plugin de código de cabeçalho e rodapé, num campo de "código personalizado" ou "scripts de cabeçalho" do tema, ou no `header.php` do tema.

A A7s roda uma vez por página, então duas tags não contam uma visita duas vezes. Mas a tag antiga continua rodando para usuários conectados, então eles são contados como antes e parece que o trecho não faz nada. Se as duas tags forem diferentes, a que carregar primeiro decide quais opções de rastreamento valem.

## Onde colocar

### Como plugin obrigatório (recomendado)

Crie o arquivo `wp-content/mu-plugins/a7s-analytics.php` com o trecho, por SFTP ou pelo gerenciador de arquivos da hospedagem. Crie a pasta `mu-plugins` se ela não existir. O WordPress carrega todos os arquivos dessa pasta em todas as páginas. Um plugin obrigatório continua funcionando quando você troca de tema e não pode ser desativado por engano na tela de plugins.

### No functions.php do tema

Adicione tudo o que vem depois da primeira linha (`<?php`) ao fim do `functions.php` do seu tema. Use um tema filho: uma atualização do tema substitui o `functions.php`, e ao trocar de tema o trecho fica para trás. Se o arquivo terminar com `?>`, cole o trecho antes dessa linha.

### Com um plugin de trechos de código

Num plugin de trechos PHP, crie um trecho PHP, cole tudo o que vem depois da primeira linha (`<?php`), deixe-o rodar em todo lugar e ative-o. Testamos com o Code Snippets 4.2.0; plugins semelhantes como o WPCode funcionam de forma parecida, mas não foram verificados um a um — confirme sempre seguindo os passos em **Confira** abaixo.

## Decidir por usuário

Para decidir para cada usuário conectado, adicione um filtro. Ele recebe a decisão inicial (`$skip`, calculada a partir de `$a7s_skip_roles`) e o próprio usuário. Este exemplo devolve um booleano explícito para contar administradores e deixar de fora todos os outros usuários conectados, mesmo que `$a7s_skip_roles` liste apenas algumas funções (devolver `$skip` manteria somente o resultado dessa lista):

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

## Cache de páginas

Um cache de páginas guarda uma página uma vez e entrega a cópia aos visitantes seguintes. O trecho funciona com ele desde que o cache nunca entregue a página de um usuário conectado a visitantes não conectados, nem a cópia dos visitantes a usuários conectados, que então seriam contados.

Testamos o WP Super Cache com as duas configurações para usuários conhecidos:

- **Desativar o cache para visitantes conectados** (a recomendação do plugin): visitantes não conectados recebem a página em cache com a tag; usuários conectados recebem uma página nova sem ela.
- **Ativar o cache para todos os visitantes**: o plugin guarda uma cópia separada para cada usuário conectado. Os visitantes continuam recebendo a cópia com a tag, e os usuários conectados a cópia deles, sem ela.

Em nenhum dos casos um visitante recebeu uma página sem a tag porque um usuário conectado a abriu antes.

**Limpe o cache de páginas** depois de adicionar o trecho, remover a tag antiga ou mudar `$a7s_skip_roles`. Até lá, as páginas em cache mantêm a versão anterior: visitantes podem receber uma página sem a tag ou com a antiga, e com o cache para todos os visitantes um usuário conectado pode continuar recebendo a cópia antiga.

Outros plugins de cache (W3 Total Cache, LiteSpeed Cache, WP Rocket e outros) e caches da hospedagem ou da CDN não foram verificados. Confira-os com os passos abaixo.

## Confira

1. Abra o site numa **janela anônima**, sem fazer login. Veja o código-fonte da página e procure `data-site`: aparece uma vez. Na A7s, escolha **Tempo real**: sua visita aparece.
2. Abra o site numa janela em que você está **conectado** com uma conta que o trecho deixa de fora. No código-fonte, `data-site` não aparece, e **Tempo real** não mostra nada novo seu.
3. Se usa cache de páginas, repita o passo 1 depois do passo 2: a janela anônima continua recebendo a tag.

## Não esconda a função do data-before-send de parte dos visitantes

A tag padrão pode chamar uma função sua antes de enviar cada evento, definida com `data-before-send` ([Opções de privacidade](/pt/docs/privacy-options)). Pode parecer mais simples definir essa função só para usuários conectados, devolvendo `null`. **Não faça isso: a tag deixa de enviar qualquer coisa para visitantes não conectados, e o site inteiro deixa de ser contado.** Reproduzimos isso no WordPress: o script carregou para todos os visitantes e nenhuma visualização foi enviada para ninguém.

Se usar `data-before-send`, defina a função em todas as páginas, de modo que devolva o evento para visitantes e `null` para usuários conectados. No WordPress, o trecho acima é mais simples: usuários conectados nem carregam o script.

## Testado com

Testado em dezembro de 2026 com as imagens Docker oficiais do WordPress (Apache):

| WordPress | PHP | Cache de páginas | Onde |
| --- | --- | --- | --- |
| 7.2 | 8.3.38 | WP Super Cache 3.1.7 | plugin obrigatório, `functions.php` do tema, Code Snippets 4.2.0 |
| 6.1.1 | 7.4.33 | WP Super Cache 1.9.4 | plugin obrigatório |

O trecho passa no `php -l` com PHP 7.4.33 e 8.4.29, nos WordPress Coding Standards 3.4 e nas verificações de compatibilidade para PHP 7.4 e posteriores. Outras versões de WordPress e PHP, servidores Nginx ou LiteSpeed, outros plugins de cache e redes multisite não foram verificados.
