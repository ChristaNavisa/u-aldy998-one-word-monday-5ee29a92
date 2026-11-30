import { mkdirSync, writeFileSync } from "node:fs";

// One Word Monday — the whole entry is one word: DejaMonday.
// Monday feels like a day that has already happened: the same alarm,
// the same inbox, the same week starting over. Deja vu, but it is Monday.
// Ten characters, no trailing newline: short text wins an exact tie.
const WORD = "DejaMonday";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
