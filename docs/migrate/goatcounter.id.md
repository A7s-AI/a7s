---
title: GoatCounter
description: Panduan dua tahap untuk memindahkan analitik dari GoatCounter ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari GoatCounter

Ekspor file CSV GoatCounter Anda (**Pengaturan → Ekspor**) dan unggah ke **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`). A7s secara otomatis menghilangkan duplikasi dan melindungi tanggal perubahan.

## 2. Padanan fitur GoatCounter di A7s

GoatCounter sedang dimuat `count.js` dari `gc.zgo.at` (`3.25 KB` gzip diukur — 67% lebih berat daripada A7s) dan melacak peristiwa khusus melalui `window.goatcounter.count({ path, event: true })`.

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | Skrip A7s (`1.95 KB` gzip, lebih kecil, `data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (jumlah tampilan halaman) | Otomatis saat halaman dimuat dan perubahan rute melalui History API |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami yang telah diuji secara langsung [perbandingan A7s vs GoatCounter](/id/vs/goatcounter).

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/goatcounter.md
Pindahkan analitik proyek ini dari GoatCounter ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus GoatCounter.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus GoatCounter dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Salin setiap panggilan kejadian `goatcounter.count({ path, title, event: true })` ke `window.a7s?.(path || title)`.
- Lewati pemanggilan tampilan halaman biasa `goatcounter.count()` — A7s melacak rute SPA secara otomatis.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: hapus panggilan `gc.zgo.at/count.js`, `data-goatcounter`, dan semua panggilan `window.goatcounter.*`.
```
