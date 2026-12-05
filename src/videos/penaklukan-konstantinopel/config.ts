import {Word} from '../../components/Subtitles';
import {LongConfig} from '../../template/LongDariShotList';
import timings from './timings.json';
import words from './words.json';

const F = 'flow/penaklukan-konstantinopel';

export const PENAKLUKAN_KONSTANTINOPEL: LongConfig = {
  audio: timings.audio,
  durasi: timings.duration,
  words: words as Word[],
  shots: [
    // ——— PROLOG ———
    {id: 'S01', dari: 0.0, sampai: 16.75, jenis: 'gambar', src: `${F}/01-konstantinopel-fajar.jpg`, gerak: 'masuk', cap: 'KONSTANTINOPEL · 330 M'},
    {id: 'S02', dari: 16.75, sampai: 30.9, jenis: 'peta-wilayah', fokus: 'bizantium', cap: '20+ PENGEPUNGAN GAGAL'},
    {id: 'S03', dari: 30.9, sampai: 38.5, jenis: 'gambar', src: `${F}/11-rantai-tanduk-emas.jpg`, gerak: 'geser-kanan', cap: 'TEMBOK & RANTAI BESI'},
    {id: 'S04', dari: 38.5, sampai: 51.25, jenis: 'gambar', src: `${F}/02-al-fatih-muda.jpg`, gerak: 'masuk', cap: 'SULTAN MEHMED II · 21 TAHUN'},

    // ——— BAB 1 ———
    {id: 'B01', dari: 51.25, sampai: 53.1, jenis: 'bab', nomor: 'BAB 1', judulBab: 'Mimpi Delapan Abad'},
    {id: 'S05', dari: 53.1, sampai: 78.35, jenis: 'gambar', src: `${F}/01-konstantinopel-fajar.jpg`, gerak: 'keluar', cap: 'MUSNAD AHMAD 18957'},
    {id: 'S06', dari: 78.35, sampai: 86.3, jenis: 'gambar', src: `${F}/03-abu-ayyub-pengepungan-awal.jpg`, gerak: 'masuk', cap: 'ABAD KE-7 M'},
    {id: 'S07', dari: 86.3, sampai: 108.05, jenis: 'peta-wilayah', fokus: 'bizantium', cap: 'SELAT BOSPORUS'},
    {id: 'S08', dari: 108.05, sampai: 124.5, jenis: 'gambar', src: `${F}/02-al-fatih-muda.jpg`, gerak: 'keluar', cap: 'EDIRNE · 1451 M'},

    // ——— BAB 2 ———
    {id: 'B02', dari: 124.5, sampai: 126.36, jenis: 'bab', nomor: 'BAB 2', judulBab: 'Persiapan Senyap Sang Sultan'},
    {id: 'S09', dari: 126.36, sampai: 138.68, jenis: 'peta-wilayah', fokus: 'bosporus', cap: 'MENUTUP JALUR PASOKAN'},
    {id: 'S10', dari: 138.68, sampai: 160.5, jenis: 'gambar', src: `${F}/04-rumeli-hisari.jpg`, gerak: 'masuk', cap: 'RUMELI HISARI · 1452 M'},
    {id: 'S11', dari: 160.5, sampai: 176.7, jenis: 'gambar', src: `${F}/05-orban-aula-bizantium.jpg`, gerak: 'geser-kiri', cap: 'ORBAN & KONSTANTINUS XI'},
    {id: 'S12', dari: 176.7, sampai: 199.95, jenis: 'gambar', src: `${F}/06-pengecoran-edirne.jpg`, gerak: 'masuk', cap: 'PENGECORAN EDIRNE · 8 METER'},
    {id: 'S13', dari: 199.95, sampai: 207.97, jenis: 'gambar', src: `${F}/07-meriam-ditarik-lembu.jpg`, gerak: 'geser-kanan', cap: 'MENUJU KONSTANTINOPEL'},

    // ——— BAB 3 ———
    {id: 'B03', dari: 207.97, sampai: 209.82, jenis: 'bab', nomor: 'BAB 3', judulBab: 'Tembok Theodosius & Pembela Kota'},
    {id: 'S14', dari: 209.82, sampai: 223.85, jenis: 'gambar', src: `${F}/08-pasukan-utsmani-tembok.jpg`, gerak: 'masuk', cap: '6 APRIL 1453 · 80.000–100.000 PASUKAN'},
    {id: 'S15', dari: 223.85, sampai: 249.75, jenis: 'gambar', src: `${F}/09-konstantinus-giustiniani.jpg`, gerak: 'geser-kiri', cap: '7.000–8.000 PEMBELA KOTA'},
    {id: 'S16a', dari: 249.75, sampai: 259.3, jenis: 'gambar', src: `${F}/08-pasukan-utsmani-tembok.jpg`, gerak: 'keluar', cap: 'TEMBOK THEODOSIUS · 3 LAPIS'},
    {id: 'S16b', dari: 259.3, sampai: 273.45, jenis: 'klip', src: `${F}/v01-meriam-tembak.mp4`, durasiKlip: 8, cap: 'GEMPURAN MERIAM ORBAN'},
    {id: 'S17', dari: 273.45, sampai: 285.8, jenis: 'gambar', src: `${F}/10-tambal-tembok-malam.jpg`, gerak: 'masuk', cap: 'PERBAIKAN MALAM HARI'},
    {id: 'S18', dari: 285.8, sampai: 297.55, jenis: 'peta-kota', preset: 'rantai', cap: 'RANTAI TANDUK EMAS'},
    {id: 'S19', dari: 297.55, sampai: 307.31, jenis: 'gambar', src: `${F}/11-rantai-tanduk-emas.jpg`, gerak: 'keluar', cap: '20 APRIL 1453 · 4 KAPAL BANTUAN'},

    // ——— BAB 4 ———
    {id: 'B04', dari: 307.31, sampai: 309.16, jenis: 'bab', nomor: 'BAB 4', judulBab: 'Kapal di Atas Bukit'},
    {id: 'S20', dari: 309.16, sampai: 320.7, jenis: 'gambar', src: `${F}/02-al-fatih-muda.jpg`, gerak: 'masuk', cap: 'RENCANA MELINTASI DARAT'},
    {id: 'S21', dari: 320.7, sampai: 339.5, jenis: 'gambar', src: `${F}/12-jalur-kayu-galata.jpg`, gerak: 'geser-kanan', cap: '22 APRIL 1453 · BUKIT GALATA'},
    {id: 'S22', dari: 339.5, sampai: 351.0, jenis: 'klip', src: `${F}/v02-kapal-bukit.mp4`, durasiKlip: 8, cap: '1,5 KM JALUR KAYU BERLEMAK'},
    {id: 'S23', dari: 351.0, sampai: 361.95, jenis: 'peta-kota', preset: 'jalur-malam', cap: '±70 KAPAL MENEMBUS BUKIT'},
    {id: 'S24', dari: 361.95, sampai: 374.95, jenis: 'klip', src: `${F}/v03-kapal-di-pelabuhan.mp4`, durasiKlip: 8, cap: 'FAJAR 23 APRIL 1453'},
    {id: 'S25', dari: 374.95, sampai: 382.52, jenis: 'gambar', src: `${F}/13-kapal-fajar-tanduk-emas.jpg`, gerak: 'keluar', cap: 'PERTAHANAN TERPECAH'},

    // ——— BAB 5 ———
    {id: 'B05', dari: 382.52, sampai: 384.37, jenis: 'bab', nomor: 'BAB 5', judulBab: 'Pertaruhan Terakhir'},
    {id: 'S26', dari: 384.37, sampai: 414.6, jenis: 'gambar', src: `${F}/14-dewan-perang-tenda.jpg`, gerak: 'masuk', cap: 'DEWAN PERANG UTSMANI'},
    {id: 'S27', dari: 414.6, sampai: 430.45, jenis: 'gambar', src: `${F}/08-pasukan-utsmani-tembok.jpg`, gerak: 'geser-kiri', cap: 'PUASA, DOA & PERSIAPAN'},
    {id: 'S28', dari: 430.45, sampai: 441.5, jenis: 'klip', src: `${F}/v04-obor-malam.mp4`, durasiKlip: 8, cap: 'MALAM 28 MEI 1453'},
    {id: 'S29', dari: 441.5, sampai: 452.25, jenis: 'gambar', src: `${F}/15-obor-malam-28-mei.jpg`, gerak: 'keluar', cap: 'MALAM SEBELUM FAJAR'},

    // ——— BAB 6 ———
    {id: 'B06', dari: 452.25, sampai: 454.1, jenis: 'bab', nomor: 'BAB 6', judulBab: 'Fajar 29 Mei 1453'},
    {id: 'S30', dari: 454.1, sampai: 476.55, jenis: 'gambar', src: `${F}/16-serangan-tiga-gelombang.jpg`, gerak: 'masuk', cap: '01.30 DINI HARI · LEMBAH LYCUS'},
    {id: 'S31', dari: 476.55, sampai: 486.25, jenis: 'gambar', src: `${F}/09-konstantinus-giustiniani.jpg`, gerak: 'geser-kanan', cap: 'GELOMBANG KEDUA'},
    {id: 'S32', dari: 486.25, sampai: 499.15, jenis: 'klip', src: `${F}/v05-janissary-fajar.mp4`, durasiKlip: 8, cap: 'PASUKAN ELIT JANISSARY'},
    {id: 'S33', dari: 499.15, sampai: 507.35, jenis: 'gambar', src: `${F}/10-tambal-tembok-malam.jpg`, gerak: 'keluar', cap: 'GIUSTINIANI TERLUKA'},
    {id: 'S34', dari: 507.35, sampai: 523.25, jenis: 'gambar', src: `${F}/17-kerkoporta-panji.jpg`, gerak: 'masuk', cap: 'GERBANG KERKOPORTA'},
    {id: 'S35', dari: 523.25, sampai: 532.86, jenis: 'gambar', src: `${F}/01-konstantinopel-fajar.jpg`, gerak: 'keluar', cap: '53 HARI PENGEPUNGAN'},

    // ——— EPILOG ———
    {id: 'B07', dari: 532.86, sampai: 534.71, jenis: 'bab', nomor: 'EPILOG', judulBab: 'Babak Baru Sejarah Dunia'},
    {id: 'S36', dari: 534.71, sampai: 547.3, jenis: 'klip', src: `${F}/v06-al-fatih-masuk-kota.mp4`, durasiKlip: 8, cap: 'SORE 29 MEI 1453'},
    {id: 'S37', dari: 547.3, sampai: 577.35, jenis: 'gambar', src: `${F}/18-hagia-sophia-al-fatih.jpg`, gerak: 'masuk', cap: 'HAGIA SOPHIA · ISTANBUL'},
    {id: 'S38', dari: 577.35, sampai: 597.05, jenis: 'peta-wilayah', fokus: 'bosporus', cap: '1453 · AWAL ZAMAN MODERN'},
    {id: 'S39', dari: 597.05, sampai: timings.duration, jenis: 'gambar', src: `${F}/02-al-fatih-muda.jpg`, gerak: 'keluar', judul: ['MUHAMMAD AL-FATIH', 'KONSTANTINOPEL 1453']},
  ],
};

