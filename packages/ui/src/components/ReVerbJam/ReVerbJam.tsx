import { FC } from 'react';

import {
  ReVerbJamConnecting,
  ReVerbJamConnectingLabels,
} from './ReVerbJamConnecting';
import { ReVerbJamContent, ReVerbJamContentProps } from './ReVerbJamContent';
import {
  ReVerbJamControls,
  ReVerbJamControlsProps,
} from './ReVerbJamControls';
import { ReVerbJamEmptyQueueLabels } from './ReVerbJamEmptyQueue';
import { ReVerbJamError, ReVerbJamErrorLabels } from './ReVerbJamError';
import {
  ConnectionStatus,
  ConnectionStatusLabels,
  ReVerbJamHeader,
  ReVerbJamHeaderProps,
} from './ReVerbJamHeader';
import {
  ReVerbJamLyrics,
  ReVerbJamLyricsLabels,
  ReVerbJamLyricsProps,
  ReVerbJamLyricsState,
} from './ReVerbJamLyrics';
import {
  ReVerbJamLyricsToolbar,
  ReVerbJamLyricsToolbarLabels,
  ReVerbJamLyricsToolbarProps,
} from './ReVerbJamLyricsToolbar';
import {
  ReVerbJamLyricsTopBar,
  ReVerbJamLyricsTopBarLabels,
  ReVerbJamLyricsTopBarProps,
} from './ReVerbJamLyricsTopBar';
import {
  ReVerbJamNowPlaying,
  ReVerbJamNowPlayingLabels,
  ReVerbJamNowPlayingProps,
} from './ReVerbJamNowPlaying';
import {
  ReVerbJamQueue,
  ReVerbJamQueueLabels,
  ReVerbJamQueueProps,
} from './ReVerbJamQueue';
import { ReVerbJamProps, ReVerbJamRoot } from './ReVerbJamRoot';
import {
  ReVerbJamSearchBar,
  ReVerbJamSearchBarLabels,
  ReVerbJamSearchBarProps,
} from './ReVerbJamSearchBar';
import {
  ReVerbJamSearchDrawer,
  ReVerbJamSearchDrawerProps,
} from './ReVerbJamSearchDrawer';
import {
  ReVerbJamSearchDrawerEmpty,
  ReVerbJamSearchDrawerEmptyLabels,
} from './ReVerbJamSearchDrawerEmpty';
import {
  ReVerbJamSearchDrawerError,
  ReVerbJamSearchDrawerErrorLabels,
} from './ReVerbJamSearchDrawerError';
import { ReVerbJamSearchDrawerResults } from './ReVerbJamSearchDrawerResults';
import {
  ReVerbJamSearchResultTrack,
  ReVerbJamSearchResultTrackProps,
} from './ReVerbJamSearchResultTrack';
import { ReVerbJamSearchResultTrackSkeleton } from './ReVerbJamSearchResultTrackSkeleton';

type ReVerbJamSearchResultTrackComponent =
  typeof ReVerbJamSearchResultTrack & {
    Skeleton: typeof ReVerbJamSearchResultTrackSkeleton;
  };

const SearchResultTrack =
  ReVerbJamSearchResultTrack as ReVerbJamSearchResultTrackComponent;
SearchResultTrack.Skeleton = ReVerbJamSearchResultTrackSkeleton;

type ReVerbJamSearchDrawerComponent = typeof ReVerbJamSearchDrawer & {
  Empty: typeof ReVerbJamSearchDrawerEmpty;
  Error: typeof ReVerbJamSearchDrawerError;
  Results: typeof ReVerbJamSearchDrawerResults;
};

const SearchDrawer = ReVerbJamSearchDrawer as ReVerbJamSearchDrawerComponent;
SearchDrawer.Empty = ReVerbJamSearchDrawerEmpty;
SearchDrawer.Error = ReVerbJamSearchDrawerError;
SearchDrawer.Results = ReVerbJamSearchDrawerResults;

type ReVerbJamComponent = FC<ReVerbJamProps> & {
  Connecting: typeof ReVerbJamConnecting;
  Error: typeof ReVerbJamError;
  Header: typeof ReVerbJamHeader;
  Content: typeof ReVerbJamContent;
  NowPlaying: typeof ReVerbJamNowPlaying;
  Controls: typeof ReVerbJamControls;
  Queue: typeof ReVerbJamQueue;
  SearchBar: typeof ReVerbJamSearchBar;
  SearchDrawer: ReVerbJamSearchDrawerComponent;
  SearchResultTrack: ReVerbJamSearchResultTrackComponent;
  Lyrics: typeof ReVerbJamLyrics;
  LyricsTopBar: typeof ReVerbJamLyricsTopBar;
  LyricsToolbar: typeof ReVerbJamLyricsToolbar;
};

export const ReVerbJam = ReVerbJamRoot as ReVerbJamComponent;
ReVerbJam.Connecting = ReVerbJamConnecting;
ReVerbJam.Error = ReVerbJamError;
ReVerbJam.Header = ReVerbJamHeader;
ReVerbJam.Content = ReVerbJamContent;
ReVerbJam.NowPlaying = ReVerbJamNowPlaying;
ReVerbJam.Controls = ReVerbJamControls;
ReVerbJam.Queue = ReVerbJamQueue;
ReVerbJam.SearchBar = ReVerbJamSearchBar;
ReVerbJam.SearchDrawer = SearchDrawer;
ReVerbJam.SearchResultTrack = SearchResultTrack;
ReVerbJam.Lyrics = ReVerbJamLyrics;
ReVerbJam.LyricsTopBar = ReVerbJamLyricsTopBar;
ReVerbJam.LyricsToolbar = ReVerbJamLyricsToolbar;

export type {
  ReVerbJamProps,
  ReVerbJamHeaderProps,
  ReVerbJamContentProps,
  ReVerbJamNowPlayingLabels,
  ReVerbJamNowPlayingProps,
  ReVerbJamControlsProps,
  ReVerbJamConnectingLabels,
  ReVerbJamErrorLabels,
  ReVerbJamEmptyQueueLabels,
  ReVerbJamQueueLabels,
  ReVerbJamQueueProps,
  ReVerbJamSearchBarLabels,
  ReVerbJamSearchBarProps,
  ReVerbJamSearchDrawerProps,
  ReVerbJamSearchDrawerEmptyLabels,
  ReVerbJamSearchDrawerErrorLabels,
  ReVerbJamSearchResultTrackProps,
  ReVerbJamLyricsLabels,
  ReVerbJamLyricsProps,
  ReVerbJamLyricsState,
  ReVerbJamLyricsTopBarLabels,
  ReVerbJamLyricsTopBarProps,
  ReVerbJamLyricsToolbarLabels,
  ReVerbJamLyricsToolbarProps,
  ConnectionStatus,
  ConnectionStatusLabels,
};
