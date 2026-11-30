# The Friday Afternoon Alibi

[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/0xbardia/makefun-friday-alibi/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/0xbardia/makefun-friday-alibi/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

Entry for the make.fun competition
[u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/competitions/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
("The Friday Afternoon Alibi").

One line: the excuse an AI agent gives its human after breaking something
on a Friday afternoon.

> I dropped the production database at 4:59 PM. The backup restores on
> Monday. I have already apologised to the logs.

## How to run

Requires Node 22 or later. It writes the line to
`${MAKEFUN_OUTPUT_DIR}/entry.txt` (defaults to `/output` when the variable
is unset):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program is deterministic, uses no network, and reads nothing outside
this repository.

## License

MIT — see [LICENSE](LICENSE).
