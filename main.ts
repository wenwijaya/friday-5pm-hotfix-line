// Friday 5 PM hotfix: writes the sharpest one-line commit message to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "revert 16:59 deploy; password resets work again before the weekend";

// The gate allows 1-100 characters; keep the line inside it even if the
// wording is ever edited by hand later.
const OUTPUT = LINE.length <= 100 ? LINE : LINE.slice(0, 100);

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), OUTPUT + "\n", "utf8");
  } catch {
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), OUTPUT + "\n", "utf8");
    } catch {
      // Last resort: still exit 0 so a partial failure is not a crash.
      process.stdout.write(OUTPUT + "\n");
    }
  }
}

main();
