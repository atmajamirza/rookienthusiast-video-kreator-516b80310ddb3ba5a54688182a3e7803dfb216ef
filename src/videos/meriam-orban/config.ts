import {Word} from '../../components/Subtitles';
import {Shot, ShortConfig} from '../../template/ShortDariShotList';
import WORDS from './words.json';

// Short 3 — "Meriam yang Ditawarkan kepada Musuhnya". Naskah: naskah/meriam-orban.md
// Klip: Google Flow per adegan (3 Des 2026), salinan di public/flow/meriam-orban/.
// Narasi: suara Gemini per adegan → jeda dirapatkan + tempo 1,12× (118 → 92 dtk) → subtitle disinkronkan dengan sinkron_asr.py.
const D = 'flow/meriam-orban/';
const k = (id: string, file: string, dari: number, sampai: number, extra: Partial<Shot> = {}): Shot =>
  ({id, jenis: 'klip', dari, sampai, src: D + file, durasiKlip: 7.93, ...extra}) as Shot;

export const MERIAM_ORBAN: ShortConfig = {
  audio: 'audio/meriam-orban.wav',
  durasi: 93.5,
  words: WORDS as Word[],
  shots: [
    k('A01', 'a01.mp4', 0, 6.75, {durasiKlip: 10.03, zoom: 1.08}),
    k('A02', 'a02.mp4', 6.75, 15.5, {cap: '1452 · KONSTANTINOPEL'}),
    k('A03', 'a03.mp4', 15.5, 19.57),
    {id: 'A04', jenis: 'kartu', dari: 19.57, sampai: 22.52, baris: ['Tapi kaisar', 'tak sanggup membayarnya.'], aksen: 'tak sanggup membayarnya.'},
    k('A05', 'a05.mp4', 22.52, 30.05, {durasiKlip: 6.5}),
    k('A06', 'a06.mp4', 30.05, 33.72, {mulai: 2}),
    k('A07', 'a07.mp4', 33.72, 41.6, {cap: 'EDIRNE', capSisi: 'right'}),
    k('A08a', 'a08a.mp4', 41.6, 45.12, {durasiKlip: 10.03, mulai: 2, zoom: 1.08, cap: 'JANUARI 1453'}),
    k('A08b', 'a08b.mp4', 45.12, 51.7),
    k('A09', 'a09.mp4', 51.7, 61.14),
    k('A10', 'a10.mp4', 61.14, 68.33),
    k('A11a', 'a11a.mp4', 68.33, 72.02, {cap: 'APRIL 1453 · TEMBOK THEODOSIUS'}),
    k('A11b', 'a11b.mp4', 72.02, 75.75, {mulai: 2.5}),
    k('A12', 'a12.mp4', 75.75, 82.97, {mulai: 2.5}),
    {id: 'A13', jenis: 'kartu', dari: 82.97, sampai: 86.35, baris: ['Mereka pernah punya', 'kesempatan memilikinya.'], aksen: 'kesempatan memilikinya.'},
    k('A14a', 'a14a.mp4', 86.35, 89.4),
    k('A14b', 'a01.mp4', 89.4, 93.5, {durasiKlip: 10.03, zoom: 1.08, judul: ['IDE', 'YANG', 'DIHARGAI']}),
  ],
};
