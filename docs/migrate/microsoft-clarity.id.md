---
title: Microsoft Clarity
description: Sebuah perintah yang menginstal A7s bersamaan atau sebagai pengganti Microsoft Clarity, dengan fitur "scroll depth" yang diaktifkan.
---

Microsoft Clarity mencatat sesi DOM dan peta panas melalui `clarity.ms/tag/…` dan peristiwa khusus melalui `window.clarity("event", name)`. A7s menggantikan perekam yang berat untuk lalu lintas harian yang cepat, analisis AI, dan pendapatan (atau berjalan berdampingan dengan perekam tersebut).

| Microsoft Clarity | A7s |
| --- | --- |
| tag inline Clarity (`clarity.ms`) | tag skrip A7s |
| Peta panas pergeseran (perekaman DOM) | `data-scroll-depth` (persentase kedalaman gulir + waktu, ringan) |
| `clarity('event', 'signup')` | `a7s('signup')` |
| `clarity('identify', ...)` | Jangan mengirimkan informasi identifikasi pribadi. |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap [A7s vs Microsoft Clarity](/id/vs/microsoft-clarity).

## Prompt

```text
Kunci situs A7s saya adalah SITE_KEY. Pindahkan analitik proyek ini dari Microsoft Clarity ke A7s dalam dua langkah. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, jalankan berdampingan:
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di sebelah skrip Microsoft Clarity:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-scroll-depth src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman secara otomatis, termasuk perubahan rute. Jangan tambahkan pemanggilan untuk tampilan halaman.
- Di samping setiap panggilan `window.clarity?.('event', name)`, tambahkan window.a7s?.(name).
- JANGAN salin panggilan clarity('identify', ...) atau kirim alamat email maupun nama pengguna ke A7s.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Terakhir, cantumkan setiap peristiwa yang berhasil dipetakan dan yang tidak dapat dipetakan.

Langkah 2, hanya ketika saya meminta: hapus cuplikan kode `clarity.ms`, impor `@microsoft/clarity`, setiap panggilan `clarity()`, dan variabel lingkungan `Clarity project id`.
```
