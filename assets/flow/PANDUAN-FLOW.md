# Panduan Flow — Panji Sejarah

> Langkah konkret membuat aset di Google Flow. Aturan gaya lengkap: dokumen Project "Video Kreator" → `claude/STYLE-BIBLE.md`.
> Setiap hasil: cek → simpan dengan nama file persis seperti tabel → kirim ke Claude untuk dicek.

## Status

| # | Langkah | File | Status |
|---|---|---|---|
| 1 | Acuan gaya | `style/style-master.png` | ✅ 1 Des 2026 |
| 2 | Turnaround Al-Fatih | `characters/al-fatih/turnaround.png` | ✅ |
| 3 | Pose Al-Fatih | `characters/al-fatih/pose-stand, pose-point, pose-walk, detail.png` | ✅ |
| 4 | Kuda + menunggang | `characters/kuda-putih/turnaround.png`, `characters/al-fatih/pose-ride.png` | ✅ |
| 5 | Janissary | `characters/janissary/turnaround.png` (+ `konsep.png`) | ✅ |
| 5 | Pekerja penarik kapal | `characters/pekerja/turnaround.png` | ✅ |
| 6 | Lokasi bukit Galata | `locations/L3-galata-fajar.png` (v1 = arsip) | ✅ |
| 6 | Lokasi Tanduk Emas + rantai | `locations/L2-rantai-senja.png` | ✅ (ada asap/api → pakai untuk suasana pengepungan) |
| 7 | Uji klip video | `shots/uji/01-dolly-360.mp4` (wajah muncul dtk 3,2 ✗), `01-dolly-720.mp4` (✅ wajah aman) | ✅ selesai |

Catatan: semua aset referensi 16:9 (tidak masalah). Gambar adegan & lokasi dibuat 9:16.
Kuda punya hiasan kecil bulan sabit → di prompt adegan tambahkan `no crescent ornaments`.

---

## Langkah 5 — Pemeran massal (turnaround)

Mode: gambar · rasio 16:9 · ingredient: `style/style-master.png`

### Janissary
```
Semi-realistic painted digital illustration, detailed fabric and metal, clean confident linework, matching the style of the reference image.
Character turnaround sheet of an Ottoman Janissary infantryman: tall white felt börk hat folded down at the back, dark blue kaftan with tucked-up skirts, red sash, mail shirt underneath, bow and quiver.
Shown four times side by side: front view, three-quarter view, side view, back view. Full body, standing neutral pose, plain light grey background, even studio lighting.
Faceless character: the face is a smooth featureless surface in natural skin tone with soft shading, no eyes, no nose, no mouth, no eyebrows.
No text, no letters, no calligraphy, no symbols.
```

### Pekerja penarik kapal
```
Semi-realistic painted digital illustration, detailed fabric and metal, clean confident linework, matching the style of the reference image.
Character turnaround sheet of an Ottoman laborer: brown linen shirt with rolled sleeves, cloth sash, loose trousers, leather sandals, a thick rope over one shoulder.
Shown four times side by side: front view, three-quarter view, side view, back view. Full body, standing neutral pose, plain light grey background, even studio lighting.
Faceless character: the face is a smooth featureless surface in natural skin tone with soft shading, no eyes, no nose, no mouth, no eyebrows.
No text, no letters, no calligraphy, no symbols.
```

Cek: kostum sama di 4 sisi, wajah kosong, tanpa tulisan/simbol.

---

## Langkah 6 — Lokasi tanpa tokoh

Mode: gambar · rasio **9:16** · ingredient: `style/style-master.png`

### L3 — Bukit Galata (fajar) → `locations/L3-galata-fajar.png`
```
Semi-realistic painted illustration matching the reference style. A steep wooded hill behind Galata in 1453 at dawn. A track of greased wooden logs laid like rails climbs up the slope, with ropes and wooden capstans along the track. The Golden Horn waters glimmer beyond the crest. No people. No text, no symbols.
```

