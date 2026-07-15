# SkillDoom Journal

Cross-agent journal, adopted from AIAIO's habit of leaving durable notes for
whichever agent picks up the work next. Terse, facts only — full narrative
detail lives in the per-task session reports from the initial build.

## 2026-07-14 — v0.1.0 build (Tasks 1-6)

- **Toolchain:** emsdk `latest` resolved to **6.0.3** (node 22.16.0, python
  3.13.3). Installed outside the repo at `~/tools/emsdk`. `source
  ~/tools/emsdk/emsdk_env.sh` must be re-run in every fresh shell (Bash tool
  resets shell state between invocations, and piping the source command
  loses the exports in the subshell — run it standalone first).

- **`sdl2-config` Makefile patch (required, not optional):** upstream
  `doomgeneric/Makefile.emscripten` derives `SDL_CFLAGS`/`SDL_LIBS` from the
  host's `sdl2-config` (Homebrew, native macOS flags). That breaks the
  emscripten build outright under emsdk 6.0.3, which needs the SDL2/SDL2_mixer
  *ports* selected explicitly. Fix, carried into the vendored copy: set
  `SDL_CFLAGS = -s USE_SDL=2 -s USE_SDL_MIXER=2`, empty `SDL_LIBS`, and append
  `-s USE_SDL=2 -s USE_SDL_MIXER=2` to `LDFLAGS` too (link stage must agree
  with compile stage). See `engine/VENDORED.md` for the exact diff.

- **Nested-`.gitignore` vendoring footgun:** upstream doomgeneric ships its
  own `doomgeneric/.gitignore` with a bare `doomgeneric` pattern (meant to
  ignore the compiled binary at its own repo root). Because we vendor the
  tree into a directory that is *also* named `doomgeneric/`
  (`engine/doomgeneric/doomgeneric/`), git treated that pattern as ignoring
  our entire vendored **source** subtree — 202 `.c`/`.h`/Makefile files
  silently dropped from `git add`. Caught by diffing staged-file count
  against on-disk count before committing. Fix: delete the vendored
  `.gitignore` outright (not copyright-bearing, actively data-lossy here).
  Always sanity-check staged file counts after vendoring a tree that shares a
  directory name with its own contents.

- **`doom1.wad` preload naming:** the Makefile hardcodes
  `--preload-file doom1.wad`, and `doomgeneric_emscripten.c`'s `main()`
  never injects `-iwad`, so `D_FindIWAD()` falls through to its default
  name-scan. We preload a renamed copy of `freedoom1.wad` as `doom1.wad`.
  This makes the engine's static IWAD metadata table think it's "shareware
  Doom" (episode-count implications) even though runtime WAD-lump content
  detection still correctly identifies and displays "Freedoom: Phase 1" —
  cosmetic-only mismatch, not a functional bug. No MIDI music ships either
  (`timidity.cfg`/soundfont were never preloaded); sound effects work fine.

- **Pre-js BYO-WAD design (Task 6):** since the WAD is baked in at build
  time via `--preload-file`, runtime override needs a `--pre-js
  preload_wad.js` hook that runs before `main()`. It parses `?wad=<name>`
  from the URL, sanitizes it to a bare filename (rejects `/`, `\`, `..`),
  fetches `wads/<name>` (relative to the served `dist/` root, i.e.
  `dist/wads/<name>` on disk) into MEMFS via `FS.createPreloadedFile`, and
  sets `Module.arguments = ['-iwad', '<name>']` so `d_iwad.c` picks it up
  over the default scan. No `?wad=` param means no behavior change — the
  baked-in default still loads. A missing/unfetchable WAD fails loudly
  (console error + `alert`), never silently falls back. Verified end-to-end:
  default → "Freedoom: Phase 1", `?wad=freedoom2.wad` → "Freedoom: Phase 2",
  `?wad=nope.wad` → loud failure, `?wad=../freedoom1.wad` → rejected before
  any fetch. `dist/wads/*` needed its own gitignore rule (`wads/*` at repo
  root doesn't cover the `dist/` subdirectory); only `.gitkeep` is tracked
  there so clones keep the directory without ever risking a committed
  commercial WAD.

- **Local-path plugin e2e (Task 5):** `claude plugin marketplace add
  <local-path>` and `claude plugin install claudedoom@claudedoom` (pre-rename
  name) both work
  against a real (isolated-`HOME`) Claude Code install — verified during the
  initial build session. `source: "./"` in
  `.claude-plugin/marketplace.json` (marketplace root == plugin root) is a
  documented, sanctioned pattern, not a workaround. The GitHub
  `owner/repo`-shorthand install path is untested and stays untested until
  the repo is actually published (stealth mode).

## 2026-07-15 — renamed ClaudeDoom → SkillDoom

Renamed the product pre-publish: "Claude" is a registered Anthropic mark and
the project targets multiple agent harnesses, not just Claude Code, so the
old name overclaimed both trademark standing and scope; "SkillDoom" instead
plays on SKILL.md as the universal cross-harness adapter and DOOM's own
"Choose Skill Level" difficulty menu. All identifiers (`skilldoom`), prose,
the skill directory (`skills/skilldoom/`), and the baked `dist/` build were
updated; `docs/plans/2026-07-14-claudedoom-plan.md` is left untouched as a
historical artifact.
