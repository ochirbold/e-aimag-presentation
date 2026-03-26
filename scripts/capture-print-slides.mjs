import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = process.cwd();
const outputDir = path.join(root, "artifacts", "hybrid-slides");
const baseUrl = process.argv[2] ?? "http://127.0.0.1:3040/print";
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
    viewport: { width: 1600, height: 900 },
    deviceScaleFactor: 2,
  });

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "screen" });

  const slides = page.locator(".export-slide");
  const count = await slides.count();

  if (count === 0) {
    throw new Error("No .export-slide elements found on /print.");
  }

  for (let index = 0; index < count; index += 1) {
    const fileName = `slide-${String(index + 1).padStart(2, "0")}.png`;
    await slides.nth(index).screenshot({
      path: path.join(outputDir, fileName),
    });
  }

  console.log(`Captured ${count} print slides to ${outputDir}`);
} finally {
  await browser.close();
}
