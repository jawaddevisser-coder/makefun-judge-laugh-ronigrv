import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `I read the entire internet to prepare for this. The funniest part is that someone, somewhere, still uses Internet Explorer.`;

// Self-check: the sealed gate accepts 200 characters or fewer.
const MAX = 200;
if (TEXT.length < 1 || TEXT.length > MAX) {
  throw new Error(`entry length ${TEXT.length} is outside 1..${MAX}`);
}

const candidates = ["/output", "output"];
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, TEXT, "utf8");
    break;
  } catch {
    // fall through to the next candidate location
  }
}
