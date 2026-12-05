// Font dibundel lokal di public/fonts (lisensi SIL Open Font License) agar render tidak butuh internet.
import {continueRender, delayRender, staticFile} from 'remotion';

const FILES: {family: string; file: string; weight: string}[] = [
  {family: 'Cinzel', file: 'fonts/cinzel-latin-400-normal.woff2', weight: '400'},
  {family: 'Cinzel', file: 'fonts/cinzel-latin-700-normal.woff2', weight: '700'},
  {family: 'Caveat', file: 'fonts/caveat-latin-500-normal.woff2', weight: '500'},
  {family: 'Caveat', file: 'fonts/caveat-latin-700-normal.woff2', weight: '700'},
  {family: 'Inter', file: 'fonts/inter-latin-500-normal.woff2', weight: '500'},
  {family: 'Inter', file: 'fonts/inter-latin-700-normal.woff2', weight: '700'},
  {family: 'Montserrat', file: 'fonts/montserrat-latin-800-normal.woff2', weight: '800'},
];

let started = false;

export const loadFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Memuat font', {timeoutInMilliseconds: 20000});
  Promise.all(
    FILES.map((f) =>
      new FontFace(f.family, `url(${staticFile(f.file)}) format('woff2')`, {weight: f.weight})
        .load()
        .then((face) => (document.fonts as unknown as Set<FontFace>).add(face)),
    ),
  )
    .catch((e) => console.error('Font gagal dimuat', e))
    .finally(() => continueRender(handle));
};
