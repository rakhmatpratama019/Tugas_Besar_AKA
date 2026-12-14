<!-- ===================== HEADER ===================== -->
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=240&color=0:0f172a,50:6d28d9,100:ec4899&text=LogN%20Explorers&fontColor=ffffff&fontSize=62&fontAlignY=38&desc=Binary%20Search%20Iteratif%20vs%20Rekursif%20%E2%80%A2%20Destinasi%20Wisata%20Indonesia&descSize=18&descAlignY=60&animation=fadeIn" alt="LogN Explorers" width="100%"/>

<a href="https://github.com/rakhmatpratama019/Tugas_Besar_AKA">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=3200&pause=900&color=A78BFA&center=true&vCenter=true&width=720&lines=Tugas+Besar+Analisis+Kompleksitas+Algoritma;Iteratif+atau+Rekursif%3F+Kita+ukur+sampai+nanodetik;%CE%98(log+n)+bukan+sekadar+teori+%E2%80%94+kami+buktikan" alt="Typing SVG" />
</a>

<br/>

[![Live Demo](https://img.shields.io/badge/%F0%9F%9A%80_Live_Demo-tubes--akalognexplorers.vercel.app-7c3aed?style=for-the-badge)](https://tubes-akalognexplorers.vercel.app)
[![Kelas](https://img.shields.io/badge/Kelas-S1IF--13--01-ec4899?style=for-the-badge)](#-tim-logn-explorers)
[![Topik](https://img.shields.io/badge/Topik-104-0ea5e9?style=for-the-badge)](#-tentang-proyek)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Dataset](https://img.shields.io/badge/Dataset-Kaggle-20BEFF?style=flat-square&logo=kaggle&logoColor=white)
![Status](https://img.shields.io/badge/Status-Final-22c55e?style=flat-square)

<h3>
  <a href="https://tubes-akalognexplorers.vercel.app">🌐 Coba Aplikasi</a>
  &nbsp;•&nbsp;
  <a href="#-tentang-proyek">📖 Tentang</a>
  &nbsp;•&nbsp;
  <a href="#-tim-logn-explorers">👥 Tim</a>
  &nbsp;•&nbsp;
  <a href="#-hasil-utama">📊 Hasil</a>
  &nbsp;•&nbsp;
  <a href="#-struktur-repositori">🗂️ Struktur</a>
</h3>

</div>

<br/>

---

## 🧭 Tentang Proyek

> **Analisis Perbandingan Efisiensi Algoritma Binary Search Iteratif vs Rekursif pada Pencarian Data Destinasi Wisata Indonesia**

Repositori ini berisi kode aplikasi web untuk **Tugas Besar mata kuliah Analisis Kompleksitas Algoritma (CAK2BAB2)**, Program Studi S1 Informatika, Telkom University Purwokerto.

Bayangkan aplikasi wisata yang menampilkan destinasi dari rating tertinggi sampai terendah. Saat pengguna memilih sebuah destinasi, aplikasi harus menemukan posisinya di daftar itu **dengan cepat**, bahkan ketika datanya terus bertambah. Karena daftarnya sudah terurut, **Binary Search** jadi pilihan yang pas.

Binary Search bisa ditulis dengan dua cara. Masalah, data, dan strateginya sama; yang berbeda hanya cara pengulangannya. Kami membandingkan keduanya **secara teori** (notasi asimtotik) dan **secara empiris** (pengukuran running time di browser).

<table>
<tr>
<td width="50%" valign="top">

### 🔁 Iteratif
Satu perulangan `while` yang terus mempersempit batas `lo` dan `hi`.

- Dianalisis dengan **penjumlahan (summation)**
- Ruang tambahan **O(1)**

</td>
<td width="50%" valign="top">

### 🪆 Rekursif
Fungsi memanggil dirinya sendiri pada separuh ruang pencarian.

- Dianalisis dengan **relasi rekurens**
- Ruang tambahan **O(log n)** (call stack)

</td>
</tr>
</table>

### ❓ Pertanyaan yang Dijawab

1. Bagaimana kedua algoritma dirancang untuk mencari destinasi pada data yang terurut berdasarkan **rating** dan **jumlah kunjungan**?
2. Apa kelas kompleksitas waktunya pada *best case* dan *worst case*?
3. Apakah hasil pengukuran running time sesuai dengan analisis teoretis?
4. Mana yang lebih tepat untuk studi kasus ini, ditinjau dari waktu dan memori?

---

## 👥 Tim LogN Explorers

<div align="center">

| | Nama | NIM |
|:-:|:--|:--|
| 🧑‍💻 | **Rakhmat Pratama** | 109082530037 |
| 🧑‍💻 | **Ahmad Luthfi Habibie** | 109082500190 |
| 🧑‍💻 | **Muhammad Haidar Az Zacky** | 109082530035 |

**Program Studi S1 Informatika • Fakultas Informatika • Telkom University Purwokerto • 2026**

</div>

---

## ✨ Fitur Aplikasi

<table>
<tr>
<td width="33%" valign="top">

### 🔍 Jelajah
Pilih salah satu dari **437 destinasi** (atau tombol *Acak*, *Best case*, *Worst case*), lalu tonton ruang pencarian menyempit pada 437 bilah.

▶ Putar • ⏭ Langkah berikut • 🔄 Ulang • ⚡ Atur kecepatan

</td>
<td width="33%" valign="top">

### ⏱️ Benchmark
Atur algoritma, ukuran input (n = 1 sampai 99.999), dan jumlah pengulangan. Hasilnya berupa tabel perbandingan dan **dua grafik** (best & worst case) yang digambar dengan canvas.

💾 Hasil bisa diunduh sebagai **CSV**

</td>
<td width="33%" valign="top">

### 📚 Teori
Kartu kompleksitas dan kode kedua algoritma, supaya hubungan antara teori dan hasil pengukuran mudah dilihat.

📱 Tampilan **responsif**, nyaman di HP

</td>
</tr>
</table>

**Di dalam Jelajah:**

- **Tampilan iteratif** menampilkan nilai `lo`, `hi`, dan `mid` di setiap langkah.
- **Tampilan rekursif** menampilkan *call stack* yang bertambah satu frame di setiap langkah.
- **Kartu hasil** menampilkan rating, jumlah kunjungan, peringkat, jumlah langkah Binary Search, dan jumlah pembandingan pencarian linear sebagai pembanding.

---

## 🗃️ Dataset

Menggunakan **Indonesia Tourism Destination Dataset** dari Kaggle.

| | |
|:--|:--|
| 📍 Destinasi | **437** di 5 kota (Yogyakarta, Bandung, Jakarta, Semarang, Surabaya) |
| ⭐ Rating | 3,4 – 5,0 (rata-rata 4,44) |
| 👣 Jumlah kunjungan | 12 – 39 per destinasi (dihitung dari 10.000 baris ulasan) |

Data diurutkan secara berjenjang berdasarkan **rating → jumlah kunjungan → Place_Id** (pemecah seri). Ketiganya digabung menjadi satu kunci numerik agar perbandingan tidak menambah biaya yang tak berkaitan dengan algoritma:

```text
kunci = (rating × 10) × 10⁸ + jumlah_kunjungan × 10⁵ + Place_Id
```

Untuk n > 437, data dibangkitkan secara sintetis dari data asli agar ukuran masukan bisa ditumbuhkan.

---

## 🧮 Analisis Kompleksitas

<div align="center">

| Kasus | Iteratif | Rekursif |
|:--|:-:|:-:|
| **Best case** | Θ(1) | Θ(1) |
| **Worst case** | Θ(log n) | Θ(log n) |
| **Ruang tambahan** | O(1) | O(log n) |

</div>

```mermaid
flowchart LR
    A["Ruang cari: n"] -->|"bandingkan elemen tengah"| B["n / 2"]
    B --> C["n / 4"]
    C --> D["..."]
    D --> E["1"]
    E --> F["⌊log₂ n⌋ + 1 langkah"]
    style A fill:#6d28d9,color:#fff,stroke:#6d28d9
    style F fill:#ec4899,color:#fff,stroke:#ec4899
```

---

## 📊 Hasil Utama

<div align="center">

| 🎯 Jumlah langkah worst case | 📈 Kecocokan dengan log n | ⚖️ Rekursif vs Iteratif | 🏁 Binary vs Linear (n = 10.000) |
|:-:|:-:|:-:|:-:|
| **= ⌊log₂ n⌋ + 1** (persis) | **R² ≈ 0,996** | **± 1,63× lebih lambat** | **14** vs hingga **10.000** pembandingan |

</div>

Cuplikan running time worst case (nanodetik, rata-rata 5 run):

| n | Iteratif | Rekursif | Rek / Iter | Langkah |
|--:|--:|--:|--:|--:|
| 10 | 24,1 | 37,2 | 1,54× | 4 |
| 100 | 33,3 | 51,9 | 1,56× | 7 |
| 437 | 41,6 | 68,2 | 1,64× | 9 |
| 1.000 | 47,4 | 77,3 | 1,63× | 10 |
| 5.000 | 56,2 | 96,8 | 1,72× | 13 |

> 💡 **Kesimpulan singkat:** kedua versi berada di kelas kompleksitas yang sama. Selisih waktunya ada di **konstanta** (biaya pemanggilan fungsi), bukan di kelas kompleksitas. Untuk pencarian destinasi yang dilakukan berulang kali, **versi iteratif lebih tepat**. Versi rekursif tetap layak bila kejelasan hubungannya dengan relasi rekurens lebih diutamakan.

### 🔬 Metode Pengukuran

- Satu pencarian hanya butuh puluhan nanodetik, jadi pencarian dipanggil **100.000 kali** lalu waktu totalnya dibagi.
- **Warm-up 2.000 panggilan** agar kode sudah dioptimasi mesin JavaScript (JIT).
- Pengukuran diulang **5 kali** untuk menekan derau dari proses lain.
- Hasil pencarian dijumlahkan ke sebuah variabel agar pemanggilan tidak dihapus oleh optimasi kompilator.
- Jumlah langkah dihitung terpisah, sehingga tidak memengaruhi pengukuran waktu.

---

## 🗂️ Struktur Repositori

```text
Tugas_Besar_AKA/
├── index.html   # Struktur halaman: hero, Jelajah, Benchmark, Teori, footer tim
├── style.css    # Tampilan, tata letak responsif, animasi
├── app.js       # Interaksi: pencarian, visualisasi, benchmark, grafik, ekspor CSV
├── core.js      # Pembangkit kunci & dataset, Binary Search iteratif/rekursif, pengukuran waktu
└── data.js      # 437 destinasi (nama, kota, kategori, rating, jumlah kunjungan)
```

`core.js` tidak menyentuh DOM, sehingga kode algoritma yang sama bisa dijalankan di browser maupun Node.js.

---

## 🚀 Cara Menjalankan

**Opsi 1: langsung online**

👉 **[tubes-akalognexplorers.vercel.app](https://tubes-akalognexplorers.vercel.app)**

**Opsi 2: jalankan lokal** (tanpa server, tanpa instalasi, tanpa pustaka eksternal)

```bash
git clone https://github.com/rakhmatpratama019/Tugas_Besar_AKA.git
cd Tugas_Besar_AKA
# lalu buka index.html di browser
```

**Cara pakai:**

1. Di bagian **Jelajah**, pilih destinasi lalu tekan **Putar** atau **Langkah berikut**.
2. Di bagian **Benchmark**, atur algoritma, ukuran input, dan jumlah pengulangan, lalu tekan **Jalankan pengujian**.
3. Setelah selesai, tabel dan grafik terisi. Tekan **Unduh CSV** untuk menyimpan hasil.

---

## 🔭 Ide Pengembangan

- [ ] Mengukur waktu skenario **kasus rata-rata** (target acak), bukan hanya jumlah langkahnya
- [ ] Memakai data destinasi sungguhan yang lebih besar agar tidak bergantung pada data sintetis
- [ ] Filter kota dan kategori, serta pencarian rentang dengan batas bawah dan batas atas Binary Search
- [ ] Menguji di berbagai perangkat dan browser

---

## 📚 Referensi

- Levitin, A. (2012). *Introduction to the Design and Analysis of Algorithms*.
- Cormen, T. H., dkk. (2022). *Introduction to Algorithms*.
- Dataset: *Indonesia Tourism Destination*, Kaggle.

Daftar referensi lengkap ada di laporan tugas besar.

<br/>

<div align="center">

**Dibuat dengan ☕ dan banyak ⌊log₂ n⌋ oleh LogN Explorers**

Analisis Kompleksitas Algoritma • S1 Informatika • Telkom University Purwokerto • 2026

<img src="https://capsule-render.vercel.app/api?type=waving&height=120&color=0:ec4899,50:6d28d9,100:0f172a&section=footer" width="100%" alt=""/>

</div>
