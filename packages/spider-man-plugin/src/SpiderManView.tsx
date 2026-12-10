import type { CSSProperties, FC, ReactNode } from 'react';
import { useState } from 'react';

import type {
  CustomViewComponent,
  FavoriteEntry,
  PlaylistIndexEntry,
  TopTrack,
  Track,
  QueueItem,
} from '@reverb/plugin-sdk';
import { formatArtistNames, pickArtwork } from '@reverb/plugin-sdk';

import {
  HeartIcon,
  HomeIcon,
  ListIcon,
  MusicIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  PreviousIcon,
  RepeatIcon,
  SearchIcon,
  ShuffleIcon,
  SparklesIcon,
  TrashIcon,
  VolumeIcon,
} from './icons';
import {
  Cover,
  EmptyState,
  formatMs,
  formatPlays,
  formatSeconds,
  IconButton,
  Panel,
  SectionHeader,
  StatusPill,
  ToggleRow,
} from './ui';
import type { AppearanceController } from './useAppearance';
import { useAppearance } from './useAppearance';
import type { LibraryController } from './useLibrary';
import { useLibrary } from './useLibrary';
import type { PlayerController } from './usePlayer';
import { usePlayer } from './usePlayer';

type QuickLink = {
  label: string;
  path: string;
  icon: ReactNode;
};

const QUICK_LINKS: QuickLink[] = [
  { label: 'Home', path: '/dashboard', icon: <HomeIcon size={14} /> },
  { label: 'Queue', path: '/queue', icon: <ListIcon size={14} /> },
  { label: 'Playlists', path: '/playlists', icon: <MusicIcon size={14} /> },
  { label: 'Favorites', path: '/favorites', icon: <HeartIcon size={14} /> },
  { label: 'Search', path: '/search', icon: <SearchIcon size={14} /> },
];

const WEB_RADII = [36, 72, 108, 144, 180];

const WebOverlay: FC = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <svg
      className="absolute -top-24 -left-24 h-[26rem] w-[26rem] text-red-400 opacity-[0.18]"
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
    >
      <path d="M0 0 200 200" />
      <path d="M0 0 200 160" />
      <path d="M0 0 160 200" />
      <path d="M0 0 200 120" />
      <path d="M0 0 120 200" />
      <path d="M0 0 200 80" />
      <path d="M0 0 80 200" />
      <path d="M0 0 200 40" />
      <path d="M0 0 40 200" />
      {WEB_RADII.map((radius) => (
        <path
          key={radius}
          d={`M${radius} 0 A${radius} ${radius} 0 0 1 0 ${radius}`}
        />
      ))}
    </svg>
    <svg
      className="absolute -right-24 -bottom-24 h-[26rem] w-[26rem] rotate-180 text-red-400 opacity-[0.12]"
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
    >
      <path d="M0 0 200 200" />
      <path d="M0 0 200 160" />
      <path d="M0 0 160 200" />
      <path d="M0 0 200 120" />
      <path d="M0 0 120 200" />
      <path d="M0 0 200 80" />
      <path d="M0 0 80 200" />
      <path d="M0 0 200 40" />
      <path d="M0 0 40 200" />
      {WEB_RADII.map((radius) => (
        <path
          key={radius}
          d={`M${radius} 0 A${radius} ${radius} 0 0 1 0 ${radius}`}
        />
      ))}
    </svg>
  </div>
);

const QuickLinkButton: FC<{
  link: QuickLink;
  onNavigate: (path: string) => void;
}> = ({ link, onNavigate }) => (
  <button
    type="button"
    onClick={() => onNavigate(link.path)}
    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-white"
  >
    {link.icon}
    {link.label}
  </button>
);

const GhostButton: FC<{
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}> = ({ children, onClick, disabled = false }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold tracking-widest text-zinc-400 uppercase transition hover:border-red-500/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
  >
    {children}
  </button>
);

