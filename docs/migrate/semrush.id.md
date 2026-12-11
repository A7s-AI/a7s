---
title: Semrush AI Visibility
description: Panduan dua tahap untuk memindahkan analitik dari Semrush AI Visibility ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Tingkatkan dari fitur AI Visibility di Semrush ke pelacakan AI dari sumber sendiri

Alat Visibilitas AI dari Semrush seharga $99/bulan per domain memperkirakan penyebutan merek secara eksternal tanpa perlu memasang tag situs. Tambahkan A7s dalam 60 detik di semua domain Anda (10 situs dengan harga $9/bulan, tanpa batas dengan harga $19/bulan) untuk menangkap 100% crawler AI yang sebenarnya, referensi AI yang sebenarnya, dan pendapatan Stripe/Creem/Waffo yang sebenarnya.

## 2. Padanan fitur Semrush AI Visibility di A7s

Semrush menyediakan perkiraan eksternal dan saran yang disintesis; A7s menambahkan `1.95 KB` *   Alat pelacakan pihak pertama + pengirim data tambahan (crawler) berbasis AI (opsional) + 41 alat MCP.

| Semrush AI Visibility | A7s |
| --- | --- |
| $99/bulan untuk VISIBILITAS AI per DOMAIN (25 pertanyaan) | A7s: Gratis / $0 / $9 (untuk 10 situs) / $19/bulan (tanpa batas situs) |
| Perkiraan lalu lintas dari pihak ketiga | 100% sesi manusia asli tanpa pengambilan sampel & lebih dari 25 *crawler* AI tanpa biaya |
| Tidak ada atribusi pendapatan | Atribusi webhook asli untuk Stripe, Creem, dan Waffo |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Semrush AI Visibility](/id/vs/semrush) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/semrush.md
Pindahkan analitik proyek ini dari Semrush AI Visibility ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Semrush AI Visibility.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Semrush AI Visibility dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Tambahkan dua baris kode A7s di dalam `<head>` di setiap halaman untuk menangkap 100% lalu lintas manusia yang sebenarnya, referensi dari AI, dan konversi di semua domain.
- Jika repositori menggunakan middleware edge/server, periksa https://a7s.ai/id/docs/server-side.md untuk menangkap crawler AI tanpa antarmuka (seperti GPTBot, ClaudeBot, PerplexityBot) secara langsung.
- Laporkan file yang telah dimodifikasi dan verifikasi apakah skrip dapat berjalan dengan lancar.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengkonfirmasi setelah memverifikasi kesamaan: batalkan add-on "Semrush AI Visibility" senilai $99/domain setelah fitur AI dan pelacakan pendapatan pihak pertama A7s tersedia.
```
