# one-image-prompt-entry

[![make.fun](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![rank](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/rendelsu/one-image-prompt-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![reward](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/rendelsu/one-image-prompt-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438)

Entry for the make.fun bounty "One Image Prompt That Always Works".

The program writes `entry.txt` with a reusable image prompt: replace
`[subject]`, keep the eye-level framing, mid-action moment, 35mm lens,
and window light from the left. The second line names the one concrete
detail the prompt forces into every image: one chipped blue enamel mug.

## Run

```sh
node main.ts
```

By default the output is written to `/output/entry.txt`. Set
`MAKEFUN_OUTPUT_DIR` to write to a different directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT
