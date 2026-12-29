---
title: Como começar
description: Adicione o A7s a um site em poucos minutos e veja pessoas e IA contadas separadamente.
---

O A7s conta os visitantes do seu site em dois grupos: pessoas em um navegador e sistemas de IA que leem suas páginas. Ele mostra quais assistentes de IA enviam pessoas até você e, se você informar os pagamentos, quanto cada origem rende.

[Ver visitas com interação confiável →](/pt/docs/traffic-quality)

## 1. Crie uma conta

[Cadastre-se](/pt/auth/register) com o Google ou com um código enviado ao seu e-mail. O plano gratuito não pede cartão. Sua conta já vem com um espaço de trabalho, onde ficam os seus sites.

## 2. Adicione seu site

No painel, adicione um site com o domínio dele, por exemplo `example.com`. As visitas aos subdomínios contam para o mesmo site. Escolha o fuso horário dos relatórios: os dias começam à meia-noite nesse fuso.

Em seguida, o A7s mostra a tag de script do site. O valor de `data-site` é a chave do site. A chave é pública: ela fica nas suas páginas e só informa ao A7s a qual site cada evento pertence.

## 3. Adicione a tag de script

Coloque a tag dentro do `<head>` em todas as páginas do site:

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**Não adicione o atributo `integrity` a esta tag.** Ele faz o navegador comparar o arquivo com um hash fixo, então, depois da nossa próxima atualização, o navegador recusaria o script e os dados parariam de chegar.

[Privacidade de URLs](/pt/docs/privacy-options) · Escolha o script de privacidade para filtrar URLs no navegador antes do envio. Substitua a tag existente e preserve os controles de consentimento e a configuração do proxy.

Troque `SITE_KEY` pela sua chave. Se o seu código chama `a7s()` enquanto as páginas ainda estão carregando, coloque antes da tag o stub de uma linha descrito em [A tag de script](/pt/docs/script). Um layout ou template compartilhado costuma renderizar um único `<head>` para todas as páginas, então a tag vai ali, uma vez só. [A tag de script](/pt/docs/script) explica o que ela faz, e [Aplicações de página única](/pt/docs/single-page-apps) mostra onde colocá-la nos frameworks mais comuns.

Você também pode passar esta etapa para um agente de programação: [Instalar com um agente](/pt/docs/install-with-an-agent) traz um prompt para o Claude Code, o Codex ou o Antigravity.

## 4. Confira se funciona

Faça o deploy, abra seu site em um navegador e depois abra o painel do site no A7s. Sua visita estará lá.

![Painel ao vivo do A7s com visitantes humanos, rastreadores de IA, fontes e receita na mesma tela](./media/dashboard-overview-en.png)

Se os dados chegavam e pararam, veja [Por que meus dados pararam de repente?](/pt/docs/script#por-que-meus-dados-pararam-de-repente).

O script não envia nada a partir de `localhost` e de outros endereços locais, então as páginas servidas por um servidor de desenvolvimento não são contadas. Para testar localmente, adicione um segundo site com o domínio `localhost` e coloque `data-debug` na tag enquanto desenvolve. Assim, o script passa a enviar a partir de `localhost` e registra cada evento no console do navegador:

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. Veja a IA que nunca executa JavaScript

O script conta pessoas e agentes de IA que operam um navegador. Rastreadores de IA e assistentes que carregam uma página para responder à pergunta de alguém costumam baixar o HTML sem nunca executar os scripts dele, então nenhum script consegue vê-los. Já o seu servidor vê todas as requisições. [Coleta no servidor](/pt/docs/server-side) mostra como informar essas requisições com algumas linhas de código.

## Próximos passos

- [WordPress](/pt/docs/wordpress): copie o trecho PHP testado para excluir usuários conectados, pré-visualizações e feeds junto com o cache de páginas.
- [Jornada do visitante](/pt/docs/visitor-journey) e [Comparar com outras ferramentas](/pt/docs/comparing-numbers): veja páginas de entrada e saída de cada sessão e entenda diferenças entre ferramentas.
- [SEO e Inteligência de Crescimento IA](/pt/docs/seo-and-ai): execute auditorias Live Lighthouse assíncronas com Core Web Vitals e Copy Fix Prompt, ou abra a [demo de SEO & AI](/pt/share/demo/seo-ai).
- [Eventos personalizados](/pt/docs/custom-events): cadastros, downloads e qualquer outra coisa que você queira contar.
- [Receita](/pt/docs/revenue): pagamentos ao lado da origem que trouxe cada comprador.
- [Integrações](/pt/docs/integrations): conecte Google Search Console, Cloudflare, GA4 e Stripe/Creem/Waffo/Dodo Payments, manualmente ou com um agente de IA.
- [Planos e limites](/pt/docs/plans-and-limits): o que conta para o seu plano.
- [Feedback e suporte](/pt/docs/feedback-and-support): relate bugs, sugira recursos ou melhore esta documentação no GitHub.
