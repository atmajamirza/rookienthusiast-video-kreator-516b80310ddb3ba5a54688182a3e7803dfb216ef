import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, staticFile} from 'remotion';
import {StampTag} from '../../components/StampTag';
import {Subtitles, Word} from '../../components/Subtitles';
import {Vignette} from '../../components/Vignette';
import {FPS} from '../../theme';
import PILOT_WORDS from '../kapal-di-atas-bukit.words.json';

// Uji rakit klip Google Flow (Veo 3.1 Lite, 7,93 dtk, 720x1280) + gaya channel:
// VO pilot 29,55–37,95 dtk ("Menanjak curam … tenaga manusia."), subtitle karaoke, cap tanggal, vignette.
const A = 29.55;
const B = 37.95;
const CLIP = 7.93;
export const UJI_FLOW_DURATION = Math.round((B - A) * FPS);

const WORDS: Word[] = (PILOT_WORDS as Word[])
  .filter((w) => w.s >= A && w.s < B)
  .map((w) => ({...w, s: w.s - A, e: w.e - A}));

export const UjiFlow: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#000'}}>
    {/* klip Flow: suara bawaan dibuang, diperlambat sedikit agar pas dengan panjang VO */}
    <OffthreadVideo
      src={staticFile('flow/uji/01-dolly-veolite.mp4')}
      muted
      playbackRate={CLIP / (B - A)}
      style={{width: '100%', height: '100%', objectFit: 'cover'}}
    />
    <Vignette strength={0.3} />
    <StampTag text="APRIL 1453" side="left" startFrame={8} />
    <Audio src={staticFile('audio/kapal-di-atas-bukit.mp3')} trimBefore={Math.round(A * FPS)} trimAfter={Math.round(B * FPS)} />
    <Subtitles words={WORDS} style="karaoke" />
  </AbsoluteFill>
);
