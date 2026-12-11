---
title: Vercel Web Analytics
description: Sebuah perintah yang memindahkan situs dari Vercel Web Analytics ke A7s.
---

Vercel Web Analytics berasal dari paket `@vercel/analytics`: sebuah komponen `<Analytics />` dalam tata letak utama, dan `track(name, properties)` untuk acara khusus, baik di browser maupun di server.

| Vercel Web Analytics | A7s |
| --- | --- |
| `<Analytics />` dari `@vercel/analytics` | tag `<A7s>` dalam tata letak utama |
| `track('Signup', { plan: 'pro' })` di peramban | `a7s('Signup', { plan: 'pro' })` |
| `track()` dari `@vercel/analytics/server` | tidak ada fungsi serupa server: kirimkan peristiwa tersebut dari halaman yang dilihat oleh orang tersebut setelahnya |
| `beforeSend` untuk menyembunyikan halaman | fitur ini hanya berlaku pada halaman-halaman yang ingin Anda hitung. |

Speed Insights (`@vercel/speed-insights`) mengukur kinerja, yang tidak dilakukan oleh A7s; pertahankan jika Anda menggunakannya.

Vercel Web Analytics tidak menyimpan data apa pun di browser. A7s secara default menyimpan ID acak; jika Anda ingin menyimpan properti tersebut, gunakan [mode tanpa cookie](/id/docs/privacy-options).

Jika situs tersebut berjalan di Vercel, contoh Next.js dalam [Koleksi sisi server](/id/docs/server-side) melaporkan kepada crawler AI yang tidak menjalankan JavaScript.

## Pertanyaan

```text
Kunci situs A7s saya adalah SITE_KEY. Pindahkan analitik proyek ini dari Vercel Web Analytics ke A7s dalam dua langkah. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, berdampingan:
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> tata letak utama, sekali, di sebelah <Analytics />:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip ini menghitung jumlah tampilan halaman secara otomatis, termasuk perubahan rute. Jangan menambahkan panggilan untuk menghitung tampilan halaman.
- Di samping setiap panggilan ke fungsi `track` di sisi browser (nama, properti) dari `@vercel/analytics`, tambahkan `window.a7s?.(name, properties)` dengan properti yang sama. Biarkan panggilan tersebut tetap seperti semula.
- Untuk panggilan `track()` dari `@vercel/analytics/server`, temukan halaman yang dilihat orang tersebut setelah tindakan tersebut, dan usulkan panggilan `a7s()` di halaman tersebut. Jangan menambahkan panggilan ke server.
- Jangan mengirimkan alamat email, nama, atau ID pengguna ke A7s.
- Jangan sentuh `@vercel/speed-insights`.
- Pada akhirnya, buat daftar semua acara yang telah Anda catat, serta acara-acara yang tidak dapat Anda catat.

Langkah 2, hanya ketika saya bertanya: hapus <Analytics />, setiap panggilan `track()`, dan paket `@vercel/analytics`.
```
