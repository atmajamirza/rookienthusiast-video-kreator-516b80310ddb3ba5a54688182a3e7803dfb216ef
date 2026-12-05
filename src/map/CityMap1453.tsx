import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {camAt, camTransform, CamKey, clamp} from '../lib/anim';
import {C, FONT} from '../theme';

// Peta ilustrasi Konstantinopel 1453 (bergaya, bukan presisi). Unit peta: lebar 1000, utara di atas.
// Posisi relatif mengikuti sumber: kota di selatan Tanduk Emas, Galata di utara, Bosporus di timur,
// jalur darat dari Diplokionion (Bosporus) memutar di balik Galata ke Lembah Mata Air (Tanduk Emas).

export const MAP_W = 1000;
const INK = '#2A2118';

const EUROPE =
  'M-400 -600 L628 -600 L628 0 C642 130 620 270 634 390 C646 490 626 570 650 632 C662 662 668 690 664 716 C640 790 580 860 470 920 C340 975 190 1000 0 1015 L-400 1030 Z';
const ASIA = 'M770 -600 L1500 -600 L1500 1000 L1000 1000 C930 960 860 930 820 880 C780 820 752 740 760 640 C768 520 742 400 756 280 C764 180 748 90 770 0 Z';
const HORN =
  'M650 632 C600 612 540 596 470 566 C390 532 300 488 210 452 C150 428 95 412 52 414 C38 418 42 432 60 436 C110 444 170 462 240 494 C330 536 420 588 500 632 C560 664 610 692 664 716 L700 716 L700 632 Z';
export const CITY =
  'M92 446 C170 462 240 494 330 536 C420 588 500 632 560 664 C610 692 640 705 664 716 C640 790 580 860 470 920 C340 975 190 1000 88 1008 C100 800 80 600 92 446 Z';
export const HORN_WALL = 'M92 446 C170 462 240 494 330 536 C420 588 500 632 560 664 C610 692 640 705 664 716';
const SEA_WALL = 'M664 716 C640 790 580 860 470 920 C340 975 190 1000 88 1008';
const LAND_WALL = 'M92 446 C80 600 100 800 88 1008';
const GALATA = 'M515 588 L548 520 L612 512 L648 628 C600 612 560 600 515 588 Z';

// Titik penting (unit peta)
export const P = {
  mouthN: [650, 632] as [number, number],
  mouthS: [664, 716] as [number, number],
  galataTower: [578, 532] as [number, number],
  city: [470, 800] as [number, number],
  hagia: [600, 708] as [number, number],
  doubleColumns: [640, 330] as [number, number],
  valley: [398, 530] as [number, number],
};
export const ROUTE: [number, number][] = [
  [646, 330],
  [596, 318],
  [530, 338],
  [472, 386],
  [430, 452],
  [394, 540],
];

export type MapCam = {x: number; y: number; z: number};

