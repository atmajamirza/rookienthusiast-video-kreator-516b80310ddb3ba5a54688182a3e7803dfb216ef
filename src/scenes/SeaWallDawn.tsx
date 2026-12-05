import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Figure} from '../characters/Figure';
import {Vignette} from '../components/Vignette';
import {camAt, camTransform, CamKey} from '../lib/anim';
import {C} from '../theme';

// Fajar 22 April 1453: penjaga di tembok laut kota menatap Tanduk Emas yang kini berisi kapal Ottoman.
// shot 'back' = dari belakang penjaga; shot 'faces' = dua penjaga tampak 3/4, kaget.
const W = 1080;
const H = 1920;
const INK = '#111111';
const GUARD = {outfit: '#5B3690', outfitDark: '#3C2263', sash: '#B9A27A', headwear: 'helmet' as const, headwearColor: '#8C9AA6'};

const MiniGalley: React.FC<{x: number; y: number; s: number; frame: number; i: number}> = ({x, y, s, frame, i}) => {
  const bob = Math.sin(frame / 14 + i) * 3 * s;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <ellipse cx={0} cy={22} rx={130} ry={10} fill="#000" opacity={0.18} />
      <path d="M-120 -10 L120 -10 L96 18 L-100 18 Z" fill={C.muslim} stroke={INK} strokeWidth={5} />
      <path d="M-112 -4 L112 -4" stroke="#1F5A40" strokeWidth={6} />
      <path d="M0 -10 L0 -120" stroke={INK} strokeWidth={6} />
      <path d="M-60 -80 L70 -116 L-40 -24 Z" fill={C.cream} stroke={INK} strokeWidth={4} opacity={0.95} />
      <path d={`M0 -120 L${34 + Math.sin(frame / 5 + i) * 4} -114 L0 -106 Z`} fill={C.conflict} stroke={INK} strokeWidth={3} />
    </g>
  );
};

export const SeaWallDawn: React.FC<{shot: 'back' | 'faces'; cam: CamKey[]}> = ({shot, cam}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const c = camAt(frame, cam);
  const par = (d: number) => camTransform({x: W / 2 + (c.x - W / 2) * d, y: H / 2 + (c.y - H / 2) * d, z: 1 + (c.z - 1) * d}, W, H);
  const ships = [
    {x: 180, y: 1080, s: 0.42},
    {x: 470, y: 1110, s: 0.5},
    {x: 790, y: 1070, s: 0.4},
    {x: 330, y: 1200, s: 0.7},
    {x: 760, y: 1230, s: 0.78},
    {x: 980, y: 1150, s: 0.55},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: '#2B1E4A'}}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="sw-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2B1E4A" />
            <stop offset="45%" stopColor="#8A4A6A" />
            <stop offset="75%" stopColor="#E08A64" />
            <stop offset="100%" stopColor="#F6C48A" />
          </linearGradient>
          <linearGradient id="sw-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C98A7A" />
            <stop offset="100%" stopColor="#4B3B5E" />
          </linearGradient>
          <radialGradient id="sw-sun">
            <stop offset="0%" stopColor="#FFE6B0" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#FFE6B0" stopOpacity={0} />
          </radialGradient>
          <pattern id="sw-stone" width="90" height="50" patternUnits="userSpaceOnUse">
            <rect width="90" height="50" fill="#8C7A68" />
            <path d="M0 0 H90 M0 25 H90 M45 0 V25 M0 25 V50 M90 25 V50" stroke="#5E5044" strokeWidth={3} />
          </pattern>
        </defs>
        {/* langit + Galata di seberang */}
        <g transform={par(0.15)}>
          <rect x={-300} y={-300} width={W + 600} height={1400} fill="url(#sw-sky)" />
          <circle cx={820} cy={860} r={260} fill="url(#sw-sun)" />
          <circle cx={820} cy={880} r={60} fill="#FFE9C0" opacity={0.9} />
        </g>
        <g transform={par(0.3)}>
          <path d="M-300 960 Q100 840 420 880 Q600 820 760 900 Q960 870 1400 930 L1400 1000 L-300 1000 Z" fill="#5B3A55" stroke={INK} strokeWidth={3} />
          {/* menara Galata */}
          <rect x={500} y={760} width={46} height={130} fill="#4A2E47" stroke={INK} strokeWidth={4} />
          <path d="M494 762 L523 712 L552 762 Z" fill="#3A2238" stroke={INK} strokeWidth={4} />
          {Array.from({length: 9}, (_, i) => (
            <rect key={i} x={120 + i * 110} y={900 - (i % 3) * 14} width={46} height={40} fill="#4A2E47" stroke={INK} strokeWidth={3} />
          ))}
        </g>
        {/* air Tanduk Emas + kapal Ottoman */}
        <g transform={par(0.55)}>
          <rect x={-300} y={990} width={W + 600} height={520} fill="url(#sw-water)" />
          {Array.from({length: 10}, (_, i) => (
            <path key={i} d={`M${-100 + ((i * 137 + frame * 0.8) % 1300)} ${1020 + i * 45} q30 -8 60 0`} stroke="#F6D2A0" strokeOpacity={0.45} strokeWidth={3} fill="none" />
          ))}
          {ships.map((s, i) => (
            <MiniGalley key={i} x={s.x} y={s.y} s={s.s} frame={frame} i={i} />
          ))}
        </g>
        {/* tembok laut */}
        <g transform={par(0.85)}>
          <rect x={-300} y={1360} width={W + 600} height={700} fill="url(#sw-stone)" stroke={INK} strokeWidth={5} />
          {Array.from({length: 12}, (_, i) => (
            <rect key={i} x={-260 + i * 140} y={1290} width={84} height={80} fill="url(#sw-stone)" stroke={INK} strokeWidth={5} />
          ))}
          <rect x={-300} y={1360} width={W + 600} height={18} fill="#5E5044" />
          <rect x={-300} y={1620} width={W + 600} height={420} fill="#6E5E50" stroke={INK} strokeWidth={5} />
        </g>
        {/* penjaga */}
        <g transform={par(1)}>
          {shot === 'back' ? (
            <>
              <Figure x={250} y={1760} height={470} back facing="right" expression="neutral" {...GUARD} skin={C.skin[0]} seed={1} />
              <Figure x={560} y={1790} height={500} back facing="right" expression="neutral" {...GUARD} skin={C.skin[1]} seed={2} />
              <Figure x={860} y={1755} height={460} back facing="left" expression="neutral" {...GUARD} skin={C.skin[2]} seed={3} />
            </>
          ) : (
            <>
              <Figure x={300} y={2150} height={1050} facing="right" expression="surprised" {...GUARD} skin={C.skin[0]} seed={4} />
              <Figure x={760} y={2240} height={980} facing="left" expression="worried" {...GUARD} skin={C.skin[2]} seed={5} />
            </>
          )}
        </g>
      </svg>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};
