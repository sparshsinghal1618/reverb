<p align="center">
  <img src="branding/icon.svg" alt="ReVerb" width="120" height="120">
</p>

<h1 align="center">ReVerb</h1>

<p align="center">
  A free, open-source desktop music player without ads or tracking.<br>
  Search for any song or artist, build playlists, and start listening.
</p>

<p align="center">
  Windows &middot; macOS &middot; Linux
</p>

---

ReVerb is a rebranded fork of [Nuclear](https://github.com/nukeop/nuclear), the
open-source music player by [nukeop](https://github.com/nukeop). It keeps the
same feature set and codebase, with its own name, logo, interface palette, app
identifier, and packaging.

## Features

- Search for music and stream it from many sources through plugins
- Artist, album, and track pages with metadata, biographies, and discographies
- Queue with shuffle, repeat, and drag-and-drop reordering
- Favorites and playlists, including import and export
- Built-in plugin store and a plugin SDK
- Built-in themes plus custom CSS themes, with light and dark modes
- Synced lyrics
- Listening history and statistics
- ReVerb Jam remote control from a phone or another device on your network
- MCP server, HTTP API, and MPD server for external control
- Keyboard shortcuts and localization

## Development

ReVerb is a pnpm monorepo managed with Turborepo. The desktop app is built with
Tauri (Rust + React), with shared packages for the UI, model, themes, i18n, and
the plugin SDK.

### Prerequisites

- Node.js >= 22
- pnpm >= 9
- Rust (stable)
- Platform-specific Tauri dependencies ([Tauri prerequisites](https://v2.tauri.app/start/prerequisites/))

### Getting started

```bash
pnpm install
pnpm dev
```

### Useful commands

```bash
pnpm dev            # Run the player in dev mode
pnpm dev:remote     # Same, but binds Vite to 0.0.0.0 for LAN remote control
pnpm build          # Build all packages
pnpm tauri build    # Build the desktop app
pnpm test           # Run tests
pnpm lint           # Lint all packages
pnpm type-check     # TypeScript checks
pnpm storybook      # Run Storybook
```

### Project layout

| Package | Purpose |
| --- | --- |
| `@reverb/player` | Main Tauri app (React + Rust) |
| `@reverb/ui` | Shared UI components |
| `@reverb/plugin-sdk` | Plugin system SDK |
| `@reverb/model` | Shared data model |
| `@reverb/themes` | Theming system |
| `@reverb/hifi` | HTML5 audio component |
| `@reverb/tailwind-config` | Shared Tailwind configuration |
| `@reverb/i18n` | Internationalization |
| `@reverb/storybook` | Component demos |
| `@reverb/tools` | Build and maintenance utilities |

## Upstream services

ReVerb reuses some services and documentation from the upstream Nuclear
project, so links to `nuclearplayer.com` and the upstream plugin store may still
appear in the app. They are not operated by ReVerb.

## License and attribution

ReVerb is distributed under the GNU Affero General Public License v3.0. See
[LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).

ReVerb is not affiliated with or endorsed by the Nuclear project.
