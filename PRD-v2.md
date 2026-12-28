# PRD: Zona Sumba — Platform Informasi Wisata & Jasa Trip Sumba (Versi 1.2)

| Pemilik | Versi | Status | Target Rilis | Diperbarui |
|---|---|---|---|---|
| Tim Zona Sumba | v1.2 (Penyempurnaan V1) | Disetujui (MVP Statis) | Siap Uji & Deploy GitHub Pages | 27 Desember 2026 |

---

## 1. Ringkasan Produk
**Zona Sumba** adalah website informasi wisata dan layanan perjalanan (*travel services*) yang berfokus pada destinasi di Pulau Sumba (air terjun, padang savana, pantai, dan kampung adat) beserta layanan *guide* lokal, fotografer, dan paket trip (per orang, kelompok, *open trip*, dan *private tour*).

Website ini ditujukan untuk wisatawan domestik maupun mancanegara dengan dukungan dwibahasa (**Indonesia & Inggris**) serta konversi mata uang otomatis (**IDR & USD**). Pada versi **1.2** (MVP Statis untuk GitHub Pages), seluruh interaksi konsultasi, kalkulasi estimasi biaya, hingga pemesanan diarahkan langsung ke **WhatsApp Live Chat**, lengkap dengan tampilan **Light/Dark Mode**, rincian *itinerary* transparan, profil *guide*/fotografer, panduan wisata, dan optimasi SEO.

---

## 2. Masalah & Tujuan
- **Masalah:** Wisatawan domestik dan mancanegara sering kesulitan menemukan informasi terpusat mengenai destinasi Sumba, rincian *itinerary* dan fasilitas (*include/exclude*), profil pemandu lokal, serta estimasi biaya sesuai durasi tanggal dalam mata uang yang sesuai bahasa mereka.
- **Tujuan:** Menyediakan etalase digital (*showcase*) yang modern, informatif, dan responsif untuk melihat paket wisata, menghitung estimasi biaya berdasarkan tanggal & jumlah peserta, serta langsung terhubung ke WhatsApp pemilik.
- **Ukuran Keberhasilan (MVP v1.2):**
  - Seluruh halaman, navigasi, dan tautan internal dapat diakses tanpa error 404.
  - Filter paket, simpan/hapus pilihan (*Saved*), pergantian bahasa (`ID | EN`) + mata uang otomatis (`IDR | USD`), dan pergantian tema (`Light | Dark`) berfungsi mulus di mobile maupun desktop.
  - Kalkulator estimasi biaya & pemilih tanggal berhasil memblokir tanggal lampau dan mengirimkan rincian lengkap ke pesan WhatsApp (`wa.me`).
  - `npm run build` berhasil mengekspor situs statis ke folder `out/` untuk GitHub Pages.

---

## 3. Pengguna & Peran
| Peran | Boleh | Tidak Boleh (Batasan MVP v1.2) |
|---|---|---|
| Pengunjung (Domestik & Mancanegara) | Melihat seluruh halaman wisata, memfilter paket, memilih tanggal & menghitung estimasi biaya, menyimpan/menghapus pilihan trip sementara, mengganti bahasa/mata uang/tema, membaca panduan & profil guide, serta membuka WhatsApp Live Chat. | Mendaftar akun/login, melakukan pembayaran langsung di web, atau mengubah data melalui CMS. |

---

## 4. Alur Utama (*User Flow*)
1. Pengunjung membuka halaman **Beranda** Zona Sumba (tampilan *dashboard* wisata modern dengan dukungan Light/Dark Mode).
2. Pengunjung memilih bahasa (**ID** → harga **IDR** / **EN** → harga **USD**) atau mengganti tema tampilan (**Light / Dark**).
3. Pengunjung menjelajahi *Featured Destination* & *Popular Experiences* (melalui *touch carousel*), *Island Map* Sumba, widget cuaca Sumba, serta seksi **3 Langkah Pemesanan Mudah**.
4. Pengunjung masuk ke **Destinasi & Paket**, menggunakan filter (kategori wisata, rentang harga, durasi/waktu, jenis trip), lalu menyimpan atau menghapus item dari daftar **Saved / Pilihan Saya**.
5. Pengunjung membuka **Detail Paket** untuk memeriksa rincian **Itinerary Harian**, daftar **Include & Exclude**, profil **Guide & Fotografer**, serta menggunakan **Kalkulator Estimasi Biaya & Pemilih Tanggal** (memilih tanggal mulai–selesai dengan tanggal lampau dinonaktifkan, jumlah peserta, dan opsi tambahan).
6. Pengunjung mengklik **"Book / Konsultasi via WhatsApp"** atau membuka widget **Live Chat** melayang, yang otomatis membuka tautan `wa.me` berisi pesan terstruktur (nama paket, tanggal berangkat–pulang, durasi hari, jumlah peserta, opsi tambahan, dan estimasi total biaya).

