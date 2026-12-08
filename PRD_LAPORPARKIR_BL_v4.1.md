# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# LAPORPARKIR BL
## Sistem Pengaduan dan Respons Cepat Dinas Perhubungan Bandar Lampung

**Versi:** 4.1  
**Status:** Draft pengembangan  
**Jenis produk:** Website layanan publik dan dashboard pengelolaan pengaduan  
**Acuan UX:** Website Cepat Respon Masyarakat (CRM) Pemprov DKI Jakarta — https://crm.jakarta.go.id/  
**Pemilik produk:** Dinas Perhubungan Kota Bandar Lampung  
**Platform:** Website responsif (mobile-first)

---

## Identitas Visual dan Logo

### 1. Logo Instansi — Dinas Perhubungan

![Logo Dishub yang diunggah sebagai referensi instansi](assets/logo-dishub-referensi.png)

Logo Dishub berfungsi sebagai identitas instansi/pemilik layanan. Penggunaan final harus dikonfirmasi oleh Dishub dan memakai berkas resmi dengan kualitas memadai. Jangan menggambar ulang, memodifikasi lambang resmi, atau mengganti dengan logo instansi lain.

### 2. Logo Produk — LAPORPARKIR BL

![Logo produk LAPORPARKIR BL](assets/logo-laporparkir-bl.png)

Logo di atas adalah identitas produk digital LAPORPARKIR BL yang diberikan pemilik produk. Pertahankan bentuk, proporsi, warna, dan susunan simbol serta wordmark. Jangan mengganti logo produk dengan logo CRM Jakarta atau logo instansi lain.

### 3. Aturan Penggunaan Bersama

- **Header website publik:** tampilkan logo Dishub sebagai identitas instansi dan logo/wordmark LAPORPARKIR BL sebagai identitas produk secara berdampingan. Pada ruang sempit, gunakan logo produk dengan penanda instansi yang tetap terbaca.
- **Login masyarakat:** tampilkan kedua identitas pada bagian atas panel login; logo Dishub tidak boleh digantikan oleh logo produk.
- **Login Super Admin:** tampilkan kedua logo dengan label “Portal Super Admin Dishub”.
- **Dashboard Super Admin:** gunakan identitas LAPORPARKIR BL pada sidebar/header dan tampilkan identitas Dishub sebagai instansi pengelola.
- **Footer dan halaman informasi:** tampilkan kedua identitas secara proporsional.
- **Favicon/app icon:** gunakan simbol pin lokasi dan huruf P dari logo LAPORPARKIR BL apabila tersedia versi ikon yang sesuai.
- Jangan meregangkan, memotong, mengubah warna, memberi efek berlebihan, atau mengubah rasio aspek kedua logo.
- Sediakan ruang kosong (clear space) yang cukup di sekeliling masing-masing logo. Pastikan keduanya tetap terbaca pada desktop dan mobile.

**Catatan aset:** logo produk LAPORPARKIR BL telah disertakan sebagai aset pada dokumen ini. Logo Dishub yang telah ada pada dokumen tetap dipertahankan sebagai identitas instansi; sebelum produksi, Dishub harus mengonfirmasi keaslian, kewenangan penggunaan, serta menyediakan master resmi beresolusi tinggi (SVG/PNG transparan).

---

## 1. Ringkasan Eksekutif

LAPORPARKIR BL adalah portal pengaduan dan informasi layanan perhubungan untuk masyarakat Bandar Lampung. Website mengadopsi pola pengalaman publik CRM Jakarta: pengunjung dapat mengenal kanal pengaduan, melihat data dan peta ringkasan, serta melacak laporan menggunakan nomor tiket. Masyarakat yang ingin membuat laporan harus masuk/daftar dan melengkapi data diri terlebih dahulu.

Di sisi pengelola, **Super Admin Dishub** memiliki akses penuh untuk memverifikasi, mengklasifikasikan, memproses, menugaskan, memperbarui status, memvalidasi penyelesaian, mengelola konten, melihat statistik, dan mengelola data pendukung. Tidak ada akun untuk petugas lapangan dalam versi ini; penugasan dan hasil lapangan dicatat oleh Super Admin.

Produk mengambil inspirasi fitur dan pola visual CRM, bukan menyalin identitas, logo, konten, atau aset Pemprov DKI Jakarta. Seluruh identitas visual LAPORPARKIR BL harus memakai logo Dishub yang telah diverifikasi dan identitas Bandar Lampung.

## 2. Visi Produk dan Tujuan

### 2.1 Visi
Menyediakan satu pintu digital yang mudah digunakan, transparan, dan dapat dipertanggungjawabkan untuk menyampaikan serta memantau pengaduan terkait layanan perhubungan dan parkir di Bandar Lampung.

