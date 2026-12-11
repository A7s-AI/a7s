---
title: Otterly.AI
description: Panduan dua tahap untuk memindahkan analitik dari Otterly.AI ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Tingkatkan dari Otterly.AI ke sistem telemetri AI dari sumber sendiri

Otterly.AI beroperasi secara eksternal melalui kredit prompt dan tidak mengumpulkan data sesi dari situs web pihak pertama. Instalasi A7s hanya memerlukan satu tag dan langsung mengungkapkan kunjungan crawler AI yang sebenarnya (tanpa biaya), lalu lintas rujukan LLM yang sebenarnya, serta pendapatan dari Stripe/Creem/Waffo—selain 41 alat MCP yang termasuk bahkan pada versi gratis.

## 2. Padanan fitur Otterly.AI di A7s

Otterly.AI tidak menginstal skrip situs apa pun dan mengunci API/MCP di bawah paket Standard seharga $189/bulan. A7s memberikan Anda `1.95 KB` tag tanpa cookie + 41 alat dari `$0`.

| Otterly.AI | A7s |
| --- | --- |
| 16–400 *prompt* sintetis (harga: $29 → $189 → $489/bulan) | A7s: Alat web + crawler AI + referensi AI (biaya $0–$19/bulan) |
| API/MCP dengan harga $189/bulan untuk paket standar | 41 alat MCP asli termasuk dalam setiap rencana (termasuk rencana gratis seharga $0) |
| Tidak dapat mengukur jumlah klik atau nilai dolar yang sebenarnya dari AI. | Pendapatan dari Real ChatGPT / Perplexity / Claude → Stripe / Creem / Waffo |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami yang telah diuji secara langsung antara [A7s vs Otterly.AI](/id/vs/otterly-ai).

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/otterly-ai.md
Pindahkan analitik proyek ini dari Otterly.AI ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Otterly.AI.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Otterly.AI dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Tambahkan dua baris kode A7s di dalam `<head>` di setiap halaman untuk mencatat kunjungan manusia secara langsung dan rujukan dari AI secara instan.
- Jika proyek menggunakan middleware edge/server, periksa https://a7s.ai/id/docs/server-side.md dan usulkan penerus data crawler AI yang ringan agar bot headless (GPTBot, ClaudeBot, PerplexityBot) tercatat tanpa bergantung pada JavaScript.
- Hubungkan A7s MCP (https://a7s.ai/id/docs/mcp.md) sehingga Anda dapat menanyakan lalu lintas dan pendapatan AI secara langsung dari IDE.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: batalkan langganan Otterly.AI sebesar $29–$489/bulan Anda setelah dasbor AI dan pendapatan pihak pertama A7s tersedia.
```
