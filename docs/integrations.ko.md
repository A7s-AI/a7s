---
title: 연동
description: Google Search Console, Cloudflare, Google Analytics 4 및 Waffo, Stripe, Creem, Dodo Payments를 연동합니다. 직접 설정하거나 브라우저 AI 에이전트에 프롬프트 하나로 맡길 수 있습니다.
---

**설정 → 연동**(`/settings/integrations`)에서 외부 데이터 소스를 한 번만 연결하면 워크스페이스의 모든 사이트에 자동으로 매칭됩니다. 모든 커넥터는 엄격한 읽기 전용 자격 증명 또는 서명 검증된 웹훅만 사용합니다.

| 연동 | 액세스 권한 | 제공하는 데이터 | 동기화 및 보관 범위 |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth(`webmasters.readonly`, `openid`, `email`) | 클릭수, 노출수, CTR, 평균 순위, 상위 검색어 및 페이지, SEO 기회 레이더 | 수 초 내 최근 30일 동기화, 약 2–3분 내 16개월 자동 백필, 매일 갱신(Google 24–48시간 지연) |
| [Cloudflare](#cloudflare) | 읽기 전용 API 토큰(`Zone:Read`, `Analytics:Read`) | 엣지 트래픽, 캐시 적중률, 4xx/5xx 오류 경로, 검증된 AI 크롤러 및 에이전트 히트 | 6시간마다 동기화. Free 요금제는 24시간 크롤러 / 30일 엣지를 영구 아카이브, 유료 요금제는 최대 365일 엣지 + 7일 크롤러 백필 |
| [Google Analytics 4](#google-analytics-4) | Google OAuth(`analytics.readonly`, `openid`, `email`) | 과거 방문자, 페이지뷰, 유입 경로, 국가, 기기, 랜딩 페이지 | 기준일 자동 감지로 원클릭 가져오기(실시간 A7s 데이터와 중복 집계되지 않음) |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | 검증된 웹훅 + 라이브 API 키(Waffo는 시크릿 불필요 RSA 지원, Waffo 및 Dodo는 웹훅 자동 등록) | 순매출, 신규 대 갱신 매출, 환불, 유입 경로별 매출 귀속 | 실시간 웹훅 + 실시간 전송 검사기 + 365일 백필 및 6시간 주기 대조 동기화 |

> **AI 에이전트용 안내:** 이 페이지는 `https://a7s.ai/docs/integrations.md`에서 순수 Markdown으로도 제공되며 `https://a7s.ai/llms.txt`에 색인되어 있습니다. A7s 앱 안의 `/settings/integrations` 페이지에서도 워크스페이스의 실제 사이트 도메인과 설정 URL이 미리 채워진 **Copy Agent Prompt** 상자를 이용할 수 있습니다.

## AI 에이전트로 자동 연동하기

**Claude Code(Chrome DevTools / 브라우저 MCP 포함)**, **OpenClaw**, **Antigravity**, **Codex** 등 브라우저를 조작할 수 있는 AI 에이전트를 사용 중이라면 프롬프트 하나로 전체 설정을 맡길 수 있습니다. 아래 프롬프트를 복사해 에이전트에 붙여 넣고, 브라우저가 로그인이나 2단계 인증(2FA)을 요청할 때만 직접 진행하세요.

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

Google Search Console을 연동하면 자연 검색 클릭수, 노출수, 평균 CTR, 평균 순위, 상위 검색어, 상위 랜딩 페이지, 그리고 4가지 SEO 기회 레이더(**높은 노출 / 낮은 CTR**, **빠른 성과**, **하락 중인 검색어**, **키워드 중복 경쟁**)가 각 사이트 대시보드에 바로 표시됩니다.

### 수동 설정

1. `/settings/integrations`(또는 특정 사이트의 **설정 → Google Search Console**: `/dashboard/sites/<siteId>/settings#gsc`)를 엽니다.
2. **Google Search Console 연결**을 클릭합니다.
3. 인증된 Search Console 속성을 소유한 Google 계정을 선택하고 읽기 전용 범위(`https://www.googleapis.com/auth/webmasters.readonly`와 연결된 Google 계정을 식별·표시하기 위한 `openid`, `email`만 요청하며 Search Console 쓰기 또는 관리 권한은 요청하지 않음)를 승인합니다.
4. A7s로 돌아오면 워크스페이스 내 일치하는 모든 사이트(**별칭 도메인**이 설정된 사이트 포함)가 자동으로 연결되어 즉시 동기화를 시작합니다.
5. 다른 Google 계정에 속한 사이트가 있다면 **다른 Google 계정 연결**을 클릭하세요. **미추가 사이트 가져오기**를 펼쳐 인증된 Search Console 속성에서 바로 A7s 사이트를 생성할 수도 있습니다.

### 기간 필터 및 백필

- **Google 24–48시간 지연:** Google Search Console은 당일 검색 데이터를 바로 공개하지 않습니다. 대시보드에서 **오늘**을 선택하면 보통 Search Console 행이 아직 표시되지 않으므로 **최근 7일**, **최근 30일** 또는 더 긴 기간으로 전환하세요.
- **16개월 자동 백필:** 처음 연결하면 수 초 만에 최근 30일 데이터를 가져오고, 이어서 2–3분 동안 백그라운드에서 나머지 기록(Google의 16개월 보관 기간까지)을 자동으로 백필합니다.
- **지속적인 동기화:** 연결된 사이트는 매일 자동으로 갱신되며, 언제든 **지금 동기화**를 눌러 바로 갱신할 수 있습니다.

## Cloudflare

Cloudflare를 연동하면 JavaScript를 실행하지 않는 트래픽까지 엣지 수준에서 파악할 수 있습니다. 검증된 AI 크롤러(`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended` 등), 검색 엔진 봇, 캐시 적중률, 대역폭, `4xx`/`5xx` 오류 경로를 확인할 수 있습니다.

### 수동 설정

1. `/settings/integrations`에서 **Cloudflare** 섹션으로 이동하거나 사이트의 **설정 → Cloudflare**(`/dashboard/sites/<siteId>/settings#cloudflare`)를 엽니다.
2. **읽기 전용 토큰 생성**을 클릭하면 모든 영역에 대해 정확히 두 가지 읽기 전용 권한(`Zone:Read`, `Zone Analytics:Read`)만 미리 채워진 Cloudflare 공식 템플릿이 열립니다.
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s는 DNS 레코드, 방화벽 규칙, Workers 또는 어떤 영역 설정도 수정할 수 없습니다.
3. Cloudflare에서 **Continue to summary** → **Create Token** → **Copy**를 차례로 클릭합니다.
4. 토큰을 A7s에 붙여 넣고 **토큰 연결**을 클릭하면 워크스페이스 내 일치하는 사이트가 자동으로 연결되고 첫 동기화가 즉시 시작됩니다.
5. **여러 Cloudflare 계정:** 사이트의 도메인이 다른 Cloudflare 계정에 있다면 해당 사이트의 **설정 → Cloudflare**(`#cloudflare`)에서 추가 읽기 전용 토큰을 직접 붙여 넣으세요. A7s는 워크스페이스당 여러 Cloudflare 토큰을 지원합니다.

### 기간 범위 및 Cloudflare 요금제 한도

- **Free 영역:** Cloudflare의 GraphQL API는 Free 요금제에서 **24시간**의 적응형 크롤러·오류 로그와 **30일**의 일별 엣지 집계만 보관합니다. A7s는 6시간마다 스냅샷을 떠서 모든 데이터를 ClickHouse에 영구 아카이브하므로, 연결한 날부터 장기 기록이 끊기지 않고 계속 쌓입니다.
- **Pro / Business / Enterprise 영역:** 연결 시 최대 **365일**의 엣지 트래픽과 최대 **7일**의 적응형 AI 크롤러 및 `4xx`/`5xx` 경로 세부 내역을 자동으로 백필하고, 이후에도 6시간마다 계속 아카이브합니다.

## Google Analytics 4

Google Analytics 4의 과거 트래픽을 가져오면 장기 추세 차트에서 수년간의 이전 데이터와 A7s의 실시간 데이터를 함께 볼 수 있습니다.

### 수동 설정

1. `/settings/integrations#ga4`를 열고 **Google Analytics 연결**을 클릭합니다(읽기 전용 범위 `https://www.googleapis.com/auth/analytics.readonly`와 연결된 Google 계정을 식별·표시하기 위한 `openid`, `email`만 요청하며 GA4 쓰기 또는 관리 권한은 요청하지 않습니다).
2. 데이터를 가져올 사이트의 `/dashboard/sites/<siteId>/settings#ga4-import`를 엽니다.
3. 자동으로 매칭된 GA4 속성을 확인합니다(A7s는 기본 도메인과 설정된 **별칭 도메인**을 모두 확인합니다).
4. 날짜 범위와 **지정일 이후 건너뛰기**를 확인합니다.
   - A7s는 해당 사이트에서 네이티브 트래커 데이터가 처음 기록된 날짜를 자동으로 감지해 **지정일 이후 건너뛰기**에 기준일로 미리 채우고, 그 직전 2년을 기본 가져오기 범위로 설정합니다.
   - 기준일 및 그 이후 날짜는 건너뛰므로 A7s의 실시간 지표와 중복 집계되지 않습니다.
5. **GA4 기록 가져오기**를 클릭합니다. 가져오기는 멱등하게 동작하므로 같은 기간을 다시 실행해도 기존 GA4 행만 교체되며 수치가 중복되지 않습니다.

사이트 코드에서 `gtag.js`를 A7s 스크립트로 교체하려면 [Google Analytics 4에서 이전하기](/ko/docs/migrate/google-analytics)를 따르세요. Plausible에서 이전하는 경우 원클릭 `.zip` 기록 가져오기와 AI 에이전트 원스톱 이전 프롬프트가 포함된 [Plausible에서 이전하기](/ko/docs/migrate/plausible)를 참고하세요.

## Waffo, Stripe, Creem, Dodo Payments

결제 제공업체를 직접 연동하면 별도의 서버 웹훅 코드를 작성하지 않아도 A7s가 검증된 결제, 구독 갱신, 환불을 자동으로 기록합니다. 모든 커넥터는 **365일 과거 데이터 백필**, **6시간 주기 자동 대조**, **테스트 모드 키 보호**, 그리고 사이트 설정의 **실시간 웹훅 전송 검사기**를 지원합니다.

### Waffo Pancake 빠른 설정(권장)

Waffo Pancake은 두 가지 설정 방식을 지원합니다.

- **방법 1 · 워크스페이스 멀티 스토어 동기화(웹훅 자동 등록 + 365일 백필):**
  1. `/settings/integrations#payments`를 열고 **Waffo 계정 추가**를 클릭합니다.
  2. **Merchant ID**(`MER_…`)와 **프로덕션 API 프라이빗 키(Production API Private Key)**를 입력합니다(저장 시 AES-256-GCM으로 암호화되며, 읽기 전용 GraphQL 백필과 웹훅 등록에만 사용됩니다).
  3. A7s가 해당 머천트 아래의 모든 스토어를 자동으로 찾아 워크스페이스 사이트와 매칭하고, 프로덕션 웹훅을 자동 등록한 뒤 최대 **365일**의 성공 결제(`periodNumber` 기준으로 신규와 갱신을 정확히 구분)와 환불을 백필하며 6시간마다 대조 동기화를 실행합니다.
- **방법 2 · 시크릿 없는 웹훅 전용 모드(프라이빗 키 불필요):**
  1. 사이트의 `/dashboard/sites/<siteId>/settings#payments`를 열고 **Waffo** 탭으로 이동합니다.
  2. **Waffo 웹훅 활성화(시크릿 불필요)**를 클릭합니다. A7s는 Waffo의 공식 프로덕션 RSA 공개 키로 `X-Waffo-Signature: t=...,v1=...` 서명을 자동 검증합니다.
  3. 생성된 URL을 Waffo Store Webhooks에 붙여 넣고 `order.completed`, `subscription.payment_succeeded`, `refund.succeeded`를 선택합니다.

### Dodo Payments 빠른 설정(웹훅 자동 등록 + 365일 백필)

1. `/dashboard/sites/<siteId>/settings#payments`를 열고 **Dodo Payments**를 선택합니다.
2. Dodo Payments 대시보드 → **Developer → API Keys**에서 복사한 **Live API Key**를 붙여 넣고 **저장 및 연결**을 클릭합니다.
3. A7s가 Dodo Payments에 `payment.succeeded` 및 `refund.succeeded`용 웹훅 엔드포인트를 자동 등록하고, **Standard Webhooks** 서명 시크릿(`whsec_…`)을 가져와 암호화해 저장한 뒤 **365일 과거 데이터 백필**과 6시간 주기 대조 동기화를 시작합니다.
4. *(선택 사항: 웹훅 전용 모드)* **웹훅 URL 생성**을 클릭해 Dodo Payments에 `payment.succeeded` 및 `refund.succeeded` 이벤트로 등록한 뒤, `whsec_…` 서명 시크릿을 A7s에 붙여 넣습니다.

### Stripe 및 Creem 설정

1. 사이트의 **설정 → 결제 매출**(`/dashboard/sites/<siteId>/settings#payments`)을 엽니다.
2. **Stripe** 또는 **Creem**을 선택합니다.
3. 즉시 **365일 과거 데이터 백필** 및 6시간 주기 대조 동기화를 시작하려면 **Live API Key**를 붙여 넣으세요(Stripe는 아래의 읽기 전용 제한 키 템플릿 링크를 사용할 수 있으며, 키에 `webhook_write` 권한도 포함되어 있으면 A7s가 웹훅 엔드포인트 등록과 서명 시크릿 저장까지 자동으로 처리합니다).
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. 실시간 웹훅을 설정할 때(자동 등록되지 않은 경우) 사이트 전용 웹훅 URL을 복사합니다.
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   결제사 대시보드에 아래 표의 이벤트와 함께 URL을 등록하고 서명 시크릿을 A7s에 저장하세요.

| 결제사 | 구독할 이벤트 | 서명 검증 | API 백필 |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **별도 설정 불필요**(공식 RSA 공개 키 내장) | 365일 + 6시간 자동 동기화(워크스페이스 연동 허브에서 웹훅 자동 등록) |
| **Stripe** | `charge.succeeded`, `charge.refunded` | 웹훅 서명 시크릿(`whsec_…`) | 365일 + 6시간 자동 동기화(라이브 제한 키 사용) |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | 웹훅 서명 시크릿(`whsec_…`, `creem-signature`) | 365일 + 6시간 자동 동기화(라이브 API 키 사용) |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks(`whsec_…`, API 키 저장 시 자동 저장) | 365일 + 6시간 자동 동기화(라이브 API 키로 웹훅 자동 등록) |

> **Stripe 팁:** `charge.succeeded`와 `charge.refunded` 이벤트만 구독하세요. 일치하는 인보이스·Checkout 데이터와 권한이 있는 경우, 읽기 전용 제한 API 키(Restricted Key)를 등록하면 구독 갱신 판별 보조와 결제 귀속 보완도 함께 지원됩니다(환불은 Charge/Refund 메타데이터를 직접 읽습니다).

5. 커넥터 설정 바로 아래의 **최근 웹훅 전송 내역** 검사기에서 실시간 서명 검증 상태, 기록된 금액, 귀속 적중 여부를 바로 확인할 수 있습니다.

### 유입 경로로 매출 귀속하기

결제를 시작할 때 브라우저에서 방문자 ID를 한 번만 읽으세요. 반환된 필드를 기존 결제 메타데이터에 추가하고 바로 결제를 진행하세요.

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

맞춤 서버 측 결제 이벤트나 브라우저 측 매출 호출 방법은 [매출](/ko/docs/revenue)을 참고하세요.

## 문제 해결

- **"오늘"에서 Search Console이 비어 있음:** Google은 Search Console 지표를 24–48시간 지연해 공개합니다. 대시보드 기간을 **최근 7일** 또는 **최근 30일**로 전환하세요(빈 상태 화면에서도 원클릭 기간 전환 버튼을 제공합니다).
- **Cloudflare Free에서 최근 며칠만 표시됨:** Cloudflare Free 등급은 엣지에서 24시간의 적응형 크롤러 로그만 보관합니다. 연동을 유지하면 A7s가 6시간마다 아카이브하므로 연결한 날부터 기록이 영구적으로 쌓입니다.
- **사이트 도메인이 자동으로 매칭되지 않음:** 사이트의 **설정 → 일반 → 별칭 도메인**에 이전 도메인이나 보조 도메인을 추가하거나, 드롭다운에서 속성 또는 영역을 직접 선택하세요.
- **액세스 권한 철회:** `/settings/integrations`에서 언제든 사이트 연결을 해제하거나 계정을 끊을 수 있으며(A7s에 저장된 자격 증명은 즉시 삭제됩니다), Google 계정 보안 설정에서 OAuth 권한을 철회하거나 Cloudflare 및 Stripe에서 API 토큰을 삭제할 수도 있습니다.
