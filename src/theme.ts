// Palet & tipografi channel. Ubah di sini, semua komponen ikut berubah.
export const C = {
  black: '#000000',
  night: '#0E1116',
  nightBlue: '#13192B',
  parchment: '#EFE3C8',
  parchmentDark: '#D9C9A3',
  ink: '#2A2118',
  seaLight: '#9EB7C4',
  seaDark: '#1C2A3A',
  muslim: '#2E7D5B', // pihak Muslim / Ottoman
  byzantine: '#6B3FA0', // pihak Bizantium
  gold: '#E0B84A', // aksen: objek utama & angka kunci
  goldGlow: '#FFD979',
  conflict: '#C33631',
  cream: '#F4F1EA',
  skin: ['#F1C9A5', '#D9A47A', '#B07A52', '#7A5236'],
} as const;

export const FONT = {
  title: 'Cinzel, serif',
  hand: 'Caveat, cursive',
  ui: 'Inter, sans-serif',
  caption: 'Montserrat, Inter, sans-serif',
} as const;

export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);
