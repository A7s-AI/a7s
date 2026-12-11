---
title: Clicky Web Analytics
description: Panduan dua tahap untuk memindahkan analitik dari Clicky Web Analytics ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Clicky Web Analytics

Ekspor laporan CSV harian dari Clicky dan unggah ke bagian **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Clicky Web Analytics di A7s

Clicky memuat skrip-skrip lama dari `static.getclicky.com` dan mencatat tujuan-tujuan khusus melalui `clicky.goal(id, revenue)` dan `clicky.log(href, title, type)`.

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | Skrip A7s`1.95 KB` gzip, tanpa cookie) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Clicky Web Analytics](/id/vs/clicky) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/clicky.md
Pindahkan analitik proyek ini dari Clicky Web Analytics ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Clicky Web Analytics.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Clicky Web Analytics dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Pantulkan `clicky.log(href, title, 'click'|'download'|'outbound')` ke `window.a7s?.(title || href)`.
- Untuk `clicky.goal(name, revenue)`, gunakan nilai `window.a7s?.('revenue', { amount: revenue, currency, orderId })` ketika ini adalah pembayaran yang sebenarnya (jangan membuat ID pesanan sembarangan).
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: hapus `static.getclicky.com` skrip, `clicky_site_ids`, piksel pelacakan "noscript", dan semua `clicky.*()` panggilan.
```
