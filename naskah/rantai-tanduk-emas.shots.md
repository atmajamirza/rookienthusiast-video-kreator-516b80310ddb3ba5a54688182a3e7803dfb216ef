# Shot list — Rantai yang Tak Pernah Patah (Short 2)

Audio sementara: `public/audio/rantai-tanduk-emas.wav` (VoxCPM, 59,0 dtk). Waktu potong di tengah jeda bicara. Bila VO final berbeda, waktu dihitung ulang otomatis; jenis & isi shot tetap.

| Shot | Waktu (dtk) | Narasi | Jenis | Sumber |
|---|---|---|---|---|
| S01 | 0,0–4,4 | Rantai besi ini menjaga pintu laut… | **Flow** | `S01.mp4` |
| S02 | 4,4–6,8 | Hanya sekali ia benar-benar diputus. | Kartu | kode |
| S03 | 6,8–13,0 | Tahun 1203… rantai itu jatuh. | **Flow** + cap "1203" | `S03.mp4` |
| S04 | 13,0–19,1 | 250 tahun kemudian… dibentangkan. | **Flow** + cap "2 APRIL 1453" | `S04.mp4` |
| S05 | 19,1–24,3 | Dari Menara Eugenius… ke menara Galata | Peta kota 1453 (rantai tergambar) | kode |
| S05b | 24,3–31,0 | Panjangnya ratusan meter… kapal perang berjaga. | Plat diam + gerak kamera | `locations/L2-rantai-senja.png` |
| S06 | 31,0–34,9 | Armada Ottoman mencoba menerobos. Gagal. | **Flow** | `S06.mp4` |
| S07 | 34,9–37,2 | Rantai itu tidak bisa dipatahkan. | Kartu | kode |
| S08 | 37,2–40,9 | Maka Sultan Mehmed… mengelilinginya. | Klip uji Al-Fatih (sudah ada) | `shots/uji/01-dolly-veolite.mp4` |
| S09 | 40,9–48,0 | Lewat darat… dalam satu malam. | Peta malam: jalur darat + ±70 kapal | kode |
| S10 | 48,0–56,2 | Hari ini… museum-museum Istanbul. | **Flow** + cap "ISTANBUL · KINI" | `S10.mp4` |
| S11 | 56,2–59,5 | Utuh sampai akhir… tapi tetap kalah. | Akhir S01 + judul | `S01.mp4` |

**Klip Flow baru: 5** (S01, S03, S04, S06, S10) · Veo 3.1 Lite · 9:16 · 8 dtk · ±10 kredit/klip.
Simpan ke `assets\flow\shots\rantai-tanduk-emas\S01.mp4` dst. Gambar kunci simpan juga: `S01-key.png` dst.

Untuk SEMUA gambar kunci: ingredient `style/style-master.png` + yang disebut. Akhiri prompt gambar dengan:
`Same semi-realistic painted style. Faceless figures. No text, no letters, no crosses, no star-and-crescent, no blood, no gore.`
Untuk SEMUA video: Frames to video (gambar kunci = frame awal), akhiri prompt dengan:
`Cinematic, smooth, no camera shake. Faces never visible. No text.`

---

### S01 — Close-up rantai (pembuka; dipakai lagi di penutup)
Ingredient: `locations/L2-rantai-senja.png`
**Gambar:** `Extreme close-up of the massive iron chain floating on wooden buoys across the Golden Horn at sunset. Heavy dark iron links fill the foreground, water glittering, the stone tower and sea walls softly blurred behind. No people.`
**Video:** `Slow dolly along the chain from left to right, gentle ripples, the chain sways slightly on the water.`

### S03 — Tahun 1203: rantai diputus
Ingredient: `locations/L2-rantai-senja.png`
**Gambar:** `The year 1203: medieval Venetian galleys attack the stone tower of Galata at the end of the harbor chain. The great iron chain has snapped and its broken end falls into the water with a big splash. Small distant soldiers on the tower walls, smoke, dramatic overcast sky.`
**Video:** `The broken chain slowly sinks into the churning water, waves spread, the camera pushes in slowly.`

### S04 — April 1453: rantai dibentangkan lagi
Ingredient: `locations/L2-rantai-senja.png`, `characters/pekerja/turnaround.png`
**Gambar:** `Spring 1453, morning: workers on a stone harbor tower turn a large wooden capstan to pull the great iron chain tight across the harbor mouth. Ropes, wooden floats, Byzantine warships waiting inside the harbor. Workers seen from behind and at a distance.`
**Video:** `The workers push the capstan bars, the chain tightens and lifts out of the water, slow crane up revealing the whole harbor.`

### S06 — Armada Ottoman menerobos, gagal
Ingredient: `locations/L2-rantai-senja.png`, `characters/janissary/turnaround.png`
**Gambar:** `Ottoman war galleys with Janissaries on deck row hard toward the great iron chain across the Golden Horn. Byzantine ships wait behind the chain. Spray and waves, tense atmosphere. Figures small and seen from behind.`
**Video:** `Low tracking shot beside an Ottoman galley rowing toward the chain; the bow bumps against the chain and the galley is forced to turn back.`

### S10 — Museum Istanbul kini
Ingredient: `style/style-master.png` saja
**Gambar:** `A quiet modern museum hall in Istanbul: several huge rusted iron chain links displayed on a low stone plinth under warm spotlights, dark elegant background. No people, no signs, no labels, no logos.`
**Video:** `Slow dolly in toward the chain links, dust floating in the light beams, calm and reverent.`
