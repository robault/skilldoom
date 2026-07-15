<div align="center">
  <img src="docs/hero.gif" width="420" alt="DOOM playing inside the Claude desktop app — chat on the left, game in the preview pane on the right">

  <h1>SkillDoom</h1>

  <p>
    <a href="https://claude.com/claude-code"><img src="docs/icons/claude.svg" width="36" height="36" alt="Claude Code"></a>&nbsp;&nbsp;
    <a href="https://openai.com/codex"><img src="docs/icons/chatgpt.svg" width="36" height="36" alt="ChatGPT / Codex"></a>&nbsp;&nbsp;
    <a href="https://github.com/NousResearch/hermes-agent"><img src="docs/icons/hermes.svg" width="36" height="36" alt="Hermes agent"></a>&nbsp;&nbsp;
    <a href="https://openclaw.ai"><img src="docs/icons/openclaw.svg" width="36" height="36" alt="OpenClaw"></a>
  </p>

  <em><!-- TK COPY: one-line tagline -->[TK: tagline goes here]</em>

  <sub>Not affiliated with Anthropic, OpenAI, Nous Research, OpenClaw, id Software, ZeniMax, or Microsoft.
  "SkillDoom" plays on the SKILL.md format this project ships as, and DOOM's own difficulty menu:
  "Choose Skill Level." Hurt me plenty.</sub>
</div>

## Don't use this — use AIAIO

<!-- TK COPY: this whole section is TK's. Links verified 2026-07-15; keep them. -->
[TK: your copy goes here]

[Agents in Amnesia (AIAIO)](https://github.com/sene1337/aiaio) by [@bradmillscan](https://x.com/bradmillscan)

## Setup

From "found it on GitHub" to playing: about a minute. Pick your agent.

### Claude Code

```
claude plugin marketplace add robault/skilldoom
claude plugin install skilldoom@skilldoom
```

Then say "run doom". The plugin starts the server and opens the preview pane itself.

### OpenClaw

```
git clone https://github.com/robault/skilldoom && cd skilldoom
```

The skill auto-loads from `skills/`. Ask for doom, and the agent serves
`dist/` and opens `http://localhost:8666/` in its managed browser.

### Hermes

```
hermes skills install https://raw.githubusercontent.com/robault/skilldoom/main/skills/skilldoom/SKILL.md
```

### Any agent, or none

```
git clone https://github.com/robault/skilldoom && cd skilldoom
python3 -m http.server 8666 --directory dist
```

Open `http://localhost:8666/`. Nothing to compile, nothing to install —
`dist/` is prebuilt and the python one-liner is the entire stack.

**Controls:** arrows move, ctrl fires, space opens doors, enter picks menu
items. Audio starts muted so the demons don't announce themselves to your
whole office; the speaker at the bottom of the page turns them loose.

## Customizing

### Play the real DOOM

Freedoom plays out of the box. If you own DOOM or DOOM II
([Steam sells both](https://store.steampowered.com/app/2280/DOOM__DOOM_II/)):

1. Copy your WAD into `dist/wads/` — e.g. `dist/wads/DOOM2.WAD`.
2. Open `http://localhost:8666/?wad=DOOM2.WAD`. The filename in the URL
   must match the file on disk exactly, including case.

Commercial WADs are never bundled here and never will be. `dist/wads/` is
gitignored so a dropped-in WAD can't sneak into a commit, and a missing or
misnamed WAD fails loudly instead of quietly falling back to Freedoom.

### Turn the music on

The synth is already in the build; what's missing are the instrument
sounds — about 5 MB of GUS patches, fetched once:

```
curl -L -o /tmp/dgguspat.zip https://www.gamers.org/pub/idgames/music/dgguspat.zip
unzip -o /tmp/dgguspat.zip -d dist/timidity
```

Reload, unmute, and E1M1 sounds like 1993. Like the WADs, the patches stay
out of git — the original Gravis samples carry no formal license, so you
fetch them and this repo doesn't ship them.

## How it works

- `dist/` is a prebuilt wasm port of the DOOM engine with Freedoom data
  baked in. No toolchain, no build step, no dependencies beyond python3.
- At runtime the page makes zero network calls. Engine, game data, music,
  your WADs — everything is served same-origin from `dist/`.
- WADs and music patches are optional local drop-ins. The page mounts them
  when they exist and carries on without them when they don't.

## Credits & lineage

- **DOOM** engine by **id Software** (GPL-2.0 source release; ZeniMax
  Media). DOOM is a trademark of id Software LLC.
- **[doomgeneric](https://github.com/ozkl/doomgeneric)** by ozkl — the
  portable engine this project vendors (GPL-2.0), pinned at
  `dcb7a8dbc7a16ce3dda29382ac9aae9d77d21284`.
- **[Freedoom](https://freedoom.github.io/)** — free game data
  (BSD 3-clause), bundled so it plays instantly. This project bundles
  Freedoom 0.13.0.
- Inspired by **[AIAIO](https://github.com/sene1337/aiaio)** by
  [@bradmillscan](https://x.com/bradmillscan) — the game that turns YOUR
  agent sessions into playable levels. Same one-command trick, pointed at
  your own history. Go play it.
