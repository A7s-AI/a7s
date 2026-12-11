---
title: แอปพลิเคชันหน้าเดียว
description: ระบบนับการเปลี่ยนเส้นทางให้อัตโนมัติ พร้อมตำแหน่งติดตั้งแท็กในเฟรมเวิร์กที่ใช้กันทั่วไป
---

สคริปต์นับการโหลดหน้าแรกและการเปลี่ยนพาธผ่าน History API หลังจากนั้น รวมถึงการนำทางของเราเตอร์ (`history.pushState`) และปุ่มย้อนกลับหรือไปข้างหน้าของเบราว์เซอร์ ไม่ต้องเรียกฟังก์ชันเพิ่มเมื่อเส้นทางเปลี่ยน เพราะการส่งการดูหน้าเว็บด้วยตนเองจะทำให้ถูกนับซ้ำ

การเปลี่ยนแปลงเพียงส่วนของสตริงคำถาม หรือส่วนที่อยู่หลัง `#` บนเส้นทางเดียวกัน ไม่ถือว่าเป็นหน้าใหม่ แอปพลิเคชันที่ใช้การนำทางตามที่อยู่ เช่น `/#/settings` จึงถูกรายงานว่าเป็นหน้าเดียว การนำทางที่แทนที่ประวัติการเข้าชมปัจจุบัน (`history.replaceState`) ก็ไม่ถือว่าเป็นหน้าใหม่เช่นกัน

## ตำแหน่งที่ควรใส่แท็ก

เพิ่มแท็กนี้เพียงครั้งเดียว ในส่วนของแอปที่แสดงค่า `<head>` สำหรับทุกหน้า

**Next.js, App Router**, ใน `app/layout.tsx`:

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

**Next.js, Pages Router**, ใน `pages/_document.tsx` ภายใน `<Head>` จาก `next/document`

**Vite และการตั้งค่าแบบ Single-Page อื่นๆ** ใน `index.html`:

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**, ใน `nuxt.config.ts`:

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

**SvelteKit** ภายใน `src/app.html` ภายใต้ `<head>`

**Remix และ React Router** ภายในเส้นทางหลัก `<head>`

**Astro** ในรูปแบบที่แสดงผล `<head>` และ `is:inline` จะบอกให้ Astro ปล่อยให้แท็กนั้นอยู่ตามเดิม:

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## ตรวจสอบ

เปิดแอป, เลื่อนไปตามหน้าต่างๆ, จากนั้นดูแดชบอร์ดของเว็บไซต์: ทุกหน้าที่คุณเปิด จะถูกนับเป็นหนึ่งครั้ง
