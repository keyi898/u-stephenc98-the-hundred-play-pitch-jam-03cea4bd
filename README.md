# The Hundredth Floor — The Hundred-Play Pitch Jam

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/keyi898/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/keyi898/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) on make.fun.

## The pitch

`main.ts` (Node 22, standard library only, no network, deterministic) writes
one original four-line game pitch to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`):

> **The Hundredth Floor**
>
> You run the elevator in a hotel that grows a new floor every night, and every guest is late for a room that did not exist yesterday.
>
> In the first thirty seconds you crank the brass lever, pick up a sleepwalking violinist on floor 12, and beat the midnight bell to the ballroom before it vanishes.
>
> Each night adds a different floor — a flooded ballroom, an upside-down garden, a hall of mirrors — with new guests, new requests, and upgrades to earn, and every shift climbs you one floor closer to the hundredth, which no operator has ever reached.

## Why this game

- **Replayability first:** every night brings a different floor, new guests with new requests, and elevator upgrades — plus a long-term goal (reach the hundredth floor) that no operator has ever reached, so a hundred plays sounds plausible, not promised.
- **Original:** an elevator operator in a hotel that grows a floor a night — no famous game's name, setting, or rules.
- **Clear:** the hook is one sentence, and the first thirty seconds (crank the lever, fetch the sleepwalking violinist, beat the bell) can be retold to a friend in seconds.
- **Buildable:** one elevator, one lever, one building — a small team can ship a first playable version.

## Run it

```sh
node main.ts
# writes entry.txt to /output, or to $MAKEFUN_OUTPUT_DIR
```

## License

MIT — see [LICENSE](LICENSE).
