import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Counter} from '../../components/Counter';
import {InfoPlate} from '../../components/InfoPlate';
import {StampTag} from '../../components/StampTag';
import {Subtitles, SubStyle, Word} from '../../components/Subtitles';
import WORDS from '../kapal-di-atas-bukit.words.json';
import {TypedCard} from '../../components/TypedCard';
import {Vignette} from '../../components/Vignette';
import {clamp, lerp, prog} from '../../lib/anim';
import {Chain, CITY, CityMap1453, Dot, HORN_WALL, P, RouteLine, routePoint, ShipIcon} from '../../map/CityMap1453';
import {HillScene} from '../../scenes/HillScene';
import {Calendar, ChainClose, GreaseLogs, HillProfile, Manuscript} from '../../scenes/Inserts';
import {MehmedTent} from '../../scenes/MehmedTent';
import {SeaWallDawn} from '../../scenes/SeaWallDawn';
import {C, FONT, FPS} from '../../theme';

// Pilot Shorts: "Malam Ketika Kapal Ottoman Menyeberangi Bukit" (VO ElevenLabs 65,8 dtk).
// Semua titik potong (detik) diambil dari kapal-di-atas-bukit.timings.json: potongan jatuh di tengah jeda bicara.
export const KAPAL_DURATION = Math.round(66.3 * FPS);
const f = (s: number) => Math.round(s * FPS);

const Seq: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => (
  <Sequence from={f(from)} durationInFrames={f(to) - f(from)}>
    {children}
  </Sequence>
);

// ——— Peta 1: rantai, kapal terpental, lalu 4 kapal bantuan (20 April) ———
const MapChainAndRelief: React.FC = () => (
  <CityMap1453
    cam={[
      {f: 0, x: 470, y: 730, z: 1.0},
      {f: 48, x: 610, y: 680, z: 1.9},
      {f: 140, x: 655, y: 676, z: 2.5},
      {f: 175, x: 615, y: 840, z: 1.45},
      {f: 280, x: 650, y: 770, z: 1.8},
    ]}
  >
    {(cam, fr) => {
      const inv = 1 / cam.z;
      // kapal Ottoman maju ke rantai lalu terpental (lokal 98–140)
      const hit = prog(fr, 98, 118, Easing.in(Easing.quad));
      const back = prog(fr, 118, 140, Easing.out(Easing.quad));
      const gx = lerp(lerp(770, 680, hit), 740, back);
      const shake = fr > 116 && fr < 126 ? Math.sin(fr * 2.5) * 4 : 0;
      // 4 kapal bantuan dari Marmara (lokal 150–275), dikepung galai kecil yang tertinggal
      const r = prog(fr, 150, 272, Easing.inOut(Easing.sin));
      const rc: [number, number] = [lerp(560, 700, r), lerp(1260, 770, r)];
      return (
        <g>
          <Chain progress={prog(fr, 30, 62, Easing.out(Easing.quad))} inv={inv} glint={((fr % 60) / 60) * 1.4} />
          {fr < 150 ? <ShipIcon x={gx} y={674 + shake} size={40} flip /> : null}
          {fr >= 150
            ? [
                [0, 0],
                [34, 18],
                [-30, 26],
                [8, 48],
              ].map(([dx, dy], i) => <ShipIcon key={i} x={rc[0] + dx * 1.3} y={rc[1] + dy * 1.3} size={52} kind="relief" />)
            : null}
          {fr >= 150
            ? Array.from({length: 9}, (_, i) => {
                const ang = (i / 9) * Math.PI * 2 + fr * 0.03;
                const lag = 0.35 + (i % 3) * 0.12;
                const rr = prog(fr, 150, 272, Easing.inOut(Easing.sin)) * (1 - lag);
                const cx = lerp(560, 700, rr);
                const cy = lerp(1260, 770, rr);
                return <ShipIcon key={i} x={cx + Math.cos(ang) * 105} y={cy + Math.sin(ang) * 70 + 20} size={28} flip={i % 2 === 0} />;
              })
            : null}
        </g>
      );
    }}
  </CityMap1453>
);

// ——— Peta 2: jalur darat di balik Galata ———
const MapRoute: React.FC = () => (
  <CityMap1453
    cam={[
      {f: 0, x: 580, y: 560, z: 1.45},
      {f: 80, x: 510, y: 450, z: 1.95},
      {f: 157, x: 500, y: 470, z: 1.85},
    ]}
  >
    {(cam, fr) => {
      const inv = 1 / cam.z;
      return (
        <g>
          <Chain progress={1} inv={inv} glint={((fr % 60) / 60) * 1.4} />
          {[0, 1, 2, 3, 4].map((i) => (
            <ShipIcon key={i} x={676 + (i % 2) * 26} y={300 + i * 22} size={22} flip />
          ))}
          <RouteLine progress={prog(fr, 6, 80, Easing.inOut(Easing.quad))} inv={inv} />
        </g>
      );
    }}
  </CityMap1453>
);

