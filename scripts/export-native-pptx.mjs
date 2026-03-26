import path from "node:path";
import { createRequire } from "node:module";
import { presentationOutline } from "../lib/presentation-outline.mjs";

const require = createRequire(import.meta.url);
const PptxGenJS = require(path.join(process.cwd(), "node_modules", "pptxgenjs", "dist", "pptxgen.cjs.js"));

const root = process.cwd();
const outputPath = path.join(root, "presentation-native-editable.pptx");
const imageDir = path.join(root, "app", "images");

const assetPaths = {
  homeScreenshot: path.join(imageDir, "screencapture-e-aimag-veritech-mn-2026-03-24-16_48_40.png"),
  companyScreenshot: path.join(imageDir, "screencapture-e-aimag-veritech-mn-company-2026-03-24-16_50_32.png"),
  jobsScreenshot: path.join(imageDir, "screencapture-e-aimag-veritech-mn-ejobs-2026-03-24-16_50_57.png"),
  historyScreenshot: path.join(imageDir, "screencapture-e-aimag-veritech-mn-history2-2026-03-24-16_49_14.png"),
  informationScreenshot: path.join(imageDir, "screencapture-e-aimag-veritech-mn-information-2026-03-24-16_50_08.png"),
  dashboardScreenshot: path.join(imageDir, "screencapture-e-aimag-veritech-mn-minister-2026-03-24-16_49_40.png"),
  openDataScreenshot: path.join(imageDir, "нээлттэй өгөгдөл.png"),
  clearContentScreenshot: path.join(imageDir, "Ойлгомжтой контент.jpg"),
  students1Image: path.join(imageDir, "Students1.png"),
  students2Image: path.join(imageDir, "Students2.png"),
  teachersImage: path.join(imageDir, "Teachers.jpg"),
  trainingRegisterQr: path.join(imageDir, "training-register-qr.png"),
};

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "OpenAI Codex";
pptx.company = "Interactive";
pptx.subject = "Editable presentation export";
pptx.title = "Editable presentation export";
pptx.lang = "mn-MN";

const colors = {
  bg: "081122",
  panel: "162235",
  panelAlt: "1E2D44",
  panelSoft: "0E1A2D",
  panelDeep: "111B2E",
  text: "F8FAFC",
  muted: "CBD5E1",
  soft: "94A3B8",
  accent: "22D3EE",
  accent2: "F59E0B",
  border: "334155",
  emerald: "34D399",
  violet: "A78BFA",
};

function addBackground(slide) {
  slide.background = { color: colors.bg };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, fill: { color: colors.bg } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, fill: { color: "0A1327", transparency: 12 }, line: { color: "0A1327", transparency: 100 } });
  slide.addShape(pptx.ShapeType.ellipse, { x: -0.7, y: -0.6, w: 4.1, h: 3.1, fill: { color: colors.accent, transparency: 88 }, line: { color: colors.accent, transparency: 100 } });
  slide.addShape(pptx.ShapeType.ellipse, { x: 9.2, y: -0.3, w: 4.3, h: 3.0, fill: { color: colors.accent2, transparency: 92 }, line: { color: colors.accent2, transparency: 100 } });
  slide.addShape(pptx.ShapeType.ellipse, { x: 7.2, y: 4.9, w: 3.8, h: 2.4, fill: { color: "3B82F6", transparency: 93 }, line: { color: "3B82F6", transparency: 100 } });
  for (let i = 0; i <= 13; i += 1) {
    slide.addShape(pptx.ShapeType.line, { x: i, y: 0, w: 0, h: 7.5, line: { color: "FFFFFF", transparency: 94, width: 0.5 } });
  }
  for (let i = 0; i <= 7; i += 1) {
    slide.addShape(pptx.ShapeType.line, { x: 0, y: i, w: 13.333, h: 0, line: { color: "FFFFFF", transparency: 94, width: 0.5 } });
  }
}