### 2.2 Tujuan
1. Memudahkan masyarakat menyampaikan laporan dengan foto, deskripsi, kategori, dan titik lokasi.
2. Menyediakan pelacakan laporan berbasis nomor tiket tanpa harus masuk untuk melihat status publik yang diizinkan.
3. Meningkatkan kecepatan respons dan keterlacakan tindak lanjut oleh Dishub.
4. Menyediakan statistik laporan dan peta sebaran sebagai informasi publik.
5. Memberikan Super Admin satu dashboard terpusat untuk mengelola laporan dan data operasional.
6. Mendukung pencatatan retribusi parkir dan ringkasan PAD sebagai modul internal Dishub.

### 2.3 Metrik Keberhasilan Awal
| Metrik | Target awal | Catatan |
|---|---:|---|
| Keberhasilan pengiriman laporan | ≥ 95% | Tidak termasuk gangguan jaringan/perangkat pengguna |
| Waktu pengisian laporan | ≤ 3 menit | Setelah pengguna masuk dan data diri lengkap |
| Laporan memiliki lokasi | ≥ 95% | Lokasi manual tetap disediakan |
| Laporan memperoleh pembaruan status | 100% | Setiap perubahan status tercatat |
| Ketersediaan website | ≥ 99,5%/bulan | Target operasional awal |
| Waktu muat halaman utama | ≤ 3 detik | Pada kondisi jaringan 4G yang memadai |

## 3. Referensi CRM Jakarta dan Prinsip Adaptasi

### 3.1 Elemen yang Diadaptasi
Berdasarkan halaman publik CRM Jakarta dan materi penjelasan resminya, pola yang relevan untuk LAPORPARKIR BL meliputi:
- Beranda yang menjelaskan fungsi sistem dan mengarahkan warga untuk melapor.
- Fitur **“Sudah Melapor? Lacak Laporanmu”** dengan input nomor laporan dan tombol lacak.
- Bagian kanal pengaduan resmi yang menjelaskan cara masyarakat menyampaikan laporan.
- Bagian testimoni/cerita hasil tindak lanjut untuk membangun kepercayaan.
- Ringkasan data laporan dan peta CRM untuk transparansi.
- Halaman informasi tentang sistem, kanal pengaduan, dan dasar kebijakan.
- Riwayat tahapan penanganan laporan yang dapat dipantau masyarakat.

### 3.2 Adaptasi untuk LAPORPARKIR BL
| Pola CRM Jakarta | Adaptasi LAPORPARKIR BL |
|---|---|
| Cepat Respon Masyarakat | Layanan Pengaduan Perhubungan & Parkir Bandar Lampung |
| Logo Pemprov DKI dan CRM | Logo Dishub yang telah diverifikasi + wordmark LAPORPARKIR BL |
| Kanal pengaduan lintas Pemprov | Kanal resmi pengaduan Dishub yang benar-benar tersedia |
| Lacak laporan | Lacak berdasarkan nomor tiket LAPORPARKIR BL |
| Data harian/bulanan/wilayah | Statistik laporan harian, bulanan, kategori, kecamatan/kelurahan |
| Peta CRM | Peta sebaran laporan perhubungan/parkir dengan penyamaran data sensitif |
| Proses tindak lanjut CRM | Menunggu, Verifikasi, Koordinasi, Disposisi, Proses, Tindak Lanjut, Validasi, Selesai/Ditolak |
| Dashboard instansi | Dashboard Super Admin Dishub |

**Batasan:** fitur CRM yang memerlukan koordinasi antar-OPD, kanal lintas instansi, aplikasi petugas tersendiri, atau mekanisme validasi eksternal tidak dianggap otomatis tersedia. Fitur tersebut hanya dibangun jika ditetapkan sebagai kebutuhan dan ada proses bisnis/otoritas yang jelas.

### 3.3 Sumber Referensi
- Website CRM Jakarta: https://crm.jakarta.go.id/
- Kanal pengaduan CRM: https://crm.jakarta.go.id/kanal-pengaduan
- Penjelasan pelacakan dan status laporan: https://smartcity.jakarta.go.id/id/blog/melacak-tindak-lanjut-laporan-lewat-crm/
- Mengenal CRM: https://smartcity.jakarta.go.id/id/blog/mengenal-lebih-dekat-cepat-respon-masyarakat/
- Halaman CRM Petugas sebagai referensi konseptual privasi laporan: https://crm.jakarta.go.id/crm_petugas

Referensi di atas digunakan untuk mempelajari pola fitur dan pengalaman pengguna. Isi, desain, data, logo, dan aset tetap harus dibuat khusus untuk Dishub Bandar Lampung.

