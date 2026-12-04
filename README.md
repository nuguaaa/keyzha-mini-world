<div align="center">

# 🎮 Diorama Kenangan (HD-2D Diorama Web Game)
### **Interactive 3D Procedural Web Game with Canvas Pixel Art & Web Audio Synthesizer**

[![Three.js](https://img.shields.io/badge/Three.js-r128-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Web Audio API](https://img.shields.io/badge/Web_Audio-API-FA4616?style=for-the-badge&logo=soundcharts&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas_Procedural-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

<p align="center">
  Game web interaktif bertema <b>HD-2D Diorama</b> yang memadukan dunia 3D dengan pencahayaan dinamis, bayangan lembut, efek blur depth-of-field (tilt-shift), serta karakter dan objek 2D pixel art yang tajam dengan <b>100% Zero External Assets</b>.
</p>

</div>

---

## 📌 Studi Kasus Rekayasa (Case Study)

### 1. Masalah (The Problem)
Pengembangan game 3D berbasis web (WebGL) modern kerap mengalami masalah performa dan skalabilitas:
- **Ukuran Aset yang Membengkak**: Kebanyakan game 3D bergantung pada ratusan megabyte file aset eksternal (tekstur PNG/JPG resolusi tinggi, audio WAV/MP3, model 3D kompleks), menghasilkan waktu unduh awal (*loading screen*) yang lama dan boros kuota data.
- **Ketergantungan CDN & Broken Assets**: Jika server hosting aset eksternal mengalami kendala jaringan atau CORS error, game gagal dimuat.
- **Kerapuhan Tampilan Pixel Art dalam Dunia 3D**: Menggabungkan sprite 2D ke dalam lingkungan 3D sering menghasilkan tekstur yang buram (*blurry*) akibat interpolasi linier WebGL bawaan.
- **Kompatibilitas Antar-Perangkat**: Menghadirkan kontrol game yang nyaman di perangkat seluler (layar sentuh) sekaligus laptop/desktop (keyboard) tanpa menambah library kontrol pihak ketiga yang berat.

---

### 2. Solusi Rekayasa (The Solution)
**Diorama Kenangan** dirancang dengan filosofi **100% Prosedural & Zero External Assets**:

1. **Procedural Pixel Art via HTML5 Canvas (Zero Image Files)**:
   - Seluruh grafis tekstur pulau tanah berstrata diorama, jalan setapak batu, rumput berbunga, pepohonan, bangunan rumah kayu, lampu lentera, mesin arcade, photobooth, hingga animasi karakter 4 arah dan hewan (kucing & ayam) digenerate secara prosedural saat runtime menggunakan HTML5 Canvas.
   - Menggunakan konfigurasi `THREE.NearestFilter` pada Three.js untuk memastikan grafis pixel art tetap renyah, tajam, dan bebas efek blur.
2. **Real-Time Sound Synthesis via Web Audio API (Zero Audio Files)**:
   - Tidak ada file audio eksternal (`.mp3` / `.wav`). Seluruh efek audio (suara langkah kaki rumput/batu, dengkuran kucing, petikan kamera, bunyi arcade CRT, fanfare quest) dan musik BGM santai (lo-fi chord progression) disintesis secara matematis menggunakan osilator Web Audio API bawaan browser.
3. **Pencahayaan & Suasana Waktu Dinamis**:
   - Sistem pencahayaan dinamis Three.js yang mensimulasikan 3 kondisi atmosfer: **Siang Cerah (Bright Day)**, **Sore Hangat (Golden Dusk)**, dan **Malam Temaram (Deep Night)** dengan lentera menyala dan partikel kunang-kunang.
4. **Sistem Quest Interaktif & Alur Cerita**:
   - Alur misi berjenjang terstruktur:
     - **Quest 1**: Membaca surat pembuka di kotak pos beranda.
     - **Quest 2**: Menemukan 4 memorabilia kenangan tersembunyi yang tersimpan di sistem inventaris.
     - **Quest 3**: Mini-game arcade retro layar CRT bertema "Bintang Kenangan" untuk membuka kupon rahasia dan gerbang taman belakang.
     - **Quest 4**: Modul Photobooth instan bergaya polaroid retro dengan stiker dan catatan personal.
     - **Quest 5**: Gazebo taman rahasia dan surat penutup interaktif.
5. **Dual Control Paradigm (Responsive Mobile & Desktop)**:
   - Kontrol responsif otomatis: Virtual Joystick dan tombol aksi floating "A" pada layar sentuh ponsel, serta tombol `WASD` / Panah dan `E` / `Spasi` pada desktop/laptop.

---

### 3. Hasil & Dampak (Results & Impact)
- ⚡ **Zero Network Latency**: Ukuran awal transfer aset media adalah **0 byte**. Waktu muat instan (< 1 detik).
- 🎮 **Performa 60 FPS Konstan**: Rendering ringan berbasis Three.js WebGL yang teroptimasi bahkan pada perangkat smartphone berspesifikasi standar.
- 💾 **Persistensi Data Lokal**: Progres quest dan koleksi inventaris tersimpan aman di `localStorage` pengguna tanpa memerlukan database server.
- 📱 **Universal Compatibility**: Berjalan mulus di seluruh browser modern (Chrome, Safari iOS, Firefox, Edge).

---

## 🛠️ Arsitektur & Teknologi

| Komponen | Teknologi | Peran & Implementasi |
| :--- | :--- | :--- |
| **3D Engine** | Three.js (WebGL) | Rendering scene, kamera isometrik, pencahayaan, bayangan dinamis |
| **Grafis & Tekstur** | HTML5 Canvas 2D API | Pembangkit tekstur prosedural pixel art saat runtime |
| **Audio Engine** | Web Audio API | Sintesis suara prosedural (Osilator Sinus/Segitiga, GainNode, Filter) |
| **Logika Game** | Vanilla JavaScript (ES6+) | State machine quest, deteksi kolusi AABB, kontrol karakter |
| **Antarmuka & UI** | CSS3 & HTML5 | Glassmorphism dialog boxes, virtual joystick, menu responsif |
| **Penyimpanan** | Browser LocalStorage | Auto-save progres pencarian item & status kupon |

---

## 💻 Panduan Menjalankan & Cara Bermain

Game ini dirancang tanpa memerlukan proses build atau compile (`npm build` tidak diperlukan):

### Menjalankan Game
1. **Clone Repositori**:
   ```bash
   git clone https://github.com/nuguaaa/keyzha-mini-world.git
   cd keyzha-mini-world
   ```

2. **Jalankan via Local HTTP Server**:
   ```bash
   # Opsi 1: Menggunakan Python 3
   python3 -m http.server 8000

   # Opsi 2: Menggunakan npx serve
   npx serve .
   ```
3. Buka browser di: `http://localhost:8000`

### Kontrol Navigasi
- **Desktop**:
  - `WASD` atau `Tombol Panah`: Bergerak (Atas, Bawah, Kiri, Kanan)
  - `E`, `Spasi`, atau `Enter`: Berinteraksi dengan objek / berbicara dengan NPC
- **Mobile (Layar Sentuh)**:
  - `Virtual Joystick` (Kiri Bawah): Mengarahkan gerakan karakter
  - `Tombol A` (Kanan Bawah): Tombol interaksi utama

---

## 🔒 Keamanan & Kebijakan Kredensial

- **Zero Hardcoded Credentials**: Proyek ini merupakan aplikasi client-side murni tanpa API keys, token rahasia, atau data sensitif yang diunggah ke repositori.
- **Offline Capable**: Dapat dijalankan sepenuhnya tanpa koneksi internet setelah file HTML/JS dimuat.

---

## 👨‍💻 Kontributor & Lisensi

- Dibuat oleh **[Nugua](https://github.com/nuguaaa)**.
- Mahasiswa Rekayasa Perangkat Lunak Aplikasi (RPLA), **Telkom University**.
- Lisensi: [MIT License](LICENSE).
