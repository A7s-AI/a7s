---
title: DataFast
description: Sebuah perintah yang memindahkan situs dari DataFast ke A7s, sambil tetap melacak peristiwa tujuan dan atribusi pendapatan sisi server.
---

DataFast memuat `script.js` dari `datafa.st`, melacak tujuan melalui atribut `window.datafast(name, params)` atau `data-fast-goal`, dan menghubungkan pembayaran melalui `datafast_visitor_id` cookie.

| DataFast | A7s |
| --- | --- |
| Tag skrip DataFast | Tag `<script>` dalam kode A7s |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| metadata checkout `datafast_visitor_id` | pendapatan melalui `a7s('visitor')` + `POST /api/collect` |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap [A7s vs DataFast](/id/vs/datafast).

## Prompt

```text
Kunci situs A7s saya adalah SITE_KEY. Pindahkan analitik proyek ini dari DataFast ke A7s dalam dua langkah. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, jalankan berdampingan:
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di samping skrip DataFast:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman secara otomatis, termasuk perubahan rute. Jangan tambahkan pemanggilan untuk tampilan halaman.
- Di samping setiap panggilan `window.datafast?.(name, params)`, tambahkan window.a7s?.(name, params). Biarkan panggilan DataFast tetap seperti semula.
- Pada elemen HTML dengan data-fast-goal="name", tambahkan juga data-a7s-event="name".
- Di tempat metadata checkout menyertakan datafast_visitor_id, teruskan juga window.a7s?.('visitor') agar webhook pembayaran dapat meneruskan pendapatan (amount, currency, orderId) ke https://a7s.ai/api/collect menggunakan A7S_SECRET_KEY dari env.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Terakhir, cantumkan setiap peristiwa yang berhasil dipetakan dan yang tidak dapat dipetakan.

Langkah 2, hanya ketika saya meminta: hapus tag skrip DataFast, semua pemanggilan window.datafast(), atribut data-fast-goal-*, dan metadata datafast_visitor_id.
```
