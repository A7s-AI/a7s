---
title: Amplitude
description: Panduan dua tahap untuk memindahkan analitik dari Amplitude ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Amplitude

Ekspor ringkasan lalu lintas web harian dalam format CSV dari Amplitude Charts, dan unggah ke **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Amplitude di A7s

Amplitude memuat SDK peramban `34.69 KB` gzip (`129.2 KB` mentah) — **17,8 kali lebih berat daripada A7s** — menggunakan `amplitude.track(name, props)` dan `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` gzip) | Skrip A7s (`1.95 KB` gzip — 17,8 kali lebih ringan, tanpa MTU sintetis) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` atau webhook asli dari Stripe/Creem/Waffo |
| `amplitude.setUserId()` / `amplitude.identify()` | Lewati informasi identifikasi pribadi (PII) — pertahankan halaman publik tanpa penggunaan cookie. |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Amplitude](/id/vs/amplitude) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/amplitude.md
Pindahkan analitik proyek ini dari Amplitude ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Amplitude.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Amplitude dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Di samping setiap `amplitude.track(name, props)` untuk peristiwa pemasaran/konversi, tambahkan `window.a7s?.(name, cleanProps)`; hapus email, nama, userId, dan PII lainnya.
- Lewati `amplitude.setUserId()` dan `amplitude.identify()`.
- Pertahankan kode Amplitude tanpa perubahan pada Tahap 1 agar kita dapat membandingkan data dengan jelas.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: menghapus tag `@amplitude/analytics-browser` / CDN, `amplitude.init()`, dan panggilan ke situs publik `amplitude.*()`.
```
