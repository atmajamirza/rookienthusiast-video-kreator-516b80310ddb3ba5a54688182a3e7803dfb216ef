import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {Vignette} from '../components/Vignette';
import {clamp} from '../lib/anim';
import {C, FONT} from '../theme';

const W = 1080;
const H = 1920;
const INK = '#111111';

const Frame: React.FC<{children: React.ReactNode; bg: string; zoom?: [number, number]; vig?: number; focus?: [number, number]}> = ({
  children,
  bg,
  zoom = [1, 1.08],
  vig = 0.5,
  focus = [W / 2, H / 2],
}) => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const z = interpolate(frame, [0, durationInFrames], zoom, clamp);
  return (
    <AbsoluteFill style={{backgroundColor: bg}}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`}>
        <g transform={`translate(${focus[0]} ${focus[1]}) scale(${z}) translate(${-focus[0]} ${-focus[1]})`}>{children}</g>
      </svg>
      <Vignette strength={vig} />
    </AbsoluteFill>
  );
};

// Profil samping bukit: jalur menanjak curam dari Bosporus ke puncak, lalu turun ke Tanduk Emas.
export const HillProfile: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const p = interpolate(frame, [2, durationInFrames - 6], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const pts: [number, number][] = [];
  for (let i = 0; i <= 60; i++) {
    const x = 1000 - (i / 60) * 920;
    const t = i / 60;
    const y = t < 0.62 ? 1320 - Math.pow(t / 0.62, 0.8) * 520 : 800 + Math.pow((t - 0.62) / 0.38, 1.4) * 470;
    pts.push([x, y]);
  }
  const k = Math.max(2, Math.round(p * pts.length));
  const d = pts.slice(0, k).map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
  const hill = `M-100 1400 L${pts.map((q) => `${q[0]} ${q[1] + 20}`).reverse().join(' L')} L1200 1400 L1200 2000 L-100 2000 Z`;
  return (
    <Frame bg={C.night} zoom={[1.05, 1.15]} focus={[540, 1000]} vig={0.6}>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#0E1426" />
      <rect x={-200} y={1290} width={1500} height={800} fill="#16233A" />
      <path d={hill} fill="#1E2636" stroke={INK} strokeWidth={6} />
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M-200 ${1180 + i * 260} H1400`} stroke="#ffffff" strokeOpacity={0.04} strokeWidth={2} />
      ))}
      <path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" opacity={0.6} />
      <path d={d} fill="none" stroke={C.gold} strokeWidth={12} strokeLinecap="round" strokeDasharray="26 16" />
      <text x={960} y={1370} textAnchor="end" fontFamily={FONT.title} fontStyle="italic" fontSize={40} fill="#8FA6B8" letterSpacing={6}>
        BOSPORUS
      </text>
      <text x={110} y={1370} textAnchor="start" fontFamily={FONT.title} fontStyle="italic" fontSize={40} fill="#8FA6B8" letterSpacing={6}>
        TANDUK EMAS
      </text>
    </Frame>
  );
};

// Balok kayu dilumuri lemak: kilap basah menyapu, tetesan dari sendok kayu.
export const GreaseLogs: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [4, 40], [-300, 1300], clamp);
  return (
    <Frame bg="#141017" zoom={[1, 1.1]} focus={[540, 1100]} vig={0.55}>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#221A16" />
      {Array.from({length: 60}, (_, i) => (
        <circle key={i} cx={random(`gx${i}`) * 1080} cy={random(`gy${i}`) * 1920} r={2 + random(`gr${i}`) * 4} fill="#2E241D" />
      ))}
      <circle cx={760} cy={600} r={520} fill="#FFB347" opacity={0.12} />
      {Array.from({length: 6}, (_, i) => {
        const y = 760 + i * 190;
        const wet = Math.max(0, Math.min(1, (sweep - 100 - i * 60) / 300));
        return (
          <g key={i} transform={`rotate(-8 540 ${y})`}>
            <rect x={-80} y={y - 55} width={1240} height={110} rx={55} fill="#6E4726" stroke={INK} strokeWidth={6} />
            <path d={`M-40 ${y - 20} H1120`} stroke="#5A3A1E" strokeWidth={6} />
            <path d={`M-40 ${y + 18} H1120`} stroke="#5A3A1E" strokeWidth={4} />
            <ellipse cx={-80} cy={y} rx={30} ry={55} fill="#8A5A30" stroke={INK} strokeWidth={5} />
            <path d={`M-60 ${y - 34} H${-60 + 1180 * wet}`} stroke="#F6E2B0" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
            <path d={`M-40 ${y - 10} H${-40 + 1100 * wet}`} stroke="#FFF4D6" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
          </g>
        );
      })}
      {/* ember & sendok */}
      <g transform="translate(860 520)">
        <path d="M-110 -80 L110 -80 L90 110 L-90 110 Z" fill="#5A3A1E" stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={-80} rx={110} ry={26} fill="#E8D2A0" stroke={INK} strokeWidth={6} />
        <path d="M-90 -30 H90 M-86 40 H86" stroke="#3A2414" strokeWidth={8} />
      </g>
      <path d="M700 380 L520 560" stroke="#8A5A30" strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={510} cy={575} rx={40} ry={22} fill="#8A5A30" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 9) % 26) / 26;
        return <ellipse key={i} cx={505} cy={600 + t * 170} rx={9} ry={13} fill="#F6E2B0" stroke={INK} strokeWidth={2} opacity={1 - t * 0.3} />;
      })}
    </Frame>
  );
};

