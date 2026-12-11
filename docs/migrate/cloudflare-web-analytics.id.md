---
title: Cloudflare Web Analytics
description: Ganti beacon Cloudflare dengan A7s, dan hitung jumlah crawler AI di tepi jaringan.
---

Cloudflare Web Analytics adalah skrip yang berfungsi sebagai penanda, `static.cloudflareinsights.com/beacon.min.js` dengan token `data-cf-beacon`. Untuk situs yang berada di belakang proxy Cloudflare, skrip ini juga dapat disisipkan secara otomatis, sehingga tidak ada bagian dari skrip tersebut yang ada dalam kode Anda. Skrip ini tidak memiliki peristiwa khusus, sehingga tidak ada yang perlu dipetakan.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| skrip beacon | tag skrip A7s |
| injeksi otomatis untuk situs yang menggunakan proxy | tidak ada yang perlu disuntikkan: tambahkan tag; matikan fitur injeksi di Cloudflare saat Anda beralih |
| jumlah tampilan halaman | jumlah tampilan halaman, termasuk aplikasi satu halaman |

Angka lalu lintas yang dilaporkan oleh Cloudflare untuk suatu zona mencakup setiap permintaan, jumlah pengguna, bot, dan aset lainnya. A7s menghitung jumlah pengguna menggunakan skrip dan AI dengan [pengumpulan sisi server](/id/docs/server-side). Jika situs Anda berada di Cloudflare, contoh Worker di sana melaporkan bot AI tepat di tepi.

Beacon tidak menyimpan apa pun di browser. Secara default A7s menyimpan ID acak; untuk tetap tanpa penyimpanan di browser, gunakan [mode tanpa cookie](/id/docs/privacy-options).

## Prompt

```text
Kunci situs A7s saya adalah SITE_KEY. Pindahkan analitik proyek ini dari Cloudflare Web Analytics ke A7s dalam dua langkah. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, jalankan berdampingan:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman secara otomatis, termasuk perubahan rute. Jangan tambahkan pemanggilan untuk tampilan halaman.
- Biarkan semua tag beacon.min.js yang sudah ada tetap berada di tempatnya. Jika tidak ada tag tersebut dalam kode, beri tahu saya: Kemungkinan besar Cloudflare yang menyisipkannya, dan saya akan memeriksa dasbor.
- Terakhir, cantumkan file yang Anda ubah.

Langkah 2, hanya ketika saya meminta: hapus tag beacon.min.js beserta tokennya. Ingatkan saya untuk mematikan penyisipan otomatis di dasbor Cloudflare jika sebelumnya aktif.
```
