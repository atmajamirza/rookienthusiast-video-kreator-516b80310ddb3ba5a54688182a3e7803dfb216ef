import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';

export type TypedPart = {text: string; at: number; dur: number; accent?: string; newline?: boolean};

// Kartu hitam berisi beberapa bagian; tiap bagian mulai mengetik tepat saat suaranya mulai.
// at & dur dalam frame relatif terhadap awal kartu.
export const TypedCard: React.FC<{parts: TypedPart[]}> = ({parts}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const isLandscape = width > height;
  const totalChars = parts.reduce((acc, p) => acc + p.text.length, 0);
  const size = isLandscape ? height * (totalChars > 95 ? 0.068 : 0.082) : width * 0.098;

  const renderPart = (p: TypedPart, visible: string) => {
    if (!p.accent) return visible;
    const i = p.text.indexOf(p.accent);
    if (i < 0) return visible;
    return (
      <>
        {visible.slice(0, i)}
        <span style={{color: C.gold}}>{visible.slice(i, i + p.accent.length)}</span>
        {visible.slice(i + p.accent.length)}
      </>
    );
  };

  return (
    <AbsoluteFill style={{backgroundColor: C.black, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontFamily: FONT.hand, fontWeight: 700, fontSize: size, color: C.cream, textAlign: 'center', padding: '0 7%', lineHeight: 1.18}}>
        {parts.map((p, idx) => {
          const t = Math.max(0, Math.min(1, (frame - p.at) / Math.max(1, p.dur)));
          const n = Math.floor(t * p.text.length);
          const visible = p.text.slice(0, n);
          return (
            <React.Fragment key={idx}>
              {p.newline ? <br /> : idx > 0 ? ' ' : null}
              <span style={{display: 'inline-grid'}}>
                <span style={{gridArea: '1 / 1', visibility: 'hidden'}}>{p.text}</span>
                <span style={{gridArea: '1 / 1'}}>{renderPart(p, visible)}</span>
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
