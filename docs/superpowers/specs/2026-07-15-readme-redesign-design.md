# README redesign — design

2026-07-15. TK writes the meaningful copy; this spec covers structure,
visual assets, and the scaffold wording around TK's sections.

## Goal

Reshape README.md around the EmberHearth header pattern
(github.com/tokenfires/emberhearth): centered visual, linked icon row,
centered title, then content. The pitch the layout must serve: the path
from "found it on GitHub" to "playing DOOM in my agent" is very short.

## Structure (top to bottom)

1. **Header** — centered HTML block:
   - `docs/hero.gif`: the game playing inside the Claude desktop app
     window, app chrome visible. Display width ~420px. 6–8 s, ~10 fps,
     budget ≤1.5 MB. Captured via macOS `screencapture` of the real app
     window while the game is driven from the browser tools; assembled
     with ffmpeg palette pipeline (fallback: TK records with QuickTime,
     Vesper converts).
   - `# SkillDoom`, centered.
   - Icon row: four ~36px SVGs in `docs/icons/`, hyperlinked —
     claude.svg → https://claude.com/claude-code,
     chatgpt.svg → https://openai.com/codex,
     hermes.svg → the Nous Research Hermes agent page (verify live),
     openclaw.svg → https://openclaw.ai (mark: lobster claw, per Molty).
     Hand-drawn representative marks, uniform weight, evocative of each
     brand without copying official logo files. Fills must be mid-tone
     or brand-colored (not pure black/white) so the row survives both
     GitHub light and dark modes.
   - One italic tagline line — `[TK COPY]`.
   - Existing not-affiliated disclaimer, small, kept.

2. **"Don't use this — use AIAIO"** — links to
   github.com/sene1337/aiaio and x.com/bradmillscan. Body is `[TK COPY]`.

3. **Setup** — one short promise line, then four subheads, each a
   one-sentence instruction plus one copy-pasteable block:
   - Claude Code: `claude plugin marketplace add robault/skilldoom` +
     `claude plugin install skilldoom@skilldoom`, or say "run doom".
   - OpenClaw: clone; skill auto-loads from `skills/`;
     `openclaw browser open http://localhost:8666/`.
   - Hermes: `hermes skills install
     https://raw.githubusercontent.com/robault/skilldoom/main/skills/skilldoom/SKILL.md`.
   - Any agent, or none: `git clone https://github.com/robault/skilldoom
     && cd skilldoom && python3 -m http.server 8666 --directory dist`.
   - Controls line + audio-starts-muted note (🔇 speaker in hint bar)
     close the section.
   - All `robault/skilldoom` references are deliberate pre-publish stubs
     (TK's call: publish is imminent, correctable in minutes).

4. **Customizing** — two subheads:
   - *Play the real DOOM*: copy WAD to `dist/wads/`, open
     `?wad=DOOM2.WAD`; Steam store link
     (store.steampowered.com/app/2280/DOOM__DOOM_II/) for people who
     don't own it; the never-committed guarantee stays.
   - *Turn the music on*: curl + unzip dgguspat into `dist/timidity/`,
     reload, unmute.

5. **Tail (Option A — lean)**:
   - "How it works" — three bullets: prebuilt doomgeneric wasm +
     Freedoom, zero network at runtime (everything served static from
     `dist/`), music/WADs are local drop-ins the page mounts if present.
     This is the trust section for the security-conscious agent user.
   - Credits & lineage — kept nearly as-is (GPL/trademark obligations).
   - Deleted: "Known limitations" (music works now), "Status"
     (build-session artifact), old "Install" (superseded by Setup).

## Voice rules (scaffold wording)

Per TK: no AI boilerplate ("why it matters", "sharp", "seamless",
"dive in", em-dash-heavy hype). Short statements mixed with longer
sentences, occasionally a run-on. Terse beats florid; the README's
brevity is itself the pitch. TK copy slots are marked
`<!-- TK COPY -->` and left untouched.

## Assets

- New: `docs/hero.gif` (spec above), `docs/icons/{claude,chatgpt,hermes,openclaw}.svg`.
- Retired: `docs/hero.png`, `docs/gameplay.gif` (show the pre-rewrite
  emscripten shell; delete rather than strand).

## Verification

- Every URL in the file fetched live before commit (TK's standing rule),
  except the two deliberate robault/skilldoom pre-publish stubs.
- GIF ≤1.5 MB, renders at 420px without looking like soup.
- README renders correctly in a GitHub-flavored markdown preview;
  icon row alignment checked in both light and dark modes (GitHub
  renders READMEs on both).
- AGENTS.md and SKILL.md cross-references still point at sections that
  exist after the restructure.