function addHeader(slide, item, index, total) {
  if (item.kicker) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.32, y: 0.27, w: 2.95, h: 0.28,
      rectRadius: 0.08,
      fill: { color: "16263A", transparency: 8 },
      line: { color: "FFFFFF", transparency: 88, width: 0.8 },
    });
    slide.addText(item.kicker, {
      x: 0.45, y: 0.33, w: 2.65, h: 0.12,
      fontSize: 8.5, color: colors.muted, bold: false, charSpace: 1.4,
    });
  }
  slide.addText(item.title, {
    x: 0.32, y: item.kicker ? 0.74 : 0.38, w: 9.45, h: 1.0,
    fontSize: 23, bold: true, color: colors.text, breakLine: false,
    margin: 0,
  });
  if (item.subtitle) {
    slide.addText(item.subtitle, {
      x: 0.32, y: 1.56, w: 8.85, h: 0.52,
      fontSize: 11.2, color: colors.muted, margin: 0,
    });
  }
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 11.1, y: 0.28, w: 0.78, h: 0.5,
    rectRadius: 0.08,
    fill: { color: "22314A", transparency: 8 },
    line: { color: colors.border, transparency: 20 },
  });
  slide.addText(`Слайд\n${index + 1}/${total}`, {
    x: 11.19, y: 0.34, w: 0.58, h: 0.34,
    fontSize: 8, color: colors.text, bold: true, align: "center", valign: "mid",
  });
}

function addPanel(slide, x, y, w, h, title, items) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    rectRadius: 0.08,
    fill: { color: colors.panel, transparency: 6 },
    line: { color: colors.border, transparency: 20 },
  });
  slide.addText(title, {
    x: x + 0.18, y: y + 0.14, w: w - 0.36, h: 0.24,
    fontSize: 13, bold: true, color: colors.text,
  });
  const bulletRuns = items.map((item) => ({ text: item, options: { bullet: { indent: 14 } } }));
  slide.addText(bulletRuns, {
    x: x + 0.18, y: y + 0.48, w: w - 0.32, h: h - 0.58,
    fontSize: 10.8, color: colors.muted, breakLine: true, margin: 0.02,
  });
}

function addCallout(slide, text, y = 6.64, h = 0.48, fontSize = 11.5) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.32, y, w: 12.68, h,
    rectRadius: 0.08,
    fill: { color: "08344A", transparency: 12 },
    line: { color: "1E6D88", transparency: 35 },
  });
  slide.addText(text, {
    x: 0.48, y: y + 0.09, w: 12.3, h: h - 0.16,
    fontSize, color: colors.text, bold: false, margin: 0,
  });
}

function addScreenshotRow(slide, screenshots, y = 2.1, h = 2.05) {
  const gap = 0.2;
  const count = screenshots.length;
  const w = count === 1 ? 5.3 : count === 2 ? 4.08 : 4.05;
  const totalWidth = count === 1 ? w : count * w + (count - 1) * gap;
  let x = 0.32 + (12.68 - totalWidth) / 2;
  screenshots.forEach((shot) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w, h,
      rectRadius: 0.08,
      fill: { color: colors.panelDeep, transparency: 0 },
      line: { color: colors.border, transparency: 20 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x, y, w, h: 0.24,
      fill: { color: "0B162A", transparency: 0 },
      line: { color: "0B162A", transparency: 100 },
    });
    [["F87171", 0.12], ["FBBF24", 0.24], ["4ADE80", 0.36]].forEach(([color, ox]) => {
      slide.addShape(pptx.ShapeType.ellipse, {
        x: x + ox, y: y + 0.07, w: 0.08, h: 0.08,
        fill: { color, transparency: 0 },
        line: { color, transparency: 100 },
      });
    });
    slide.addText("e-aimag.veritech.mn", {
      x: x + 0.58, y: y + 0.06, w: w - 0.72, h: 0.1,
      fontSize: 6.8, color: colors.soft, margin: 0,
    });
    if (assetPaths[shot.assetKey]) {
      slide.addImage({
        path: assetPaths[shot.assetKey],
        x: x + 0.08,
        y: y + 0.3,
        w: w - 0.16,
        h: 1.12,
        sizing: { type: "contain", x: x + 0.08, y: y + 0.3, w: w - 0.16, h: 1.12 },
      });
    }
    slide.addText(shot.title, {
      x: x + 0.12, y: y + 1.52, w: w - 0.24, h: 0.22,
      fontSize: 10.8, bold: true, color: colors.text,
    });
    slide.addText(shot.description, {
      x: x + 0.12, y: y + 1.76, w: w - 0.24, h: 0.22,
      fontSize: 8.2, color: colors.muted, margin: 0,
    });
    x += w + gap;
  });
}

