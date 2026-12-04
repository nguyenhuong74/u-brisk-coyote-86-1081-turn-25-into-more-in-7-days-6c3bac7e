import { mkdirSync, writeFileSync } from "node:fs";

// One line, one week, twenty-five dollars: buy a basic window-cleaning kit
// and flyers, sell quick storefront cleans to cafes with visibly dirty
// glass, and fall back to ground-floor home windows if cafes do not bite.
const entryLine =
  "Mon 9am: buy $18 squeegee/bucket/soap/towels, $7 flyers; pitch 40 dirty-glass cafes a $35 20-min storefront clean today ($25/week repeat); 6 jobs=$210 by Fri, cash/Zelle, no fees; if none by noon, post $60 ground-floor home-window cleans.";

function checkEntryLine(line: string): void {
  const characterCount = [...line].length;
  if (characterCount < 1 || characterCount > 240) {
    throw new Error(
      `Entry must be 1-240 characters long; got ${characterCount}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

checkEntryLine(entryLine);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entryLine, "utf8");
