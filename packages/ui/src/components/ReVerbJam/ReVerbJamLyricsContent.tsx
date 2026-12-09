import {
  AudioLinesIcon,
  CloudOffIcon,
  MicOffIcon,
  MicVocalIcon,
} from 'lucide-react';
import { FC, RefObject } from 'react';

import { LyricsSkeleton, PlainLyrics, SyncedLyrics } from '../Lyrics';
import type {
  ReVerbJamLyricsLabels,
  ReVerbJamLyricsState,
} from './ReVerbJamLyrics';
import { ReVerbJamLyricsEmpty } from './ReVerbJamLyricsEmpty';

type ReVerbJamLyricsContentProps = {
  state: ReVerbJamLyricsState;
  positionMs: number;
  onSeek: (lineStartMs: number) => void;
  labels: ReVerbJamLyricsLabels;
  textClassName: string;
  viewportRef: RefObject<HTMLDivElement>;
};

export const ReVerbJamLyricsContent: FC<ReVerbJamLyricsContentProps> = ({
  state,
  positionMs,
  onSeek,
  labels,
  textClassName,
  viewportRef,
}) => {
  if (state.status === 'nothingPlaying') {
    return (
      <ReVerbJamLyricsEmpty
        icon={<MicVocalIcon size={48} />}
        title={labels.nothingPlayingTitle}
        subtitle={labels.nothingPlayingSubtitle}
      />
    );
  }
  if (state.status === 'loading') {
    return <LyricsSkeleton />;
  }
  if (state.status === 'notFound') {
    return (
      <ReVerbJamLyricsEmpty
        icon={<MicOffIcon size={48} />}
        title={labels.notFoundTitle}
        subtitle={labels.notFoundSubtitle}
      />
    );
  }
  if (state.status === 'error') {
    return (
      <ReVerbJamLyricsEmpty
        icon={<CloudOffIcon size={48} />}
        title={labels.errorTitle}
        subtitle={labels.errorSubtitle}
      />
    );
  }
  if (state.lyrics.type === 'instrumental') {
    return (
      <ReVerbJamLyricsEmpty
        icon={<AudioLinesIcon size={48} />}
        title={labels.instrumentalTitle}
        subtitle={labels.instrumentalSubtitle}
      />
    );
  }
  if (state.lyrics.type === 'plain') {
    return (
      <PlainLyrics
        className={textClassName}
        sections={state.lyrics.sections}
        vocalists={state.lyrics.metadata.vocalists}
      />
    );
  }
  return (
    <SyncedLyrics
      className={textClassName}
      lyrics={state.lyrics}
      positionMs={positionMs}
      onSeek={onSeek}
      labels={{ currentLine: labels.currentLine }}
      viewportRef={viewportRef}
      autoScroll
    />
  );
};
