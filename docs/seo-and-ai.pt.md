---
title: SEO e Inteligência de Crescimento IA
description: Audite o acesso de rastreadores de IA, execute auditorias Live Lighthouse assíncronas com Core Web Vitals e Copy Fix Prompt, e explore a demo somente leitura.
---

Cada site no **A7s Analytics** oferece dois modos na barra superior: **Analytics** para tráfego ao vivo, jornadas de visitantes, funis e receita, e **SEO & AI** para rastreabilidade técnica, posições de busca, visibilidade em IA e velocidade das páginas.

Quer explorar o fluxo completo antes de entrar? Abra a [demo somente leitura de SEO & AI](/pt/share/demo/seo-ai) para `demo.a7s.ai`.

## Seis módulos em SEO & AI

Mude para **SEO & AI** na barra superior de qualquer site ou abra o menu suspenso ao lado para ir direto a um módulo. A A7s lembra a última subpágina de SEO & AI aberta em cada site.

| Módulo | Caminho | O que inclui |
| --- | --- | --- |
| **AI Visibility** | `.../ai-visibility` | Menções da marca, participação de citações e rastreamento em mecanismos de IA. |
| **Keywords & SEO** | `.../seo` | Pesquisa de palavras-chave, SERP ao vivo, concorrentes e perfil de backlinks. |
| **Rank Tracking** | `.../rank-tracking` | Posições diárias e sob demanda no Google com monitoramento de AI Overviews. |
| **AEO & Speed** | `.../audit` | Permissões de rastreadores de IA (`robots.txt`), `/llms.txt`, JSON-LD, **Live Lighthouse** e Core Web Vitals, e IndexNow. |
| **Reports & Memory** | `.../reports` | Memória persistente do site e relatórios HTML compartilháveis. |
| **Copilot** | `.../chat` | Assistente de crescimento IA em tela cheia integrado à analítica, Search Console, Cloudflare e ferramentas de SEO. |

## Navegação rápida e atalhos

Você chega a **AEO & Speed** e **Live Lighthouse** a partir de vários pontos do painel:

- **Seletor superior e menu**: Clique em **SEO & AI** para reabrir sua última subpágina ou abra o menu para escolher um dos seis módulos ou o atalho fixado **Live Lighthouse Audit** (`.../audit#lighthouse`).
- **Paleta de comandos (`⌘K`)**: Pesquise `lighthouse`, `speed`, `aeo`, `cwv` ou `rank tracking` para ir direto à seção certa.
- **Âncoras de seção em AEO & Speed**: Acesse diretamente `#ai-bots` (**AI Crawlers**), `#lighthouse` (**Live Lighthouse**), `#findings` (**Findings**) ou `#indexnow` (**IndexNow & GSC**).
- **Links contextuais**: Presentes na lista **Sites**, na tela de espera pelo primeiro evento, nos painéis **AI Traffic** e **Cloudflare**, e nos cartões de Lighthouse no **Copilot**.

## Auditorias Live Lighthouse assíncronas

Em **AEO & Speed → Live Lighthouse** (`#lighthouse`), audite qualquer página pública do seu site no modo **Mobile** ou **Desktop**.

### Execução assíncrona e persistência

- **Consulta em segundo plano**: Ao iniciar uma auditoria, a tarefa roda de forma assíncrona e consulta o status a cada 2,5 segundos (até ~2,5 minutos no navegador, com margem de 130 segundos para páginas mais pesadas). Trocar de aba não cancela a auditoria em andamento.
- **Salvo por site**: Os resultados concluídos ficam salvos no site; ao recarregar ou voltar mais tarde, você vê as últimas notas Mobile e Desktop, Core Web Vitals, problemas e horário da verificação.

### Créditos, cache de 24 horas e permissões

