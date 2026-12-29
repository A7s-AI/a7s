---
title: 单页应用
description: 路由切换会自动统计。常见框架里脚本标签该放在哪儿。
---

脚本会统计首次加载，以及之后每一次通过 History API 发生的路径变化：路由跳转（`history.pushState`），以及浏览器的后退、前进。路由切换时不需要你调用任何东西，也不应该调用：手动发送的页面浏览会被重复计数。

路径不变、只改查询参数时不计新页面。使用 `/#/settings` 这类路由时请添加 `data-hash-routing`。只要路径发生变化，即使用 `history.replaceState` 也会计入新页面。

开启网址隐私保护后，`data-hash-routing` 仍可检测路由变化。发送的网址会去掉井号片段，因此仅片段不同的路由可能归入同一路径。 [网址隐私保护](/zh/docs/privacy-options)

## 标签放在哪儿

在共享的 `<head>` 中先放入队列占位代码，再放带 `defer` 的脚本，各一次。Next.js 中保持这两段的顺序，别把其中一段单独改成 `next/script` 的 `afterInteractive`。保留现有同意机制、代码检查规则和 CSP。严格的 CSP 下，使用项目已有的 nonce 或哈希来允许这段静态占位代码。

**不要给这个标签加 `integrity` 属性。** 它会让浏览器拿脚本和一个写死的校验值比对；我们的脚本会更新，更新后对不上，浏览器就拒绝加载，访问数据也会停。

**Next.js（App Router）**，在 `app/layout.tsx` 里：

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};' }} />
        <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerPolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" />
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
  <script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
</head>
```

**Nuxt**，在 `nuxt.config.ts` 里：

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

**SvelteKit**，在 `src/app.html` 的 `<head>` 里。

**Remix 和 React Router**，在根路由的 `<head>` 里。

**Astro**，在渲染 `<head>` 的布局组件里。加上 `is:inline`，让 Astro 原样保留这个标签：

```astro
<script is:inline>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
<script is:inline defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 检查一下

打开应用，在几个页面之间切换，再看这个站点的仪表盘：你打开过的每个页面都只算了一次。
