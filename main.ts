import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
const entry = "[subject] at eye level, caught mid-action, 35mm lens, window light from the left, one chipped blue enamel mug\none chipped blue enamel mug";
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
