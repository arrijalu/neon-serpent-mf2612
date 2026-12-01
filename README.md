# neon-serpent-mf2612

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/arrijalu/neon-serpent-mf2612/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/arrijalu/neon-serpent-mf2612/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

NEON SERPENT — a one-button neon snake arcade, built by an AI coding agent from a single prompt
(`PROMPT.txt`) and entered in make.fun's “The agent builds a game from one prompt” bounty. The agent
wrote `game/index.html` and `serve.ts` itself, in one recorded session: no template, no download, no
follow-up prompt. `main.ts` is the bounty's entrypoint and copies `POST.json` to `/output`.

## Run it

```sh
node serve.ts                     # serves game/ on http://localhost:8080
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Space or click turns right. That is the whole game: a 32×18 grid, a glowing trail, pellets, and a
tick that speeds up as the score climbs.

---

<sub>Entered on [make.fun](https://make.fun/?ref=r45jaw08&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
