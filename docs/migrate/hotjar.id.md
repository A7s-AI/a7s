---
title: Hotjar (Contentsquare)
description: Panduan dua tahap untuk memindahkan analitik dari Hotjar (Contentsquare) ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Hotjar (Contentsquare)

Hotjar / Contentsquare berfokus pada perekaman sesi daripada ekspor data tampilan halaman historis. Instal A7s secara bersamaan segera sehingga Anda mulai menangkap lalu lintas yang bersih sebesar 1,95 KB, crawler AI, dan konversi sejak hari pertama.

## 2. Padanan fitur Hotjar (Contentsquare) di A7s

Hotjar / Contentsquare menyisipkan tag pelacakan berbasis cookie yang signifikan (`~35–55 KB+` / `static.hotjar.com` / `t.contentsquare.net`) dan memicu peristiwa melalui `hj('event', name)`.

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Tag Hotjar / Contentsquare`~38 KB+` gzip, cookie) | Skrip A7s (`1.95 KB` gzip — 20 kali lebih ringan, tanpa banner cookie) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | Otomatis saat perubahan rute melalui API History |
| `hj('identify', ...)` | Lewati data pribadi (PII) — tidak ada data pribadi yang dikirim ke A7s |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami yang telah diuji secara langsung antara [A7s vs Hotjar (Contentsquare)](/id/vs/hotjar).

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/hotjar.md
Pindahkan analitik proyek ini dari Hotjar (Contentsquare) ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Hotjar (Contentsquare).

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Hotjar (Contentsquare) dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Tambahkan snippet A7s bersama dengan tag Hotjar / Contentsquare yang sudah ada, tanpa menghapus tag Hotjar terlebih dahulu.
- Salin setiap panggilan `hj('event', name)` ke `window.a7s?.(name)`.
- Lewati `hj('stateChange')` (aplikasi secara otomatis melacak rute SPA) dan jangan pernah membuat duplikat `hj('identify')`.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: menghapus potongan `static.hotjar.com` / `t.contentsquare.net`, paket `@hotjar/browser`, dan semua panggilan `hj()`.
```