## 4. Ruang Lingkup

### 4.1 In Scope
- Website publik yang dapat diakses tanpa login.
- Registrasi, login, dan pelengkapan data diri masyarakat.
- Pembuatan laporan setelah login.
- Unggah foto/video (video dapat ditunda ke fase berikutnya), deskripsi, kategori, waktu dan titik lokasi.
- Nomor tiket unik dan pelacakan laporan.
- Riwayat status dan tanggapan publik yang aman.
- Dashboard Super Admin untuk semua pengelolaan.
- Manajemen kategori, wilayah, kanal, konten, dan FAQ.
- Statistik publik dan peta sebaran yang telah dianonimkan.
- Modul internal pencatatan retribusi parkir, rekonsiliasi, dan ringkasan PAD.
- Ekspor laporan dan audit log.

### 4.2 Out of Scope Rilis Awal
- Aplikasi mobile native.
- Akun login petugas lapangan.
- Pembayaran parkir atau transaksi QRIS.
- Integrasi otomatis ke kanal eksternal (WhatsApp, media sosial, SP4N-LAPOR!, JAKI, dan sejenisnya) sebelum ada persetujuan dan API/kerja sama resmi.
- Sistem lintas-OPD yang mendisposisikan laporan ke instansi lain secara otomatis.
- Penilaian kinerja petugas berbasis rumus resmi sebelum indikator dan kebijakan disahkan.

## 5. Pengguna, Peran, dan Hak Akses

Hanya terdapat **dua peran aplikasi**:

### 5.1 Masyarakat
- Mengakses halaman publik tanpa login.
- Melihat informasi layanan, kategori, kanal resmi, statistik publik, peta publik, dan FAQ.
- Melacak tiket melalui nomor laporan sesuai aturan privasi.
- Wajib login dan melengkapi data diri sebelum membuat/mengirim laporan.
- Membuat laporan, melihat laporan miliknya, menambahkan informasi susulan jika diizinkan, serta memberi penilaian setelah laporan selesai.

### 5.2 Super Admin Dishub
- Login melalui portal admin terpisah.
- Memiliki hak penuh untuk mengelola seluruh modul.
- Mengelola pengguna, laporan, kategori, wilayah, konten, kanal pengaduan, tim lapangan sebagai data referensi, retribusi, rekonsiliasi, laporan, dan audit.
- Mengubah status laporan dengan alasan/catatan yang wajib dicatat.
- Mengelola akun Super Admin dan keamanan akses sesuai kebijakan instansi.

### 5.3 Pengunjung/Tamu
Tamu bukan peran akun. Tamu adalah masyarakat yang belum login. Tamu dapat menjelajah website dan melacak laporan menggunakan nomor tiket jika kebijakan privasi mengizinkan. Saat menekan **Buat Pengaduan**, sistem meminta login/registrasi.

### 5.4 Matriks Hak Akses
| Fitur | Tamu | Masyarakat | Super Admin |
|---|---:|---:|---:|
| Lihat beranda, layanan, FAQ | Ya | Ya | Ya |
| Lihat statistik/peta publik | Ya | Ya | Ya |
| Lacak nomor tiket | Terbatas | Ya | Ya |
| Buat/kirim laporan | Tidak | Ya | Ya (uji/atas nama operasional bila diizinkan) |
| Lihat laporan pribadi | Tidak | Ya | Ya |
| Kelola semua laporan | Tidak | Tidak | Ya |
| Kelola kategori/konten/wilayah | Tidak | Tidak | Ya |
| Kelola retribusi dan PAD | Tidak | Tidak | Ya |
| Lihat audit log | Tidak | Tidak | Ya |

## 6. Alur Pengguna Utama

### 6.1 Tamu Membuat Pengaduan
1. Tamu membuka website dan menekan **Buat Pengaduan**.
2. Sistem menampilkan modal: “Silakan masuk atau daftar untuk membuat laporan.”
3. Pengguna diarahkan ke portal login masyarakat.
4. Setelah autentikasi, pengguna melengkapi data diri wajib.
5. Sistem mengarahkan kembali ke formulir laporan.
6. Pengguna mengisi laporan, melihat pratinjau, menyetujui pernyataan kebenaran, lalu mengirim.
7. Sistem menghasilkan nomor tiket unik dan menampilkan halaman sukses.

### 6.2 Registrasi dan Data Diri
Data wajib minimum yang disarankan:
- Nama lengkap.
- Nomor HP aktif (verifikasi OTP).
- Email (opsional atau wajib sesuai kebijakan notifikasi).
- Alamat domisili.
- Persetujuan kebijakan privasi dan ketentuan layanan.

