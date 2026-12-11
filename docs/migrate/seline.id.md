---
title: Seline
description: Panduan dua tahap untuk memindahkan analitik dari Seline ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Seline

Ekspor statistik CSV dari dasbor proyek Seline Anda dan unggah ke **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`). A7s secara otomatis mencatat tanggal, jumlah tampilan halaman, pengunjung, dan jalur dengan perlindungan bawaan.

## 2. Padanan fitur Seline di A7s

Seline sedang dimuat `seline.js` dari `cdn.seline.com` (`1.88 KB` gzip (diukur), dan melacak kejadian melalui `seline.track(name, data)` dan `data-sln-event`.

| Seline | A7s |
| --- | --- |
| Skrip Seline (`cdn.seline.com/seline.js`, `data-token`) | Skrip A7s (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `seline.track('Signup', { tier: 'pro' })` | `a7s('Signup', { tier: 'pro' })` |
| `data-sln-event="upgrade"` | `data-a7s-event="upgrade"` |
| `seline.setUser(...)` (Informasi Pribadi) | Lewati PII — hubungkan webhook Stripe/Creem/Waffo secara langsung di A7s |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Seline](/id/vs/seline) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/seline.md
Pindahkan analitik proyek ini dari Seline ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Seline.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Seline dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Salin setiap panggilan `seline.track(name, props)` ke `window.a7s?.(name, props)` (hapus informasi pribadi seperti alamat email/nama dari properti).
- Selain `data-sln-event` atribut, tambahkan `data-a7s-event`.
- JANGAN mencerminkan `seline.setUser()` dengan email atau data pribadi — Do (A7s) tetap berfungsi tanpa cookie dan secara otomatis mencatat pendapatan melalui webhook dari Stripe/Creem/Waffo.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: menghapus impor `cdn.seline.com/seline.js`, `@seline-analytics/web`, panggilan `seline.*()`, dan atribut `data-sln-*`.
```
