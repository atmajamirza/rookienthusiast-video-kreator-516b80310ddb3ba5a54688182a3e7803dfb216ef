import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {Figure} from '../characters/Figure';
import {Vignette} from '../components/Vignette';
import {camAt, camTransform, CamKey} from '../lib/anim';
import {Galley} from '../props/Galley';
import {C} from '../theme';

// Adegan lereng bukit Galata (potret 1080x1920): kapal di atas dudukan ditarik naik dengan kerekan.
// Di latar: Tanduk Emas dan siluet Konstantinopel di seberangnya.
const W = 1080;
const H = 1920;
const INK = '#111111';
const CREST_X = 790;
const CREST_Y = 1090;
export const groundY = (x: number) => (x < CREST_X ? CREST_Y + (CREST_X - x) * 0.5 : CREST_Y + (x - CREST_X) * 0.36);
const SLOPE_DEG = -Math.atan(0.5) * (180 / Math.PI);

type Time = 'night' | 'dawn';

const Torch: React.FC<{x: number; y: number; seed: number; frame: number}> = ({x, y, seed, frame}) => {
  const f = 0.85 + 0.15 * Math.sin(frame * 0.9 + seed * 3) * Math.sin(frame * 0.37 + seed);
  return (
    <g>
      <circle cx={x} cy={y - 130} r={170 * f} fill="url(#hs-torch)" />
      <path d={`M${x} ${y} L${x} ${y - 115}`} stroke="#3A2414" strokeWidth={10} strokeLinecap="round" />
      <path d={`M${x - 14} ${y - 115} Q${x} ${y - 170 * f} ${x + 14} ${y - 115} Z`} fill={C.goldGlow} stroke="#C46A1A" strokeWidth={4} />
    </g>
  );
};

const Capstan: React.FC<{x: number; y: number; frame: number; turning: boolean}> = ({x, y, frame, turning}) => {
  const a = turning ? frame * 0.07 : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={70} ry={16} fill="rgba(0,0,0,0.35)" />
      <rect x={-34} y={-150} width={68} height={150} rx={10} fill="#6E4726" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => {
        const ang = a + (i * Math.PI) / 2;
        const dx = Math.cos(ang) * 130;
        const front = Math.sin(ang) > 0;
        return <path key={i} d={`M0 -110 L${dx} ${-110 + Math.sin(ang) * 16}`} stroke={front ? '#8A5A30' : '#4A2E1A'} strokeWidth={14} strokeLinecap="round" />;
      })}
      <ellipse cx={0} cy={-150} rx={36} ry={10} fill="#8A5A30" stroke={INK} strokeWidth={4} />
      {[-90, -60, -30].map((yy) => (
        <path key={yy} d={`M-34 ${yy} Q0 ${yy + 8} 34 ${yy}`} stroke="#C9A66B" strokeWidth={5} fill="none" />
      ))}
    </g>
  );
};