NIK tidak diwajibkan pada rilis awal kecuali terdapat dasar hukum dan kebutuhan yang disetujui. Jangan meminta data pribadi yang tidak relevan.

### 6.3 Siklus Laporan
`Draf → Terkirim/Menunggu → Verifikasi → Koordinasi → Disposisi → Proses → Tindak Lanjut → Validasi → Selesai`

Status alternatif:
- **Ditolak:** laporan tidak dapat diproses, wajib disertai alasan.
- **Dikembalikan untuk dilengkapi:** admin meminta informasi tambahan.
- **Duplikat:** laporan digabung/ditautkan ke tiket utama dengan penjelasan.

Tidak semua laporan harus melalui seluruh tahap. Super Admin dapat melewati tahap yang tidak relevan, tetapi perubahan harus tercatat di riwayat.

### 6.4 Pelacakan Laporan
1. Pengguna memasukkan nomor tiket pada panel pelacakan.
2. Sistem memeriksa format dan keberadaan tiket.
3. Sistem menampilkan status terkini, kategori, tanggal masuk, wilayah umum, ringkasan, dan timeline.
4. Data identitas, nomor HP, alamat rinci, serta foto sensitif tidak ditampilkan pada halaman publik.
5. Jika dibutuhkan, pengguna login untuk melihat detail lengkap laporan miliknya.

### 6.5 Penanganan oleh Super Admin
1. Admin membuka daftar laporan masuk.
2. Admin memeriksa kategori, uraian, foto, lokasi, dan potensi duplikasi.
3. Admin memverifikasi laporan dan menentukan status awal.
4. Admin mencatat koordinasi/disposisi atau penugasan internal.
5. Admin mencatat progres dan bukti tindak lanjut.
6. Admin melakukan validasi hasil.
7. Admin menyelesaikan atau menolak laporan dengan alasan.
8. Sistem menyimpan seluruh perubahan ke audit log dan timeline.

## 7. Kebutuhan Fungsional

### 7.1 Website Publik
| ID | Kebutuhan | Prioritas |
|---|---|---|
| PUB-01 | Header berisi logo Dishub dan wordmark LAPORPARKIR BL | Wajib |
| PUB-02 | Navigasi: Beranda, Tentang, Cara Melapor, Data Laporan, Peta, FAQ, Kontak | Wajib |
| PUB-03 | Hero dengan headline layanan, CTA Buat Pengaduan, dan Lacak Laporan | Wajib |
| PUB-04 | Panel lacak laporan dengan nomor tiket | Wajib |
| PUB-05 | Bagian kanal pengaduan resmi Dishub dan panduan penggunaannya | Wajib |
| PUB-06 | Statistik laporan harian/bulanan/kategori/wilayah | Wajib |
| PUB-07 | Peta sebaran laporan publik dengan agregasi dan penyamaran lokasi sensitif | Wajib |
| PUB-08 | Informasi layanan, berita/pengumuman, FAQ, kontak, dan dasar kebijakan | Wajib |
| PUB-09 | Testimoni/umpan balik pengguna yang telah mendapat izin publikasi | Disarankan |
| PUB-10 | Footer berisi identitas instansi, alamat/kontak resmi, kebijakan privasi | Wajib |
| PUB-11 | Aksesibilitas: ukuran teks, kontras, fokus keyboard, label yang jelas | Wajib |

### 7.2 Autentikasi dan Profil Masyarakat
| ID | Kebutuhan | Prioritas |
|---|---|---|
| AUTH-01 | Registrasi/login masyarakat dengan nomor HP dan OTP | Wajib |
| AUTH-02 | Alternatif login Google bila disetujui instansi | Disarankan |
| AUTH-03 | Pengguna wajib melengkapi data diri sebelum mengirim laporan | Wajib |
| AUTH-04 | Validasi nomor HP dan pembatasan percobaan OTP | Wajib |
| AUTH-05 | Halaman profil untuk melihat/memperbarui data diri | Wajib |
| AUTH-06 | Riwayat laporan milik pengguna | Wajib |
| AUTH-07 | Logout, manajemen sesi, dan pemulihan akun | Wajib |
| AUTH-08 | Persetujuan eksplisit kebijakan privasi | Wajib |

