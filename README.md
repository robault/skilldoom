# ClaudeDoom (working title)

> "ClaudeDoom" is a working title — this project is not affiliated with
> Anthropic, and the name may change.

Serves a prebuilt wasm build of DOOM (via [doomgeneric](https://github.com/ozkl/doomgeneric))
into a browser preview pane, with [Freedoom](https://freedoom.github.io/) 0.13.0
bundled as free game data so it runs out of the box.

## Credits & lineage
- **DOOM** engine by **id Software** (GPL-2.0 source release; ZeniMax Media). DOOM is a trademark of id Software LLC. This project is not affiliated with id Software, ZeniMax, Microsoft, or Anthropic.
- **[doomgeneric](https://github.com/ozkl/doomgeneric)** by ozkl — the portable engine this project vendors (GPL-2.0), pinned at `dcb7a8dbc7a16ce3dda29382ac9aae9d77d21284`.
- **[Freedoom](https://freedoom.github.io/)** — free game data (BSD 3-clause), bundled so it plays instantly. This project bundles Freedoom 0.13.0.
- Inspired by **[AIAIO](https://github.com/sene1337/aiaio)** by [@bradmillscan](https://x.com/bradmillscan) — the game that turns YOUR agent sessions into playable levels. Same one-command trick, pointed at your own history. Go play it.

## Your own WADs
The commercial `DOOM.WAD`/`DOOM2.WAD` are **not included and never will be** — buy DOOM, drop your WAD in `wads/` (gitignored), and it loads instead of Freedoom.

## Status

This is an early scaffold. Install/run instructions land once the serving
path is proven out.