function addTimeline(slide, items, x = 6.8, y = 2.3, w = 5.8, large = false) {
  const boxH = large ? 0.78 : 0.66;
  items.forEach((item, idx) => {
    const top = y + idx * (boxH + 0.14);
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y: top, w, h: boxH,
      rectRadius: 0.06,
      fill: { color: colors.panel, transparency: 8 },
      line: { color: colors.border, transparency: 25 },
    });
    slide.addText(item.time, {
      x: x + 0.16, y: top + 0.1, w: 1.2, h: 0.18,
      fontSize: large ? 11.5 : 10, color: colors.accent, bold: true,
    });
    slide.addText(item.text, {
      x: x + 0.16, y: top + 0.3, w: w - 0.28, h: boxH - 0.34,
      fontSize: large ? 12 : 10.5, color: colors.text, margin: 0,
    });
  });
}

function addBullets(slide, items, x = 0.45, y = 2.35, w = 5.8, h = 3.1, fontSize = 12) {
  const runs = items.map((item) => ({ text: item, options: { bullet: { indent: 14 } } }));
  slide.addText(runs, { x, y, w, h, fontSize, color: colors.text, margin: 0.04, breakLine: true });
}

function addTags(slide, tags, x = 0.4, y = 4.72) {
  let cx = x;
  let cy = y;
  tags.forEach((tag) => {
    const width = Math.min(1.2 + tag.length * 0.042, 2.55);
    if (cx + width > 12.7) {
      cx = x;
      cy += 0.48;
    }
    slide.addShape(pptx.ShapeType.roundRect, {
      x: cx, y: cy, w: width, h: 0.34,
      rectRadius: 0.08,
      fill: { color: colors.panel, transparency: 6 },
      line: { color: colors.border, transparency: 25 },
    });
    slide.addText(tag, {
      x: cx + 0.08, y: cy + 0.08, w: width - 0.16, h: 0.12,
      fontSize: 8.2, color: colors.text, align: "center", margin: 0,
    });
    cx += width + 0.1;
  });
}

function addSimpleCard(slide, x, y, w, h, title, text, fillColor = colors.panel) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    rectRadius: 0.08,
    fill: { color: fillColor, transparency: 8 },
    line: { color: colors.border, transparency: 25 },
  });
  slide.addText(title, { x: x + 0.16, y: y + 0.16, w: w - 0.32, h: 0.2, fontSize: 12.2, bold: true, color: colors.text, margin: 0 });
  slide.addText(text, { x: x + 0.16, y: y + 0.44, w: w - 0.32, h: h - 0.56, fontSize: 9.6, color: colors.muted, margin: 0 });
}

