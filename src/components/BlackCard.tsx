import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';

// Kartu hitam: satu baris tulisan tangan putih yang mengetik sinkron dengan suara (~19 huruf/detik).
export const BlackCard: React.FC<{text: string; cps?: number; accentWord?: string}> = ({
  text,
  cps = 19,
  accentWord,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const shown = Math.min(text.length, Math.floor((frame / fps) * cps));
  const visible = text.slice(0, shown);
  const portrait = height > width;
  const size = portrait ? width * 0.095 : height * 0.11;

  const render = () => {
    if (!accentWord) return visible;
    const i = text.indexOf(accentWord);
    if (i < 0) return visible;
    const a = visible.slice(0, i);
    const b = visible.slice(i, i + accentWord.length);
    const c = visible.slice(i + accentWord.length);
    return (
      <>
        {a}
        <span style={{color: C.gold}}>{b}</span>
        {c}
      </>
    );
  };

  return (
    <AbsoluteFill style={{backgroundColor: C.black, justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          fontFamily: FONT.hand,
          fontWeight: 700,
          fontSize: size,
          color: C.cream,
          textAlign: 'center',
          padding: '0 8%',
          lineHeight: 1.15,
          // Lebar teks dikunci ke teks penuh supaya huruf tidak bergeser saat mengetik.
          display: 'grid',
        }}
      >
        <span style={{gridArea: '1 / 1', visibility: 'hidden'}}>{text}</span>
        <span style={{gridArea: '1 / 1'}}>{render()}</span>
      </div>
    </AbsoluteFill>
  );
};
