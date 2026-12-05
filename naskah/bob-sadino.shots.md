# Shot List — Bob Sadino: Dari Kuli Bangunan Hingga Kerajaan Bisnis Kem Chicks [Long 16:9]

- **Komposisi:** `LongBobSadino` (1920×1080, 30 fps)
- **Target Durasi:** ±5 menit (±300 detik, disesuaikan presisi ke durasi VO final)
- **Strategi Visual:** **Dominan Klip Video Gerak Google Flow**
  - **1 Character Reference Sheet (`NARWHAL`, 0 kredit Veo):** `assets/flow/characters/bob-sadino/turnaround.png`
  - **22 Keyframe Ilustrasi 16:9 (`NARWHAL`, 0 kredit Veo)** → **22 Klip Video Gerak `veo_3_1_lite` (`i2v`, 8 dtk, 16:9)** = ~176 detik klip bergerak aktif (tiap shot klip ≤ 8 dtk agar tidak freeze)
  - **8 Ilustrasi 16:9 Ken Burns (`NARWHAL`, 0 kredit Veo)** = ~95 detik untuk transisi tenang & narasi latar
  - **5 Kartu Bab (`ChapterCard`) + 2 Kartu Kutipan/Fakta (`TypedCard`)** = ~29 detik
- **Estimasi Kredit Google Flow (`akun-2`, saldo 1.050 kredit):**
  - 22 klip × ~10 kredit (`veo_3_1_lite` 8 dtk) ≈ **±220 kredit** (batas aman usulan `max_credits`: **260 kredit** termasuk buffer jika ada 1–2 regenerasi QA)
- **Aturan Visual Wajib (`CLAUDE.md`):**
  - Mengacu gaya lukisan digital semi-realistis `assets/flow/style/style-master.png`
  - Semua manusia *faceless* (wajah polos warna kulit dengan bayangan halus, tanpa mata/hidung/mulut/alis; banyak komposisi *over-the-shoulder* / dari belakang / samping)
  - Ciri khas Bob Sadino konsisten: kemeja lengan pendek biru muda/denim & celana pendek jeans (era Kemang/sukses); setelan rapi era 1950–60-an saat di Eropa; kaus kerja lusuh saat jadi kuli bangunan
  - Tanpa teks, tanpa huruf, tanpa logo/merek tertulis, tanpa watermark, tanpa gore

---

## Rencana Aset Visual (`public/flow/bob-sadino/`)

### 0. Referensi Karakter (`assets/flow/characters/bob-sadino/`)
| File | Model | Deskripsi |
|---|---|---|
| `turnaround.png` | `NARWHAL` (16:9, ref `style-master.png`) | Character turnaround Bob Sadino *faceless*: pria paruh baya ramah, rambut pendek rapi abu-abu gelap, kemeja lengan pendek denim biru muda santai, celana pendek jeans selutut, sepatu loafer cokelat. 4 sisi (depan, 3/4, samping, belakang), latar abu-abu polos. |

