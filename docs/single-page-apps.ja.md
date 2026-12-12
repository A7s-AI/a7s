---
title: シングルページアプリ
description: ルート遷移は自動でカウントされます。主なフレームワークでのタグの置き場所。
---

スクリプトは、最初のページ読み込みと、その後に History API で起きるすべてのパスの変化をカウントします。ルーターによる遷移（`history.pushState`）や、ブラウザの「戻る」「進む」ボタンによる移動です。ルートが変わったときに何かを呼び出す必要はなく、呼び出すべきでもありません。手動で送信したページビューは二重にカウントされます。

クエリだけの変更はカウントされません。`/#/settings` のようなルートには `data-hash-routing` を追加します。パスが変われば `history.replaceState` でもカウントされます。

## タグの置き場所

共通の `<head>` にキュー用のスタブと `defer` 付きスクリプトをこの順に一度ずつ配置します。Next.js では片方だけを `next/script` の `afterInteractive` に移さないでください。既存の同意確認、Lint ルール、CSP を維持します。厳格な CSP ではプロジェクトの nonce またはハッシュで静的なスタブを許可してください。

**Next.js（App Router）**：`app/layout.tsx` に追加します。

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};' }} />
        <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Next.js（Pages Router）**：`pages/_document.tsx` で、`next/document` の `<Head>` の中に追加します。

**Vite などのシングルページ構成**：`index.html` に追加します。

```html
<head>
  <script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**：`nuxt.config.ts` に追加します。

```ts
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        { textContent: 'window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};' },
        { src: 'https://a7s.ai/js/a7s.js', defer: true, 'data-site': 'SITE_KEY' },
      ],
    },
  },
});
```

**SvelteKit**：`src/app.html` の `<head>` の中に追加します。

**Remix と React Router**：最上位のルートの `<head>` の中に追加します。

**Astro**：`<head>` を出力するレイアウトに追加します。`is:inline` を付けると、Astro はタグをそのまま残します。

```astro
<script is:inline>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## 確認する

アプリを開いていくつかのページを行き来してから、サイトのダッシュボードを見てください。開いたページがそれぞれ 1 回ずつカウントされています。
