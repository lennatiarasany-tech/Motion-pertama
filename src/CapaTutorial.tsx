import React from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {Background, CornerLogo, ProgressBar, Subtitles, Wipe} from './components/Common';
import {buildTimeline, TimelineProvider} from './timeline';
import {Hook} from './scenes/Hook';
import {Steps} from './scenes/Steps';
import {TableStage} from './scenes/TableStage';
import {SoundTrack} from './Sound';
import {fontsReady} from './fonts';

export type CapaProps = {
  /** durasi tiap scene (detik) — diisi otomatis oleh calculateMetadata */
  durations: number[];
  hasVo: boolean;
  hasMusic: boolean;
};

const useFonts = () => {
  const [handle] = React.useState(() => delayRender('Memuat font Poppins'));
  React.useEffect(() => {
    fontsReady.then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);
};

export const CapaTutorial: React.FC<CapaProps> = ({durations, hasVo, hasMusic}) => {
  useFonts();
  const f = useCurrentFrame();
  const tl = React.useMemo(() => buildTimeline(durations), [durations]);
  const hookEnd = tl.start('steps');
  const stepsEnd = tl.start('temuan');
  return (
    <TimelineProvider value={tl}>
      <AbsoluteFill style={{background: '#F7F9FC'}}>
        <Background />
        {f < hookEnd + 6 && <Hook />}
        {f >= hookEnd - 6 && f < stepsEnd + 8 && <Steps />}
        {f >= stepsEnd - 14 && <TableStage />}
        <Wipe at={hookEnd} />
        <CornerLogo />
        <Subtitles />
        <ProgressBar />
        <SoundTrack tl={tl} hasVo={hasVo} hasMusic={hasMusic} />
      </AbsoluteFill>
    </TimelineProvider>
  );
};
