---
title: 싱글 페이지 앱
description: 라우트 변경은 자동으로 집계됩니다. 주요 프레임워크에서 태그를 넣을 위치를 안내합니다.
---

스크립트는 첫 페이지 로드와, 그 뒤 History API로 일어나는 모든 경로 변경을 집계합니다. 라우터의 페이지 이동(`history.pushState`)과 브라우저의 뒤로 가기, 앞으로 가기 버튼이 여기에 해당합니다. 라우트가 바뀔 때 따로 호출할 필요가 없고, 호출해서도 안 됩니다. 직접 보낸 페이지뷰는 두 번 집계됩니다.

경로는 그대로이고 쿼리 문자열이나 `#` 뒷부분만 바뀌면 새 페이지가 아닙니다. 따라서 `/#/settings` 같은 주소로 라우팅하는 앱은 페이지 하나로 보고됩니다. 현재 히스토리 항목을 바꾸는 페이지 이동(`history.replaceState`)도 새 페이지로 세지 않습니다.

## 태그를 넣을 위치

모든 페이지의 `<head>`를 렌더링하는 부분에 태그를 한 번 추가하세요.

**Next.js(App Router)**: `app/layout.tsx`에 넣습니다.

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js" />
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
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**: `nuxt.config.ts`에 넣습니다.

```ts
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        { src: 'https://a7s.ai/js/a7s.js', defer: true, 'data-site': 'SITE_KEY' },
      ],
    },
  },
});
```

**SvelteKit**: `src/app.html`의 `<head>` 안에 넣습니다.

**Remix, React Router**: 루트 라우트의 `<head>` 안에 넣습니다.

**Astro**: `<head>`를 렌더링하는 레이아웃에 넣습니다. `is:inline`을 붙이면 Astro가 태그를 손대지 않고 그대로 둡니다.

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## 확인하기

앱을 열고 몇 페이지를 오간 뒤 사이트의 대시보드를 보세요. 열었던 페이지마다 한 번씩 집계되어 있습니다.
