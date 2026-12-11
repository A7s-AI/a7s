---
title: Piwik PRO
description: Panduan dua tahap untuk memindahkan analitik dari Piwik PRO ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Piwik PRO

Ekspor laporan CSV harian dari Piwik PRO Analytics dan unggah ke **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`). A7s secara otomatis mendukung delimiter CSV `,` dan Eropa `;`.

## 2. Padanan fitur Piwik PRO di A7s

Piwik PRO memuat Tag Manager + Consent Manager + container Analitik dari `*.containers.piwik.pro` dan melacak peristiwa melalui `_paq.push(['trackEvent', ...])`.

| Piwik PRO | A7s |
| --- | --- |
| Kontainer Piwik PRO + Pengelola Persetujuan (`18–35 KB+`) | Skrip A7s (`1.95 KB` gzip, tanpa cookie — tidak diperlukan banner persetujuan) |
| `_paq.push(['trackEvent', cat, action, name])` | `a7s(action, { category: cat, label: name })` |
| `_paq.push(['trackPageView'])` | Otomatis saat halaman dimuat dan perubahan rute melalui History API |
| Pemuatan banner CMP yang dihitung sebagai action | Tidak diperlukan dalam mode tanpa cookie A7s |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Piwik PRO](/id/vs/piwik-pro) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/piwik-pro.md
Pindahkan analitik proyek ini dari Piwik PRO ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Piwik PRO.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Piwik PRO dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Tambahkan potongan kode A7s di sebelah wadah Piwik PRO tanpa menghapus Piwik PRO terlebih dahulu.
- Tambahkan pemanggilan `window.a7s?.(action, { category, label: name })` di samping setiap `_paq.push(['trackEvent', category, action, name])`.
- Lewati `trackPageView` dan `setUserId` (tanpa informasi pribadi).
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: menghapus tag `*.containers.piwik.pro`, skrip Piwik PRO Consent Manager, dan semua panggilan `_paq.push()`.
```
