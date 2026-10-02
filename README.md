# TemooIn - Panduan Pengguna Aplikasi Kantin Sekolah

TemooIn adalah platform pemesanan makanan dan minuman berbasis web untuk lingkungan sekolah atau kantin internal. Aplikasi ini memungkinkan pelanggan untuk mencari menu, memesan, dan melihat status pesanan, sementara vendor dapat mengelola produk dan menerima pesanan, serta admin dapat memantau keseluruhan operasional platform.

## 1. Gambaran Umum

Aplikasi ini terdiri dari tiga peran utama:

- Pelanggan / End-User: mencari menu, memilih item, membuat pesanan, dan memantau status order.
- Vendor / Merchant: mengelola daftar produk, menambah item baru, dan menyetujui atau menolak pesanan dari pelanggan.
- Administrator: melihat dashboard platform, mengawasi item, vendor, dan pemesanan, serta mengelola pengguna.

Secara umum, alur kerja aplikasi adalah:

1. Pengguna mendaftar atau masuk.
2. Pelanggan melihat katalog menu dan melakukan pencarian/filter.
3. Pelanggan memilih item dan membuat pesanan dengan data nama, kelas, nomor telepon, dan catatan tambahan.
4. Vendor menerima pesanan dan mengubah status menjadi approved atau rejected.
5. Admin memantau data penjualan, item, vendor, dan jumlah pesanan secara keseluruhan.

---

## 2. Mulai Menggunakan Aplikasi

### 2.1 Instalasi Lokal

Salin repositori dan jalankan:

```bash
npm install
npm run dev
```

Setelah server aktif, buka:

```text
http://localhost:3000
```

### 2.2 Login dan Registrasi

Aplikasi menyediakan dua jalur akses utama:

- Daftar akun baru melalui halaman Register
- Masuk ke akun yang sudah terdaftar melalui halaman Login

Pada saat registrasi, pengguna wajib mengisi:

- Nama lengkap
- Username
- Password minimal 8 karakter

Username tidak boleh mengandung spasi. Setelah berhasil mendaftar, pengguna akan diarahkan kembali ke halaman utama.

---

## 3. Fitur untuk Pelanggan / End-User

### 3.1 Membuka Beranda dan Melihat Katalog

Setelah login, pengguna akan dibawa ke halaman beranda aplikasi. Di halaman ini, pengguna dapat melihat kartu produk yang menampilkan:

- Nama item
- Gambar produk
- Harga
- Tipe kategori, seperti makanan, minuman, snack, atau lainnya
- Nama vendor atau penyedia menu

Halaman katalog juga mendukung ekspor visual dan interaksi cepat untuk membantu pengguna memilih menu favorit.

### 3.2 Mencari dan Menyaring Item

Pengguna dapat mencari item dengan mudah melalui fitur pencarian berdasarkan nama produk. Selain itu, tersedia beberapa mekanisme penyaringan:

- Pencarian nama produk
- Filter vendor tertentu
- Rentang harga tertentu
- Urutan berdasarkan:
  - harga terendah/tertinggi
  - alfabet
  - tanggal terbaru/terlama

Proses ini membantu pelanggan menemukan menu yang sesuai dengan kebutuhan dan preferensi mereka.

### 3.3 Melihat Detail Item

Ketika pengguna memilih salah satu item, aplikasi menampilkan rincian produk dan opsi untuk melanjutkan ke pemesanan. Pada langkah ini, pengguna bisa melihat:

- nama produk
- harga satuan
- kategori item
- catatan tambahan yang mungkin diperlukan vendor

### 3.4 Menyimpan Item Favorit

Aplikasi mendukung fitur favorit untuk item yang disukai pelanggan. Fitur ini memungkinkan pengguna menandai menu favorit agar mudah diakses kembali di halaman favorit.

Pengguna dapat:

- Menambahkan item ke daftar favorit
- Melihat seluruh item favorit di halaman favorit
- Mengakses kembali menu yang sering dipesan tanpa perlu mencari ulang

### 3.5 Membuat Pesanan

Setelah memilih item, pengguna diarahkan ke form pemesanan yang terdiri dari:

- Nama pembeli
- Kelas (misalnya X-RPL, XI-DGM, XII-TKJ, dan seterusnya)
- Nomor telepon
- Catatan pesanan (opsional)
- Jumlah pesanan

Pada form tersebut, user juga akan melihat ringkasan pesanan, termasuk:

- nama produk
- gambar produk
- kuantitas
- total harga

Setelah data terisi, pengguna dapat menekan tombol Confirm Order untuk mengirimkan pesanan.

