import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { presentationOutline } from "../lib/presentation-outline.mjs";

const root = process.cwd();
const outputDir = path.join(root, "artifacts", "pptx-slides");
const baseUrl = process.argv[2] ?? "http://127.0.0.1:3025";
const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

fs.mkdirSync(outputDir, { recursive: true });

for (const file of fs.readdirSync(outputDir)) {
  if (/^slide-\d{2}\.png$/i.test(file)) {
    fs.rmSync(path.join(outputDir, file), { force: true });
  }
}

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
});

try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 2,
  });

  const count = presentationOutline.length;

  for (let index = 0; index < count; index += 1) {
    await page.goto(`${baseUrl}/capture/${index + 1}`, { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "screen" });

    const stage = page.locator(".capture-stage");
    await stage.waitFor({ state: "visible" });

    await page.evaluate(() => {
      const stage = document.querySelector(".capture-stage");
      if (!stage) {
        throw new Error("Capture stage not found");
      }

      const slide = stage.firstElementChild;
      if (!slide) {
        throw new Error("Slide root not found");
      }

      const targetWidth = 1280;
      const targetHeight = 720;
      const contentWidth = slide.scrollWidth;
      const contentHeight = slide.scrollHeight;
      const scale = Math.min(targetWidth / contentWidth, targetHeight / contentHeight);
      const scaledWidth = contentWidth * scale;
      const scaledHeight = contentHeight * scale;
      const offsetX = (targetWidth - scaledWidth) / 2;
      const offsetY = (targetHeight - scaledHeight) / 2;

      Object.assign(document.body.style, {
        margin: "0",
        background: "#020617",
      });

      Object.assign(stage.style, {
        width: `${targetWidth}px`,
        height: `${targetHeight}px`,
        overflow: "hidden",
        position: "relative",
        background: "#020617",
      });

      Object.assign(slide.style, {
        position: "absolute",
        left: `${offsetX}px`,
        top: `${offsetY}px`,
        width: `${contentWidth}px`,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
      });
    });

    const fileName = `slide-${String(index + 1).padStart(2, "0")}.png`;
    await stage.screenshot({
      path: path.join(outputDir, fileName),
    });
  }

  console.log(`Captured ${count} slides to ${outputDir}`);
} finally {
  await browser.close();
}
