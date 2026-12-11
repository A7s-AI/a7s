---
title: Peec AI
description: Panduan dua tahap untuk memindahkan analitik dari Peec AI ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Meningkatkan dari Peec AI ke telemetri AI dari sumber sendiri

Peec AI beroperasi di luar situs web Anda melalui polling prompt sintetis dan tidak memiliki riwayat situs pihak pertama untuk diekspor. Menambahkan A7s membutuhkan waktu 60 detik dan segera memulai pencatatan **data** asli `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, dan `PerplexityBot`, serta klik rujukan AI dan pendapatan Stripe/Creem/Waffo.

## 2. Padanan fitur Peec AI di A7s

Peec AI tidak memiliki skrip pelacakan di situs Anda. A7s menambahkan satu tag `1.95 KB` gzip (ditambah middleware sisi server opsional untuk bot AI di tepi jaringan) untuk mengubah tebakan GEO sintetis menjadi bukti lalu lintas dan pendapatan dari sumber internal.

| Peec AI | A7s |
| --- | --- |
| Pemeriksaan prompt sintetis eksternal (harga: $95–$495/bulan) | A7s: Alat pencari AI bawaan + fitur rujukan + dasbor pendapatan (0–19 dolar/bulan) |
| Tidak ada catatan akses log yang sebenarnya dari crawler AI. | 25+ bot AI yang dipantau secara otomatis (GPTBot, ClaudeBot, PerplexityBot — tanpa biaya) |
| Tidak ada atribusi yang jelas antara ChatGPT/Perplexity dan Stripe. | Referensi AI asli → Saluran pendapatan Stripe / Creem / Waffo |
| Tidak ada agen pengembang kode MCP | 41 alat MCP asli untuk Claude Code, Cursor & Codex |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Peec AI](/id/vs/peec-ai) yang telah diuji secara langsung.

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/peec-ai.md
Pindahkan analitik proyek ini dari Peec AI ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Peec AI.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Peec AI dahulu:
- Tambahkan kedua baris berikut satu kali, dalam urutan ini, di dalam <head> setiap halaman:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip otomatis menghitung tayangan halaman dan perpindahan rute SPA. Jangan tambahkan panggilan untuk mencatat tayangan halaman secara manual.
- Tambahkan dua baris kode A7s di dalam `<head>` di setiap halaman untuk mulai melacak pengunjung manusia yang sebenarnya, rujukan dari AI (seperti ChatGPT, Perplexity, Claude, Gemini), dan konversi secara langsung.
- Jika repositori ini memiliki middleware server / proxy edge (Next.js, Cloudflare Workers, TanStack Start, Express), periksa https://a7s.ai/id/docs/server-side.md dan sarankan untuk menambahkan forwarder AI-crawler yang ringan sehingga bot-bot non-JS seperti GPTBot dan ClaudeBot dapat dideteksi dengan akurasi 100%.
- JANGAN menghapus data analitik yang sudah ada terlebih dahulu; laporkan file yang telah dimodifikasi dan verifikasi apakah tag dapat dimuat dengan benar.
- Jangan kirim alamat email, nama, atau data pribadi lain ke A7s.
- Jalankan pemeriksaan tipe dan pengujian proyek. Cantumkan berkas yang diubah serta semua peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA ketika saya secara eksplisit mengonfirmasi setelah memverifikasi kesamaan: batalkan langganan Peec AI Anda sebesar $95–$495/bulan setelah crawler AI pihak pertama A7s dan angka pendapatan mulai tersedia.
```
