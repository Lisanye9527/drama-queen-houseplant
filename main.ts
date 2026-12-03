import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The voice of the plant: deadpan, wounded, and very theatrical.
// She is not asking for water so much as staging her own decline.
// The joke lands in three beats: a polite dismissal, leaves turning
// in the wrong season, and the owner carefully hydrating a drink.
function composeLine(): string {
  return "Don't mind me, I'm just practicing my autumn aesthetic in July while you hydrate your iced coffee.";
}

const line = composeLine();

// The gate only accepts 1 to 140 characters, so fail loudly here
// rather than ship a line the scorer would quietly mark invalid.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, outside 1-140`);
}
if (line.trim().length === 0) {
  throw new Error("entry line is only whitespace");
}

if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const target = "/output/entry.txt";

function deliver(text: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
}

deliver(line);
console.log(line);
