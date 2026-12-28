# PRD: Zona Sumba — Platform Informasi Wisata & Jasa Trip Sumba

| Pemilik | Status | Target Rilis | Diperbarui |
|---|---|---|---|
| Tim Zona Sumba | Disetujui (MVP) | Draf Pertama (Siap Uji) | 27 Desember 2026 |

## 1. Ringkasan
**Zona Sumba** adalah website informasi wisata dan layanan perjalanan (*travel services*) yang berfokus pada destinasi di Pulau Sumba (air terjun, padang savana, pantai, dan kampung adat) beserta layanan *guide* lokal, fotografer, dan paket trip (per orang, kelompok, *open trip*, dan *private tour*). Website ini ditujukan untuk wisatawan domestik maupun mancanegara dengan dukungan dwibahasa (Indonesia & Inggris) serta konversi mata uang otomatis (IDR & USD). Pada tahap MVP, seluruh alur konsultasi dan pemesanan diarahkan langsung ke **WhatsApp Live Chat**.

## 2. Masalah & Tujuan
- **Masalah:** Wisatawan domestik dan mancanegara sering kesulitan menemukan informasi terpusat mengenai destinasi Sumba, pilihan jasa *guide*/fotografer lokal, serta estimasi harga paket dalam mata uang yang sesuai bahasa mereka.
- **Tujuan:** Menyediakan etalase digital (*showcase*) yang modern dan mudah diakses untuk melihat seluruh paket wisata, memfilter kebutuhan trip, dan menghubungi pemilik langsung lewat WhatsApp.
- **Ukuran Keberhasilan (MVP):**
  - Tercapai jika seluruh halaman dan menu navigasi dapat diklik dan tampil tanpa *error*.
  - Tercapai jika fitur filter, pemilihan/penghapusan pilihan paket, pergantian bahasa (ID/EN) + mata uang (IDR/USD), dan tombol WhatsApp Live Chat berfungsi dengan baik di perangkat *mobile* maupun desktop.

## 3. Pengguna & Peran
| Peran | Boleh | Tidak Boleh (Batasan MVP) |
|---|---|---|
| Pengunjung (Domestik & Mancanegara) | Melihat seluruh halaman wisata, memfilter paket (kategori, harga, waktu), menyimpan/menghapus pilihan trip sementara, mengganti bahasa & mata uang, dan membuka WhatsApp Live Chat. | Mendaftar akun/login, melakukan pembayaran langsung di web, atau mengubah data melalui CMS. |

## 4. Alur Utama (*User Flow*)
1. Pengunjung membuka halaman **Beranda** Zona Sumba (tampilan *dashboard* wisata modern).
2. Pengunjung memilih bahasa (**ID** → harga **IDR** / **EN** → harga **USD**) atau langsung menjelajahi *Featured Destination*, *Island Map*, dan *Popular Experiences*.
3. Pengunjung masuk ke halaman **Daftar Destinasi & Paket**, menggunakan filter (kategori wisata, rentang harga, durasi/waktu, jenis trip), lalu memilih atau menghapus (*reset/delete*) pilihan paket/jasa (*guide*/fotografer).
4. Pengunjung membuka **Detail Paket** untuk melihat rincian *itinerary*, fasilitas, dan harga.
5. Pengunjung mengklik **"Book Now"** atau membuka widget **Live Chat**, yang langsung mengarahkan ke tautan WhatsApp (`wa.me`) dengan pesan otomatis berisi nama paket, tanggal/durasi, dan estimasi harga pilihan mereka.

## 5. Fitur MVP & Kriteria Penerimaan
### 5.1 Tata Letak & Visual Mengacu pada `ZONA_SUMBA.jpg`
- **Kriteria selesai:** Selesai kalau tampilan utama meniru palet warna krem hangat & *teal* (hijau laut), tata letak kartu membulat, *sidebar* kiri (desktop), *floating bottom bar* (mobile/bawah), *search bar*, widget cuaca Sumba, *Island Map* Sumba, *Upcoming Trip*, dan *Popular Experiences*—dengan seluruh teks "Bali" diganti menjadi **Sumba**.