const NowPlayingPanel: FC<{ glass: boolean; player: PlayerController }> = ({
  glass,
  player,
}) => {
  const track = player.current?.track;
  const artworkUrl = track
    ? pickArtwork(track.artwork, 'cover', 512)?.url
    : undefined;
  const artists = track ? formatArtistNames(track.artists) : '';
  const album = track?.album?.title;
  const trackDuration = (track?.durationMs ?? 0) / 1000;
  const duration =
    player.playback.duration > 0 ? player.playback.duration : trackDuration;
  const seek = Math.min(player.playback.seek, duration || 0);
  const isPlaying = player.playback.status === 'playing';

  return (
    <Panel glass={glass} className="p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <SectionHeader
          title="Now Playing"
          hint="Your friendly neighborhood queue"
        />
        <StatusPill status={player.playback.status} />
      </div>

      {track ? (
        <>
          <div className="mt-5 flex flex-col gap-5 sm:flex-row">
            <Cover
              src={artworkUrl}
              alt={track.title}
              sizeClass="h-40 w-40 sm:h-44 sm:w-44"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <h3 className="truncate text-2xl font-black tracking-tight text-white">
                {track.title}
              </h3>
              <p className="mt-1 truncate text-sm font-medium text-red-400">
                {artists}
              </p>
              <p className="mt-0.5 truncate text-xs text-zinc-500">
                {album ? `${album} · ` : ''}
                {formatSeconds(trackDuration)}
              </p>

              <div className="mt-auto pt-5">
                <input
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 1}
                  step={0.1}
                  value={seek}
                  disabled={duration <= 0}
                  onChange={(event) =>
                    player.seekTo(Number(event.target.value))
                  }
                  aria-label="Seek"
                  className="w-full cursor-pointer accent-red-500 disabled:cursor-not-allowed disabled:opacity-40"
                />
                <div className="mt-1 flex justify-between text-[11px] text-zinc-500 tabular-nums">
                  <span>{formatSeconds(seek)}</span>
                  <span>{formatSeconds(duration)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5">
            <IconButton
              label="Shuffle"
              size="sm"
              active={player.shuffle}
              onClick={player.toggleShuffle}
            >
              <ShuffleIcon />
            </IconButton>
            <IconButton label="Previous track" onClick={player.previous}>
              <PreviousIcon />
            </IconButton>
            <IconButton
              label={isPlaying ? 'Pause' : 'Play'}
              tone="primary"
              size="lg"
              onClick={player.togglePlay}
            >
              {isPlaying ? <PauseIcon size={24} /> : <PlayIcon size={24} />}
            </IconButton>
            <IconButton label="Next track" onClick={player.next}>
              <NextIcon />
            </IconButton>
            <IconButton
              label={`Repeat: ${player.repeat}`}
              size="sm"
              active={player.repeat !== 'off'}
              onClick={player.cycleRepeat}
            >
              <RepeatIcon one={player.repeat === 'one'} />
            </IconButton>

            <div className="ml-auto flex items-center gap-2 pl-2">
              <IconButton
                label={player.muted ? 'Unmute' : 'Mute'}
                size="sm"
                onClick={player.toggleMute}
              >
                <VolumeIcon muted={player.muted} />
              </IconButton>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={player.volume}
                onChange={(event) =>
                  player.changeVolume(Number(event.target.value))
                }
                aria-label="Volume"
                className="w-24 cursor-pointer accent-red-500"
              />
              <IconButton
                label={
                  player.currentIsFavorite
                    ? 'Remove from favorites'
                    : 'Add to favorites'
                }
                size="sm"
                active={player.currentIsFavorite}
                onClick={player.toggleFavorite}
              >
                <HeartIcon filled={player.currentIsFavorite} />
              </IconButton>
            </div>
          </div>
        </>
      ) : (
        <div className="mt-5">
          <EmptyState
            icon={<SparklesIcon size={26} />}
            title="Nothing playing yet"
            hint="Pick a playlist, favorite, or search for a track to start swinging."
          />
        </div>
      )}
    </Panel>
  );
};

