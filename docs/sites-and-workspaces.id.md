---
title: Situs dan ruang kerja
description: Bagaimana situs (alias domain), ruang kerja, cakupan anggota/pendapatan, berbagi tautan, dan alat dasbor saling berhubungan.
---

## Ruang kerja

Sebuah ruang kerja berisi situs dan orang-orang yang bekerja di dalamnya. Akun Anda dilengkapi dengan satu ruang kerja gratis (setiap akun dapat memiliki satu ruang kerja gratis; peningkatan memungkinkan Anda membuat hingga sepuluh ruang kerja yang dimiliki), dan Anda dapat menjadi anggota dari sejumlah ruang kerja lainnya. Rencana, batasnya, integrasi, kunci API, dan tagihan terkait dengan ruang kerja, bukan dengan seseorang.

Undang orang lain melalui email dari pengaturan anggota di ruang kerja. Undangan akan tetap aktif hingga diterima atau dibatalkan.

| Peran | Apa yang dapat dilakukan |
| --- | --- |
| Pemilik | Semua hal, termasuk mengelola pemilik dan menghapus ruang kerja. |
| Administrator | Akses penuh ke semua situs, pendapatan, integrasi, kunci API, anggota, undangan, dan pembayaran. |
| Anggota | Lihat analitik dan edit pengaturan situs, alur (funnel), serta tautan berbagi pada **situs yang ditugaskan**; tidak dapat membuat/menghapus situs, mengundang anggota, mengelola pembayaran, atau mengubah integrasi ruang kerja. |
| Penonton | Akses baca-saja untuk analisis pada **situs yang ditugaskan**; tidak dapat mengubah pengaturan atau mengundang anggota. |

Undangan dapat memberikan peran kepada Admin, Anggota, atau Penampil. Kepemilikan diberikan, bukan melalui undangan.

### Cakupan situs dan visibilitas pendapatan per anggota

Saat mengundang atau mengedit **Anggota** atau **Pengguna**, pemilik dan administrator memilih:

- **Ruang lingkup proyek:** baik **Semua lokasi** (termasuk lokasi di masa mendatang) atau daftar lokasi yang telah ditentukan secara eksplisit.
- **Visibilitas pendapatan:** dinonaktifkan secara default untuk pengguna yang bukan administrator. Ketika dinonaktifkan, metrik kinerja pendapatan, kolom atribusi, panel pembayaran, ekspor, tautan berbagi yang dibuat oleh anggota tersebut, dan respons pendapatan MCP secara otomatis menyembunyikan data pendapatan.

## Situs

Sebuah situs mewakili satu domain utama, dengan pengaturan berikut:

- **Domain**, misalnya `example.com`. Kunjungan ke subdomain seperti `blog.example.com` menghitung untuk situs yang sama. Sebuah `www.` fitur ini dapat dinonaktifkan, dan setiap domain dapat ditambahkan sekali untuk setiap ruang kerja.
- **Domain alternatif.** Domain tambahan opsional yang dipisahkan dengan koma (seperti `old.example.com` atau domain regional) yang lalu lintasnya diarahkan ke situs ini dan menggunakan kunci situs yang sama. Google Search Console, Cloudflare, dan GA4 juga mengenali domain alternatif yang telah dikonfigurasi.
- **Nama**, yang ditampilkan di dasbor.
- **Zona waktu.** Hari-hari dalam laporan dimulai dari tengah malam hingga tengah malam di zona ini. Setelah itu, aturan berubah; hari-hari yang sudah dihitung akan tetap menggunakan tanggalnya.
- **Tanpa cookie.** Lihat [Opsi privasi](/id/docs/privacy-options).
- **Dasbor publik.** Saat diaktifkan, dasbor situs dapat dibaca tanpa perlu login (dengan kontrol terpisah untuk panel Pendapatan, Search Console, dan Cloudflare).

**Berikan tautan** memberikan akses baca-saja ke dasbor sebuah situs kepada para pemangku kepentingan tanpa memerlukan akun — **3** untuk paket Free, **20** tanpa merek untuk paket Indie, dan **100** tanpa merek untuk paket Pro. Tautan mendukung perlindungan kata sandi opsional (`#auth=` fragmen token sehingga rahasia tidak tercatat dalam log server), menyembunyikan pendapatan, dan `?embed=true` iframe tanpa bilah alat.

Setiap lokasi memiliki dua kunci:

- **Kunci situs** (`s_…`) ditempatkan di dalam tag script. Kunci ini bersifat publik.
- **Kunci rahasia** (`a7s_sk_…`) digunakan untuk [pengumpulan data di sisi server](/id/docs/server-side). Kunci ini hanya ditampilkan sekali. Anda dapat mengubahnya dalam pengaturan situs, dan kunci yang lama akan berhenti berfungsi segera.

Untuk mencoba skrip ini di komputer Anda, tambahkan situs dengan domain `localhost` dan sertakan `data-debug` pada tag skrip.

Menghapus sebuah situs akan menghapus semua statistik, rute, dan tautan berbagi yang terkait dengannya. Hal ini tidak dapat dibalikkan.

## Alur kerja dan funnel pada dasbor

Setiap dasbor situs tetap berada pada satu halaman yang cepat dan mencakup:

- **Saluran konversi:** definisikan saluran halaman atau acara khusus dengan beberapa langkah (maksimal **1** per situs pada paket Free, **tidak terbatas** pada paket Indie dan Pro) beserta tingkat *drop-off* (tingkat pemicu berhenti) antar langkah.
- **Grafik interaktif:** klik dan seret di sepanjang grafik deret waktu utama untuk memperbesar secara langsung ke rentang tanggal khusus, atau untuk membandingkannya dengan periode sebelumnya, **hari dalam seminggu yang sama** (`compare=dow`), atau tahun ke tahun.
- **Pembaruan otomatis dan pintasan:** Dasbor akan diperbarui secara otomatis di latar belakang; tekan `⌘K` (atau `Ctrl+K`) untuk berpindah antar situs, rentang tanggal, dan tindakan, atau tekan `?` untuk semua pintasan keyboard.
- **Gunakan AI:** Klik **Gunakan AI** di bilah alat dasbor untuk mengekspor paket diagnostik Markdown dengan 19 bagian (dengan kunci API opsional dan `curl` panduan), yang siap untuk ditempelkan ke ChatGPT, Claude, atau Cursor. Lihat [Server MCP](/id/docs/mcp).

## Batasan rencana

Rencana gratis mencakup **5 situs**, **100.000 tampilan halaman per bulan** oleh pengguna, dan **1 akun**; Indie menambahkan **15 situs** dan **2 akun**; Pro dimulai dengan **50 situs** dan **5 akun** (dengan kemampuan untuk menambah jumlah situs dan akun tanpa batas pada 10 juta+). Lihat [Rencana dan batasan](/id/docs/plans-and-limits). Penambahan situs atau undangan pengguna di luar batas akan ditolak hingga ruang kerja ditingkatkan.
