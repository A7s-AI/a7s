---
title: Profound
description: Panduan dua tahap untuk memindahkan analitik dari Profound ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Meningkatkan dari telemetri AI pihak ketiga ke telemetri AI dari sumber sendiri

Beralih dari rangkaian perangkat lunak Profound yang memerlukan demonstrasi perusahaan ke layanan mandiri A7s hanya membutuhkan waktu kurang dari 2 menit: instal tag kami (1,95 KB) (ditambah middleware opsional untuk bot AI tanpa antarmuka) dan dapatkan log crawler AI pihak pertama secara instan, atribusi referensi AI, serta pendapatan dari Stripe/Creem/Waffo sebesar $0–$19/bulan.

## 2. Padanan fitur Profound di A7s

Profound membutuhkan integrasi log CDN untuk perusahaan dan kontrak penjualan. A7s memberikan solusi lengkap. `1.95 KB` web + AI + analisis pendapatan ditambah middleware ringan di tepi jaringan.

| Profound | A7s |
| --- | --- |
| Demo untuk perusahaan dan kontrak ruang kerja mulai dari $399+/bulan | Paket mandiri: Gratis / $0 / Paket Starter ($9) / Paket Pro ($19) (2M PV) |
| Analisis web terpisah masih diperlukan. | Data lalu lintas manusia, lebih dari 25 *AI crawler*, dan pendapatan terpadu dalam satu dasbor. |
| Tidak ada pengembang MCP dengan biaya $0 | 41 alat MCP asli yang terhubung ke Claude Code, Cursor & Codex |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Profound](/id/vs/profound) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/profound.md
Pindahkan analitik proyek ini dari Profound ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Profound.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Profound dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Tambahkan dua baris kode A7s di dalam `<head>` di setiap halaman untuk mendapatkan analisis referensi web dan AI langsung dari sumber.
- Periksa apakah ada pekerja atau webhook pengiriman log Profound CDN yang ada di repositori ini; simpan dalam tahap 1 tanpa perubahan, dan usulkan untuk menambahkan pengirim AI ringan sisi server A7s (https://a7s.ai/id/docs/server-side.md).
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengonfirmasi setelah memverifikasi kesamaan: hapus semua pengguna/titik akhir Profound, dan batalkan kontrak perusahaan Anda setelah diverifikasi.
```
