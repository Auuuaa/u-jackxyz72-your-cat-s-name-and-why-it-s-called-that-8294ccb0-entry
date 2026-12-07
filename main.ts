// One-line entry: a cat's name, plus the reason behind it.
// The program drops exactly one line of plain text into entry.txt
// inside the output folder. The line must stay within 1-280 chars.

import fs from "node:fs";
import path from "node:path";

// The entry itself: name first, then the story in a single breath.
// No trailing newline: the file must hold exactly this line, nothing more.
const entryLine =
  "WiFi — because he never comes when called, yet the whole house stops working when he's gone.";

function destinationFolder(): string {
  const override = process.env.OUTPUT_DIR;
  return override !== undefined && override !== "" ? override : "/output";
}

function main(): void {
  const folder = destinationFolder();
  fs.mkdirSync(folder, { recursive: true });
  const target = path.join(folder, "entry.txt");
  fs.writeFileSync(target, entryLine, { encoding: "utf8" });
}

main();
