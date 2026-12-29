---
title: Instalar com um agente
description: Um prompt para o Claude Code, o Codex ou o Antigravity que adiciona o A7s ao seu projeto.
---

Cole este prompt no Claude Code, Codex ou Antigravity. Substitua as duas ocorrências de `SITE_KEY` pela chave pública (`s_…`) da página de instalação do site. Se usar o modo sem cookies ou um proxy, copie a tag configurada nessa página. O agente consegue fazer a instalação básica sem acesso à internet.

```text
A chave do meu site no A7s é SITE_KEY. Adicione a análise web do A7s a este projeto.

1. Encontre onde o <head> de cada página é renderizado (por exemplo, app/layout.tsx no Next.js, index.html em um app Vite, o template base de um site renderizado no servidor) e adicione estas duas linhas dentro do <head>, uma única vez, nesta ordem:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   Não adicione o atributo integrity a esta tag. O script é atualizado, e os navegadores passariam a se recusar a carregá-lo.
   Use o script configurado. Preserve a privacidade das URLs, as máscaras, a função de filtragem e a política de referência. Para a versão de privacidade, altere a URL e os atributos.
   O script conta as visualizações de página sozinho, inclusive as mudanças de rota em aplicações de página única. Não adicione nenhum outro código de visualização de página.
   Mantenha a CSP, as verificações de consentimento e os atributos personalizados. Se não puder acessar a documentação, instale e confira apenas a tag e liste as etapas ignoradas.
2. Para pagamentos, leia primeiro https://a7s.ai/pt/docs/revenue.md. Use uma única via por pedido. Prefira o conector nativo ou, na falta dele, um webhook próprio. Só na ausência dos dois informe o pagamento confirmado uma vez com o valor, a moeda e o ID reais do pedido.
3. Nunca atrase o checkout. Leia window.a7s?.('visitor') de forma síncrona no navegador com try/catch. Adicione a7s_visitor_id aos metadados apenas com um ID válido de 32 caracteres hexadecimais em minúsculas. Caso contrário, omita o campo e prossiga imediatamente. Nunca espere pelo callback.
4. Pule esta etapa em sites estáticos. Antes de registrar rastreadores, leia https://a7s.ai/pt/docs/server-side.md e integre o exemplo do ambiente ao middleware existente. Se o modelo não estiver disponível, não altere o servidor e explique o motivo.
5. Leia a chave secreta da variável de ambiente A7S_SECRET_KEY. Nunca a coloque no código do cliente nem no repositório; eu vou definir essa variável.
6. Não envie nomes, endereços de e-mail nem IDs de usuário ao A7s, e não remova outras ferramentas de análise.
7. Ao terminar, liste os arquivos que você alterou e me diga como verificar se está funcionando.
```

## Toda a configuração a partir de um endereço

Para a configuração completa, use o guia online. Substitua `SITE_KEY` pela chave pública ou remova `?site=SITE_KEY` para o agente ajudar a encontrar ou adicionar o site. Para sites sem cookies, adicione `&cookieless=1` ao final do URL que contém a chave.

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

O guia em inglês orienta o agente a responder no seu idioma e pedir sua aprovação antes de adicionar eventos personalizados. O MCP é opcional. Com as ferramentas necessárias, o agente pode adicionar sites e criar os funis aprovados. Caso contrário, fornece links para você confirmar no A7s. Sua ferramenta de análise atual continua ativa.

## Confira o resultado

- O stub e a tag estão no `<head>` de todas as páginas, uma única vez. Uma página que carrega a tag duas vezes conta cada visualização duas vezes.
- A chave na tag é a que o A7s mostra para este site.
- A chave secreta está só nas configurações de ambiente, nunca em um arquivo alterado pelo agente.
- Depois do deploy, abra o site em um navegador: a visita aparece no painel.

Se preferir fazer à mão, siga [Como começar](/pt/docs).

## Começando um novo projeto do zero?

Se você ainda não tem um site e quer que o seu agente de código crie um novo produto do zero, use o [A7s Builder](https://builder.a7s.ai/pt/?utm_source=a7s_docs&utm_medium=docs&utm_campaign=docs_install_with_agent&utm_content=pt) (código aberto MIT · [GitHub](https://github.com/A7s-AI/a7s-builder) · Guia para agentes: `https://builder.a7s.ai/start.md`). Ele já vem pronto com Cloudflare Workers, D1, R2, integrações de pagamento e a análise do A7s configurados.
