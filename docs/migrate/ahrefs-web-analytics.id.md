---
title: Ahrefs Web Analytics
description: Panduan dua tahap untuk memindahkan analitik dari Ahrefs Web Analytics ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Ahrefs Web Analytics

Ekspor statistik CSV dari Ahrefs Web Analytics dan unggah ke bagian **Pengaturan Situs → Sejarah Impor** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Ahrefs Web Analytics di A7s

Ahrefs Web Analytics memuat `analytics.js` dari `analytics.ahrefs.com` (ukuran `2.81 KB` gzip — 44% lebih besar dari A7s) dengan atribut `data-key` dan `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | Skrip A7s`1.95 KB` gzip, tanpa biaya tambahan sebesar $129/bulan untuk layanan SEO (jika pengguna telah berlangganan lebih dari 1 juta) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| Tidak ada atribusi pembayaran | Webhook pendapatan asli A7s / Creem / Waffo + 41 alat MCP |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Ahrefs Web Analytics](/id/vs/ahrefs-web-analytics) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/ahrefs-web-analytics.md
Pindahkan analitik proyek ini dari Ahrefs Web Analytics ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Ahrefs Web Analytics.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Ahrefs Web Analytics dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Tambahkan potongan kode A7s bersamaan dengan `analytics.ahrefs.com/analytics.js` tanpa menghapus Ahrefs terlebih dahulu.
- Salin setiap panggilan `AhrefsAnalytics.sendEvent(name, props)` ke `window.a7s?.(name, props)`.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: hapus panggilan `analytics.ahrefs.com/analytics.js`, `data-key`, dan panggilan `AhrefsAnalytics.*` lainnya.
```
