import React from 'react';
import {AbsoluteFill} from 'remotion';

// Vignette wajib di setiap adegan. strength: 0.15 terang, 0.35 sedang, 0.6 gelap.
export const Vignette: React.FC<{strength?: number}> = ({strength = 0.35}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,${strength}) 100%)`,
    }}
  />
);
