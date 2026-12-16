---
title: Plausible
description: Guia completo para humanos e agentes de IA migrarem scripts, eventos personalizados, receita e histórico completo do Plausible (Cloud ou CE auto-hospedado) para o A7s de uma só vez.
---

O A7s foi desenvolvido como um upgrade direto do Plausible (tanto Plausible Cloud quanto Plausible CE auto-hospedado). Você mantém o painel limpo em tela única, mantém as classes CSS `plausible-event-name=` e `plausible-event-prop-*=` funcionando sem editar o HTML, importa seu arquivo `.zip` completo do Plausible em um clique e ganha rastreamento de rastreadores/agentes de IA, atribuição de receita no servidor e acesso por MCP/API.

> **Para agentes de IA:** Esta página também é servida em Markdown puro em `https://a7s.ai/docs/migrate/plausible.md` e indexada em `https://a7s.ai/llms.txt`. Dentro do A7s, tanto `/settings/integrations` (aba **Migrar do Plausible**) quanto o cartão `/dashboard/sites/<siteId>/settings#import-history` de cada site oferecem o botão em 1 clique **Copiar prompt de migração Plausible**, já preenchido com a chave do seu site e a URL de importação.

**O Plausible pode contar um navegador sem interface como visitante?** Sim, se a visita passar pelas verificações de automação, rede e padrões de tráfego. O A7s também pode não detectá-la. Qualidade do tráfego permite comparar interações, manter leitores silenciosos e investigar possíveis automações. Uma entrada não comprova que há uma pessoa. [Qualidade do tráfego](/pt/docs/traffic-quality) · [Plausible](https://plausible.io/docs/bot-traffic-filtering)

## Mapeamento de recursos e API

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js">` |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })` (ou verificado no servidor via `/api/collect`) |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **Nativo de fábrica** — o `a7s-privacy.js` lê `plausible-event-name=` e `plausible-event-prop-*=` automaticamente |
| `script.outbound-links.file-downloads.js` | Adicione `data-outbound-links` e/ou `data-file-downloads` na tag `<script>` |
| `script.hash.js` / envios de formulário / profundidade de rolagem | Adicione `data-hash-routing`, `data-form-submissions` e/ou `data-scroll-depth` |
| Metas configuradas manualmente nas configurações do Plausible | Sem configuração necessária — todo evento personalizado é indexado automaticamente por nome e propriedades |
| Arquivo `.zip` de exportação CSV do Plausible | Importação `.zip` em 1 clique em **Configurações do site → Importar histórico** (`#import-history`, 8 tabelas incl. `custom_events`) |

> **Nota sobre taxa de rejeição no rastreamento paralelo:** Só ative `data-outbound-links` / `data-file-downloads` / `data-form-submissions` se o seu script atual do Plausible já os habilita; caso contrário, eventos interativos extras reduzirão a taxa de rejeição no A7s em comparação ao Plausible. Os sinais passivos de `data-scroll-depth` nunca afetam a taxa de rejeição.

O Plausible não armazena nada no navegador (reinício diário do hash). O A7s usa por padrão um ID aleatório próprio para deduplicar visitantes recorrentes entre dias; ative o [modo sem cookies](/pt/docs/privacy-options) se quiser a mesma semântica de reinício diário do Plausible.

---

## Opção 1 · Migração de ponta a ponta com um agente de IA (Navegador + Código)

Se você usa **Claude Code (com Chrome DevTools / MCP de navegador)**, **OpenClaw**, **Antigravity** ou **Codex**, cole este único prompt para automatizar **tanto** a exportação e importação do seu histórico `.zip` do Plausible no navegador **quanto** a instalação do A7s lado a lado no seu código. Substitua `SITE_KEY` se você já criou o site (ou deixe o agente criá-lo no A7s).

```text
Help me migrate my site end-to-end from Plausible (Cloud or self-hosted CE) to A7s. Execute Phase 1 now (historical .zip export/import + side-by-side code dual-tracking), run checks, and STOP before removing Plausible.

Reference guide (plain Markdown): https://a7s.ai/docs/migrate/plausible.md
My A7s site key (if already created): SITE_KEY

Phase 1A — Historical data migration in the browser (when browser tools are available):
1. Open my Plausible dashboard in the browser (if sign-in or 2FA is needed, pause and ask me to sign in). Go to Site Settings -> Imports & Exports -> Export and download the full .zip export archive.
2. Open https://a7s.ai/dashboard (pause if I need to sign in). Open the matching site (or create it first and note its s_xxxxxxxx site key), then go to Site Settings -> Import history (#import-history).
3. Verify the auto-filled "Skip dates on/after" cutover date (set to the first local day A7s received live events so dual-tracking never double-counts), upload the downloaded .zip directly (no manual unzipping — A7s imports all 8 core tables in append-only mode and skips existing daily entries by date/dimension/key), click Import, and wait until every table shows OK.

Phase 1B — Side-by-side dual-tracking in code (do NOT remove Plausible yet):
1. Locate where the Plausible <script> tag is loaded (e.g. app/layout.tsx, app/[locale]/layout.tsx, index.html, or base template). Next to it, add these lines once in this order:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   (In Next.js App Router, mount <Script id="a7s-analytics" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" data-site="SITE_KEY" strategy="afterInteractive" /> right beside the Plausible <Script>.)
   - a7s-privacy.js tracks initial pageviews and SPA pushState/popstate transitions automatically. Do NOT add manual pageview listeners.
   - Match the existing Plausible script's extensions only: add data-outbound-links, data-file-downloads, or data-hash-routing ONLY if the Plausible script URL currently enables them.
2. Find every wrapper or direct call to plausible(name, { props }):
   - Mirror each interactive call to window.a7s?.(name, props) inside a try/catch, reusing the EXACT same channel/filter guard that Plausible uses (do NOT forward passive impression events that Plausible skips, so bounce rates stay comparable).
   - Skip the reserved name 'visitor' if present. Leave all existing plausible() calls untouched.
3. For plausible(name, { revenue: { amount, currency } }), add window.a7s?.('revenue', { amount, currency, orderId }) using the real orderId available in context (never invent an orderId; tell me if none exists).
4. Leave existing class="plausible-event-name=..." and class="plausible-event-prop-*=..." attributes untouched — a7s-privacy.js tracks them natively.
5. Run the project's typecheck/analytics tests and report: modified files, mapped events, any unmapped events, imported historical row counts, and how to verify live dual-tracking.

Phase 2 — Clean cutover (ONLY when I explicitly ask after verifying parity):
Remove the Plausible script, queue stub, plausible() calls, and Plausible-only proxy routes/env vars (you may keep plausible-event-* CSS classes or migrate them to data-a7s-event).

Strict safety rules:
- NEVER send emails, names, or PII to A7s, and NEVER print, log, or commit deployment secrets or API keys.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and let me complete them in the browser.
```

---

## Opção 2 · Importação manual de dados históricos

### Upload web (recomendado, até 15 MB por CSV)

1. No Plausible (Cloud ou CE auto-hospedado), abra **Site Settings → Imports & Exports → Export** e clique em **Download** (ou **Prepare download**). O Plausible exporta um único arquivo, como `example_com_20261209.zip`.
2. No A7s, abra seu site → **Configurações → Importar histórico (ZIP / CSV do Plausible)** (`/dashboard/sites/<siteId>/settings#import-history`).
3. **Proteção automática de data de corte:** Se o A7s já recebeu eventos ao vivo para esse site, **Ignorar datas a partir de** é preenchido automaticamente com o primeiro dia local de dados ao vivo para que o dia da virada nunca seja contado duas vezes.
4. Clique em **Escolher ZIP ou CSV** e selecione o arquivo `.zip` baixado diretamente (não é necessário descompactar manualmente).
5. O A7s descompacta e importa automaticamente todas as 8 tabelas suportadas para resumos históricos diários:
   - `imported_visitors_*.csv` → visitantes e visualizações de página diários
   - `imported_pages_*.csv` → páginas principais
   - `imported_sources_*.csv` → origens de aquisição (`Direct / None` → `Direct`)
   - `imported_locations_*.csv` → países (ISO-2)
   - `imported_devices_*.csv` → dispositivos (`Laptop` → `desktop`)
   - `imported_browsers_*.csv` → navegadores
   - `imported_operating_systems_*.csv` → sistemas operacionais
   - `imported_custom_events_*.csv` → eventos personalizados / metas
   *(Os arquivos auxiliares `imported_entry_pages`, `imported_exit_pages` e `imported_custom_props` são ignorados com segurança.)*
6. Clique em **Importar** — o histórico importado aparece imediatamente nas visualizações de 7 dias / 30 dias / 12 meses / Todo o período. As importações CSV funcionam em **modo somente anexação (append-only)** e ignoram automaticamente entradas `(data, dimensão, chave)` já existentes (elas nunca duplicam nem sobrescrevem linhas anteriores; se precisar substituir dados CSV já importados de uma tabela ou período específico, não reenvie um CSV editado por cima — escreva para `support@a7s.ai` para uma substituição direcionada limpa).

### Exportações muito grandes do Plausible (> 15 MB ou > 150.000 linhas por CSV)

Os envios pelo navegador aceitam até **15 MB** e **150.000 linhas** por arquivo CSV. Se algum CSV ultrapassar esse limite, divida-o por intervalo de datas (por exemplo, por ano ou trimestre, mantendo o cabeçalho em cada arquivo) e envie as partes em sequência — a deduplicação linha por linha em modo somente anexação combina tudo sem duplicatas. Para exportações com milhões de linhas difíceis de dividir manualmente, entre em contato com `support@a7s.ai` para ajudarmos com a importação em lote.

---

## Passo 3 · Verificar o rastreamento paralelo automaticamente com MCP ou API

Gerencie suas chaves e conexões OAuth no A7s em **Configurações**:

- **Chaves de API**: `/settings/apikeys` (crie/revogue chaves `a7s_k_…`, além de comandos rápidos de cópia para MCP). Veja [API](/pt/docs/api).
- **Apps conectados (MCP)**: `/settings/connected-apps` (sessões OAuth para Claude Code, Antigravity, ChatGPT). Veja [Servidor MCP](/pt/docs/mcp).

Depois de conectado a `https://a7s.ai/mcp`, cole este prompt de verificação no seu agente após 24–72 horas de rastreamento paralelo:

```text
Using the A7s MCP server, pull the last 7 days of stats for my site (visitors, pageviews, bounce rate, visit duration, top 10 pages, top 10 sources, and top 10 custom events) and compare them against the Plausible numbers I paste below. Flag any metric diverging by more than 10% and diagnose whether the cause is timezone mismatch, cookieless vs. first-party visitor ID, bot/AI separation, or a missing custom event mapping.
```