// Naskah perkamen dengan nama penulis sejarah (sumber), diterangi lilin.
export const Manuscript: React.FC<{name: string}> = ({name}) => {
  const frame = useCurrentFrame();
  const flick = 0.9 + 0.1 * Math.sin(frame * 0.9);
  return (
    <Frame bg="#140C08" zoom={[1.02, 1.12]} focus={[540, 900]} vig={0.6}>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#2A1A10" />
      {Array.from({length: 14}, (_, i) => (
        <path key={i} d={`M-200 ${-100 + i * 160} H1400`} stroke="#1E120A" strokeWidth={8} />
      ))}
      <circle cx={880} cy={520} r={560 * flick} fill="#FFB347" opacity={0.18} />
      <g transform="rotate(-4 540 980)">
        <path d="M170 420 Q540 380 910 420 L930 1560 Q540 1600 150 1560 Z" fill={C.parchment} stroke={INK} strokeWidth={6} />
        <path d="M170 420 Q540 380 910 420 L930 1560 Q540 1600 150 1560 Z" fill="#C9A66B" opacity={0.18} />
        <text x={540} y={560} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={70} fill={INK} letterSpacing={6}>
          {name}
        </text>
        <path d="M300 600 H780" stroke={C.conflict} strokeWidth={5} />
        {Array.from({length: 13}, (_, i) => {
          const y = 680 + i * 62;
          const len = 520 + random(`ml${i}`) * 120;
          return (
            <path
              key={i}
              d={`M230 ${y} q40 -12 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`}
              stroke="#5A4630"
              strokeWidth={5}
              fill="none"
              strokeDasharray={`${len} 2000`}
            />
          );
        })}
      </g>
      <g transform="translate(900 620)">
        <rect x={-30} y={0} width={60} height={220} fill="#EFE3C8" stroke={INK} strokeWidth={5} />
        <path d={`M0 -10 Q-16 ${-50 * flick} 0 ${-80 * flick} Q16 ${-50 * flick} 0 -10 Z`} fill={C.goldGlow} stroke="#C46A1A" strokeWidth={3} />
      </g>
    </Frame>
  );
};

