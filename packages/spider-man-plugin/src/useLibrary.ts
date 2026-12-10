import { useCallback, useEffect, useState } from 'react';

import type {
  FavoriteEntry,
  PlaylistIndexEntry,
  ReVerbPluginAPI,
  TopTrack,
  Track,
} from '@reverb/plugin-sdk';

const HISTORY_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;
const TOP_TRACK_LIMIT = 8;

export type LibraryController = {
  playlists: PlaylistIndexEntry[];
  favorites: FavoriteEntry<Track>[];
  topTracks: TopTrack[];
  createPlaylist: (name: string) => Promise<string>;
  playPlaylist: (id: string) => Promise<void>;
  playFavorite: (track: Track) => Promise<void>;
  removeFavorite: (track: Track) => Promise<void>;
  openPlaylists: () => void;
  openFavorites: () => void;
};

export const useLibrary = (
  api: ReVerbPluginAPI,
  playTracks: (tracks: Track[]) => Promise<void>,
): LibraryController => {
  const [playlists, setPlaylists] = useState<PlaylistIndexEntry[]>([]);
  const [favorites, setFavorites] = useState<FavoriteEntry<Track>[]>([]);
  const [topTracks, setTopTracks] = useState<TopTrack[]>([]);

  useEffect(() => {
    let cancelled = false;

    void api.Playlists.getIndex()
      .then((entries) => {
        if (!cancelled) {
          setPlaylists(entries);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPlaylists([]);
        }
      });

    void api.Favorites.getTracks()
      .then((entries) => {
        if (!cancelled) {
          setFavorites(entries);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFavorites([]);
        }
      });

    const now = Date.now();
    void api.History.getTopTracks(
      { from: now - HISTORY_WINDOW_MS, to: now },
      TOP_TRACK_LIMIT,
    )
      .then((entries) => {
        if (!cancelled) {
          setTopTracks(entries);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTopTracks([]);
        }
      });

    const unsubscribePlaylists = api.Playlists.subscribe((entries) => {
      if (!cancelled) {
        setPlaylists(entries);
      }
    });

    const unsubscribeFavorites = api.Favorites.subscribe((data) => {
      if (!cancelled) {
        setFavorites(data.tracks);
      }
    });

    return () => {
      cancelled = true;
      unsubscribePlaylists();
      unsubscribeFavorites();
    };
  }, [api]);

  const createPlaylist = useCallback(
    (name: string) => api.Playlists.createPlaylist(name),
    [api],
  );

  const playPlaylist = useCallback(
    async (id: string) => {
      const playlist = await api.Playlists.getPlaylist(id);
      if (!playlist) {
        return;
      }
      await playTracks(playlist.items.map((item) => item.track));
    },
    [api, playTracks],
  );

  const playFavorite = useCallback(
    async (track: Track) => {
      await playTracks([track]);
    },
    [playTracks],
  );

  const removeFavorite = useCallback(
    async (track: Track) => {
      await api.Favorites.removeTrack(track.source);
    },
    [api],
  );

  const openPlaylists = useCallback(() => {
    void api.Navigation.navigate('/playlists');
  }, [api]);

  const openFavorites = useCallback(() => {
    void api.Navigation.navigate('/favorites');
  }, [api]);

  return {
    playlists,
    favorites,
    topTracks,
    createPlaylist,
    playPlaylist,
    playFavorite,
    removeFavorite,
    openPlaylists,
    openFavorites,
  };
};
