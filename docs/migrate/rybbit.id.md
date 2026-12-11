---
title: Rybbit
description: Panduan dua tahap untuk memindahkan analitik dari Rybbit ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Rybbit

Ekspor laporan CSV harian dari Rybbit (baik melalui cloud maupun hosting sendiri), lalu unggah ke bagian **Pengaturan Situs → Impor riwayat** `/dashboard/sites/<siteId>/settings#import-history`.

## 2. Padanan fitur Rybbit di A7s

Rybbit memuat `script.js` dari `app.rybbit.io/api/script.js` (ukuran terukur `11.53 KB` gzip, 5,9 kali ukuran A7s) dan melacak peristiwa khusus melalui `window.rybbit.event(name, props)`.

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | Skrip A7s (kompresi gzip — `1.95 KB` 5,9 kali lebih ringan, `data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | Otomatis saat rute berubah melalui History API |
| `window.rybbit.identify(userId)` | Jangan kirim PII; pertahankan mode tanpa cookie A7s dan hubungkan webhook Stripe/Creem/Waffo |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Rybbit](/id/vs/rybbit) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/rybbit.md
Pindahkan analitik proyek ini dari Rybbit ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Rybbit.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Rybbit dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Salin setiap panggilan `window.rybbit?.event(name, props)` ke `window.a7s?.(name, props)` (hapus data pribadi).
- Lewati `rybbit.pageview()` (Pelacakan rute SPA secara otomatis) dan lewati `rybbit.identify()`.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: menghapus `app.rybbit.io/api/script.js` (atau skrip Rybbit yang di-host sendiri), `rybbit` panggilan, dan variabel lingkungan Rybbit site-id.
```
