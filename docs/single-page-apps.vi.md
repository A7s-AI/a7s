---
title: Ứng dụng trang đơn
description: Các thay đổi trong lộ trình được tính riêng. Vị trí của thẻ trong các khung phổ biến.
---

Script này đếm lần tải trang đầu tiên và mọi thay đổi đường dẫn sau đó được thực hiện thông qua API History: điều hướng của trình duyệt (`history.pushState`) và các nút "Back" và "Forward" của trình duyệt. Bạn không cần phải gọi bất kỳ hàm nào khi đường dẫn thay đổi, và bạn cũng không nên: một lượt xem trang được gửi thủ công sẽ được đếm hai lần.

Việc chỉ thay đổi chuỗi truy vấn, hoặc phần sau `#` trên cùng một đường dẫn, không được coi là một trang mới. Một ứng dụng định tuyến bằng địa chỉ như `/#/settings` do đó được báo cáo là một trang duy nhất. Việc điều hướng thay thế mục trình duyệt hiện tại (`history.replaceState`) cũng không được coi là một trang mới.

## Vị trí đặt thẻ

Thêm thẻ này một lần duy nhất, trong phần của ứng dụng hiển thị `<head>` cho mỗi trang.

**Next.js, App Router**, trong `app/layout.tsx`:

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

**Next.js, Pages Router**, trong `pages/_document.tsx`, bên trong `<Head>` từ `next/document`.

**Vite và các cấu hình một trang khác**, trong `index.html`:

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**, trong `nuxt.config.ts`:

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

**SvelteKit**, trong `src/app.html`, bên trong `<head>`.

**Remix và React Router**, trong đường dẫn gốc, bên trong `<head>`.

**Astro**, trong bố cục hiển thị `<head>`. `is:inline` hướng dẫn Astro để giữ nguyên thẻ đó.

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## Kiểm tra

Mở ứng dụng, chuyển giữa một vài trang, sau đó xem trang tổng quan của trang web: mỗi trang bạn đã mở sẽ được đếm một lần.
