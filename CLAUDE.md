# CLAUDE.md — video-kreator

Folder kerja channel **Panji Sejarah** — "Kisah Penaklukan & Pahlawan Islam" (YouTube panjang + Shorts, Instagram Reels, TikTok). Bahasa kerja: **Indonesia**.

**Urutan baca di sesi baru:**
1. Project claude.ai **"Video Kreator"** → `claude/BLUEPRINT.md` (dokumen induk: keputusan, strategi, monetisasi, pipeline, status, log). Mulai dari bagian *Status & langkah berikutnya*.
2. `claude/STYLE-BIBLE.md` (gaya visual & prompt aset AI) bila membuat aset/klip.
3. File ini (aturan kerja teknis di folder).
4. `assets/flow/PANDUAN-FLOW.md` bila bekerja dengan Google Flow.

Terakhir diperbarui: 3 Des 2026.

## Channel
- YouTube **@PanjiSejarah** · Instagram **@panjisejarah** · TikTok **@panjisejarah** · email panjisejarahid@gmail.com. **Facebook ditunda.** Prioritas: YouTube > Instagram > TikTok.
- Tayang: Pilot "Kapal di Atas Bukit" (30 Nov 2026, https://youtube.com/shorts/FPb2fS76Utw, juga IG & TikTok).
- Siap tayang: Short 2 "Rantai yang Tak Pernah Patah" → `out/rantai-tanduk-emas-gemini-final.mp4` (render ulang 3 Des, subtitle sudah sinkron) · paket unggah `naskah/rantai-tanduk-emas.publikasi.md` · jadwal Jumat 4 Des 2026 ±19.00 WIB.
- Instagram (3 Des): monetisasi terkunci "Established presence" ×2 = akun masih baru/pengikut sedikit, **bukan** pelanggaran konten (Content Monetisation 0, Community Standards 0). Jangan "Request a review" dulu (jatah 1×/90 hari) — tunggu akun tumbuh. Brand partnerships aktif.

## Keputusan tetap
- **Gaya visual (sejak 1 Des 2026):** ilustrasi lukisan digital semi-realistis buatan AI (Google Flow / Gemini) dari aset tetap di `assets/flow/` + peta animasi & kartu teks hitam & subtitle dari kode. Stickman/karakter SVG lama (`src/characters`, `src/scenes`) hanya untuk pilot, tidak dipakai lagi.
- **Semua manusia faceless** (termasuk Al-Fatih): wajah polos warna kulit / dari belakang / jauh. Tanpa tulisan/kaligrafi di gambar AI, tanpa bintang-bulan sabit, Hagia Sophia tanpa menara sebelum 29 Mei 1453, tanpa gore, tanpa stok footage.
- **Narasi belum dikunci.** Pilot = ElevenLabs gratis (non-komersial). Short 2 = suara bawaan Gemini. Rencana: klon suara user sendiri (VoxCPM2) atau ElevenLabs berbayar. Versi VO tiap naskah: `naskah/<slug>.elevenlabs.md` (angka jadi kata, ejaan bunyi nama sulit) — dipakai untuk TTS apa pun.
- **Subtitle standar "Kata Menyala"** (karaoke, 2–4 kata, kata aktif emas, disembunyikan saat kartu hitam).
- Penonton semua kalangan: tidak ditandai "Made for Kids".
- Render: PC user (Windows, i5-1235U, Intel UHD, RAM 16 GB) atau workspace cloud Claude.

## Rambu yang tidak boleh dilanggar
1. Nabi ﷺ tidak pernah divisualkan. Sahabat & semua tokoh faceless.
2. Setiap fakta (angka, tanggal, nama, kutipan, hadits) punya sumber. Hadits disebut derajatnya bila diperselisihkan. Angka diperdebatkan dibulatkan aman.
3. Tidak menjelekkan pihak lawan; ceritakan dua sisi.
4. Teks di layar hanya untuk tempat/tanggal/nama/angka, tidak mengulang narasi.
5. Jangan mengkloning suara orang lain. Jangan hapus metadata C2PA (tanda asal-usul) dari file.

## Struktur
```
src/Root.tsx              daftar komposisi (daftarkan video baru di sini)
src/template/ShortDariShotList.tsx   TEMPLATE UTAMA Short: config shot (klip/gambar/kartu/peta) → video
src/template/Peta.tsx     preset peta: 'rantai', 'jalur-malam'
src/components/           TypedCard, BlackCard, TitleCard, StampTag, Vignette, Subtitles (karaoke = standar) …
src/map/CityMap1453.tsx   peta kota 1453 (Chain, RouteLine, ShipIcon)
src/brand/Brand.tsx       aset merek
src/videos/<slug>/        satu folder per video (config.ts, words.json, timings.json)
tools/align.py            baris naskah → jeda audio → timings.json   (python tools/align.py <audio> <out.json> [baris.txt])
tools/words.py            waktu per kata → words.json
tools/sinkron_asr.py      SINKRON SUBTITLE KE SUARA (wajib untuk VO Gemini/TTS ber-jeda) — lihat di bawah
tools/stills.mjs          render banyak still untuk QA
tools/voxcpm_colab.ipynb  uji/klon suara VoxCPM2 di Colab
assets/flow/              aset AI tetap (style, characters, locations, shots) + PANDUAN-FLOW.md
naskah/<slug>.md / .elevenlabs.md / .shots.md / .publikasi.md   naskah, versi VO, shot list, paket unggah
public/                   audio & klip yang dipakai render (staticFile)
out/                      hasil render
branding/                 foto profil, banner, watermark, teks bio
```

## Workflow cepat yang terbukti (Short 2, 2–3 Des 2026)
1. Naskah bersumber → **user setujui**.
2. **Default sejak Short 3:** user membuat klip per adegan di **Flow** (*Frames to video*, ±8 dtk) + narasi Gemini per adegan → folder `paket_lengkap_<slug>/`. Claude cek tiap klip (wajah, tulisan, menara masjid sebelum 1453, peluru batu tidak meledak, watermark ✦ → `delogo` + `zoom`). (1 prompt Gemini untuk seluruh video terbukti tidak bisa menghasilkan gerak.)
3. Rapatkan jeda per adegan (jeda internal ≤0,4 dtk, antar-adegan 0,35 dtk, tempo ±1,12×); batas adegan = titik potong shot.
4. Timing: `align.py` → `words.py` → **`sinkron_asr.py`** (wajib; lihat bawah).
5. Finishing: `src/videos/<slug>/config.ts` di template (kartu gaya channel, cap tanggal/tempat, judul penutup, vignette, subtitle). Contoh: `src/videos/rantai-gemini/config.ts`.
6. Render + QA: cek still di titik rawan (detik subtitle padat, pergantian shot, kartu).
7. Paket publikasi `naskah/<slug>.publikasi.md` → user unggah.

## Sinkron subtitle (pelajaran 3 Des 2026)
- `align.py` hanya menebak dari jeda diam. Pada VO Gemini (banyak jeda di tengah kalimat) subtitle **mendahului suara sampai 1,3 dtk** dan beberapa potongan tampil 0,3 dtk.
- Perbaikan: `python tools/sinkron_asr.py <audio.wav> <words_lama.json> <words_baru.json> [folder_model]` — mendengarkan tiap potongan bicara (Whisper small via sherpa-onnx, offline), mencocokkan kata naskah, menyebar waktu per suku kata, lalu mencetak laporan kecepatan subtitle.
  - Pasang: `pip install sherpa-onnx numpy` + model `https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2` (bisa diunduh dari cloud Claude; Hugging Face diblokir).
  - **Baca tabel "naskah | terdengar".** TTS kadang melewatkan kata (Short 2: "kayu" tidak diucapkan → subtitle diubah jadi "balok-balok."). Subtitle harus sama dengan yang terdengar.
  - Target: tidak ada potongan < 0,6 dtk; > 20 huruf/dtk dicek ulang.
- `Subtitles.tsx` sekarang menggabungkan potongan 1 kata yang tampil < 0,6 dtk ke potongan sebelumnya (kalimat sama).

## Konvensi
- 30 fps. Short 1080×1920 (id `Short<Slug>`), Long 1920×1080 (id `Long<Slug>`).
- Semua gerak dari `useCurrentFrame()`; acak hanya lewat `random(seed)`.
- Cut di jeda bicara; sesuatu baru tiap 1–3 dtk; vignette di setiap adegan non-kartu.

## Perintah
- User (PowerShell di folder ini): `npm run studio` (preview) · `npm run render:meriam` · `npm run render:rantai-gemini` · `npm run render:rantai` · `npm run render:uji-flow` · `npm run render:kapal`. `node_modules` harus dipasang dari Windows.
- Claude di cloud: tambahkan `--browser-executable=/usr/bin/google-chrome`. Render 70 dtk ±8 mnt (PC ±3–4 mnt).
- File > 25 MB ke PC: kirim lewat `fileUuid` (SendUserFile) atau pecah ≤ 8 MB. Sistem transfer menyisipkan C2PA ke mp4/wav/png → ukuran berubah sedikit, file normal.
- Dari cloud/VM: Google API, Colab, Hugging Face diblokir; GitHub release & PyPI bisa.

## Monetisasi & label (ringkas — detail di BLUEPRINT bagian 4)
- **YouTube:** sekarang 1.000 subscriber + 4.000 jam tonton/12 bln atau 10 jt tayangan Shorts/90 hari. **Mulai 1 Feb 2027: 8.000 jam/365 hari atau 20 jt Shorts/90 hari.** → Shorts = corong subscriber; **video panjang = jalur realistis**. AI boleh; yang tidak dimonetisasi: konten generik/berulang/template, konten manipulatif/mengganggu, persona AI di topik sensitif. Altered content = **Yes** untuk video ber-aset AI semi-realistis.
- **Instagram:** tidak bayar per tayangan. Gifts di Reels (≥500 pengikut, Indonesia didukung), Subscriptions (≥10.000). Syarat "Established presence" harus lolos.
- **TikTok:** Creator Rewards **belum tersedia di Indonesia**. Uang dari brand deal / LIVE gifts. Label AI **ON**.

## Lisensi suara
- ElevenLabs gratis = non-komersial + wajib atribusi `11.ai`/`elevenlabs.io` di judul; konten dari masa gratis tetap non-komersial meski upgrade.
- VoxCPM2 = Apache-2.0 (aman). VoiceStudio/OmniVoice ditolak (CC-BY-NC). Gemini TTS: status komersial belum jelas → cek sebelum monetisasi.

## Aturan publikasi
- YouTube: belum punya advanced features → **tanpa URL di deskripsi** (sumber tanpa link). Not made for kids. Education. Playlist per seri.
- TikTok: AI-generated content ON. Menu Links tidak ada → YouTube disebut di bio.
- Instagram: unggah file asli dari `out\`, share ke Facebook mati.

## Status (3 Des 2026)
- [x] Kerangka, branding, akun 3 platform, pilot tayang
- [x] Aset Flow tahap 0 + template `ShortDariShotList`
- [x] Short 2 final (subtitle sinkron ASR) + paket publikasi
- [ ] User: unggah Short 2 — Jumat 4 Des ±19.00 WIB
- [ ] User: tambah `| 11.ai` di judul/caption pilot
- [ ] Kunci suara channel (klon suara user / ElevenLabs berbayar; cek lisensi Gemini TTS)
- [x] Short 3 Meriam Orban final (3 Des): `out/meriam-orban-final.mp4` (93,5 dtk) · `naskah/meriam-orban.publikasi.md` · klip asli di `paket_lengkap_meriam_orban/` · saran unggah Senin 7 Des
- [ ] Short 4 Tembok Theodosius → Short 5 Mehmed 21 → Short 6 Serangan 29 Mei → baru video panjang (urutan di Project `claude/seri-konstantinopel.md`)
- [ ] Video panjang pertama seri Konstantinopel (8–15 mnt) — jalur utama monetisasi YouTube
- [ ] YouTube advanced features → pin komentar & related video Shorts → video panjang
- [ ] Bungkus pipeline jadi Skill
