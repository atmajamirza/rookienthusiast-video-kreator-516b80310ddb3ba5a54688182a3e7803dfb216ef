import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, Video} from 'remotion';
import {ChapterCard} from '../components/ChapterCard';
import {StampTag} from '../components/StampTag';
import {Word} from '../components/Subtitles';
import {TypedCard, TypedPart} from '../components/TypedCard';
import {Vignette} from '../components/Vignette';
import {clamp, lerp, prog} from '../lib/anim';
import {MapScene} from '../map/MapScene';
import {C, FONT, FPS} from '../theme';
import {PetaPreset, PetaShot} from './Peta';

// ————————————————————————————————————————————————————————————————
// Template Video Panjang 16:9 berbasis data (1920x1080, 30 fps).
// Mendukung: bab (ChapterCard), kartu (TypedCard), peta-wilayah (MapScene),
// peta-kota (CityMap1453), gambar (Ken Burns 16:9), dan klip (Flow 16:9).
// ————————————————————————————————————————————————————————————————

type Dasar = {
  id: string;
  dari: number;
  sampai: number;
  cap?: string;
  capSisi?: 'left' | 'right';
  judul?: string[];
  vignette?: number;
};

export type LongShot =
  | (Dasar & {jenis: 'bab'; nomor?: string; judulBab: string})
  | (Dasar & {jenis: 'klip'; src: string | null; durasiKlip?: number; mulai?: number; ket?: string; zoom?: number})
  | (Dasar & {jenis: 'gambar'; src: string; gerak?: 'masuk' | 'keluar' | 'geser-kiri' | 'geser-kanan'})
  | (Dasar & {jenis: 'kartu'; baris: string[]; aksen?: string})
  | (Dasar & {jenis: 'peta-kota'; preset: PetaPreset})
  | (Dasar & {jenis: 'peta-wilayah'; fokus: 'bizantium' | 'bosporus'});

export type LongConfig = {
  audio: string;
  durasi: number;
  words: Word[];
  shots: LongShot[];
  subtitle?: boolean;
};

export const durasiFrameLong = (cfg: LongConfig) => Math.round(cfg.durasi * FPS);
const f = (s: number) => Math.round(s * FPS);

// ——— jenis: klip (Flow 16:9) ———
const Klip: React.FC<{s: Extract<LongShot, {jenis: 'klip'}>}> = ({s}) => {
  if (!s.src) return <Placeholder id={s.id} ket={s.ket} />;
  const shotDur = Math.max(0.5, s.sampai - s.dari);
  const clipAvail = Math.max(0.5, (s.durasiKlip ?? 8) - (s.mulai ?? 0));
  const rate = s.durasiKlip && shotDur > clipAvail ? Math.max(0.65, clipAvail / shotDur) : 1;
  return (
    <Video
      src={staticFile(s.src)}
      muted
      loop
      playbackRate={rate}
      trimBefore={s.mulai ? Math.round(s.mulai * FPS) : undefined}
      style={{width: '100%', height: '100%', objectFit: 'cover', transform: s.zoom ? `scale(${s.zoom})` : undefined}}
    />
  );
};

