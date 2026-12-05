import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {Figure} from '../characters/Figure';
import {Vignette} from '../components/Vignette';
import {C} from '../theme';

// Adegan malam: kapal Ottoman ditarik di atas balok kayu melintasi bukit.
// Dunia digambar di kanvas persegi 1920x1920 lalu dipotong tengah: lanskap (16:9) atau potret (9:16).
const W = 1920;
const INK = '#111111';

// Lereng: dari kiri-bawah ke kanan-atas
const slopeY = (x: number) => 1480 - (x - 200) * 0.36;

const Ship: React.FC<{x: number; frame: number}> = ({x, frame}) => {
  const y = slopeY(x);
  const ang = -Math.atan(0.36) * (180 / Math.PI);
  const sway = Math.sin(frame / 9) * 0.8;
  return (
    <g transform={`translate(${x} ${y - 18}) rotate(${ang + sway})`}>
      {/* bayangan */}
      <ellipse cx={0} cy={22} rx={300} ry={18} fill="rgba(0,0,0,0.45)" />
      {/* lambung */}
      <path d="M-300 -40 Q-310 30 -230 40 L240 40 Q330 20 330 -60 L300 -40 Z" fill="#4A2E1A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-290 -20 L310 -20" stroke="#6E4726" strokeWidth={10} />
      <path d="M-280 5 L290 5" stroke="#2E1C10" strokeWidth={6} />
      {/* dayung terlipat */}
      {Array.from({length: 11}, (_, i) => (
        <path key={i} d={`M${-220 + i * 42} -10 L${-245 + i * 42} 55`} stroke="#2E1C10" strokeWidth={6} strokeLinecap="round" />
      ))}
      {/* tiang & layar tergulung */}
      <path d="M0 -40 L0 -330" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M-170 -230 L190 -320" stroke="#3A2414" strokeWidth={12} strokeLinecap="round" />
      <path d="M-150 -232 Q10 -250 175 -312" stroke={C.cream} strokeWidth={22} strokeLinecap="round" fill="none" />
      <path d="M-150 -232 Q10 -250 175 -312" stroke={INK} strokeWidth={3} fill="none" opacity={0.4} />
      {/* panji merah polos */}
      <path d={`M0 -330 L${70 + Math.sin(frame / 5) * 6} ${-318 + Math.sin(frame / 4) * 4} L0 -300 Z`} fill={C.conflict} stroke={INK} strokeWidth={4} />
      {/* kilau emas: objek utama */}
      <path d="M-290 -38 L300 -38" stroke={C.gold} strokeWidth={4} opacity={0.8} />
    </g>
  );
};

const Torch: React.FC<{x: number; y: number; seed: number; frame: number}> = ({x, y, seed, frame}) => {
  const flick = 0.85 + 0.15 * Math.sin(frame * 0.9 + seed * 3) * Math.sin(frame * 0.37 + seed);
  return (
    <g>
      <circle cx={x} cy={y - 140} r={150 * flick} fill="url(#torchGlow)" />
      <path d={`M${x} ${y} L${x} ${y - 120}`} stroke="#3A2414" strokeWidth={10} strokeLinecap="round" />
      <path d={`M${x - 14} ${y - 120} Q${x} ${y - 175 * flick} ${x + 14} ${y - 120} Z`} fill={C.goldGlow} stroke="#C46A1A" strokeWidth={4} />
    </g>
  );
};

