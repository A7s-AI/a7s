---
title: MCP dan Ask AI
description: Tanyakan kepada Claude, ChatGPT, Cursor, Codex, atau OpenClaw tentang lalu lintas, perayap AI, radar SEO Search Console, galat di edge Cloudflare, pendapatan pembayaran, serta analisis SEO dan pertumbuhan AI melalui 41 alat MCP atau fitur Ask AI dengan 1 klik.
---

A7s memberikan asisten AI Anda **dua cara asli** untuk membaca data telemetri secara langsung dan menjalankan pemeriksaan SEO serta pertumbuhan berbasis AI:

1. **Server MCP (`https://a7s.ai/mcp`)** — **41 alat** yang berfungsi melalui OAuth 2.1 atau kunci API workspace (**18** alat analisis inti, ikhtisar workspace, kualitas sesi, GSC, Cloudflare & alat anotasi + **23** alat SEO & AI untuk pertumbuhan), siap digunakan dengan Claude Code, Cursor, Codex, VS Code, Claude Desktop, OpenClaw, dan ChatGPT.
2. **Gunakan AI (paket dasbor tanpa konfigurasi)** — klik **Gunakan AI** di bilah situs mana pun untuk berinteraksi dengan Copilot bawaan, atau salin/unduh ringkasan Markdown **19 bagian** (dengan 4 preset analisis) dan secara opsional buat dan sertakan kunci API baca-saja `stats:read` di dalam sebuah `curl` playbook.

![Dialog A7s dengan AI, yang memiliki 4 preset analisis, ekspor paket 19 bagian, dan kunci API baca-saja](./media/ask-ai-dialog-en.png)

Kedua pihak membaca angka yang sama persis seperti yang ditampilkan pada dasbor dan [API HTTP](/id/docs/api). Akses membaca (`stats:read`) adalah pengaturan default; alat untuk menulis dan melakukan transaksi harus dipilih secara eksplisit.

Alamat server MCP adalah:

```
https://a7s.ai/mcp
```

## Hubungkan MCP

