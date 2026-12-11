---
title: Opsi privasi
description: Apa yang disimpan oleh skrip di browser, dalam mode tanpa cookie, dan apa yang tidak pernah disimpan oleh A7s.
---

## Nilai default: ID pengunjung acak

Secara default, skrip menyimpan satu ID acak di penyimpanan lokal browser, dengan nama `a7s_vid`, sehingga pengunjung yang kembali besok akan dianggap sebagai pengunjung yang sama. ID ini dibuat di browser dan tidak memberikan informasi tentang orang tersebut. A7s hanya menyimpan hash satu arah dari ID tersebut, yang dikombinasikan dengan situs, sehingga browser yang sama memiliki ID yang tidak berhubungan di dua situs.

Ini adalah alasan mengapa pengunjung kembali, melakukan kunjungan selama beberapa hari, dan pencatatan pembayaran ke sumber asli dilakukan dengan akurat. `a7s('visitor')` mengembalikan ID, sehingga server Anda dapat memberi nama pembeli saat [melaporkan pembayaran](/id/docs/revenue).

## Mode tanpa cookie

Beberapa situs web memerlukan agar tidak ada data yang tersimpan di browser. Untuk situs-situs tersebut:

1. Tambahkan `data-cookieless` ke dalam tag:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Aktifkan opsi **Tanpa Cookie** di pengaturan situs, sehingga ID yang dikirim oleh halaman yang masih menggunakan tag lama akan diabaikan.

Skrip kemudian tidak menyimpan informasi apa pun. Seorang pengunjung dikenali berdasarkan hash dari nilai acak yang berubah setiap hari pada pukul 00:00 UTC, alamat situs, alamat IP, dan user agent. Nilai harian sebelumnya dibuang, sehingga seseorang tidak dapat dilacak dari satu hari ke hari berikutnya, dan hash tidak dapat dikembalikan menjadi alamat.

Apa yang Anda berikan: Seorang pengunjung yang kembali pada hari lain dianggap sebagai pengunjung baru, dan pembayaran yang dilakukan pada hari berikutnya akan dicatat sebagai kunjungan pada hari tersebut. `a7s('visitor')` mengembalikan `null`, sehingga server yang melaporkan pembayaran mengirimkan alamat IP dan user agent pembeli, yang hanya cocok pada hari yang sama.

Jika Anda juga mengirimkan acara melalui [server proxy menggunakan domain Anda sendiri](/id/docs/script)Setiap kunjungan disertai dengan alamat proxy, dan penghitungan tanpa cookie menggabungkan pengunjung yang browser-nya mengirimkan user agent yang sama.

## Hal-hal yang tidak disimpan oleh A7s

- Alamat IP. Alamat ini digunakan saat sebuah permintaan diproses, dan tidak disimpan dalam database analitik.
- Teks lengkap dari user agent. Hanya browser, sistem operasi, dan perangkat yang dibaca dari teks tersebut yang disimpan.
- String kueri, kecuali `utm_source`, `utm_medium`, dan `utm_campaign`.
- Setiap hal yang mengikuti seseorang dari satu tempat ke tempat lain.

## Persetujuan

A7s tidak menampilkan banner persetujuan. Apakah situs Anda harus meminta persetujuan dari pengunjungnya tergantung pada peraturan yang berlaku dan alat-alat lain yang digunakan. Halaman ini dan kebijakan privasi [privasi](/id/privacy)] kami menjelaskan secara rinci apa yang disimpan oleh A7s, sehingga Anda dapat memutuskan; dengan mode tanpa cookie, skrip tidak menyimpan apa pun di browser.

## Di mana data tersebut berada

Data disimpan di server-server yang berada di Amerika Serikat.
