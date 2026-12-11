---
title: Vercel Web Analytics
description: Sebuah perintah yang memindahkan situs dari Vercel Web Analytics ke A7s.
---

Vercel Web Analytics berasal dari paket `@vercel/analytics`: sebuah komponen `<Analytics />` dalam tata letak utama, dan `track(name, properties)` untuk acara khusus, baik di browser maupun di server.

| Vercel Web Analytics | A7s |
| --- | --- |
| `<Analytics />` dari `@vercel/analytics` | tag skrip A7s di tata letak utama |
| `track('Signup', { plan: 'pro' })` di peramban | `a7s('Signup', { plan: 'pro' })` |
| `track()` dari `@vercel/analytics/server` | tidak ada fungsi serupa server: kirimkan peristiwa tersebut dari halaman yang dilihat oleh orang tersebut setelahnya |
| `beforeSend` untuk mengecualikan halaman | pasang tag hanya pada halaman yang ingin dihitung |

Speed Insights (`@vercel/speed-insights`) mengukur kinerja, yang tidak dilakukan oleh A7s; pertahankan jika Anda menggunakannya.

Vercel Web Analytics tidak menyimpan apa pun di browser. Secara default A7s menyimpan ID acak; untuk tetap tanpa penyimpanan di browser, gunakan [mode tanpa cookie](/id/docs/privacy-options).

Jika situs berjalan di Vercel, contoh Next.js dalam [Pengumpulan sisi server](/id/docs/server-side) melaporkan crawler AI yang tidak pernah menjalankan JavaScript.

## Prompt

```text
Kunci situs A7s saya adalah SITE_KEY. Pindahkan analitik proyek ini dari Vercel Web Analytics ke A7s dalam dua langkah. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, jalankan berdampingan:
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> tata letak utama, sekali, di sebelah <Analytics />:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman secara otomatis, termasuk perubahan rute. Jangan tambahkan pemanggilan untuk tampilan halaman.
- Di samping setiap pemanggilan track(name, properties) dari @vercel/analytics di browser, tambahkan window.a7s?.(name, properties) dengan properti yang sama. Pertahankan pemanggilan lama.
- Untuk panggilan `track()` dari `@vercel/analytics/server`, temukan halaman yang dilihat orang tersebut setelah tindakan tersebut, dan usulkan panggilan `a7s()` di halaman tersebut. Jangan menambahkan panggilan ke server.
- Jangan mengirimkan alamat email, nama, atau ID pengguna ke A7s.
- Jangan sentuh `@vercel/speed-insights`.
- Terakhir, cantumkan setiap peristiwa yang berhasil dipetakan dan yang tidak dapat dipetakan.

Langkah 2, hanya ketika saya bertanya: hapus <Analytics />, setiap panggilan `track()`, dan paket `@vercel/analytics`.
```
