---
title: Jornada do visitante
description: Abra as sessões de um visitante anônimo para ver quando ele chegou, de onde, quais páginas leu, por onde entrou e saiu e quanto tempo durou a visita.
---

A **jornada do visitante** mostra um visitante anônimo por vez: cada uma das sessões dele, as páginas e eventos em ordem e os pagamentos atribuídos a ele. Use-a para conferir uma visita específica por trás de um número, como uma venda, um abandono num funil ou alguém que está no site agora.

## Como abrir

A jornada se abre a partir de uma pessoa, não de uma lista. Você precisa estar conectado como membro do espaço de trabalho.

- **Tempo real**: escolha **Tempo real** no seletor de datas. No fluxo ao vivo, no pé do cartão, clique numa linha de uma pessoa. Linhas de rastreadores e agentes de IA não abrem uma jornada.
- **Receita**: no painel de receita, clique no ícone de pessoa no fim de um pedido atribuído a um visitante.
- **Funis**: no diagnóstico de um funil, clique num dos visitantes de exemplo que abandonaram.

Não há uma lista de todos os visitantes ou sessões.

## O que mostra

No topo:

- país e cidade, navegador, sistema operacional e tipo de dispositivo;
- a fonte da primeira e da última visita;
- o número de sessões, visualizações e eventos personalizados e, se você pode ver receita, a receita atribuída ao visitante.

Para cada sessão, a mais recente primeiro:

- **Início**: a data e a hora em que a sessão começou.
- **Duração**: o tempo da primeira à última página ou evento da sessão. Quando não há nada a medir na sessão, como uma única página sem outro evento, ela mostra **—**: o tempo passado na última página de uma visita não é medido. Se a tag tiver `data-scroll-depth`, a sessão mostra também o tempo ativo informado por essas páginas.
- **Entrada → saída**: o caminho da primeira e da última página vista na sessão.
- **Referenciador**: o site de onde o visitante veio, como foi recebido. A tag padrão (`a7s-privacy.js`) envia só a origem do site de referência, como `www.google.com`, nunca a página. Uma sessão sem referenciador mostra **—**.
- As páginas, eventos personalizados e pagamentos da sessão em ordem, cada um com seu horário.

Todos os horários aparecem no fuso horário do site, que a jornada informa no topo. Altere-o nas configurações do site.

A jornada olha 30 dias para trás no plano Free, 365 dias no Indie e 90 dias no Pro, e lista os últimos 250 eventos do visitante nesse período. Quando há mais, a jornada avisa. Os eventos mais antigos ficam de fora, mas as páginas de entrada e saída, as durações e os totais continuam cobrindo cada sessão inteira. Quando há truncamento, a fonte da primeira visita exibida no topo baseia-se no evento (ou pedido) mais antigo listado.

## O que não mostra

- **Nenhum endereço IP.** A A7s não armazena os endereços IP dos visitantes.
- **Nenhum user agent completo.** Só o navegador, o sistema operacional e o tipo de dispositivo lidos a partir dele.
- **Nenhum nome, e-mail ou ID de conta próprio.** Um visitante é um ID aleatório guardado no navegador dele, exibido como um código curto como `#3F2A1`. O mesmo navegador tem IDs sem relação em dois sites diferentes. Caminhos e propriedades de eventos personalizados aparecem como o seu site os envia, então não coloque dados pessoais neles; [Opções de privacidade](/pt/docs/privacy-options) explica como mascarar caminhos.
- **Nenhum parâmetro de consulta.** As páginas são armazenadas como caminhos.
- **Não para convidados.** Painéis públicos e links compartilhados não mostram dados de visitantes individuais, e o fluxo ao vivo ali não abre jornadas.

Em sites no [modo sem cookies](/pt/docs/privacy-options), o ID do visitante muda todos os dias, então uma jornada cobre no máximo um dia.

## Bots e IA

A jornada inclui só visitas contadas como pessoas. Bots e rastreadores de IA reconhecidos não fazem parte dela, assim como não fazem parte de **Visitantes** e **Visualizações**.
