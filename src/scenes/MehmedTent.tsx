import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Figure} from '../characters/Figure';
import {Vignette} from '../components/Vignette';
import {camAt, camTransform, CamKey} from '../lib/anim';
import {C} from '../theme';

// Tenda Mehmed II pada malam hari: lampu minyak, meja peta. Karakter 2D bergaya (bukan potret).
const W = 1080;
const H = 1920;
const INK = '#111111';

export const MehmedTent: React.FC<{cam: CamKey[]}> = ({cam}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const c = camAt(frame, cam);
  const par = (d: number) => camTransform({x: W / 2 + (c.x - W / 2) * d, y: H / 2 + (c.y - H / 2) * d, z: 1 + (c.z - 1) * d}, W, H);
  const flick = 0.9 + 0.1 * Math.sin(frame * 0.8) * Math.sin(frame * 0.31);
  const sway = Math.sin(frame / 20) * 2;
  return (
    <AbsoluteFill style={{backgroundColor: '#1A0E0C'}}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="mt-lamp">
            <stop offset="0%" stopColor="#FFC870" stopOpacity={0.75} />
            <stop offset="55%" stopColor="#E0893A" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#E0893A" stopOpacity={0} />
          </radialGradient>
          <pattern id="mt-stripes" width="120" height="40" patternUnits="userSpaceOnUse">
            <rect width="60" height="40" fill="#6E1C1C" />
            <rect x="60" width="60" height="40" fill="#C9A577" />
          </pattern>
          <pattern id="mt-carpet" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill="#5A1616" />
            <path d="M40 8 L72 40 L40 72 L8 40 Z" fill="none" stroke="#C9A66B" strokeWidth={4} />
            <circle cx={40} cy={40} r={6} fill="#1F5A40" />
          </pattern>
        </defs>
        {/* dinding tenda */}
        <g transform={par(0.4)}>
          <rect x={-400} y={-300} width={W + 800} height={1700} fill="url(#mt-stripes)" />
          <rect x={-400} y={-300} width={W + 800} height={1700} fill="#120806" opacity={0.55} />
          <path d={`M-400 380 Q540 ${120 + sway} 1480 380 L1480 -300 L-400 -300 Z`} fill="#3E0F0F" stroke={INK} strokeWidth={6} />
          {Array.from({length: 9}, (_, i) => (
            <path key={i} d={`M${-300 + i * 220} 340 Q${-200 + i * 220} 520 ${-300 + i * 220} 1400`} stroke="#000" strokeOpacity={0.25} strokeWidth={10} fill="none" />
          ))}
          <rect x={520} y={-300} width={40} height={1700} fill="#4A2E1A" stroke={INK} strokeWidth={5} />
        </g>
        {/* lampu minyak gantung */}
        <g transform={par(0.6)}>
          <circle cx={800} cy={560} r={520 * flick} fill="url(#mt-lamp)" />
          <path d="M800 200 L800 470" stroke={INK} strokeWidth={4} />
          <path d="M760 470 L840 470 L820 520 L780 520 Z" fill="#B88A3A" stroke={INK} strokeWidth={4} />
          <path d={`M792 470 Q800 ${430 - 14 * flick} 808 470 Z`} fill={C.goldGlow} />
        </g>
        {/* lantai + Mehmed + meja */}
        <g transform={par(1)}>
          <rect x={-400} y={1400} width={W + 800} height={800} fill="url(#mt-carpet)" stroke={INK} strokeWidth={5} />
          <rect x={-400} y={1400} width={W + 800} height={800} fill="#000" opacity={0.35} />
          <Figure
            x={540}
            y={1560}
            height={980}
            facing="right"
            expression="determined"
            pose="idle"
            headwear="turban"
            headwearColor="#F4F1EA"
            outfit="#8E2A2A"
            outfitDark="#5E1717"
            sash={C.gold}
            skin={C.skin[1]}
            seed={11}
          />
          {/* meja peta */}
          <path d="M120 1430 L960 1430 L1010 1530 L70 1530 Z" fill="#6E4726" stroke={INK} strokeWidth={6} />
          <rect x={90} y={1530} width={900} height={60} fill="#4A2E1A" stroke={INK} strokeWidth={6} />
          <path d="M250 1450 L820 1450 L850 1515 L230 1515 Z" fill={C.parchment} stroke={INK} strokeWidth={4} />
          <path d="M330 1470 Q480 1480 560 1500 Q640 1470 760 1495" stroke="#4E6B7C" strokeWidth={6} fill="none" />
          <circle cx={560} cy={1488} r={7} fill={C.byzantine} />
          <path d="M600 1462 L640 1470" stroke={C.gold} strokeWidth={5} strokeDasharray="8 6" />
        </g>
      </svg>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};
