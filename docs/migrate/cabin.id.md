---
title: Cabin Analytics
description: Panduan dua tahap untuk memindahkan analitik dari Cabin Analytics ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Cabin Analytics

Ekspor laporan CSV dari Cabin sebelum masa retensi gratis 30 hari berakhir, lalu unggah ke **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Cabin Analytics di A7s

Cabin memuat `hello.js` dari `scripts.withcabin.com` (ukuran terukur `1.93 KB` dengan gzip) dan mencatat peristiwa melalui `cabin.event(name)`.

| Cabin Analytics | A7s |
| --- | --- |
| `scripts.withcabin.com/hello.js` | Skrip A7s`1.95 KB` gzip, tingkatan gratis yang 10 kali lebih besar |
| `cabin.event('Newsletter Signup')` | `a7s('Newsletter Signup')` |
| Hanya mencatat kunjungan dasar | A7s juga mencatat 25+ perayap AI dan pendapatan dari Stripe/Creem/Waffo, serta menyediakan 41 alat MCP |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Cabin Analytics](/id/vs/cabin) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/cabin.md
Pindahkan analitik proyek ini dari Cabin Analytics ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Cabin Analytics.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Cabin Analytics dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Salin setiap panggilan `window.cabin?.event(name)` ke `window.a7s?.(name)`.
- Tidak diperlukan panggilan manual untuk tampilan halaman — A7s secara otomatis melacak transisi SPA.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: hapus `scripts.withcabin.com/hello.js` dan semua panggilan `cabin.event()`.
```