### 5.2 Katalog Wisata, Jasa & Filter Interaktif
- **Cakupan konten (*dummy*):** Air Terjun (Tanggedu, Lapopu), Padang Savana (Bukit Wairinding, Tanarara), Pantai (Walakiri, Nihiwatu/Bawana), Kampung Adat (Ratenggaro, Praijing), serta jasa *Guide* Lokal, Fotografer, dan paket Per Orang / Kelompok / *Open Trip* / *Private Tour*.
- **Kriteria selesai:** Selesai kalau pengunjung bisa memfilter berdasarkan kategori, rentang harga, dan waktu/durasi, serta bisa menambah dan menghapus (*delete*) item dari daftar pilihan trip/favorit (*Saved*).

### 5.3 Dwibahasa (ID/EN) & Mata Uang Otomatis (IDR/USD)
- **Kriteria selesai:** Selesai kalau tersedia tombol ganti bahasa **ID | EN** di bagian atas; saat mode **ID** seluruh teks berbahasa Indonesia dan harga tampil dalam **Rupiah (Rp / IDR)**, dan saat dialihkan ke **EN** seluruh teks berubah ke Bahasa Inggris dan harga otomatis dikonversi ke **Dolar (USD / $)**.

### 5.4 Halaman Lengkap & Navigasi Terhubung
- **Daftar Halaman:**
  1. **Beranda** (`/`)
  2. **Destinasi & Paket** (`/explore` atau `/packages`)
  3. **Detail Paket** (`/packages/[slug]`)
  4. **Galeri** (`/gallery`)
  5. **Testimoni** (`/testimonials`)
  6. **Tentang Kami** (`/about`)
  7. **Kontak & FAQ** (`/contact`)
  8. **Saved / Pilihan Saya** (`/saved`)
- **Kriteria selesai:** Selesai kalau setiap menu pada *sidebar*, *bottom bar*, tombol "View All", "Explore Now", serta ikon sosial media (Facebook, Instagram, YouTube dengan tautan *placeholder*) dapat diklik tanpa halaman 404.

### 5.5 WhatsApp Live Chat & Tombol Support
- **Kriteria selesai:** Selesai kalau terdapat tombol/widget **Live Chat** melayang (serta tombol *Support*) yang membuka jendela chat mini dengan pilihan pertanyaan cepat atau kolom pesan singkat, lalu mengarahkan ke `https://wa.me/6281234567890?text=...` (*placeholder*) beserta detail paket yang sedang dilihat.

## 6. Kebutuhan Non-Fungsional
- **Responsivitas:** *Mobile-first*, nyaman dibuka di layar *smartphone*, serta tetap rapi di tablet dan desktop.
- **Performa & Animasi:** Ringan, menggunakan animasi *hover* dan *scroll* standar yang halus tanpa aset 3D berat.
- **Data:** Menggunakan data *dummy* statis (JSON/TypeScript) yang terstruktur rapi agar mudah diganti di masa depan.

## 7. Batasan MVP (Yang Tidak Dikerjakan Dulu)
| Butir | Keputusan | Alasan |
|---|---|---|
| Registrasi & Login Akun Member | Ditunda (Fase 2) | GitHub Pages bersifat statis; MVP fokus pada tampilan & konversi ke WhatsApp. |
| Admin CMS (Tambah/Edit/Hapus Paket) | Ditunda (Fase 2) | Membutuhkan *backend* & *database*; saat ini data dikelola lewat file statis. |
| Pelacakan Pengunjung di Backend | Ditunda (Fase 2) | Tidak menggunakan server/database pada tahap MVP GitHub Pages. |
| Payment Gateway | Ditunda (Fase 2) | Seluruh transaksi & negosiasi harga dilakukan via WhatsApp. |

## 8. Catatan Teknis & Deployment
- **Tech Stack:** **Next.js** (App Router / React + TypeScript) + **Tailwind CSS** + **Lucide Icons**.
- **Konfigurasi Static Export:** Mengaktifkan `output: 'export'` dan `images: { unoptimized: true }` di `next.config` agar menghasilkan file statis di folder `out/`.
- **Target Hosting:** **GitHub Pages** menggunakan alur kerja otomatis **GitHub Actions** (`.github/workflows/deploy.yml`).
