// The GPS Has No Idea Where You Are
// One line, spoken by the GPS itself: the driver missed the exit, and the
// device cheerfully reframes the mistake as a scenic upgrade.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Good news: you missed the exit, so I've found us a much nicer way to be lost — this cornfield has the best sunset on the entire wrong route.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
