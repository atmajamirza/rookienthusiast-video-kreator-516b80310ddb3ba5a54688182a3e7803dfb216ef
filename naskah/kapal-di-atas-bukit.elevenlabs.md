# VO ElevenLabs — Malam Ketika Kapal Ottoman Menyeberangi Bukit

Naskah sudah disetujui (29 Nov 2026). File ini berisi versi siap-tempel untuk ElevenLabs.
Salin **hanya teks di dalam kotak** sesuai model yang kamu pilih.

---

## Pengaturan yang disarankan (titik awal, sesuaikan setelah dengar)

| Pengaturan | Nilai |
|---|---|
| Bahasa | Indonesia |
| Suara | Suara narator pria/wanita penutur asli Indonesia dari Voice Library, nada tenang-dokumenter. **Lebih baik lagi: kloning suaramu sendiri** (Instant Voice Clone) — lihat catatan monetisasi di bawah |
| Speed | 0,95–1,0 |
| Stability | ±50% (Natural). Terlalu tinggi = datar, terlalu rendah = tidak konsisten |
| Similarity | ±75% |
| Style exaggeration | 0–20% |
| Format unduhan | WAV, atau MP3 44,1 kHz 192 kbps |
| Nama file | `kapal-di-atas-bukit.wav` (atau `.mp3`) → simpan di `audio\` |

**Cara generate:** tempel seluruh teks sekaligus (±1.000 karakter, jauh di bawah batas) agar nada konsisten. Kalau ada satu kata salah ucap, generate ulang seluruhnya 2–3 kali lalu pilih hasil terbaik, jangan menyambung potongan dari generasi berbeda (nadanya akan beda).

**Penting untuk sinkronisasi visual:** biarkan jeda antar kalimat terdengar jelas (sudah diatur lewat titik, elipsis, dan baris baru). Saya memotong adegan berdasarkan jeda ini. Jangan memangkas jeda di aplikasi lain sebelum dikirim.

---

## Versi A — Eleven v3 / Eleven v4 (lebih ekspresif)

Model ini **tidak mendukung** tag `<break>`. Jeda diatur dengan elipsis (…), titik, dan baris baru. Tag dalam kurung siku `[ ]` mengarahkan nada dan tidak dibacakan.

```
[low, steady documentary narration] Pagi itu, penduduk Konstantinopel melihat sesuatu yang mustahil.

[slower, building tension] Kapal-kapal Ottoman… sudah ada di dalam pelabuhan mereka.

Padahal pintu masuknya ditutup rantai besi raksasa. Tak ada kapal yang bisa lewat.

Dua hari sebelumnya, armada Ottoman gagal menghentikan empat kapal bantuan.

Sultannya baru dua puluh satu tahun. Namanya Mehmed.

[quiet, deliberate] Kalau tak bisa lewat laut… lewat darat.

Ia membangun jalan kayu di balik bukit Galata. Panjangnya sekitar satu setengah kilometer. Menanjak curam.

Balok-baloknya dilumuri lemak. Kapal diletakkan di atas dudukan kayu, lalu ditarik dengan tali, kerekan, dan tenaga manusia.

[curious] Menurut sejarawan Kritovulos, layarnya dikembangkan. Para pendayung duduk di bangku… dan mendayung di atas tanah.

Dalam satu malam, sekitar tujuh puluh kapal turun ke pelabuhan.

[restrained, weighty] Rantai itu masih utuh. Tapi… sudah tidak berguna.

Pembela kota kini harus menjaga tembok yang lebih panjang… dengan pasukan yang sama.

Tiga puluh tujuh hari kemudian, Konstantinopel jatuh.