### 3.6 Meninjau Status Pesanan

Semua pesanan pelanggan dapat dilihat di halaman Manage Orders. Pada halaman ini, pelanggan bisa melihat:

- nama pemesan
- nama item
- tanggal pemesanan
- status pesanan

Status yang umum digunakan adalah:

- pending: pesanan sedang menunggu konfirmasi
- approved: pesanan disetujui dan siap diproses
- rejected: pesanan ditolak atau dibatalkan

### 3.7 Melihat Detail Pemesanan

Ketika pengguna memilih salah satu order, aplikasi menampilkan detail lengkap seperti:

- nama item dan jumlah
- total harga
- nama vendor
- kelas pembeli
- no telepon
- catatan pesanan
- tanggal pemesanan
- status terkini

Pengguna juga dapat menghapus pesanan dari halaman detail jika diperlukan.

### 3.8 Menghubungi Vendor

Pada halaman detail pesanan atau daftar order, pengguna dapat mengakses tautan kontak untuk menghubungi vendor melalui WhatsApp. Fitur ini memudahkan koordinasi saat ada kebutuhan tambahan atau perubahan pesanan.

---

## 4. Fitur untuk Vendor / Merchant

Vendor adalah pihak yang bertanggung jawab atas produk dan proses fulfillment pesanan.

### 4.1 Dashboard Vendor

Setelah login sebagai vendor, pengguna diarahkan ke dashboard vendor. Dashboard ini menampilkan informasi penting seperti:

- daftar item yang dimiliki vendor
- harga item terendah dan tertinggi
- rata-rata harga produk
- item paling banyak disukai pelanggan
- item paling sering dipesan
- ringkasan chart item per kategori

Dashboard ini membantu vendor memahami performa produk sekaligus mengelola stok atau inventaris secara lebih strategis.

### 4.2 Menambah Produk Baru

Vendor dapat menambahkan produk baru melalui tombol Add Item. Form yang tersedia mencakup:

- nama item
- kategori (makanan, minuman, snack, lainnya)
- deskripsi produk
- harga
- foto produk
- vendor asal produk

Saat upload gambar, sistem menggunakan mekanisme upload media untuk menampilkan gambar produk di katalog publik. Vendor juga dapat memilih vendor yang sesuai jika akun yang digunakan memiliki hak untuk menambah produk di nama vendor tertentu.

### 4.3 Mengelola Daftar Produk

Vendor dapat melihat daftar item miliknya dalam tabel manajemen produk. Terdapat fitur utama:

- pencarian produk
- pengurutan berdasarkan nama produk
- edit item
- hapus item

Ketika item diedit, vendor dapat mengubah:

- nama
- harga
- tipe/kategori
- deskripsi

### 4.4 Menangani Pesanan

Vendor memiliki daftar pesanan yang masuk untuk produk mereka. Pada halaman order vendor, mereka dapat:

- melihat daftar pesanan pelanggan
- mengurutkan pesanan berdasarkan nama, item, atau tanggal
- melihat detail pesanan
- menyetujui pesanan
- menolak pesanan
- menghapus pesanan jika perlu

Setelah pesanan diproses, status akan diperbarui untuk membantu pelanggan mengetahui perkembangan order.

### 4.5 Komunikasi dengan Pembeli

Vendor bisa menghubungi pembeli melalui kontak yang sudah dicantumkan di pesanan (misalnya via WhatsApp). Fitur ini membantu mempercepat penyelesaian order, terutama jika ada kebutuhan konfirmasi pelengkap.

### 4.6 Metrik Kinerja Produk

Vendor juga bisa melihat produk yang paling disukai pelanggan dan produk yang paling sering dipesan. Informasi ini sangat berguna untuk:

- menetapkan strategi promo
- menentukan item unggulan
- memonitor minat pelanggan terhadap menu tertentu

---

## 5. Fitur untuk Administrator

Admin berperan sebagai pengelola utama platform.

### 5.1 Dashboard Admin

Dashboard admin menampilkan ringkasan platform, termasuk:

- jumlah item yang tersedia
- vendor aktif
- total pesanan
- kategori item
- statistik vendor
- item dengan harga tertinggi dan terendah
- rata-rata harga produk

Admin juga bisa melihat chart yang membandingkan jumlah item per tipe kategori serta distribusi produk per vendor.

### 5.2 Mengelola Item Platform

Admin memiliki akses untuk melihat keseluruhan item di platform dan menjalankan fungsi pengelolaan seperti:

