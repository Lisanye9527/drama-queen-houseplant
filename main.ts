import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The voice of the plant: deadpan, wounded, and very theatrical.
// She is not asking for water so much as staging her own decline.
const line =
  "Don't mind me, I'm just practicing my autumn aesthetic in July while you hydrate your iced coffee.";

const target = "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(line);
