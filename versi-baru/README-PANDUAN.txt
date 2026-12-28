# Undangan Digital Burgundy & Ivory

## Isi folder
- `index.html` — struktur halaman undangan
- `style.css` — desain responsif burgundy, ivory, dan aksen emas
- `script.js` — data undangan, form pengaturan, dan RSVP contoh

## Cara melihat di HP Android
1. Ekstrak ZIP ini.
2. Buka folder hasil ekstrak melalui Acode.
3. Buka `index.html`, lalu gunakan Preview di Acode atau buka file tersebut di Chrome.
4. Tekan tombol **Atur Undangan** di kanan atas untuk mengubah nama, tanggal, jam, lokasi, dress code, dan tautan Google Maps.
5. Tekan **Simpan Perubahan**. Data disimpan di browser HP yang sedang dipakai.

## Mengubah data awal
Buka `script.js`, lalu edit bagian `DEFAULT_DATA`. Data contoh yang sudah diisi:
- Mempelai: Raul & Zaskia
- Tempat: Wisma Sinar Kasih, Cianjur
- Tanggal dan jam masih contoh; wajib diganti sesuai jadwal sebenarnya.

## Penting tentang form
Form pengaturan saat ini menyimpan data menggunakan `localStorage`, jadi perubahan hanya tersimpan di browser/perangkat tersebut. Form RSVP juga masih contoh dan belum mengirim data ke pemilik undangan. Untuk versi online multi-perangkat, kita perlu menghubungkan penyimpanan (misalnya Firebase/Supabase) atau membuat RSVP mengirim ke WhatsApp/Google Sheets.

## Foto dan musik
Field URL foto dan musik sudah disediakan sebagai fondasi, tetapi belum dipasang ke tampilan. Untuk foto, unggah dahulu ke layanan yang memberi URL gambar publik, atau masukkan foto ke folder proyek lalu kita sesuaikan path-nya. Musik perlu tombol play/pause dan file audio yang legal untuk digunakan.

## Publikasi ke GitHub Pages
Unggah tiga file utama (`index.html`, `style.css`, `script.js`) ke repository GitHub Pages. Pastikan nama file dan huruf besar-kecilnya sama. Setelah commit, tunggu proses Pages selesai lalu refresh alamat website.

## Prompt untuk Claude
Tempel prompt ini ke Claude bersama tiga file proyek:
---
Saya sedang membuat website undangan pernikahan digital. Tolong bertindak sebagai senior front-end developer dan bantu saya mengembangkan proyek yang sudah ada, bukan membuat ulang tanpa alasan. Pertahankan desain burgundy + ivory + aksen emas, floral minimal, tipografi editorial elegan, dan tampilan mobile-first seperti referensi gambar yang saya lampirkan. Website harus responsif, ringan, mudah diedit pemula, dan berjalan di GitHub Pages tanpa backend berbayar.

Periksa index.html, style.css, dan script.js. Jelaskan dulu struktur dan masalah yang ditemukan dengan bahasa Indonesia sederhana. Lalu implementasikan:
1. Halaman cover undangan dengan nama pasangan, tanggal, dan tombol buka undangan.
2. Detail akad, resepsi, dress code, RSVP, dan peta Google Maps.
3. Panel pengaturan yang mudah digunakan untuk mengganti nama, tanggal, jam, alamat, link Maps, foto, dan musik.
4. Pastikan semua data ditampilkan dari satu objek konfigurasi agar mudah diubah.
5. Jangan menghapus fitur yang sudah berjalan. Jangan mengarang tanggal, nomor WhatsApp, URL foto, atau data acara.
6. Berikan kode lengkap untuk setiap file yang berubah dan instruksi langkah demi langkah untuk memasangnya melalui Android Acode dan GitHub.

Sebelum mengubah kode, tanyakan hanya jika ada informasi penting yang benar-benar belum tersedia. Jangan menambahkan layanan berbayar tanpa izin saya.
---


## Wedding Gift via BCA
Panel Atur Undangan memiliki kolom nama pemilik rekening dan nomor rekening BCA. Isi hanya rekening milik Anda/penerima yang memang ingin ditampilkan secara publik. Tombol salin rekening tersedia pada bagian Wedding Gift. Jangan pernah memasukkan PIN, password, OTP, CVV, atau data login bank. Fitur ini hanya menampilkan detail transfer; bukan payment gateway dan tidak memverifikasi pembayaran otomatis.
