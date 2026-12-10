import { useCallback, useEffect, useState } from 'react';

import type {
  PlaybackState,
  Queue,
  QueueItem,
  RepeatMode,
  ReVerbPluginAPI,
  Track,
} from '@reverb/plugin-sdk';

const IDLE_PLAYBACK: PlaybackState = {
  status: 'stopped',
  seek: 0,
  duration: 0,
};

const DEFAULT_VOLUME = 0.8;
const REPEAT_ORDER: RepeatMode[] = ['off', 'all', 'one'];

export type PlayerController = {
  queue: Queue | null;
  current: QueueItem | undefined;
  playback: PlaybackState;
  volume: number;
  muted: boolean;
  shuffle: boolean;
  repeat: RepeatMode;
  currentIsFavorite: boolean;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  seekTo: (seconds: number) => void;
  changeVolume: (nextVolume: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  playQueueItem: (id: string) => void;
  clearQueue: () => void;
  playTracks: (tracks: Track[]) => Promise<void>;
  toggleFavorite: () => void;
};

export const usePlayer = (api: ReVerbPluginAPI): PlayerController => {
  const [queue, setQueue] = useState<Queue | null>(null);
  const [current, setCurrent] = useState<QueueItem | undefined>(undefined);
  const [playback, setPlayback] = useState<PlaybackState>(IDLE_PLAYBACK);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>('off');
  const [currentIsFavorite, setCurrentIsFavorite] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      const [
        nextQueue,
        nextCurrent,
        nextPlayback,
        nextVolume,
        nextMuted,
        nextShuffle,
        nextRepeat,
      ] = await Promise.all([
        api.Queue.getQueue().catch(() => null),
        api.Queue.getCurrentItem().catch(() => undefined),
        api.Playback.getState().catch(() => IDLE_PLAYBACK),
        api.Playback.getVolume().catch(() => DEFAULT_VOLUME),
        api.Playback.isMuted().catch(() => false),
        api.Playback.isShuffleEnabled().catch(() => false),
        api.Playback.getRepeatMode().catch(() => 'off' as RepeatMode),
      ]);

      if (cancelled) {
        return;
      }

      setQueue(nextQueue);
      setCurrent(nextCurrent);
      setPlayback(nextPlayback);
      setVolume(nextVolume);
      setMuted(nextMuted);
      setShuffle(nextShuffle);
      setRepeat(nextRepeat);
    };

    void load();

    const unsubscribeQueue = api.Queue.subscribe(setQueue);
    const unsubscribeCurrent = api.Queue.subscribeToCurrentItem(setCurrent);
    const unsubscribePlayback = api.Playback.subscribe(setPlayback);

    return () => {
      cancelled = true;
      unsubscribeQueue();
      unsubscribeCurrent();
      unsubscribePlayback();
    };
  }, [api]);

  const currentSource = current?.track.source;

  useEffect(() => {
    if (!currentSource) {
      setCurrentIsFavorite(false);
      return;
    }

    let cancelled = false;

    const refresh = () => {
      void api.Favorites.isTrackFavorite(currentSource)
        .then((isFavorite) => {
          if (!cancelled) {
            setCurrentIsFavorite(isFavorite);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setCurrentIsFavorite(false);
          }
        });
    };

    refresh();
    const unsubscribe = api.Favorites.subscribe(() => refresh());

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [api, currentSource]);

  const togglePlay = useCallback(() => {
    void api.Playback.toggle();
  }, [api]);

  const next = useCallback(() => {
    void api.Queue.goToNext();
  }, [api]);

  const previous = useCallback(() => {
    void api.Queue.goToPrevious();
  }, [api]);

  const seekTo = useCallback(
    (seconds: number) => {
      void api.Playback.seekTo(seconds);
    },
    [api],
  );

  const changeVolume = useCallback(
    (nextVolume: number) => {
      const clamped = Math.min(1, Math.max(0, nextVolume));
      setVolume(clamped);
      void api.Playback.setVolume(clamped);
    },
    [api],
  );

  const toggleMute = useCallback(() => {
    setMuted((wasMuted) => {
      const nextMuted = !wasMuted;
      void api.Playback.setMuted(nextMuted);
      return nextMuted;
    });
  }, [api]);

  const toggleShuffle = useCallback(() => {
    setShuffle((enabled) => {
      const nextEnabled = !enabled;
      void api.Playback.setShuffleEnabled(nextEnabled);
      return nextEnabled;
    });
  }, [api]);

  const cycleRepeat = useCallback(() => {
    setRepeat((mode) => {
      const position = REPEAT_ORDER.indexOf(mode);
      const nextMode =
        REPEAT_ORDER[(position + 1) % REPEAT_ORDER.length] ?? 'off';
      void api.Playback.setRepeatMode(nextMode);
      return nextMode;
    });
  }, [api]);

  const playQueueItem = useCallback(
    (id: string) => {
      void (async () => {
        await api.Queue.goToId(id);
        await api.Playback.play();
      })();
    },
    [api],
  );

  const clearQueue = useCallback(() => {
    void api.Queue.clearQueue();
  }, [api]);

  const playTracks = useCallback(
    async (tracks: Track[]) => {
      if (tracks.length === 0) {
        return;
      }
      const before = await api.Queue.getQueue();
      await api.Queue.addToQueue(tracks);
      await api.Queue.goToIndex(before.items.length);
      await api.Playback.play();
    },
    [api],
  );

  const toggleFavorite = useCallback(() => {
    if (!current) {
      return;
    }
    const track = current.track;
    void (async () => {
      if (currentIsFavorite) {
        await api.Favorites.removeTrack(track.source);
      } else {
        await api.Favorites.addTrack(track);
      }
      setCurrentIsFavorite(!currentIsFavorite);
    })();
  }, [api, current, currentIsFavorite]);

  return {
    queue,
    current,
    playback,
    volume,
    muted,
    shuffle,
    repeat,
    currentIsFavorite,
    togglePlay,
    next,
    previous,
    seekTo,
    changeVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    playQueueItem,
    clearQueue,
    playTracks,
    toggleFavorite,
  };
};
