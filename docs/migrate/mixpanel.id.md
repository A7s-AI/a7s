---
title: Mixpanel
description: Panduan dua tahap untuk memindahkan analitik dari Mixpanel ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Mixpanel

Ekspor ringkasan lalu lintas web harian dalam format CSV dari Mixpanel Insights, dan unggah ke **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Mixpanel di A7s

Mixpanel menyediakan SDK browser yang berupa `40.92 KB` gzip (`128.6 KB` mentah) — **yang 21 kali lebih berat daripada A7s** — menggunakan `mixpanel.track(name, props)` dan `mixpanel.identify()`.

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | Skrip A7s (`1.95 KB` gzip — 21 kali lebih ringan, tanpa cookie) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | Otomatis saat halaman dimuat dan perubahan rute melalui History API |
| `mixpanel.identify()` / `mixpanel.people.set()` | Lewati data pribadi (PII) — pertahankan tampilan banner GDPR pada A7s dan gunakan webhook Stripe/Creem/Waffo. |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Mixpanel](/id/vs/mixpanel) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/mixpanel.md
Pindahkan analitik proyek ini dari Mixpanel ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Mixpanel.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Mixpanel dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Strategi pemasaran/konversi menggunakan kunci (atau fitur) refleksi `mixpanel.track(name, props)` permintaan `window.a7s?.(name, cleanProps)`, menghapus semua informasi pribadi (PII) seperti alamat email/nama/userId.
- Lewati `mixpanel.track_pageview()`, `mixpanel.identify()`, dan `mixpanel.people.*()`.
- Perhatikan apakah Mixpanel masih diperlukan di dalam layar produk yang sudah terautentikasi sebelum penghapusan tahap 2.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: menghapus bagian `mixpanel-browser` / cuplikan CDN, `mixpanel.init()`, dan panggilan ke situs pemasaran `mixpanel.*()`.
```
