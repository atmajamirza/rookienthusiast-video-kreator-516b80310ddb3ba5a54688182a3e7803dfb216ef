import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {BlackCard} from '../../components/BlackCard';
import {StampTag} from '../../components/StampTag';
import {TitleCard} from '../../components/TitleCard';
import {Vignette} from '../../components/Vignette';
import {MapScene} from '../../map/MapScene';
import {ShipOverHill} from '../../scenes/ShipOverHill';
import {C} from '../../theme';

// DEMO gaya (bukan video final): kartu hitam → peta → adegan 2D → judul. 9:16, 15 detik.
export const DEMO_SHORT_FRAMES = 450;

export const DemoShort: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.black}}>
    <Sequence durationInFrames={80}>
      <BlackCard text="Bagaimana memindahkan kapal… lewat bukit?" accentWord="bukit" />
    </Sequence>

    <Sequence from={80} durationInFrames={150}>
      <MapScene
        center={[28.98, 41.03]}
        scale={52000}
        camera={{from: {center: [27.9, 41.3], zoom: 0.17}, to: {center: [28.985, 41.036], zoom: 2.6}, start: 0, end: 90}}
        seaLabels={[
          {at: [28.62, 40.86], text: 'LAUT MARMARA'},
          {at: [29.06, 41.13], text: 'BOSPORUS'},
        ]}
        pins={[
          {at: [26.56, 41.68], label: 'EDIRNE', appear: 4, color: C.muslim, side: 'right'},
          {at: [28.955, 41.012], label: 'KONSTANTINOPEL', appear: 14, color: C.byzantine, side: 'bottom', big: true},
          {at: [28.975, 41.027], label: 'GALATA', appear: 80, color: C.cream, side: 'right'},
        ]}
        routes={[{points: [[29.006, 41.043], [28.968, 41.037]], start: 92, duration: 36, bend: 0.35, color: C.gold}]}
      />
      <StampTag text="22 APRIL 1453" side="left" startFrame={10} />
      <Vignette strength={0.35} />
    </Sequence>

    <Sequence from={230} durationInFrames={150}>
      <ShipOverHill shipFrom={600} shipTo={700} zoomFrom={1} zoomTo={1.1} />
    </Sequence>

    <Sequence from={380} durationInFrames={70}>
      <TitleCard lines={[{text: 'KAPAL'}, {text: 'DI ATAS'}, {text: 'BUKIT', accent: true}]}>
        <ShipOverHill shipFrom={700} shipTo={720} zoomFrom={1.1} zoomTo={1.13} />
      </TitleCard>
    </Sequence>
  </AbsoluteFill>
);
