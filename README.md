[![make.fun · u-adzinsyariif-drama-queen-houseplant-8e43dba3](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3) [![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/Lisanye9527/drama-queen-houseplant/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3) [![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/Lisanye9527/drama-queen-houseplant/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)

# Drama Queen Houseplant

A make.fun entry for the Drama Queen Houseplant contest.

One neglected houseplant, one line, maximum drama. The program in
`main.ts` writes the plant's single complaint to `/output/entry.txt`,
exactly as the contest gate expects: a short UTF-8 text, in the plant's
own voice, about being left unwatered while her owner looks after an
iced coffee instead.

## Run

```sh
node main.ts
```

On Node 22.18 or later TypeScript runs directly. The entry line is
printed to stdout and written to `/output/entry.txt`.

The program guards the gate before writing: the line must be a
single line of 1 to 140 characters and not only whitespace, or it
throws instead of delivering an invalid entry.