### 7.3 Formulir Pengaduan
| ID | Kebutuhan | Prioritas |
|---|---|---|
| ADU-01 | Pilih kategori: parkir liar, parkir mengganggu, rambu, marka, lampu lalu lintas, angkutan, kemacetan/rekayasa, fasilitas jalan terkait kewenangan Dishub, lainnya | Wajib |
| ADU-02 | Deskripsi laporan wajib dan memiliki batas karakter | Wajib |
| ADU-03 | Unggah minimal satu foto; beberapa foto disarankan maksimal 5 | Wajib |
| ADU-04 | Kompresi foto otomatis dan validasi tipe/ukuran file | Wajib |
| ADU-05 | Penentuan lokasi melalui peta, pin, pencarian alamat, atau GPS dengan izin | Wajib |
| ADU-06 | Pilih waktu kejadian dan alamat/patokan | Wajib |
| ADU-07 | Pratinjau sebelum pengiriman | Wajib |
| ADU-08 | Nomor tiket unik setelah laporan berhasil dikirim | Wajib |
| ADU-09 | Simpan draf otomatis untuk pengguna login | Wajib |
| ADU-10 | Pernyataan bahwa laporan benar dan bukan keadaan darurat | Wajib |
| ADU-11 | Opsi laporan privat: identitas disembunyikan dari tampilan publik dan petugas non-admin sesuai kebijakan | Disarankan |

### 7.4 Pelacakan dan Riwayat
| ID | Kebutuhan | Prioritas |
|---|---|---|
| TRK-01 | Pencarian laporan dengan nomor tiket | Wajib |
| TRK-02 | Menampilkan status terkini dan waktu pembaruan | Wajib |
| TRK-03 | Timeline riwayat status dengan catatan yang aman dipublikasikan | Wajib |
| TRK-04 | Menampilkan bukti tindak lanjut setelah disetujui admin | Wajib |
| TRK-05 | Halaman detail lengkap hanya untuk pemilik laporan yang login dan Super Admin | Wajib |
| TRK-06 | Pengguna dapat memberi rating dan ulasan setelah selesai | Disarankan |

### 7.5 Dashboard Super Admin
| ID | Kebutuhan | Prioritas |
|---|---|---|
| ADM-01 | Login admin terpisah dengan email resmi, password, dan 2FA | Wajib |
| ADM-02 | Dashboard KPI: masuk, menunggu, diproses, selesai, ditolak, melewati SLA | Wajib |
| ADM-03 | Grafik tren laporan harian, bulanan, kategori, dan wilayah | Wajib |
| ADM-04 | Peta sebaran seluruh laporan dengan filter | Wajib |
| ADM-05 | Daftar laporan dengan pencarian, filter, sorting, dan pagination | Wajib |
| ADM-06 | Detail laporan: data pelapor, foto, lokasi, kategori, timeline, dan catatan | Wajib |
| ADM-07 | Verifikasi, ubah status, minta kelengkapan, tandai duplikat, dan tolak dengan alasan | Wajib |
| ADM-08 | Pencatatan koordinasi, disposisi, penanggung jawab, dan target waktu | Wajib |
| ADM-09 | Unggah bukti tindak lanjut sebelum menyelesaikan laporan | Wajib |
| ADM-10 | Manajemen data referensi tim lapangan tanpa akun login | Wajib |
| ADM-11 | Kelola kategori, wilayah, kanal, FAQ, berita, dan konten halaman publik | Wajib |
| ADM-12 | Ekspor CSV/Excel/PDF berdasarkan filter | Wajib |
| ADM-13 | Audit log tidak dapat diubah melalui antarmuka admin | Wajib |
| ADM-14 | Pengelolaan pengguna dan penanganan penyalahgunaan akun/laporan | Wajib |

### 7.6 Retribusi Parkir dan PAD (Modul Internal)
Modul ini dipertahankan dari PRD sebelumnya sebagai kebutuhan khusus Dishub, tetapi bukan fitur yang ditiru dari halaman publik CRM.
- Input penerimaan retribusi parkir secara manual.
- Data lokasi, tanggal, nominal, petugas/tim, dan bukti setoran.
- Rekonsiliasi catatan penerimaan dengan setoran.
- Tandai cocok, belum cocok, atau terdapat selisih.
- Dasbor ringkasan PAD berdasarkan periode dan lokasi.
- Ekspor laporan.
- Tidak menyediakan pembayaran parkir online atau QRIS.

## 8. Struktur Halaman dan Navigasi

### 8.1 Sitemap Publik
1. Beranda
2. Tentang LAPORPARKIR BL
3. Cara Melapor
4. Buat Pengaduan (memerlukan login)
5. Lacak Laporan
6. Data & Statistik
7. Peta Sebaran
8. Kanal Pengaduan
9. Berita/Pengumuman
10. FAQ
11. Kontak
12. Login/Daftar Masyarakat
13. Profil dan Riwayat Laporan