// Rantai besi di permukaan air (pagi), utuh, berkilau.
export const ChainClose: React.FC = () => {
  const frame = useCurrentFrame();
  const glint = ((frame * 22) % 2200) - 400;
  return (
    <Frame bg="#2B1E4A" zoom={[1.05, 1.14]} focus={[540, 1100]} vig={0.4}>
      <defs>
        <linearGradient id="cc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A2A5A" />
          <stop offset="100%" stopColor="#E08A64" />
        </linearGradient>
        <linearGradient id="cc-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B8806E" />
          <stop offset="100%" stopColor="#3A2E4E" />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={1500} height={1000} fill="url(#cc-sky)" />
      <path d="M-200 790 Q300 740 600 770 Q900 730 1300 780 L1300 820 L-200 820 Z" fill="#5B3A55" stroke={INK} strokeWidth={3} />
      <rect x={-200} y={810} width={1500} height={1400} fill="url(#cc-water)" />
      {Array.from({length: 14}, (_, i) => (
        <path key={i} d={`M${((i * 173 + frame) % 1400) - 200} ${860 + i * 80} q40 -10 80 0`} stroke="#F6D2A0" strokeOpacity={0.4} strokeWidth={4} fill="none" />
      ))}
      {Array.from({length: 4}, (_, i) => {
        const x = 40 + i * 340;
        const bob = Math.sin(frame / 12 + i) * 6;
        return <rect key={i} x={x - 110} y={1130 + bob} width={220} height={60} rx={30} fill="#5A3A1E" stroke={INK} strokeWidth={6} />;
      })}
      {Array.from({length: 13}, (_, i) => {
        const x = -60 + i * 100;
        const y = 1110 + Math.sin(frame / 12 + i * 0.4) * 5;
        const g = Math.max(0, 1 - Math.abs(x - glint) / 160);
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={i % 2 ? 62 : 58}
            ry={i % 2 ? 30 : 38}
            fill="none"
            stroke={g > 0.05 ? C.goldGlow : '#5C5C66'}
            strokeWidth={22}
            transform={i % 2 ? undefined : `rotate(0 ${x} ${y})`}
          />
        );
      })}
      {Array.from({length: 13}, (_, i) => {
        const x = -60 + i * 100;
        const y = 1110 + Math.sin(frame / 12 + i * 0.4) * 5;
        return <ellipse key={i} cx={x} cy={y} rx={i % 2 ? 62 : 58} ry={i % 2 ? 30 : 38} fill="none" stroke={INK} strokeWidth={4} />;
      })}
    </Frame>
  );
};

const DATES = (() => {
  const out: {d: number; m: string}[] = [];
  for (let d = 22; d <= 30; d++) out.push({d, m: 'APRIL'});
  for (let d = 1; d <= 29; d++) out.push({d, m: 'MEI'});
  return out;
})();

// Kalender: halaman robek beruntun dari 22 April sampai 29 Mei 1453.
export const Calendar: React.FC<{endAt: number}> = ({endAt}) => {
  const frame = useCurrentFrame();
  // percepatan: halaman pertama pelan, lalu makin cepat
  const t = interpolate(frame, [6, endAt], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const idx = Math.min(DATES.length - 1, Math.floor(t * (DATES.length - 1) + 0.0001));
  const cur = DATES[idx];
  const prev = DATES[Math.max(0, idx - 1)];
  const done = idx === DATES.length - 1;
  return (
    <Frame bg="#2A1A10" zoom={[1, done ? 1.14 : 1.06]} focus={[540, 940]} vig={0.55}>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#4A2E1A" />
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={-200 + i * 180} y={-200} width={170} height={2400} fill={i % 2 ? '#553620' : '#4A2E1A'} />
      ))}
      <path d="M540 380 L380 560 M540 380 L700 560" stroke={INK} strokeWidth={5} />
      <circle cx={540} cy={380} r={12} fill="#B88A3A" stroke={INK} strokeWidth={4} />
      <rect x={240} y={540} width={600} height={780} rx={14} fill="#F4F1EA" stroke={INK} strokeWidth={7} />
      <rect x={240} y={540} width={600} height={150} rx={14} fill={C.conflict} stroke={INK} strokeWidth={7} />
      <text x={540} y={640} textAnchor="middle" fontFamily={FONT.ui} fontWeight={700} fontSize={70} fill={C.cream} letterSpacing={8}>
        {cur.m}
      </text>
      <text x={540} y={1060} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={330} fill={done ? C.conflict : INK}>
        {cur.d}
      </text>
      <text x={540} y={1230} textAnchor="middle" fontFamily={FONT.ui} fontWeight={700} fontSize={56} fill="#5A4630" letterSpacing={10}>
        1453
      </text>
      {/* halaman yang baru robek terbang (hanya beberapa halaman pertama agar tidak ramai) */}
      {idx > 0 && idx <= 5 && !done
        ? (() => {
            const startOf = 6 + (endAt - 6) * Math.sqrt(idx / (DATES.length - 1));
            const age = frame - startOf;
            if (age < 0 || age > 9) return null;
            return (
              <g transform={`translate(${age * 55} ${-age * 38}) rotate(${age * 7} 840 540)`} opacity={1 - age / 9}>
                <rect x={240} y={690} width={600} height={630} rx={14} fill="#EDE6D8" stroke={INK} strokeWidth={6} />
                <text x={540} y={1060} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={300} fill={INK} opacity={0.75}>
                  {prev.d}
                </text>
              </g>
            );
          })()
        : null}
    </Frame>
  );
};
