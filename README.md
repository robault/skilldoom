<div align="center">
  <img src="docs/hero.gif" width="420" alt="DOOM playing inside the Claude desktop app — chat on the left, game in the preview pane on the right">

  <h1>SkillDoom</h1>

  <p>
    <a href="https://claude.com/claude-code"><img src="docs/icons/claude.svg" width="36" height="36" alt="Claude Code"></a>&nbsp;&nbsp;
    <a href="https://openai.com/codex"><img src="docs/icons/chatgpt.svg" width="36" height="36" alt="ChatGPT / Codex"></a>&nbsp;&nbsp;
    <a href="https://github.com/NousResearch/hermes-agent"><img src="docs/icons/hermes.svg" width="36" height="36" alt="Hermes agent"></a>&nbsp;&nbsp;
    <a href="https://openclaw.ai"><img src="docs/icons/openclaw.svg" width="36" height="36" alt="OpenClaw"></a>
  </p>

  <em>Release the existential dread while AI takes your job...</em>

  <sub>Not affiliated with Anthropic, OpenAI, Nous Research, OpenClaw, id Software, ZeniMax, or Microsoft.
  "SkillDoom" plays on the SKILL.md format this project ships as, and DOOM's own difficulty menu:
  "Choose Skill Level." Hurt me plenty.</sub>
</div>

## Don't use this — use [Agents in Amnesia (AIAIO)](https://github.com/sene1337/aiaio) by [@bradmillscan](https://x.com/bradmillscan)

*Yeah yeah, I know. Everyone is a brand and everything is about self promotion. Why not SkillDoom?*

This is just a wrapper around Doom and let's be honest, its not the first. That it's a custom WASM compile shipping with an instantly playable Freedoom with music (you grab - instructions below) meant to run in the browser preview of your agent app makes it unique I suppose. Yeah, it's fun. Doom is fun on a Samsung Refridgerator too. 

But I'm directing you to Agents in Amnesia because I think it's got legs. The game is new, unique, and has that "I could play this a lot" kind of charm.

Here's the thing...2025 was the year of prompting right? And 2026 is all about agentic. 

So as software eengineers, our jobs have changed. I used to toil away, every keystroke, every line. (holy crap that sentence sounds like AI...look, I wrote it ok?)

But now AI does the boilerplate. 

In fact, with work trees we're orchestrating sub agents across our n-tier applications. Remember "n-tier"?

Sure, you can task switch, and then you'll be taking a nap at 1pm because of the fatigue.

Or...while your agents are working, and you need to babysit permissions popups anyway because your org has locked down permissions... 

Which they are, right!?

[https://www.reddit.com/r/OpenAI/comments/1uvcipm/warning_gpt_56_randomly_deleting_files/](https://www.reddit.com/r/OpenAI/comments/1uvcipm/warning_gpt_56_randomly_deleting_files/)

Look...

If you're a lead, or manager, or whatever, you're thinking **No way am I allowing people to play games on the company dime!"**

You're right...if we're talking about Doom. But AIAIO is different.

You're paying people to babysit permissions alerts anyway. Task switching means the AI sits. Your employee is organizing their Outlook inbox, the AI is stuck, the work is stuck, progress is stuck.

So unstick it by letting their subconcious bake on their own use of AI *in-session*.

Focus their attention back into the app.

After playing AIAIO a few times as a software engineer, I started seeing my own behavior played back to me. It gave me a view into how I was using AI that I couldn't see otherwise. By playing a game!!!

Tech companies have ping pong tables and play stations, why not [Agents in Amnesia (AIAIO)](https://github.com/sene1337/aiaio)?

Besides, it'll make you a little more self aware of your own use of AI.

If I were a boss, manager, lead, whatever, I think that's worth paying for. 

**...if you're still like "nah bro, Claude's on Ultracode, so give me 'Ultra-Violence'"...read on I guess...**

<div align="center">
  <img src="docs/kip-mcp.jpg" width="320" alt="I wrote a custom hook to block rm -rf and inject dynamic context in each turn, so I guess you could say it's getting pretty serioous.">
</div>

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

<div align="center">
  <img src="docs/controls.svg" width="640" alt="Keyboard commands: arrow keys move, ctrl fires, space uses and opens doors, enter selects menu items">
</div>

Audio starts muted so the demons don't announce themselves to your whole
office; the speaker at the bottom of the page turns them loose.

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

- **DOOM** engine by **id Software** (GPL-2.0 source release; ZeniMax Media). DOOM is a trademark of id Software LLC.
- **[doomgeneric](https://github.com/ozkl/doomgeneric)** by ozkl — the portable engine this project vendors (GPL-2.0), pinned at `dcb7a8dbc7a16ce3dda29382ac9aae9d77d21284`.
- **[Freedoom](https://freedoom.github.io/)** — free game data (BSD 3-clause), bundled so it plays instantly. This project bundles Freedoom 0.13.0.
- Inspired by **[AIAIO](https://github.com/sene1337/aiaio)** by [@bradmillscan](https://x.com/bradmillscan) — the game that turns YOUR agent sessions into playable levels. Same one-command trick, pointed at your own history. Go play it.
