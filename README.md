# SkillDoom

> This project is not affiliated with Anthropic. "SkillDoom" plays on the
> SKILL.md format — the universal cross-harness adapter this project ships
> as — and DOOM's own difficulty menu, "Choose Skill Level." Hurt me plenty.

Serves a prebuilt wasm build of DOOM (via [doomgeneric](https://github.com/ozkl/doomgeneric))
into a browser preview pane, with [Freedoom](https://freedoom.github.io/) 0.13.0
bundled as free game data so it runs out of the box — no compiling, no network
calls, one command to launch.

![SkillDoom running in a browser preview pane](docs/hero.png)

## Install

### One command (available at launch — not yet published)

Once this repo is public, this is the intended install:

```
/plugin marketplace add <owner>/<repo>
```

*(placeholder — the real `owner/repo` will be filled in when this ships;
don't run this yet, it doesn't resolve to anything today)*

### Proven today: local-path install

This exact flow was tested end-to-end against a real Claude Code install
using an isolated `HOME`.

```
claude plugin marketplace add /path/to/SkillDoom
claude plugin install skilldoom@skilldoom
```

Then say "run doom" / "play doom", or start the `skilldoom` launch config
yourself and open the preview pane.

### No-plugin fallback

Clone the repo, start the server, open the page — verified during the
initial build session:

```
git clone <REPO-URL> && cd <repo>
```

Then either start the `skilldoom` launch config, or run it directly:

```
python3 -m http.server 8666 --directory dist
```

Open `http://localhost:8666/` in the preview pane.

Using a different agent or harness (OpenClaw, Hermes, etc.)? See
[AGENTS.md](AGENTS.md).

## Credits & lineage
- **DOOM** engine by **id Software** (GPL-2.0 source release; ZeniMax Media). DOOM is a trademark of id Software LLC. This project is not affiliated with id Software, ZeniMax, Microsoft, or Anthropic.
- **[doomgeneric](https://github.com/ozkl/doomgeneric)** by ozkl — the portable engine this project vendors (GPL-2.0), pinned at `dcb7a8dbc7a16ce3dda29382ac9aae9d77d21284`.
- **[Freedoom](https://freedoom.github.io/)** — free game data (BSD 3-clause), bundled so it plays instantly. This project bundles Freedoom 0.13.0.
- Inspired by **[AIAIO](https://github.com/sene1337/aiaio)** by [@bradmillscan](https://x.com/bradmillscan) — the game that turns YOUR agent sessions into playable levels. Same one-command trick, pointed at your own history. Go play it.

## Controls
- Arrow keys — move
- Ctrl — fire
- Space — open doors / use
- Enter — select menu items

## Bring your own WAD

Freedoom ships by default so the game runs instantly with zero setup. If you
own `DOOM.WAD` / `DOOM2.WAD` (or any other IWAD), you can use it instead:

1. Copy your WAD file into `dist/wads/` (e.g. `dist/wads/DOOM2.WAD`).
2. Open `http://localhost:8666/?wad=DOOM2.WAD` — the filename in the query
   string must match the file on disk exactly, including case.

The commercial `DOOM.WAD`/`DOOM2.WAD` are **not included and never will be**.
`dist/wads/*` is gitignored (only a `.gitkeep` is tracked) specifically so a
dropped-in commercial WAD can never accidentally get committed. A missing or
misnamed WAD fails loudly (console error + alert) instead of silently
falling back to Freedoom.

## Known limitations
- **No MIDI music.** The build doesn't preload a Timidity soundfont, so
  music doesn't play. Sound effects work fine.
- Saving/config persistence, touch controls, and multiplayer are out of
  scope for v1 (see the project plan under `docs/plans/`).

## Status

Core engine, launch config, plugin packaging, and BYO-WAD loading are all
built and verified end-to-end during the initial build session.
