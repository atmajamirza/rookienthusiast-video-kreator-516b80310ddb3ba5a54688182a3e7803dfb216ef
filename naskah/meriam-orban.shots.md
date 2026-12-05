# Paket Short 3: Meriam Orban

## Langkah 1: buat 6 aset gambar
Selalu unggah `assets/flow/style/style-master.png` sebagai acuan gaya. Simpan hasil dengan nama file persis seperti tabel (path di dalam `assets/flow/`).

Semua: ingredient `style/style-master.png` · tokoh & prop rasio 16:9 latar abu-abu polos · lokasi rasio 9:16.
Tempel **blok faceless + larangan** di akhir setiap prompt tokoh.

| # | Aset | Simpan sebagai | Status |
|---|---|---|---|
| O1 | Orban (turnaround) | `characters/orban/turnaround.png` | ⬜ |
| O2 | Konstantinus XI (turnaround) | `characters/konstantinus/turnaround.png` | ⬜ |
| O3 | Meriam raksasa + peluru batu | `props/P2-meriam-orban.png` | ⬜ |
| O4 | Pengecoran Edirne (malam) | `locations/L7-pengecoran-edirne-malam.png` | ⬜ |
| O5 | Tembok Theodosius dari luar (pagi) | `locations/L1-tembok-theodosius-pagi.png` | ⬜ |
| O6 | Aula istana Bizantium | `locations/L8-aula-bizantium.png` | ⬜ |

### O1 — Orban
```
Semi-realistic painted digital illustration, detailed fabric and metal, clean confident linework, matching the style of the reference image.
Character turnaround sheet of Orban, a 15th-century Hungarian cannon founder: sturdy middle-aged craftsman, simple dark felt cap, rough linen shirt with rolled sleeves, heavy leather blacksmith apron, thick leather gloves tucked into his belt, soot stains on his clothes, worn leather boots.
Front view, three-quarter view, side view, back view, side by side. Full body, standing neutral pose, plain light grey background, even studio lighting.
Faceless: smooth featureless skin-tone face with soft shading, no eyes, no nose, no mouth, no eyebrows. No text, no letters, no symbols.
```

### O2 — Konstantinus XI
```
Semi-realistic painted digital illustration, detailed fabric and metal, clean confident linework, matching the style of the reference image.
Character turnaround sheet of Byzantine Emperor Constantine XI, dignified and noble: tall domed gold crown with hanging pearl pendants, purple and gold embroidered imperial robe over steel lamellar armor, long plain purple cloak, red leather boots. Equal in grandeur to an Ottoman sultan.
Front view, three-quarter view, side view, back view, side by side. Full body, standing neutral pose, plain light grey background, even studio lighting.
Faceless: smooth featureless skin-tone face with soft shading, no eyes, no nose, no mouth, no eyebrows. No text, no letters, no crosses, no eagles, no symbols.
```

### O3 — Meriam
```
Semi-realistic painted illustration matching the reference style. A giant 15th-century bronze bombard cannon, about 8 meters long, very wide muzzle, plain polished bronze without any inscriptions or decorations, resting on a heavy wooden sledge with iron bands. Several huge round stone cannonballs beside it. Shown in side view and three-quarter view. Plain light grey background, even lighting. No people. No text, no symbols.
```

### O4 — Pengecoran Edirne (9:16)
```
Semi-realistic painted illustration matching the reference style. Night at an Ottoman cannon foundry in Edirne in 1452: a huge casting pit dug into the earth, glowing molten bronze flowing from a brick furnace through a channel into the mold, wooden scaffolding and ropes, sparks and smoke rising into the dark sky, warm orange firelight. No people. No text, no symbols.
```

### O5 — Tembok Theodosius dari luar (9:16)
```
Semi-realistic painted illustration matching the reference style. The Theodosian land walls of Constantinople in April 1453 seen from outside at morning: a wide moat, a low outer wall, a much taller inner wall with square towers, three layers of defense stretching into the distance. In the foreground, Ottoman cannon positions behind wooden palisades. Dust in the air. No people. No minarets. No text, no symbols.
```

### O6 — Aula istana Bizantium (9:16)
```
Semi-realistic painted illustration matching the reference style. A Byzantine imperial throne hall in 1452: marble columns, walls of abstract gold mosaic patterns, heavy purple curtains, soft light from high windows, an empty golden throne on a raised platform. Slightly faded grandeur. No people, no faces in the mosaics. No text, no crosses, no symbols.
```

Cek tiap gambar: wajah kosong, tanpa tulisan/salib/bintang-bulan sabit, kostum sama di semua sisi.

## Langkah 2: video + narasi (1 prompt di Gemini)
Unggah 8 gambar: style-master, 6 aset di atas, dan `characters/al-fatih/turnaround.png`.