export const CityMap1453: React.FC<{
  cam: CamKey[];
  night?: boolean;
  children?: (cam: MapCam, frame: number) => React.ReactNode;
  labels?: boolean;
}> = ({cam, night = false, children, labels = true}) => {
  const frame = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const c = camAt(frame, cam);
  const base = w / MAP_W;
  const sea = night ? '#16233A' : C.seaLight;
  const land = night ? '#3A3326' : C.parchment;
  const ink = night ? '#0B0B0B' : INK;
  const inv = 1 / c.z; // ukuran tetap di layar
  const lab = (x: number, y: number, t: string, size: number, opts: {rot?: number; italic?: boolean; color?: string; serif?: boolean} = {}) => (
    <text
      x={x}
      y={y}
      transform={opts.rot ? `rotate(${opts.rot} ${x} ${y})` : undefined}
      textAnchor="middle"
      fontFamily={opts.serif ? FONT.title : FONT.ui}
      fontWeight={opts.serif ? 400 : 700}
      fontStyle={opts.italic ? 'italic' : 'normal'}
      fontSize={size * inv}
      letterSpacing={size * inv * 0.12}
      fill={opts.color ?? (night ? C.cream : INK)}
      stroke={opts.italic ? 'none' : night ? 'rgba(0,0,0,0.8)' : C.parchment}
      strokeWidth={size * inv * 0.25}
      paintOrder="stroke"
    >
      {t}
    </text>
  );

  return (
    <AbsoluteFill style={{backgroundColor: sea}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <filter id="cm-paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={3} result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.12 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
          <pattern id="cm-waves" width="60" height="30" patternUnits="userSpaceOnUse">
            <path d="M0 15 Q15 5 30 15 T60 15" fill="none" stroke="#ffffff" strokeOpacity={night ? 0.06 : 0.22} strokeWidth={2} />
          </pattern>
        </defs>
        <g transform={camTransform(c, w, h, base)}>
          <rect x={-600} y={-800} width={2400} height={2600} fill="url(#cm-waves)" />
          {/* bayangan daratan */}
          <g transform={`translate(${5 * inv} ${7 * inv})`} opacity={0.22}>
            <path d={EUROPE} fill="#000" />
            <path d={ASIA} fill="#000" />
          </g>
          <path d={EUROPE} fill={land} stroke={ink} strokeWidth={3 * inv} strokeLinejoin="round" />
          <path d={ASIA} fill={land} stroke={ink} strokeWidth={3 * inv} strokeLinejoin="round" />
          <path d={HORN} fill={sea} />
          <path d={HORN} fill="url(#cm-waves)" />
          <path d={HORN.replace(/ L700 716 L700 632 Z$/, '')} fill="none" stroke={ink} strokeWidth={3 * inv} />
          {/* kawasan kota */}
          <path d={CITY} fill={night ? '#463C2C' : '#E3D1AC'} />
          {/* petak bangunan */}
          {Array.from({length: 46}, (_, i) => {
            const gx = 140 + (i % 9) * 52 + ((Math.floor(i / 9) % 2) * 20);
            const gy = 560 + Math.floor(i / 9) * 70 + (i % 3) * 8;
            const inside = gy > 470 + (gx - 92) * 0.45 && gy < 990 - (gx - 92) * 0.1 && !(gx > 520 && gy > 860);
            return inside ? <rect key={i} x={gx} y={gy} width={22} height={14} rx={2} fill={night ? '#2C2519' : '#CDB78D'} opacity={0.8} /> : null;
          })}
          <path d={EUROPE} fill="#000" filter="url(#cm-paper)" />
          <path d={ASIA} fill="#000" filter="url(#cm-paper)" />
          {/* tembok */}
          <path d={LAND_WALL} fill="none" stroke={ink} strokeWidth={9 * inv} strokeLinecap="round" />
          <path d={LAND_WALL} fill="none" stroke={night ? '#7A6A50' : '#B9A27A'} strokeWidth={5 * inv} strokeDasharray={`${6 * inv} ${4 * inv}`} />
          <path d={HORN_WALL} fill="none" stroke={ink} strokeWidth={5 * inv} strokeLinecap="round" />
          <path d={SEA_WALL} fill="none" stroke={ink} strokeWidth={5 * inv} strokeLinecap="round" />
          <path d={GALATA} fill={night ? '#4A4030' : '#DCCBA6'} stroke={ink} strokeWidth={4 * inv} />
          <circle cx={P.galataTower[0]} cy={P.galataTower[1]} r={9} fill={ink} />
          {/* kubah Hagia Sophia */}
          <path d={`M${P.hagia[0] - 22} ${P.hagia[1]} A22 22 0 0 1 ${P.hagia[0] + 22} ${P.hagia[1]} Z`} fill={night ? '#6B5D44' : '#BFA77B'} stroke={ink} strokeWidth={3 * inv} />
          {children ? children(c, frame) : null}
          {labels ? (
            <g>
              {lab(P.city[0], P.city[1], 'KONSTANTINOPEL', 30, {color: night ? C.cream : INK})}
              {lab(585, 494, 'GALATA', 22)}
              {lab(300, 498, 'TANDUK EMAS', 20, {rot: 25, italic: true, serif: true, color: night ? '#8FA6B8' : '#4E6B7C'})}
              {lab(700, 180, 'BOSPORUS', 20, {rot: 90, italic: true, serif: true, color: night ? '#8FA6B8' : '#4E6B7C'})}
              {lab(470, 1130, 'LAUT MARMARA', 22, {italic: true, serif: true, color: night ? '#8FA6B8' : '#4E6B7C'})}
            </g>
          ) : null}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ——— Lapisan tambahan (unit peta) ———

export const Chain: React.FC<{progress: number; inv: number; glint?: number}> = ({progress, inv, glint = 0}) => {
  const [ax, ay] = P.mouthN;
  const [bx, by] = P.mouthS;
  const n = 14;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const t = (i + 0.5) / n;
        if (t > progress) return null;
        const x = ax + (bx - ax) * t + Math.sin(t * Math.PI) * 6;
        const y = ay + (by - ay) * t;
        const g = Math.max(0, 1 - Math.abs(t - glint) * 6);
        return <ellipse key={i} cx={x} cy={y} rx={3.4} ry={5.6} transform={`rotate(${i % 2 ? 0 : 90} ${x} ${y})`} fill="none" stroke={g > 0.1 ? C.goldGlow : C.gold} strokeWidth={2.6 + g * 1.5} />;
      })}
      {progress > 0.98 ? (
        <>
          <circle cx={ax} cy={ay} r={6} fill={INK} />
          <circle cx={bx} cy={by} r={6} fill={INK} />
        </>
      ) : null}
      <title>{inv}</title>
    </g>
  );
};

