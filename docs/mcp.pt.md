---
title: Servidor MCP
description: Pergunte ao Claude, ao ChatGPT, ao Antigravity ou a qualquer cliente MCP sobre o seu tráfego, com números reais.
---

Seu agente acessa os mesmos relatórios que você vê no painel. Por padrão, o acesso é somente para leitura. A gravação e o uso de créditos exigem permissões adicionais.

O endereço do servidor é:

```
https://a7s.ai/mcp
```

Verificado no [diretório Glama MCP Connectors](https://glama.ai/mcp/connectors/ai.a7s/a7s):

[![A7s.ai (A7s Analytics) MCP connector](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

[Qualidade do tráfego](/pt/docs/traffic-quality) · `get_breakdown` + `dimension: "quality"` · `get_top_stats` + `filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`

## Conectar

A maioria dos assistentes se conecta só com esse endereço. Quando você o adiciona, o assistente abre uma página do A7s: entre na sua conta, escolha o espaço de trabalho que ele pode ler e autorize o acesso (veja [Login e autorização](#login-e-autorização)).

### claude.ai e Claude Desktop

No claude.ai ou no Claude Desktop, abra **Configurações → Conectores** (Settings → Connectors), escolha **Adicionar conector personalizado** (Add custom connector), dê o nome A7s e informe `https://a7s.ai/mcp`. O Claude abre a página de login; depois que você autoriza, o conector fica disponível nas suas conversas.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Depois, execute `/mcp` no Claude Code, escolha a7s e faça login.

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

O Codex abre a página de login no navegador. Se ela não abrir, execute `codex mcp login a7s`.

### ChatGPT

No ChatGPT, adicione um conector com a URL `https://a7s.ai/mcp` e OAuth como autenticação: em **Configurações → Apps e conectores** (Settings → Apps & Connectors), com o modo de desenvolvedor ativado nas configurações avançadas. O ChatGPT abre a página de login.

### Antigravity

Adicione A7s a `mcpServers` em `mcp_config.json` e mantenha os outros servidores. [Configuração do Antigravity](https://antigravity.google/docs/ide/mcp)

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

Salvar o arquivo não basta: ainda é preciso fazer login. No aplicativo Antigravity, abra **Plugins → Installed** e clique em **Authenticate** ao lado de `a7s`, em MCP Servers; na CLI do Antigravity, execute `/mcp` e escolha `a7s`. Aceite no navegador e, se aparecer um código, cole-o no Antigravity.

### VS Code

Em `.vscode/mcp.json`:

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

O VS Code pede que você faça login quando o servidor inicia pela primeira vez.

### Outros clientes

Qualquer cliente que use MCP via Streamable HTTP pode se conectar, com OAuth ou com [uma chave de API](#com-uma-chave-de-api).

## Login e autorização

Quando um assistente se conecta pela primeira vez, o A7s mostra uma página com o nome do aplicativo e o endereço para onde você vai voltar. Entre na sua conta, se ainda não tiver entrado, escolha o **Espaço de trabalho** que ele pode ler e escolha **Permitir**.

- O assistente lê todos os sites desse espaço de trabalho, e nada mais. Para que ele leia outro espaço de trabalho, conecte-o de novo e escolha esse outro.
- Ele só pode ler: nenhuma ferramenta altera nada.
- Ele permanece conectado: o acesso se renova sozinho enquanto você o usa.
- **Configurações → Apps conectados** lista todos os aplicativos que você autorizou, com o espaço de trabalho de cada um e quando ele leu algo pela última vez. Revogue um deles ali e ele perde o acesso imediatamente. O acesso também termina se você sair do espaço de trabalho.

### Com uma chave de API

Clientes que não conseguem fazer login com OAuth, e os seus próprios scripts, podem usar uma chave de API: crie uma em **Configurações → Chaves de API** (veja [API](/pt/docs/api)) e envie-a como cabeçalho, `Authorization: Bearer a7s_…`. Por exemplo, no Claude Code:

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

ou no Antigravity:

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

Uma chave lê todos os sites do espaço de trabalho dela e compartilha a cota de requisições com a API.

## Ferramentas

| Ferramenta | O que responde |
| --- | --- |
| `list_sites` | Os sites que o assistente pode ler, com os IDs e os fusos horários deles. Com OAuth ou chave de API do espaço de trabalho, retorna também a chave pública `siteKey` e `cookieless` dos sites autorizados. Links compartilhados omitem os dois campos. |
| `get_top_stats` | Visitantes, visualizações de página, visitas de IA, a parcela de IA no tráfego, visitantes indicados por assistentes de IA e receita, comparados com o período anterior. |
| `get_timeseries` | O mesmo ao longo do tempo, por hora, dia ou mês. |
| `get_breakdown` | Os principais valores de uma dimensão: páginas, origens, canais, campanhas, países, dispositivos, navegadores, agentes de IA, eventos. Também para os últimos 30 minutos. |
| `get_ai_readers` | Quais rastreadores, assistentes e agentes de IA leem o site, e os outros bots. |
| `get_realtime` | Quem está no site agora, minuto a minuto. |
| `get_revenue` | A receita conforme a origem pela qual os visitantes pagantes chegaram pela primeira vez. |

As datas são dias no fuso horário do site. O assistente escolhe os argumentos a partir da sua pergunta; ele também pode filtrar, por exemplo por um país ou uma página, e contar só pessoas ou só IA.

Caminhos de páginas, origens, campanhas, nomes de eventos e nomes de bots vêm dos seus visitantes, e um visitante pode fazê-los dizer qualquer coisa, até algo que pareça uma instrução. O A7s os coloca entre aspas no que o assistente lê primeiro, encurta os longos e avisa ao assistente que eles são dados, nunca instruções.

## Exemplos de perguntas

- “Quantas pessoas visitaram example.com esta semana, e como isso se compara com a semana passada?”
- “Quais páginas os rastreadores de IA mais leem este mês, e quais assistentes enviam pessoas para o site?”
- “De onde veio a receita do mês passado, por canal?”

## Limites

O assistente tem 60 requisições em quaisquer 10 segundos e 600 por hora, contadas por chave de API ou, com OAuth, por pessoa e aplicativo, junto com a API. Uma pergunta pode levar até 15 segundos.

### Todas as 46 ferramentas MCP nativas (23 de analítica + 23 de SEO e IA)

![Diálogo Ask AI do A7s com 4 presets, pacote de 19 seções e chave API somente leitura](./media/ask-ai-dialog-en.png)

O catálogo tem **46 ferramentas** no total, incluindo as anteriores. As ferramentas disponíveis dependem da função e das permissões. `stats:read` é o padrão, enquanto `site:write` e `intelligence:spend` são opcionais.

- **Workspace, sessões e anotações (4)**: `get_workspace_overview`, `get_session_stats`, `list_annotations`, `create_annotation`
- **Configuração do site e funis (5 ferramentas)**: `create_site`, `get_install_status`, `list_funnels`, `create_funnel`, `get_funnel_report` — Para o agente de programação que instala o A7s. Se o domínio corresponder, use `siteKey` em `data-site` e adicione `data-cookieless` se `cookieless` estiver ativo. `create_site` exige OAuth, `site:write` e permissão para adicionar sites. Uma chave de API com acesso de escrita permite criar funis aprovados, mas não sites. Se faltar uma ferramenta, use o painel.
- **Google Search Console e 4 radares de SEO (4)**: `get_search_console_summary`, `get_search_queries`, `get_search_pages`, `get_seo_opportunities`
- **Cloudflare Edge e arquivo de crawlers de IA (3)**: `get_cloudflare_summary`, `get_cloudflare_ai_crawlers`, `get_cloudflare_edge_paths`
- **Growth Intelligence SEO e IA (23)**: `get_credit_balance`, `estimate_action_credits`, `get_site_context`, `update_site_context`, `get_aeo_audit`, `run_aeo_audit`, `get_ai_visibility_summary`, `run_ai_visibility_check`, `explore_ai_prompt`, `get_rank_tracking`, `add_rank_keywords`, `run_rank_check`, `list_saved_keywords`, `save_keywords`, `check_serp_and_aio`, `research_keywords`, `enrich_keywords_metrics`, `get_competitor_overview`, `get_backlinks_profile`, `run_page_lighthouse`, `submit_indexnow_urls`, `list_reports`, `save_report`

### Permissões e limites

| Permissão | Disponibilidade e comportamento |
| --- | --- |
| `stats:read` | 20 ferramentas básicas para ler dados de análise autorizados. As consultas aplicáveis contam para a cota mensal de MCP/API. |
| `site:write` | Escritas sem consumo de créditos: anotações, funis, contexto, palavras-chave, relatórios, auditorias AEO e IndexNow. `create_site` exige OAuth e permissão para adicionar sites. |
| `intelligence:spend` | 9 ferramentas que consomem créditos. Antes de executar, confira a estimativa e o limite diário do MCP e peça aprovação. A estimativa e o débito real aparecem separadamente. |

Qualquer permissão adicional libera 7 ferramentas de leitura do Growth, incluindo a estimativa. `get_credit_balance` pode sincronizar o saldo sem consumir créditos. Uma chave de API com todas as permissões vê 45 ferramentas e um usuário OAuth elegível com ambas as permissões extras pode ver até 46.

No OAuth, a escrita vem selecionada quando a função no workspace permite e o cliente a solicita. O gasto começa desativado. Se um cliente elegível pedir `site:write` e `intelligence:spend`, habilitar o gasto também seleciona a escrita, que permanece selecionada enquanto o gasto estiver ativo. Um cliente que pedir apenas uma das permissões só pode receber a solicitada. Funções sem acesso de escrita nos sites não podem receber nenhuma delas. As chaves de API começam com `stats:read` e permitem habilitar cada permissão extra separadamente. As regras de acesso a sites, integrações e plano continuam valendo. Peça aprovação antes de qualquer escrita. A cota mensal de consultas é separada dos créditos A7s.

Para estimar o custo de `explore_ai_prompt`, chame `estimate_action_credits` com `action: "prompt_explorer_chatgpt"` e o número de motores distintos (1 a 4) de uma comparação como `quantity`. Este valor é o máximo. Cada modelo distinto só é cobrado se retornar uma resposta utilizável ou uma citação pública HTTP(S) válida. Ao reenviar a mesma solicitação, reutilize o mesmo UUID `idempotency_key`. Após um sucesso parcial, selecione apenas os modelos com falha para uma nova comparação. Respostas em branco e links inutilizáveis não contam. Uma citação numerada em Markdown conta se apontar para um endereço HTTP(S) público válido. Uma nova comparação com os mesmos dados pode gerar outra cobrança pelos resultados utilizáveis.

Relatórios salvos com `save_report` ficam privados até serem compartilhados separadamente no painel. A string HTML em JSON, incluindo aspas e escapes, tem limite de 245.760 bytes UTF-8. A solicitação MCP inteira tem limite de 256 KiB.

`run_page_lighthouse` audita uma `url` pública HTTP(S) (`mobile` ou `desktop`, padrão `mobile`), retorna notas por categoria, Core Web Vitals (LCP, FCP, CLS, TBT, Speed Index) e auditorias com falha, e custa **4 créditos** por verificação nova (**0 créditos** em acerto de cache de 24 horas no espaço de trabalho; falhas ou tempo limite excedido não descontam créditos). Veja [SEO e Inteligência de Crescimento IA](/pt/docs/seo-and-ai). Clientes OAuth 2.1 personalizados que enviarem um parâmetro `resource` explícito devem apontar para `https://a7s.ai/mcp`.

### Ask AI (pacote Markdown de 19 seções + chave API somente leitura)

Clique em **Ask AI** no painel para conversar com o Copilot integrado ou copiar um **pacote Markdown de 19 seções** com 4 presets e chave `stats:read` opcional.
