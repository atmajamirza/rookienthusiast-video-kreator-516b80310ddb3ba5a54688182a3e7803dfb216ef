import React from 'react';
import {Easing} from 'remotion';
import {lerp, prog} from '../lib/anim';
import {C, FONT} from '../theme';
import {Chain, CityMap1453, P, RouteLine, routePoint, ShipIcon} from '../map/CityMap1453';

// Preset peta yang bisa dipakai ulang dari shot list. Tambah preset baru di sini.
export type PetaPreset = 'rantai' | 'jalur-malam';

const Label: React.FC<{x: number; y: number; t: string; inv: number; anchor?: 'start' | 'end'}> = ({x, y, t, inv, anchor = 'start'}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT.ui} fontWeight={700} fontSize={15 * inv} letterSpacing={1.5 * inv} fill={C.ink} stroke={C.parchment} strokeWidth={4 * inv} paintOrder="stroke">
    {t}
  </text>
);

const HORN_SLOTS: [number, number][] = Array.from({length: 16}, (_, i) => [380 - (i % 8) * 32 - Math.floor(i / 8) * 10, 545 - (i % 8) * 13 + Math.floor(i / 8) * 22]);

export const PetaShot: React.FC<{preset: PetaPreset; durasi: number}> = ({preset, durasi: n}) => {
  if (preset === 'rantai') {
    return (
      <CityMap1453
        cam={[
          {f: 0, x: 480, y: 700, z: 1.0},
          {f: Math.round(n * 0.45), x: 640, y: 668, z: 2.3},
          {f: n, x: 645, y: 670, z: 2.5},
        ]}
      >
        {(cam, fr) => {
          const inv = 1 / cam.z;
          const ch = prog(fr, n * 0.2, n * 0.75, Easing.inOut(Easing.quad));
          const lab = prog(fr, n * 0.35, n * 0.5);
          return (
            <g>
              <Chain progress={ch} inv={inv} glint={((fr % 50) / 50) * 1.4} />
              {[0, 1, 2, 3].map((i) => (
                <ShipIcon key={i} x={600 - i * 22} y={640 + (i % 2) * 22} size={18} kind="relief" opacity={prog(fr, n * 0.6, n * 0.8)} />
              ))}
              <g opacity={lab}>
                <Label x={P.mouthS[0] + 14} y={P.mouthS[1] + 6} t="MENARA EUGENIUS" inv={inv} />
                <Label x={P.mouthN[0] + 14} y={P.mouthN[1] - 4} t="MENARA GALATA" inv={inv} />
              </g>
            </g>
          );
        }}
      </CityMap1453>
    );
  }
  // jalur-malam: jalur darat + kapal mengalir turun ke Tanduk Emas
  return (
    <CityMap1453 night cam={[{f: 0, x: 540, y: 470, z: 1.6}, {f: n, x: 460, y: 500, z: 1.9}]}>
      {(cam, fr) => {
        const inv = 1 / cam.z;
        const step = Math.max(3, Math.floor(n / 40));
        const travel = Math.max(30, Math.floor(n * 0.35));
        return (
          <g>
            <Chain progress={1} inv={inv} />
            <RouteLine progress={prog(fr, 0, n * 0.3)} inv={inv} color="#B9902F" />
            {HORN_SLOTS.map((slot, i) => {
              const t = (fr - n * 0.15 - i * step) / travel;
              if (t < 0) return <ShipIcon key={i} x={668} y={330 + (i % 4) * 12} size={18} flip opacity={0.9} />;
              if (t < 1) {
                const [x, y] = routePoint(t);
                return <ShipIcon key={i} x={x} y={y} size={20} flip />;
              }
              const s = Math.min(1, (t - 1) * 3);
              const [ex, ey] = routePoint(0.999);
              return <ShipIcon key={i} x={lerp(ex, slot[0], s)} y={lerp(ey, slot[1], s)} size={20} flip />;
            })}
          </g>
        );
      }}
    </CityMap1453>
  );
};
