---
title: PostHog
description: Sebuah instruksi yang memindahkan analitik web sebuah situs dari PostHog ke A7s.
---

PostHog dilengkapi dengan `posthog-js` atau bagian kecilnya, dan dimulai dengan `posthog.init('phc_…', { … })`. Aplikasi ini mencatat tampilan halaman, serta klik dan perubahan formulir, dengan fitur otomatis. Data peristiwa khusus Anda akan diproses melalui `posthog.capture(name, properties)`.

PostHog juga melakukan analisis produk, pemutaran sesi, fitur flag dan eksperimen, yang tidak dilakukan oleh A7s. Jika Anda menggunakan salah satunya, gunakan PostHog untuk itu dan hanya pindahkan analisis web: tampilan halaman, sumber, dan peristiwa penting Anda.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | tag `<A7s>` |
| `$pageview`, diambil secara otomatis | jumlah tampilan halaman, dikirim secara otomatis, aplikasi satu halaman termasuk |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| otomatis mencatat klik dan input | tidak ada fitur otomatis; tambahkan panggilan `a7s()` di tempat yang Anda butuhkan |
| `posthog.identify(…)`, kelompok, properti individu | tidak ada: A7s tidak dapat mengidentifikasi orang |
| `capture()` dari pustaka server | tidak ada fungsi serupa server: kirimkan peristiwa tersebut dari halaman yang dilihat oleh orang tersebut setelahnya |
| sebuah acara pembelian dengan jumlah tertentu | `a7s('revenue', { amount, currency, orderId })` |

## Pertanyaan

```text
Kunci situs A7s saya adalah SITE_KEY. Tambahkan A7s di samping PostHog dalam proyek ini, untuk analisis web. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, berdampingan:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip ini menghitung jumlah tampilan halaman secara otomatis, termasuk perubahan rute. Jangan menambahkan panggilan untuk menghitung tampilan halaman.
- Di sebelah setiap fitur yang berjalan di sisi browser posthog.capture(name, properties) meminta untuk acara penting (pendaftaran, pembelian, peningkatan, dan lain-lain), tambahkan window.a7s?.(name, props) dengan hingga 16 properti dari asetnya (string, angka, atau boolean). Lewati peristiwa yang hanya berfungsi untuk analisis produk, dan pertahankan setiap panggilan PostHog.
- Untuk pembelian, tambahkan window.a7s?.('revenue', { amount, currency, orderId }) beserta jumlah uang yang sebenarnya dalam satuan mata uang dan nomor pesanan.
- Jangan mengirimkan data identify(), informasi pribadi, alamat email, atau nama kepada A7s.
- Pada akhirnya, buat daftar semua acara yang Anda rencanakan dan semua acara yang Anda lewatkan.

Langkah 2, hanya ketika saya bertanya: hapus fitur pencatatan tampilan halaman PostHog (capture\_pageview) jika saya tetap menggunakan PostHog untuk keperluan lain, atau hapus PostHog sepenuhnya jika saya tidak menggunakannya.
```
