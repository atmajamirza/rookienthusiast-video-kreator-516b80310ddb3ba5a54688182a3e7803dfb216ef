import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';

// Label tanggal/tempat yang tergantung tali di pojok atas, jatuh lalu berayun seperti bandul teredam.
export const StampTag: React.FC<{text: string; side?: 'left' | 'right'; startFrame?: number}> = ({
  text,
  side = 'left',
  startFrame = 0,
}) => {
  const frame = useCurrentFrame() - startFrame;
  const {width, height} = useVideoConfig();
  const base = Math.min(width, height);
  if (frame < 0) return null;
  const drop = interpolate(frame, [0, 7], [-base * 0.25, 0], {extrapolateRight: 'clamp'});
  const swing = 9 * Math.exp(-frame / 14) * Math.sin(frame / 3.2);
  const string = base * 0.12;
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        [side]: base * 0.08,
        transformOrigin: 'top center',
        transform: `translateY(${drop}px) rotate(${swing}deg)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div style={{width: 3, height: string, background: C.ink, opacity: 0.85}} />
      <div
        style={{
          background: C.gold,
          color: C.ink,
          fontFamily: FONT.ui,
          fontWeight: 700,
          fontSize: base * 0.034,
          letterSpacing: base * 0.004,
          padding: `${base * 0.012}px ${base * 0.024}px`,
          borderRadius: base * 0.008,
          border: `3px solid ${C.ink}`,
          boxShadow: '0 6px 16px rgba(0,0,0,0.35)',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </div>
    </div>
  );
};