[softening, reflective] Kadang, tembok terkuat tidak dikalahkan dengan kekuatan… tapi dengan ide.
```

Catatan versi A:
- Bahasa Indonesia termasuk dalam 74 bahasa Eleven v3. Untuk v4, cek dulu apakah "Indonesian" muncul di pilihan bahasa akunmu.
- Kalau tag membuat nada terlalu dramatis untuk suara yang kamu pilih, hapus semua tag dan pakai teks polos. Elipsis tetap memberi jeda.

---

## Versi B — Multilingual v2 (paling stabil, Bahasa Indonesia pasti didukung)

Model ini mendukung tag jeda `<break time="x.xs" />` (maksimal 3 detik). Dipakai hemat di titik penting saja, karena terlalu banyak tag bisa membuat suara tidak stabil.

```
Pagi itu, penduduk Konstantinopel melihat sesuatu yang mustahil. <break time="0.6s" />

Kapal-kapal Ottoman… sudah ada di dalam pelabuhan mereka. <break time="0.8s" />

Padahal pintu masuknya ditutup rantai besi raksasa. Tak ada kapal yang bisa lewat.

Dua hari sebelumnya, armada Ottoman gagal menghentikan empat kapal bantuan.

Sultannya baru dua puluh satu tahun. Namanya Mehmed. <break time="0.8s" />

Kalau tak bisa lewat laut… lewat darat. <break time="0.8s" />

Ia membangun jalan kayu di balik bukit Galata. Panjangnya sekitar satu setengah kilometer. Menanjak curam.

Balok-baloknya dilumuri lemak. Kapal diletakkan di atas dudukan kayu, lalu ditarik dengan tali, kerekan, dan tenaga manusia.

Menurut sejarawan Kritovulos, layarnya dikembangkan. Para pendayung duduk di bangku… dan mendayung di atas tanah.

Dalam satu malam, sekitar tujuh puluh kapal turun ke pelabuhan. <break time="0.8s" />

Rantai itu masih utuh. Tapi sudah tidak berguna. <break time="0.8s" />

Pembela kota kini harus menjaga tembok yang lebih panjang… dengan pasukan yang sama.

Tiga puluh tujuh hari kemudian, Konstantinopel jatuh. <break time="1.0s" />

Kadang, tembok terkuat tidak dikalahkan dengan kekuatan… tapi dengan ide.
```

---

## Penyesuaian dari naskah asli (makna tidak berubah)

| Asli | Untuk VO | Alasan |
|---|---|---|
| Kritovoulos | **Kritovulos** | Ejaan bunyi agar suara Indonesia tidak membaca "o-u" terpisah. Di layar tetap ditulis Kritovoulos |
| Penanda `[CARD]`, `[MAP]`, `[STAMP]`, `[TITLE]` | dihapus | Itu penanda visual, bukan untuk dibacakan |
| "Rantai itu masih utuh. Tapi sudah tidak berguna." | (versi A) "Tapi… sudah tidak berguna." | Jeda dramatis kecil karena v3/v4 tidak punya tag `<break>` |

Tahun "1453" sengaja tidak dibacakan; tahunnya muncul di label tanggal di layar.

**Cek ucapan setelah generate:** Konstantinopel · Ottoman · Mehmed · Galata · Kritovulos · kerekan. Kalau salah, coba tulis dengan tanda hubung di file ini (mis. "Ga-la-ta") lalu generate ulang.

---

## Catatan monetisasi (penting)

- YouTube **tidak melarang** narasi AI. Risiko demonetisasi datang dari konten yang berulang, massal, atau berpola template, bukan dari suaranya.
- **Kloning suaramu sendiri** termasuk contoh yang menurut YouTube *tidak perlu* label konten sintetis. Ini juga membuat suara channel khas milikmu, bukan suara Voice Library yang dipakai ratusan channel lain.
- Kalau memakai suara dari Voice Library: pastikan paket ElevenLabs berbayar (hak komersial), dan jangan memilih suara yang meniru orang terkenal.
- Faktor pembeda channel tetap: naskah bersumber, visual yang dibangun khusus per video, dan sudut pandang. Itu yang harus dijaga ketat karena suara tidak lagi "asli".
