---
title: Integrações
description: Conecte Google Search Console, Cloudflare, Google Analytics 4 e Waffo, Stripe, Creem ou Dodo Payments — manualmente ou com um único prompt para um agente de IA no navegador.
---

Conecte fontes de dados externas uma única vez em **Configurações → Integrações** (`/settings/integrations`) e associe-as a todos os sites do seu espaço de trabalho. Cada conector usa estritamente credenciais somente leitura ou webhooks verificados.

| Integração | Acesso | O que desbloqueia | Sincronização e histórico |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth (`webmasters.readonly`, `openid`, `email`) | Cliques, impressões, CTR, posição, principais consultas e páginas, radares de oportunidades SEO | 30 dias em segundos; preenchimento automático de 16 meses em ~2–3 min; atualização diária (atraso de 24–48 h do Google) |
| [Cloudflare](#cloudflare) | Token de API somente leitura (`Zone:Read`, `Analytics:Read`) | Tráfego edge, taxa de cache, caminhos 4xx/5xx, acessos verificados de rastreadores e agentes de IA | Sincroniza a cada 6 h; o plano Free arquiva permanentemente 24 h de rastreadores / 30 dias de edge; planos pagos preenchem até 365 dias de edge + 7 dias de rastreadores |
| [Google Analytics 4](#google-analytics-4) | Google OAuth (`analytics.readonly`, `openid`, `email`) | Visitantes, visualizações de página, origens, países, dispositivos e páginas de destino históricos | Importação em um clique com data de corte automática para nunca contar duas vezes os dados ao vivo do A7s |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | Webhooks verificados + chaves de API de produção (RSA sem segredo para Waffo; webhook automático para Waffo e Dodo) | Receita líquida, novas vendas vs. renovações, reembolsos e receita atribuída por origem | Webhooks em tempo real + Inspetor de entregas em tempo real + preenchimento histórico de 365 dias e reconciliação a cada 6 h |

> **Para agentes de IA:** Esta página também é servida em Markdown puro em `https://a7s.ai/docs/integrations.md` e indexada em `https://a7s.ai/llms.txt`. Dentro do aplicativo A7s, `/settings/integrations` também oferece uma caixa **Copiar prompt do agente** já preenchida com os domínios reais dos sites e as URLs de configurações do seu espaço de trabalho.

## Conectar automaticamente com um agente de IA

Se você usa **Claude Code (com Chrome DevTools / MCP de navegador)**, **OpenClaw**, **Antigravity**, **Codex** ou qualquer agente de IA capaz de operar um navegador, você pode entregar toda a configuração com um único prompt. Copie o prompt abaixo, cole-o no seu agente e intervenha apenas se o navegador pedir login ou verificação em duas etapas (2FA).

```text
Help me connect my A7s workspace integrations in the browser.

Reference doc (read-only Markdown): https://a7s.ai/docs/integrations.md
Workspace Integrations hub: https://a7s.ai/settings/integrations

Workflow:
1. Open https://a7s.ai/settings/integrations in the browser. If I am not signed in to A7s, pause and ask me to sign in first. Inspect the workspace's sites and which integrations are already connected.
2. Google Search Console:
   - Click "Connect Google Search Console".
   - If Google asks to pick an account, sign in, or complete 2FA, pause and let me do it.
   - Approve the read-only Search Console permission. Returning to A7s automatically binds matching workspace sites and kicks off a 16-month backfill.
   - Check the Workspace sites table: if any site still needs a manual property selection, pick the matching property and apply.
3. Cloudflare (Edge & AI Crawlers):
   - Open Cloudflare's pre-filled read-only API token template (Zone:Read + Analytics:Read, all zones):
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - If Cloudflare asks to sign in or pass a security check, pause and let me complete it.
   - Click "Continue to summary" -> "Create Token", copy the generated token, paste it into A7s's Cloudflare token field on /settings/integrations (or directly on /dashboard/sites/<siteId>/settings#cloudflare if a site belongs to a second Cloudflare account), and submit.
   - Close the Cloudflare token tab immediately after saving.
4. Google Analytics 4 (optional historical import):
   - Click "Connect Google Analytics" on /settings/integrations#ga4 and complete Google's read-only authorization.
   - For each site that has GA4 history to import, open /dashboard/sites/<siteId>/settings#ga4-import, confirm the auto-matched GA4 property and the auto-filled "Skip dates on/after" cutover date (so live A7s days are not double-counted), and click "Import GA4 history".
5. Payment Revenue (Waffo Pancake / Stripe / Creem / Dodo Payments):
   - For Waffo Pancake: on /settings/integrations#payments click "Add Waffo account" and enter your Merchant ID + Production Private Key once to auto-match all Waffo stores across your workspace, auto-register webhooks, and backfill 365 days of revenue history; or for zero-key webhook-only mode, open each site's /dashboard/sites/<siteId>/settings#payments -> Waffo tab, click "Enable Waffo webhook (no secret needed)" (A7s verifies signatures with Waffo's built-in RSA public key), and register that URL in Waffo for `order.completed`, `subscription.payment_succeeded`, and `refund.succeeded`.
   - For Dodo Payments: open each site's /dashboard/sites/<siteId>/settings#payments -> Dodo Payments tab, paste your Live API Key and save — A7s auto-registers the webhook, saves the Standard Webhooks `whsec_` signing secret, and backfills 365 days of history (or use webhook-only mode with `payment.succeeded` and `refund.succeeded`).
   - For Stripe / Creem: open each site's /dashboard/sites/<siteId>/settings#payments, paste your Live API Key (Stripe prefilled read-only template: https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read) for instant 365-day backfill & 6h sync, and register the generated webhook URL + signing secret for real-time updates.
   - If my app's repository is open, read `window.a7s?.('visitor')` synchronously in the browser, catching errors. Merge only a valid 32-character lowercase hex ID into metadata as `a7s_visitor_id`, validating that field on the server. Otherwise omit it. Never wait for analytics or let it interrupt checkout.
6. Verify live data:
   - Open each connected site's dashboard. Switch the date picker to "Last 7 days" or "Last 30 days" when checking Google Search Console (Google delays GSC data by 24–48 hours).
   - Report back a concise summary of every site and integration connected, plus anything left for me to finish.

Strict safety rules:
- NEVER print, echo, log, or commit any Cloudflare API token, Stripe key, or webhook signing secret in chat output or files.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and ask me to complete them in the browser.
```

## Google Search Console

Conectar o Google Search Console traz cliques orgânicos, impressões, CTR média, posição média, principais consultas, principais páginas de destino e quatro radares de oportunidades SEO (**Altas impressões / baixa CTR**, **Quase no Top 3**, **Consultas em queda** e **Canibalização**) diretamente para o painel de cada site.

### Configuração manual

1. Abra `/settings/integrations` (ou **Configurações → Google Search Console** de um site específico em `/dashboard/sites/<siteId>/settings#gsc`).
2. Clique em **Conectar Google Search Console**.
3. Escolha a conta Google proprietária das suas propriedades verificadas no Search Console e aprove os escopos somente leitura (`https://www.googleapis.com/auth/webmasters.readonly`, além de `openid` e `email` apenas para identificar e exibir a conta Google conectada — nenhuma permissão de escrita ou gerenciamento do Search Console é solicitada).
4. Ao retornar ao A7s, todos os sites correspondentes no seu espaço de trabalho (incluindo sites configurados com **domínios alias**) são vinculados automaticamente e começam a sincronizar na hora.
5. Se um site estiver em uma segunda conta Google, clique em **Conectar outra conta Google**. Você também pode expandir **Importar novos sites do Search Console** para criar sites no A7s diretamente a partir de propriedades verificadas.

### Intervalos e preenchimento histórico

- **Atraso de 24–48 h do Google:** O Google Search Console não publica dados de busca do mesmo dia. Selecionar **Hoje** no painel normalmente não exibirá linhas do Search Console ainda; mude para **Últimos 7 dias**, **Últimos 30 dias** ou um período maior.
- **Preenchimento automático de 16 meses:** O vínculo inicial puxa os últimos 30 dias em segundos e depois preenche automaticamente o restante do histórico (até a janela de retenção de 16 meses do Google) em segundo plano nos 2–3 minutos seguintes.
- **Sincronização contínua:** Sites conectados atualizam automaticamente todos os dias, ou sempre que você clicar em **Sincronizar agora**.

## Cloudflare

Conectar a Cloudflare dá ao A7s visibilidade na borda sobre o tráfego que nunca executa JavaScript: rastreadores de IA verificados (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended` etc.), bots de mecanismos de busca, taxa de cache, largura de banda e caminhos de erro `4xx`/`5xx`.

### Configuração manual

1. Abra `/settings/integrations` e role até **Cloudflare**, ou abra **Configurações → Cloudflare** de um site (`/dashboard/sites/<siteId>/settings#cloudflare`).
2. Clique em **Criar token somente leitura** — isso abre o modelo oficial pré-preenchido da Cloudflare com estritamente duas permissões somente leitura em todas as zonas (`Zone:Read` e `Zone Analytics:Read`):
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   O A7s não pode editar registros DNS, regras de firewall, Workers nem qualquer configuração de zona.
3. Na Cloudflare, clique em **Continue to summary** → **Create Token** → **Copy**.
4. Cole o token no A7s e clique em **Conectar token**. Os sites correspondentes do seu espaço de trabalho são vinculados automaticamente e iniciam a primeira sincronização de imediato.
5. **Múltiplas contas Cloudflare:** Se o domínio de um site estiver em outra conta Cloudflare, abra **Configurações → Cloudflare** (`#cloudflare`) desse site e cole diretamente um token somente leitura adicional — o A7s suporta vários tokens Cloudflare por espaço de trabalho.

### Intervalos e limites por plano da Cloudflare

- **Zonas Free:** A API GraphQL da Cloudflare retém **24 horas** de logs adaptativos de rastreadores/erros e **30 dias** de agregados diários de edge nos planos Free. O A7s faz capturas a cada 6 horas e arquiva todos os dados permanentemente no ClickHouse, de modo que períodos mais longos se preenchem continuamente a partir do dia em que você conecta.
- **Zonas Pro / Business / Enterprise:** Ao conectar, o A7s preenche automaticamente até **365 dias** de tráfego edge e até **7 dias** de detalhamento adaptativo de rastreadores de IA e caminhos `4xx`/`5xx`, continuando o arquivamento a cada 6 horas.

## Google Analytics 4

Importe o tráfego histórico do Google Analytics 4 para que seus gráficos de longo prazo preservem anos de tendências anteriores ao lado dos dados ao vivo do A7s.

### Configuração manual

1. Abra `/settings/integrations#ga4` e clique em **Conectar Google Analytics** (escopos somente leitura: `https://www.googleapis.com/auth/analytics.readonly`, além de `openid` e `email` apenas para identificar e exibir a conta Google conectada — nenhuma permissão de escrita ou gerenciamento do GA4 é solicitada).
2. Abra o site para o qual deseja importar em `/dashboard/sites/<siteId>/settings#ga4-import`.
3. Confirme a propriedade GA4 associada automaticamente (o A7s verifica tanto o seu domínio principal quanto os **domínios alias** configurados).
4. Revise o intervalo de datas e **Ignorar datas a partir de**:
   - O A7s detecta automaticamente o primeiro dia em que já possui dados nativos do rastreador para o site e pré-preenche **Ignorar datas a partir de** com essa data de corte, definindo como intervalo padrão os 2 anos imediatamente anteriores.
   - Qualquer dia igual ou posterior à data de corte é ignorado para que as métricas ao vivo do A7s nunca sejam contadas duas vezes.
5. Clique em **Importar histórico do GA4**. As importações são idempotentes — executar novamente o mesmo intervalo substitui as linhas anteriores do GA4 para aqueles dias sem duplicar contagens.

Para também substituir o `gtag.js` pelo script do A7s no código do seu site, siga [Migrar do Google Analytics 4](/pt/docs/migrate/google-analytics). Está migrando do Plausible? Siga [Migrar do Plausible](/pt/docs/migrate/plausible) para importação de histórico `.zip` em 1 clique e um prompt completo de migração para agente de IA.

## Waffo, Stripe, Creem, Dodo Payments

Conecte seu provedor de pagamentos diretamente para que o A7s registre pagamentos verificados, renovações de assinatura e reembolsos automaticamente — sem precisar escrever código de webhook no servidor. Cada conector oferece **preenchimento histórico de 365 dias**, **reconciliação automática a cada 6 horas**, **proteção contra chaves de teste** e um **Inspetor de entregas de webhook em tempo real** nas configurações do site.

### Configuração rápida da Waffo Pancake (recomendada)

A Waffo Pancake oferece dois modos de configuração:

- **Opção 1 · Sincronização multiloja do espaço de trabalho (webhook automático + histórico de 365 dias):**
  1. Abra `/settings/integrations#payments` e clique em **Adicionar conta Waffo**.
  2. Informe seu **Merchant ID** (`MER_…`) e sua **chave privada da API de produção** (armazenada com criptografia AES-256-GCM em repouso; usada para o preenchimento histórico somente leitura via GraphQL e registro do webhook).
  3. O A7s descobre todas as lojas sob esse comerciante, vincula automaticamente os sites do seu espaço de trabalho, registra o webhook de produção automaticamente e importa até **365 dias** de pagamentos concluídos (separados com precisão entre novos e renovações via `periodNumber`) e reembolsos, além de reconciliações a cada 6 horas.
- **Opção 2 · Modo somente webhook sem segredo (sem necessidade de chave privada):**
  1. Abra `/dashboard/sites/<siteId>/settings#payments` do site e mude para a aba **Waffo**.
  2. Clique em **Ativar webhook Waffo (sem segredo)** — o A7s verifica `X-Waffo-Signature: t=...,v1=...` automaticamente usando a chave pública RSA oficial de produção da Waffo.
  3. Cole a URL gerada em Waffo Store Webhooks e marque `order.completed`, `subscription.payment_succeeded` e `refund.succeeded`.

### Configuração rápida do Dodo Payments (webhook automático + histórico de 365 dias)

1. Abra `/dashboard/sites/<siteId>/settings#payments` e selecione **Dodo Payments**.
2. Cole sua **Live API Key** (em Dodo Payments Dashboard → Developer → API Keys) e clique em **Salvar e conectar**.
3. O A7s registra automaticamente o endpoint de webhook no Dodo Payments para `payment.succeeded` e `refund.succeeded`, busca e criptografa o segredo de assinatura **Standard Webhooks** (`whsec_…`) e inicia um **preenchimento histórico de 365 dias** + reconciliação a cada 6 horas.
4. *(Modo opcional somente webhook)* Clique em **Gerar URL de webhook**, registre-a no Dodo Payments para `payment.succeeded` e `refund.succeeded` e cole o segredo de assinatura `whsec_…` no A7s.

### Configuração de Stripe e Creem

1. Abra **Configurações → Receita de pagamentos** de um site em `/dashboard/sites/<siteId>/settings#payments`.
2. Selecione **Stripe** ou **Creem**.
3. Cole uma **Live API Key** para iniciar imediatamente o **preenchimento histórico de 365 dias** e a reconciliação a cada 6 horas (para a Stripe, use o link pré-preenchido de chave restrita somente leitura abaixo; se a sua chave Stripe também incluir `webhook_write`, o A7s registra o endpoint de webhook e armazena o segredo de assinatura automaticamente):
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. Para webhooks em tempo real (quando não registrados automaticamente), copie a URL de webhook exclusiva do seu site:
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   Registre-a no painel do provedor para os eventos abaixo e salve o segredo de assinatura no A7s:

| Provedor | Eventos para assinar | Verificação de assinatura | Histórico via API |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **Nenhum segredo necessário** (chave pública RSA oficial embutida) | 365 dias + sincronização automática a cada 6 h (webhook automático pela central de integrações) |
| **Stripe** | `charge.succeeded`, `charge.refunded` | Segredo de assinatura do webhook (`whsec_…`) | 365 dias + sincronização automática a cada 6 h via chave restrita de produção |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Segredo de assinatura do webhook (`whsec_…`, `creem-signature`) | 365 dias + sincronização automática a cada 6 h via Live API Key |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks (`whsec_…`, salvo automaticamente com a chave de API) | 365 dias + sincronização automática a cada 6 h (webhook automático via Live API Key) |

> **Dica do Stripe:** Assine apenas `charge.succeeded` e `charge.refunded`. Quando houver dados e permissões compatíveis de faturas e Checkout, adicionar a chave restrita somente leitura também ajuda a classificar renovações de assinatura e complementa a atribuição de cobranças (reembolsos leem diretamente os metadados de Charge/Refund).

5. Confira o inspetor **Entregas recentes de webhooks** logo abaixo das configurações do conector para verificar em tempo real a validação de assinatura, os valores registrados e as atribuições encontradas.

### Atribuir receita às origens de tráfego

No início do checkout, leia o ID do visitante uma vez no navegador. Acrescente os campos retornados aos metadados de pagamento existentes e prossiga imediatamente.

```js
function a7sMetadata() {
  try {
    const id = window.a7s?.('visitor');
    if (typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)) {
      return { a7s_visitor_id: id };
    }
  } catch {}
  return {};
}
```

Para eventos personalizados de pagamento no servidor ou chamadas de receita pelo navegador, veja [Receita](/pt/docs/revenue).

## Solução de problemas

- **O Search Console aparece vazio em «Hoje»:** O Google publica as métricas do Search Console com atraso de 24 a 48 horas. Mude o intervalo do painel para **Últimos 7 dias** ou **Últimos 30 dias** (o estado vazio também oferece botões de intervalo em 1 clique).
- **A Cloudflare Free mostra apenas dias recentes:** O plano Free da Cloudflare retém apenas 24 horas de logs adaptativos de rastreadores na borda. Mantenha a integração conectada — o A7s arquiva a cada 6 horas, então seu histórico cresce permanentemente a partir do dia da conexão.
- **O domínio de um site não foi associado automaticamente:** Adicione domínios antigos ou secundários em **Configurações → Geral → Domínios alias** do site, ou selecione a propriedade/zona manualmente no menu suspenso.
- **Revogar acesso:** Você pode desvincular um site ou desconectar qualquer conta a qualquer momento em `/settings/integrations` (o que exclui imediatamente as credenciais armazenadas no A7s). Também é possível revogar o acesso OAuth do Google nas configurações de segurança da sua Conta Google ou excluir os tokens de API na Cloudflare e na Stripe.