- pencarian item
- pengurutan item berdasarkan nama
- mengedit item
- menghapus item

Dengan akses ini, admin dapat menjaga kualitas katalog serta memastikan produk yang tampil sesuai dengan standar platform.

### 5.3 Mengelola Pesanan Platform

Admin dapat melihat semua pesanan dari seluruh vendor. Fitur utama:

- melihat daftar pesanan hari ini dan semua pesanan
- melihat jumlah pesanan yang menunggu konfirmasi
- menyortir pesanan berdasarkan nama, produk, atau tanggal
- menyetujui atau menolak pesanan
- menghapus pesanan bila diperlukan

Hal ini memastikan operasi transaksi tetap terkontrol secara pusat.

### 5.4 Mengelola Pengguna dan Role

Admin dapat membuka panel Manage Users untuk melihat daftar pengguna dalam sistem, termasuk:

- nama
- username
- role pengguna

Role pengguna yang umum ada dalam aplikasi:

- admin
- vendor
- user

Meskipun panel ini menunjukkan daftar pengguna secara jelas, fokus utamanya adalah pemantauan dan pengelolaan peran di platform.

### 5.5 Analisis Vendor dan Produk

Admin dapat melakukan analisis vendor per sekolah / kelompok vendor. Fitur statistik memungkinkan admin melihat:

- jumlah item vendor
- distribusi kategori produk per vendor
- penjualan atau popularitas item berdasarkan vendor tertentu

Ini membantu admin dalam memantau performa setiap unit usaha atau vendor yang terdaftar.

---

## 6. Panduan Alur Penggunaan Umum

### Untuk Pelanggan

1. Buka halaman utama aplikasi.
2. Masuk ke akun atau daftar akun baru.
3. Cari item yang ingin dipesan.
4. Gunakan filter atau urutkan sesuai kebutuhan.
5. Simpan item ke favorit jika ingin diakses nanti.
6. Pilih item dan isi data pemesanan.
7. Konfirmasi pemesanan.
8. Pantau status order di halaman daftar pesanan.
9. Hubungi vendor jika diperlukan.

### Untuk Vendor

1. Login menggunakan akun vendor.
2. Buka dashboard vendor.
3. Tambahkan produk baru atau edit item yang sudah ada.
4. Pantau item paling favorit dan paling sering dipesan.
5. Cek daftar pesanan masuk.
6. Setujui atau tolak pesanan.
7. Komunikasikan kebutuhan pelanggan bila diperlukan.

### Untuk Admin

1. Login sebagai admin.
2. Buka dashboard admin.
3. Pantau performa vendor dan produk.
4. Cek status semua pesanan platform.
5. Kelola item dan pengguna jika diperlukan.
6. Pastikan seluruh alur transaksi berjalan sesuai standar.

---

## 7. Fitur Pendukung yang Perlu Diketahui

- Autentikasi login dan register
- Validasi input untuk password dan username
- Tampilan notifikasi sukses atau gagal saat login, register, atau pengiriman data
- Proses upload gambar untuk item makanan/minuman
- Pengurutan data serta pencarian cepat
- Filter berdasarkan kategori dan vendor
- Akses halaman favorit dan riwayat order
- Komunikasi cepat dengan vendor via WhatsApp

---

## 8. Ringkasan Fitur Utama

| Peran | Fitur Utama |
| --- | --- |
| Pelanggan | Login, registrasi, pencarian, filter, favorit, order, tracking status |
| Vendor | Dashboard performa, tambah/edit/hapus item, kelola order, approve/reject |
| Admin | Dashboard platform, analitik vendor, kelola item, kelola order, kelola pengguna |

---

## 9. Catatan Penggunaan

- Pengguna harus memiliki akun yang valid untuk mengakses fitur penuh.
- Password minimal 8 karakter dan username harus singkat serta tanpa spasi.
- Status pesanan dapat berubah dari pending menjadi approved atau rejected sesuai keputusan vendor atau admin.
- Produk yang dijual biasanya dibagi ke dalam kategori makanan, minuman, snack, dan lainnya.
- Proses order umumnya melibatkan data identitas pembeli untuk mempermudah proses fulfillment produk.

---

## 10. Kesimpulan

TemooIn adalah aplikasi kantin digital yang memfasilitasi transaksi antara pelanggan, vendor, dan admin dalam satu ekosistem. Dengan fokus pada pengalaman pemesanan yang cepat dan pengelolaan operasional yang rapi, aplikasi ini cocok digunakan untuk lingkungan sekolah, kantin internal, atau sistem food ordering yang dikelola secara terstruktur.
