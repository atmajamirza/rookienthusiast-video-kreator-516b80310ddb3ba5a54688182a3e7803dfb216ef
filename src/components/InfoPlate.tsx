import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';

// Plat info kecil di pojok atas: label kecil + nilai besar (boleh berisi <Counter/>). Masuk dengan geser 0,5 dtk.
export const InfoPlate: React.FC<{label: string; value: React.ReactNode; start?: number; side?: 'left' | 'right'; top?: number}> = ({
  label,
  value,
  start = 0,
  side = 'left',
  top,
}) => {
  const frame = useCurrentFrame() - start;
  const {width, height} = useVideoConfig();
  if (frame < 0) return null;
  const fs = width * 0.075;
  const x = interpolate(frame, [0, 8], [side === 'left' ? -60 : 60, 0], {extrapolateRight: 'clamp'});
  const o = interpolate(frame, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute',
        top: top ?? height * 0.075,
        [side]: width * 0.06,
        transform: `translateX(${x}px)`,
        opacity: o,
        background: 'rgba(10,12,18,0.86)',
        [side === 'left' ? 'borderLeft' : 'borderRight']: `10px solid ${C.gold}`,
        padding: `${fs * 0.28}px ${fs * 0.45}px`,
        fontFamily: FONT.ui,
        color: C.cream,
        boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
      }}
    >
      <div style={{fontSize: fs * 0.36, fontWeight: 700, letterSpacing: fs * 0.04, opacity: 0.8}}>{label}</div>
      <div style={{fontSize: fs, fontWeight: 700, color: C.gold, lineHeight: 1.05}}>{value}</div>
    </div>
  );
};