### 1. Daftar 22 Klip Video Gerak (`veo_3_1_lite`, 8 dtk, 16:9, `i2v`)
| # | File Klip | Babak | Deskripsi Adegan & Gerak Kamera |
|---|---|---|---|
| V01 | `v01-pria-celana-pendek-lobi.mp4` | Prolog | Bob (faceless, kemeja pendek & celana pendek jeans) berjalan tenang dilihat dari belakang melintasi lobi gedung marmer megah di antara figur berjas. *Slow tracking shot from behind.* |
| V02 | `v02-kontras-kuli-bangunan.mp4` | Prolog | Transisi kontras: figur Bob (kaus lusuh, faceless) mengangkat tumpukan batu bata di lokasi konstruksi berdebu di bawah terik matahari Jakarta 1960-an. *Slow dolly in.* |
| V03 | `v03-tanjung-karang-1933.mp4` | Bab 1 | Rumah kolonial tropis teduh di Tanjung Karang 1933 saat pagi, pepohonan palem bergoyang lembut, cahaya hangat. *Slow crane pan across veranda.* |
| V04 | `v04-kapal-ke-eropa.mp4` | Bab 1 | Kapal uap pelayaran era 1950-an membelah laut biru keemasan menuju Eropa, sosok muda Bob (faceless) berdiri di dek menatap cakrawala. *Slow orbit from behind.* |
| V05 | `v05-kanal-amsterdam.mp4` | Bab 1 | Kanal Amsterdam 1950-an saat senja hangat, rumah-rumah bata khas Belanda, dua sosok (Bob muda & istri, faceless) berjalan berdampingan di tepi kanal. *Gentle tracking shot.* |
| V06 | `v06-pulang-mercedes-1967.mp4` | Bab 1 | Tahun 1967: sedan klasik Eropa warna gelap melaju tenang menyusuri jalan rindang Jakarta menuju kawasan Kemang yang asri. *Smooth side tracking shot.* |
| V07 | `v07-tanah-kemang-tenang.mp4` | Bab 2 | Kawasan Kemang akhir 1960-an yang hijau, rumah sederhana dengan halaman luas dan pepohonan rindang tertiup angin sore. *Slow panoramic pan.* |
| V08 | `v08-sopir-sewa-mobil.mp4` | Bab 2 | Bob (faceless, kemeja sederhana) membuka pintu mobil sedan klasik sambil menunggu penumpang di pinggir jalan Jakarta 1960-an. *Subtle dolly in.* |
| V09 | `v09-mobil-rusak-hujan.mp4` | Bab 2 | Sedan klasik yang rusak parah terparkir miring di halaman saat hujan sore turun lembut; Bob (dari belakang, bahu merunduk) menatapnya dalam diam. *Slow pull back, melancholic lighting.* |
| V10 | `v10-kuli-aduk-semen.mp4` | Bab 2 | Bob bekerja sebagai tukang batu, mengaduk adukan semen dan menyusun bata dengan tangan penuh debu di proyek bangunan. *Steady medium shot, subtle dust motes.* |
| V11 | `v11-malam-terpuruk.mp4` | Bab 2 | Malam redup di teras rumah sederhana, lampu minyak/bohlam hangat, Bob duduk merenung sendiri dilihat dari samping-belakang. *Very slow dolly in.* |
| V12 | `v12-hadiah-50-ayam.mp4` | Bab 3 | Pagi cerah di halaman Kemang: seorang teman (faceless) menyerahkan peti-peti kayu berisi puluhan ayam ras putih kepada Bob. *Warm golden morning light, gentle push in.* |
| V13 | `v13-kandang-ayam-pagi.mp4` | Bab 3 | Puluhan ayam ras di kandang kayu terbuka mematuk pakan dengan giat di sinar matahari pagi, Bob mengamati dari sisi kandang. *Slow lateral tracking shot.* |
| V14 | `v14-keranjang-telur-segar.mp4` | Bab 3 | Close-up tangan menata telur ayam ras segar ke dalam keranjang anyaman bambu di meja kayu hangat. *Smooth slow tilt up.* |
| V15 | `v15-jual-telur-pintu-ke-pintu.mp4` | Bab 3 | Bob (kemeja pendek & celana pendek jeans, faceless) berjalan menenteng keranjang telur di jalan perumahan teduh Kemang, mengetuk pintu rumah ekspatriat. *Tracking shot.* |
| V16 | `v16-transaksi-ramah-kemang.mp4` | Bab 3 | Di beranda rumah teduh, Bob menyerahkan keranjang telur kepada keluarga ekspatriat (faceless) dengan gestur hangat dan ramah. *Gentle arc shot.* |
| V17 | `v17-kebun-hidroponik.mp4` | Bab 4 | Rumah kaca pertanian hidroponik modern pertama: deretan saluran air bersih dengan selada dan sayuran hijau segar bermandikan cahaya matahari. *Slow dolly forward along the rows.* |
| V18 | `v18-pasar-swalayan-kemang.mp4` | Bab 4 | Suasana dalam supermarket pangan segar era 1970-an yang rapi dan hangat: rak buah, sayur segar, dan pembeli berjalan tenang (tanpa teks merek). *Slow wide tracking shot.* |
| V19 | `v19-pabrik-pengolahan-daging.mp4` | Bab 4 | Fasilitas produksi pangan higienis era 1975: pekerja berjas putih & topi higienis (faceless) memeriksa deretan sosis dan olahan daging segar. *Clean slow dolly shot.* |
| V20 | `v20-bob-sapa-pelanggan.mp4` | Bab 4 | Bob (bercelana pendek jeans & kemeja pendek, faceless) berdiri santai di lorong toko sambil mengobrol akrab dengan pelanggan. *Warm documentary medium shot.* |
| V21 | `v21-bob-bicara-anak-muda.mp4` | Epilog | Bob duduk santai di panggung/ruang diskusi bercelana pendek, berbicara dengan gestur tangan terbuka kepada deretan anak muda (faceless) yang menyimak. *Slow push in.* |
| V22 | `v22-langkah-senja-warisan.mp4` | Epilog | Senja keemasan di jalanan hijau Kemang, siluet Bob bercelana pendek berjalan tenang menjauh ke arah cahaya hangat sore. *Slow crane up, cinematic fade.* |

### 2. Daftar 8 Ilustrasi 16:9 Ken Burns (`NARWHAL`, 0 kredit Veo)
Digunakan untuk segmen narasi reflektif/penghubung agar total durasi tepat ±5 menit dan ritme tidak monoton:
1. `01-siluet-jakarta-fajar.jpg` — Panorama cakrawala Jakarta saat fajar (Prolog)
2. `02-pelabuhan-hamburg-1960.jpg` — Pelabuhan kargo Eropa 1960-an dengan kapal niaga (Bab 1)
3. `03-meja-kantor-ditinggalkan.jpg` — Meja kantor 1960-an dengan jas tergantung di kursi, simbol keluar dari rutinitas (Bab 2)
4. `04-koin-seratus-rupiah.jpg` — Meja kayu sederhana dengan peralatan tukang batu & cetok semen di cahaya sore (Bab 2)
5. `05-catatan-pelanggan-kemang.jpg` — Buku catatan pesanan & timbangan klasik dengan telur segar di meja kayu (Bab 3)
6. `06-ekspansi-tiga-pilar.jpg` — Kolase suasana gerai pangan, kebun kaca hidroponik, dan dapur pangan bersih (Bab 4)
7. `07-kursi-kosong-2014.jpg` — Dua kursi kayu di beranda rumah teduh saat sore hujan lembut, simbol kepergian istri 2014 (Epilog)
8. `08-penutup-warisan.jpg` — Fajar keemasan menyinari kebun hijau & kota Jakarta (Epilog + Judul Penutup `BOB SADINO · 1933–2015`)
