---
title: Masukan dan dukungan
description: Di mana melaporkan bug, meminta fitur, meningkatkan dokumentasi, dan menghubungi kami melalui email.
---

A7s menyimpan dokumentasi resmi (dalam 8 bahasa) dan pelacakan masalah publik di repositori GitHub publik: [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s).

Untuk bug produk, permintaan fitur, dan perbaikan dokumentasi, GitHub adalah cara tercepat – semua orang dapat mencari utas yang ada, memberikan suara positif pada ide, dan mengikuti perkembangan. Untuk masalah terkait akun pribadi, penagihan, atau keamanan, kirimkan email kepada kami.

| Yang Anda butuhkan | Tempat untuk menghubungi |
| --- | --- |
| Laporkan bug di dasbor, skrip, API, atau MCP | [Buka laporan bug](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| Usulkan fitur, integrasi, atau alat MCP baru | [Ajukan permintaan fitur](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| Perbaiki kesalahan ketik, tambahkan tangkapan layar/video, atau perbaiki terjemahan | [Buka masalah di dokumentasi](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) atau ajukan permintaan pull |
| Akun, pembayaran, pengembalian dana, privasi, atau keamanan | Email [support@a7s.ai](mailto:support@a7s.ai) |

## Laporkan bug dan minta fitur di GitHub

Mulai dari [pemilih masalah](https://github.com/A7s-AI/a7s/issues/new/choose) atau telusuri [masalah yang ada](https://github.com/A7s-AI/a7s/issues) terlebih dahulu. Anda dapat menulis dalam **Bahasa Inggris** atau **Bahasa Mandarin**.

- **Laporan bug**: dengan mengklik **Laporkan bug** dari halaman mana pun di `a7s.ai`, informasi versi rilis saat ini akan terisi secara otomatis. Jika Anda membuka masalah langsung di GitHub dan meninggalkan kolom versi kosong, sistem otomatis kami akan mengisinya dari [`https://a7s.ai/api/version`](https://a7s.ai/api/version). Menyertakan langkah-langkah reproduksi, area yang terpengaruh, dan browser atau klien agen AI Anda membantu kami untuk mereproduksi dan mengirimkan perbaikan lebih cepat.
- **Permintaan fitur**: beri tahu kami apa yang ingin Anda ukur atau otomatiskan — misalnya, konektor pembayaran baru, sumber migrasi, breakdown dasbor, atau alat MCP.

## Tingkatkan dokumentasi ini di GitHub

Setiap halaman di `a7s.ai/docs` — termasuk titik akhir yang dapat dibaca oleh agen `.md`, tangkapan layar, dan video panduan — disinkronkan langsung dari direktori [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) milik `A7s-AI/a7s`.

- Klik **Edit di GitHub** di bagian atas atau bawah halaman untuk langsung menuju file yang tepat dalam bahasa Anda saat ini (`docs/<slug>.md` untuk Bahasa Inggris, `docs/<slug>.<locale>.md` untuk terjemahan).
- Gambar (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.avif`) dan video pendek (`.mp4`, `.webm`, hingga 50 MB) berada di `docs/media/` dan dirujuk dengan jalur relatif sehingga dapat ditampilkan baik di GitHub maupun di `a7s.ai`.
- Sebelum membuka permintaan pull, Anda dapat menjalankan `node scripts/validate-docs.mjs` secara lokal. Panduan pemformatan dan terjemahan lengkap tersedia di [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md).

## Catatan perubahan dan versi saat ini

- **Catatan rilis**: [CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) melacak setiap rilis publik.
- **Titik akhir versi langsung**: [`https://a7s.ai/api/version`](https://a7s.ai/api/version) mengembalikan rilis CalVer yang sedang diterapkan tanpa otentikasi.

## Dukungan dan keamanan melalui email

Kirim email ke [support@a7s.ai](mailto:support@a7s.ai) untuk hal-hal pribadi:

- Pertanyaan penagihan, faktur, dan pengembalian pembayaran pertama selama 14 hari (lihat [Rencana dan batasan](/id/docs/plans-and-limits))
- Transfer kepemilikan ruang kerja, permintaan pemulihan akun, atau penghapusan data
- Kerentanan keamanan atau hal-hal apa pun yang melibatkan data pribadi

> **Jaga kerahasiaan dari isu publik:** jangan menempelkan kunci API ruang kerja (`a7s_sk_...`), token OAuth, rahasia tanda tangan webhook, atau token berbagi pribadi (`#auth=a7s_share_...`) ke isu atau permintaan pull di GitHub.
