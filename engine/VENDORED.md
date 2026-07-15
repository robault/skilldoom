# Vendored: doomgeneric

- **Upstream:** https://github.com/ozkl/doomgeneric
- **Pinned commit:** `dcb7a8dbc7a16ce3dda29382ac9aae9d77d21284`
- **Vendored on:** 2026-07-14
- **License:** GPL-2.0 (see `LICENSE` at repo root, copied verbatim from upstream)

## What's here

A copy of the upstream source tree (`.git/` removed) at the pinned commit
above. Upstream `LICENSE` and all per-file copyright headers are preserved
untouched. Upstream's own `.gitignore` was intentionally dropped during
vendoring: it contains a bare `doomgeneric` pattern which, if kept, would
cause this repo's git to ignore the entire `doomgeneric/` source subtree.

Build artifacts from compiling this tree are **not** vendored here — they're
excluded on purpose: `*.o` object files, the emscripten build outputs
(`index.html`, `doomgeneric.js`, `doomgeneric.wasm`, `doomgeneric.data`),
and `doom1.wad` (a build-time copy of a Freedoom WAD, not part of the engine
source). The prebuilt bundle that ships to players lives in `dist/` at the
repo root instead — see `dist/` and `wads/` there.

## Local modifications

`doomgeneric/Makefile.emscripten` is patched relative to upstream. Upstream's
`SDL_CFLAGS`/`SDL_LIBS` are derived from `sdl2-config`, which does not produce
flags that build correctly under emsdk 6.0.3 — the emscripten SDL2/SDL2_mixer
ports need to be selected explicitly instead. The patch:

- `SDL_CFLAGS = -s USE_SDL=2 -s USE_SDL_MIXER=2` (was `sdl2-config --cflags`-derived)
- `SDL_LIBS =` (emptied; was `sdl2-config --libs`-derived)
- `-s USE_SDL=2 -s USE_SDL_MIXER=2` appended to `LDFLAGS` (so the link stage agrees with the compile stage)

See the `NOTE (Task 1 build, 2026-07-14)` comment directly above `SDL_CFLAGS`
in that file for the inline rationale.

`doomgeneric/preload_wad.js` is a new file (not upstream), added for Task 6
"bring-your-own-WAD" support. It's wired into the build via `--pre-js
preload_wad.js`, also appended to `LDFLAGS` in `Makefile.emscripten` (see the
`NOTE (Task 6 build, 2026-07-14)` comment directly above that LDFLAGS line).

The baked-in WAD (`doom1.wad`, a renamed freedoom1.wad, embedded into
`doomgeneric.data` via `--preload-file`) still loads by default with no
`?wad=` query param — this patch doesn't touch that path. When `?wad=<name>`
is present, `preload_wad.js` runs as a `Module.preRun` hook: it sanitizes
`<name>` to a bare filename (rejecting `/`, `\`, and `..`), fetches
`wads/<name>` (same-origin, relative to the served `dist/`) into MEMFS via
`FS.createPreloadedFile`, and sets `Module.arguments = ['-iwad', '<name>']`
so `d_iwad.c`'s `D_FindIWAD()` uses it instead of the baked-in default. A
missing/unfetchable WAD fails loudly (console error + `alert`) rather than
silently falling back.

`dist/index.html`'s `<title>` was hand-edited post-build from Emscripten's
default "Emscripten-Generated Code" to "ClaudeDoom" — this is not produced by
the build itself. Any rebuild that regenerates `dist/index.html` will
overwrite it back to the default; re-apply the title edit by hand, or wire a
custom `--shell-file` into the emcc invocation so the title is baked in.