export const HillScene: React.FC<{
  time?: Time;
  shipFrom: number;
  shipTo: number;
  sailFrom?: number;
  sailTo?: number;
  sailStart?: number;
  sailDur?: number;
  rowing?: boolean;
  capstan?: boolean;
  pullers?: number;
  cam: CamKey[];
  glow?: number;
}> = ({time = 'night', shipFrom, shipTo, sailFrom = 0, sailTo = 0, sailStart = 0, sailDur = 18, rowing = false, capstan = true, pullers = 2, cam, glow = 0.6}) => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const t = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const shipX = shipFrom + (shipTo - shipFrom) * t;
  const sail = sailFrom + (sailTo - sailFrom) * Math.max(0, Math.min(1, (frame - sailStart) / sailDur));
  const c = camAt(frame, cam);
  const night = time === 'night';
  const shipScale = 0.9;
  const shipY = groundY(shipX) - 70 * shipScale;
  const bowX = shipX + 300 * shipScale * Math.cos((SLOPE_DEG * Math.PI) / 180);
  const bowY = shipY + 300 * shipScale * Math.sin((SLOPE_DEG * Math.PI) / 180) - 20;

  const stars = Array.from({length: 70}, (_, i) => ({x: random(`hx${i}`) * W, y: random(`hy${i}`) * 900, r: 1 + random(`hr${i}`) * 2.2}));
  // Paralaks: lapisan jauh bergerak lebih sedikit dari kamera.
  const par = (depth: number) => camTransform({x: W / 2 + (c.x - W / 2) * depth, y: H / 2 + (c.y - H / 2) * depth, z: 1 + (c.z - 1) * depth}, W, H);

  return (
    <AbsoluteFill style={{backgroundColor: night ? C.night : '#2B1E4A'}}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
            {night ? (
              <>
                <stop offset="0%" stopColor="#070912" />
                <stop offset="60%" stopColor={C.nightBlue} />
                <stop offset="100%" stopColor="#1E2C58" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#2B1E4A" />
                <stop offset="38%" stopColor="#7A3E63" />
                <stop offset="62%" stopColor="#D9785F" />
                <stop offset="100%" stopColor="#F4C186" />
              </>
            )}
          </linearGradient>
          <radialGradient id="hs-torch">
            <stop offset="0%" stopColor="#FFB347" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#FFB347" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="hs-hero">
            <stop offset="0%" stopColor={C.goldGlow} stopOpacity={(night ? 0.42 : 0.6) * glow + 0.08} />
            <stop offset="100%" stopColor={C.goldGlow} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="hs-orb">
            <stop offset="0%" stopColor={night ? '#FFF4D6' : '#FFE3A8'} stopOpacity={0.6} />
            <stop offset="100%" stopColor={night ? '#FFF4D6' : '#FFE3A8'} stopOpacity={0} />
          </radialGradient>
          <filter id="hs-blur"><feGaussianBlur stdDeviation="7" /></filter>
        </defs>

        <g transform={par(0.15)}>
          <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#hs-sky)" />
          {night ? stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={0.35 + 0.45 * (0.5 + 0.5 * Math.sin(frame / 9 + i))} />) : null}
          {night ? (
            <>
              <circle cx={830} cy={430} r={250} fill="url(#hs-orb)" />
              <circle cx={830} cy={430} r={66} fill="#F6EBCB" stroke={INK} strokeWidth={4} />
              <circle cx={810} cy={414} r={13} fill="#000" opacity={0.08} />
            </>
          ) : (
            <circle cx={300} cy={930} r={420} fill="url(#hs-orb)" />
          )}
          {/* awan tipis */}
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={((i * 420 + frame * (0.6 + i * 0.2)) % 1500) - 200} cy={260 + i * 170} rx={180} ry={26} fill={night ? '#22305A' : '#F0A98A'} opacity={night ? 0.5 : 0.45} />
          ))}
        </g>

        {/* Konstantinopel di seberang Tanduk Emas */}
        <g transform={par(0.35)}>
          <rect x={-400} y={930} width={W + 800} height={300} fill={night ? '#16223D' : '#B86B6B'} opacity={night ? 1 : 0.55} />
          <path
            d="M-200 930 L-200 880 L60 880 L60 860 L120 860 L120 880 L260 880 Q340 770 420 880 L420 850 L470 850 L470 800 L490 800 L490 850 L620 850 L620 870 L760 870 Q810 820 860 870 L1000 870 L1000 850 L1040 850 L1040 880 L1300 880 L1300 930 Z"
            fill={night ? '#0F172C' : '#5B3A55'}
            stroke={INK}
            strokeWidth={3}
          />
          {night
            ? Array.from({length: 16}, (_, i) => (
                <rect key={i} x={30 + i * 66} y={892} width={8} height={10} fill={C.goldGlow} opacity={0.35 + 0.3 * Math.sin(frame / 7 + i * 2)} />
              ))
            : null}
          <path d="M-300 990 Q300 970 700 990 T1400 985" stroke={night ? '#2C3E66' : '#F6D2A0'} strokeWidth={4} fill="none" opacity={0.7} />
          <path d="M-300 1040 Q200 1025 600 1040 T1400 1035" stroke={night ? '#2C3E66' : '#F6D2A0'} strokeWidth={3} fill="none" opacity={0.5} />
        </g>

        {/* lereng, jalur kayu, kapal, kerekan */}
        <g transform={par(1)}>
          <path d={`M-400 ${groundY(-400)} L${CREST_X} ${CREST_Y} L1500 ${groundY(1500)} L1500 2400 L-400 2400 Z`} fill={night ? '#1E2636' : '#5A4A5C'} stroke={INK} strokeWidth={5} />
          <path d={`M-400 ${groundY(-400) + 50} L${CREST_X} ${CREST_Y + 50} L1500 ${groundY(1500) + 50} L1500 2400 L-400 2400 Z`} fill={night ? '#253048' : '#6B5568'} />
          {/* rumput */}
          {Array.from({length: 40}, (_, i) => {
            const gx = -300 + i * 45;
            const gy = groundY(gx) + 60 + (i % 4) * 30;
            return <path key={i} d={`M${gx} ${gy} l6 -18 M${gx + 10} ${gy} l2 -22 M${gx + 18} ${gy} l-4 -16`} stroke={night ? '#33405E' : '#7F6A7C'} strokeWidth={3} />;
          })}
          {/* balok kayu berlemak */}
          {Array.from({length: 30}, (_, i) => {
            const x = -260 + i * 52;
            if (x > CREST_X + 380) return null;
            const y = groundY(x) + 6;
            const ang = x < CREST_X ? SLOPE_DEG : 19.8;
            return (
              <g key={i} transform={`rotate(${ang} ${x} ${y})`}>
                <rect x={x - 22} y={y - 8} width={44} height={16} rx={8} fill="#6E4726" stroke={INK} strokeWidth={3} />
                <path d={`M${x - 14} ${y - 4} L${x + 12} ${y - 4}`} stroke="#E8C78A" strokeWidth={3} opacity={0.55} />
              </g>
            );
          })}
          <circle cx={shipX} cy={shipY - 120} r={480} fill="url(#hs-hero)" />
          <Torch x={140} y={groundY(140) + 90} seed={1} frame={frame} />
          {capstan ? <Torch x={960} y={groundY(960) + 70} seed={2} frame={frame} /> : null}
          {/* tali */}
          {capstan ? <path d={`M${bowX} ${bowY} L${CREST_X + 10} ${CREST_Y - 110}`} stroke="#C9A66B" strokeWidth={6} /> : null}
          <g transform={`translate(${shipX} ${shipY}) rotate(${SLOPE_DEG}) scale(${shipScale})`}>
            <Galley frame={frame} sail={sail} rowing={rowing} rowers={rowing} cradle glow={glow} />
          </g>
          {Array.from({length: pullers}, (_, i) => {
            const u = (i + 1) / (pullers + 1);
            const px = bowX + (CREST_X - 60 - bowX) * u;
            return (
              <Figure key={i} x={px} y={groundY(px) + 4} height={210} facing="right" pose="pull" headwear="turban" expression={i % 2 ? 'determined' : 'deadpan'} skin={C.skin[(i + 1) % 4]} seed={i + 3} shadow={false} />
            );
          })}
          {capstan ? (
            <>
              <Capstan x={CREST_X + 10} y={CREST_Y + 2} frame={frame} turning />
              <Figure x={CREST_X + 150} y={groundY(CREST_X + 150) + 2} height={210} facing="left" pose="point" headwear="turban" expression="determined" skin={C.skin[2]} seed={9} shadow={false} />
            </>
          ) : null}
        </g>

        {/* rumput depan buram */}
        <g transform={par(1.6)} filter="url(#hs-blur)">
          <path d="M-300 1700 Q200 1620 560 1690 Q640 1720 660 2400 L-300 2400 Z" fill={night ? '#090C14' : '#2A1E2C'} />
        </g>
      </svg>
      <Vignette strength={night ? 0.6 : 0.4} />
    </AbsoluteFill>
  );
};
