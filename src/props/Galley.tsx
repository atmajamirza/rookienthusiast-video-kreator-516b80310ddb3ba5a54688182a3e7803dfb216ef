import React from 'react';
import {C} from '../theme';

const INK = '#111111';

// Kapal galai Ottoman tampak samping. Unit lokal: panjang ±330, lunas di y≈40.
export const Galley: React.FC<{
  frame: number;
  sail?: number; // 0 = tergulung, 1 = terkembang
  rowing?: boolean;
  rowers?: boolean;
  cradle?: boolean;
  glow?: number; // 0..1 kilau emas (objek utama)
  hull?: string;
}> = ({frame, sail = 0, rowing = false, rowers = false, cradle = false, glow = 0.6, hull = '#5E3A20'}) => {
  const s = Math.max(0, Math.min(1, sail));
  // Titik bawah layar lateen: dari menempel di tiang layar (tergulung) ke bawah (terkembang).
  const lx = -170 + (20 - -170) * (1 - s) + -0 * s;
  const ly = -270 * (1 - s) + -70 * s;
  const billow = 40 * s + Math.sin(frame / 11) * 6 * s;
  const oars = Array.from({length: 11}, (_, i) => i);
  return (
    <g>
      {cradle ? (
        <g>
          <rect x={-270} y={34} width={540} height={20} rx={6} fill="#6E4726" stroke={INK} strokeWidth={5} />
          {[-220, -90, 40, 170].map((x) => (
            <g key={x}>
              <path d={`M${x} 34 L${x - 18} -10 M${x + 40} 34 L${x + 58} -10`} stroke="#5A3A1E" strokeWidth={10} strokeLinecap="round" />
              <circle cx={x + 20} cy={64} r={16} fill="#3A2414" stroke={INK} strokeWidth={5} />
              <circle cx={x + 20} cy={64} r={4} fill="#C9A66B" />
            </g>
          ))}
        </g>
      ) : null}
      {/* pendayung */}
      {rowers
        ? oars.map((i) => {
            const px = -220 + i * 42;
            const lean = rowing ? Math.sin(frame / 7 + i * 0.12) * 7 : 0;
            return (
              <g key={i} transform={`translate(${px + lean} -52)`}>
                <circle cx={0} cy={0} r={17} fill={C.skin[(i * 3) % 4]} stroke={INK} strokeWidth={4} />
                <path d="M-17 -4 Q0 -34 17 -4 Q0 -12 -17 -4Z" fill={C.cream} stroke={INK} strokeWidth={3} />
              </g>
            );
          })
        : null}
      {/* lambung */}
      <path d="M-300 -40 Q-312 30 -230 40 L240 40 Q330 20 332 -62 L300 -40 Z" fill={hull} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-292 -22 L310 -22" stroke="#6E4726" strokeWidth={11} />
      <path d="M-282 6 L292 6" stroke="#2E1C10" strokeWidth={6} />
      {oars.map((i) => (
        <circle key={i} cx={-220 + i * 42} cy={-14} r={4} fill="#1E120A" />
      ))}
      <path d="M-298 -40 L304 -40" stroke={C.gold} strokeWidth={4} opacity={0.35 + 0.6 * glow} />
      {/* buritan & haluan */}
      <path d="M-300 -40 Q-330 -80 -300 -110" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M332 -62 L380 -70" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      {/* dayung: hanya saat mendayung, mengayun di udara di depan lambung */}
      {rowing
        ? oars.map((i) => {
            const px = -220 + i * 42;
            const phase = Math.sin(frame / 7 + i * 0.12);
            const ang = 34 + 26 * phase;
            return (
              <g key={i} transform={`translate(${px} -18) rotate(${ang})`}>
                <path d="M0 0 L-4 120" stroke="#2E1C10" strokeWidth={8} strokeLinecap="round" />
                <path d="M-4 100 L-7 140" stroke="#3A2414" strokeWidth={15} strokeLinecap="round" />
              </g>
            );
          })
        : null}
      {/* tiang */}
      <path d="M0 -40 L0 -340" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      {/* layar lateen */}
      <path
        d={`M-170 -230 Q${(-170 + lx) / 2 - billow} ${(-230 + ly) / 2 + billow * 0.3} ${lx} ${ly} Q${(lx + 190) / 2 + billow * 0.6} ${(ly - 320) / 2 + billow} 190 -322 Z`}
        fill={C.cream}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
        opacity={s > 0.02 ? 1 : 0}
      />
      {s > 0.3 ? <path d={`M-60 -250 Q${-40 + billow * 0.3} -170 -50 -95`} stroke={INK} strokeOpacity={0.25} strokeWidth={4} fill="none" /> : null}
      <path d="M-180 -228 L198 -326" stroke="#3A2414" strokeWidth={13} strokeLinecap="round" />
      {s < 0.6 ? (
        <path d="M-150 -232 Q10 -252 178 -314" stroke={C.cream} strokeWidth={24 * (1 - s)} strokeLinecap="round" fill="none" />
      ) : null}
      {/* panji merah polos */}
      <path d={`M0 -340 L${72 + Math.sin(frame / 5) * 7} ${-328 + Math.sin(frame / 4) * 5} L0 -306 Z`} fill={C.conflict} stroke={INK} strokeWidth={4} />
    </g>
  );
};
