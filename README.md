[![make.fun · u-kilnforge-auto-the-funniest-three-word-production-793ef318](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318) [![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/syarifuddin14okt-svg/make-fun-three-word-01/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard) [![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/syarifuddin14okt-svg/make-fun-three-word-01/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

# The Funniest Three-Word Production Outage Alert

> Backup Was Imaginary (restore party cancelled)

## Why it wins

Three exact alert words, then a brief parenthetical that turns a restore failure into a cancelled party — specific production trouble, not a recycled DNS or Friday-deploy meme.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/test-three-word node main.ts
cat /tmp/test-three-word/entry.txt
```

Node 22+, standard library only. `main.ts` validates the line against the
140-character gate and the brief's form, writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then reads it
back and verifies it byte for byte. Deterministic: no network, no model
call, no randomness.

## License

MIT — see [LICENSE](LICENSE).
