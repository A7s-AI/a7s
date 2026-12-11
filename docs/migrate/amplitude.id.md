---
title: Amplitude
description: Panduan dua tahap untuk memindahkan analitik dari Amplitude ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Amplitude

Ekspor ringkasan lalu lintas web harian dalam format CSV dari Amplitude Charts, dan unggah ke **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Amplitude di A7s

Amplitude memuat SDK peramban `34.69 KB` gzip (`129.2 KB` mentah) — **17,8 kali lebih berat daripada A7s** — menggunakan `amplitude.track(name, props)` dan `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` gzip) | Skrip A7s (`1.95 KB` gzip — 17,8 kali lebih ringan, tanpa MTU sintetis) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` atau webhook asli dari Stripe/Creem/Waffo |
| `amplitude.setUserId()` / `amplitude.identify()` | Lewati informasi identifikasi pribadi (PII) — pertahankan halaman publik tanpa penggunaan cookie. |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Amplitude](/id/vs/amplitude) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/amplitude.md
Pindahkan analitik proyek ini dari Amplitude ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Amplitude.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Amplitude dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Konversi/pemasaran melalui cermin `amplitude.track(name, props)` permintaan `window.a7s?.(name, cleanProps)` (hapus semua informasi identifikasi pribadi).
- Lewati `amplitude.setUserId()` dan `amplitude.identify()`.
- Pastikan nilai Amplitude tetap tidak berubah pada Tahap 1, sehingga kita dapat membandingkan angka dengan jelas.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: menghapus tag `@amplitude/analytics-browser` / CDN, `amplitude.init()`, dan panggilan ke situs publik `amplitude.*()`.
```
