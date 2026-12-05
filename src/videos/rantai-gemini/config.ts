import {Word} from '../../components/Subtitles';
import {Shot, ShortConfig} from '../../template/ShortDariShotList';
import WORDS from './words.json';

// Short 2 versi Gemini: video + suara dibuat Gemini (2 Des 2026), jeda dirapatkan (79 → 70,6 dtk),
// lalu difinishing di template: kartu gaya channel, cap tanggal, subtitle karaoke, judul penutup.
const SRC = 'flow/rantai-gemini/rapat.mp4';
const k = (id: string, dari: number, sampai: number, extra: Partial<Shot> = {}): Shot =>
  ({id, jenis: 'klip', dari, sampai, src: SRC, mulai: dari, ...extra}) as Shot;

export const RANTAI_GEMINI: ShortConfig = {
  audio: 'audio/rantai-tanduk-emas.gemini.wav',
  durasi: 70.55,
  words: WORDS as Word[],
  shots: [
    k('S01', 0, 6.17, {cap: 'TANDUK EMAS · KONSTANTINOPEL'}),
    {id: 'S02', jenis: 'kartu', dari: 6.17, sampai: 9.6, baris: ['Hanya sekali', 'ia benar-benar diputus.'], aksen: 'diputus.'},
    k('S03', 9.6, 17.52, {cap: '1203'}),
    k('S04', 17.52, 23.73, {cap: '2 APRIL 1453', capSisi: 'right'}),
    k('S05', 23.73, 37.7),
    k('S06', 37.7, 41.77),
    {id: 'S07', jenis: 'kartu', dari: 41.77, sampai: 45.27, baris: ['Rantai itu', 'tidak bisa dipatahkan.'], aksen: 'tidak bisa dipatahkan.'},
    k('S08', 45.27, 50.59),
    k('S09', 50.59, 59.28, {vignette: 0.5}),
    k('S10', 59.28, 65.37, {cap: 'ISTANBUL · KINI'}),
    k('S11', 65.37, 70.55, {judul: ['UTUH', 'TAPI', 'KALAH']}),
  ],
};
