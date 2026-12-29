---
title: Plausible
description: Plausible(클라우드 또는 자체 호스팅 CE)에서 A7s로 스크립트, 맞춤 이벤트, 매출, 전체 과거 데이터를 한 번에 이전할 수 있는 사람과 AI 에이전트용 완전 가이드입니다.
---

A7s는 Plausible(Plausible Cloud와 자체 호스팅 Plausible CE 모두)에서 바로 업그레이드할 수 있도록 설계되었습니다. 깔끔한 단일 화면 대시보드를 유지하고 기존 `plausible-event-name=` 및 `plausible-event-prop-*=` CSS 클래스를 HTML 수정 없이 그대로 유지하면서, Plausible `.zip` 아카이브를 원클릭으로 가져오고 AI 크롤러·에이전트 추적, 서버 측 매출 귀속, MCP/API 액세스를 얻을 수 있습니다.

> **AI 에이전트용 안내:** 이 페이지는 `https://a7s.ai/docs/migrate/plausible.md`에서 순수 Markdown으로도 제공되며 `https://a7s.ai/llms.txt`에 색인되어 있습니다. A7s 앱 안에서는 `/settings/integrations`(**Plausible에서 이전** 탭)와 각 사이트의 `/dashboard/sites/<siteId>/settings#import-history` 카드 모두에서 사이트 키와 가져오기 URL이 미리 채워진 원클릭 **Copy Plausible migration prompt**를 제공합니다.

