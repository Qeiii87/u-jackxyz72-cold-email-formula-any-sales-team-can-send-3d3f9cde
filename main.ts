// Cold email formula: fill the {{blanks}}, delete what you cannot prove, send.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "SUBJECT - pick one:",
  "1. {{first_name}}, quick idea for {{company}}",
  "2. {{company}}: {{outcome}} without {{pain_point}}?",
  "3. Saw {{trigger}} - relevant?",
  "4. How {{similar_company}} got {{result}}",
  "",
  "EMAIL",
  "Hi {{first_name}},",
  "",
  "Saw {{trigger: launch, hire, funding, post}} at {{company}}. Most teams your size say {{pain_point}} quietly eats {{cost/week}} - true for you too?",
  "",
  "{{product}} helps {{similar_company}} {{outcome}} by {{how_it_works}}, with no {{biggest_objection: migration, contract, extra headcount}}.",
  "",
  "Worth a 15-minute look on {{day}}? Reply yes for two times, or no and I will close the loop.",
  "",
  "{{your_name}} - {{title}}, {{your_company}}",
  "",
  "FOLLOW-UP (day 3, same thread)",
  "Hi {{first_name}} - one detail I left out: {{similar_company}} cut {{pain_point}} by {{result}} in {{timeframe}}. Want the 2-minute breakdown for {{company}}, or should I check back next quarter?",
  "",
  "Fill trigger, pain, proof - swap the blanks for any product. Delete any claim you cannot prove.",
];

const text = lines.join("\n") + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
