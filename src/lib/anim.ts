import {Easing, interpolate} from 'remotion';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Progres 0..1 antara dua frame, dengan easing opsional.
export const prog = (frame: number, start: number, end: number, ease: (t: number) => number = Easing.inOut(Easing.sin)) =>
  interpolate(frame, [start, end], [0, 1], {...clamp, easing: ease});

export type CamKey = {f: number; x: number; y: number; z: number};

// Kamera dari beberapa keyframe: satu kurva halus (Catmull-Rom pada posisi, log pada zoom).
export const camAt = (frame: number, keys: CamKey[]): {x: number; y: number; z: number} => {
  if (keys.length === 1 || frame <= keys[0].f) return keys[0];
  const last = keys[keys.length - 1];
  if (frame >= last.f) return last;
  let i = 0;
  while (i < keys.length - 2 && frame > keys[i + 1].f) i++;
  const k0 = keys[Math.max(0, i - 1)];
  const k1 = keys[i];
  const k2 = keys[i + 1];
  const k3 = keys[Math.min(keys.length - 1, i + 2)];
  const raw = (frame - k1.f) / (k2.f - k1.f);
  // Pelan hanya di awal & akhir gerak keseluruhan.
  const t = i === 0 && i + 1 === keys.length - 1 ? Easing.inOut(Easing.cubic)(raw) : i === 0 ? Easing.in(Easing.quad)(raw) * 0.5 + raw * 0.5 : i + 1 === keys.length - 1 ? Easing.out(Easing.quad)(raw) * 0.5 + raw * 0.5 : raw;
  const cr = (p0: number, p1: number, p2: number, p3: number) =>
    0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
  return {
    x: cr(k0.x, k1.x, k2.x, k3.x),
    y: cr(k0.y, k1.y, k2.y, k3.y),
    z: Math.exp(lerp(Math.log(k1.z), Math.log(k2.z), t)),
  };
};

// Transform SVG: titik fokus (x,y) di dunia ditempatkan di tengah layar dengan zoom z.
export const camTransform = (c: {x: number; y: number; z: number}, w: number, h: number, base = 1) =>
  `translate(${w / 2} ${h / 2}) scale(${c.z * base}) translate(${-c.x} ${-c.y})`;
