import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp} from '../lib/anim';
import {C, FONT} from '../theme';

export type Word = {w: string; s: number; e: number; sent: number};
export type SubStyle = 'karaoke' | 'doc' | 'pop';

// Rentang (detik) tanpa subtitle: kartu hitam sudah menampilkan kalimatnya.
export type Range = [number, number];

const LEAD = 0.07; // kata menyala sedikit sebelum diucapkan (membaca lebih cepat dari mendengar)
const KEY = /^(\d|Konstantinopel|Ottoman|Mehmed|Galata|Kritovulos|rantai|darat|tujuh|puluh|ide)/i;

type Chunk = {words: Word[]; s: number; e: number};

// Pecah kata jadi potongan: berhenti di tanda baca, maks N kata / M huruf.
const chunkify = (words: Word[], maxWords: number, maxChars: number): Chunk[] => {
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
    if (cur.length >= maxWords || (cur.length && len > maxChars)) flush();
    cur.push(w);
    if (/[,.…]$/.test(w.w)) flush();
  });
  flush();
  // potongan 1 kata yang terlalu singkat (< 0,6 dtk) digabung ke potongan sebelumnya
  // dalam kalimat yang sama, supaya tidak berkedip (mis. "Panjangnya ratusan / meter,")
  for (let i = out.length - 1; i > 0; i--) {
    const c = out[i];
    const p = out[i - 1];
    const teks = [...p.words, ...c.words].map((x) => x.w).join(' ');
    if (c.words.length === 1 && c.e - c.s < 0.6 && p.words[0].sent === c.words[0].sent && c.s - p.e < 0.2 && teks.length <= maxChars + 6) {
      out.splice(i - 1, 2, {words: [...p.words, ...c.words], s: p.s, e: c.e});
    }
  }
  // tahan potongan sampai potongan berikutnya mulai (maks 0,35 dtk) agar tidak berkedip
  return out.map((c, i) => ({...c, e: Math.min(out[i + 1]?.s ?? c.e + 0.35, c.e + 0.35)}));
};

const clean = (w: string) => w.replace(/…/g, '…');

export const Subtitles: React.FC<{words: Word[]; style: SubStyle; hide?: Range[]}> = ({words, style, hide = []}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;

  if (style === 'doc') {
    // Gaya dokumenter: kalimat penuh (maks 2 baris), kotak gelap transparan, sepertiga bawah.
    const chunks = chunkify(words, 9, 46);
    const c = chunks.find((x) => t >= x.s - LEAD && t < x.e);
    if (!c) return null;
    const o = interpolate(t, [c.s - LEAD, c.s - LEAD + 0.12, c.e - 0.12, c.e], [0, 1, 1, 0], clamp);
    return (
      <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: height * 0.7}}>
        <div
          style={{
            maxWidth: width * 0.8,
            background: 'rgba(8,8,12,0.62)',
            borderRadius: 18,
            padding: '16px 30px',
            fontFamily: FONT.ui,
            fontWeight: 500,
            fontSize: width * 0.05,
            lineHeight: 1.3,
            color: C.cream,
            textAlign: 'center',
            opacity: o,
          }}
        >
          {c.words.map((w) => clean(w.w)).join(' ')}
        </div>
      </AbsoluteFill>
    );
  }

  if (style === 'pop') {
    // Gaya pop: 1–2 kata besar, kapital, muncul dengan efek "pop"; kata kunci berwarna emas.
    const chunks = chunkify(words, 2, 16);
    const c = chunks.find((x) => t >= x.s - LEAD && t < x.e);
    if (!c) return null;
    const age = t - (c.s - LEAD);
    const sc = interpolate(age, [0, 0.1, 0.16], [0.7, 1.08, 1], {...clamp, easing: Easing.out(Easing.quad)});
    const key = c.words.some((w) => KEY.test(w.w));
    const longest = Math.max(...c.words.map((w) => w.w.length));
    const fs = Math.min(width * 0.105, (width * 0.84) / (longest * 0.72));
    return (
      <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: height * 0.6}}>
        <div
          style={{
            transform: `scale(${sc}) rotate(${key ? -3 : 0}deg)`,
            fontFamily: FONT.caption,
            fontWeight: 800,
            fontSize: fs,
            textTransform: 'uppercase',
            color: key ? C.gold : '#FFFFFF',
            WebkitTextStroke: `${width * 0.006}px #000`,
            paintOrder: 'stroke fill',
            textShadow: '0 8px 0 rgba(0,0,0,0.85)',
            letterSpacing: 1,
            textAlign: 'center',
            maxWidth: width * 0.86,
            lineHeight: 1.05,
          }}
        >
          {c.words.map((w) => clean(w.w).replace(/[,.]$/, '')).join(' ')}
        </div>
      </AbsoluteFill>
    );
  }

  // Gaya karaoke (kata menyala): 2–4 kata, kata yang sedang diucapkan berwarna emas.
  const chunks = chunkify(words, 4, 22);
  const c = chunks.find((x) => t >= x.s - LEAD && t < x.e);
  if (!c) return null;
  const enter = interpolate(t, [c.s - LEAD, c.s - LEAD + 0.1], [0, 1], clamp);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: height * 0.63}}>
      <div
        style={{
          maxWidth: width * 0.84,
          textAlign: 'center',
          fontFamily: FONT.caption,
          fontWeight: 800,
          fontSize: width * 0.068,
          lineHeight: 1.18,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 10}px)`,
        }}
      >
        {c.words.map((w, i) => {
          const next = c.words[i + 1];
          const active = t >= w.s - LEAD && (next ? t < next.s - LEAD : true);
          const said = !active && t >= w.s - LEAD;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                margin: '0 0.24em',
                color: active ? C.gold : said ? '#FFFFFF' : 'rgba(255,255,255,0.88)',
                WebkitTextStroke: `${width * 0.0055}px #000`,
                paintOrder: 'stroke fill',
                textShadow: '0 5px 0 rgba(0,0,0,0.8)',
                transform: active ? 'scale(1.06)' : 'none',
              }}
            >
              {clean(w.w)}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
