---
title: Peristiwa khusus
description: Hitung pendaftaran, unduhan, dan tindakan lainnya menggunakan a7s().
---

Jumlah tampilan halaman dihitung secara otomatis. Jika ada tindakan lain yang ingin Anda hitung, sebutkan dan kirimkan:

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

Kirimkan acara di mana tindakan berhasil: setelah pendaftaran diterima, bukan ketika tombol ditekan. Panggilan yang dilakukan sebelum skrip dimuat memerlukan stub dari [tag skrip](/id/docs/script).

## Nama dan properti

- Sebuah nama memiliki maksimal 64 karakter; jika lebih panjang, akan dipotong. Gunakan nama yang sama untuk tindakan yang sama di mana-mana, dan simpan: acara yang diberi nama baru akan memulai penghitungan baru.
- `pageview` dan `revenue` telah digunakan. Pembayaran dilakukan melalui [Pendapatan](/id/docs/revenue).
- Sebuah acara dapat membawa hingga 16 properti. Nilai dapat berupa string, angka, atau boolean; nilai-nilai ini dikirim sebagai teks dengan maksimal 256 karakter, dan nilai-nilai lainnya dihilangkan.
- Jangan memasukkan data pribadi dalam nama atau properti: tidak ada nama, alamat email, nomor telepon, atau ID akun. A7s tidak membutuhkannya, dan [syarat](/id/terms) tidak mengizinkan hal tersebut.

Acara dihitung per nama, untuk manusia dan AI secara terpisah, dan setiap laporan dapat difilter berdasarkan acara.

## Contoh:

Sebuah tombol di React:

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

Sebuah formulir yang hanya melaporkan keberhasilan setelah server menerimanya:

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## Pembayaran

Acara khusus tidak dihitung dalam paket berlangganan Anda. Setiap bulan kalender (UTC), sebuah ruang kerja dapat mencatat hingga sepuluh kali kuota tampilan halaman bulanan dalam acara khusus. Setelah itu, A7s tidak lagi menyimpan acara khusus hingga bulan berikutnya dimulai atau paket yang lebih besar meningkatkan batas; tampilan halaman dan pembayaran tetap tercatat. Lihat [Paket dan batas](/id/docs/plans-and-limits).
