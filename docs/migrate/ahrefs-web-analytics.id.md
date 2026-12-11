---
title: Ahrefs Web Analytics
description: Panduan dua tahap untuk memindahkan analitik dari Ahrefs Web Analytics ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Ahrefs Web Analytics

Ekspor statistik CSV dari Ahrefs Web Analytics dan unggah ke bagian **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Ahrefs Web Analytics di A7s

Ahrefs Web Analytics memuat `analytics.js` dari `analytics.ahrefs.com` (ukuran `2.81 KB` gzip — 44% lebih besar dari A7s) dengan atribut `data-key` dan `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | Skrip A7s (`1.95 KB` gzip, tidak perlu membeli paket SEO $129/bulan saat melewati 1 juta) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| Tidak ada atribusi pembayaran | Webhook pendapatan bawaan A7s untuk Stripe / Creem / Waffo + 41 alat MCP |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Ahrefs Web Analytics](/id/vs/ahrefs-web-analytics) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/ahrefs-web-analytics.md
Pindahkan analitik proyek ini dari Ahrefs Web Analytics ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Ahrefs Web Analytics.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Ahrefs Web Analytics dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Tambahkan potongan kode A7s bersamaan dengan `analytics.ahrefs.com/analytics.js` tanpa menghapus Ahrefs terlebih dahulu.
- Tambahkan pemanggilan `window.a7s?.(name, props)` di samping setiap `AhrefsAnalytics.sendEvent(name, props)`.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: hapus panggilan `analytics.ahrefs.com/analytics.js`, `data-key`, dan panggilan `AhrefsAnalytics.*` lainnya.
```
