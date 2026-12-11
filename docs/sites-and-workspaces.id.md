---
title: Situs dan ruang kerja
description: Hubungan antara situs, domain alias, ruang kerja, akses situs dan pendapatan per anggota, tautan berbagi, dan alat dasbor.
---

## Ruang kerja

Sebuah ruang kerja berisi situs dan orang-orang yang bekerja di dalamnya. Akun Anda dilengkapi dengan satu ruang kerja gratis (setiap akun dapat memiliki satu ruang kerja gratis; peningkatan memungkinkan Anda membuat hingga sepuluh ruang kerja yang dimiliki), dan Anda dapat menjadi anggota dari sejumlah ruang kerja lainnya. Rencana, batasnya, integrasi, kunci API, dan tagihan terkait dengan ruang kerja, bukan dengan seseorang.

Undang orang melalui email dari pengaturan anggota ruang kerja. Undangan memakai satu slot anggota sampai diterima atau ditarik kembali.

| Peran | Apa yang dapat dilakukan |
| --- | --- |
| Pemilik | Semua hal, termasuk mengelola pemilik dan menghapus ruang kerja. |
| Administrator | Akses penuh ke semua situs, pendapatan, integrasi, kunci API, anggota, undangan, dan pembayaran. |
| Anggota | Lihat analitik dan edit pengaturan situs, alur (funnel), serta tautan berbagi pada **situs yang ditugaskan**; tidak dapat membuat/menghapus situs, mengundang anggota, mengelola pembayaran, atau mengubah integrasi ruang kerja. |
| Penonton | Akses baca-saja untuk analisis pada **situs yang ditugaskan**; tidak dapat mengubah pengaturan atau mengundang anggota. |

Undangan dapat memberikan peran kepada Admin, Anggota, atau Penampil. Kepemilikan diberikan, bukan melalui undangan.

### Cakupan situs dan visibilitas pendapatan per anggota

Saat mengundang atau mengedit **Anggota** atau **Penampil**, pemilik dan administrator memilih:

- **Cakupan situs:** pilih **Semua situs** (termasuk situs yang dibuat nanti) atau daftar situs tertentu yang ditugaskan.
- **Visibilitas pendapatan:** dinonaktifkan secara default untuk pengguna yang bukan administrator. Ketika dinonaktifkan, metrik kinerja pendapatan, kolom atribusi, panel pembayaran, ekspor, tautan berbagi yang dibuat oleh anggota tersebut, dan respons pendapatan MCP secara otomatis menyembunyikan data pendapatan.

## Situs

Sebuah situs mewakili satu domain utama, dengan pengaturan berikut:

- **Domain**, misalnya `example.com`. Kunjungan ke subdomain seperti `blog.example.com` dihitung untuk situs yang sama. Awalan `www.` dihapus, dan setiap domain hanya dapat ditambahkan sekali per ruang kerja.
- **Domain alternatif.** Domain tambahan opsional yang dipisahkan dengan koma (seperti `old.example.com` atau domain regional) yang lalu lintasnya diarahkan ke situs ini dan menggunakan kunci situs yang sama. Google Search Console, Cloudflare, dan GA4 juga mengenali domain alternatif yang telah dikonfigurasi.
- **Nama**, yang ditampilkan di dasbor.
- **Zona waktu.** Hari dalam laporan berlangsung dari tengah malam sampai tengah malam dalam zona ini. Perubahan zona waktu hanya berlaku sejak perubahan dilakukan; hari yang sudah dihitung tetap memakai tanggalnya.
- **Tanpa cookie.** Lihat [Opsi privasi](/id/docs/privacy-options).
- **Dasbor publik.** Saat diaktifkan, dasbor situs dapat dibaca tanpa perlu login (dengan kontrol terpisah untuk panel Pendapatan, Search Console, dan Cloudflare).

**Tautan berbagi** memberikan akses baca-saja ke dasbor sebuah situs kepada para pemangku kepentingan tanpa memerlukan akun — **3** untuk paket Free, **20** tanpa merek untuk paket Indie, dan **100** tanpa merek untuk paket Pro. Tautan mendukung perlindungan kata sandi opsional (`#auth=` fragmen token sehingga rahasia tidak tercatat dalam log server), menyembunyikan pendapatan, dan `?embed=true` iframe tanpa bilah alat.

Setiap situs memiliki dua kunci:

- **Kunci situs** (`s_…`) ditempatkan di dalam tag script. Kunci ini bersifat publik.
- **Kunci rahasia** (`a7s_sk_…`) digunakan untuk [pengumpulan data di sisi server](/id/docs/server-side). Kunci ini hanya ditampilkan sekali. Anda dapat mengubahnya dalam pengaturan situs, dan kunci yang lama akan berhenti berfungsi segera.

Untuk mencoba skrip ini di komputer Anda, tambahkan situs dengan domain `localhost` dan sertakan `data-debug` pada tag skrip.

Menghapus situs juga menghapus seluruh statistik, funnel, dan tautan berbaginya. Tindakan ini tidak dapat dibatalkan.

## Alur kerja dan funnel pada dasbor

Setiap dasbor situs tetap berada pada satu halaman yang cepat dan mencakup:

- **Funnel konversi:** buat funnel beberapa langkah berdasarkan tampilan halaman atau peristiwa khusus (**1** per situs pada Free, **tanpa batas** pada Indie dan Pro), lengkap dengan persentase pengunjung yang berhenti di antara langkah.
- **Grafik interaktif:** klik dan seret di sepanjang grafik deret waktu utama untuk memperbesar secara langsung ke rentang tanggal khusus, atau untuk membandingkannya dengan periode sebelumnya, **hari dalam seminggu yang sama** (`compare=dow`), atau tahun ke tahun.
- **Pembaruan otomatis dan pintasan:** Dasbor akan diperbarui secara otomatis di latar belakang; tekan `⌘K` (atau `Ctrl+K`) untuk berpindah antar situs, rentang tanggal, dan tindakan, atau tekan `?` untuk semua pintasan keyboard.
- **Ask AI:** klik **Ask AI** di bilah alat dasbor untuk mengekspor paket diagnostik Markdown terkini dengan 19 bagian (opsional dengan kunci API hanya-baca dan panduan `curl`), siap ditempelkan ke ChatGPT, Claude, atau Cursor. Lihat [Server MCP](/id/docs/mcp).

## Batasan rencana

Rencana gratis mencakup **5 situs**, **100.000 tampilan halaman per bulan** oleh pengguna, dan **1 slot anggota**; Indie menambahkan **15 situs** dan **2 slot anggota**; Pro dimulai dengan **50 situs** dan **5 slot anggota** (dengan kemampuan untuk menambah jumlah situs dan akun tanpa batas pada 10 juta+). Lihat [Rencana dan batasan](/id/docs/plans-and-limits). Penambahan situs atau undangan pengguna di luar batas akan ditolak hingga ruang kerja ditingkatkan.
