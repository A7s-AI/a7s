---
title: Tag skrip
description: Apa yang dilakukan oleh skrip dengan ukuran kurang dari 2 KB (A7s), atribut apa yang dibacanya, dan fungsi `a7s()`.
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

Baris kedua adalah tag `< 2 KB` (terkompresi dengan gzip): letakkan di dalam `<head>` di setiap halaman yang ingin Anda hitung. Dengan `defer`, browser akan merender halaman terlebih dahulu. Baris pertama, yang merupakan placeholder, bersifat opsional. Baris ini menyimpan panggilan ke `a7s()` yang dibuat oleh kode Anda sebelum skrip dimuat, dan skrip mengirimkannya setelah halaman pertama ditampilkan.

## Apa fungsinya

- Ini mengirimkan tampilan halaman ketika halaman dimuat, dan juga ketika jalur berubah melalui API History browser, seperti yang dilakukan oleh aplikasi satu halaman. Sebuah string kueri baru atau `#` pada jalur yang sama bukanlah halaman baru (kecuali jika Anda memilih untuk melakukannya dengan `data-hash-routing`). Sebuah halaman yang dirender sebelumnya oleh browser hanya dihitung sekali ketika seseorang melihatnya.
- Fitur ini menyimpan satu pengidentifikasi acak di penyimpanan lokal browser, sehingga pengunjung yang kembali hanya akan dihitung sekali. [Opsi privasi](/id/docs/privacy-options) menjelaskan tentang fitur ini dan cara menonaktifkannya.
- Ini mendefinisikan `a7s()` untuk peristiwa Anda sendiri, untuk pembayaran, dan untuk ID pengunjung.
- Perangkat ini tidak mengirim data dari alamat `localhost`, `127.0.0.1`, dan alamat lokal lainnya, kecuali jika tag tersebut memiliki nilai `data-debug`.

Setiap peristiwa adalah permintaan kecil yang mencakup alamat halaman, alamat referensi, lebar jendela, apakah browser menyatakan bahwa ini adalah otomatis, dan pengidentifikasi pengunjung. Negara, browser, sistem operasi, dan perangkat, serta sumber kunjungan, ditentukan oleh kami. Alamat IP tidak disimpan.

## Atribut

| Atribut | Makna |
| --- | --- |
| `data-site` | Kunci situs. Wajib diisi. |
| `data-cookieless` | Jangan menyimpan data apa pun di browser. Gunakan bersama dengan pengaturan "tanpa cookie" dari situs tersebut; lihat [Opsi privasi](/id/docs/privacy-options). |
| `data-debug` | Selain itu, kirimkan dari `localhost`, dan catat setiap kejadian di konsol browser. |
| `data-api` | Kirim peristiwa ke alamat ini sebagai gantinya, untuk menggunakan layanan proxy di domain Anda sendiri. Lihat di bawah. |
| `data-outbound-links` | Merekam secara otomatis klik pada tautan eksternal `http(s)` sebagai `outbound` dengan `{ url }`. |
| `data-file-downloads` | Secara otomatis mencatat klik pada tautan unduhan file yang umum (seperti PDF, ZIP, CSV, DMG, dll.) sebagai `file_download` dengan `{ url }`. |
| `data-scroll-depth` | Kirim satu peristiwa `engagement` (`{ scroll_depth, engagement_time_ms }`) saat pengunjung meninggalkan halaman atau berpindah rute; durasi keterlibatan hanya dihitung saat halaman terlihat. Tidak termasuk dalam perhitungan bounce rate. |
| `data-hash-routing` | Hitung `#` perubahan navigasi berdasarkan hash sebagai tampilan halaman (untuk SPAs berbasis hash). |
| `data-form-submissions` | Secara otomatis mencatat pengajuan asli `<form>` sebagai `form_submit` dengan `{ form }` (menggunakan `data-a7s-form`, `id`, `name`, atau jalur). |

Anda juga dapat melacak klik secara langsung di HTML tanpa menulis JavaScript menggunakan `data-a7s-event="signup"` (dengan atribut `data-a7s-prop-<key>="value"` opsional) — atau kelas yang sudah ada `class="plausible-event-name=Signup plausible-event-prop-plan=pro"`, di mana `+` menjadi spasi.

## Fungsi a7s()

```js
a7s('signup');                                                          // a custom event
a7s('signup', { plan: 'pro' });                                         // with properties
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // a payment
a7s('visitor');                                                         // this browser's visitor id
a7s('visitor', (id) => {});                                             // the same, also before the script loads
```

[Peristiwa khusus](/id/docs/custom-events) dan [Pendapatan](/id/docs/revenue) menjelaskan panggilan-panggilan ini.

Tanpa stub, `a7s` baru tersedia setelah skrip dijalankan. Setelah peristiwa `load` pada halaman, gunakan `window.a7s?.()` agar kode tetap berjalan jika pemblokir konten menghentikan skrip:

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

Dalam TypeScript, deklarasikan sekali, misalnya pada `a7s.d.ts`:

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Kunjungan Anda sendiri

Untuk memastikan kunjungan Anda tidak tercatat dalam angka, buka situs web Anda, lalu konsol browser, dan jalankan perintah berikut:

```js
localStorage.setItem('a7s_ignore', 'true');
```

Sejak itu, browser tersebut tidak mengirim data analitik untuk situs ini. Hapus item local storage tadi agar kunjungan Anda dihitung kembali.

## Sebuah proxy yang menggunakan domain Anda sendiri.

Beberapa pemblokir konten menghentikan permintaan ke layanan analitik. Dengan `data-api`, skrip mengirimkan peristiwa-peristiwa tersebut ke alamat di domain Anda sendiri, misalnya `data-api="/a7s/event"`. Alamat tersebut harus meneruskan setiap permintaan ke `https://a7s.ai/api/event` dengan isi yang tidak berubah dan dengan header `User-Agent` dari browser, yang dibutuhkan oleh A7s untuk membedakan manusia dari klien otomatis.

A7s kemudian melihat alamat IP dari proxy Anda, bukan alamat setiap pengunjung. Hal ini memiliki tiga efek: batasan 600 kejadian per menit dari satu alamat ke satu situs berlaku untuk semua pengunjung Anda secara bersamaan (1.200 kejadian per menit jika proxy Anda adalah Cloudflare Worker, yang alamatnya dihitung per situs), negara asal setiap kunjungan tetap kosong, dan penghitungan tanpa cookie tidak dapat membedakan pengunjung yang menggunakan browser yang mengirimkan user agent yang sama, sehingga mereka digabungkan.

## Peristiwa yang disimpan

Sebuah peristiwa hanya disimpan jika halaman tersebut termasuk dalam situs: domain utama, salah satu subdomainnya, atau domain **Alias** yang dikonfigurasi (diatur di Pengaturan Situs → Umum). Salinan tag Anda di domain yang tidak terkait tidak memiliki nilai.

Browser dengan fitur pemblokir konten dapat menghentikan skrip tersebut, dan kunjungan-kunjungan tersebut tidak dihitung. [Pengumpulan data di sisi server](/id/docs/server-side) dan [integrasi Cloudflare](/id/docs/integrations#cloudflare) tidak terpengaruh oleh pemblokir, dan dapat menangkap crawler AI otomatis serta peristiwa server yang terverifikasi dengan bersih.
