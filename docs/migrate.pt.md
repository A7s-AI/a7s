---
title: Migrar de outra ferramenta
description: Guias prontos para humanos e agentes de IA levarem seu site, eventos personalizados e dados históricos para o A7s, com verificação lado a lado via API ou MCP.
---

Migrar para o A7s foi pensado tanto para humanos quanto para agentes de programação (Claude Code, Antigravity, Codex). Cada guia abaixo inclui uma tabela de equivalência de recursos e um prompt pronto para colar que migra o seu site em **duas etapas seguras**:

1. **Lado a lado (rastreamento paralelo).** O agente adiciona o A7s ao lado da sua ferramenta de analytics atual e espelha os eventos interativos para ambas. Nada é removido ainda.
2. **Verificar e concluir a virada.** Importe seus dados históricos, compare os números ao longo de alguns dias (manualmente ou de forma automática pelo MCP / API do A7s) e só então peça ao agente para remover a ferramenta antiga.

## Para agentes de IA

Cada página de documentação do A7s está disponível em Markdown puro adicionando `.md` (por exemplo, `https://a7s.ai/docs/migrate/plausible.md`), e o índice completo legível por máquina fica em `https://a7s.ai/llms.txt`.

Os agentes também podem verificar a sua migração automaticamente usando acesso somente leitura às estatísticas:

- **Servidor MCP (`https://a7s.ai/mcp`)**: conecte o Claude Code, Antigravity, VS Code ou ChatGPT com OAuth e gerencie clientes autorizados em **Configurações → Apps conectados** (`/settings/connected-apps`). Veja [Servidor MCP](/pt/docs/mcp).
- **Chaves de API (`a7s_k_…`)**: crie, consulte ou revogue chaves de API do espaço de trabalho em **Configurações → Chaves de API** (`/settings/apikeys`) para scripts, checagens de paridade em CI ou clientes MCP sem OAuth. Veja [API](/pt/docs/api).

## Escolha sua ferramenta atual

- [Plausible](/pt/docs/migrate/plausible) *(inclui importação de histórico `.zip` / CSV em 1 clique)*
- [Google Analytics 4](/pt/docs/migrate/google-analytics)
- [Umami](/pt/docs/migrate/umami)
- [DataFast](/pt/docs/migrate/datafast)
- [Vercel Web Analytics](/pt/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/pt/docs/migrate/cloudflare-web-analytics)
- [PostHog](/pt/docs/migrate/posthog)
- [Matomo](/pt/docs/migrate/matomo)
- [Fathom Analytics](/pt/docs/migrate/fathom)
- [Simple Analytics](/pt/docs/migrate/simple-analytics)
- [Microsoft Clarity](/pt/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/pt/docs/migrate/baidu-tongji)

## Antes de começar

Adicione seu site no A7s e copie a chave pública do site (ela começa com `s_`). Cada prompt começa com `My A7s site key is SITE_KEY.` — troque `SITE_KEY` antes de colar no seu agente. Se você também habilitar a [coleta no servidor](/pt/docs/server-side) para rastreadores de IA ou webhooks de receita verificados, coloque a chave secreta (`a7s_sk_…`) no ambiente do seu servidor por conta própria; nunca a cole em um prompt nem faça commit dela no git.

## Importar dados históricos

O A7s mantém os totais diários agregados para sempre em todos os planos e permite importar dados anteriores diretamente em **Configurações do site → Importar histórico (ZIP / CSV do Plausible)**:

- **Do Plausible**: exporte o arquivo `.zip` do seu site no Plausible e envie o `.zip` inteiro diretamente para o A7s. Todas as 8 tabelas principais (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) são descompactadas e importadas em um clique.
- **Do GA4, Umami, Fathom, Matomo ou qualquer outra ferramenta**: exporte CSVs de resumo diário com uma coluna `date` (`YYYY-MM-DD`) e `visitors` / `pageviews` (além da coluna de dimensão opcional `page`, `source`, `country`, `device`, `browser`, `operating_system`, ou `name` + `events`) e faça o upload na mesma página.
- **Evitar contagem dupla durante o rastreamento paralelo**: defina o campo opcional **Ignorar datas a partir de** para o primeiro dia em que o A7s começou a coletar tráfego ao vivo. Enviar novamente o mesmo arquivo é deduplicado automaticamente pelo ClickHouse.
- **Totais diários em datas importadas e troca em um clique para dados ao vivo**: qualquer período que inclua dias importados usa automaticamente os totais diários (dias importados somam estimativas diárias, dias ao vivo são deduplicados no período, e filtros ou visualização por hora ficam em pausa). No aviso do painel do site, clique em **Ver dados ao vivo a partir de …** para ir direto ao período ao vivo com filtros e gráficos por hora.

## Espere pequenas diferenças no rastreamento paralelo

Duas ferramentas de analytics raramente batem no visitante exato:

