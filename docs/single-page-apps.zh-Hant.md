---
title: 單頁應用
description: 路由切換會自動統計。常見框架裡指令碼標籤該放在哪兒。
---

指令碼會統計首次載入，以及之後每一次透過 History API 發生的路徑變化：路由跳轉（`history.pushState`），以及瀏覽器的後退、前進。路由切換時不需要你呼叫任何東西，也不應該呼叫：手動傳送的頁面瀏覽會被重複計數。

同一路徑下只改了查詢引數或 `#` 後面的部分，不算新頁面。所以用 `/#/settings` 這類地址做路由的應用，會被統計成同一個頁面。替換當前歷史記錄的跳轉（`history.replaceState`）也不算新頁面。

## 標籤放在哪兒

在渲染所有頁面 `<head>` 的地方加一次。

**Next.js（App Router）**，在 `app/layout.tsx` 裡：

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Next.js（Pages Router）**，在 `pages/_document.tsx` 裡，放進 `next/document` 的 `<Head>`。

**Vite 等單頁專案**，在 `index.html` 裡：

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**，在 `nuxt.config.ts` 裡：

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

**SvelteKit**，在 `src/app.html` 的 `<head>` 裡。

**Remix 和 React Router**，在根路由的 `<head>` 裡。

**Astro**，在渲染 `<head>` 的佈局元件裡。加上 `is:inline`，讓 Astro 原樣保留這個標籤：

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## 檢查一下

開啟應用，在幾個頁面之間切換，再看這個網站的儀表板：你開啟過的每個頁面都只算了一次。
