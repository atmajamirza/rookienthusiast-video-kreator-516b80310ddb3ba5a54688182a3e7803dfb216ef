import {Word} from '../../components/Subtitles';
import {LongConfig} from '../../template/LongDariShotList';
import timings from './timings.json';
import words from './words.json';

const F = 'flow/bob-sadino';

export const BOB_SADINO: LongConfig = {
  audio: timings.audio,
  durasi: timings.duration,
  words: words as Word[],
  shots: [
    // ——— PROLOG ———
    {id: 'S01', dari: 0.0, sampai: 8.8, jenis: 'klip', src: `${F}/v01-pria-celana-pendek-lobi.mp4`, durasiKlip: 7.93, cap: 'BOB SADINO · OM BOB'},
    {id: 'S02', dari: 8.8, sampai: 17.85, jenis: 'gambar', src: `${F}/01-jakarta-fajar.jpg`, gerak: 'masuk', cap: 'BAMBANG MUSTARI SADINO'},
    {id: 'S03', dari: 17.85, sampai: 29.85, jenis: 'gambar', src: `${F}/kf01-lobi.jpg`, gerak: 'keluar', cap: 'JAKARTA'},
    {id: 'S04', dari: 29.85, sampai: 35.6, jenis: 'klip', src: `${F}/v02-kontras-kuli-bangunan.mp4`, durasiKlip: 7.93, cap: 'UPAH RP100 PER HARI'},

    // ——— BAB 1 ———
    {id: 'B01', dari: 35.6, sampai: 38.0, jenis: 'bab', nomor: 'BAB 1', judulBab: 'Anak Berada yang Merantau ke Eropa'},
    {id: 'S05', dari: 38.0, sampai: 45.1, jenis: 'klip', src: `${F}/v03-tanjung-karang-1933.mp4`, durasiKlip: 7.93, cap: 'TANJUNG KARANG · 9 MARET 1933'},
    {id: 'S06', dari: 45.1, sampai: 60.2, jenis: 'gambar', src: `${F}/kf03-tanjung-karang.jpg`, gerak: 'keluar', cap: 'USIA 19 TAHUN'},
    {id: 'S07', dari: 60.2, sampai: 65.3, jenis: 'klip', src: `${F}/v04-kapal-ke-eropa.mp4`, durasiKlip: 7.93, cap: 'MERANTAU KE EROPA'},
    {id: 'S08', dari: 65.3, sampai: 77.25, jenis: 'gambar', src: `${F}/02-pelabuhan-hamburg.jpg`, gerak: 'geser-kanan', cap: 'AMSTERDAM & HAMBURG · ±9 TAHUN'},
    {id: 'S09', dari: 77.25, sampai: 83.75, jenis: 'klip', src: `${F}/v05-kanal-amsterdam.mp4`, durasiKlip: 7.93, cap: 'BELANDA · SOELAMI SOEJOED'},
    {id: 'S10a', dari: 83.75, sampai: 89.55, jenis: 'gambar', src: `${F}/kf06-mercedes-1967.jpg`, gerak: 'masuk', cap: '1967 · PULANG KE INDONESIA'},
    {id: 'S10b', dari: 89.55, sampai: 95.5, jenis: 'klip', src: `${F}/v06-pulang-mercedes-1967.mp4`, durasiKlip: 7.93, cap: 'ERA 1960-AN · JAKARTA'},

    // ——— BAB 2 ———
    {id: 'B02', dari: 95.5, sampai: 97.7, jenis: 'bab', nomor: 'BAB 2', judulBab: 'Jatuh ke Titik Nol di Kemang'},
    {id: 'S11', dari: 97.7, sampai: 108.4, jenis: 'klip', src: `${F}/v07-tanah-kemang-tenang.mp4`, durasiKlip: 7.93, cap: 'KEMANG · JAKARTA SELATAN'},
    {id: 'S12', dari: 108.4, sampai: 117.85, jenis: 'gambar', src: `${F}/03-meja-kantor.jpg`, gerak: 'geser-kiri', cap: 'MEMILIH MANDIRI'},
    {id: 'S13', dari: 117.85, sampai: 124.95, jenis: 'klip', src: `${F}/v08-sopir-sewa-mobil.mp4`, durasiKlip: 7.93, cap: 'SOPIR SEWA MOBIL'},
    {id: 'S14', dari: 124.95, sampai: 131.8, jenis: 'klip', src: `${F}/v09-mobil-rusak-hujan.mp4`, durasiKlip: 7.93, cap: 'KECELAKAAN PARAH'},
    {
      id: 'S15',
      dari: 131.8,
      sampai: 139.35,
      jenis: 'kartu',
      baris: ['Bob tidak memiliki cukup uang untuk memperbaikinya.', 'Dalam sekejap, satu-satunya sumber penghasilannya lenyap.'],
      aksen: 'lenyap.',
    },
    {id: 'S16', dari: 139.35, sampai: 145.75, jenis: 'gambar', src: `${F}/kf02-kuli.jpg`, gerak: 'masuk', cap: 'MENANGGALKAN GENGSI'},
    {id: 'S17', dari: 145.75, sampai: 150.4, jenis: 'klip', src: `${F}/v10-kuli-aduk-semen.mp4`, durasiKlip: 7.93, cap: 'KULI BANGUNAN · RP100/HARI'},
    {id: 'S18', dari: 150.4, sampai: 154.8, jenis: 'klip', src: `${F}/v11-malam-terpuruk.mp4`, durasiKlip: 7.93, cap: 'TITIK TERENDAH'},

    // ——— BAB 3 ———
    {id: 'B03', dari: 154.8, sampai: 157.15, jenis: 'bab', nomor: 'BAB 3', judulBab: 'Lima Puluh Ekor Ayam yang Mengubah Nasib'},
    {id: 'S19', dari: 157.15, sampai: 162.55, jenis: 'gambar', src: `${F}/kf12-hadiah-50-ayam.jpg`, gerak: 'masuk', cap: 'TITIK BALIK'},
    {id: 'S20', dari: 162.55, sampai: 172.35, jenis: 'klip', src: `${F}/v12-hadiah-50-ayam.mp4`, durasiKlip: 7.93, cap: 'SRI MULYONO HERLAMBANG · 50 AYAM RAS'},
    {id: 'S21', dari: 172.35, sampai: 178.0, jenis: 'klip', src: `${F}/v13-kandang-ayam-pagi.mp4`, durasiKlip: 7.93, cap: 'KANDANG SEDERHANA · KEMANG'},
    {
      id: 'S22',
      dari: 178.0,
      sampai: 185.65,
      jenis: 'kartu',
      baris: ['Dari sana muncul kesadaran yang mengubah cara pandangnya:', 'ayam saja berjuang keras untuk hidup, mengapa manusia justru menyerah.'],
      aksen: 'mengapa manusia justru menyerah.',
    },
    {id: 'S23a', dari: 185.65, sampai: 196.9, jenis: 'gambar', src: `${F}/04-catatan-pelanggan.jpg`, gerak: 'masuk', cap: 'AKHIR 1960-AN · TELUR AYAM NEGERI'},
    {id: 'S23b', dari: 196.9, sampai: 201.6, jenis: 'klip', src: `${F}/v14-keranjang-telur-segar.mp4`, durasiKlip: 7.93, cap: 'WARGA ASING DI KEMANG'},
    {id: 'S24', dari: 201.6, sampai: 207.8, jenis: 'klip', src: `${F}/v15-jual-telur-pintu-ke-pintu.mp4`, durasiKlip: 7.93, cap: 'PINTU KE PINTU · KEMANG'},
    {id: 'S25', dari: 207.8, sampai: 214.4, jenis: 'klip', src: `${F}/v16-transaksi-ramah-kemang.mp4`, durasiKlip: 7.93, cap: 'MELAYANI LANGSUNG'},
    {id: 'S26', dari: 214.4, sampai: 218.85, jenis: 'gambar', src: `${F}/04-catatan-pelanggan.jpg`, gerak: 'keluar', cap: 'DARI MULUT KE MULUT'},

    // ——— BAB 4 ———
    {id: 'B04', dari: 218.85, sampai: 221.15, jenis: 'bab', nomor: 'BAB 4', judulBab: 'Kem Chicks, Kemfood, dan Hidroponik'},
    {id: 'S27', dari: 221.15, sampai: 232.95, jenis: 'gambar', src: `${F}/kf18-swalayan.jpg`, gerak: 'geser-kanan', cap: 'EKSPANSI USAHA PANGAN'},
    {id: 'S28', dari: 232.95, sampai: 242.55, jenis: 'klip', src: `${F}/v17-kebun-hidroponik.mp4`, durasiKlip: 7.93, cap: 'KEM FARM · PELOPOR HIDROPONIK'},
    {id: 'S29', dari: 242.55, sampai: 250.85, jenis: 'klip', src: `${F}/v18-pasar-swalayan-kemang.mp4`, durasiKlip: 7.93, cap: 'KEM CHICKS · 1970'},
    {id: 'S30', dari: 250.85, sampai: 255.95, jenis: 'klip', src: `${F}/v20-bob-sapa-pelanggan.mp4`, durasiKlip: 7.93, cap: 'KEMANG · JAKARTA SELATAN'},
    {id: 'S31', dari: 255.95, sampai: 265.6, jenis: 'klip', src: `${F}/v19-pabrik-pengolahan-daging.mp4`, durasiKlip: 7.93, cap: 'KEMFOOD · 1975'},
    {id: 'S32', dari: 265.6, sampai: 270.65, jenis: 'gambar', src: `${F}/06-penutup-warisan.jpg`, gerak: 'masuk', cap: 'DARI 50 EKOR AYAM'},

    // ——— EPILOG ———
    {id: 'B05', dari: 270.65, sampai: 272.9, jenis: 'bab', nomor: 'EPILOG', judulBab: 'Pelajaran dari Pria Bercelana Pendek'},
    {id: 'S33', dari: 272.9, sampai: 283.35, jenis: 'gambar', src: `${F}/kf21-bob-seminar.jpg`, gerak: 'masuk', cap: 'FILOSOFI AKSI'},
    {id: 'S34', dari: 283.35, sampai: 290.85, jenis: 'klip', src: `${F}/v21-bob-bicara-anak-muda.mp4`, durasiKlip: 7.93, cap: 'BERANI MELANGKAH'},
    {id: 'S35', dari: 290.85, sampai: 303.2, jenis: 'gambar', src: `${F}/05-kursi-hujan-2014.jpg`, gerak: 'keluar', cap: 'JULI 2014 · 19 JANUARI 2015'},
    {id: 'S36', dari: 303.2, sampai: 311.5, jenis: 'klip', src: `${F}/v22-langkah-senja-warisan.mp4`, durasiKlip: 7.93, cap: 'USIA 81 TAHUN · JAKARTA'},
    {id: 'S37', dari: 311.5, sampai: timings.duration, jenis: 'gambar', src: `${F}/06-penutup-warisan.jpg`, gerak: 'keluar', judul: ['BOB SADINO', '1933 – 2015']},
  ],
};
