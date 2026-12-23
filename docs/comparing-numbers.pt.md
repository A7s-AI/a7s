---
title: Comparar com outras ferramentas
description: Por que A7s, Plausible, Jetpack Stats, WP Statistics e Google Analytics mostram números diferentes para o mesmo site, e como verificar de onde vem uma diferença.
---

Duas ferramentas de analytics no mesmo site raramente concordam. Cada uma decide de um jeito o que conta como visita, quais visitas deixa de fora, o que é um visitante e a que dia pertence um evento. Esta página lista as diferenças que conhecemos entre a A7s e o Plausible, o Google Analytics e ferramentas muitas vezes instaladas ao lado dela em sites WordPress, e como verificar quais se aplicam a você.

## O que a A7s conta

- **Visitantes** e **Visualizações** contam só as visitas que a A7s classifica como pessoas. Bots e rastreadores de IA reconhecidos ficam de fora. O painel abre na visão **Pessoas**; a visão **Todos** acrescenta as visitas de IA.
- Uma contagem de **eventos** (por exemplo `metric=events` na [API](/pt/docs/api)) pode ser maior que a de visualizações: ela inclui também eventos personalizados e os sinais de engajamento que a tag envia quando `data-scroll-depth` está ativo.

Ao comparar, compare visualizações com visualizações e confira se está na visão Pessoas.

## Suas próprias visitas e as da sua equipe

É a causa de diferença mais comum em sites WordPress. **A A7s não sabe se alguém está conectado ao WordPress.** Quando você ou sua equipe navegam pelo site conectados, ou abrem a pré-visualização de um post, a A7s conta essas visualizações como qualquer outra.

A A7s também não tem uma configuração por site para excluir endereços IP ou usuários conectados: por projeto, ela não armazena os endereços IP dos visitantes nem tem como saber quem está conectado ao seu site.

Os plugins de estatísticas do WordPress costumam deixá-las de fora por padrão:

- O **Jetpack Stats** não conta usuários conectados, a menos que você escolha funções para contar, e não conta pré-visualizações de posts.
- O **WP Statistics** não conta administradores, a página de login nem os feeds.

Para deixar suas próprias visitas fora da A7s, use uma destas opções:

- **Ignorar um navegador.** Abra seu site, depois o console do navegador, e execute `localStorage.setItem('a7s_ignore', 'true')`. A partir daí esse navegador não envia nada para o site. Repita em cada navegador e dispositivo que você usa. Veja [Suas próprias visitas](/pt/docs/script).
- **No WordPress, use o trecho testado.** O [guia de WordPress](/pt/docs/wordpress) traz um trecho para copiar que imprime a tag da A7s só para visitantes não conectados e deixa de fora pré-visualizações e feeds. Ele explica onde colocá-lo, por que remover a tag que você adicionou antes e como ele funciona com cache de páginas.
- **Cancelar eventos no navegador.** A tag padrão (`a7s-privacy.js`) pode chamar uma função sua antes de enviar cada evento, definida com `data-before-send` ([Opções de privacidade](/pt/docs/privacy-options)). Se ela devolver `null`, o evento é cancelado. A função precisa existir para todos os visitantes: se faltar, a tag não envia nada. Defina-a em todas as páginas de modo que devolva o evento para visitantes e `null` para quem estiver conectado.

A A7s também ignora páginas em `localhost` e `127.0.0.1` e arquivos abertos do disco, e descarta eventos de nomes de host que não são nem o domínio do site, nem um dos seus subdomínios, nem um dos seus aliases. O `a7s_ignore` vale para um único endereço: configure-o separadamente no `www`, num subdomínio de testes e em cada endereço que você visita.

## O que a outra ferramenta pode perder

Algumas visitas chegam à A7s, mas nunca à outra ferramenta:

- **Bloqueadores de conteúdo.** A lista de filtros EasyPrivacy, usada por muitos bloqueadores de conteúdo, bloqueia as requisições do Jetpack Stats (`stats.wp.com`, `pixel.wp.com`) e os caminhos de envio do WP Statistics. No momento em que este texto foi escrito, ela não bloqueia a A7s. Visitantes com um bloqueador assim são contados só pela A7s.
- **Abas em segundo plano.** O script do Jetpack Stats espera a aba ficar visível para informar uma visualização. A A7s informa uma visualização quando a página carrega, inclusive numa aba aberta em segundo plano. Ela só espera enquanto uma página está sendo pré-renderizada e ainda não foi exibida.
- **Aplicações de página única.** A A7s conta uma visualização sempre que o caminho muda pelo histórico do navegador (`pushState`, `replaceState`, voltar e avançar). Uma ferramenta que conta só carregamentos completos de página conta menos.
- **Consentimento.** Algumas ferramentas esperam o consentimento de um banner de cookies ou da WP Consent API antes de contar. A A7s não tem uma etapa de consentimento própria. Se o seu site pede consentimento, decida se a A7s carrega antes ou depois.

## Um visitante significa algo diferente em cada ferramenta

