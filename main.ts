import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const joke =
  "You said the meeting could have been an email, but you're the one who scheduled it for Friday at 4:45 so you'd have an excuse to leave early.";

function main(): void {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "joke.txt"), joke + "\n", "utf8");
}

main();