---

## 5. Fitur Lengkap & Kriteria Penerimaan (V1.2)

### 5.1 Tata Letak, Visual & Theme Switcher (Light / Dark Mode)
- **Referensi Visual:** Mengacu pada `ZONA_SUMBA.jpg` (palet krem hangat & *teal*/hijau laut, kartu membulat, *sidebar* kiri pada desktop, *floating bottom bar* pada mobile, *search bar*, widget cuaca Sumba, *Island Map* Sumba, *Upcoming Trip*, dan *Popular Experiences*—seluruh teks "Bali" diganti menjadi **Sumba**).
- **Theme Switcher (Light / Dark / System):**
  - Tombol toggle tema (ikon Matahari/Bulan) di header sebelah switcher `ID | EN`, mudah diakses di mobile.
  - Menyimpan preferensi di `localStorage` dan mendeteksi `prefers-color-scheme` saat pertama dibuka.
  - Palet Dark Mode elegan (latar charcoal/slate gelap, kartu abu-abu gelap dengan border halus, aksen *teal* tetap tajam, transisi warna halus di seluruh halaman dan widget).
- **UX Modern:** Tombol melayang **Back to Top** saat di-*scroll*, *touch carousel* geser untuk kartu destinasi, seksi **3 Langkah Pemesanan Mudah**, serta animasi *hover/scroll* ringan.

### 5.2 Katalog Wisata, Jasa, Filter & Saved
- **Cakupan Konten (*Dummy*):** Air Terjun (Tanggedu, Lapopu), Padang Savana (Bukit Wairinding, Tanarara), Pantai (Walakiri, Nihiwatu/Bawana), Kampung Adat (Ratenggaro, Praijing), serta jasa *Guide* Lokal, Fotografer, dan paket Per Orang / Kelompok / *Open Trip* / *Private Tour*.
- **Kriteria Selesai:** Pengunjung dapat memfilter berdasarkan kategori, rentang harga, durasi, dan jenis layanan, serta menambah atau menghapus (*delete*) item pada daftar **Saved / Pilihan Saya**.