Sebagian besar asisten terhubung hanya dengan alamat tersebut. Ketika Anda menambahkannya, asisten akan membuka halaman persetujuan A7s: masuk, pilih ruang kerja yang dapat dibacanya, dan klik **Izinkan** (lihat [Masuk & cakupan izin](#signing-in--permission-scopes)).

### claude.ai dan Claude Desktop

Di claude.ai atau Claude Desktop, buka **Pengaturan → Konektor**, pilih **Tambahkan konektor khusus**, beri nama **A7s**, dan masukkan `https://a7s.ai/mcp`. Claude akan membuka halaman masuk; setelah Anda mengizinkan, semua alat yang berwenang akan tersedia dalam obrolan Anda.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Kemudian, jalankan `/mcp` di Claude Code, pilih `a7s`, dan masuk.

### ChatGPT

Di ChatGPT, tambahkan konektor dengan URL `https://a7s.ai/mcp` dan autentikasi OAuth di bawah **Pengaturan → Aplikasi & Konektor** (dengan mode pengembang diaktifkan).

### Cursor

Dalam `~/.cursor/mcp.json` (semua proyek) atau `.cursor/mcp.json` (satu proyek):

```json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

Cursor menampilkan tombol "masuk" untuk server dalam pengaturan MCP-nya.

### VS Code

Pada `.vscode/mcp.json`:

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

VS Code meminta Anda untuk masuk ketika server pertama kali dimulai.

### Klien lain (Codex, OpenClaw, agen khusus)

Setiap klien yang menggunakan MCP melalui Streamable HTTP dapat terhubung menggunakan OAuth 2.1 atau [kunci API](#with-an-api-key).

## Gunakan AI (Paket tanpa konfigurasi + kunci API baca-saja)

Ketika Anda ingin memberikan konteks lengkap ke dalam obrolan web (seperti Claude, ChatGPT, atau Gemini), atau memberikan instruksi singkat kepada agen pemrograman tanpa menyiapkan MCP:

1. Buka dasbor situs mana pun dan klik **Tanyakan ke AI** (atau tekan `⌘K` → *Buka Tanyakan ke AI*).
2. Pilih **Ask AI Copilot** untuk berinteraksi langsung di dalam A7s, atau beralih ke **Export Packet** dan pilih salah satu dari 4 preset analisis: **Audit Anomali & Pertumbuhan**, **GEO & Visibilitas AI**, **Konversi & Tujuan**, atau **Ringkasan Eksekutif**.
3. *(Opsional, hanya untuk anggota)* Klik **Buat kunci baca-saja** (atau tempel kunci yang sudah ada `a7s_…`) untuk menyematkan kunci `stats:read` workspace langsung ke dalam playbook yang diekspor `curl`, sehingga AI dapat menjalankan kueri lanjutan di semua titik akhir statistik secara otomatis. Kunci hanya disimpan dalam memori browser dan dapat dicabut kapan saja di bawah **Pengaturan → Kunci API**.
4. Klik **Salin Paket AI Lengkap** (hingga **19 bagian Markdown**: ringkasan tugas, konteks situs, KPI + perbedaan & kualitas sesi, deret waktu + puncak/tengah, 10 kategori data dari berbagai saluran/sumber/kampanye/halaman/masuk/keluar/negara/perangkat/peramban/Sistem Operasi, tujuan dengan persentase CR%, alat pencarian AI, GSC, Cloudflare, dan panduan API/MCP langsung) atau **Unduh `.md`**.

Menyalin paket statis Ask AI **tidak** termasuk dalam kuota kueri bulanan Anda untuk MCP/API.

## Masuk dan izin

A7s menerapkan **cakupan izin 3 tingkat MCP** sehingga agen tidak dapat mengubah data atau menggunakan kredit tanpa persetujuan eksplisit Anda.

| Ruang lingkup | Nilai default | Apa yang memungkinkan |
| --- | --- | --- |
| `stats:read` | Selalu aktif | Baca lalu lintas, kualitas sesi, pembaca berbasis AI, pendapatan (jika diizinkan), GSC, Cloudflare, anotasi, audit AEO yang di-cache, kata kunci yang disimpan, pelacakan peringkat, dan laporan (`0` kredit). |
| `site:write` | Aktifkan penggunaan kunci API | Buat catatan waktu (`create_annotation`), perbarui memori konteks situs (`update_site_context`), simpan laporan (`save_report`), kelola kata kunci yang disimpan/dipantau, dan pemicu pemeriksaan tanpa kredit (`run_aeo_audit`, `submit_indexnow_urls`). |
| `intelligence:spend` | Opsi pendaftaran + batas kredit harian | Gunakan alat riset SEO dan AI berbasis kredit yang tersedia (`check_serp_and_aio`, `research_keywords`, `enrich_keywords_metrics`, `get_competitor_overview`, `get_backlinks_profile`, `run_ai_visibility_check`, `explore_ai_prompt`, `run_page_lighthouse`, `run_rank_check`). Selalu dibatasi oleh batas kredit harian MCP (Metropolitan Credit Program) dari ruang kerja Anda. |

Kelola izin OAuth kapan saja di bawah **Pengaturan → Aplikasi Terhubung** dan cakupan/batasan penggunaan kunci API di bawah **Pengaturan → Kunci API**.

### Dengan kunci API

Pelanggan yang tidak mendukung OAuth, dan skrip Anda sendiri, dapat mengirimkan kunci API ruang kerja (`Settings → API Keys`) sebagai `Authorization: Bearer a7s_…`:

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

## Semua 41 alat MCP

### Lalu lintas web, ruang kerja, pembaca AI, dan pendapatan (9 alat)

| Alat | Apa yang dijawab |
| --- | --- |
| `list_sites` | Semua situs yang dapat dibaca oleh asisten, beserta ID, domain, dan zona waktu (tidak menghabiskan kuota kueri bulanan). |
| `get_workspace_overview` | Fitur pengumpulan data dari berbagai lokasi kerja yang membandingkan jumlah pengunjung, jumlah tampilan halaman, kunjungan yang dilakukan oleh AI, manusia yang direferensikan oleh AI, dan pendapatan di semua situs yang dapat diakses dalam satu laporan. |
| `get_top_stats` | Jumlah pengunjung, jumlah tampilan halaman, kunjungan AI, berbagi AI, manusia yang direferensikan oleh AI, dan pendapatan, dibandingkan dengan `previous`, `dow` (hari yang sama dalam seminggu), atau `yoy`. |
| `get_session_stats` | Jumlah kunjungan (sesi), jumlah tampilan per kunjungan, tingkat *bounce*, durasi kunjungan rata-rata, acara interaktif khusus, kedalaman *scroll*, dan waktu aktif di halaman. |
| `get_timeseries` | Data deret waktu berdasarkan `hour`, `day`, `week`, atau `month`, dengan perbandingan lalu lintas manusia dan AI secara berdampingan. |
| `get_breakdown` | Baris teratas pada salah satu dari 21 dimensi (sumber, saluran, UTM, halaman, halaman masuk/keluar, geolokasi, perangkat/peramban/versi OS, agen AI, acara, properti khusus) ditambah data *real-time* selama 30 menit terakhir. |
| `get_ai_readers` | Agen AI (`ai_crawler`), pencari data secara langsung (`ai_fetch`), agen peramban (`ai_agent`), dan bot lainnya dengan halaman dan waktu terakhir terlihat yang berbeda. |
| `get_realtime` | Jumlah pengguna aktif manusia dan klien AI dalam 5 menit terakhir, serta jumlah per menit selama 30 menit terakhir. |
| `get_revenue` | Pendapatan bersih yang diverifikasi, pesanan, perpanjangan, dan pengembalian dana yang dikaitkan dengan sumber, saluran, halaman arahan, atau negara pertama yang berinteraksi. |

### Google Search Console & Alat Pemantau SEO (4 alat)

| Alat | Apa yang dijawab |
| --- | --- |
| `get_search_console_summary` | Klik organik, tayangan, rasio klik (CTR), posisi rata-rata, berbagi kueri yang dianonimkan, dan perbandingan dari periode ke periode. |
| `get_search_queries` | Istilah pencarian teratas di Google yang dapat difilter berdasarkan halaman tujuan atau substring, serta dapat diurutkan berdasarkan jumlah klik, tayangan, rasio klik-tayang (CTR), atau posisi. |
| `get_search_pages` | Halaman arahan organik terhubung langsung dengan pengunjung A7s, jumlah tampilan halaman, pembacaan oleh crawler AI, dan pendapatan yang dihasilkan. |
| `get_seo_opportunities` | Semua 4 radar SEO otomatis: **Striking Distance** (posisi 4–20, peningkatan), **AI Overview Risk** (penurunan CTR pada impresi yang stabil), **Content Decay**, dan **Keyword Cannibalization**. |

### Kontrol tepi dan AI crawling Cloudflare (3 alat)

| Alat | Apa yang dijawab |
| --- | --- |
| `get_cloudflare_summary` | Permintaan tepi yang disimpan secara permanen, rasio keberhasilan cache, bandwidth, ancaman, pembagian status 2xx/3xx/4xx/5xx, dan total permintaan crawler AI. |
| `get_cloudflare_ai_crawlers` | Crawler dan bot AI tanpa JavaScript (seperti GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Bytespider, dll.) dengan jumlah 2xx/3xx dibandingkan 4xx/5xx, serta penggunaan bandwidth. |
| `get_cloudflare_edge_paths` | Rute-rute yang paling banyak di-crawl oleh AI dan rute dengan kesalahan `4xx`/`5xx` diperiksa secara silang terhadap jumlah klik organik di Google Search Console, sehingga halaman-halaman SEO yang rusak langsung terlihat. |

### Catatan (2 alat)

| Alat | Apa yang dijawab |
| --- | --- |
| `list_annotations` | Daftar anotasi berdasarkan garis waktu (peluncuran, migrasi, insiden) untuk sebuah situs dan rentang tanggal. |
| `create_annotation` | Catat rilis, kampanye, atau penanda kejadian pada garis waktu analitik situs (`site:write`). |

### Kecerdasan Pertumbuhan — SEO & AI (23 alat)

Alat yang hanya untuk membaca memerlukan `0` kredit; penelitian berbayar, SERP, pengecekan peringkat, AI Visibility, dan tindakan audit hanya mengurangi kredit A7s ketika secara eksplisit dipanggil dengan `intelligence:spend` diaktifkan (dan menghormati batas kredit MCP harian untuk ruang kerja Anda).

| Alat | Apa yang dijawab |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | Periksa sisa kredit SEO dan AI, serta perkirakan biaya kredit yang tepat sebelum menjalankan pemeriksaan berbayar apa pun. |
| `get_site_context` / `update_site_context` | Baca atau perbarui Memori Konteks Situs (gambaran umum bisnis, target audiens, tujuan, nada merek). |
| `get_aeo_audit` / `run_aeo_audit` | Baca data yang telah disimpan sebelumnya, atau lakukan audit kesiapan AEO/GEO secara menyeluruh.`robots.txt`, `llms.txt`, data terstruktur, kemampuan untuk diindeks. |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | Ukur dan analisis pangsa suara merek di berbagai platform seperti ChatGPT, Perplexity, Gemini, dan ringkasan Google AI. |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | Lacak posisi hasil pencarian Google harian/sesuai permintaan untuk kata kunci target, dan pantau perubahan peringkat dari waktu ke waktu. |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | Kelola daftar kata kunci yang telah disimpan dan periksa peringkat Google SERP secara *real-time* serta kutipan dari ringkasan AI. |
| `research_keywords` / `enrich_keywords_metrics` | Temukan ide-ide kata kunci dan dapatkan metrik volume pencarian, CPC (Biaya Per Klik), dan tingkat kesulitan kata kunci. |
| `get_competitor_overview` / `get_backlinks_profile` / `run_page_lighthouse` | Periksa domain pesaing, profil tautan balik, dan skor Lighthouse Core Web Vitals secara langsung. |
| `submit_indexnow_urls` | Kirimkan indeks ke mesin pencari yang mendukung IndexNow (seperti Bing, Yandex, dll.) dengan URL yang telah diperbarui. |
| `list_reports` / `save_report` | Buat atau publikasikan laporan Intelijen Pertumbuhan HTML yang aman, dengan tautan yang dapat dibagikan. |

Tanggal-tanggal tersebut adalah hari-hari lokal dalam zona waktu situs. String yang dikontrol oleh pengunjung yang tidak terpercaya (jalur, sumber, kueri, nama bot) dikutip, memiliki batasan panjang, dan diformat sebagai data yang tidak terpercaya untuk melindungi asisten Anda dari serangan injeksi perintah.

## Daftar periksa untuk memulai penggunaan agen dengan cepat

Ketika sebuah agen AI memulai audit melalui A7s MCP:

1. Hubungi `list_sites` (gratis, tidak menghabiskan kuota) untuk menyelesaikan masalah terkait `siteId`, domain, dan zona waktu.
2. Hubungi `get_top_stats` + `get_session_stats` dengan `compare: "dow"` (pada hari yang sama) sebelum melakukan investigasi lebih lanjut pada `get_breakdown` atau `get_revenue`.
3. Untuk pengelompokan SEO/GEO, gabungkan `get_seo_opportunities` dengan `get_cloudflare_edge_paths` (`error_4xx`) dan `get_ai_readers`.
4. Sebelum menggunakan alat yang memerlukan pembayaran berdasarkan tagihan kredit, hubungi nomor `estimate_action_credits` dan `get_credit_balance` terlebih dahulu.

## Contoh pertanyaan

- *"Bandingkan lalu lintas dan pendapatan minggu ini dengan hari yang sama minggu lalu (`dow`), dan beritahu saya, apakah ChatGPT atau Google memiliki kinerja yang lebih baik."*
- *"Jalankan `get_seo_opportunities` dan `get_cloudflare_edge_paths` (`error_4xx`) di situs saya — daftarkan URL yang rusak yang kehilangan klik dari Google atau halaman dengan tingkat tayangan tinggi yang mengalami penurunan CTR (tingkat klik) dari AI Overview, lalu usulkan perbaikan kode."*
- *"Halaman arahan mana yang menghasilkan pendapatan tinggi yang jarang dibaca oleh GPTBot dan ClaudeBot?"*

## Batasan

- **Batas keamanan per jam**: 60 permintaan setiap 10 detik dan 600 per jam untuk setiap kunci API atau otorisasi OAuth (waktu tunggu kueri 15 detik).
- **Alokasi ruang kerja bulanan**: dibagikan antara panggilan alat MCP (kecuali `list_sites`) dan kueri API HTTP Stats — 100/bulan untuk paket Free, 1.000/bulan untuk paket Indie, dan 10.000–500.000/bulan untuk paket Pro (lihat [Rencana dan batasan](/id/docs/plans-and-limits)).
