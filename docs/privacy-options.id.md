---
title: Opsi privasi
description: Apa yang disimpan oleh skrip di browser, dalam mode tanpa cookie, dan apa yang tidak pernah disimpan oleh A7s.
---

## Nilai default: ID pengunjung acak

Secara default, skrip menyimpan satu ID acak di penyimpanan lokal browser, dengan nama `a7s_vid`, sehingga pengunjung yang kembali besok akan dianggap sebagai pengunjung yang sama. ID ini dibuat di browser dan tidak memberikan informasi tentang orang tersebut. A7s hanya menyimpan hash satu arah dari ID tersebut, yang dikombinasikan dengan situs, sehingga browser yang sama memiliki ID yang tidak berhubungan di dua situs.

Pengenal ini membuat penghitungan pengunjung yang kembali, kunjungan lintas hari, dan atribusi pembayaran ke sumber pertama tetap akurat. `a7s('visitor')` mengembalikan ID tersebut agar server dapat mengenali pembeli ketika [melaporkan pembayaran](/id/docs/revenue).

## Mode tanpa cookie

Beberapa situs web memerlukan agar tidak ada data yang tersimpan di browser. Untuk situs-situs tersebut:

1. Tambahkan `data-cookieless` ke dalam tag:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Aktifkan opsi **Tanpa Cookie** di pengaturan situs, sehingga ID yang dikirim oleh halaman yang masih menggunakan tag lama akan diabaikan.

Skrip kemudian tidak menyimpan informasi apa pun. Seorang pengunjung dikenali berdasarkan hash dari nilai acak yang berubah setiap hari pada pukul 00:00 UTC, alamat situs, alamat IP, dan user agent. Nilai harian sebelumnya dibuang, sehingga seseorang tidak dapat dilacak dari satu hari ke hari berikutnya, dan hash tidak dapat dikembalikan menjadi alamat.

Konsekuensinya, pengunjung yang kembali pada hari lain dihitung sebagai pengunjung baru, dan pembayaran pada hari berikutnya dikaitkan dengan kunjungan pada hari pembayaran. `a7s('visitor')` mengembalikan `null`, sehingga server yang melaporkan pembayaran harus mengirim alamat IP dan user agent pembeli. Pencocokan hanya berlaku dalam hari yang sama.

Jika Anda juga mengirim peristiwa melalui [proksi pada domain sendiri](/id/docs/script), setiap kunjungan tiba dengan alamat IP proksi. Penghitungan tanpa cookie lalu menggabungkan pengunjung yang perambannya mengirim user agent yang sama.

## Hal-hal yang tidak disimpan oleh A7s

- Alamat IP. Alamat ini digunakan saat sebuah permintaan diproses, dan tidak disimpan dalam database analitik.
- Teks lengkap dari user agent. Hanya browser, sistem operasi, dan perangkat yang dibaca dari teks tersebut yang disimpan.
- String kueri, kecuali `utm_source`, `utm_medium`, dan `utm_campaign`.
- Informasi apa pun yang dapat menghubungkan orang yang sama di beberapa situs.

## Persetujuan

A7s tidak menampilkan banner persetujuan. Kewajiban situs untuk meminta persetujuan pengunjung bergantung pada hukum yang berlaku dan alat lain yang digunakan. Halaman ini serta [kebijakan privasi](/id/privacy) menjelaskan data yang disimpan A7s agar Anda dapat menilainya. Dalam mode tanpa cookie, skrip tidak menyimpan apa pun di peramban.

## Di mana data tersebut berada

Data disimpan di server-server yang berada di Amerika Serikat.