### 8.2 Sitemap Super Admin
1. Dashboard
2. Manajemen Laporan
3. Peta Laporan
4. Verifikasi dan Disposisi
5. Data Masyarakat
6. Data Tim Lapangan
7. Kategori dan Wilayah
8. Kanal dan Konten Publik
9. Retribusi Parkir
10. Rekonsiliasi
11. Dashboard PAD
12. Laporan dan Ekspor
13. Audit Log
14. Pengaturan Sistem

## 9. Spesifikasi UI/UX

### 9.1 Arah Visual
Gunakan gaya portal layanan publik modern yang bersih, informatif, dan tepercaya, terinspirasi dari struktur CRM Jakarta:
- Header putih dengan identitas instansi di kiri dan navigasi horizontal.
- Hero lebar dengan komposisi teks di kiri dan foto/ilustrasi operasional Dishub di kanan.
- Panel pelacakan nomor laporan yang terlihat jelas di area awal halaman.
- Kartu statistik sederhana dengan angka besar dan label ringkas.
- Peta interaktif sebagai bagian khusus, bukan latar dekoratif.
- Bagian kanal pengaduan berbentuk kartu ikon.
- Footer gelap/navy dengan informasi instansi dan tautan penting.
- Gunakan whitespace, grid konsisten, sudut kartu moderat, dan tipografi mudah dibaca.

### 9.2 Palet Warna
Warna final harus diselaraskan dengan logo Dishub yang telah diverifikasi. Rekomendasi awal:
| Token | Warna | Penggunaan |
|---|---|---|
| Primary Navy | `#173B67` | Header, judul, sidebar admin |
| Primary Blue | `#245A91` | Tombol utama, tautan, elemen interaktif |
| Sky Blue | `#EAF3FB` | Latar panel informasi |
| Accent Gold | `#F2C230` | Aksen identitas, highlight kecil |
| White | `#FFFFFF` | Latar utama dan kartu |
| Light Gray | `#F4F6F8` | Latar section |
| Text Dark | `#263445` | Teks utama |
| Success | `#21865B` | Status selesai |
| Warning | `#D98B16` | Menunggu/perlu perhatian |
| Danger | `#C43D3D` | Ditolak/error |

Jangan mengandalkan warna saja untuk membedakan status; sertakan label teks dan ikon.

### 9.3 Header dan Login
- Logo Dishub dan logo produk LAPORPARKIR BL tampil berdampingan di header semua halaman publik; keduanya memiliki hierarki identitas yang jelas.
- Portal login masyarakat menampilkan logo di bagian atas kartu login.
- Portal login Super Admin menampilkan logo Dishub dan logo LAPORPARKIR BL serta label “Portal Super Admin Dishub”.
- Jangan menampilkan tautan admin secara mencolok pada navigasi publik.
- Header responsif: menu berubah menjadi hamburger pada layar kecil.

### 9.4 Beranda (mengikuti pola CRM)
Urutan section:
1. Header logo dan navigasi.
2. Hero: “Sampaikan Pengaduan Perhubungan, Pantau Tindak Lanjutnya.”
3. CTA **Buat Pengaduan** dan **Lacak Laporan**.
4. Panel pencarian nomor tiket: “Sudah Melapor? Lacak Laporan Anda”.
5. Statistik ringkas: laporan masuk, dalam proses, selesai, dan kategori terbanyak.
6. Peta sebaran laporan.
7. Cara melapor dalam 3–4 langkah.
8. Kategori/kanal pengaduan resmi.
9. Cerita hasil tindak lanjut/testimoni yang telah mendapat izin.
10. FAQ dan kontak.
11. Footer.

### 9.5 Portal Login Masyarakat
- Layout dua kolom pada desktop: panel ilustrasi/foto layanan Dishub dan kartu autentikasi.
- Pada mobile menjadi satu kolom.
- Logo Dishub dan logo produk LAPORPARKIR BL jelas di atas form, tanpa saling menggantikan.
- Input nomor HP, OTP, dan/atau Google Sign-In jika diaktifkan.
- Tautan kebijakan privasi dan bantuan.
- Setelah login, arahkan pengguna untuk melengkapi data diri jika belum lengkap.

### 9.6 Portal Super Admin
- Layout dashboard dengan sidebar navy, header putih, area konten terang.
- KPI cards di bagian atas.
- Grafik tren, tabel laporan terbaru, peta mini, dan daftar aktivitas.
- Tabel harus mendukung filter, pencarian, pagination, status badge, dan aksi yang jelas.
- Konfirmasi sebelum aksi berisiko seperti menolak atau menghapus data.

### 9.7 Status dan Timeline
Gunakan istilah yang konsisten:
- Menunggu
- Verifikasi
- Koordinasi
- Disposisi
- Proses
- Tindak Lanjut
- Validasi
- Selesai
- Ditolak
- Perlu Dilengkapi

