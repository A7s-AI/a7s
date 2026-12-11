---
title: Hotjar (Contentsquare)
description: Panduan dua tahap untuk memindahkan analitik dari Hotjar (Contentsquare) ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Hotjar (Contentsquare)

Hotjar / Contentsquare berfokus pada rekaman sesi, bukan ekspor riwayat tampilan halaman. Segera pasang A7s berdampingan agar skrip 1,95 KB-nya mulai mencatat lalu lintas, crawler AI, dan konversi sejak hari pertama.

## 2. Padanan fitur Hotjar (Contentsquare) di A7s

Hotjar / Contentsquare menyisipkan tag pelacakan berbasis cookie yang signifikan (`~35–55 KB+` / `static.hotjar.com` / `t.contentsquare.net`) dan memicu peristiwa melalui `hj('event', name)`.

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Tag Hotjar / Contentsquare (`~38 KB+` gzip, cookie) | Skrip A7s (`1.95 KB` gzip, sekitar 20 kali lebih kecil, tanpa banner cookie) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | Otomatis saat rute berubah melalui History API |
| `hj('identify', ...)` | Lewati data pribadi (PII) — tidak ada data pribadi yang dikirim ke A7s |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami yang telah diuji secara langsung antara [A7s vs Hotjar (Contentsquare)](/id/vs/hotjar).

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/hotjar.md
Pindahkan analitik proyek ini dari Hotjar (Contentsquare) ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Hotjar (Contentsquare).

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Hotjar (Contentsquare) dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Tambahkan snippet A7s bersama dengan tag Hotjar / Contentsquare yang sudah ada, tanpa menghapus tag Hotjar terlebih dahulu.
- Tambahkan pemanggilan `window.a7s?.(name)` di samping setiap `hj('event', name)`.
- Lewati `hj('stateChange')` (aplikasi secara otomatis melacak rute SPA) dan jangan pernah membuat duplikat `hj('identify')`.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: menghapus potongan `static.hotjar.com` / `t.contentsquare.net`, paket `@hotjar/browser`, dan semua panggilan `hj()`.
```
