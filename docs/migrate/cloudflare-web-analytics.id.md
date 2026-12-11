---
title: Cloudflare Web Analytics
description: Ganti beacon Cloudflare dengan A7s, dan hitung jumlah crawler AI di tepi jaringan.
---

Cloudflare Web Analytics adalah skrip yang berfungsi sebagai penanda, `static.cloudflareinsights.com/beacon.min.js` dengan token `data-cf-beacon`. Untuk situs yang berada di belakang proxy Cloudflare, skrip ini juga dapat disisipkan secara otomatis, sehingga tidak ada bagian dari skrip tersebut yang ada dalam kode Anda. Skrip ini tidak memiliki peristiwa khusus, sehingga tidak ada yang perlu dipetakan.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| skrip sinyal | tag `<A7s>` |
| injeksi otomatis untuk situs yang menggunakan proxy | tidak ada yang perlu disuntikkan: tambahkan tag; matikan fitur injeksi di Cloudflare saat Anda beralih |
| jumlah tampilan halaman | jumlah tampilan halaman, termasuk aplikasi satu halaman |

Angka lalu lintas yang dilaporkan oleh Cloudflare untuk suatu zona mencakup setiap permintaan, jumlah pengguna, bot, dan aset lainnya. A7s menghitung jumlah pengguna menggunakan skrip dan AI dengan [pengumpulan sisi server](/id/docs/server-side). Jika situs Anda berada di Cloudflare, contoh Worker di sana melaporkan bot AI tepat di tepi.

Beacon tidak menyimpan data apa pun di browser. A7s secara default menyimpan ID acak; jika Anda ingin mempertahankan properti tersebut, gunakan [mode tanpa cookie](/id/docs/privacy-options).

## Pertanyaan

```text
Kunci situs A7s saya adalah SITE_KEY. Pindahkan analitik proyek ini dari Cloudflare Web Analytics ke A7s dalam dua langkah. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, berdampingan:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip ini menghitung jumlah tampilan halaman secara otomatis, termasuk perubahan rute. Jangan menambahkan panggilan untuk menghitung tampilan halaman.
- Biarkan semua tag beacon.min.js yang sudah ada tetap berada di tempatnya. Jika tidak ada tag tersebut dalam kode, beri tahu saya: Kemungkinan besar Cloudflare yang menyisipkannya, dan saya akan memeriksa dasbor.
- Pada akhirnya, daftarkan file-file yang telah Anda ubah.

Langkah 2, hanya ketika saya bertanya: hapus tag "beacon.min.js" dan tokennya. Ingatkan saya untuk mematikan injeksi otomatis di dasbor Cloudflare jika sebelumnya sudah aktif.
```