Setiap item timeline memuat waktu, status, ringkasan catatan, dan aktor yang ditampilkan sesuai izin.

## 10. Model Data Inti

| Entitas | Atribut utama |
|---|---|
| User | id, nama, no_hp, email, password_hash/identity_provider, alamat, status_verifikasi, created_at |
| Complaint | id, ticket_number, user_id, category_id, description, incident_time, address, latitude, longitude, privacy_level, status, created_at |
| ComplaintMedia | id, complaint_id, file_path, mime_type, file_size, uploaded_at |
| ComplaintTimeline | id, complaint_id, status, note_public, note_internal, actor_id, created_at |
| Assignment | id, complaint_id, field_team_id, assigned_at, target_at, note |
| FieldTeam | id, name, area, contact, active |
| Category | id, name, description, active |
| Region | id, kecamatan, kelurahan, geometry/reference |
| Feedback | id, complaint_id, rating, review, created_at |
| PublicContent | id, type, title, body, status, published_at |
| ParkingRevenue | id, location, date, amount, field_team_id, evidence_file, reconciliation_status |
| Reconciliation | id, period, recorded_total, deposit_total, difference, note |
| AdminAuditLog | id, admin_id, action, entity, before_value, after_value, ip_address, created_at |

## 11. Aturan Bisnis dan Privasi

1. Satu laporan harus memiliki satu nomor tiket unik.
2. Laporan wajib memiliki kategori, deskripsi, waktu kejadian, dan lokasi; pengecualian lokasi harus memiliki alasan.
3. Masyarakat harus login dan melengkapi data wajib sebelum laporan dikirim.
4. Nomor tiket dapat dipakai untuk pelacakan publik, tetapi tidak boleh membuka identitas pelapor atau data sensitif.
5. Foto dan lokasi presisi hanya ditampilkan kepada pihak yang berwenang.
6. Catatan internal admin tidak boleh muncul pada timeline publik.
7. Perubahan status harus mencatat admin, waktu, status sebelumnya, status baru, dan alasan.
8. Penolakan wajib menyertakan alasan yang dapat dipahami pengguna.
9. Bukti tindak lanjut harus diverifikasi sebelum dipublikasikan.
10. Data statistik dan peta publik harus diagregasi/anonim untuk mengurangi risiko identifikasi pelapor.
11. Pengumpulan dan pemrosesan data mengikuti UU Pelindungan Data Pribadi serta kebijakan retensi instansi.
12. Website harus menyatakan bahwa kanal ini bukan kanal darurat; kondisi darurat diarahkan ke layanan darurat resmi yang berlaku.

## 12. Kebutuhan Non-Fungsional

- **Keamanan:** HTTPS, password hashing kuat, 2FA Super Admin, rate limiting, CSRF protection, validasi input, sanitasi, pemindaian unggahan, session timeout, backup terenkripsi.
- **Privasi:** minimisasi data, persetujuan yang jelas, kontrol akses, pemisahan catatan internal/publik, kebijakan retensi dan penghapusan.
- **Kinerja:** halaman utama target ≤ 3 detik pada jaringan 4G; optimasi gambar, caching, pagination, dan pemuatan peta sesuai kebutuhan.
- **Responsif:** mobile-first, mendukung ponsel, tablet, dan desktop.
- **Aksesibilitas:** target WCAG 2.1 AA; navigasi keyboard, kontras, label form, teks alternatif.
- **Ketersediaan:** target awal 99,5% per bulan dan backup harian.
- **Auditabilitas:** log aktivitas penting tidak dapat diubah melalui UI.
- **Bahasa:** Bahasa Indonesia sebagai bahasa utama.

## 13. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Logo yang diunggah bukan master resmi/beresolusi tinggi | Identitas visual tidak akurat | Validasi Dishub dan minta aset SVG/PNG resmi |
| Laporan palsu/spam | Beban admin | OTP, rate limit, moderasi, deteksi duplikasi |
| Lokasi laporan tidak akurat | Salah tindak lanjut | Pin peta, alamat/patokan, koreksi admin |
| Kebocoran identitas pelapor | Risiko privasi | Masking publik, role access, audit |
| Laporan salah kategori | Salah penanganan | Verifikasi admin dan perubahan kategori tercatat |
| Tindak lanjut tidak diperbarui | Hilang kepercayaan | SLA, pengingat admin, dashboard overdue |
| Foto berisi data sensitif | Kebocoran data | Peringatan pengguna, kontrol publikasi, blur bila diperlukan |
| Data retribusi manual tidak cocok | Salah pelaporan PAD | Bukti wajib, rekonsiliasi, audit log |

## 14. Rencana Rilis

