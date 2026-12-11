---
title: Memasang A7s dengan agen AI
description: Prompt untuk Claude Code, Codex, atau Cursor yang menambahkan A7s ke proyek Anda.
---

Agen pengkodean dapat menambahkan A7s ke proyek lebih cepat daripada Anda menemukan file tata letak yang tepat. Tempel prompt di bawah ini ke Claude Code, Codex, Cursor, atau agen lain yang berfungsi di repositori Anda. Pertama, ganti `SITE_KEY` pada baris pertama dengan kunci situs Anda; A7s akan menampilkannya saat Anda menambahkan situs.

```text
Kunci situs A7s saya adalah SITE_KEY. Tambahkan analitik web A7s ke proyek ini.

1. Temukan di mana <head> dari setiap halaman dirender (misalnya, app/layout.tsx di Next.js, index.html di aplikasi Vite, templat dasar dari situs yang dirender oleh server) dan tambahkan dua baris ini di dalam <head>, sekali, dalam urutan berikut:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   Skrip menghitung tampilan halaman secara otomatis, termasuk perubahan rute pada aplikasi satu halaman. Jangan menambahkan kode tampilan halaman lainnya.
2. Jika proyek memiliki proses pembayaran yang berakhir pada halaman keberhasilan atau halaman terima kasih, laporkan setiap pembayaran di sana sekali:
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   dengan jumlah sebenarnya dalam satuan mata uang (bukan sen), kode mata uang ISO, dan ID pesanan.
3. Jika pembayaran dikonfirmasi di server (melalui webhook pembayaran), ambil ID pengunjung window.a7s('visitor', (id) => ...) saat proses pembayaran dimulai, masukkan ke dalam proses pembayaran (misalnya dalam metadata pembayaran), dan pastikan webhook melaporkan setiap pembayaran, perpanjangan, dan pengembalian dana seperti yang dijelaskan pada https://a7s.ai/id/docs/revenue, dengan ID pesanan yang sama.
4. Jika situs memiliki kode server atau edge sendiri (middleware atau proxy Next.js, Express, Hono, atau Cloudflare Worker), laporkan permintaan dari klien otomatis seperti yang dijelaskan di https://a7s.ai/id/docs/server-side.
5. Baca kunci rahasia dari variabel lingkungan A7S_SECRET_KEY. Jangan memasukkannya ke dalam kode klien atau ke dalam repositori; saya akan mengatur variabel tersebut.
6. Jangan mengirim nama, alamat email, atau ID pengguna ke A7s, dan jangan menghapus alat analitik lainnya.
7. Setelah selesai, daftarkan file yang telah Anda ubah dan beri tahu saya bagaimana cara memeriksa apakah semuanya berfungsi.
```

## Periksa hasilnya

- Stub dan tag berada di `<head>` setiap halaman, sekali. Halaman yang memuat tag dua kali menghitung setiap tampilan dua kali.
- Kunci dalam tag adalah kunci yang ditampilkan oleh A7s untuk situs ini.
- Kunci rahasia hanya ada dalam pengaturan lingkungan Anda, dan tidak dalam file yang diubah oleh agen.
- Setelah Anda melakukan penyebaran, buka situs tersebut di browser: kunjungan akan muncul di dasbor.

Jika Anda lebih memilih untuk melakukannya secara manual, ikuti [Panduan memulai](/id/docs).
