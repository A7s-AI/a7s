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
| `datafast_visitor_id` verifikasi metadata | Pendapatan `a7s('visitor')` + `POST /api/collect` |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap [A7s vs DataFast](/id/vs/datafast).

## Pertanyaan

```text
Kunci situs A7s saya adalah SITE_KEY. Pindahkan analitik proyek ini dari DataFast ke A7s dalam dua langkah. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, berdampingan:
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di samping skrip DataFast:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip ini menghitung jumlah tampilan halaman secara otomatis, termasuk perubahan rute. Jangan menambahkan panggilan untuk menghitung tampilan halaman.
- Di samping setiap panggilan `window.datafast?.(name, params)`, tambahkan window.a7s?.(name, params). Biarkan panggilan DataFast tetap seperti semula.
- Untuk elemen HTML dengan atribut `data-fast-goal="nama"`, juga tambahkan atribut `data-a7s-event="nama"`.
- Saat metadata pembayaran terhubung dengan datafast\_visitor\_id, pastikan juga untuk mengirimkan window.a7s?.('visitor') sehingga webhook pembayaran dapat meneruskan informasi pendapatan (jumlah, mata uang, orderId) ke https://a7s.ai/api/collect menggunakan kunci A7S\_SECRET\_KEY dari lingkungan (env).
- Jangan mengirimkan alamat email, nama, atau data pribadi lainnya ke A7s.
- Pada akhirnya, buat daftar semua acara yang telah Anda catat, serta acara-acara yang tidak dapat Anda catat.

Langkah 2, hanya ketika saya meminta: hapus tag skrip DataFast, setiap panggilan `window.datafast()`, atribut `data-fast-goal-*`, dan metadata `datafast_visitor_id`, di setiap jendela.
```
