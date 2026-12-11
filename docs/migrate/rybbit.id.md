---
title: Rybbit
description: Panduan dua tahap untuk memindahkan analitik dari Rybbit ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Rybbit

Ekspor laporan CSV harian dari Rybbit (baik melalui cloud maupun hosting sendiri), lalu unggah ke bagian **Pengaturan Situs → Riwayat Impor** `/dashboard/sites/<siteId>/settings#import-history`.

## 2. Padanan fitur Rybbit di A7s

Proses pengisian Rybit `script.js` dari `app.rybbit.io/api/script.js` (`11.53 KB` gzip diukur — 5,9 kali lebih berat daripada A7s) dan melacak peristiwa khusus melalui `window.rybbit.event(name, props)`.

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | Skrip A7s (kompresi gzip — `1.95 KB` 5,9 kali lebih ringan, `data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | Otomatis saat perubahan rute melalui API History |
| `window.rybbit.identify(userId)` | Lewati PII — pertahankan penggunaan cookie pada A7s dan tambahkan webhook dari Stripe/Creem/Waffo |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Rybbit](/id/vs/rybbit) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/rybbit.md
Pindahkan analitik proyek ini dari Rybbit ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Rybbit.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Rybbit dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Salin setiap panggilan `window.rybbit?.event(name, props)` ke `window.a7s?.(name, props)` (hapus data pribadi).
- Lewati `rybbit.pageview()` (Pelacakan rute SPA secara otomatis) dan lewati `rybbit.identify()`.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: menghapus `app.rybbit.io/api/script.js` (atau skrip Rybbit yang di-host sendiri), `rybbit` panggilan, dan variabel lingkungan Rybbit site-id.
```
