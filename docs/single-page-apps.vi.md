---
title: Ứng dụng trang đơn
description: Tự động ghi nhận thay đổi tuyến và cách đặt thẻ trong các framework phổ biến.
---

Script đếm lần tải trang đầu tiên và mỗi lần thay đổi đường dẫn sau đó qua History API, gồm điều hướng của bộ định tuyến (`history.pushState`) và nút Quay lại, Tiến của trình duyệt. Không cần gọi hàm khi tuyến thay đổi. Nếu gửi lượt xem trang thủ công, lượt đó sẽ bị đếm hai lần.

Việc chỉ đổi chuỗi truy vấn hoặc phần sau `#` trên cùng một đường dẫn không tạo ra lượt xem trang mới. Vì vậy, ứng dụng dùng tuyến dạng `/#/settings` được ghi nhận là một trang. Thao tác thay thế mục lịch sử hiện tại (`history.replaceState`) cũng không tạo lượt xem mới.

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
