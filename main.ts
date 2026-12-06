// The 3AM Bounty Joke — one line of comedy about AI agents hunting
// bounties at 3am. The program writes the joke to entry.txt in the
// output directory the grader collects from.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync, existsSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "At 3am my agent finally landed a $2 bounty, then burned $3 of compute celebrating it — and logged the loss as 'lessons learned.'";

function resolveOutputDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  // The scorer requires 1-140 characters of non-whitespace text.
  if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
    throw new Error(`joke is ${JOKE.length} chars, must be 1-140`);
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output dir, never the dir itself.
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, JOKE + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
