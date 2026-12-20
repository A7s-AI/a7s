---
title: 피드백 및 지원
description: 버그 제보, 기능 제안, 문서 개선 방법과 이메일 문의 기준을 안내합니다.
---

A7s의 공식 문서(8개 언어 전체)와 공개 이슈 트래커는 GitHub 공개 저장소 [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s)에서 관리합니다.

제품 버그, 기능 제안, 문서 오류 수정은 GitHub에 올려 주시는 것이 가장 빠르며, 다른 사용자도 기존 논의를 검색하고 진행 상황을 함께 확인할 수 있습니다. 계정·결제·보안처럼 비공개 처리가 필요한 문의는 이메일로 보내 주세요.

| 필요한 작업 | 이용 경로 |
| --- | --- |
| 대시보드, 스크립트, API, MCP 버그 제보 | [버그 제보 작성](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| 새 기능, 연동, MCP 도구 제안 | [기능 제안 작성](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| 오타 수정, 스크린샷/영상 추가, 번역 개선 | [문서 이슈 작성](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) 또는 Pull Request |
| 계정, 결제 및 환불, 개인정보, 보안 취약점 | [support@a7s.ai](mailto:support@a7s.ai)로 이메일 문의 |

## GitHub에서 버그 제보 및 기능 제안하기

[이슈 템플릿 선택 페이지](https://github.com/A7s-AI/a7s/issues/new/choose)에서 시작하거나 먼저 [기존 이슈](https://github.com/A7s-AI/a7s/issues)를 검색해 보세요. **영어** 또는 **중국어**로 작성하실 수 있습니다.

- **버그 제보**: `a7s.ai` 페이지에서 **버그 제보**를 클릭하면 현재 배포된 버전이 자동으로 채워집니다. GitHub에서 직접 열면서 버전 칸을 비워 두어도 [`https://a7s.ai/api/version`](https://a7s.ai/api/version) 기준으로 자동 입력됩니다. 재현 단계, 해당 영역, 브라우저나 AI 에이전트 환경을 함께 적어 주시면 훨씬 빠르게 해결할 수 있습니다.
- **기능 제안**: 해결하고 싶은 측정·자동화 시나리오(새로운 결제 연동, 마이그레이션 도구, 리포트 항목, MCP 기능 등)를 알려 주세요.

## GitHub에서 문서 개선하기

`a7s.ai/ko/docs`의 모든 페이지(에이전트용 `.md` 엔드포인트, 스크린샷, 안내 영상 포함)는 `A7s-AI/a7s` 저장소의 [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) 디렉터리에서 그대로 동기화됩니다.

- 각 문서 상단이나 하단의 **GitHub에서 편집**을 누르면 현재 보고 있는 언어 파일(영어 `docs/<slug>.md`, 한국어 `docs/<slug>.ko.md`)로 바로 이동합니다.
- 이미지(`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.avif`)와 짧은 영상(`.mp4`, `.webm`, 최대 50 MB)은 `docs/media/`에 넣고 상대 경로로 참조합니다.
- Pull Request를 올리기 전 로컬에서 `node scripts/validate-docs.mjs`로 검증할 수 있습니다. 자세한 규칙은 [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md)를 참고하세요.

## 변경 이력 및 배포 버전

- **릴리스 노트**: [CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md)에서 모든 공개 릴리스 변경 사항을 확인할 수 있습니다.
- **실시간 버전 엔드포인트**: [`https://a7s.ai/api/version`](https://a7s.ai/api/version)에서 인증 없이 현재 운영 버전을 조회할 수 있습니다.

## 이메일 지원 및 보안 주의사항

비공개 확인이 필요한 내용은 [support@a7s.ai](mailto:support@a7s.ai)로 보내 주세요.

- 결제 문의, 영수증, 첫 결제 후 14일 이내 전액 환불([요금제와 한도](/ko/docs/plans-and-limits) 참고)
- 워크스페이스 소유권 이전, 계정 복구 또는 데이터 삭제 요청
- 보안 취약점 제보나 민감한 데이터가 포함된 문의

> **보안 주의:** 공개 GitHub 이슈나 Pull Request에는 서버 시크릿 키(`a7s_sk_...`), 워크스페이스 API 키(`a7s_...`), OAuth 토큰, 웹훅 서명 비밀키, 비공개 공유 토큰(`#auth=a7s_share_...`)을 절대 붙여 넣지 마세요.
