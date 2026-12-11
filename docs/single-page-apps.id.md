---
title: Aplikasi satu halaman
description: Perubahan rute dihitung secara terpisah. Di mana tag tersebut digunakan dalam kerangka kerja yang umum.
---

Skrip ini menghitung pemuatan halaman pertama dan setiap perubahan jalur selanjutnya yang dibuat melalui API History: navigasi router (`history.pushState`), dan tombol "Kembali" dan "Maju" di browser. Anda tidak perlu memanggil fungsi apa pun ketika jalur berubah, dan Anda tidak boleh: tampilan halaman yang dikirim secara manual akan dihitung dua kali.

Perubahan hanya pada string kueri, atau bagian setelah `#`, pada jalur yang sama bukanlah halaman baru. Sebuah aplikasi yang menggunakan alamat seperti `/#/settings`, oleh karena itu dilaporkan sebagai satu halaman. Navigasi yang menggantikan entri riwayat saat ini (`history.replaceState`) juga tidak dianggap sebagai halaman baru.

## Di mana tag tersebut ditempatkan

Tambahkan tag tersebut sekali, pada bagian aplikasi yang menampilkan `<head>` untuk setiap halaman.

**Next.js, App Router**, pada `app/layout.tsx`:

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

**Next.js, Pages Router**, pada `pages/_document.tsx`, di dalam `<Head>` dari `next/document`.

**Vite dan konfigurasi satu halaman lainnya**, dalam `index.html`:

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**, pada `nuxt.config.ts`:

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

**SvelteKit**, pada `src/app.html`, di dalam `<head>`.

**Remix dan React Router**, di rute utama, di dalam `<head>`.

**Astro**, dalam tata letak yang menghasilkan `<head>`. `is:inline` memberi tahu Astro untuk membiarkan tag tetap seperti semula:

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## Periksa

Buka aplikasi, berpindah antar beberapa halaman, lalu lihat dasbor situs: setiap halaman yang Anda buka akan dihitung sekali.
