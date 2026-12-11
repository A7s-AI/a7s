---
title: Paket dan batas penggunaan
description: Apa saja yang termasuk dalam setiap rencana, apa yang menjadi bagian dari rencana tersebut, dan apa yang terjadi jika ruang kerja melebihi batas yang ditentukan.
---

Mulai dengan fitur dasar analisis web dan AI secara gratis, lalu tingkatkan ke paket **Indie** untuk pelacakan pendapatan, Search Console lengkap, dan batas yang lebih tinggi, atau gunakan paket **Pro** untuk lalu lintas tinggi, penyimpanan tanpa batas, dan penyimpanan tepi (edge archiving) melalui Cloudflare.

| Rencana | Per bulan | Setiap tahun | Jumlah tampilan halaman oleh manusia dalam sebulan | Situs | Kursi | Data kejadian mentah tetap disimpan |
| --- | --- | --- | --- | --- | --- | --- |
| Gratis | $0 | $0 | 100,000 | 5 | 1 | 30 hari |
| Indie | $9 | $90 | 500,000 | 15 | 2 | 365 hari |
| Pro · 2 juta | $19 | $190 | 2,000,000 | 50 | 5 | Tidak ada batasan |
| Pro · 5 juta | $29 | $290 | 5,000,000 | 100 | 10 | Tidak ada batasan |
| Profesional · 10 juta | $49 | $490 | 10,000,000 | Tidak ada batasan | Tidak ada batasan | Tidak ada batasan |
| Pro · 20 juta | $79 | $790 | 20,000,000 | Tidak ada batasan | Tidak ada batasan | Tidak ada batasan |
| Pro · 50 juta | $129 | $1,290 | 50,000,000 | Tidak ada batasan | Tidak ada batasan | Tidak ada batasan |
| Pro · 100 juta | $199 | $1,990 | 100,000,000 | Tidak ada batasan | Tidak ada batasan | Tidak ada batasan |

Satu tahun biaya sepuluh bulan. Harga dalam dolar AS. Paket berlangganan dibayar di muka; paket tersebut akan diperpanjang hingga Anda membatalkannya, yang dapat Anda lakukan kapan saja di pengaturan pembayaran platform.

## Fitur dan batasan API berdasarkan tingkatan

| Kemampuan | Gratis | Indie | Keuntungan |
| --- | --- | --- | --- |
| Permintaan API MCP & HTTP / bulan | 100 | 1,000 | 10.000 – 500.000 (skala dengan tingkatan) |
| Kunci API yang aktif | 1 | 5 | Tidak ada batasan |
| Tautan berbagi yang hanya dapat dibaca | 3 (dengan tanda kecil) | 20 (lencana telah dilepas) | 100 (lencana telah dilepas) |
| Saluran konversi per situs | 1 | Tidak ada batasan | Tidak ada batasan |
| Google Search Console | 30 hari, 5.000 baris/hari, 5 item radar teratas | Pengisian pekerjaan penuh selama 16 bulan, 25.000 baris/hari, dan penggunaan semua 4 radar tanpa batasan. | Pengisian pekerjaan penuh selama 16 bulan, 25.000 baris/hari, dan penggunaan semua 4 radar tanpa batasan. |
| Konektor pendapatan pembayaran (Stripe, Creem, Waffo, Dodo Payments) | — | Termasuk | Termasuk |
| Arsip permanen setiap 6 jam oleh Cloudflare & pemeriksaan SEO 4xx/5xx | — | — | Termasuk |
| Kredit bulanan untuk SEO dan Intelijen Pertumbuhan berbasis AI | 100 kredit uji coba (setelah terhubung ke GSC) | 1.800 / satuan per bulan | 4.000 – 40.000 / bulan (dengan skala berdasarkan tingkatan) |

## Apa yang penting?

Hanya tampilan halaman yang dilakukan oleh pengguna yang dihitung untuk memenuhi kuota lalu lintas suatu rencana: tampilan halaman yang diklasifikasikan oleh A7s sebagai aktivitas manusia, yang dijumlahkan selama satu bulan kalender dalam UTC di semua situs dalam ruang kerja.

Kunjungan oleh crawler AI, asisten, agen, dan bot lainnya tercatat dalam laporan Anda dan tidak dikenakan biaya. Demikian pula dengan acara khusus. Untuk menjaga keadilan layanan, setiap paket memiliki batas bulanan yaitu sepuluh kali lipat jumlah tampilan halaman dalam paket tersebut: ruang kerja pada paket gratis dapat mencatat hingga 1.000.000 kunjungan AI dan bot dalam satu bulan kalender (UTC), dan terpisah hingga 1.000.000 acara khusus. Ketika ruang kerja mencapai salah satu batas ini, A7s akan berhenti mencatat jenis acara tersebut hingga bulan berikutnya atau paket yang lebih besar meningkatkan batasnya. Tampilan halaman oleh manusia dan pembayaran tetap tercatat, dan pemilik serta administrator ruang kerja akan menerima satu email.

Panggilan alat MCP (selain `list_sites`) dan kueri API Statistik HTTP berbagi batas kueri API bulanan untuk ruang kerja (bulan kalender UTC). Membaca dasbor web, dasbor publik, tautan berbagi, dan ringkasan Markdown "Ask AI" tidak dihitung.

## Meninjau

Ketika sebuah ruang kerja telah menggunakan 80% dari jumlah tampilan halaman dalam sebulan, pemilik dan administrator akan menerima email. Tindakan ini tidak menghentikan apa pun dan tidak menimbulkan biaya tambahan; mereka hanya menerima email lain. Jika ruang kerja belum melakukan peningkatan dalam tujuh hari, A7s akan berhenti mengumpulkan acara baru untuk situsnya hingga terjadi peningkatan atau awal bulan berikutnya, dan mereka akan diberitahu. Rencana yang lebih besar, di mana jumlah tampilan halaman dalam sebulan sudah melebihi batas, akan mendapatkan tujuh hari sendiri. Statistik yang sudah dikumpulkan tetap dapat dibaca.

Batasan untuk situs, tempat duduk, tautan berbagi, kunci API, dan saluran adalah sebagai berikut: membuat yang lain di luar batas rencana tidak diperbolehkan sampai Anda membebaskan satu atau melakukan peningkatan. Setiap akun pengguna dapat memiliki satu ruang kerja gratis; peningkatan membuka ruang kerja tambahan (hingga sepuluh ruang kerja yang dimiliki secara total).

## Data yang disimpan

Data mentah memungkinkan Anda untuk memfilter dan menggabungkan laporan sesuai keinginan. Pada paket gratis, data ini disimpan selama 30 hari, pada paket Indie selama 365 hari (1 tahun), dan pada paket Pro tanpa batas. Total harian disimpan selamanya pada setiap paket, sehingga periode sebelumnya masih menunjukkan jumlah pengunjung, tampilan halaman, sumber, dan halaman per hari. Jika sebuah ruang kerja berpindah ke paket yang lebih rendah, data mentah yang lebih lama dari periode retensi paket baru akan dihapus.

## Uji coba dan pengembalian dana

Tidak ada uji coba terpisah: paket gratis tidak memiliki batas waktu dan tidak memerlukan kartu. Pembayaran pertama untuk ruang kerja akan dikembalikan sepenuhnya jika Anda mengajukan permintaan dalam waktu 14 hari; kirim email ke [support@a7s.ai](mailto:support@a7s.ai).
