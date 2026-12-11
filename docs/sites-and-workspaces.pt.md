---
title: Sites e espaços de trabalho
description: Como sites, domínios alias, espaços de trabalho, escopo de sites e receita por membro, links de compartilhamento e ferramentas do painel funcionam juntos.
---

## Espaços de trabalho

Um espaço de trabalho reúne sites e as pessoas que trabalham neles. Sua conta já vem com um espaço de trabalho gratuito (cada conta pode ser proprietária de um espaço de trabalho gratuito; fazer upgrade permite criar até dez espaços de trabalho próprios), e você pode ser membro de quantos outros quiser. O plano, seus limites, as integrações, as chaves de API e a cobrança pertencem ao espaço de trabalho, não a uma pessoa.

Convide pessoas por e-mail nas configurações de membros do espaço de trabalho. Um convite ocupa uma vaga até ser aceito ou retirado.

| Função | O que pode fazer |
| --- | --- |
| Proprietário | Tudo, incluindo gerenciar proprietários e excluir o espaço de trabalho |
| Administrador | Acesso total a todos os sites, receita, integrações, chaves de API, membros, convites e cobrança |
| Membro | Visualizar estatísticas e editar configurações do site, funis e links de compartilhamento nos **sites atribuídos**; não pode criar/excluir sites, convidar membros, gerenciar cobrança nem alterar integrações do espaço de trabalho |
| Visualizador | Acesso somente leitura às estatísticas nos **sites atribuídos**; não pode alterar configurações nem convidar membros |

Um convite pode conceder a função de Administrador, Membro ou Visualizador. A função de Proprietário é transferida, não concedida por convite.

### Escopo de sites e visibilidade de receita por membro

Ao convidar ou editar um **Membro** ou **Visualizador**, proprietários e administradores escolhem:

- **Escopo de sites:** **Todos os sites** (incluindo sites futuros) ou uma lista explícita de sites atribuídos.
- **Visibilidade de receita:** desativada por padrão para não administradores. Quando desativada, KPIs de receita, colunas de atribuição, painéis de pagamento, exportações, links de compartilhamento criados por esse membro e respostas MCP relacionadas à receita ocultam automaticamente os valores financeiros.

## Sites

Um site representa um domínio principal, com estas configurações:

- **Domínio**, por exemplo `example.com`. As visitas a subdomínios como `blog.example.com` contam para o mesmo site. Um `www.` inicial é removido, e cada domínio pode ser adicionado uma vez por espaço de trabalho.
- **Domínios alias.** Lista opcional, separada por vírgulas, de domínios extras (como `old.example.com` ou um domínio regional) cujo tráfego é consolidado neste mesmo site usando a mesma chave do site. O vínculo com Google Search Console, Cloudflare e GA4 também reconhece os domínios alias configurados.
- **Nome**, exibido no painel.
- **Fuso horário.** Os dias nos relatórios vão de meia-noite a meia-noite nesse fuso. Uma alteração passa a valer dali em diante; os dias já contados mantêm suas datas.
- **Sem cookies.** Veja [Opções de privacidade](/pt/docs/privacy-options).
- **Painel público.** Quando ativado, o painel do site pode ser lido sem fazer login (com controles independentes para os painéis de Receita, Search Console e Cloudflare).

**Links de compartilhamento** oferecem acesso somente leitura ao painel de um site para stakeholders sem precisar de conta — **3** no plano gratuito, **20** sem marca no Indie e **100** sem marca no Pro. Os links suportam proteção opcional por senha (fragmento de token `#auth=` para que segredos nunca apareçam nos logs do servidor), ocultação de receita e iframes limpos com `?embed=true`.

Cada site tem duas chaves:

- A **chave do site** (`s_…`) vai na tag de script. Ela é pública.
- A **chave secreta** (`a7s_sk_…`) serve para a [coleta no servidor](/pt/docs/server-side). Ela é exibida uma única vez. Você pode rotacioná-la nas configurações do site, e a antiga deixa de funcionar imediatamente.

Para testar o script no seu próprio computador, adicione um site com o domínio `localhost` e inclua `data-debug` na tag de script.

Excluir um site exclui todas as estatísticas, funis e links de compartilhamento dele. Isso não pode ser desfeito.

## Fluxo do painel e funis

O painel de cada site fica reunido em uma única página rápida e inclui:

- **Funis de conversão:** defina funis em várias etapas por visualização de página ou evento personalizado (**1** por site no plano gratuito, **ilimitados** no Indie e no Pro) com taxas de abandono entre etapas.
- **Gráficos interativos:** clique e arraste sobre o gráfico principal de série temporal para dar zoom direto em um intervalo personalizado, ou compare com o período anterior, **mesmo dia da semana** (`compare=dow`) ou ano contra ano.
- **Atualização automática ao vivo:** todos os painéis do dashboard se atualizam juntos em segundo plano: a cada 30 segundos em tempo real, a cada minuto para hoje e as últimas 24 horas, e a cada 5 minutos para intervalos mais longos que incluem hoje. Um intervalo que já terminou não muda mais, então não é atualizado. Você pode pausá-la a qualquer momento pela barra de ferramentas.
- **Atalhos:** pressione `⌘K` (ou `Ctrl+K`) para alternar entre sites, intervalos de datas e ações, ou pressione `?` para ver todos os atalhos de teclado.
- **Perguntar à IA (Ask AI):** clique em **Perguntar à IA** na barra de ferramentas do painel para exportar um pacote de diagnóstico ao vivo em Markdown com 19 seções (com chave de API somente leitura e guia `curl` opcionais), pronto para colar no ChatGPT, Claude ou Cursor. Veja [Servidor MCP](/pt/docs/mcp).

## Limites dos planos

O plano gratuito inclui **5 sites**, **100 mil visualizações de página humanas por mês** e **1 vaga**; o Indie oferece **15 sites** e **2 vagas**; o Pro começa com **50 sites** e **5 vagas** (escalando para sites e vagas ilimitados a partir de 10M+). Veja [Planos e limites](/pt/docs/plans-and-limits). Adicionar um site ou convidar alguém além do limite é recusado até o espaço de trabalho fazer upgrade.