export const ShipOverHill: React.FC<{shipFrom?: number; shipTo?: number; zoomFrom?: number; zoomTo?: number}> = ({
  shipFrom = 560,
  shipTo = 900,
  zoomFrom = 1,
  zoomTo = 1.12,
}) => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const portrait = height > width;
  const cropW = portrait ? W * (width / height) : W;
  const cropH = portrait ? W : W * (height / width);
  const vx = (W - cropW) / 2 - (portrait ? 120 : 0);
  const vy = (W - cropH) / 2 + (portrait ? 0 : 140);

  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {extrapolateRight: 'clamp'});
  const baseZoom = 1;
  const zoom = baseZoom * (zoomFrom + (zoomTo - zoomFrom) * t);
  const shipX = shipFrom + (shipTo - shipFrom) * t;
  const cx = W / 2;
  const cy = 1050;
  // Paralaks: lapisan depan membesar lebih cepat dari latar.
  const layer = (depth: number) => {
    const z = Math.max(0.5, 1 + (zoom - 1) * depth);
    return `translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`;
  };

  const stars = Array.from({length: 90}, (_, i) => ({
    x: random(`sx${i}`) * W,
    y: random(`sy${i}`) * 900,
    r: 1 + random(`sr${i}`) * 2.2,
    tw: 0.5 + 0.5 * Math.sin(frame / 10 + i),
  }));

  const pullers = portrait ? [0, 1, 2] : [0, 1, 2, 3];
  const moonX = portrait ? 1300 : 1500;
  const moonY = portrait ? 430 : 690;

  return (
    <AbsoluteFill style={{backgroundColor: C.night}}>
      <svg width={width} height={height} viewBox={`${vx} ${vy} ${cropW} ${cropH}`} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070912" />
            <stop offset="70%" stopColor={C.nightBlue} />
            <stop offset="100%" stopColor="#1A2751" />
          </linearGradient>
          <radialGradient id="moonGlow">
            <stop offset="0%" stopColor="#FFF4D6" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#FFF4D6" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="torchGlow">
            <stop offset="0%" stopColor="#FFB347" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#FFB347" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="heroGlow">
            <stop offset="0%" stopColor={C.goldGlow} stopOpacity={0.35} />
            <stop offset="100%" stopColor={C.goldGlow} stopOpacity={0} />
          </radialGradient>
          <filter id="blur6"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>

        {/* langit */}
        <g transform={layer(0.2)}>
          <rect x={0} y={0} width={W} height={W} fill="url(#sky)" />
          {stars.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFFFFF" opacity={0.35 + 0.5 * s.tw} />
          ))}
          <circle cx={moonX} cy={moonY} r={260} fill="url(#moonGlow)" />
          <circle cx={moonX} cy={moonY} r={70} fill="#F6EBCB" stroke={INK} strokeWidth={4} />
          <circle cx={moonX - 22} cy={moonY - 18} r={14} fill="#000" opacity={0.08} />
          <circle cx={moonX + 25} cy={moonY + 20} r={9} fill="#000" opacity={0.08} />
        </g>

        {/* kota jauh di seberang air: siluet kubah & tembok */}
        <g transform={layer(0.35)}>
          <rect x={0} y={880} width={W} height={260} fill="#16223D" />
          <path d="M900 880 L900 820 L960 820 L960 800 L1010 800 L1010 830 Q1090 700 1170 830 L1170 800 L1230 800 L1230 840 L1330 840 L1330 790 L1360 790 L1360 840 L1500 840 L1500 810 Q1560 740 1620 810 L1620 840 L1920 840 L1920 880 Z" fill="#0F172C" stroke={INK} strokeWidth={3} />
          {Array.from({length: 14}, (_, i) => (
            <rect key={i} x={930 + i * 64} y={850} width={8} height={10} fill={C.goldGlow} opacity={0.35 + 0.3 * Math.sin(frame / 7 + i * 2)} />
          ))}
          <path d="M0 960 Q480 930 960 960 T1920 950" stroke="#2C3E66" strokeWidth={3} fill="none" opacity={0.6} />
        </g>

        {/* bukit tengah + jalur balok kayu */}
        <g transform={layer(0.7)}>
          <path d={`M0 1060 Q500 900 1100 860 Q1500 840 1920 900 L1920 1920 L0 1920 Z`} fill="#1C2433" stroke={INK} strokeWidth={5} />
          <path d={`M0 ${slopeY(0) + 40} L1920 ${slopeY(1920) + 40} L1920 1920 L0 1920 Z`} fill="#243045" stroke={INK} strokeWidth={5} />
          {/* balok kayu berlumur lemak */}
          {Array.from({length: 26}, (_, i) => {
            const x = 120 + i * 68;
            const y = slopeY(x) + 4;
            return <rect key={i} x={x - 30} y={y - 6} width={60} height={14} rx={6} fill="#6E4726" stroke={INK} strokeWidth={3} transform={`rotate(${-Math.atan(0.36) * 57.3} ${x} ${y})`} />;
          })}
          <circle cx={shipX} cy={slopeY(shipX) - 160} r={420} fill="url(#heroGlow)" />
          <Torch x={420} y={slopeY(420) + 70} seed={1} frame={frame} />
          <Torch x={1380} y={slopeY(1380) + 70} seed={2} frame={frame} />
          <Ship x={shipX} frame={frame} />
          {/* tali tarik */}
          <path d={`M${shipX + 320} ${slopeY(shipX + 320) - 70} L${shipX + 660} ${slopeY(shipX + 660) - 85}`} stroke="#C9A66B" strokeWidth={6} />
          {pullers.map((i) => {
            const px = shipX + 360 + i * 95;
            return (
              <Figure
                key={i}
                x={px}
                y={slopeY(px) + 2}
                height={230}
                facing="right"
                pose="pull"
                headwear="turban"
                expression={i === 1 ? 'determined' : 'deadpan'}
                skin={C.skin[(i + 1) % 4]}
                seed={i}
                shadow={false}
              />
            );
          })}
        </g>

        {/* rumput depan, buram */}
        <g transform={layer(1.5)} filter="url(#blur6)">
          <path d="M0 1520 Q300 1460 640 1510 Q760 1530 820 1920 L0 1920 Z" fill="#0A0E16" />
          <path d="M1920 1440 Q1600 1420 1380 1500 Q1300 1560 1280 1920 L1920 1920 Z" fill="#0A0E16" />
        </g>
      </svg>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};
