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
| `swetrix.org/swetrix.js` + `swetrix.init(PID)` | Satu tag A7s (`1.95 KB` gzip, tanpa konfigurasi init) |
| `swetrix.track({ ev: 'Signup', meta })` | `a7s('Signup', meta)` |
| `swetrix.trackViews()` | Otomatis saat halaman dimuat dan rute SPA |
| `swetrix.trackErrors()` | Gunakan pelacak kesalahan khusus (misalnya, Sentry) jika diperlukan. |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Swetrix](/id/vs/swetrix) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/swetrix.md
Pindahkan analitik proyek ini dari Swetrix ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Swetrix.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Swetrix dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Salin setiap panggilan `swetrix.track({ ev, meta })` ke `window.a7s?.(ev, meta)` (dengan mengecualikan data pribadi).
- Lewati `swetrix.trackViews()` (A7s secara otomatis melacak tampilan halaman dan transisi SPA).
- Catat penggunaan `swetrix.trackErrors()`, sehingga saya tahu apakah perlu membuat logger kesalahan terpisah sebelum tahap 2.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: hapus paket npm `swetrix.org/swetrix.js`, `swetrix`, `swetrix.init()`, dan semua panggilan `swetrix.track*()`.
```