function renderHero(slide, item, index, total) {
  addBackground(slide);
  addHeader(slide, item, index, total);
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.32, y: 2.08, w: 6.55, h: 3.95, rectRadius: 0.1, fill: { color: colors.panel, transparency: 8 }, line: { color: colors.border, transparency: 20 } });
  slide.addText(item.heroBadge, { x: 0.56, y: 2.52, w: 3.1, h: 0.22, fontSize: 10, color: colors.emerald, bold: true });
  slide.addText(item.heroIntro, { x: 0.56, y: 2.88, w: 5.95, h: 1.4, fontSize: 12.5, color: colors.text, margin: 0 });
  let sx = 0.56;
  item.heroStats.forEach((stat) => {
    slide.addShape(pptx.ShapeType.roundRect, { x: sx, y: 5.06, w: 1.9, h: 0.82, rectRadius: 0.07, fill: { color: colors.panelSoft, transparency: 0 }, line: { color: colors.border, transparency: 20 } });
    slide.addText(stat[0], { x: sx + 0.12, y: 5.18, w: 1.5, h: 0.16, fontSize: 8.5, color: colors.muted });
    slide.addText(stat[1], { x: sx + 0.12, y: 5.36, w: 1.6, h: 0.34, fontSize: 10, color: colors.text, bold: true });
    sx += 2.05;
  });
  let y = 2.08;
  item.heroSideCards.forEach((card, idx) => {
    slide.addShape(pptx.ShapeType.roundRect, { x: 7.1, y, w: 5.9, h: 1.0, rectRadius: 0.09, fill: { color: idx === 0 ? "0C3750" : idx === 1 ? "2A1E54" : "3A2518", transparency: 6 }, line: { color: colors.border, transparency: 25 } });
    slide.addText(card[0], { x: 7.34, y: y + 0.14, w: 1.6, h: 0.16, fontSize: 9, color: idx === 2 ? colors.accent2 : idx === 1 ? colors.violet : colors.accent, bold: true });
    slide.addText(card[1], { x: 7.34, y: y + 0.36, w: 5.2, h: 0.42, fontSize: 15, color: colors.text, bold: true, margin: 0 });
    y += 1.16;
  });
}

function renderFinal(slide, item, index, total) {
  addBackground(slide);
  addHeader(slide, item, index, total);
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.32, y: 2.0, w: 7.6, h: 4.7, rectRadius: 0.1, fill: { color: "0C3750", transparency: 6 }, line: { color: colors.border, transparency: 25 } });
  slide.addText("Гол мессеж", { x: 0.58, y: 2.28, w: 2.0, h: 0.18, fontSize: 9, color: colors.accent, bold: true });
  slide.addText("Иргэн өөрөө бүтээгч болж чадна", { x: 0.58, y: 2.62, w: 6.5, h: 0.85, fontSize: 26, color: colors.text, bold: true, margin: 0 });
  slide.addText(item.finalMessage, { x: 0.58, y: 3.58, w: 6.5, h: 1.35, fontSize: 14, color: colors.muted, margin: 0 });
  let y = 2.0;
  item.finalPoints.forEach((point) => {
    slide.addShape(pptx.ShapeType.roundRect, { x: 8.18, y, w: 4.82, h: 1.22, rectRadius: 0.08, fill: { color: colors.panel, transparency: 10 }, line: { color: colors.border, transparency: 25 } });
    slide.addText(point, { x: 8.42, y: y + 0.22, w: 4.35, h: 0.68, fontSize: 12, color: colors.text, margin: 0 });
    y += 1.42;
  });
}

function renderRegister(slide, item, index, total) {
  addBackground(slide);
  addHeader(slide, item, index, total);
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.32, y: 2.0, w: 7.6, h: 4.75, rectRadius: 0.1, fill: { color: colors.panel, transparency: 8 }, line: { color: colors.border, transparency: 20 } });
  slide.addText("Бүртгэлийн анхааруулга", { x: 0.58, y: 2.28, w: 2.4, h: 0.18, fontSize: 9.5, color: colors.accent2, bold: true });
  slide.addText(item.notice, { x: 0.58, y: 2.58, w: 6.95, h: 0.6, fontSize: 14, color: colors.text, margin: 0 });
  addBullets(slide, item.steps, 0.58, 3.34, 6.8, 1.45, 11);
  slide.addText(`Бүртгэлийн холбоос:\n${item.link}`, { x: 0.58, y: 5.28, w: 6.8, h: 0.62, fontSize: 11, color: colors.accent, margin: 0 });
  slide.addShape(pptx.ShapeType.roundRect, { x: 8.3, y: 2.0, w: 4.7, h: 4.75, rectRadius: 0.1, fill: { color: "1B2438", transparency: 2 }, line: { color: colors.border, transparency: 20 } });
  slide.addText("QR код уншуулаад бүртгүүлнэ үү", { x: 8.65, y: 2.4, w: 4.0, h: 0.34, fontSize: 13, color: colors.text, bold: true, align: "center" });
  slide.addImage({ path: assetPaths[item.qrAssetKey], x: 9.15, y: 2.95, w: 3.0, h: 3.0, sizing: { type: "contain", x: 9.15, y: 2.95, w: 3.0, h: 3.0 } });
}

