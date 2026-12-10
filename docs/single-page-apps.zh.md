---
title: 单页应用
description: 路由切换会自动统计。常见框架里脚本标签该放在哪儿。
---

脚本会统计首次加载，以及之后每一次通过 History API 发生的路径变化：路由跳转（`history.pushState`），以及浏览器的后退、前进。路由切换时不需要你调用任何东西，也不应该调用：手动发送的页面浏览会被重复计数。

同一路径下只改了查询参数或 `#` 后面的部分，不算新页面。所以用 `/#/settings` 这类地址做路由的应用，会被统计成同一个页面。替换当前历史记录的跳转（`history.replaceState`）也不算新页面。

## 标签放在哪儿

在渲染所有页面 `<head>` 的地方加一次。

**Next.js（App Router）**，在 `app/layout.tsx` 里：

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

**Next.js（Pages Router）**，在 `pages/_document.tsx` 里，放进 `next/document` 的 `<Head>`。

**Vite 等单页项目**，在 `index.html` 里：

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**，在 `nuxt.config.ts` 里：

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

**SvelteKit**，在 `src/app.html` 的 `<head>` 里。

**Remix 和 React Router**，在根路由的 `<head>` 里。

**Astro**，在渲染 `<head>` 的布局组件里。加上 `is:inline`，让 Astro 原样保留这个标签：

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## 检查一下

打开应用，在几个页面之间切换，再看这个站点的仪表盘：你打开过的每个页面都只算了一次。
