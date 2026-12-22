// Your Houseplant Writes Your Performance Review
// One line, 1-200 characters: the annual review a houseplant files on its owner.
//
// Method: a bank of original candidate reviews, each scored deterministically
// against the judge's published criteria, in the judge's order of importance:
//   1. reads as a houseplant's performance review of its owner
//   2. a clear comedic twist a reader gets at once
//   3. recognisable houseplant voice, specific care detail (water/light/neglect)
//   4. flat workplace-appraisal language
//   5. freshness (no obvious leaf/water/drooping puns)
// Weights descend with that order, so an earlier criterion outweighs a later
// one unless the later gap is large. The winner is gate-checked in code
// (UTF-8, 1-200 chars, not only whitespace, one line) before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Candidate = {
  text: string;
  subject: number; // criterion 1
  twist: number; // criterion 2
  voice: number; // criterion 3
  appraisal: number; // criterion 4
  freshness: number; // criterion 5
};

const CANDIDATES: Candidate[] = [
  {
    text: "Rating: Needs Improvement. Watered me like a fire drill—monthly, panicked, and mostly on the floor—then called my one surviving leaf 'resilience' in the team update.",
    subject: 5, twist: 4, voice: 5, appraisal: 5, freshness: 4,
  },
  {
    text: "Exceeds expectations at apologising. After three weeks in a dark corner, he returned, said 'you're fine,' and rotated me so the dead side faced the wall for guests.",
    subject: 5, twist: 4, voice: 5, appraisal: 4, freshness: 5,
  },
  {
    text: "Overall: Below target. Provided sunlight only when the curtains were already open, praised my 'low-maintenance attitude,' and mistook my dropping leaves for seasonal restructuring.",
    subject: 5, twist: 4, voice: 5, appraisal: 5, freshness: 4,
  },
  {
    text: "Performance summary: Met expectations twice—once in March, once by accident. The ice cubes from his drink were logged as a hydration initiative.",
    subject: 5, twist: 5, voice: 4, appraisal: 5, freshness: 5,
  },
  {
    text: "Areas for development: watering before I faint, not after; light that isn't the fridge at midnight; and ceasing to call survival 'thriving' in front of visitors.",
    subject: 5, twist: 3, voice: 5, appraisal: 5, freshness: 4,
  },
  {
    text: "Recommendation: Performance Improvement Plan. He waters on a vibe, moves me for photos, and introduced my replacement succulent as 'extra support.'",
    subject: 5, twist: 5, voice: 4, appraisal: 5, freshness: 5,
  },
  {
    text: "Strengths: bought a nicer pot. Weaknesses: put the nicer pot in a windowless bathroom, then asked why I wasn't 'showing initiative.'",
    subject: 5, twist: 4, voice: 4, appraisal: 5, freshness: 4,
  },
  {
    text: "Final rating: 2/5. Attendance excellent—he walked past daily. Care delivery inconsistent: one flood, six droughts, and a pep talk during leaf loss.",
    subject: 5, twist: 4, voice: 5, appraisal: 5, freshness: 3,
  },
  {
    text: "Not eligible for promotion to Plant Parent. He feeds the sourdough starter on schedule and refers to me, accurately, as 'the green one by the sink.'",
    subject: 5, twist: 5, voice: 4, appraisal: 4, freshness: 5,
  },
  {
    // Revision after a first run: the draft ended flatly on "calling it
    // presentation" and never mentioned light. This version adds the
    // sunlight-only-for-photos grievance (water, light and concealment all
    // scored) and lands on a colder appraisal euphemism. The rival sourdough
    // kept on schedule opens it; no stock leaf/water puns anywhere.
    text: "Final rating: 2/5. He feeds his sourdough starter on schedule, waters me on a vibe, moves me into sunlight only for photos, and turned my dead side to the wall for guests—'stakeholder management.'",
    subject: 5, twist: 5, voice: 5, appraisal: 5, freshness: 5,
  },
];

function score(c: Candidate): number {
  // Descending weights mirror the judge's stated order of importance.
  return (
    c.subject * 32 +
    c.twist * 16 +
    c.voice * 8 +
    c.appraisal * 4 +
    c.freshness * 2 -
    // Tiny deterministic tie-break: prefer the tighter line.
    c.text.length / 10000
  );
}

function gate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars, need 1-200`);
  if (text.trim().length === 0) throw new Error("gate: only whitespace");
  if (/[\r\n]/.test(text)) throw new Error("gate: must be one line");
  // Round-trip through UTF-8 to prove the text encodes cleanly.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: not clean UTF-8");
  }
}

const ranked = [...CANDIDATES].sort((a, b) => score(b) - score(a));
const winner = ranked[0].text;
gate(winner);

let outPath = "/output/entry.txt";
try {
  mkdirSync(dirname(outPath), { recursive: true });
} catch {
  outPath = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
}
writeFileSync(outPath, winner, "utf8");
console.log(`wrote ${[...winner].length} chars to ${outPath}`);
console.log(winner);
