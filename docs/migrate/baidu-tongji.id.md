---
title: Baidu Tongji
description: Sebuah perintah yang memindahkan situs dari Baidu Tongji (`hm.js`) ke A7s, dan memetakan `_hmt.push` peristiwa.
---

Baidu Tongji memuat `hm.baidu.com/hm.js` dan mengirimkan peristiwa ke `window._hmt`. A7s secara native melacak rute SPA, memuat kurang dari 2 KB secara global, dan mendeteksi asisten AI berbahasa Mandarin dan global (DeepSeek, Doubao, Kimi, Qwen, Yuanbao, ChatGPT, Claude, Perplexity).

| Baidu Tongji | A7s |
| --- | --- |
| `hm.baidu.com/hm.js` | Tag `<script>` dalam kode A7s |
| `_hmt.push(['_trackPageview', url])` | Otomatis (termasuk rute SPA) |
| `_hmt.push(['_trackEvent', cat, act, lbl, val])` | `a7s(act || cat, { category: cat, label: lbl, value: val })` |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options) dan [perbandingan lengkap A7s vs Baidu Tongji](/id/vs/baidu-tongji).

## Prompt

```text
Kunci situs A7s saya adalah SITE_KEY. Pindahkan analitik proyek ini dari Baidu Tongji ke A7s dalam dua langkah. Lakukan langkah 1 sekarang, lalu berhenti.

Langkah 1, jalankan berdampingan:
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di sebelah skrip Baidu Tongji:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman secara otomatis, termasuk perubahan rute. Jangan tambahkan pemanggilan untuk tampilan halaman.
- Di samping setiap _hmt.push(['_trackEvent', category, action, optLabel, optValue]), tambahkan window.a7s?.(action || category, { category, label: optLabel, value: optValue }).
- Lewati pemanggilan _trackPageview karena A7s menghitung perubahan rute SPA secara otomatis.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Terakhir, cantumkan setiap peristiwa yang berhasil dipetakan dan yang tidak dapat dipetakan.

Langkah 2, hanya ketika saya meminta: hapus bagian kode `hm.baidu.com/hm.js`, pengaturan array `_hmt`, setiap panggilan `_hmt.push()`, dan variabel lingkungan ID situs Baidu apa pun.
```
