---
title: GoatCounter
description: Panduan dua tahap untuk memindahkan analitik dari GoatCounter ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari GoatCounter

Ekspor file CSV GoatCounter Anda (**Pengaturan → Ekspor**) dan unggah ke **Pengaturan Situs → Sejarah Impor** (`/dashboard/sites/<siteId>/settings#import-history`). A7s secara otomatis menghilangkan duplikasi dan melindungi tanggal perubahan.

## 2. Padanan fitur GoatCounter di A7s

GoatCounter sedang dimuat `count.js` dari `gc.zgo.at` (`3.25 KB` gzip diukur — 67% lebih berat daripada A7s) dan melacak peristiwa khusus melalui `window.goatcounter.count({ path, event: true })`.

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | Skrip A7s`1.95 KB` gzip — 67% lebih ringan `data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (jumlah tampilan halaman) | Otomatis saat halaman dimuat dan perubahan rute melalui History API |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami yang telah diuji secara langsung [perbandingan A7s vs GoatCounter](/id/vs/goatcounter).

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/goatcounter.md
Pindahkan analitik proyek ini dari GoatCounter ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus GoatCounter.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus GoatCounter dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Salin setiap panggilan kejadian `goatcounter.count({ path, title, event: true })` ke `window.a7s?.(path || title)`.
- Lewati panggilan tampilan halaman sederhana `goatcounter.count()` — Kamera A7s secara otomatis melacak rute SPA.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: hapus panggilan `gc.zgo.at/count.js`, `data-goatcounter`, dan semua panggilan `window.goatcounter.*`.
```
