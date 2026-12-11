---
title: Swetrix
description: Panduan dua tahap untuk memindahkan analitik dari Swetrix ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Swetrix

Ekspor statistik CSV historis dari Swetrix dan unggah ke **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`) dengan perlindungan otomatis untuk transisi.

## 2. Padanan fitur Swetrix di A7s

Proses pemuatan Swetrix `swetrix.js` dari `swetrix.org` (`6.54 KB` gzip diukur — 3,4 kali lebih berat daripada A7s) dan melacak kejadian melalui `swetrix.track({ ev, meta })`.

| Swetrix | A7s |
| --- | --- |
| `swetrix.org/swetrix.js` + `swetrix.init(PID)` | A7s dengan satu tag`1.95 KB` gzip, pengaturan awal tanpa memerlukan instalasi (zero init) |
| `swetrix.track({ ev: 'Signup', meta })` | `a7s('Signup', meta)` |
| `swetrix.trackViews()` | Otomatis saat halaman dimuat dan rute SPA |
| `swetrix.trackErrors()` | Gunakan pelacak kesalahan khusus (misalnya, Sentry) jika diperlukan. |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Swetrix](/id/vs/swetrix) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/swetrix.md
Pindahkan analitik proyek ini dari Swetrix ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Swetrix.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Swetrix dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Salin setiap panggilan `swetrix.track({ ev, meta })` ke `window.a7s?.(ev, meta)` (dengan mengecualikan data pribadi).
- Lewati `swetrix.trackViews()` (A7s secara otomatis melacak tampilan halaman dan transisi SPA).
- Catat penggunaan `swetrix.trackErrors()`, sehingga saya tahu apakah perlu membuat logger kesalahan terpisah sebelum tahap 2.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: hapus paket npm `swetrix.org/swetrix.js`, `swetrix`, `swetrix.init()`, dan semua panggilan `swetrix.track*()`.
```
