---
title: Statcounter
description: Panduan dua tahap untuk memindahkan analitik dari Statcounter ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Statcounter

Ekspor ringkasan dalam format CSV dari Statcounter dan unggah ke **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Statcounter di A7s

Statcounter memuat `counter.js` (`18.65 KB` gzip / `55 KB` data mentah – 9,6 kali lebih besar dari A7s) bersama dengan `sc_project` dan `sc_security` variabel global.

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` gzip) | Skrip A7s (`1.95 KB` gzip — 9,6 kali lebih ringan, tanpa iklan) |
| Batas log gratis 500 tampilan halaman | A7s gratis selamanya untuk 100.000 tampilan halaman manusia per bulan |
| Gambar pixel tanpa JavaScript (legacy) | Hapus pada Tahap 2; A7s adalah teknologi pelacakan tanpa cookie yang modern |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami yang telah diuji secara langsung antara [A7s vs Statcounter](/id/vs/statcounter).

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/statcounter.md
Pindahkan analitik proyek ini dari Statcounter ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Statcounter.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Statcounter dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Tambahkan blok snippet A7s di sebelah blok Statcounter `sc_project` / `counter.js` yang sudah ada, tanpa menghapus Statcounter terlebih dahulu.
- Periksa apakah ada penanganan klik Statcounter khusus dan salin ke `window.a7s?.(name)`.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: hapus variabel global `statcounter.com/counter/counter.js`, `sc_project`/`sc_security`/`sc_invisible`, dan piksel Statcounter `<noscript>`.
```