### 5.3 Rincian Paket Transparan (Itinerary, Include/Exclude & Kebijakan)
- **Itinerary Harian:** Jadwal hari per hari lengkap dengan estimasi waktu, lokasi kunjungan, transportasi, akomodasi, pilihan makan, dan titik kumpul (*meeting point*).
- **Include & Exclude:** Daftar poin jelas mengenai fasilitas yang sudah termasuk dan tidak termasuk dalam paket.
- **Kebijakan & Legalitas:** Informasi kebijakan pembatalan/*reschedule*, syarat & ketentuan trip, serta informasi legalitas usaha (*placeholder*) di halaman/footer.

### 5.4 Kalkulator Estimasi Biaya & Pemilih Tanggal (*Trip Cost Estimator*)
- **Pemilih Tanggal:** Memilih tanggal mulai & selesai (atau tanggal mulai + durasi).
- **Validasi Wajib:** Semua tanggal yang sudah berlalu (sebelum hari ini) dinonaktifkan (*disabled*) sehingga tidak dapat dipilih; tanggal selesai tidak boleh lebih awal dari tanggal mulai.
- **Perhitungan Otomatis:** Menghitung jumlah hari/malam, jumlah peserta (*pax*), dan opsi tambahan (*Guide* Lokal, Fotografer, *Open/Private Tour*) secara *real-time* sesuai mata uang aktif (`IDR` atau `USD`), disertai catatan bahwa nominal merupakan **Estimasi Biaya**.

### 5.5 Profil Guide & Fotografer Lokal + Trust Signals
- **Profil Tim Lokal:** Halaman atau bagian khusus profil *guide* dan fotografer lokal Sumba (foto *placeholder*, nama, keahlian/bahasa yang dikuasai, dan pengalaman).
- **Testimoni & Mitra:** Ulasan pengunjung dilengkapi foto profil (*placeholder*) dan deretan logo mitra/partner lokal (*placeholder*) di atas bagian Newsletter/Footer.

### 5.6 Dwibahasa (ID/EN), Mata Uang Otomatis & SEO Statis
- **Switcher `ID | EN`:** Mode `ID` menampilkan teks Bahasa Indonesia dan harga **Rupiah (IDR)**; mode `EN` menampilkan teks Bahasa Inggris dan harga **Dolar (USD)**.
- **Optimasi SEO & Analitik:** Pengaturan *meta title*, *meta description* per halaman, struktur URL ramah SEO, dukungan atribut bahasa/SEO multi-bahasa, serta slot konfigurasi Google Analytics (*placeholder* ID) untuk memantau halaman paket terpopuler.

### 5.7 Halaman Lengkap & Navigasi Terhubung
1. **Beranda** (`/`)
2. **Destinasi & Paket** (`/explore` atau `/packages`)
3. **Detail Paket** (`/packages/[slug]`)
4. **Profil Guide & Fotografer** (`/guides` atau terintegrasi di `/about`)
5. **Panduan Wisata & Promo** (`/guides-blog` atau `/tips`) — artikel tips liburan Sumba & banner kode promo musiman untuk diklaim via WhatsApp
6. **Galeri** (`/gallery`)
7. **Testimoni** (`/testimonials`)
8. **Tentang Kami** (`/about`)
9. **Kontak, FAQ & Kebijakan** (`/contact`, termasuk Syarat & Ketentuan)
10. **Saved / Pilihan Saya** (`/saved`)
- Seluruh menu navigasi dan ikon sosial media (Facebook, Instagram, YouTube *placeholder*) dapat diklik tanpa error 404.

### 5.8 WhatsApp Live Chat & Tombol Support
- Widget **Live Chat** melayang dan tombol **Support** yang membuka jendela chat mini (pertanyaan cepat / input pesan), lalu mengarahkan ke `https://wa.me/6281234567890?text=...` (*placeholder*) dengan menyertakan otomatis detail paket, tanggal, jumlah peserta, dan estimasi biaya.

---

## 6. Kebutuhan Non-Fungsional
- **Responsivitas:** *Mobile-first*, nyaman di layar *smartphone*, tablet, dan desktop.
- **Performa:** Ringan, tanpa aset video MP4 berat atau 3D berat; gambar lokal disimpan di folder `public/` dengan path `/...`.
- **Struktur Data:** Menggunakan data *dummy* statis (JSON/TypeScript) yang rapi agar mudah diganti dengan aset asli atau dihubungkan ke API di masa depan.

---

## 7. Batasan MVP v1.2 (Ditunda ke Fase 2 — Butuh Backend/Database)
| Butir | Keputusan | Alasan |
|---|---|---|
| Registrasi & Login Akun Member | Ditunda (Fase 2) | GitHub Pages bersifat statis; MVP fokus pada tampilan & konversi WhatsApp. |
| Admin CMS (Tambah/Edit/Hapus Paket) | Ditunda (Fase 2) | Membutuhkan *backend* & *database*. |
| Manajemen Kuota / Sisa Kursi Real-time | Ditunda (Fase 2) | Membutuhkan sinkronisasi *database* secara langsung. |
| Payment Gateway (QRIS/VA/Kartu) & Invoice Email | Ditunda (Fase 2) | Transaksi & konfirmasi jadwal dilakukan langsung via WhatsApp. |
| CRM & Pelacakan Riwayat Pelanggan | Ditunda (Fase 2) | Tidak menggunakan server/database pada tahap GitHub Pages. |

---

## 8. Catatan Teknis & Deployment GitHub Pages
- **Tech Stack:** **Next.js** (App Router / TypeScript) + **Tailwind CSS** + **Lucide Icons**.
- **Konfigurasi Static Export:** Mengaktifkan `output: 'export'` dan `images: { unoptimized: true }`, serta memastikan pengaturan `basePath` / `assetPrefix` aman untuk GitHub Pages.
- **Target Hosting:** **GitHub Pages** menggunakan alur kerja otomatis **GitHub Actions** (`.github/workflows/deploy.yml`) setiap kali *push* ke branch `main`.
