# Vendored: doomgeneric

- **Upstream:** https://github.com/ozkl/doomgeneric
- **Pinned commit:** `dcb7a8dbc7a16ce3dda29382ac9aae9d77d21284`
- **Vendored on:** 2026-07-14
- **License:** GPL-2.0 (see `LICENSE` at repo root, copied verbatim from upstream)

## What's here

A copy of the upstream source tree (`.git/` removed) at the pinned commit
above. Upstream `LICENSE` and all per-file copyright headers are preserved
untouched.

Build artifacts from compiling this tree are **not** vendored here — they're
excluded on purpose: `*.o` object files, the emscripten build outputs
(`doomgeneric.html`, `doomgeneric.js`, `doomgeneric.wasm`, `doomgeneric.data`),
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
