---
title: SEO 및 AI 그로스 인텔리전스
description: AI 크롤러 준비 상태를 점검하고 Core Web Vitals와 Copy Fix Prompt를 포함한 비동기 Live Lighthouse 감사를 실행하며 읽기 전용 데모를 체험하세요.
---

**A7s Analytics**의 모든 사이트는 상단 바에 두 가지 작업 모드를 제공합니다. 실시간 트래픽·방문자 여정·퍼널·매출을 보는 **Analytics**와 기술적 크롤링 적합성·검색 순위·AI 가시성·페이지 속도를 다루는 **SEO & AI**입니다.

로그인 전에 전체 흐름을 살펴보려면 `demo.a7s.ai`용 읽기 전용 [SEO & AI 데모](/ko/share/demo/seo-ai)를 열어 보세요.

## SEO & AI 6개 모듈

사이트 상단 바에서 **SEO & AI**로 전환하거나 옆 드롭다운 메뉴를 열어 원하는 모듈로 바로 이동할 수 있습니다. A7s는 사이트별로 마지막에 열었던 SEO & AI 하위 페이지를 기억합니다.

| 모듈 | 경로 | 주요 기능 |
| --- | --- | --- |
| **AI Visibility** | `.../ai-visibility` | 브랜드 언급률, 인용 비중, 주요 AI 엔진별 가시성 추적. |
| **Keywords & SEO** | `.../seo` | 키워드 리서치, 실시간 SERP 확인, 경쟁 도메인 스냅샷, 백링크 프로필. |
| **Rank Tracking** | `.../rank-tracking` | 일일·수동 Google 검색 순위 및 AI Overview 모니터링. |
| **AEO & Speed** | `.../audit` | AI 크롤러 허용 규칙(`robots.txt`), `/llms.txt`, JSON-LD, **Live Lighthouse** 및 Core Web Vitals, IndexNow. |
| **Reports & Memory** | `.../reports` | 지속적인 사이트 컨텍스트 메모리 및 공유 가능한 HTML 리포트. |
| **Copilot** | `.../chat` | 애널리틱스, Search Console, Cloudflare, SEO 도구를 통합 활용하는 전체 화면 AI 어시스턴트. |

## 빠른 탐색과 바로가기

대시보드 여러 위치에서 **AEO & Speed**와 **Live Lighthouse**로 즉시 이동할 수 있습니다.

- **상단 모드 전환기 및 메뉴**: **SEO & AI**를 클릭하면 마지막 하위 페이지가 열리고, 메뉴에서는 6개 모듈과 고정된 **Live Lighthouse Audit** 바로가기(`.../audit#lighthouse`)를 선택할 수 있습니다.
- **명령 팔레트(`⌘K`)**: `lighthouse`, `speed`, `aeo`, `cwv`, `rank tracking` 등을 검색해 바로 이동할 수 있습니다.
- **AEO & Speed 섹션 앵커**: `#ai-bots`(**AI Crawlers**), `#lighthouse`(**Live Lighthouse**), `#findings`(**Findings**), `#indexnow`(**IndexNow & GSC**)로 직접 이동합니다.
- **상황별 링크**: **Sites** 목록, 첫 이벤트 대기 화면, **AI Traffic** 및 **Cloudflare** 패널, **Copilot**의 Lighthouse 결과 카드에서 바로 열 수 있습니다.

## 비동기 Live Lighthouse 감사

**AEO & Speed → Live Lighthouse**(`#lighthouse`)에서 사이트의 공개 URL을 **Mobile** 또는 **Desktop** 모드로 감사할 수 있습니다.

### 백그라운드 실행과 결과 저장

- **비동기 폴링**: 감사를 시작하면 백그라운드 작업으로 실행되며 2.5초 간격으로 상태를 확인합니다(클라이언트 최대 약 2.5분 폴링, 느린 페이지 대상 업스트림 제한 130초). 다른 탭으로 이동해도 진행 중인 감사가 취소되지 않습니다.
- **사이트별 영구 저장**: 완료된 결과는 사이트에 저장되어 새로고침하거나 나중에 돌아와도 최근 Mobile/Desktop 점수, Core Web Vitals, 문제 목록, 측정 시각을 바로 확인할 수 있습니다.

### 크레딧, 24시간 캐시 및 권한