- **Verificações AEO gratuitas**: Rastreamentos AEO padrão (`robots.txt`, `/llms.txt`, dados estruturados e higiene técnica) e envios IndexNow custam **0 créditos**.
- **Custo do Live Lighthouse**: Uma nova auditoria Live Lighthouse consome **4 créditos**.
- **Cache de 24 horas**: Reexecutar a mesma URL e estratégia em até **24 horas** no mesmo espaço de trabalho reutiliza o cache por **0 créditos**.
- **Sem cobrança em falhas**: Se a página exceder o tempo limite, bloquear testes automatizados ou o serviço de auditoria estiver temporariamente ocupado ou indisponível, **nenhum crédito é descontado**.
- **Membros somente leitura**: Visualizadores podem consultar resultados salvos e copiar prompts de correção, mas não podem iniciar verificações com consumo de créditos nem alterar configurações. Veja [Planos e limites](/pt/docs/plans-and-limits) para as franquias mensais de créditos.

## Core Web Vitals e problemas acionáveis

Cada resultado detalhado do Live Lighthouse exibe:

- **Pontuações por categoria**: Performance, Accessibility, Best Practices e SEO (0–100).
- **Faixa de Core Web Vitals** com classificação (**Good**, **Needs improvement**, **Poor**):
  - **LCP**: Good `<= 2.5s`, Needs improvement `<= 4.0s`
  - **FCP**: Good `<= 1.8s`, Needs improvement `<= 3.0s`
  - **CLS**: Good `<= 0.10`, Needs improvement `<= 0.25`
  - **TBT**: Good `<= 200 ms`, Needs improvement `<= 600 ms`
  - **Speed Index**: Good `<= 3.4s`, Needs improvement `<= 5.8s`
- **Lista priorizada de problemas**: Auditorias com falha agrupadas por severidade (**Critical** e **Warning**), com economia estimada em tempo e bytes e evidências dos recursos afetados.

## Fluxo Copy Fix Prompt

Transforme os apontamentos do Lighthouse em correções de código com seu agente:

1. Execute ou abra uma auditoria **Live Lighthouse** salva em **AEO & Speed**.
2. Clique em **Copy Fix Prompt** para copiar um prompt estruturado com todos os problemas prioritários, use **Preview** para inspecioná-lo ou copie um prompt individual diretamente na linha do problema.
3. Cole no **Claude Code**, **Codex** ou **Cursor** para localizar a causa raiz no repositório e aplicar ajustes mínimos.
4. Publique a mudança e execute novamente após o cache expirar para validar a melhoria.

Seu agente também pode chamar `run_page_lighthouse` pelo [servidor MCP](/pt/docs/mcp) (exige `intelligence:spend`, 4 créditos, 0 créditos em acerto de cache de 24 horas no espaço de trabalho).

## Demo oficial somente leitura

A demo pública oficial (`/pt/share/demo`) inclui uma vitrine **SEO & AI** somente leitura em [/pt/share/demo/seo-ai](/pt/share/demo/seo-ai):

- Alterne entre os seis módulos via `?tab=ai-visibility`, `?tab=seo`, `?tab=rank-tracking`, `?tab=audit`, `?tab=reports` ou `?tab=chat` (e `#lighthouse` na aba `audit`).
- Navegar pelos dados simulados de `demo.a7s.ai`, alternar abas e copiar Fix Prompts funciona livremente sem login; ações ao vivo convidam você a entrar para conectar seu próprio site.
- Essa vitrine está disponível apenas no `/share/demo` oficial — links compartilhados de clientes nunca expõem SEO & AI e `?embed=true` fica desativado em `/share/demo/seo-ai`.

## Documentação relacionada

- [Integrações](/pt/docs/integrations): Conecte Google Search Console e Cloudflare para levar cliques orgânicos e rastreadores na borda ao SEO & AI.
- [Servidor MCP e Ask AI](/pt/docs/mcp): Use `get_aeo_audit`, `run_aeo_audit`, `run_page_lighthouse` e mais 43 ferramentas nativas pelo seu agente.
- [Planos e limites](/pt/docs/plans-and-limits): Cotas mensais de créditos de SEO & AI por plano.
