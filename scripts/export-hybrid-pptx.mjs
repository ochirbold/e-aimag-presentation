import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { presentationOutline } from "../lib/presentation-outline.mjs";

const root = process.cwd();
const require = createRequire(import.meta.url);
const PptxGenJS = require(path.join(root, "node_modules", "pptxgenjs", "dist", "pptxgen.cjs.js"));
const slidesDir = path.join(root, "artifacts", "pptx-slides");
const outputPath = path.join(root, "presentation-hybrid-fit-v2.pptx");

if (!fs.existsSync(slidesDir)) {
  throw new Error(`Hybrid source slide images not found: ${slidesDir}`);
}

const files = fs
  .readdirSync(slidesDir)
  .filter((file) => /^slide-\d{2}\.png$/i.test(file))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

if (files.length !== presentationOutline.length) {
  throw new Error(`Expected ${presentationOutline.length} hybrid slides, found ${files.length}`);
}

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "OpenAI Codex";
pptx.company = "Interactive";
pptx.subject = "Hybrid presentation export";
pptx.title = "Hybrid presentation export";
pptx.lang = "mn-MN";

const colors = {
  bg: "081122",
  text: "F8FAFC",
  muted: "CBD5E1",
  border: "334155",
  pill: "1E293B",
};

function addHeaderOverlay(slide, item, index, total) {
  if (item.kicker) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.36,
      y: 0.33,
      w: 2.95,
      h: 0.28,
      rectRadius: 0.08,
      fill: { color: colors.pill, transparency: 28 },
      line: { color: "FFFFFF", transparency: 90, width: 0.8 },
    });
    slide.addText(item.kicker, {
      x: 0.48,
      y: 0.39,
      w: 2.7,
      h: 0.12,
      fontSize: 8.5,
      color: colors.muted,
      charSpace: 1.4,
      margin: 0,
    });
  }

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.28,
    y: item.kicker ? 0.68 : 0.34,
    w: 9.5,
    h: item.theme === "hero" ? 1.0 : 0.9,
    rectRadius: 0.08,
    fill: { color: colors.bg, transparency: 35 },
    line: { color: colors.bg, transparency: 100 },
  });
  slide.addText(item.title, {
    x: 0.36,
    y: item.kicker ? 0.75 : 0.42,
    w: 9.2,
    h: 0.92,
    fontSize: item.theme === "hero" ? 25 : 23,
    bold: true,
    color: colors.text,
    margin: 0,
  });

  if (item.subtitle) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.28,
      y: 1.48,
      w: 9.05,
      h: 0.56,
      rectRadius: 0.06,
      fill: { color: colors.bg, transparency: 42 },
      line: { color: colors.bg, transparency: 100 },
    });
    slide.addText(item.subtitle, {
      x: 0.36,
      y: 1.56,
      w: 8.9,
      h: 0.42,
      fontSize: 11,
      color: colors.muted,
      margin: 0,
    });
  }

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 11.15,
    y: 0.33,
    w: 0.78,
    h: 0.48,
    rectRadius: 0.08,
    fill: { color: "22314A", transparency: 24 },
    line: { color: colors.border, transparency: 20 },
  });
  slide.addText(`Слайд\n${index + 1}/${total}`, {
    x: 11.24,
    y: 0.38,
    w: 0.6,
    h: 0.34,
    fontSize: 8,
    bold: true,
    color: colors.text,
    align: "center",
    valign: "mid",
    margin: 0,
  });
}

presentationOutline.forEach((item, index) => {
  const slide = pptx.addSlide();
  slide.background = { color: colors.bg };
  slide.addImage({
    path: path.join(slidesDir, files[index]),
    x: 0,
    y: 0,
    w: 13.333,
    h: 7.5,
  });
  addHeaderOverlay(slide, item, index, presentationOutline.length);
});

await pptx.writeFile({ fileName: outputPath });
console.log(outputPath);
