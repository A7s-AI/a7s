---
title: Clicky Web Analytics
description: Panduan dua tahap untuk memindahkan analitik dari Clicky Web Analytics ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Clicky Web Analytics

Ekspor laporan CSV harian dari Clicky dan unggah ke bagian **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Clicky Web Analytics di A7s

Clicky memuat skrip-skrip lama dari `static.getclicky.com` dan mencatat tujuan-tujuan khusus melalui `clicky.goal(id, revenue)` dan `clicky.log(href, title, type)`.

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | Skrip A7s (`1.95 KB` gzip, tanpa cookie) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Clicky Web Analytics](/id/vs/clicky) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/clicky.md
Pindahkan analitik proyek ini dari Clicky Web Analytics ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Clicky Web Analytics.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Clicky Web Analytics dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Tambahkan pemanggilan `window.a7s?.(title || href)` di samping `clicky.log(href, title, 'click'|'download'|'outbound')`.
- Untuk `clicky.goal(name, revenue)`, gunakan nilai `window.a7s?.('revenue', { amount: revenue, currency, orderId })` ketika ini adalah pembayaran yang sebenarnya (jangan membuat ID pesanan sembarangan).
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: hapus `static.getclicky.com` skrip, `clicky_site_ids`, piksel pelacakan "noscript", dan semua `clicky.*()` panggilan.
```
