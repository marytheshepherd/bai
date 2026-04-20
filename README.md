# bai (白)

A minimal desktop writing app. Clean interface, local-first, no distractions.

Built with Tauri + React + TypeScript.

## Features

- Rich text editing (bold, italic, headings, alignment)
- Adjustable font family (serif / sans) and font size
- Auto-save to a local SQLite database
- Frameless window with custom controls
- Light and dark theme

## Dev

Requires [Rust](https://rustup.rs) and Node.js.

```bash
npm install
npm run tauri dev
```

## Build

```bash
npm run tauri build
```

Tauri is cross-platform! But you must build on the target OS (no cross-compilation).

| OS | Output |
|---|---|
| Windows | `.exe` + NSIS installer under `bundle/` |
| macOS | `.app` bundle + `.dmg` |
| Linux | `.deb`, `.rpm`, or `.AppImage` |

## Data

Notes are stored in a SQLite database (`bai.db`) in the OS app data directory:

- **Windows:** `%APPDATA%/com.bai.app/bai.db`
- **macOS:** `~/Library/Application Support/com.bai.app/bai.db`
- **Linux:** `~/.local/share/com.bai.app/bai.db`
## Theme

Colors are defined in `src/lib/theme.ts`. Edit the `THEME` and `DARK_THEME` objects to restyle the app.

Tap on the app icon on the landing page to toggle between the two themes.

## License

MIT © 2026 Mary CXH