**Plausible이 헤드리스 브라우저를 방문자로 집계할 수 있나요?** 자동화, 네트워크 및 트래픽 패턴 검사를 통과하면 집계될 수 있습니다. A7s도 놓칠 수 있습니다. 트래픽 품질에서 입력이 있는 방문을 선별하고 조용히 읽는 사람을 유지하며 의심 방문을 검토할 수 있습니다. 입력만으로 실제 사람임을 증명할 수 없습니다. [트래픽 품질](/ko/docs/traffic-quality) · [Plausible](https://plausible.io/docs/bot-traffic-filtering)

## 기능 및 API 매핑

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js">` |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })` (또는 `/api/collect`를 통한 검증된 서버 측 전송) |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **기본 네이티브 지원** — `a7s-privacy.js`가 `plausible-event-name=`과 `plausible-event-prop-*=`을 모두 자동으로 읽습니다 |
| `script.outbound-links.file-downloads.js` | `<script>` 태그에 `data-outbound-links` 및/또는 `data-file-downloads` 추가 |
| `script.hash.js` / 폼 제출 / 스크롤 깊이 | `data-hash-routing`, `data-form-submissions`, `data-scroll-depth` 추가 |
| Plausible 설정에서 수동으로 구성하는 목표 | 별도 설정 불필요 — 모든 맞춤 이벤트가 이름과 속성별로 자동 색인됩니다 |
| Plausible 내보내기 CSV `.zip` 아카이브 | **사이트 설정 → 기록 가져오기**(`#import-history`)에서 원클릭 `.zip` 가져오기(`custom_events` 포함 8개 테이블) |

> **병행 추적 이탈률 참고:** `data-outbound-links` / `data-file-downloads` / `data-form-submissions`는 현재 Plausible 스크립트에서 이미 사용 중인 경우에만 켜세요. 그렇지 않으면 추가 상호작용 이벤트로 인해 A7s 이탈률이 Plausible보다 낮게 표시됩니다. 수동적인 `data-scroll-depth` 하트비트는 이탈률에 영향을 주지 않습니다.

Plausible은 브라우저에 아무것도 저장하지 않습니다(매일 해시 초기화). A7s는 기본적으로 퍼스트파티 무작위 ID를 사용해 여러 날에 걸친 재방문자를 중복 제거하며, Plausible의 일일 초기화 방문자 방식을 원한다면 [쿠키리스 모드](/ko/docs/privacy-options)를 켜세요.

---

## 방법 1 · AI 에이전트로 원스톱 이전하기(브라우저 + 코드)

**Claude Code(Chrome DevTools / 브라우저 MCP 포함)**, **OpenClaw**, **Antigravity** 또는 **Codex**를 사용 중이라면 아래 프롬프트 하나만 붙여 넣어 브라우저에서 Plausible `.zip` 과거 데이터를 내보내고 가져오는 작업**과** 코드베이스에 A7s 병행 추적을 추가하는 작업을 **모두** 자동화할 수 있습니다. 이미 사이트를 생성했다면 `SITE_KEY`를 바꾸세요(아직 만들지 않았다면 에이전트가 A7s에서 생성하게 할 수도 있습니다).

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
   Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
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

## 방법 2 · 수동으로 과거 데이터 가져오기

### 웹 업로드(권장, CSV당 최대 15 MB)

1. Plausible(Cloud 또는 자체 호스팅 CE)에서 **Site Settings → Imports & Exports → Export**를 열고 **Download**(또는 **Prepare download**)를 클릭합니다. Plausible은 `example_com_20261209.zip`과 같은 단일 아카이브를 내보냅니다.
2. A7s에서 사이트를 열고 **설정 → 기록 가져오기(Plausible ZIP / CSV)**(`/dashboard/sites/<siteId>/settings#import-history`)로 이동합니다.
3. **기준일 자동 보호:** A7s가 이미 이 사이트의 실시간 이벤트를 수신했다면 전환일 중복 집계를 방지하기 위해 사이트의 첫 실시간 수집 날짜(사이트 현지 날짜)가 **지정일 이후 건너뛰기**에 자동으로 채워집니다.
4. **ZIP 또는 CSV 선택**을 클릭하고 다운로드한 `.zip` 아카이브를 그대로 선택합니다(수동 압축 해제는 필요 없습니다).
5. A7s가 지원하는 8개 테이블을 모두 자동으로 풀어 일별 과거 요약 데이터로 가져옵니다.
   - `imported_visitors_*.csv` → 일별 방문자 및 페이지뷰
   - `imported_pages_*.csv` → 상위 페이지
   - `imported_sources_*.csv` → 유입 경로(`Direct / None` → `Direct`)
   - `imported_locations_*.csv` → 국가(ISO-2)
   - `imported_devices_*.csv` → 기기(`Laptop` → `desktop`)
   - `imported_browsers_*.csv` → 브라우저
   - `imported_operating_systems_*.csv` → 운영체제
   - `imported_custom_events_*.csv` → 맞춤 이벤트 / 목표
   *(보조 파일인 `imported_entry_pages`, `imported_exit_pages`, `imported_custom_props`는 안전하게 건너뜁니다.)*
6. **가져오기**를 클릭하면 가져온 기록이 최근 7일 / 30일 / 12개월 / 전체 기간 보기에 즉시 표시됩니다. CSV 가져오기는 **추가 전용(append-only)** 방식으로 동작하며 기존 `(날짜, 차원, 키)` 행을 자동으로 건너뜁니다(기존 행을 중복 집계하거나 덮어쓰지 않습니다. 이미 가져온 특정 테이블이나 기간의 CSV 기록을 교체해야 한다면 수정된 CSV를 그대로 재업로드하지 말고 `support@a7s.ai`로 문의해 주세요).

### 초대용량 Plausible 내보내기(CSV당 15 MB 또는 150,000행 초과)

브라우저 업로드는 CSV 파일당 최대 **15 MB**, **150,000행**까지 지원합니다. 개별 CSV가 이 제한을 초과하면 기간별(예: 연도별 또는 분기별, 각 파일에 헤더 행 유지)로 분할해 순서대로 업로드하세요. 추가 전용 행 단위 중복 제거로 중복 없이 안전하게 병합됩니다. 수백만 행 규모라 직접 분할하기 어렵다면 `support@a7s.ai`로 연락해 주시면 대량 가져오기를 도와드립니다.

---

## 3단계 · MCP 또는 API로 병행 추적 자동 검증하기

A7s의 **설정**에서 키와 OAuth 연결을 관리하세요.

- **API 키**: `/settings/apikeys`(`a7s_k_…` 키 생성/철회 및 빠른 MCP 복사 명령). [API](/ko/docs/api)를 참고하세요.
- **연결된 앱(MCP)**: `/settings/connected-apps`(Claude Code, Antigravity, ChatGPT용 OAuth 세션). [MCP 서버](/ko/docs/mcp)를 참고하세요.

`https://a7s.ai/mcp`에 연결한 뒤 두 도구를 최소 하루 전체(3~7일이면 더 좋음) 동안 함께 실행하세요. 그런 다음 아래 검증 프롬프트를 에이전트에 붙여 넣으세요.

```text
Using the A7s MCP server, check my A7s setup against the Plausible numbers I paste below.

Scope: use only full days that have ended and on which both tools ran from start to finish, with the same dates and the same timezone in both. In A7s, read the Humans view (lens "human").

1. Pageviews first: compare the total and the top 10 pages by pageviews. Look for a cause only where they differ by more than 5%.
2. Custom events: compare how many times each event name was recorded (in Plausible, total conversions, not unique ones). Look into every event that is missing in one tool or differs by more than 5%. In A7s, get_breakdown gives visitors per event; for the number of times, use get_timeseries with metric "events" and a filter on that event name.
3. Visitors: show both numbers without a threshold. Fewer visitors in A7s is normal: Plausible recognizes a visitor by a hash of the IP address and user agent that changes every day, so a person who changes networks or returns on another day counts again. A7s counts each browser once in the whole range, unless cookieless mode is on.
4. Visits, bounce rate and visit duration: show them without a threshold too. They also depend on how each tool recognizes a visitor.

If A7s is lower in 1 or 2, check first: pages without the A7s tag, a domain or alias missing from the site settings, a7s_ignore set in my own browser, different timezones.
If A7s is higher in 1 or 2, check first: content blockers that stop Plausible, bots that only one of the tools recognizes.
Where the numbers are small, a few views can exceed 5%; say so instead of reporting a fault.

Plausible numbers:
```

**A7s의 방문자 수가 더 적은 것은 정상입니다.** Plausible은 매일 바뀌는 해시로 방문자를 식별하므로, 네트워크를 바꾸거나 다른 날 다시 온 사람은 한 번 더 집계됩니다. A7s는 브라우저에 무작위 ID를 저장하고 전체 기간 동안 브라우저마다 한 번만 셉니다. 설치 확인에는 페이지뷰를 사용하고, 자세한 이유는 [방문자 수가 Plausible과 다른 이유](/ko/docs/comparing-numbers#plausible)를 참고하세요.
