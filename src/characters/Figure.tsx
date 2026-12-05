import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../theme';

export type Expression = 'neutral' | 'happy' | 'surprised' | 'determined' | 'worried' | 'deadpan';
export type Pose = 'idle' | 'point' | 'pull' | 'raise';
export type Headwear = 'none' | 'turban' | 'helmet' | 'cap';

export type FigureProps = {
  x: number; // posisi telapak kaki (px)
  y: number;
  height?: number; // tinggi total (px)
  skin?: string;
  outfit?: string;
  outfitDark?: string;
  sash?: string;
  headwear?: Headwear;
  headwearColor?: string;
  expression?: Expression;
  pose?: Pose;
  facing?: 'left' | 'right';
  faceless?: boolean; // WAJIB untuk sahabat: tanpa wajah, kepala diganti cahaya lembut
  back?: boolean; // tampak belakang: tanpa wajah, tangan di sisi
  talking?: boolean;
  seed?: number; // membedakan ritme kedip & napas antar karakter
  shadow?: boolean;
};

const INK = '#111111';

// Karakter 2D kepala bulat. Unit lokal: tinggi 420, telapak kaki di y=0.
export const Figure: React.FC<FigureProps> = ({
  x,
  y,
  height = 420,
  skin = C.skin[1],
  outfit = C.muslim,
  outfitDark = '#1F5A40',
  sash = C.gold,
  headwear = 'none',
  headwearColor = C.cream,
  expression = 'neutral',
  pose = 'idle',
  facing = 'right',
  faceless = false,
  talking = false,
  seed = 0,
  shadow = true,
  back = false,
}) => {
  const frame = useCurrentFrame();
  const s = height / 420;
  const dir = facing === 'right' ? 1 : -1;
  const bob = Math.sin((frame + seed * 17) / 18) * 3;
  const blinkCycle = (frame + 40 + seed * 31) % 96;
  const blinking = blinkCycle < 3 && frame > 2;
  const mouthOpen = talking ? (Math.sin((frame + seed) * 1.3) * 0.5 + 0.5) * (Math.sin(frame * 0.37) > -0.3 ? 1 : 0.2) : 0;
  const pullPhase = pose === 'pull' ? Math.sin((frame + seed * 9) / 6) : 0;

  // Geometri
  const legTop = -95;
  const torsoCy = -180 + bob;
  const headCy = -335 + bob;
  const headR = 70;
  const shoulderY = torsoCy - 55;
  const sw = 9; // tebal garis tangan & kaki
  const lean = pose === 'pull' ? -10 * dir : 0; // condong ke belakang saat menarik

  const arm = (side: 1 | -1) => {
    // side: 1 = tangan depan (arah hadap), -1 = tangan belakang
    const sx = 50 * side * dir;
    const sy = shoulderY;
    let ex: number, ey: number, hx: number, hy: number;
    if (pose === 'point' && side === 1) {
      ex = sx + 70 * dir; ey = sy - 20; hx = sx + 140 * dir; hy = sy - 50;
    } else if (pose === 'raise' && side === 1) {
      ex = sx + 25 * dir; ey = sy - 70; hx = sx + 30 * dir; hy = sy - 150;
    } else if (pose === 'pull') {
      const k = pullPhase * 10;
      ex = sx + 55 * dir; ey = sy + 30; hx = 130 * dir + k * dir; hy = sy + 20 + (side === 1 ? -6 : 6);
    } else {
      ex = sx + 12 * side * dir; ey = sy + 60; hx = sx + 14 * side * dir; hy = sy + 115;
    }
    return (
      <g key={side}>
        <path d={`M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={13} fill={skin} stroke={INK} strokeWidth={4} />
      </g>
    );
  };

  const eyes = () => {
    if (faceless || back) return null;
    const ex = 22;
    const ey = headCy - 5;
    const fx = 14 * dir; // wajah sedikit menghadap arah
    const ry = blinking ? 1.5 : expression === 'surprised' ? 11 : 9;
    const rx = expression === 'surprised' ? 9 : 7;
    const brow = (bx: number, tilt: number) => (
      <path d={`M${bx - 12} ${ey - 22 + tilt} L${bx + 12} ${ey - 22 - tilt}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    );
    const tilt = expression === 'determined' ? 4 : expression === 'worried' ? -4 : expression === 'surprised' ? 0 : 0;
    const browLift = expression === 'surprised' ? -6 : 0;
    return (
      <g transform={`translate(${fx} ${browLift})`}>
        <ellipse cx={-ex} cy={ey} rx={rx} ry={ry} fill={INK} />
        <ellipse cx={ex} cy={ey} rx={rx} ry={ry} fill={INK} />
        <g transform={`translate(0 ${-browLift})`}>
          {brow(-ex, tilt)}
          {brow(ex, -tilt)}
        </g>
      </g>
    );
  };

  const mouth = () => {
    if (faceless || back) return null;
    const mx = 14 * dir;
    const my = headCy + 30;
    if (talking && mouthOpen > 0.15) {
      return <ellipse cx={mx} cy={my} rx={12} ry={4 + mouthOpen * 9} fill="#5A1F1A" stroke={INK} strokeWidth={4} />;
    }
    switch (expression) {
      case 'happy':
        return <path d={`M${mx - 18} ${my - 4} Q${mx} ${my + 16} ${mx + 18} ${my - 4}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case 'surprised':
        return <ellipse cx={mx} cy={my + 2} rx={8} ry={10} fill="#5A1F1A" stroke={INK} strokeWidth={4} />;
      case 'worried':
        return <path d={`M${mx - 16} ${my + 6} Q${mx} ${my - 6} ${mx + 16} ${my + 6}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case 'determined':
      case 'deadpan':
        return <path d={`M${mx - 15} ${my} L${mx + 15} ${my}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      default:
        return <path d={`M${mx - 14} ${my} Q${mx} ${my + 9} ${mx + 14} ${my}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    }
  };

  const hat = () => {
    if (headwear === 'turban') {
      return (
        <g>
          <path d={`M-74 ${headCy - 20} Q-80 ${headCy - 110} 0 ${headCy - 118} Q80 ${headCy - 110} 74 ${headCy - 20} Q0 ${headCy - 40} -74 ${headCy - 20}Z`} fill={headwearColor} stroke={INK} strokeWidth={5} />
          {[-40, -10, 20].map((o) => (
            <path key={o} d={`M${o - 30} ${headCy - 30} Q${o} ${headCy - 95} ${o + 45} ${headCy - 104}`} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={4} />
          ))}
          <path d={`M-20 ${headCy - 112} Q0 ${headCy - 150} 20 ${headCy - 112}`} fill={C.conflict} stroke={INK} strokeWidth={4} />
        </g>
      );
    }
    if (headwear === 'helmet') {
      return (
        <g>
          <path d={`M-76 ${headCy - 12} Q-76 ${headCy - 92} 0 ${headCy - 104} Q76 ${headCy - 92} 76 ${headCy - 12}Z`} fill={headwearColor} stroke={INK} strokeWidth={5} />
          <path d={`M0 ${headCy - 104} L0 ${headCy - 135}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d={`M-60 ${headCy - 55} Q0 ${headCy - 75} 60 ${headCy - 55}`} fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={5} />
        </g>
      );
    }
    if (headwear === 'cap') {
      return <path d={`M-72 ${headCy - 18} Q-70 ${headCy - 82} 0 ${headCy - 86} Q70 ${headCy - 82} 72 ${headCy - 18} Q0 ${headCy - 34} -72 ${headCy - 18}Z`} fill={headwearColor} stroke={INK} strokeWidth={5} />;
    }
    return null;
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {shadow ? <ellipse cx={22} cy={4} rx={95} ry={16} fill="rgba(0,0,0,0.35)" /> : null}
      <g transform={`rotate(${lean} 0 0)`}>
        {/* kaki */}
        <path d={`M-22 ${legTop} L-26 -6`} stroke={INK} strokeWidth={sw + 2} strokeLinecap="round" />
        <path d={`M22 ${legTop} L26 -6`} stroke={INK} strokeWidth={sw + 2} strokeLinecap="round" />
        <ellipse cx={-26 + 8 * dir} cy={-4} rx={18} ry={9} fill={INK} />
        <ellipse cx={26 + 8 * dir} cy={-4} rx={18} ry={9} fill={INK} />
        {/* tangan belakang */}
        {arm(-1)}
        {back ? arm(1) : null}
        {/* badan: jubah berlapis */}
        <ellipse cx={0} cy={torsoCy} rx={72} ry={92} fill={outfit} stroke={INK} strokeWidth={5} />
        <path d={`M-66 ${torsoCy + 40} Q0 ${torsoCy + 62} 66 ${torsoCy + 40} L60 ${torsoCy + 62} Q0 ${torsoCy + 95} -60 ${torsoCy + 62}Z`} fill={outfitDark} />
        <path d={`M-10 ${torsoCy - 88} L-4 ${torsoCy + 88}`} stroke={outfitDark} strokeWidth={8} />
        <path d={`M-70 ${torsoCy + 8} Q0 ${torsoCy + 26} 70 ${torsoCy + 8} L70 ${torsoCy + 26} Q0 ${torsoCy + 44} -70 ${torsoCy + 26}Z`} fill={sash} stroke={INK} strokeWidth={3} />
        <path d={`M-40 ${torsoCy - 70} Q-55 ${torsoCy - 20} -48 ${torsoCy + 30}`} fill="none" stroke="#ffffff" strokeOpacity={0.18} strokeWidth={6} />
        <ellipse cx={0} cy={torsoCy} rx={72} ry={92} fill="none" stroke={INK} strokeWidth={5} />
        {/* kepala */}
        {faceless ? (
          <g>
            <defs>
              <radialGradient id={`glow-${seed}`}>
                <stop offset="0%" stopColor={C.goldGlow} stopOpacity={0.95} />
                <stop offset="70%" stopColor={C.cream} stopOpacity={0.85} />
                <stop offset="100%" stopColor={C.cream} stopOpacity={0} />
              </radialGradient>
            </defs>
            <circle cx={0} cy={headCy} r={headR * 1.5} fill={`url(#glow-${seed})`} />
            <circle cx={0} cy={headCy} r={headR} fill={C.cream} stroke={INK} strokeWidth={5} />
          </g>
        ) : (
          <g>
            <circle cx={0} cy={headCy} r={headR} fill={skin} stroke={INK} strokeWidth={5} />
            <path d={`M${-headR * 0.55 * dir} ${headCy + headR * 0.6} A${headR} ${headR} 0 0 ${dir > 0 ? 0 : 1} ${-headR * 0.95 * dir} ${headCy - headR * 0.1}`} fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth={14} />
            <path d={`M${headR * 0.5 * dir} ${headCy - headR * 0.8} A${headR} ${headR} 0 0 ${dir > 0 ? 1 : 0} ${headR * 0.9 * dir} ${headCy - headR * 0.2}`} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />
            {back ? <path d={`M${-headR * 0.75} ${headCy + headR * 0.35} Q0 ${headCy + headR * 0.75} ${headR * 0.75} ${headCy + headR * 0.35}`} fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={10} /> : null}
            {eyes()}
            {mouth()}
          </g>
        )}
        {hat()}
        {/* tangan depan */}
        {back ? null : arm(1)}
      </g>
    </g>
  );
};