const UpNextPanel: FC<{
  glass: boolean;
  items: QueueItem[];
  onPlay: (id: string) => void;
  onClear: () => void;
}> = ({ glass, items, onPlay, onClear }) => (
  <Panel glass={glass} className="flex flex-col p-5">
    <SectionHeader
      title="Up Next"
      hint={`${items.length} track${items.length === 1 ? '' : 's'} queued`}
      action={
        items.length > 0 ? (
          <GhostButton onClick={onClear}>Clear</GhostButton>
        ) : undefined
      }
    />
    <div className="mt-4 flex-1">
      {items.length === 0 ? (
        <EmptyState
          icon={<ListIcon size={24} />}
          title="Queue is clear"
          hint="Play a playlist or favorite to fill up the queue."
        />
      ) : (
        <ul className="space-y-1">
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onPlay(item.id)}
                className="group flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition hover:bg-white/5"
              >
                <span className="w-5 text-center text-[11px] text-zinc-500 tabular-nums group-hover:text-red-400">
                  {index + 1}
                </span>
                <Cover
                  src={pickArtwork(item.track.artwork, 'thumbnail', 64)?.url}
                  alt={item.track.title}
                  sizeClass="h-9 w-9"
                  roundedClass="rounded-lg"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-white">
                    {item.track.title}
                  </span>
                  <span className="block truncate text-xs text-zinc-500">
                    {formatArtistNames(item.track.artists)}
                  </span>
                </span>
                <span className="text-[11px] text-zinc-500 tabular-nums">
                  {formatMs(item.track.durationMs)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  </Panel>
);

const PlaylistsPanel: FC<{
  glass: boolean;
  library: LibraryController;
}> = ({ glass, library }) => {
  const [name, setName] = useState('');

  const submit = async () => {
    const trimmed = name.trim();
    if (!trimmed) {
      return;
    }
    setName('');
    await library.createPlaylist(trimmed);
  };

  return (
    <Panel glass={glass} className="flex flex-col p-5">
      <SectionHeader
        title="Playlists"
        hint={`${library.playlists.length} saved`}
        action={<GhostButton onClick={library.openPlaylists}>Open</GhostButton>}
      />
      <form
        className="mt-4 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="New playlist"
          className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-red-500/60 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Create playlist"
          disabled={!name.trim()}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <PlusIcon />
        </button>
      </form>

      <div className="mt-3 flex-1">
        {library.playlists.length === 0 ? (
          <EmptyState
            icon={<MusicIcon size={24} />}
            title="No playlists yet"
            hint="Create one above to start building your web of tracks."
          />
        ) : (
          <ul className="space-y-1">
            {library.playlists.slice(0, 6).map((playlist) => (
              <PlaylistRow
                key={playlist.id}
                playlist={playlist}
                onPlay={library.playPlaylist}
                onOpen={library.openPlaylists}
              />
            ))}
          </ul>
        )}
      </div>
    </Panel>
  );
};

const PlaylistRow: FC<{
  playlist: PlaylistIndexEntry;
  onPlay: (id: string) => Promise<void>;
  onOpen: () => void;
}> = ({ playlist, onPlay, onOpen }) => (
  <li className="flex items-center gap-1 rounded-xl px-1 py-1 transition hover:bg-white/5">
    <IconButton
      label={`Play ${playlist.name}`}
      size="sm"
      onClick={() => void onPlay(playlist.id)}
    >
      <PlayIcon size={14} />
    </IconButton>
    <button type="button" onClick={onOpen} className="min-w-0 flex-1 text-left">
      <span className="block truncate text-sm font-medium text-white">
        {playlist.name}
      </span>
      <span className="block text-[11px] text-zinc-500">
        {playlist.itemCount} track{playlist.itemCount === 1 ? '' : 's'}
      </span>
    </button>
  </li>
);

const FavoritesPanel: FC<{
  glass: boolean;
  library: LibraryController;
}> = ({ glass, library }) => (
  <Panel glass={glass} className="flex flex-col p-5">
    <SectionHeader
      title="Favorites"
      hint={`${library.favorites.length} saved`}
      action={<GhostButton onClick={library.openFavorites}>Open</GhostButton>}
    />
    <div className="mt-4 flex-1">
      {library.favorites.length === 0 ? (
        <EmptyState
          icon={<HeartIcon size={24} />}
          title="No favorites yet"
          hint="Tap the heart on any track to keep it close."
        />
      ) : (
        <ul className="space-y-1">
          {library.favorites.slice(0, 6).map((entry) => (
            <FavoriteRow
              key={`${entry.ref.source.provider}:${entry.ref.source.id}`}
              entry={entry}
              onPlay={library.playFavorite}
              onRemove={library.removeFavorite}
            />
          ))}
        </ul>
      )}
    </div>
  </Panel>
);

const FavoriteRow: FC<{
  entry: FavoriteEntry<Track>;
  onPlay: (track: Track) => Promise<void>;
  onRemove: (track: Track) => Promise<void>;
}> = ({ entry, onPlay, onRemove }) => (
  <li className="flex items-center gap-1 rounded-xl px-1 py-1 transition hover:bg-white/5">
    <IconButton
      label={`Play ${entry.ref.title}`}
      size="sm"
      onClick={() => void onPlay(entry.ref)}
    >
      <PlayIcon size={14} />
    </IconButton>
    <Cover
      src={pickArtwork(entry.ref.artwork, 'thumbnail', 64)?.url}
      alt={entry.ref.title}
      sizeClass="h-8 w-8"
      roundedClass="rounded-md"
    />
    <span className="ml-1 min-w-0 flex-1">
      <span className="block truncate text-sm font-medium text-white">
        {entry.ref.title}
      </span>
      <span className="block truncate text-[11px] text-zinc-500">
        {formatArtistNames(entry.ref.artists)}
      </span>
    </span>
    <IconButton
      label={`Remove ${entry.ref.title} from favorites`}
      size="sm"
      onClick={() => void onRemove(entry.ref)}
    >
      <TrashIcon size={14} />
    </IconButton>
  </li>
);

const TopTracksPanel: FC<{ glass: boolean; tracks: TopTrack[] }> = ({
  glass,
  tracks,
}) => (
  <Panel glass={glass} className="p-5">
    <SectionHeader
      title="Heavy Rotation"
      hint="Most played tracks in the last 30 days"
    />
    {tracks.length === 0 ? (
      <div className="mt-4">
        <EmptyState
          icon={<SparklesIcon size={24} />}
          title="No listening history yet"
          hint="Play a few tracks and your top songs will show up here."
        />
      </div>
    ) : (
      <ol className="mt-4 grid gap-2 sm:grid-cols-2">
        {tracks.map((track, index) => (
          <li
            key={`${track.title}:${track.artists.join(',')}:${index}`}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-black/20 px-3 py-2"
          >
            <span className="w-5 text-center text-sm font-black text-red-500/80">
              {index + 1}
            </span>
            <Cover
              src={track.artworkUrl ?? undefined}
              alt={track.title}
              sizeClass="h-9 w-9"
              roundedClass="rounded-lg"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-white">
                {track.title}
              </span>
              <span className="block truncate text-[11px] text-zinc-500">
                {track.artists.join(', ')}
              </span>
            </span>
            <span className="text-[11px] text-zinc-500">
              {formatPlays(track.plays)}
            </span>
          </li>
        ))}
      </ol>
    )}
  </Panel>
);

const AppearancePanel: FC<{
  glass: boolean;
  appearance: AppearanceController;
}> = ({ glass, appearance }) => (
  <Panel glass={glass} className="p-5">
    <SectionHeader
      title="Style"
      hint="Saved automatically to ReVerb settings"
    />
    <div className="mt-4 space-y-2">
      <ToggleRow
        label="Glass UI"
        description="Translucent panels with a frosted blur."
        value={appearance.values.glassUi}
        onChange={() => appearance.toggle('glassUi')}
      />
      <ToggleRow
        label="Pitch black"
        description="Pure black background instead of the red gradient."
        value={appearance.values.pitchBlack}
        onChange={() => appearance.toggle('pitchBlack')}
      />
      <ToggleRow
        label="Web pattern"
        description="Subtle web lines in the dashboard corners."
        value={appearance.values.webPattern}
        onChange={() => appearance.toggle('webPattern')}
      />
    </div>
    <p className="mt-3 text-[11px] leading-relaxed text-zinc-500">
      These options also appear in Settings → Spider-Man.
    </p>
  </Panel>
);

export const SpiderManView: CustomViewComponent = ({ api }) => {
  const player = usePlayer(api);
  const appearance = useAppearance(api);
  const library = useLibrary(api, player.playTracks);

  const { glassUi, pitchBlack, webPattern } = appearance.values;

  const backgroundStyle: CSSProperties = pitchBlack
    ? { backgroundColor: '#000000' }
    : {
        backgroundImage:
          'radial-gradient(ellipse at top, #7f1d1d 0%, #1a0505 52%, #000000 100%)',
      };

  const upNext = player.queue
    ? player.queue.items.slice(
        player.queue.currentIndex + 1,
        player.queue.currentIndex + 9,
      )
    : [];

  const navigate = (path: string) => {
    void api.Navigation.navigate(path);
  };

  return (
    <div
      className="relative min-h-full w-full overflow-hidden px-4 py-6 md:px-6"
      style={backgroundStyle}
    >
      {webPattern ? <WebOverlay /> : null}

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-5">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-red-400/60 bg-gradient-to-br from-red-600 to-red-950 shadow-[0_0_35px_rgba(239,68,68,0.45)]">
              <span className="text-lg font-black tracking-tight text-white">
                SM
              </span>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.45em] text-red-400 uppercase">
                Friendly neighborhood player
              </p>
              <h1 className="text-3xl font-black tracking-tight text-white uppercase md:text-4xl">
                Spider<span className="text-red-500">-Man</span>
              </h1>
              <p className="text-xs text-zinc-400">
                With great music comes great responsibility.
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-2">
            {QUICK_LINKS.map((link) => (
              <QuickLinkButton
                key={link.path}
                link={link}
                onNavigate={navigate}
              />
            ))}
          </nav>
        </header>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <NowPlayingPanel glass={glassUi} player={player} />
          <AppearancePanel glass={glassUi} appearance={appearance} />
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <UpNextPanel
            glass={glassUi}
            items={upNext}
            onPlay={player.playQueueItem}
            onClear={player.clearQueue}
          />
          <PlaylistsPanel glass={glassUi} library={library} />
          <FavoritesPanel glass={glassUi} library={library} />
        </div>

        <TopTracksPanel glass={glassUi} tracks={library.topTracks} />
      </div>
    </div>
  );
};