- **무료 기술 점검**: 기본 AEO 크롤링(`robots.txt`, `/llms.txt`, 구조화 데이터, 기술 상태 점검)과 IndexNow 제출은 **0 크레딧**입니다.
- **Live Lighthouse 비용**: 신규 Live Lighthouse 감사는 **4 크레딧**을 사용합니다.
- **24시간 웜 캐시**: 같은 워크스페이스에서 **24시간 이내**에 동일한 URL과 전략을 다시 검사하면 캐시가 적용되어 **0 크레딧**으로 결과를 반환합니다.
- **실패·시간 초과 시 미차감**: 대상 페이지 시간 초과, 자동 검사 차단 또는 외부 감사 서비스의 일시적 혼잡·장애 시 **크레딧이 차감되지 않습니다**.
- **읽기 전용 멤버**: Viewer 권한 멤버는 저장된 결과 조회와 Fix Prompt 복사가 가능하지만 크레딧이 소모되는 감사 실행이나 추적 설정 변경은 할 수 없습니다. 요금제별 월간 크레딧 한도는 [요금제와 한도](/ko/docs/plans-and-limits)를 참고하세요.

## Core Web Vitals 및 실행 가능한 문제 목록

상세 Live Lighthouse 결과에는 다음이 표시됩니다.

- **카테고리 점수**: Performance, Accessibility, Best Practices, SEO(0–100).
- **Core Web Vitals 스트립**(**Good**, **Needs improvement**, **Poor** 등급 포함):
  - **LCP**: Good `<= 2.5s`, Needs improvement `<= 4.0s`
  - **FCP**: Good `<= 1.8s`, Needs improvement `<= 3.0s`
  - **CLS**: Good `<= 0.10`, Needs improvement `<= 0.25`
  - **TBT**: Good `<= 200 ms`, Needs improvement `<= 600 ms`
  - **Speed Index**: Good `<= 3.4s`, Needs improvement `<= 5.8s`
- **우선순위 문제 목록**: 실패한 감사를 심각도(**Critical**, **Warning**)별로 정리해 예상 절감 시간(ms/s), 절감 용량(KB/MB), 영향 리소스 근거와 함께 보여줍니다.

## Copy Fix Prompt 워크플로

Lighthouse 진단 결과를 코딩 에이전트의 코드 수정으로 바로 연결하세요.

1. **AEO & Speed**에서 **Live Lighthouse**를 실행하거나 저장된 결과를 엽니다.
2. **Copy Fix Prompt**로 우선순위 문제 전체에 대한 구조화 프롬프트를 복사하거나, **Preview**로 미리 보거나, 각 항목에서 개별 문제용 프롬프트를 복사합니다.
3. **Claude Code**, **Codex** 또는 **Cursor**에 붙여 넣어 저장소에서 근본 원인을 찾고 최소 범위로 수정합니다.
4. 배포 후 캐시가 만료된 뒤(또는 다른 경로에서) 다시 검사해 점수와 Core Web Vitals 개선을 확인합니다.

[MCP 서버](/ko/docs/mcp)의 `run_page_lighthouse` 도구로 에이전트에서 직접 실행할 수도 있습니다(`intelligence:spend` 권한 필요, 4 크레딧, 24시간 워크스페이스 캐시 적중 시 0 크레딧).

## 로그인 없는 공식 읽기 전용 데모

공식 공개 데모(`/ko/share/demo`)에는 [/ko/share/demo/seo-ai](/ko/share/demo/seo-ai) 경로의 읽기 전용 **SEO & AI 쇼케이스**가 포함되어 있습니다.

- `?tab=ai-visibility`, `?tab=seo`, `?tab=rank-tracking`, `?tab=audit`, `?tab=reports`, `?tab=chat`(및 `audit` 탭의 `#lighthouse`)으로 6개 모듈을 모두 탐색할 수 있습니다.
- `demo.a7s.ai` 샘플 데이터 열람, 탭 전환, Lighthouse Fix Prompt 복사는 로그인 없이 자유롭게 동작하며 실시간 검사·키워드 추적·메모리 저장·Copilot 전송 시 로그인 안내가 표시됩니다.
- 이 쇼케이스는 공식 `/share/demo`에만 제공되며 고객 공유 링크에는 표시되지 않고 `/share/demo/seo-ai`의 `?embed=true` 임베드는 비활성화되어 있습니다.

## 관련 문서

- [연동](/ko/docs/integrations): Google Search Console과 Cloudflare를 연결해 오가닉 클릭과 엣지 크롤러 데이터를 SEO & AI에 연동합니다.
- [MCP 서버 및 Ask AI](/ko/docs/mcp): `get_aeo_audit`, `run_aeo_audit`, `run_page_lighthouse`를 포함한 46개 네이티브 도구를 에이전트에서 호출합니다.
- [요금제와 한도](/ko/docs/plans-and-limits): 요금제별 월간 SEO & AI 크레딧 제공량.
