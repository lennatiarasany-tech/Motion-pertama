import React from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {Background, IdentityBar, Subtitles, Watermark} from './components/Common';
import {Header, SegmentBar} from './components/Header';
import {buildTimeline, TimelineProvider} from './timeline';
import {Hook} from './scenes/Hook';
import {Steps} from './scenes/Steps';
import {ComputerStage} from './scenes/Computer';
import {Promo} from './scenes/Promo';
import {SoundTrack} from './Sound';
import {fontsReady} from './fonts';

export type CapaProps = {
  /** durasi tiap scene (detik) — diisi otomatis oleh calculateMetadata */
  durations: number[];
  hasVo: boolean;
  hasMusic: boolean;
  hasBgVideo: boolean;
};

const useFonts = () => {
  const [handle] = React.useState(() => delayRender('Memuat font Poppins'));
  React.useEffect(() => {
    fontsReady.then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);
};

export const CapaTutorial: React.FC<CapaProps> = ({durations, hasVo, hasMusic, hasBgVideo}) => {
  useFonts();
  const f = useCurrentFrame();
  const tl = React.useMemo(() => buildTimeline(durations, hasVo), [durations, hasVo]);
  const hookEnd = tl.start('steps');
  const stepsEnd = tl.start('temuan');
  const promoStart = tl.start('promo');
  return (
    <TimelineProvider value={tl}>
      <AbsoluteFill style={{background: '#000002'}}>
        <Background hasVideo={hasBgVideo} />
        {f < hookEnd + 6 && <Hook />}
        {f >= hookEnd - 6 && f < stepsEnd + 8 && <Steps />}
        {f >= stepsEnd - 14 && f < promoStart + 10 && <ComputerStage />}
        {f >= promoStart - 10 && <Promo />}
        <Header />
        <Watermark />
        <IdentityBar />
        <Subtitles />
        <SegmentBar />
        <SoundTrack tl={tl} hasVo={hasVo} hasMusic={hasMusic} />
      </AbsoluteFill>
    </TimelineProvider>
  );
};
