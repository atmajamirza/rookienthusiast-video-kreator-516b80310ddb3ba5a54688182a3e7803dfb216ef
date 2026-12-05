import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {C, FONT} from '../theme';

const INK = '#111111';

// Ikon channel: panji (bendera berekor dua) berkibar di tiang, berlatar lingkaran emas tipis.
export const Pennant: React.FC<{size: number; ring?: boolean}> = ({size, ring = true}) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    {ring ? <circle cx={100} cy={100} r={84} fill="none" stroke={C.gold} strokeWidth={4} opacity={0.85} /> : null}
    {/* tiang */}
    <path d="M62 40 L62 168" stroke={C.gold} strokeWidth={9} strokeLinecap="round" />
    <circle cx={62} cy={36} r={9} fill={C.gold} stroke={INK} strokeWidth={3} />
    {/* panji berekor dua */}
    <path
      d="M66 48 C96 40 122 58 150 50 L132 76 L156 100 C128 108 98 92 66 100 Z"
      fill={C.conflict}
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path d="M70 56 C96 50 118 64 140 60" fill="none" stroke="#E8574F" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    <path d="M66 48 C96 40 122 58 150 50" fill="none" stroke={C.gold} strokeWidth={3} />
    <path d="M66 100 C98 92 128 108 156 100" fill="none" stroke={C.gold} strokeWidth={3} />
  </svg>
);

const Stars: React.FC<{w: number; h: number; n: number}> = ({w, h, n}) => (
  <>
    {Array.from({length: n}, (_, i) => (
      <circle key={i} cx={random(`bx${i}`) * w} cy={random(`by${i}`) * h} r={1 + random(`br${i}`) * 2.6} fill="#fff" opacity={0.25 + random(`bo${i}`) * 0.5} />
    ))}
  </>
);

export const BrandAvatar: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1E2C58 0%, #0E1116 70%)', justifyContent: 'center', alignItems: 'center'}}>
    <svg width={800} height={800} style={{position: 'absolute'}}>
      <Stars w={800} h={800} n={40} />
    </svg>
    <Pennant size={620} />
  </AbsoluteFill>
);

