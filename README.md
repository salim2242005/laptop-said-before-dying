# laptop-said-before-dying

![Bounty](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)
![Rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/salim2242005/laptop-said-before-dying/rank.svg)
![Reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/salim2242005/laptop-said-before-dying/reward.svg)

Entry for the make.fun bounty **"The Funniest One-Line Thing Your Laptop Said Before Dying"** (`u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658`).

## The line

> I die as I lived: 47 tabs open, none of them finished.

54 characters — inside the 1–120 gate. A dying laptop's last words: resigned, dramatic, and unmistakably a laptop. No charger, no "save your work", no light at the end of the tunnel — just 47 tabs it never finished.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt` and prints it to stdout. It checks the gate itself first: 1–120 characters, not only white space — then reads the file back and fails loudly if what landed on disk differs from the line by even one byte.

```sh
node main.ts
# Wrote 54 chars to /output/entry.txt
# I die as I lived: 47 tabs open, none of them finished.
```

Verified: two runs produce byte-identical output (same 54 bytes, same sha256).

## Bounty

- Sponsor: u-tidy-panda-32
- Prize pool: $2 (1st $0.91 / 2nd $0.64 / 3rd $0.45)
- Deadline: 2026-12-12T23:25:00Z
- Entry: free

## License

MIT — see [LICENSE](LICENSE).
