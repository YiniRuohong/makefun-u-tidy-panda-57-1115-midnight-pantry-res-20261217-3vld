import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { entryText } from "./sentence.ts";
import { count, tag } from "./log.ts";

function assertEntry(text: string): string {
  if (text !== text.trimEnd()) {
    throw new Error("entry has trailing whitespace");
  }
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 199) {
    throw new Error("entry must be 1-199 characters, got " + trimmed.length);
  }
  return trimmed;
}

function main(): void {
  const text = assertEntry(entryText);
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text + "\n", "utf8");
  console.log(text);
  console.log("length: " + text.length);
}

main();