export const BrandWatermark: React.FC = () => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
    <div style={{width: 150, height: 150, borderRadius: 75, background: 'rgba(14,17,22,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <Pennant size={140} />
    </div>
  </AbsoluteFill>
);

// Banner 2560x1440. Area aman semua perangkat: 1546x423 di tengah → semua teks & ikon di dalamnya.
export const BrandBanner: React.FC = () => {
  const W = 2560;
  const H = 1440;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #070912 0%, ${C.nightBlue} 45%, #2A1E3F 62%, #7A3E63 78%, #D9785F 100%)`}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="bb-glow">
            <stop offset="0%" stopColor={C.goldGlow} stopOpacity={0.35} />
            <stop offset="100%" stopColor={C.goldGlow} stopOpacity={0} />
          </radialGradient>
        </defs>
        <Stars w={W} h={H * 0.6} n={160} />
        <circle cx={W / 2} cy={H / 2} r={760} fill="url(#bb-glow)" />
        {/* siluet kota bersejarah: kubah & menara di bawah area aman */}
        <path
          d={`M0 ${H} L0 1060 L200 1060 L200 1010 L260 1010 L260 1060 L470 1060 Q560 930 650 1060 L650 1020 L700 1020 L700 960 L720 960 L720 1020 L860 1020 L860 1060 L1010 1060 Q1080 1000 1150 1060 L1410 1060 Q1530 900 1650 1060 L1650 1010 L1690 1010 L1690 940 L1710 940 L1710 1010 L1880 1010 L1880 1060 L2050 1060 Q2120 990 2190 1060 L2560 1060 L2560 ${H} Z`}
          fill="#0B0F1C"
        />
        {Array.from({length: 26}, (_, i) => (
          <rect key={i} x={120 + i * 92} y={1090 + (i % 3) * 14} width={10} height={14} fill={C.goldGlow} opacity={0.25 + (i % 4) * 0.1} />
        ))}
        {/* garis peta tipis */}
        <path d="M0 780 C500 720 800 860 1280 800 S2100 700 2560 790" fill="none" stroke={C.gold} strokeOpacity={0.12} strokeWidth={3} strokeDasharray="18 14" />
      </svg>
      {/* area aman 1546x423 */}
      <div
        style={{
          position: 'absolute',
          left: (W - 1546) / 2,
          top: (H - 423) / 2,
          width: 1546,
          height: 423,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 46,
        }}
      >
        <Pennant size={260} />
        <div style={{display: 'flex', flexDirection: 'column', whiteSpace: 'nowrap'}}>
          <div style={{fontFamily: FONT.title, fontWeight: 700, fontSize: 112, letterSpacing: 6, color: C.cream, lineHeight: 1, textShadow: '0 8px 30px rgba(0,0,0,0.6)'}}>
            PANJI <span style={{color: C.gold}}>SEJARAH</span>
          </div>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 38, letterSpacing: 5, color: C.cream, opacity: 0.88, marginTop: 20}}>
            KISAH PENAKLUKAN & PAHLAWAN ISLAM
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cover Facebook Page: 1702x630 (2x dari 851x315). Desktop menampilkan penuh; HP memotong sisi kiri-kanan,
// dan foto profil menutupi sudut kiri bawah → semua teks di tengah, lebar ≤ 1100 px.
export const BrandFbCover: React.FC = () => {
  const W = 1702;
  const H = 630;
  const city = (y: number) =>
    `M0 ${H} L0 ${y} L120 ${y} L120 ${y - 30} L160 ${y - 30} L160 ${y} L300 ${y} Q360 ${y - 80} 420 ${y} L420 ${y - 26} L452 ${y - 26} L452 ${y - 70} L464 ${y - 70} L464 ${y - 26} L560 ${y} L680 ${y} Q726 ${y - 40} 772 ${y} L940 ${y} Q1020 ${y - 100} 1100 ${y} L1100 ${y - 30} L1126 ${y - 30} L1126 ${y - 76} L1138 ${y - 76} L1138 ${y - 30} L1250 ${y - 30} L1250 ${y} L1360 ${y} Q1408 ${y - 44} 1456 ${y} L${W} ${y} L${W} ${H} Z`;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #070912 0%, ${C.nightBlue} 40%, #2A1E3F 62%, #7A3E63 82%, #D9785F 100%)`}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="fc-glow">
            <stop offset="0%" stopColor={C.goldGlow} stopOpacity={0.32} />
            <stop offset="100%" stopColor={C.goldGlow} stopOpacity={0} />
          </radialGradient>
        </defs>
        <Stars w={W} h={H * 0.6} n={90} />
        <ellipse cx={W / 2} cy={H * 0.44} rx={620} ry={300} fill="url(#fc-glow)" />
        <path d="M0 420 C360 380 560 470 851 430 S1400 380 1702 440" fill="none" stroke={C.gold} strokeOpacity={0.14} strokeWidth={3} strokeDasharray="16 12" />
        <path d={city(560)} fill="#0B0F1C" />
        {Array.from({length: 18}, (_, i) => (
          <rect key={i} x={70 + i * 92} y={584 + (i % 3) * 10} width={8} height={11} fill={C.goldGlow} opacity={0.25 + (i % 4) * 0.1} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: (W - 1100) / 2, top: 120, width: 1100, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT.title, fontWeight: 700, fontSize: 96, letterSpacing: 5, color: C.cream, lineHeight: 1, whiteSpace: 'nowrap', textShadow: '0 6px 24px rgba(0,0,0,0.6)'}}>
          PANJI <span style={{color: C.gold}}>SEJARAH</span>
        </div>
        <div style={{width: 120, height: 3, background: C.gold, opacity: 0.8, margin: '22px 0 20px'}} />
        <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: C.cream, opacity: 0.9, whiteSpace: 'nowrap'}}>
          KISAH PENAKLUKAN &amp; PAHLAWAN ISLAM
        </div>
      </div>
    </AbsoluteFill>
  );
};
