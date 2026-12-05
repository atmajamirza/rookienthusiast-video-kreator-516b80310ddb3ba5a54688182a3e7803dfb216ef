import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {ChapterCard} from '../../components/ChapterCard';
import {Counter} from '../../components/Counter';
import {StampTag} from '../../components/StampTag';
import {Vignette} from '../../components/Vignette';
import {MapScene} from '../../map/MapScene';
import {ShipOverHill} from '../../scenes/ShipOverHill';
import {C, FONT} from '../../theme';

// DEMO gaya 16:9, 12 detik: kartu bab → peta wilayah + penghitung → adegan 2D.
export const DEMO_LONG_FRAMES = 360;

const YearsPlate: React.FC = () => {
  const {height} = useVideoConfig();
  const fs = height * 0.05;
  return (
    <div
      style={{
        position: 'absolute',
        right: height * 0.06,
        top: height * 0.06,
        background: 'rgba(14,17,22,0.88)',
        borderLeft: `8px solid ${C.gold}`,
        padding: `${fs * 0.35}px ${fs * 0.6}px`,
        fontFamily: FONT.ui,
        color: C.cream,
      }}
    >
      <div style={{fontSize: fs * 0.42, fontWeight: 700, letterSpacing: fs * 0.05, opacity: 0.8}}>IBU KOTA BIZANTIUM</div>
      <div style={{fontSize: fs, fontWeight: 700, color: C.gold}}>
        <Counter to={1123} start={40} duration={36} suffix=" TAHUN" />
      </div>
    </div>
  );
};

export const DemoLong: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.black}}>
    <Sequence durationInFrames={63}>
      <ChapterCard number="BAB 1" title="Kota yang Tak Tertembus" />
    </Sequence>

    <Sequence from={63} durationInFrames={180}>
      <MapScene
        center={[28.5, 40.6]}
        scale={5200}
        camera={{from: {center: [28.2, 40.4], zoom: 1}, to: {center: [28.9, 41.0], zoom: 2.4}, start: 0, end: 175}}
        seaLabels={[
          {at: [31.2, 42.4], text: 'LAUT HITAM'},
          {at: [25.2, 38.6], text: 'LAUT AEGEA'},
        ]}
        pins={[
          {at: [28.955, 41.012], label: 'KONSTANTINOPEL', appear: 6, color: C.byzantine, side: 'right', big: true},
          {at: [26.56, 41.68], label: 'EDIRNE', appear: 22, color: C.muslim, side: 'left'},
          {at: [29.06, 40.19], label: 'BURSA', appear: 30, color: C.muslim, side: 'right'},
        ]}
      />
      <StampTag text="TAHUN 330 M" side="left" startFrame={8} />
      <YearsPlate />
      <Vignette strength={0.35} />
    </Sequence>

    <Sequence from={243} durationInFrames={117}>
      <ShipOverHill shipFrom={520} shipTo={640} zoomFrom={1} zoomTo={1.12} />
    </Sequence>
  </AbsoluteFill>
);