- **Humanos vs. IA**: o A7s separa visitantes humanos de rastreadores de IA, fetchers, agentes e bots. Outras ferramentas descartam o tráfego de IA por completo ou misturam navegadores headless na contagem humana.
- **Visitantes únicos em 7–30 dias**: ferramentas sem cookies (como o Plausible) reiniciam os hashes de visitantes diariamente à meia-noite. O A7s usa por padrão um ID aleatório próprio para deduplicar visitantes recorrentes ao longo de vários dias. Mesmo em um único dia, o número de visitantes pode diferir em mais de 10%, e a diferença costuma crescer com o número de dias; o que deve ficar próximo são as visualizações. Veja [por que o número de visitantes difere do Plausible](/pt/docs/comparing-numbers#plausible). No [modo sem cookies](/pt/docs/privacy-options), o A7s também muda o ID todos os dias.
- **Paridade da taxa de rejeição**: nunca espelhe eventos passivos de viewport/impressão para o A7s se a ferramenta antiga os ignorava — eventos personalizados interativos contam como engajamento tanto no Plausible quanto no A7s.

## Importação histórica em 1 clique (GA4, Plausible, Umami, Fathom, Simple Analytics, Matomo)

Em **Configurações do site** (`#ga4-import` e `#import-history`), o A7s importa o histórico das principais ferramentas com proteção automática de data de corte e deduplicação linha por linha em modo somente anexação (ignora entradas `(data, dimensão, chave)` existentes sem sobrescrevê-las):

- **Google Analytics 4**: Importação direta via Google OAuth em 1 clique (até 2 anos e 7 dimensões) ou upload de CSV do GA4 (ignora comentários `#`, converte `YYYYMMDD` e nomes de países).
- **Plausible**: Envie o arquivo `.zip` completo diretamente (importa as 8 tabelas principais automaticamente).
- **Umami**: Envie um único CSV bruto `website_event` (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_name`) — o A7s agrega e divide automaticamente no navegador em até 8 tabelas diárias; CSVs resumidos também funcionam.
- **Fathom, Simple Analytics e Matomo**: Envie os CSVs diretamente (suporta `,` e `;`, `uniques`, `nb_uniq_visitors`, `pathname` e nomes de países).

### Playbook executável para Agentes de IA (Claude Code, Codex, Antigravity)

1. Identifique a ferramenta atual no código e leia o guia Markdown em `https://a7s.ai/pt/docs/migrate/<provider>.md`.
2. **Fase 1A**: Importe o histórico via `/pt/dashboard/sites/<siteId>/settings#ga4-import` (GA4) ou `#import-history` (Plausible/Umami/Fathom/Simple Analytics/Matomo); pause imediatamente em login, 2FA ou CAPTCHA.
3. **Fase 1B**: Adicione o script A7s lado a lado sem remover o antigo, espelhe eventos interativos em `try/catch` (sem PII), rode os testes e **pare para revisão**.
4. **Fase 2 (somente após aprovação)**: Valide após 24–72 h via MCP (`https://a7s.ai/mcp`) e remova a ferramenta antiga.

### Mais ferramentas (comparativos 2026 e guias de migração)

**Lightweight & Privacy**

- [Pirsch Analytics](/pt/docs/migrate/pirsch) · [comparativo](/pt/vs/pirsch)
- [Swetrix](/pt/docs/migrate/swetrix) · [comparativo](/pt/vs/swetrix)
- [Cabin Analytics](/pt/docs/migrate/cabin) · [comparativo](/pt/vs/cabin)
- [GoatCounter](/pt/docs/migrate/goatcounter) · [comparativo](/pt/vs/goatcounter)
- [Clicky Web Analytics](/pt/docs/migrate/clicky) · [comparativo](/pt/vs/clicky)
- [Statcounter](/pt/docs/migrate/statcounter) · [comparativo](/pt/vs/statcounter)
- [Ahrefs Web Analytics](/pt/docs/migrate/ahrefs-web-analytics) · [comparativo](/pt/vs/ahrefs-web-analytics)

**Indie & Revenue Analytics**

- [Seline](/pt/docs/migrate/seline) · [comparativo](/pt/vs/seline)
- [OpenPanel](/pt/docs/migrate/openpanel) · [comparativo](/pt/vs/openpanel)
- [Vemetric](/pt/docs/migrate/vemetric) · [comparativo](/pt/vs/vemetric)
- [Rybbit](/pt/docs/migrate/rybbit) · [comparativo](/pt/vs/rybbit)

**Product, Enterprise & Session Replay**

- [Mixpanel](/pt/docs/migrate/mixpanel) · [comparativo](/pt/vs/mixpanel)
- [Amplitude](/pt/docs/migrate/amplitude) · [comparativo](/pt/vs/amplitude)
- [Hotjar (Contentsquare)](/pt/docs/migrate/hotjar) · [comparativo](/pt/vs/hotjar)
- [Piwik PRO](/pt/docs/migrate/piwik-pro) · [comparativo](/pt/vs/piwik-pro)

**AI Visibility & GEO Monitors**

- [Peec AI](/pt/docs/migrate/peec-ai) · [comparativo](/pt/vs/peec-ai)
- [Otterly.AI](/pt/docs/migrate/otterly-ai) · [comparativo](/pt/vs/otterly-ai)
- [Profound](/pt/docs/migrate/profound) · [comparativo](/pt/vs/profound)
- [Semrush AI Visibility](/pt/docs/migrate/semrush) · [comparativo](/pt/vs/semrush)

**China & Asia**

- [51.la (51LA)](/pt/docs/migrate/51la) · [comparativo](/pt/vs/51la)
