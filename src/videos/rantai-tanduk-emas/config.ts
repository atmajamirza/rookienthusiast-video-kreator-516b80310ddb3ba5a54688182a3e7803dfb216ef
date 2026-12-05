import {Word} from '../../components/Subtitles';
import {ShortConfig} from '../../template/ShortDariShotList';
import WORDS from '../rantai-tanduk-emas.words.json';

// Short 2 — "Rantai yang Tak Pernah Patah". Shot list: naskah/rantai-tanduk-emas.shots.md
// Klip Flow: simpan di public/flow/rantai-tanduk-emas/ lalu isi `src` (null = placeholder).
const D = 'flow/rantai-tanduk-emas/';
export const RANTAI: ShortConfig = {
  audio: 'audio/rantai-tanduk-emas.wav', // VO sementara (VoxCPM) — ganti saat VO final
  durasi: 59.5,
  words: WORDS as Word[],
  shots: [
    {id: 'S01', jenis: 'klip', dari: 0, sampai: 4.4, src: D + 'S01.mp4', durasiKlip: 7.93, ket: 'Close-up rantai di atas air, senja', cap: 'TANDUK EMAS · KONSTANTINOPEL'},
    {id: 'S02', jenis: 'kartu', dari: 4.4, sampai: 6.8, baris: ['Hanya sekali', 'ia benar-benar diputus.'], aksen: 'diputus.'},
    {id: 'S03', jenis: 'klip', dari: 6.8, sampai: 13.0, src: null, ket: 'Tahun 1203: rantai putus di menara Galata', cap: '1203'},
    {id: 'S04', jenis: 'klip', dari: 13.0, sampai: 19.1, src: null, ket: 'Pekerja membentangkan rantai dengan kerekan', cap: '2 APRIL 1453', capSisi: 'right'},
    {id: 'S05', jenis: 'peta', dari: 19.1, sampai: 24.3, preset: 'rantai'},
    {id: 'S05b', jenis: 'gambar', dari: 24.3, sampai: 31.0, src: 'flow/locations/L2-rantai-senja.png', gerak: 'masuk'},
    {id: 'S06', jenis: 'klip', dari: 31.0, sampai: 34.9, src: null, ket: 'Galai Ottoman menabrak rantai, berbalik'},
    {id: 'S07', jenis: 'kartu', dari: 34.9, sampai: 37.2, baris: ['Rantai itu', 'tidak bisa dipatahkan.'], aksen: 'tidak bisa dipatahkan.'},
    {id: 'S08', jenis: 'klip', dari: 37.2, sampai: 40.9, src: 'flow/uji/01-dolly-veolite.mp4', durasiKlip: 7.93, mulai: 3.5},
    {id: 'S09', jenis: 'peta', dari: 40.9, sampai: 48.0, preset: 'jalur-malam', vignette: 0.55},
    {id: 'S10', jenis: 'klip', dari: 48.0, sampai: 56.2, src: null, ket: 'Potongan rantai di museum Istanbul kini', cap: 'ISTANBUL · KINI'},
    {id: 'S11', jenis: 'klip', dari: 56.2, sampai: 59.5, src: D + 'S01.mp4', durasiKlip: 7.93, mulai: 4.0, judul: ['UTUH', 'TAPI', 'KALAH']},
  ],
};
