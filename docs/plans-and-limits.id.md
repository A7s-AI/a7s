---
title: Paket dan batas penggunaan
description: Isi setiap paket, penggunaan yang dihitung, dan apa yang terjadi jika ruang kerja melampaui batas.
---

Mulai gratis dengan analitik web dan AI inti, tingkatkan ke **Indie** untuk atribusi pendapatan pembayaran, Search Console lengkap, dan batas lebih tinggi, atau pilih **Pro** untuk lalu lintas besar, retensi peristiwa mentah tanpa batas waktu, dan pengarsipan edge Cloudflare.

| Paket | Per bulan | Per tahun | Tampilan halaman oleh manusia per bulan | Situs | Anggota | Retensi peristiwa mentah |
| --- | --- | --- | --- | --- | --- | --- |
| Free | $0 | $0 | 100,000 | 5 | 1 | 30 hari |
| Indie | $9 | $90 | 500,000 | 15 | 2 | 365 hari |
| Pro · 2M | $19 | $190 | 2,000,000 | 50 | 5 | Tidak ada batasan |
| Pro · 5M | $29 | $290 | 5,000,000 | 100 | 10 | Tidak ada batasan |
| Pro · 10M | $49 | $490 | 10,000,000 | Tidak ada batasan | Tidak ada batasan | Tidak ada batasan |
| Pro · 20M | $79 | $790 | 20,000,000 | Tidak ada batasan | Tidak ada batasan | Tidak ada batasan |
| Pro · 50M | $129 | $1,290 | 50,000,000 | Tidak ada batasan | Tidak ada batasan | Tidak ada batasan |
| Pro · 100M | $199 | $1,990 | 100,000,000 | Tidak ada batasan | Tidak ada batasan | Tidak ada batasan |

Biaya tahunan setara dengan sepuluh bulan. Harga dalam dolar AS. Paket berbayar adalah langganan yang ditagih di muka dan diperpanjang sampai Anda membatalkannya. Pembatalan dapat dilakukan kapan saja di pengaturan penagihan ruang kerja.

## Fitur dan batasan API berdasarkan tingkatan

| Kemampuan | Free | Indie | Pro |
| --- | --- | --- | --- |
| Permintaan API MCP & HTTP / bulan | 100 | 1,000 | 10.000 – 500.000 (skala dengan tingkatan) |
| Kunci API yang aktif | 1 | 5 | Tidak ada batasan |
| Tautan berbagi yang hanya dapat dibaca | 3 (dengan tanda kecil) | 20 (lencana telah dilepas) | 100 (lencana telah dilepas) |
| Saluran konversi per situs | 1 | Tidak ada batasan | Tidak ada batasan |
| Google Search Console | 30 hari, 5.000 baris/hari, 5 item radar teratas | Impor riwayat 16 bulan penuh, 25.000 baris/hari, keempat radar tanpa batas | Impor riwayat 16 bulan penuh, 25.000 baris/hari, keempat radar tanpa batas |
| Konektor pendapatan pembayaran (Stripe, Creem, Waffo, Dodo Payments) | — | Termasuk | Termasuk |
| Arsip permanen setiap 6 jam oleh Cloudflare & pemeriksaan SEO 4xx/5xx | — | — | Termasuk |
| Kredit bulanan untuk SEO dan Intelijen Pertumbuhan berbasis AI | 100 kredit uji coba (setelah terhubung ke GSC) | 1.800 / satuan per bulan | 4.000 – 40.000 / bulan (dengan skala berdasarkan tingkatan) |

## Penggunaan yang dihitung

Hanya tampilan halaman yang dilakukan oleh pengguna yang dihitung untuk memenuhi kuota lalu lintas suatu rencana: tampilan halaman yang diklasifikasikan oleh A7s sebagai aktivitas manusia, yang dijumlahkan selama satu bulan kalender dalam UTC di semua situs dalam ruang kerja.

Kunjungan oleh crawler AI, asisten, agen, dan bot lainnya tercatat dalam laporan Anda dan tidak dikenakan biaya. Demikian pula dengan peristiwa khusus. Untuk menjaga keadilan layanan, setiap paket memiliki batas bulanan yaitu sepuluh kali lipat jumlah tampilan halaman dalam paket tersebut: ruang kerja pada paket gratis dapat mencatat hingga 1.000.000 kunjungan AI dan bot dalam satu bulan kalender (UTC), dan terpisah hingga 1.000.000 peristiwa khusus. Ketika ruang kerja mencapai salah satu batas ini, A7s akan berhenti mencatat jenis peristiwa tersebut hingga bulan berikutnya atau paket yang lebih besar meningkatkan batasnya. Tampilan halaman oleh manusia dan pembayaran tetap tercatat, dan pemilik serta administrator ruang kerja akan menerima satu email.

Panggilan alat MCP (selain `list_sites`) dan kueri API Statistik HTTP berbagi batas kueri API bulanan untuk ruang kerja (bulan kalender UTC). Membaca dasbor web, dasbor publik, tautan berbagi, dan ringkasan Markdown "Ask AI" tidak dihitung.

## Melampaui batas

Saat ruang kerja menggunakan 80% kuota tampilan halaman bulanannya, pemilik dan admin menerima email. Saat kuota terlampaui, pengumpulan tetap berjalan tanpa biaya tambahan dan mereka menerima email lagi. Jika ruang kerja tidak meningkatkan paket dalam tujuh hari sejak melampaui kuota, A7s menghentikan pengumpulan peristiwa baru untuk situsnya sampai paket ditingkatkan atau bulan berikutnya dimulai, dan memberi tahu mereka. Jika tampilan halaman bulan ini juga sudah melampaui kuota paket baru yang lebih besar, paket tersebut mendapat masa tenggang tujuh hari tersendiri. Statistik yang sudah dikumpulkan tetap dapat dibaca.

Jumlah situs, anggota, tautan berbagi, kunci API, dan funnel memiliki batas tetap: pembuatan tambahan yang melampaui batas paket ditolak sampai Anda mengosongkan satu slot atau meningkatkan paket. Setiap akun dapat memiliki satu ruang kerja Free; peningkatan paket membuka ruang kerja tambahan, hingga total sepuluh ruang kerja yang dimiliki.

## Data yang disimpan

Data mentah memungkinkan Anda untuk memfilter dan menggabungkan laporan sesuai keinginan. Pada paket gratis, data ini disimpan selama 30 hari, pada paket Indie selama 365 hari (1 tahun), dan pada paket Pro tanpa batas. Total harian disimpan selamanya pada setiap paket, sehingga periode sebelumnya masih menunjukkan jumlah pengunjung, tampilan halaman, sumber, dan halaman per hari. Jika sebuah ruang kerja berpindah ke paket yang lebih rendah, data mentah yang lebih lama dari periode retensi paket baru akan dihapus.

## Uji coba dan pengembalian dana

Tidak ada uji coba terpisah: paket gratis tidak memiliki batas waktu dan tidak memerlukan kartu. Pembayaran pertama untuk ruang kerja akan dikembalikan sepenuhnya jika Anda mengajukan permintaan dalam waktu 14 hari; kirim email ke [support@a7s.ai](mailto:support@a7s.ai).
