// The Hundred-Play Pitch Jam — entry program.
//
// Writes one original four-line game pitch to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output). Deterministic: no clock,
// no randomness, no network, Node 22 standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES: string[] = [
  "The Hundredth Floor",
  "You run the elevator in a hotel that grows a new floor every night, and every guest is late for a room that did not exist yesterday.",
  "In the first thirty seconds you crank the brass lever, pick up a sleepwalking violinist on floor 12, and beat the midnight bell to the ballroom before it vanishes.",
  "Each night adds a different floor — a flooded ballroom, an upside-down garden, a hall of mirrors — with new guests, new requests, and upgrades to earn, and every shift climbs you one floor closer to the hundredth, which no operator has ever reached.",
];

const text: string = LINES.join("\n") + "\n";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
