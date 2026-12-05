import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I asked my AI for a second opinion and it confidently agreed with my first mistake, only faster and with citations.";

// Gate check: one line, at most 280 characters, not only whitespace.
if (joke.length > 280 || joke.trim().length === 0 || joke.includes("\n")) {
  throw new Error("Joke fails the one-line / 280-char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${joke.length} chars)`);
