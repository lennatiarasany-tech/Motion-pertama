import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {SCENES} from './timing';
import {COLORS} from './theme';
import {SafeZoneOverlay} from './components/SafeZoneOverlay';
import {VOCaption} from './components/VOCaption';
import {DebugLabel} from './components/DebugLabel';
import {Scene1Map} from './scenes/Scene1Map';
import {Scene2Testimoni} from './scenes/Scene2Testimoni';
import {Scene3Fitur} from './scenes/Scene3Fitur';
import {Scene4Event} from './scenes/Scene4Event';
import {Scene5Rating} from './scenes/Scene5Rating';
import {Scene6Ekosistem} from './scenes/Scene6Ekosistem';
import {Scene7Penutup} from './scenes/Scene7Penutup';

export type Recap2026Props = {
  showVO: boolean;
  showSafeZone: boolean;
  showDebug: boolean;
};

export const Recap2026: React.FC<Recap2026Props> = ({showVO, showSafeZone, showDebug}) => (
  <AbsoluteFill style={{backgroundColor: COLORS.navy}}>
    <Series>
      <Series.Sequence durationInFrames={SCENES.scene1Map} name="Scene 1 · Peta">
        <Scene1Map />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.scene2Testimoni} name="Scene 2 · Testimoni">
        <Scene2Testimoni />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.scene3Fitur} name="Scene 3 · Fitur">
        <Scene3Fitur />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.scene5Rating} name="Adegan 4 · Kepuasan mitra">
        <Scene5Rating />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.scene4Event} name="Adegan 5 · Pertumbuhan mitra">
        <Scene4Event />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.scene6Ekosistem} name="Scene 6 · Ekosistem">
        <Scene6Ekosistem />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.scene7Penutup} name="Scene 7 · Penutup">
        <Scene7Penutup />
      </Series.Sequence>
    </Series>
    {showVO && <VOCaption />}
    {showSafeZone && <SafeZoneOverlay />}
    {showDebug && <DebugLabel />}
  </AbsoluteFill>
);
