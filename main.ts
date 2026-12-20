import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// One clean line: a brave report from safely behind the couch.
const text =
  "Emergency: the robot vacuum ate a sock, the rug corner, and my dignity. I barked bravely from behind the couch. Retire it before it evolves.";
const outDir = process.env.OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, text, "utf8");
chmodSync(outFile, 0o644);
