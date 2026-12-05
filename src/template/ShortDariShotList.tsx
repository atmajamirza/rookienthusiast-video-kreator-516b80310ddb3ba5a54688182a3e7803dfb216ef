import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {StampTag} from '../components/StampTag';
import {Subtitles, Word} from '../components/Subtitles';
import {TypedCard, TypedPart} from '../components/TypedCard';
import {Vignette} from '../components/Vignette';
import {clamp, lerp, prog} from '../lib/anim';
import {C, FONT, FPS} from '../theme';
import {PetaPreset, PetaShot} from './Peta';

// ————————————————————————————————————————————————————————————————
// Template Short berbasis data: satu video = satu objek ShortConfig.
// Waktu dalam DETIK pada audio VO. Subtitle karaoke otomatis (disembunyikan saat kartu).
// ————————————————————————————————————————————————————————————————

type Dasar = {id: string; dari: number; sampai: number; cap?: string; capSisi?: 'left' | 'right'; judul?: string[]; vignette?: number};
export type Shot =
  | (Dasar & {jenis: 'klip'; src: string | null; durasiKlip?: number; mulai?: number; ket?: string; zoom?: number})
  | (Dasar & {jenis: 'gambar'; src: string; gerak?: 'masuk' | 'keluar' | 'geser-kiri' | 'geser-kanan'})
  | (Dasar & {jenis: 'kartu'; baris: string[]; aksen?: string})
  | (Dasar & {jenis: 'peta'; preset: PetaPreset});

export type ShortConfig = {audio: string; durasi: number; words: Word[]; shots: Shot[]; subtitle?: boolean};

export const durasiFrame = (cfg: ShortConfig) => Math.round(cfg.durasi * FPS);
const f = (s: number) => Math.round(s * FPS);

// ——— jenis: klip (Flow) ———
const Klip: React.FC<{s: Extract<Shot, {jenis: 'klip'}>}> = ({s}) => {
  const len = s.sampai - s.dari;
  if (!s.src) return <Placeholder id={s.id} ket={s.ket} />;
  // Perlambat/percepat agar klip pas mengisi shot (maks ±25%); sisanya tahan di frame terakhir.
  const rate = s.durasiKlip ? Math.min(1.25, Math.max(0.75, (s.durasiKlip - (s.mulai ?? 0)) / len)) : 1;
  return (
    <OffthreadVideo
      src={staticFile(s.src)}
      muted
      playbackRate={rate}
      trimBefore={s.mulai ? Math.round(s.mulai * FPS) : undefined}
      style={{width: '100%', height: '100%', objectFit: 'cover', transform: s.zoom ? `scale(${s.zoom})` : undefined}}
    />
  );
};

// ——— jenis: gambar diam + gerak kamera ———
const Gambar: React.FC<{s: Extract<Shot, {jenis: 'gambar'}>}> = ({s}) => {
  const frame = useCurrentFrame();
  const n = f(s.sampai - s.dari);
  const t = prog(frame, 0, n, Easing.inOut(Easing.sin));
  const g = s.gerak ?? 'masuk';
  const scale = g === 'keluar' ? lerp(1.18, 1.04, t) : g === 'masuk' ? lerp(1.04, 1.18, t) : 1.15;
  const x = g === 'geser-kiri' ? lerp(4, -4, t) : g === 'geser-kanan' ? lerp(-4, 4, t) : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: C.black}}>
      <Img src={staticFile(s.src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${x}%) scale(${scale})`}} />
    </AbsoluteFill>
  );
};

// ——— jenis: kartu hitam; tiap baris mengetik saat kata-katanya diucapkan ———
const Kartu: React.FC<{s: Extract<Shot, {jenis: 'kartu'}>; words: Word[]}> = ({s, words}) => {
  const dalam = words.filter((w) => w.s >= s.dari - 0.05 && w.s < s.sampai);
  let k = 0;
  const parts: TypedPart[] = s.baris.map((b, i) => {
    const n = b.split(/\s+/).filter(Boolean).length;
    const ws = dalam.slice(k, k + n);
    k += n;
    const a = ws[0]?.s ?? s.dari + 0.2;
    const e = ws[ws.length - 1]?.e ?? a + 0.8;
    return {text: b, at: f(a - s.dari), dur: Math.max(6, f(e - a)), newline: i > 0, accent: s.aksen && b.includes(s.aksen) ? s.aksen : undefined};
  });
  return <TypedCard parts={parts} />;
};

// ——— placeholder untuk klip Flow yang belum dibuat ———
const Placeholder: React.FC<{id: string; ket?: string}> = ({id, ket}) => {
  const {width} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg,#2a2233,#141018)', justifyContent: 'center', alignItems: 'center', padding: '0 10%'}}>
      <div style={{fontFamily: FONT.ui, fontWeight: 700, color: C.gold, fontSize: width * 0.08}}>{id}</div>
      <div style={{fontFamily: FONT.ui, color: C.cream, fontSize: width * 0.04, marginTop: 20, textAlign: 'center', opacity: 0.85}}>KLIP FLOW BELUM ADA</div>
      {ket ? <div style={{fontFamily: FONT.ui, color: C.cream, fontSize: width * 0.034, marginTop: 24, textAlign: 'center', opacity: 0.6}}>{ket}</div> : null}
    </AbsoluteFill>
  );
};

// ——— judul penutup (Cinzel, baris terakhir emas) ———
const Judul: React.FC<{baris: string[]}> = ({baris}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const size = width * 0.105;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: height * 0.16}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,6,20,0.7) 0%, rgba(10,6,20,0) 50%)', opacity: interpolate(frame, [0, 10], [0, 1], clamp)}} />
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
              lineHeight: 1.08,
              letterSpacing: size * 0.04,
              textAlign: 'center',
              color: last ? C.gold : C.cream,
              textShadow: last ? `0 0 ${size * 0.45}px rgba(255,217,121,0.55)` : '0 6px 22px rgba(0,0,0,0.6)',
              opacity: interpolate(fr, [0, 7], [0, 1], clamp),
              transform: `translateY(${interpolate(fr, [0, 9], [26, 0], {...clamp, easing: Easing.out(Easing.cubic)})}px)`,
            }}
          >
            {t}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const ShortDariShotList: React.FC<{cfg: ShortConfig}> = ({cfg}) => {
  const hide: [number, number][] = cfg.shots.filter((s) => s.jenis === 'kartu').map((s) => [s.dari, s.sampai]);
  return (
    <AbsoluteFill style={{backgroundColor: C.black}}>
      <Audio src={staticFile(cfg.audio)} />
      {cfg.shots.map((s) => (
        <Sequence key={s.id} from={f(s.dari)} durationInFrames={f(s.sampai) - f(s.dari)} name={`${s.id} · ${s.jenis}`}>
          {s.jenis === 'klip' ? <Klip s={s} /> : null}
          {s.jenis === 'gambar' ? <Gambar s={s} /> : null}
          {s.jenis === 'kartu' ? <Kartu s={s} words={cfg.words} /> : null}
          {s.jenis === 'peta' ? <PetaShot preset={s.preset} durasi={f(s.sampai - s.dari)} /> : null}
          {s.jenis !== 'kartu' ? <Vignette strength={s.vignette ?? 0.35} /> : null}
          {s.cap ? <StampTag text={s.cap} side={s.capSisi ?? 'left'} startFrame={6} /> : null}
          {s.judul ? <Judul baris={s.judul} /> : null}
        </Sequence>
      ))}
      {cfg.subtitle !== false ? <Subtitles words={cfg.words} style="karaoke" hide={hide} /> : null}
    </AbsoluteFill>
  );
};
