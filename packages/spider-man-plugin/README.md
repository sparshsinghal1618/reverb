# Spider-Man Plugin for ReVerb

A fan-made Spider-Man dashboard for [ReVerb](../player): a full player control
surface with red-and-black web styling, a glass UI mode, and a pitch black mode.

Version `0.00.1`.

## Features

- **Now Playing** — artwork, title, artist, album, live progress, seek, play/pause,
  previous/next, shuffle, repeat (off → all → one), volume, mute, and a favorite
  toggle for the current track.
- **Up Next** — the next tracks in the queue; click any row to jump to it, or
  clear the queue.
- **Playlists** — browse saved playlists, play one with a click, and create a new
  playlist without leaving the dashboard.
- **Favorites** — play or remove favorite tracks directly from the view.
- **Heavy Rotation** — your most played tracks from the last 30 days.
- **Glass UI** — toggle translucent, blurred panels (on by default).
- **Pitch black** — toggle a pure black background instead of the red gradient
  (on by default).
- **Web pattern** — subtle corner webs you can turn off.
- **Persistent settings** — every appearance toggle is stored in ReVerb's
  settings store and also appears under **Settings → Spider-Man**.

## Install

### From a release zip

1. Download `spider-man-plugin-0.00.1.zip` from the GitHub release.
2. Extract it so `package.json` sits at the root of the extracted folder.
3. In ReVerb, open **Settings → Plugins → Installed**, click **Add plugin**,
   and select the extracted folder. Restart if the sidebar entry does not appear.

Managed installs live in:

```
%APPDATA%\com.reverb.player\plugins\<plugin-id>\<version>\
```

### Manual install (Windows)

Copy this folder to:

```
%APPDATA%\com.reverb.player\plugins\spider-man-plugin\0.00.1\
```

Then add or update the matching entry in
`%APPDATA%\com.reverb.player\plugins.json` (flat dotted keys, not nested):

```json
{
  "plugins.spider-man-plugin": {
    "id": "spider-man-plugin",
    "version": "0.00.1",
    "path": "C:\\Users\\<you>\\AppData\\Roaming\\com.reverb.player\\plugins\\spider-man-plugin\\0.00.1",
    "installationMethod": "dev",
    "enabled": true,
    "installedAt": "2026-12-10T00:00:00.000Z",
    "lastUpdatedAt": "2026-12-10T00:00:00.000Z"
  }
}
```

Restart ReVerb. **Spider-Man** appears in the left sidebar.

## Development

The plugin is compiled in-app with esbuild, so it ships as TypeScript source.
`main` points at `src/index.tsx`; no build step is required.

```
spider-man-plugin/
  package.json
  src/
    index.tsx          # plugin lifecycle + view registration
    SpiderManView.tsx  # dashboard UI
    usePlayer.ts       # playback + queue bindings
    useLibrary.ts      # playlists, favorites, history
    useAppearance.ts   # persistent glass/pitch-black/web settings
    settings.ts        # setting definitions
    ui.tsx             # shared panels, toggles, formatting
    icons.tsx          # inline SVG icons
```

Only these modules are available at runtime: `react`, `react/jsx-runtime`,
`@reverb/plugin-sdk`, and `@reverb/ui` (plus the legacy `@nuclearplayer/*`
aliases).

## License

AGPL-3.0-only. See [LICENSE](./LICENSE).