// ——— Peta 3 (malam): ±70 kapal mengalir ke Tanduk Emas ———
const HORN_SLOTS: [number, number][] = Array.from({length: 16}, (_, i) => [380 - (i % 8) * 32 - Math.floor(i / 8) * 10, 545 - (i % 8) * 13 + Math.floor(i / 8) * 22]);
const MapNightFleet: React.FC = () => (
  <CityMap1453
    night
    cam={[
      {f: 0, x: 520, y: 470, z: 1.75},
      {f: 115, x: 450, y: 500, z: 1.9},
    ]}
  >
    {(cam, fr) => {
      const inv = 1 / cam.z;
      return (
        <g>
          <Chain progress={1} inv={inv} />
          <RouteLine progress={1} inv={inv} color="#B9902F" />
          {HORN_SLOTS.map((slot, i) => {
            const t = (fr - i * 5) / 42;
            if (t < 0) return <ShipIcon key={i} x={668} y={330 + (i % 4) * 12} size={18} flip opacity={0.9} />;
            if (t < 1) {
              const [x, y] = routePoint(t);
              return <ShipIcon key={i} x={x} y={y} size={20} flip />;
            }
            const s = prog(fr - i * 5, 42, 54);
            const [ex, ey] = routePoint(0.999);
            return <ShipIcon key={i} x={lerp(ex, slot[0], s)} y={lerp(ey, slot[1], s)} size={20} flip />;
          })}
        </g>
      );
    }}
  </CityMap1453>
);

// ——— Peta 4: tembok Tanduk Emas kini harus dijaga; pembela merenggang ———
const LAND_POS: [number, number][] = Array.from({length: 16}, (_, i) => [104 + Math.sin(i) * 3, 480 + i * 33]);
const HORN_POS: [number, number][] = [
  [180, 478],
  [250, 508],
  [330, 548],
  [410, 594],
  [480, 632],
  [550, 668],
  [620, 700],
];
const MOVERS = [1, 3, 5, 7, 9, 11, 13];
const MapWalls: React.FC = () => (
  <CityMap1453
    cam={[
      {f: 0, x: 380, y: 740, z: 1.15},
      {f: 141, x: 400, y: 720, z: 1.28},
    ]}
  >
    {(cam, fr) => {
      const inv = 1 / cam.z;
      const glow = prog(fr, 4, 20);
      const pulse = 0.55 + 0.45 * Math.sin(fr / 5);
      return (
        <g>
          <Chain progress={1} inv={inv} />
          {HORN_SLOTS.slice(0, 10).map((s, i) => (
            <ShipIcon key={i} x={s[0]} y={s[1]} size={20} flip />
          ))}
          <path d={HORN_WALL} fill="none" stroke={C.conflict} strokeWidth={26 * inv} strokeLinecap="round" opacity={0.25 * glow} />
          <path d={HORN_WALL} fill="none" stroke={C.conflict} strokeWidth={10 * inv} strokeLinecap="round" opacity={glow * pulse} />
          {LAND_POS.map((p, i) => {
            const mi = MOVERS.indexOf(i);
            if (mi < 0) return <Dot key={i} x={p[0]} y={p[1]} r={8} />;
            const m = prog(fr, 36 + mi * 6, 80 + mi * 6, Easing.inOut(Easing.cubic));
            const target = HORN_POS[mi];
            return <Dot key={i} x={lerp(p[0], target[0], m)} y={lerp(p[1], target[1] + 10, m)} r={8} />;
          })}
        </g>
      );
    }}
  </CityMap1453>
);

// ——— Peta 5: Konstantinopel jatuh (perubahan warna, tanpa kekerasan) ———
const MapFall: React.FC = () => (
  <CityMap1453 cam={[{f: 0, x: 400, y: 740, z: 1.12}, {f: 48, x: 400, y: 735, z: 1.2}]}>
    {(cam, fr) => {
      const flip = prog(fr, 14, 20);
      const ring = prog(fr, 14, 40);
      return (
        <g>
          <path d={CITY} fill={C.byzantine} opacity={0.35 * (1 - flip)} />
          <path d={CITY} fill={C.muslim} opacity={0.4 * flip} />
          {ring > 0 && ring < 1 ? <circle cx={P.city[0]} cy={P.city[1] - 20} r={60 + ring * 260} fill="none" stroke={C.muslim} strokeWidth={8 / cam.z} opacity={1 - ring} /> : null}
          <Chain progress={1} inv={1 / cam.z} />
        </g>
      );
    }}
  </CityMap1453>
);

