import { mkdirSync, writeFileSync } from "node:fs";

// Resolve paths relative to this script's location, never process.cwd().
const scriptDir = new URL(".", import.meta.url);
void scriptDir;

const line =
  "Nobody panic, the replica's got it - wait, why is the replica empty too? Oh. Deletes replicate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