// ——— jenis: gambar diam 16:9 + Ken Burns halus ———
const Gambar: React.FC<{s: Extract<LongShot, {jenis: 'gambar'}>}> = ({s}) => {
  const frame = useCurrentFrame();
  const n = Math.max(1, f(s.sampai - s.dari));
  const t = prog(frame, 0, n, Easing.inOut(Easing.sin));
  const g = s.gerak ?? 'masuk';
  const scale = g === 'keluar' ? lerp(1.14, 1.03, t) : g === 'masuk' ? lerp(1.03, 1.14, t) : 1.12;
  const x = g === 'geser-kiri' ? lerp(3.5, -3.5, t) : g === 'geser-kanan' ? lerp(-3.5, 3.5, t) : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: C.black}}>
      <Img
        src={staticFile(s.src)}
        style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${x}%) scale(${scale})`}}
      />
    </AbsoluteFill>
  );
};

// ——— jenis: kartu hitam mengetik ———
const Kartu: React.FC<{s: Extract<LongShot, {jenis: 'kartu'}>; words: Word[]}> = ({s, words}) => {
  const dalam = words.filter((w) => w.s >= s.dari - 0.05 && w.s < s.sampai);
  let k = 0;
  const parts: TypedPart[] = s.baris.map((b, i) => {
    const n = b.split(/\s+/).filter(Boolean).length;
    const ws = dalam.slice(k, k + n);
    k += n;
    const a = ws[0]?.s ?? s.dari + 0.2;
    const e = ws[ws.length - 1]?.e ?? a + 0.8;
    return {
      text: b,
      at: f(a - s.dari),
      dur: Math.max(6, f(e - a)),
      newline: i > 0,
      accent: s.aksen && b.includes(s.aksen) ? s.aksen : undefined,
    };
  });
  return <TypedCard parts={parts} />;
};

// ——— jenis: peta wilayah (MapScene 16:9) ———
const PetaWilayah: React.FC<{fokus: 'bizantium' | 'bosporus'; durasi: number}> = ({fokus, durasi}) => {
  if (fokus === 'bosporus') {
    return (
      <MapScene
        center={[28.9, 41.05]}
        scale={7800}
        camera={{
          from: {center: [28.3, 40.9], zoom: 1.0},
          to: {center: [29.05, 41.1], zoom: 2.3},
          start: 0,
          end: Math.max(30, durasi - 10),
        }}
        seaLabels={[
          {at: [30.6, 41.9], text: 'LAUT HITAM'},
          {at: [28.1, 40.7], text: 'LAUT MARMARA'},
        ]}
        pins={[
          {at: [28.955, 41.012], label: 'KONSTANTINOPEL', appear: 8, color: C.byzantine, side: 'left', big: true},
          {at: [29.056, 41.084], label: 'RUMELI HISARI', appear: 28, color: C.muslim, side: 'right'},
          {at: [26.56, 41.68], label: 'EDIRNE', appear: 45, color: C.muslim, side: 'left'},
        ]}
      />
    );
  }
  return (
    <MapScene
      center={[28.5, 40.6]}
      scale={5200}
      camera={{
        from: {center: [28.2, 40.4], zoom: 1.0},
        to: {center: [28.95, 41.0], zoom: 2.2},
        start: 0,
        end: Math.max(30, durasi - 10),
      }}
      seaLabels={[
        {at: [31.2, 42.4], text: 'LAUT HITAM'},
        {at: [25.2, 38.6], text: 'LAUT AEGEA'},
      ]}
      pins={[
        {at: [28.955, 41.012], label: 'KONSTANTINOPEL', appear: 8, color: C.byzantine, side: 'right', big: true},
        {at: [26.56, 41.68], label: 'EDIRNE', appear: 26, color: C.muslim, side: 'left'},
        {at: [29.06, 40.19], label: 'BURSA', appear: 40, color: C.muslim, side: 'right'},
      ]}
    />
  );
};

// ——— placeholder jika aset belum ada ———
const Placeholder: React.FC<{id: string; ket?: string}> = ({id, ket}) => {
  const {height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg,#241d2e,#100d15)', justifyContent: 'center', alignItems: 'center', padding: '0 10%'}}>
      <div style={{fontFamily: FONT.ui, fontWeight: 700, color: C.gold, fontSize: height * 0.06}}>{id}</div>
      {ket ? <div style={{fontFamily: FONT.ui, color: C.cream, fontSize: height * 0.032, marginTop: 18, textAlign: 'center', opacity: 0.75}}>{ket}</div> : null}
    </AbsoluteFill>
  );
};

// ——— judul penutup 16:9 ———
const JudulLong: React.FC<{baris: string[]}> = ({baris}) => {
  const frame = useCurrentFrame();
  const {height} = useVideoConfig();
  const size = height * 0.072;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <AbsoluteFill style={{background: 'rgba(8,6,14,0.58)', opacity: interpolate(frame, [0, 12], [0, 1], clamp)}} />
      {baris.map((t, i) => {
        const fr = frame - i * 8;
        const last = i === baris.length - 1;
        return (
          <div
            key={i}
            style={{
              position: 'relative',
              fontFamily: FONT.title,
              fontWeight: 700,
              fontSize: size,
              lineHeight: 1.15,
              letterSpacing: size * 0.04,
              textAlign: 'center',
              color: last ? C.gold : C.cream,
              textShadow: last ? `0 0 ${size * 0.45}px rgba(255,217,121,0.55)` : '0 6px 22px rgba(0,0,0,0.7)',
              opacity: interpolate(fr, [0, 9], [0, 1], clamp),
              transform: `translateY(${interpolate(fr, [0, 10], [22, 0], {...clamp, easing: Easing.out(Easing.cubic)})}px)`,
            }}
          >
            {t}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ——— Subtitle 16:9 dokumenter-karaoke (proporsional untuk 1920x1080) ———
type Chunk = {words: Word[]; s: number; e: number};
const LEAD = 0.06;

const chunkifyLong = (words: Word[]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) out.push({words: cur, s: cur[0].s, e: cur[cur.length - 1].e});
    cur = [];
  };
  words.forEach((w, i) => {
    const prev = words[i - 1];
    if (cur.length && prev && prev.sent !== w.sent) flush();
    const len = cur.map((x) => x.w).join(' ').length + w.w.length + 1;
    if (cur.length >= 10 || (cur.length && len > 56)) flush();
    cur.push(w);
    if (/[,.…?!:]$/.test(w.w) && cur.length >= 4) flush();
  });
  flush();
  return out.map((c, i) => ({...c, e: Math.min(out[i + 1]?.s ?? c.e + 0.35, c.e + 0.35)}));
};

const SubtitlesLong: React.FC<{words: Word[]; hide: [number, number][]}> = ({words, hide}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const chunks = React.useMemo(() => chunkifyLong(words), [words]);
  const t = frame / fps;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;

  const c = chunks.find((x) => t >= x.s - LEAD && t < x.e);
  if (!c) return null;

  const opacity = interpolate(t, [c.s - LEAD, c.s - LEAD + 0.1, c.e - 0.1, c.e], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: height * 0.055, pointerEvents: 'none'}}>
      <div
        style={{
          maxWidth: width * 0.78,
          background: 'rgba(10,10,14,0.72)',
          borderRadius: 12,
          padding: '12px 26px',
          fontFamily: FONT.ui,
          fontWeight: 600,
          fontSize: height * 0.035,
          lineHeight: 1.32,
          textAlign: 'center',
          opacity,
          boxShadow: '0 6px 24px rgba(0,0,0,0.45)',
        }}
      >
        {c.words.map((w, i) => {
          const next = c.words[i + 1];
          const active = t >= w.s - LEAD && (next ? t < next.s - LEAD : true);
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                margin: '0 0.18em',
                color: active ? C.gold : C.cream,
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ——— Fade transisi tipis antar shot ———
const ShotWrapper: React.FC<{durasi: number; children: React.ReactNode}> = ({durasi, children}) => {
  const frame = useCurrentFrame();
  const fade = Math.min(10, Math.floor(durasi / 6));
  const opacity = interpolate(frame, [0, fade, Math.max(fade + 1, durasi - fade), durasi], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

export const LongDariShotList: React.FC<{cfg: LongConfig}> = ({cfg}) => {
  const hide: [number, number][] = cfg.shots
    .filter((s) => s.jenis === 'kartu' || s.jenis === 'bab')
    .map((s) => [s.dari, s.sampai]);

  return (
    <AbsoluteFill style={{backgroundColor: C.black}}>
      <Audio src={staticFile(cfg.audio)} />
      {cfg.shots.map((s) => {
        const dur = Math.max(1, f(s.sampai) - f(s.dari));
        return (
          <Sequence key={s.id} from={f(s.dari)} durationInFrames={dur} name={`${s.id} · ${s.jenis}`}>
            <ShotWrapper durasi={dur}>
              {s.jenis === 'bab' ? <ChapterCard number={s.nomor} title={s.judulBab} /> : null}
              {s.jenis === 'klip' ? <Klip s={s} /> : null}
              {s.jenis === 'gambar' ? <Gambar s={s} /> : null}
              {s.jenis === 'kartu' ? <Kartu s={s} words={cfg.words} /> : null}
              {s.jenis === 'peta-kota' ? <PetaShot preset={s.preset} durasi={dur} /> : null}
              {s.jenis === 'peta-wilayah' ? <PetaWilayah fokus={s.fokus} durasi={dur} /> : null}
              {s.jenis !== 'kartu' && s.jenis !== 'bab' ? <Vignette strength={s.vignette ?? 0.35} /> : null}
              {s.cap ? <StampTag text={s.cap} side={s.capSisi ?? 'left'} startFrame={8} /> : null}
              {s.judul ? <JudulLong baris={s.judul} /> : null}
            </ShotWrapper>
          </Sequence>
        );
      })}
      {cfg.subtitle !== false ? <SubtitlesLong words={cfg.words} hide={hide} /> : null}
    </AbsoluteFill>
  );
};

