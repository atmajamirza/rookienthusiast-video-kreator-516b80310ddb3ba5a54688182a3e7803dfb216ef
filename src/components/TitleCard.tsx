import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';

type Line = {text: string; accent?: boolean};

// Judul: 2–3 baris muncul bergantian di atas adegan yang masih hidup (children = adegan latar).
export const TitleCard: React.FC<{lines: Line[]; gap?: number; children?: React.ReactNode}> = ({
  lines,
  gap = 9,
  children,
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const portrait = height > width;
  const size = portrait ? width * 0.11 : height * 0.12;

  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)'}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
        {lines.map((l, i) => {
          const t = frame - i * gap;
          const o = interpolate(t, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const y = interpolate(t, [0, 8], [24, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={i}
              style={{
                fontFamily: FONT.title,
                fontWeight: 700,
                fontSize: size,
                letterSpacing: size * 0.04,
                color: l.accent ? C.gold : C.cream,
                textShadow: l.accent ? `0 0 ${size * 0.4}px rgba(255,217,121,0.55)` : '0 4px 18px rgba(0,0,0,0.7)',
                opacity: o,
                transform: `translateY(${y}px)`,
                lineHeight: 1.05,
                textAlign: 'center',
              }}
            >
              {l.text}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
