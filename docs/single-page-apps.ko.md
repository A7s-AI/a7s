---
title: 싱글 페이지 앱
description: 라우트 변경은 자동으로 집계됩니다. 주요 프레임워크에서 태그를 넣을 위치를 안내합니다.
---

스크립트는 첫 페이지 로드와, 그 뒤 History API로 일어나는 모든 경로 변경을 집계합니다. 라우터의 페이지 이동(`history.pushState`)과 브라우저의 뒤로 가기, 앞으로 가기 버튼이 여기에 해당합니다. 라우트가 바뀔 때 따로 호출할 필요가 없고, 호출해서도 안 됩니다. 직접 보낸 페이지뷰는 두 번 집계됩니다.

쿼리 매개변수만 바뀌면 집계되지 않습니다. `/#/settings` 같은 해시 경로에는 `data-hash-routing`을 추가하세요. 경로가 달라지면 `history.replaceState`를 사용해도 집계됩니다.

URL 개인정보 보호를 사용해도 `data-hash-routing`은 경로 변경을 감지합니다. 전송 URL에서 프래그먼트를 제외하므로 프래그먼트만 다른 경로가 하나의 경로로 집계될 수 있습니다. [URL 개인정보 보호](/ko/docs/privacy-options)

## 태그를 넣을 위치

공통 `<head>`에 대기열 스텁을 먼저 넣고 `defer`가 있는 스크립트를 이어서 한 번씩 넣으세요. Next.js에서는 둘 중 하나만 `next/script`의 `afterInteractive`로 옮기지 마세요. 기존 동의 절차, 린트 규칙, CSP를 유지하세요. 엄격한 CSP를 사용한다면 프로젝트의 nonce나 해시로 정적 스텁을 허용하세요.

**이 태그에 `integrity` 속성을 추가하지 마세요.** 브라우저가 파일을 고정된 해시 값과 비교하게 되어, 다음에 스크립트가 업데이트되면 로드를 거부하고 데이터가 더 이상 들어오지 않습니다.

**Next.js(App Router)**: `app/layout.tsx`에 넣습니다.

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};' }} />
        <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerPolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Next.js(Pages Router)**: `pages/_document.tsx`에서 `next/document`의 `<Head>` 안에 넣습니다.

**Vite 및 기타 싱글 페이지 구성**: `index.html`에 넣습니다.

```html
<head>
  <script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
</head>
```

**Nuxt**: `nuxt.config.ts`에 넣습니다.

```ts
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        { textContent: 'window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};' },
        { src: 'https://a7s.ai/js/a7s-privacy.js', defer: true, 'data-site': 'SITE_KEY', 'data-url-privacy': 'standard', referrerpolicy: 'no-referrer' },
      ],
    },
  },
});
```

**SvelteKit**: `src/app.html`의 `<head>` 안에 넣습니다.

**Remix, React Router**: 루트 라우트의 `<head>` 안에 넣습니다.

**Astro**: `<head>`를 렌더링하는 레이아웃에 넣습니다. `is:inline`을 붙이면 Astro가 태그를 손대지 않고 그대로 둡니다.

```astro
<script is:inline>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
<script is:inline defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 확인하기

앱을 열고 몇 페이지를 오간 뒤 사이트의 대시보드를 보세요. 열었던 페이지마다 한 번씩 집계되어 있습니다.
