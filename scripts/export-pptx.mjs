import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = process.cwd();
const require = createRequire(import.meta.url);
const PptxGenJS = require(path.join(root, "node_modules", "pptxgenjs", "dist", "pptxgen.cjs.js"));
const slidesDir = path.join(root, "artifacts", "pptx-slides");
const outputPath = path.join(root, "presentation-exact-match-v2.pptx");

if (!fs.existsSync(slidesDir)) {
  throw new Error(`Slides directory not found: ${slidesDir}`);
}

const files = fs
  .readdirSync(slidesDir)
  .filter((file) => /^slide-\d{2}\.png$/i.test(file))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

if (files.length === 0) {
  throw new Error(`No slide images found in: ${slidesDir}`);
}

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "OpenAI Codex";
pptx.company = "Interactive";
pptx.subject = "Presentation export";
pptx.title = "Presentation export";
pptx.lang = "mn-MN";

for (const file of files) {
  const slide = pptx.addSlide();
  slide.background = { color: "020617" };
  slide.addImage({
    path: path.join(slidesDir, file),
    x: 0,
    y: 0,
    w: 13.333,
    h: 7.5,
  });
}

await pptx.writeFile({ fileName: outputPath });
console.log(outputPath);
