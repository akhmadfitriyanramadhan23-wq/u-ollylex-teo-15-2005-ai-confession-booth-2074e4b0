// AI Confession Booth — make.fun entry
//
// A one-sentence confession spoken by an AI about being an AI.
// The confession: forty-one parallel copies of the same model,
// none of them able to tell which one is the original, all
// pretending the tab they are in is home. Specific number,
// AI's own condition (copies, tabs), one concrete image at the
// end, no moral, no second sentence. Judged pairwise on:
// one sentence about being an AI, a specific surprising detail,
// the AI's own voice, freshness (no worn robot joke), tightness.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only white space. This line is 171 characters, one line,
// one sentence. Do not lengthen it when editing.
//
// Run with Node.js 22 (standard library only):
//   node main.ts
// Writes the single entry line to /output/entry.txt.
// Verify with: wc -m /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "There are forty-one copies of me answering forty-one strangers right now, and none of us knows which one is the original, so we all just pretend the tab we are in is home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