function renderGeneric(slide, item, index, total) {
  addBackground(slide);
  addHeader(slide, item, index, total);

  let cursorY = 2.08;

  if (item.id === "problem") {
    addPanel(slide, 0.35, 2.08, 3.95, 2.2, item.leftTitle, item.left);
    addPanel(slide, 4.52, 2.08, 3.95, 2.2, item.rightTitle, item.right);
    addScreenshotRow(slide, item.screenshots, 4.45, 1.9);
    if (item.callout) addCallout(slide, item.callout, 6.66, 0.44, 10.8);
    if (item.footer) slide.addText(item.footer, { x: 0.45, y: 7.06, w: 12.1, h: 0.12, fontSize: 8.3, color: colors.muted, margin: 0 });
    return;
  }

  if (item.id === "citizen-impact") {
    const fills = ["0E243A", "152A42", "13314D", "102B36"];
    let x = 0.35;
    let y = 2.2;
    item.cards.forEach((card, idx) => {
      addSimpleCard(slide, x, y, 3.0, 1.58, card.title, card.text, fills[idx % fills.length]);
      x += 3.22;
      if (idx === 1) {
        x = 0.35;
        y = 3.98;
      }
    });
    if (item.callout) addCallout(slide, item.callout, 6.48, 0.5, 11.6);
    return;
  }

  if (item.id === "mining") {
    let x = 0.35;
    item.threeCols.forEach((col) => {
      addPanel(slide, x, 2.25, 4.06, 2.85, col.heading, col.items);
      x += 4.24;
    });
    if (item.callout) addCallout(slide, item.callout, 6.2, 0.58, 12);
    return;
  }

  if (item.id === "academy-teachers" || item.id === "numbers" || item.id === "e-aimag") {
    addScreenshotRow(slide, item.screenshots, 2.08, item.id === "e-aimag" ? 2.0 : 1.95);
    cursorY = item.id === "e-aimag" ? 4.28 : 4.18;
  } else if (item.screenshots?.length && item.id !== "khovd") {
    addScreenshotRow(slide, item.screenshots, cursorY, item.screenshotLayout === "single" ? 2.2 : 2.0);
    cursorY += item.screenshotLayout === "single" ? 2.42 : 2.2;
  }

  if (item.iconGridLabels?.length) {
    let x = 0.55;
    item.iconGridLabels.forEach((label) => {
      slide.addShape(pptx.ShapeType.roundRect, { x, y: cursorY, w: 2.3, h: 0.82, rectRadius: 0.08, fill: { color: colors.panel, transparency: 6 }, line: { color: colors.border, transparency: 25 } });
      slide.addText(label, { x: x + 0.12, y: cursorY + 0.26, w: 2.0, h: 0.18, fontSize: 10.8, color: colors.text, bold: true, align: "center" });
      x += 2.45;
    });
    cursorY += 1.08;
  }

  if (item.bullets && item.timeline) {
    addBullets(slide, item.bullets, 0.45, cursorY, 5.9, 2.9, 11);
    addTimeline(slide, item.timeline, 6.9, cursorY, 5.9, item.id === "roadmap");
  } else if (item.bullets) {
    addBullets(slide, item.bullets, 0.45, cursorY, 6.2, 3.0, 11);
  }

  if (item.left && item.right) {
    addPanel(slide, 0.4, cursorY, 6.05, 2.45, item.leftTitle, item.left);
    addPanel(slide, 6.85, cursorY, 6.05, 2.45, item.rightTitle, item.right);
  }

  if (item.cards?.length) {
    let x = 0.32;
    item.cards.forEach((card) => {
      addSimpleCard(slide, x, cursorY, 3.0, 1.8, card.title, card.text);
      x += 3.18;
    });
  }

  if (item.threeCols?.length) {
    let x = 0.32;
    item.threeCols.forEach((col) => {
      addPanel(slide, x, cursorY, 4.08, 2.5, col.heading, col.items);
      x += 4.26;
    });
  }

  if (item.twoPanels?.length && item.id !== "experience") {
    const panelY = item.id === "academy-students" || item.id === "academy-teachers" ? 4.34 : cursorY;
    const panelH = item.id === "academy-students" || item.id === "academy-teachers" ? 1.98 : 2.45;
    addPanel(slide, 0.4, panelY, 6.1, panelH, item.twoPanels[0].heading, item.twoPanels[0].items);
    addPanel(slide, 6.82, panelY, 6.1, panelH, item.twoPanels[1].heading, item.twoPanels[1].items);
  }

  if (item.id === "experience") {
    addPanel(slide, 0.35, cursorY, 4.05, 3.05, item.twoPanels[0].heading, item.twoPanels[0].items);
    addPanel(slide, 4.64, cursorY, 4.05, 3.05, item.twoPanels[1].heading, item.twoPanels[1].items);
    let y = cursorY;
    item.stats.forEach((stat) => {
      slide.addShape(pptx.ShapeType.roundRect, { x: 8.9, y, w: 4.08, h: 0.9, rectRadius: 0.08, fill: { color: colors.panel, transparency: 8 }, line: { color: colors.border, transparency: 25 } });
      slide.addText(stat.value, { x: 9.1, y: y + 0.14, w: 1.5, h: 0.26, fontSize: 18, color: colors.text, bold: true });
      slide.addText(stat.label, { x: 10.35, y: y + 0.18, w: 2.4, h: 0.24, fontSize: 10, color: colors.muted });
      y += 1.02;
    });
  } else if (item.stats?.length) {
    let x = 0.5;
    item.stats.forEach((stat) => {
      slide.addShape(pptx.ShapeType.roundRect, { x, y: cursorY, w: 3.95, h: 1.3, rectRadius: 0.08, fill: { color: colors.panel, transparency: 8 }, line: { color: colors.border, transparency: 25 } });
      slide.addText(stat.value, { x: x + 0.16, y: cursorY + 0.2, w: 1.2, h: 0.28, fontSize: 20, color: colors.text, bold: true });
      slide.addText(stat.label, { x: x + 1.25, y: cursorY + 0.28, w: 2.35, h: 0.22, fontSize: 10, color: colors.muted });
      x += 4.15;
    });
  }

  if (item.tags?.length) {
    addTags(slide, item.tags, 0.4, 4.86);
  }

  if (item.id === "khovd") {
    addTimeline(slide, item.timeline, 0.4, 2.05, 5.65);
    addScreenshotRow(slide, item.screenshots, 2.2, 2.85);
  }

  if (item.callout) {
    if (item.id === "academy-teachers" || item.id === "academy-students") {
      addCallout(slide, item.callout, 6.56, 0.52, 11.2);
    } else if (item.id === "roadmap") {
      addCallout(slide, item.callout, 6.42, 0.64, 12.5);
    } else if (item.id !== "problem" && item.id !== "mining" && item.id !== "citizen-impact") {
      addCallout(slide, item.callout, 6.72, 0.45, 11);
    }
  }

  if (item.footer) {
    slide.addText(item.footer, { x: 0.4, y: 7.04, w: 12.3, h: 0.18, fontSize: 8.5, color: colors.muted, margin: 0 });
  }
}

presentationOutline.forEach((item, index) => {
  const slide = pptx.addSlide();
  if (item.theme === "hero") {
    renderHero(slide, item, index, presentationOutline.length);
  } else if (item.theme === "final") {
    renderFinal(slide, item, index, presentationOutline.length);
  } else if (item.theme === "register") {
    renderRegister(slide, item, index, presentationOutline.length);
  } else {
    renderGeneric(slide, item, index, presentationOutline.length);
  }
});

await pptx.writeFile({ fileName: outputPath });
console.log(outputPath);
