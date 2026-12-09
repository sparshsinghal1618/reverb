import type { LyricsType } from '@reverb/model';

export type LyricsSource = {
  id: string;
  name: string;
  type: LyricsType;
};

export type LyricsTypeLabels = Record<LyricsType, string>;
