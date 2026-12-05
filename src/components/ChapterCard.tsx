import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';

// Kartu bab: hitam, sunyi, 3–6 kata, tampil utuh ±2,1 detik.
export const ChapterCard: React.FC<{title: string; number?: string}> = ({title, number}) => {
  const {width, height} = useVideoConfig();
  const base = Math.min(width, height);
  return (
    <AbsoluteFill style={{backgroundColor: C.black, justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      {number ? (
        <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: base * 0.03, letterSpacing: base * 0.01, color: C.gold, marginBottom: base * 0.02}}>
          {number}
        </div>
      ) : null}
      <div style={{fontFamily: FONT.title, fontWeight: 400, fontSize: base * 0.075, color: C.cream, textAlign: 'center', padding: '0 8%'}}>
        {title}
      </div>
    </AbsoluteFill>
  );
};