export const routePoint = (t: number): [number, number, number] => {
  const pts = ROUTE;
  const segs = pts.length - 1;
  const f = Math.max(0, Math.min(0.9999, t)) * segs;
  const i = Math.floor(f);
  const u = f - i;
  const a = pts[i];
  const b = pts[i + 1];
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])];
};

export const RouteLine: React.FC<{progress: number; inv: number; color?: string}> = ({progress, inv, color = C.gold}) => {
  if (progress <= 0) return null;
  const n = 60;
  const count = Math.max(2, Math.round(n * progress));
  const pts: [number, number, number][] = Array.from({length: count}, (_, i) => routePoint((i / (count - 1)) * progress));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const tip = pts[pts.length - 1];
  const a = tip[2];
  const s = 16 * inv;
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={14 * inv} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
      <path d={d} fill="none" stroke={color} strokeWidth={8 * inv} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${16 * inv} ${10 * inv}`} />
      <polygon
        points={`${tip[0] + Math.cos(a) * s} ${tip[1] + Math.sin(a) * s} ${tip[0] + Math.cos(a + 2.4) * s} ${tip[1] + Math.sin(a + 2.4) * s} ${tip[0] + Math.cos(a - 2.4) * s} ${tip[1] + Math.sin(a - 2.4) * s}`}
        fill={color}
        stroke={INK}
        strokeWidth={3 * inv}
      />
    </g>
  );
};

// Ikon kapal tampak samping kecil. kind: 'galley' (Ottoman, hijau) | 'relief' (kapal bantuan, layar krem)
export const ShipIcon: React.FC<{x: number; y: number; size?: number; kind?: 'galley' | 'relief'; flip?: boolean; opacity?: number}> = ({
  x,
  y,
  size = 26,
  kind = 'galley',
  flip = false,
  opacity = 1,
}) => {
  const k = size / 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k})`} opacity={opacity}>
      {kind === 'galley' ? (
        <>
          <path d="M-16 -2 L16 -2 L12 5 L-13 5 Z" fill={C.muslim} stroke={INK} strokeWidth={1.6} />
          <path d="M0 -2 L0 -16" stroke={INK} strokeWidth={1.6} />
          <path d="M-8 -11 L9 -15 L-6 -4 Z" fill={C.cream} stroke={INK} strokeWidth={1.2} />
          <path d="M0 -16 L6 -14 L0 -12 Z" fill={C.conflict} />
        </>
      ) : (
        <>
          <path d="M-18 -2 L18 -2 Q16 8 0 9 Q-16 8 -18 -2 Z" fill="#6E4726" stroke={INK} strokeWidth={1.6} />
          <path d="M-2 -2 L-2 -24 M8 -2 L8 -18" stroke={INK} strokeWidth={1.6} />
          <rect x={-10} y={-22} width={16} height={14} rx={2} fill={C.cream} stroke={INK} strokeWidth={1.2} />
          <rect x={4} y={-16} width={9} height={9} rx={2} fill={C.cream} stroke={INK} strokeWidth={1.2} />
        </>
      )}
    </g>
  );
};

// Titik pembela kota (ungu).
export const Dot: React.FC<{x: number; y: number; r?: number; color?: string}> = ({x, y, r = 8, color = C.byzantine}) => (
  <circle cx={x} cy={y} r={r} fill={color} stroke={INK} strokeWidth={2.5} />
);

export const pulse = (frame: number, start: number) => interpolate(frame, [start, start + 18], [0, 1], clamp);