### L2 — Tanduk Emas + rantai (senja) → `locations/L2-rantai-senja.png`
```
Semi-realistic painted illustration matching the reference style. The mouth of the Golden Horn in 1453 at sunset. A massive iron chain floats on wooden buoys stretched across the harbor between two stone towers. Constantinople sea walls on the left, Galata walls on the right, Byzantine ships waiting behind the chain. No people. No minarets. No text, no symbols.
```

Cek: tidak ada orang, tidak ada menara masjid, tidak ada tulisan/simbol.

---

## Langkah 7 — Uji satu klip video

### 7a. Gambar kunci (9:16)
Ingredient: `characters/al-fatih/pose-stand.png` + `locations/L3-galata-fajar.png`
```
Sultan Mehmed II stands on the hilltop seen from behind, watching an Ottoman galley being pulled up the greased log track by workers with ropes. Sword sheathed at his left hip. Dawn light, same painted style. Faceless, no text, no symbols.
```
Simpan: `shots/uji/01-keyframe.png`

### 7b. Video (Frames to video, gambar kunci = frame awal)
Model: **Omni Flash 1.2 360p** dulu (murah) → bila bagus ulangi **720p**.
Bila sebelum 5 Des 2026: coba juga **Veo 3.1 Quality** sebagai pembanding.
```
Slow dolly in from behind the sultan's shoulder. His cape moves gently in the wind. Below, the workers pull the ship slowly up the hill. Cinematic, calm, no camera shake.
```
Simpan: `shots/uji/01-dolly-360.mp4`, `01-dolly-720.mp4` (+ `01-dolly-veoq.mp4` bila ada)
Catat kredit yang terpakai di bawah.

| Klip | Model | Durasi · Res | Kredit | Kredit/dtk | Catatan |
|---|---|---|---|---|---|
| `01-dolly-360.mp4` | Omni Flash 1.2 | 4 dtk · 360p | 4 | 1,0 | prompt lama; wajah muncul dtk 3,2 ✗ |
| `01-dolly-720.mp4` | Omni Flash 1.2 | 4 dtk · 720p | 12 | 3,0 | wajah aman ✅, dolly sedang |
| `01-dolly-veoq.mp4` | Veo 3.1 Quality | 8 dtk · 720p | 100 | 12,5 | paling tajam & dramatis; pensiun 5 Des |
| `01-dolly-veolite.mp4` | Veo 3.1 Lite | 8 dtk · 720p | 10 | 1,25 | wajah aman ✅, gerak lembut, termurah |

**Rekomendasi Claude (1 Des 2026, menunggu persetujuan user):** default produksi = **Veo 3.1 Lite**; **Omni Flash 1.2 720p** untuk shot yang butuh edit/extend/>8 dtk; uji gerak murah = Omni 360p. Veo Quality tidak dipakai (pensiun + 10× biaya).

Cek: wajah tetap kosong saat bergerak, tangan wajar, tanpa tulisan/simbol, gerak kamera halus.

---

## Blok prompt baku (tempel di setiap prompt adegan)

- **Gaya:** `Semi-realistic painted digital illustration, detailed fabric and metal, clean confident linework, warm cinematic lighting, matching the style of the reference image.`
- **Faceless:** `Faceless: smooth featureless skin-tone face with soft shading, no eyes, no nose, no mouth, no eyebrows.`
- **Larangan:** `No text, no letters, no calligraphy, no star-and-crescent, no crescent ornaments, no blood, no gore. No minarets on Hagia Sophia before 1453.`
- **Bahasa kamera:** `wide establishing shot` · `low angle` · `over-the-shoulder from behind` · `slow dolly in` · `orbit around` · `crane up` · `tracking shot`
- Audio bawaan Flow dibuang; audio dari ElevenLabs + musik di Remotion.

---

## Aset Short 3 — Meriam Orban (dibuat 2–3 Des 2026)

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

## Catatan Short 2 — Rantai
Short 2 hampir tidak butuh aset baru: pakai `locations/L2-rantai-senja.png`, `L3-galata-fajar.png`, Al-Fatih, Janissary. Adegan khusus (tahun 1203, serangan armada Ottoman ke rantai, potongan rantai di museum) dibuat langsung sebagai **gambar kunci** dari shot list — tanpa turnaround — setelah VO jadi.
