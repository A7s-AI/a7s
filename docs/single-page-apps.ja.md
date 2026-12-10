---
title: シングルページアプリ
description: ルート遷移は自動でカウントされます。主なフレームワークでのタグの置き場所。
---

スクリプトは、最初のページ読み込みと、その後に History API で起きるすべてのパスの変化をカウントします。ルーターによる遷移（`history.pushState`）や、ブラウザの「戻る」「進む」ボタンによる移動です。ルートが変わったときに何かを呼び出す必要はなく、呼び出すべきでもありません。手動で送信したページビューは二重にカウントされます。

同じパスでクエリ文字列や `#` 以降の部分だけが変わっても、新しいページにはなりません。そのため、`/#/settings` のようなアドレスでルーティングするアプリは、1 つのページとして記録されます。現在の履歴エントリを置き換える遷移（`history.replaceState`）も、新しいページとしてはカウントされません。

## タグの置き場所

すべてのページの `<head>` を出力している部分に、タグを 1 回だけ追加します。

**Next.js（App Router）**：`app/layout.tsx` に追加します。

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

**Next.js（Pages Router）**：`pages/_document.tsx` で、`next/document` の `<Head>` の中に追加します。

**Vite などのシングルページ構成**：`index.html` に追加します。

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**：`nuxt.config.ts` に追加します。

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

**SvelteKit**：`src/app.html` の `<head>` の中に追加します。

**Remix と React Router**：最上位のルートの `<head>` の中に追加します。

**Astro**：`<head>` を出力するレイアウトに追加します。`is:inline` を付けると、Astro はタグをそのまま残します。

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## 確認する

アプリを開いていくつかのページを行き来してから、サイトのダッシュボードを見てください。開いたページがそれぞれ 1 回ずつカウントされています。
