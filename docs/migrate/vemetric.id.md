---
title: Vemetric
description: Panduan dua tahap untuk memindahkan analitik dari Vemetric ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Vemetric

Ekspor data CSV harian apa pun yang tersedia dari Vemetric sebelum periode retensi gratis 1 bulan berakhir, dan unggah ke **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Vemetric di A7s

Vemetric memuat `main.js` dari `cdn.vemetric.com` (dengan ukuran terkompresi `2.57 KB`), dan melacak kejadian melalui `vmtr.trackEvent(name, { eventData })` atau `data-vmtrc`.

| Vemetric | A7s |
| --- | --- |
| Skrip Vemetric (`cdn.vemetric.com/main.js`, `data-token`) | Skrip A7s (`1.95 KB` gzip, `data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | Lewati PII — lakukan pembayaran secara langsung melalui Stripe/Creem/Waffo |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Vemetric](/id/vs/vemetric) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/vemetric.md
Pindahkan analitik proyek ini dari Vemetric ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Vemetric.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Vemetric dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Salin setiap panggilan `vmtr.trackEvent(name, opts)` atau `window.vmtr?.('trackEvent', ...)` ke `window.a7s?.(name, opts?.eventData)`.
- Selain `data-vmtrc` atribut, tambahkan `data-a7s-event`.
- JANGAN mengirimkan email/nama pengguna `vmtr.identify()` ke orang lain.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: menghapus paket SDK `cdn.vemetric.com/main.js`, `@vemetric/*`, panggilan `vmtr.*()`, dan atribut `data-vmtrc*`.
```