const AgeLine: React.FC<{start: number}> = ({start}) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  return (
    <span style={{opacity: interpolate(frame, [start, start + 6], [0, 1], clamp)}}>
      USIA <Counter from={15} to={21} start={start} duration={18} /> TAHUN
    </span>
  );
};

const FinalTitle: React.FC<{start: number}> = ({start}) => {
  const frame = useCurrentFrame() - start;
  const {width, height} = useVideoConfig();
  if (frame < 0) return null;
  const lines = [{t: 'KAPAL'}, {t: 'DI ATAS'}, {t: 'BUKIT', accent: true}];
  const size = width * 0.135;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: height * 0.16}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,6,20,0.65) 0%, rgba(10,6,20,0.0) 45%)', opacity: interpolate(frame, [0, 10], [0, 1], clamp)}} />
      {lines.map((l, i) => {
        const t = frame - i * 8;
        const o = interpolate(t, [0, 7], [0, 1], clamp);
        const y = interpolate(t, [0, 9], [26, 0], {...clamp, easing: Easing.out(Easing.cubic)});
        return (
          <div
            key={i}
            style={{
              position: 'relative',
              fontFamily: FONT.title,
              fontWeight: 700,
              fontSize: size,
              letterSpacing: size * 0.05,
              lineHeight: 1.02,
              color: l.accent ? C.gold : C.cream,
              textShadow: l.accent ? `0 0 ${size * 0.45}px rgba(255,217,121,0.6)` : '0 6px 22px rgba(0,0,0,0.6)',
              opacity: o,
              transform: `translateY(${y}px)`,
            }}
          >
            {l.t}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Subtitle disembunyikan saat kartu hitam (teksnya sudah di layar).
const NO_SUB: [number, number][] = [
  [4.38, 8.64],
  [21.72, 24.28],
  [50.55, 52.58],
];

export const KapalDiAtasBukit: React.FC<{subtitle?: SubStyle | 'none'}> = ({subtitle = 'none'}) => {
  return (
    <AbsoluteFill style={{backgroundColor: C.black}}>
      <Audio src={staticFile('audio/kapal-di-atas-bukit.mp3')} />

      {/* 1 · Fajar di tembok laut (0–4,38) */}
      <Seq from={0} to={2.9}>
        <SeaWallDawn shot="back" cam={[{f: 0, x: 540, y: 1250, z: 1.0}, {f: 87, x: 540, y: 1200, z: 1.1}]} />
      </Seq>
      <Seq from={2.9} to={4.38}>
        <SeaWallDawn shot="faces" cam={[{f: 0, x: 540, y: 1100, z: 1.0}, {f: 44, x: 540, y: 1080, z: 1.06}]} />
      </Seq>
      <Seq from={0} to={4.38}>
        <StampTag text="22 APRIL 1453" side="left" startFrame={8} />
      </Seq>

      {/* 2 · Kartu: Kapal-kapal Ottoman… (4,38–8,64) */}
      <Seq from={4.38} to={8.64}>
        <TypedCard
          parts={[
            {text: 'Kapal-kapal Ottoman…', at: f(4.68 - 4.38), dur: f(1.2)},
            {text: 'sudah ada di dalam', at: f(6.43 - 4.38), dur: f(0.85), newline: true},
            {text: 'pelabuhan mereka.', at: f(7.3 - 4.38), dur: f(0.85), newline: true},
          ]}
        />
      </Seq>

      {/* 3–5 · Peta: rantai, kapal terpental, 20 April (8,64–17,97) */}
      <Seq from={8.64} to={17.97}>
        <MapChainAndRelief />
        <Vignette strength={0.35} />
        <StampTag text="20 APRIL 1453" side="right" startFrame={f(13.7 - 8.64)} />
      </Seq>

      {/* 6 · Tenda Mehmed (17,97–21,72) */}
      <Seq from={17.97} to={20.3}>
        <MehmedTent cam={[{f: 0, x: 540, y: 960, z: 1.0}, {f: 70, x: 545, y: 900, z: 1.14}]} />
      </Seq>
      <Seq from={20.3} to={21.72}>
        <MehmedTent cam={[{f: 0, x: 560, y: 800, z: 2.05}, {f: 43, x: 560, y: 795, z: 2.12}]} />
      </Seq>
      <Seq from={17.97} to={21.72}>
        <InfoPlate
          label="SULTAN OTTOMAN"
          value={
            <>
              MEHMED II
              <div style={{fontSize: '0.5em', color: C.cream, marginTop: 6}}>
                <AgeLine start={f(19.0 - 17.97)} />
              </div>
            </>
          }
          start={6}
        />
      </Seq>

      {/* 7 · Kartu: lewat darat (21,72–24,28) */}
      <Seq from={21.72} to={24.28}>
        <TypedCard
          parts={[
            {text: 'Kalau tak bisa', at: f(21.94 - 21.72), dur: f(0.5)},
            {text: 'lewat laut…', at: f(22.5 - 21.72), dur: f(0.45), newline: true},
            {text: 'lewat darat.', at: f(23.58 - 21.72), dur: f(0.42), accent: 'darat', newline: true},
          ]}
        />
      </Seq>

      {/* 8 · Peta: jalur darat ±1,5 km (24,28–29,50) */}
      <Seq from={24.28} to={29.5}>
        <MapRoute />
        <Vignette strength={0.35} />
        <InfoPlate label="JALUR DARAT" value={<>± <Counter to={1.5} decimals={1} start={8} duration={28} /> KM</>} start={f(27.23 - 24.28) - 8} side="right" />
      </Seq>

      {/* 9–10 · Sisipan: menanjak curam, balok berlemak */}
      <Seq from={29.5} to={30.73}>
        <HillProfile />
      </Seq>
      <Seq from={30.73} to={32.48}>
        <GreaseLogs />
      </Seq>

      {/* 11 · Kapal ditarik (32,48–38,36) */}
      <Seq from={32.48} to={35.2}>
        <HillScene shipFrom={300} shipTo={340} cam={[{f: 0, x: 470, y: 1150, z: 1.0}, {f: 82, x: 480, y: 1135, z: 1.06}]} pullers={2} />
      </Seq>
      <Seq from={35.2} to={38.36}>
        <HillScene shipFrom={342} shipTo={380} cam={[{f: 0, x: 700, y: 1060, z: 1.55}, {f: 95, x: 690, y: 1050, z: 1.62}]} pullers={2} />
      </Seq>

      {/* 12 · Kritovoulos → layar terkembang */}
      <Seq from={38.36} to={40.0}>
        <Manuscript name="KRITOVOULOS" />
      </Seq>
      <Seq from={40.0} to={41.62}>
        <HillScene shipFrom={384} shipTo={390} sailFrom={0} sailTo={1} sailStart={3} sailDur={16} pullers={0} capstan={false} cam={[{f: 0, x: 400, y: 1110, z: 1.5}, {f: 49, x: 400, y: 1095, z: 1.57}]} />
      </Seq>

      {/* 13 · Mendayung di atas tanah */}
      <Seq from={41.62} to={45.03}>
        <HillScene shipFrom={390} shipTo={404} sailFrom={1} sailTo={1} rowing pullers={0} capstan={false} cam={[{f: 0, x: 420, y: 1215, z: 1.85}, {f: 102, x: 430, y: 1205, z: 1.95}]} />
      </Seq>

      {/* 14 · Peta malam: ±70 kapal (45,03–48,86) */}
      <Seq from={45.03} to={48.86}>
        <MapNightFleet />
        <Vignette strength={0.55} />
        <InfoPlate label="KAPAL MASUK TANDUK EMAS" value={<>± <Counter to={70} start={6} duration={70} /></>} start={2} side="right" />
      </Seq>

      {/* 15–16 · Rantai utuh → kartu */}
      <Seq from={48.86} to={50.55}>
        <ChainClose />
      </Seq>
      <Seq from={50.55} to={52.58}>
        <TypedCard
          parts={[
            {text: 'Tapi…', at: f(50.74 - 50.55), dur: f(0.35)},
            {text: 'sudah tidak berguna.', at: f(51.44 - 50.55), dur: f(0.8), newline: true},
          ]}
        />
      </Seq>

      {/* 17 · Tembok lebih panjang, pasukan sama (52,58–57,27) */}
      <Seq from={52.58} to={57.27}>
        <MapWalls />
        <Vignette strength={0.35} />
      </Seq>

      {/* 18 · 37 hari kemudian → kota jatuh */}
      <Seq from={57.27} to={59.04}>
        <Calendar endAt={f(58.75 - 57.27)} />
      </Seq>
      <Seq from={59.04} to={60.65}>
        <MapFall />
        <Vignette strength={0.35} />
      </Seq>

      {/* 19 · Penutup: kapal di puncak saat fajar + judul */}
      <Seq from={60.65} to={66.3}>
        <HillScene time="dawn" shipFrom={520} shipTo={560} sailFrom={1} sailTo={1} glow={1} pullers={2} cam={[{f: 0, x: 610, y: 960, z: 1.32}, {f: 170, x: 600, y: 945, z: 1.24}]} />
        <FinalTitle start={f(64.2 - 60.65)} />
      </Seq>
      {subtitle !== 'none' ? <Subtitles words={WORDS as Word[]} style={subtitle} hide={NO_SUB} /> : null}
    </AbsoluteFill>
  );
};
