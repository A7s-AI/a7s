---
title: Panduan memulai
description: Tambahkan A7s ke sebuah situs web dalam beberapa menit dan lihat jumlah pengunjung dan AI yang terhitung secara terpisah.
---

A7s menghitung dua kelompok pengunjung secara terpisah: orang yang membuka situs lewat peramban dan sistem AI yang membaca halaman Anda. Anda bisa melihat asisten AI mana yang mengarahkan pengunjung ke situs. Jika Anda juga mengirimkan data pembayaran, Anda bisa melihat pendapatan dari setiap sumber.

## 1. Buat akun

[Daftar](/id/auth/register) dengan akun Google atau kode yang dikirim ke email Anda. Paket gratis tidak memerlukan kartu pembayaran. Akun Anda memiliki ruang kerja untuk menyimpan daftar situs.

## 2. Tambahkan situs Anda

Di dasbor, tambahkan situs menggunakan nama domainnya, misalnya `example.com`. Kunjungan ke subdomain juga dihitung untuk situs yang sama. Pilih zona waktu laporan. Setiap hari laporan dimulai pada tengah malam di zona waktu tersebut.

A7s lalu menampilkan tag skrip untuk situs Anda. Nilai `data-site` adalah kunci situs. Kunci ini boleh terlihat di halaman publik karena fungsinya hanya untuk memberi tahu A7s situs mana yang terkait dengan suatu peristiwa.

## 3. Tambahkan tag skrip

Letakkan tag di dalam `<head>` di setiap halaman situs:

```html
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

Ganti `SITE_KEY` dengan kunci Anda. Jika kode Anda memanggil `a7s()` saat halaman masih dimuat, letakkan stub satu baris dari [tag skrip](/id/docs/script) sebelum itu. Tata letak atau templat yang umum biasanya menghasilkan satu `<head>` untuk semua halaman, jadi tag tersebut ditempatkan di sana sekali. [tag skrip](/id/docs/script) menjelaskan apa yang dilakukannya, dan [aplikasi satu halaman](/id/docs/single-page-apps) menunjukkan di mana ia ditempatkan dalam kerangka kerja yang umum.

Anda juga dapat menyerahkan langkah ini kepada agen pengkodean: [Instal dengan agen](/id/docs/install-with-an-agent) memiliki perintah untuk Claude Code, Codex, atau Cursor.

## 4. Periksa apakah berfungsi

Setelah perubahan diterapkan, buka situs Anda di peramban. Lalu buka dasbor situs tersebut di A7s dan periksa apakah kunjungan Anda muncul.

![Dasbor A7s langsung yang menampilkan pengunjung manusia, crawler AI, sumber, dan pendapatan di satu layar](./media/dashboard-overview-en.png)

Skrip tidak mengirim apa pun dari `localhost` dan alamat lokal lainnya, jadi halaman yang disajikan oleh server pengembangan tidak dihitung. Untuk mencobanya secara lokal, tambahkan situs kedua dengan domain `localhost` dan letakkan `data-debug` pada tag saat Anda mengembangkan. Kemudian, ia mengirim dari `localhost` dan mencatat setiap peristiwa di konsol browser:

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## 5. Lihat AI yang tidak menjalankan JavaScript

Skrip mencatat kunjungan orang dan agen AI yang menggunakan peramban. Perayap AI dan asisten yang mengambil halaman untuk menjawab pertanyaan biasanya hanya mengunduh HTML tanpa menjalankan skrip. Permintaan ini tetap sampai ke server Anda. Baca [Pengumpulan data di sisi server](/id/docs/server-side) untuk melaporkannya dengan beberapa baris kode.

## Selanjutnya

- [Peristiwa khusus](/id/docs/custom-events): catat pendaftaran, unduhan, dan tindakan lain yang ingin Anda hitung.
- [Pendapatan](/id/docs/revenue): hubungkan Stripe, Creem, Waffo, atau Dodo Payments untuk mengimpor riwayat 365 hari, atau laporkan pesanan melalui API.
- [Integrasi](/id/docs/integrations): hubungkan Google Search Console (riwayat 16 bulan dan 4 radar SEO), data edge Cloudflare dan perayap AI, impor riwayat GA4, serta layanan pembayaran. Anda dapat melakukannya sendiri atau dengan agen AI.
- [MCP dan Ask AI](/id/docs/mcp): akses 41 alat MCP dari Claude, Cursor, Codex, atau OpenClaw. Ada 18 alat untuk lalu lintas, ruang kerja, sesi, perayap AI, Search Console, Cloudflare, pendapatan, dan anotasi, serta 23 alat analisis SEO dan pertumbuhan berbasis AI. Anda juga bisa mengekspor paket Ask AI berisi 19 bagian dan menyertakan kunci API baca-saja dengan satu klik.
- [Migrasi dari alat lain](/id/docs/migrate): impor data historis dengan 1 klik dari GA4 (OAuth atau CSV), Plausible (`.zip` / CSV), Umami (peristiwa mentah atau CSV ringkasan), Fathom, Simple Analytics, atau Matomo, dan jalankan pelacakan ganda yang dapat dijalankan oleh agen.
- [Paket dan batas penggunaan](/id/docs/plans-and-limits) menjelaskan penggunaan yang dihitung terhadap kuota paket Anda.
- [Umpan balik dan dukungan](/id/docs/feedback-and-support): laporkan bug, minta fitur, atau edit dokumen ini di GitHub.