| Fase | Cakupan |
|---|---|
| Fase 1 — Fondasi | Identitas visual, beranda, navigasi, login/registrasi, profil |
| Fase 2 — Pengaduan | Form laporan, unggah foto, peta, nomor tiket, draf, riwayat |
| Fase 3 — Monitoring publik | Lacak laporan, timeline publik, statistik, peta agregat, FAQ |
| Fase 4 — Super Admin | Dashboard, verifikasi, status, disposisi, bukti tindak lanjut, audit |
| Fase 5 — Modul Dishub | Data tim lapangan, retribusi, rekonsiliasi, PAD, ekspor |
| Fase 6 — UAT & peluncuran | Uji keamanan, aksesibilitas, kinerja, pelatihan admin, UAT |

## 15. Kriteria Penerimaan (Acceptance Criteria)

- Pengunjung dapat mengakses halaman publik tanpa akun.
- Tombol Buat Pengaduan meminta login jika pengguna belum masuk.
- Pengguna tidak dapat mengirim laporan sebelum data wajib dilengkapi.
- Pengguna dapat mengirim laporan dengan foto, deskripsi, kategori, waktu, dan lokasi.
- Sistem menghasilkan nomor tiket unik dan menampilkannya setelah pengiriman.
- Nomor tiket dapat digunakan untuk melihat status dan timeline publik tanpa membuka data pribadi.
- Masyarakat yang login dapat melihat daftar dan detail laporan miliknya.
- Super Admin dapat memfilter, memverifikasi, mengubah status, mencatat disposisi, dan menyelesaikan laporan.
- Setiap perubahan status tersimpan dalam timeline dan audit log.
- Statistik dan peta publik tidak membocorkan identitas pelapor.
- Logo Dishub dan logo produk LAPORPARKIR BL tampil sesuai aturan identitas pada header, portal login masyarakat, portal login Super Admin, dashboard, dan footer.
- Website berjalan baik pada ukuran layar ponsel dan desktop.

## 16. Hal yang Perlu Dikonfirmasi Pemilik Produk

1. Apakah gambar logo yang diunggah merupakan logo resmi Dishub Kota Bandar Lampung dan boleh digunakan secara publik?
2. Apakah registrasi wajib menggunakan OTP nomor HP, atau email juga wajib?
3. Field data diri wajib apa saja selain nama, nomor HP, dan alamat?
4. Apakah laporan dapat dipilih sebagai privat/rahasia?
5. Apakah lokasi laporan wajib selalu berupa pin GPS?
6. Apakah publik boleh melihat seluruh laporan pada peta, atau hanya statistik agregat?
7. Siapa yang berwenang melakukan validasi akhir laporan?
8. Berapa SLA verifikasi dan penyelesaian laporan?
9. Apakah modul retribusi parkir dan PAD tetap masuk pada rilis pertama?
10. Kanal pengaduan resmi Dishub apa saja yang benar-benar aktif dan dapat dicantumkan?
11. Apakah notifikasi menggunakan WhatsApp, SMS, email, atau hanya notifikasi di website?
12. Berapa masa retensi laporan, foto, dan audit log?

---

## Lampiran A — Arahan Implementasi Desain

Gunakan CRM Jakarta sebagai referensi pengalaman dan struktur informasi, bukan sebagai template yang disalin mentah. Pertahankan ciri LAPORPARKIR BL melalui logo Dishub dan logo produk LAPORPARKIR BL, nama produk, palet biru-kuning yang telah disetujui, konten Bandar Lampung, serta foto kantor/layanan Dishub yang memiliki izin penggunaan.

**Prioritas visual:** mudah menemukan tombol lapor dan pelacakan; informasi status terbaca; statistik tidak menyesatkan; peta tidak membocorkan data pribadi; formulir ringkas; dan seluruh halaman konsisten.

## Lampiran B — Referensi Eksternal
- CRM Jakarta — Beranda dan pelacakan: https://crm.jakarta.go.id/
- CRM Jakarta — Kanal pengaduan: https://crm.jakarta.go.id/kanal-pengaduan
- Jakarta Smart City — Melacak tindak lanjut laporan: https://smartcity.jakarta.go.id/id/blog/melacak-tindak-lanjut-laporan-lewat-crm/
- Jakarta Smart City — Mengenal CRM: https://smartcity.jakarta.go.id/id/blog/mengenal-lebih-dekat-cepat-respon-masyarakat/
- CRM Jakarta — CRM Petugas: https://crm.jakarta.go.id/crm_petugas

**Dokumen ini adalah PRD untuk LAPORPARKIR BL.** CRM Jakarta merupakan referensi pembanding, bukan pemilik produk atau mitra integrasi yang diasumsikan.
