---
title: Instalar com um agente
description: Um prompt para o Claude Code, o Codex ou o Cursor que adiciona o A7s ao seu projeto.
---

Um agente de programação adiciona o A7s a um projeto mais rápido do que você levaria para achar o arquivo de layout certo. Cole o prompt abaixo no Claude Code, no Codex, no Cursor ou em qualquer agente que trabalhe no seu repositório. Antes, troque `SITE_KEY` na primeira linha pela chave do seu site; o A7s mostra essa chave quando você adiciona o site.

```text
A chave do meu site no A7s é SITE_KEY. Adicione a análise web do A7s a este projeto.

1. Encontre onde o <head> de cada página é renderizado (por exemplo, app/layout.tsx no Next.js, index.html em um app Vite, o template base de um site renderizado no servidor) e adicione estas duas linhas dentro do <head>, uma única vez, nesta ordem:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   O script conta as visualizações de página sozinho, inclusive as mudanças de rota em aplicações de página única. Não adicione nenhum outro código de visualização de página.
2. Se o projeto tem um checkout que termina em uma página própria de sucesso ou de agradecimento, informe ali cada pagamento uma única vez:
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   com o valor real em unidades da moeda (não em centavos), o código ISO da moeda e o ID do pedido.
3. Se os pagamentos são confirmados no servidor (um webhook de pagamento), obtenha o ID do visitante com window.a7s('visitor', (id) => ...) quando o checkout começar, passe esse ID para o checkout (por exemplo, nos metadados do pagamento) e faça o webhook informar cada pagamento, renovação e reembolso como descrito em https://a7s.ai/pt/docs/revenue, com o mesmo ID de pedido.
4. Se o site tem código próprio no servidor ou na borda (middleware ou proxy do Next.js, Express, Hono, um Cloudflare Worker), informe as requisições de clientes automatizados como descrito em https://a7s.ai/pt/docs/server-side.
5. Leia a chave secreta da variável de ambiente A7S_SECRET_KEY. Nunca a coloque no código do cliente nem no repositório; eu vou definir essa variável.
6. Não envie nomes, endereços de e-mail nem IDs de usuário ao A7s, e não remova outras ferramentas de análise.
7. Ao terminar, liste os arquivos que você alterou e me diga como verificar se está funcionando.
```

## Toda a configuração a partir de um endereço

O prompt acima termina na tag e na receita. Para todo o resto, entregue ao seu agente o manual, junto com a chave do seu site:

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

`https://a7s.ai/agent.md` foi escrito para agentes de programação. Ele os conduz pela tag, pelos crawlers de IA a partir do seu servidor, pelos eventos personalizados das ações que importam no seu produto (o agente propõe e aguarda a sua aprovação), pela receita, pelos funis (você recebe um link por funil e confirma no A7s com um clique), pela importação do histórico da ferramenta anterior e pelo servidor MCP. A página de instalação de cada site no A7s copia um prompt que já aponta para ele.

## Confira o resultado

- O stub e a tag estão no `<head>` de todas as páginas, uma única vez. Uma página que carrega a tag duas vezes conta cada visualização duas vezes.
- A chave na tag é a que o A7s mostra para este site.
- A chave secreta está só nas configurações de ambiente, nunca em um arquivo alterado pelo agente.
- Depois do deploy, abra o site em um navegador: a visita aparece no painel.

Se preferir fazer à mão, siga [Como começar](/pt/docs).
