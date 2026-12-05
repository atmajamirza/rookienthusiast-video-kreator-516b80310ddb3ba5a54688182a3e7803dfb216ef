import React from 'react';
import {Composition} from 'remotion';
import {loadFonts} from './fonts';
import {BrandAvatar, BrandBanner, BrandFbCover, BrandWatermark} from './brand/Brand';
import {FPS} from './theme';
import {DemoShort, DEMO_SHORT_FRAMES} from './videos/demo/DemoShort';
import {DemoLong, DEMO_LONG_FRAMES} from './videos/demo/DemoLong';
import {KapalDiAtasBukit, KAPAL_DURATION} from './videos/kapal-di-atas-bukit/KapalDiAtasBukit';
import {UjiFlow, UJI_FLOW_DURATION} from './videos/uji-flow/UjiFlow';
import {durasiFrame, ShortDariShotList} from './template/ShortDariShotList';
import {durasiFrameLong, LongDariShotList} from './template/LongDariShotList';
import {RANTAI} from './videos/rantai-tanduk-emas/config';
import {RANTAI_GEMINI} from './videos/rantai-gemini/config';
import {MERIAM_ORBAN} from './videos/meriam-orban/config';
import {PENAKLUKAN_KONSTANTINOPEL} from './videos/penaklukan-konstantinopel/config';
import {BOB_SADINO} from './videos/bob-sadino/config';

loadFonts();

// Daftarkan setiap video baru di sini. Short = 1080x1920, Long = 1920x1080.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ShortKapalDiAtasBukit" component={KapalDiAtasBukit} durationInFrames={KAPAL_DURATION} fps={FPS} width={1080} height={1920} defaultProps={{subtitle: 'karaoke' as const}} />
    <Composition id="SubKaraoke" component={KapalDiAtasBukit} durationInFrames={KAPAL_DURATION} fps={FPS} width={1080} height={1920} defaultProps={{subtitle: 'karaoke' as const}} />
    <Composition id="SubDoc" component={KapalDiAtasBukit} durationInFrames={KAPAL_DURATION} fps={FPS} width={1080} height={1920} defaultProps={{subtitle: 'doc' as const}} />
    <Composition id="SubPop" component={KapalDiAtasBukit} durationInFrames={KAPAL_DURATION} fps={FPS} width={1080} height={1920} defaultProps={{subtitle: 'pop' as const}} />
    <Composition id="ShortRantaiTandukEmas" component={ShortDariShotList} durationInFrames={durasiFrame(RANTAI)} fps={FPS} width={1080} height={1920} defaultProps={{cfg: RANTAI}} />
    <Composition id="ShortRantaiGemini" component={ShortDariShotList} durationInFrames={durasiFrame(RANTAI_GEMINI)} fps={FPS} width={1080} height={1920} defaultProps={{cfg: RANTAI_GEMINI}} />
    <Composition id="ShortMeriamOrban" component={ShortDariShotList} durationInFrames={durasiFrame(MERIAM_ORBAN)} fps={FPS} width={1080} height={1920} defaultProps={{cfg: MERIAM_ORBAN}} />
    <Composition id="LongPenaklukanKonstantinopel" component={LongDariShotList} durationInFrames={durasiFrameLong(PENAKLUKAN_KONSTANTINOPEL)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: PENAKLUKAN_KONSTANTINOPEL}} />
    <Composition id="LongBobSadino" component={LongDariShotList} durationInFrames={durasiFrameLong(BOB_SADINO)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: BOB_SADINO}} />
    <Composition id="UjiFlow" component={UjiFlow} durationInFrames={UJI_FLOW_DURATION} fps={FPS} width={1080} height={1920} />
    <Composition id="BrandAvatar" component={BrandAvatar} durationInFrames={1} fps={FPS} width={800} height={800} />
    <Composition id="BrandBanner" component={BrandBanner} durationInFrames={1} fps={FPS} width={2560} height={1440} />
    <Composition id="BrandFbCover" component={BrandFbCover} durationInFrames={1} fps={FPS} width={1702} height={630} />
    <Composition id="BrandWatermark" component={BrandWatermark} durationInFrames={1} fps={FPS} width={150} height={150} />
    <Composition id="DemoShort" component={DemoShort} durationInFrames={DEMO_SHORT_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DemoLong" component={DemoLong} durationInFrames={DEMO_LONG_FRAMES} fps={FPS} width={1920} height={1080} />
  </>
);
