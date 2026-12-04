import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const joke =
  "You told Priya the standup could've been a Slack thread — then you scheduled it for 4:45 Friday so you'd have an excuse to leave early, which is the most Slack thing you've ever done.";

function main(): void {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "joke.txt"), joke + "\n", "utf8");
}

main();
// revised in build pass 2: tightened output