```
Buatkan video pendek vertikal (9:16) berdurasi sekitar 1 menit, lengkap dengan suara narator berbahasa Indonesia, tentang meriam raksasa buatan Orban yang menghantam tembok Konstantinopel.

Gaya visual: ilustrasi lukisan digital semi-realistis seperti gambar-gambar terlampir, cahaya hangat sinematik, kain dan logam detail, suasana epik sejarah. Gunakan gambar terlampir sebagai acuan gaya, tokoh, benda, dan lokasi: Orban (pengecor meriam bercelemek kulit), Kaisar Konstantinus XI (jubah ungu-emas), Sultan Mehmed (sorban putih, jubah merah), meriam perunggu raksasa di atas kereta kayu, pengecoran di Edirne pada malam hari, tembok berlapis Konstantinopel, dan aula istana Bizantium.

Aturan penting: semua tokoh tanpa wajah yang terlihat (wajah polos, atau tampak dari belakang/kejauhan). Tidak ada tulisan, huruf, salib, simbol bintang-bulan sabit, darah, atau korban. Tidak ada menara masjid di dalam kota. Bentuk meriam, tokoh, dan pakaian harus sama di semua adegan.

Suara narator: pria, santai, pelan tapi jelas, hangat, tidak terburu-buru. Bacakan semua kata persis seperti tertulis, jangan ada yang dilewati atau diubah. Beri jeda singkat hanya di tanda "…" dan di akhir kalimat.

Urutan adegan dan narasi:

1. Close-up mulut meriam perunggu raksasa yang gelap, kamera mundur pelan, di kejauhan tampak tembok kota.
Narasi: "Meriam yang menghantam tembok Konstantinopel… awalnya ditawarkan kepada Konstantinopel sendiri."

2. Orban berjalan memasuki aula istana Bizantium, tampak dari belakang.
Narasi: "Tahun seribu empat ratus lima puluh dua, seorang ahli pengecor meriam datang ke istana Konstantinopel. Namanya Orban."

3. Di aula, Orban membentangkan gulungan sketsa meriam tanpa tulisan di hadapan kaisar yang duduk di singgasana.
Narasi: "Ia menawarkan meriam raksasa… untuk kaisar."

4. Layar hitam dengan kalimat tulisan tangan berwarna krem.
Narasi: "Tapi kaisar tak sanggup membayarnya."

5. Tangan kaisar di atas peti harta yang hampir kosong, lalu beberapa keping koin kecil di telapak tangan Orban.
Narasi: "Bizantium kekurangan uang dan bahan. Orban hanya diberi tunjangan kecil… yang bahkan tak dibayar teratur."

6. Orban berjalan meninggalkan kota menyusuri jalan saat senja, tampak dari belakang.
Narasi: "Maka ia pergi. Ke Edirne. Ke Sultan Mehmed."

7. Orban berdiri di hadapan Sultan Mehmed di dalam ruang kesultanan, kamera dari sudut rendah.
Narasi: "Di hadapan sultan, ia berkata: dengan meriamnya, bahkan tembok Babilonia akan hancur."

8. Pengecoran di malam hari: logam cair menyala mengalir ke lubang cetak, lalu meriam raksasa yang sudah jadi.
Narasi: "Tiga bulan kemudian, meriam itu jadi. Panjangnya sekitar delapan meter. Pelurunya batu, lebih dari setengah ton."

9. Uji tembak di lapangan terbuka yang kosong: asap tebal, peluru batu melayang jauh lalu menghantam tanah.
Narasi: "Saat diuji, peluru itu terbang lebih dari satu kilometer… dan terbenam hampir dua meter ke dalam tanah."

10. Barisan panjang lembu dan orang menyeret meriam di atas kereta kayu, pemandangan lebar dari atas.
Narasi: "Butuh enam puluh ekor lembu dan ratusan orang untuk menyeretnya ke Konstantinopel."

11. Meriam di depan tembok kota, menembak dengan asap, lalu close-up laras retak yang diikat gelang besi.
Narasi: "Ia hanya bisa menembak sekitar tujuh kali sehari. Larasnya retak, diikat besi… lalu retak lagi."

12. Tembok berlapis mulai runtuh sebagian, batu berjatuhan dan debu mengepul, tanpa korban.
Narasi: "Tapi tembok darat yang tak tertembus selama seribu tahun… mulai runtuh, sedikit demi sedikit."

13. Layar hitam dengan kalimat tulisan tangan berwarna krem.
Narasi: "Mereka pernah punya kesempatan memilikinya."

14. Singgasana kosong di aula Bizantium yang temaram, lalu kembali ke mulut meriam seperti adegan pertama.
Narasi: "Kadang, yang menang bukan yang punya ide… tapi yang mau menghargainya."

Tanpa musik yang menutupi suara narator. Akhiri dengan hening sejenak di adegan terakhir.
```

Simpan hasilnya ke `assets/flow/shots/meriam-orban/gemini-asli.mp4`.
