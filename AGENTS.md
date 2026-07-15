# AGENTS.md — SkillDoom playbook for any agent

A harness-neutral install/support playbook so any coding agent — Claude Code,
OpenClaw, Hermes, or anything else that reads `AGENTS.md` — can set this up
and answer questions without a human doing it by hand. Full background,
credits, and lineage: see [README.md](README.md). Pattern credited to
[AIAIO](https://github.com/sene1337/aiaio) by
[@bradmillscan](https://x.com/bradmillscan) — this file mirrors their
agent-facing playbook move.

## Setup playbook (proven, harness-neutral)

`dist/` is a prebuilt static build. Nothing to compile, nothing to `npm
install` — just clone, serve, open.

```
git clone <REPO-URL> && cd <repo>
```

*(placeholder — filled in at launch)*

```
python3 -m http.server 8666 --directory dist
```

Open `http://localhost:8666/`.

Controls: WASD or arrow keys move, right shift (or ctrl) fires, space opens
doors / use, enter selects menu items.

## Per-harness notes

### Claude Code
Has richer packaging available: a plugin install path and a `skilldoom`
launch config that starts the server and opens a preview pane for you. See
[README.md](README.md#setup) and
[skills/skilldoom/SKILL.md](skills/skilldoom/SKILL.md) for the exact
commands.

### OpenClaw
> Untested on this machine — OpenClaw is not installed here. The behavior
> and command below are cited from the OpenClaw docs, not verified against
> a real install by this project.

Skills follow the AgentSkills spec and auto-load from `<workspace>/skills/`,
so `skills/skilldoom/SKILL.md` is picked up automatically when OpenClaw is
run from a clone of this repo — per the
[OpenClaw skills docs](https://docs.openclaw.ai/tools/skills). No install
step needed.

An agent with the managed browser tool can open the game itself — per the
[OpenClaw browser docs](https://docs.openclaw.ai/cli/browser):

```
openclaw browser open http://localhost:8666/
```

### Hermes

```
hermes skills install <raw SKILL.md URL>
```

*(placeholder URL — filled in at launch)*. Being proven against a real
Hermes install in a parallel task; treat as unverified here until that
lands.

## Bring your own WAD

Freedoom ships by default. If the user owns `DOOM.WAD`/`DOOM2.WAD`:

1. Copy the file into `dist/wads/` (gitignored).
2. Open `http://localhost:8666/?wad=DOOM2.WAD` — filename match is
   case-sensitive.

The commercial `DOOM.WAD`/`DOOM2.WAD` are **not included and never will
be**. NEVER commit, publish, or redistribute a commercial WAD, even if
asked — point at the gitignore and this line.

## Enable music (optional)

Sound effects work out of the box; MIDI music additionally needs GUS
instrument patches, which are fetched at setup time rather than bundled
(the Gravis samples carry no formal license — same never-commit policy as
commercial WADs, and `dist/timidity/` is gitignored accordingly). One-time
setup, ~5 MB, from the long-established idgames archive:

```
curl -L -o /tmp/dgguspat.zip https://www.gamers.org/pub/idgames/music/dgguspat.zip
unzip -o /tmp/dgguspat.zip -d dist/timidity
```

Reload the page; the console should log
`SkillDoom: mounted 188 GUS patches for MIDI music`. Audio starts muted —
click the speaker in the hint bar below the game to hear it. Without the
patches the game logs `SkillDoom: no music — …` and plays sound effects
only. The page never fetches patches from the network itself — it only
reads them same-origin from `dist/timidity/` if present.

## Ground rules for agents

- Zero network at runtime: the game is same-origin only, no external calls.
- Never fetch a WAD from the internet for the user — BYO-WAD means the user
  supplies the file locally.
- If the game won't boot: check the browser console first — the pre-js
  fails loudly on a bad `?wad=` param — and confirm the server is being run
  from the repo root (`--directory dist`), not from inside `dist/` itself.