- A **A7s** reconhece um visitante que volta por um ID aleatório guardado no armazenamento local do navegador. Ele dura até o visitante apagá-lo. No [modo sem cookies](/pt/docs/privacy-options) o ID muda todos os dias.
- O **WP Statistics** identifica por padrão um visitante por um hash da data local do site, do endereço IP (encurtado para anonimização) e do user agent. A mesma pessoa em outro dia é outro visitante, e pessoas que compartilham o endereço encurtado e o mesmo navegador podem contar como uma só.
- O **Jetpack Stats** não publica como identifica visitantes.

Num intervalo de vários dias, a A7s conta cada visitante uma vez no intervalo todo, desde que o navegador mantenha o ID. No modo sem cookies o ID muda todos os dias, e os totais diários importados contam visitantes por dia. Uma ferramenta que identifica visitantes por dia pode contar três vezes alguém que veio em três dias.

Por isso **as contagens de visitantes não podem ser comparadas diretamente entre essas ferramentas. As visualizações podem.**

## Datas, fusos horários e sites novos

- A A7s atribui cada evento a um dia no **fuso horário do site** (configurações do site). Os plugins do WordPress usam o fuso horário definido no WordPress. Se forem diferentes, ou se os intervalos de datas forem diferentes, os números diários se deslocam de um dia para outro.
- Num site com um ou dois dias de vida, **Últimos 7 dias** e **Últimos 30 dias** contêm os mesmos dados, e poucas visitas mudam qualquer porcentagem. Espere de três a sete dias completos no fuso do site antes de comparar.
- Algumas ferramentas mostram dados novos com atraso. O Jetpack informa na documentação que suas estatísticas não são atualizadas instantaneamente, então os números do dia podem ficar mais baixos ali por um tempo.

## Plausible

O Plausible e a A7s reconhecem visitantes de formas diferentes, por isso suas contagens de visitantes respondem a perguntas diferentes. Em um único dia a diferença pode facilmente passar de 10%, e ela costuma crescer com o número de dias analisados.

- **Como um visitante é reconhecido.** O Plausible usa [um hash de um salt diário, do domínio do site, do endereço IP e do user agent](https://plausible.io/data-policy). O salt é substituído e apagado a cada 24 horas. A A7s usa o ID aleatório descrito acima e conta cada navegador uma vez no intervalo todo.
- **Por que o Plausible pode mostrar mais visitantes.** Quem troca de rede durante o dia, por exemplo do Wi-Fi para os dados móveis, é contado de novo. O mesmo vale para quem [volta em outro dia](https://plausible.io/docs/metrics-definitions): em 7 ou 30 dias, alguém que entra todos os dias conta uma vez por dia.
- **Por que o Plausible pode mostrar menos.** Várias pessoas que compartilham um endereço IP e usam a mesma versão do navegador contam como uma só.
- **Bloqueadores de conteúdo.** A EasyPrivacy e a lista de proteção contra rastreamento do AdGuard bloqueiam requisições de terceiros para `plausible.io`. Visitantes com um bloqueador assim podem ser contados só pela A7s. Essa regra não se aplica a um Plausible auto-hospedado no seu próprio domínio, mas as duas listas também têm regras para outros endereços, incluindo muitos que começam com `plausible.`.
- **Bots.** Cada ferramenta reconhece bots à sua maneira. Um Plausible auto-hospedado só conhece os rastreadores listados na versão instalada, então uma versão antiga pode contar rastreadores mais novos como visitantes.

Compare **visualizações com visualizações**, e os eventos personalizados pelo número de vezes que cada nome foi registrado. Visitas, taxa de rejeição e duração da visita também dependem de como um visitante é reconhecido, por isso não precisam coincidir. No [modo sem cookies](/pt/docs/privacy-options) o ID da A7s muda todos os dias, o que se aproxima da forma de contar do Plausible.

## Google Analytics

As mesmas perguntas valem para o Google Analytics: se ele espera o consentimento, se bloqueadores de conteúdo o impedem no seu público, qual fuso horário a propriedade usa e se você compara as visualizações dele com as visualizações da A7s. O GA4 também tem sua própria definição de usuários e sessões.

## Verifique você mesmo

1. Escolha **um dia completo** já encerrado e coloque a A7s e a outra ferramenta no **mesmo fuso horário e nas mesmas datas**.
2. Compare **visualizações com visualizações**, na visão **Pessoas** da A7s. Deixe de lado as contagens de visitantes.
3. Anote quais navegadores seus estão conectados ao WordPress e se a outra ferramenta exclui usuários conectados ou administradores.
4. Abra uma **janela anônima** sem bloqueador de conteúdo e sem login. Visite três páginas. Veja quantas visualizações cada ferramenta registra; na A7s, em **Tempo real** — clique na visita no fluxo ao vivo para abrir a [Jornada do visitante](/pt/docs/visitor-journey) e conferir a página de entrada, a de saída e a duração.
5. Repita com um bloqueador de conteúdo ativo e com uma aba aberta em segundo plano.
6. Se a diferença parecer um pico de visitas diretas de página única ou possível automação, confira [Qualidade do tráfego](/pt/docs/traffic-quality) para separar visitas com interação confiável de tráfego direto suspeito de automação.
7. Se nos perguntar sobre uma diferença, diga qual ferramenta, qual métrica, quais datas e fuso horário e quais exclusões a outra ferramenta tem configuradas. Escreva para [support@a7s.ai](mailto:support@a7s.ai).
