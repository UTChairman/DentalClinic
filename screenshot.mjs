// Usage: node screenshot.mjs <url> [label] [width]
// Saves full-page screenshot to ./temporary screenshots/screenshot-N[-label].png
import { createRequire } from "node:module";
import { mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(
  "C:/Users/omart/AppData/Local/Temp/claude/C--Users-omart-Downloads-Framer-dental-clinic-website/447668b5-8623-4ddf-a3a7-c34beea04629/scratchpad/pptr/index.js",
);
const puppeteer = require("puppeteer");

const url = process.argv[2];
const label = process.argv[3] || "";
const width = Number(process.argv[4]) || 1440;
if (!url) {
  console.error("Usage: node screenshot.mjs <url> [label] [width]");
  process.exit(1);
}

const root = fileURLToPath(new URL(".", import.meta.url));
const dir = join(root, "temporary screenshots");
mkdirSync(dir, { recursive: true });
const nums = readdirSync(dir)
  .map((f) => /^screenshot-(\d+)/.exec(f))
  .filter(Boolean)
  .map((m) => Number(m[1]));
const n = (nums.length ? Math.max(...nums) : 0) + 1;
const file = join(dir, `screenshot-${n}${label ? "-" + label : ""}.png`);

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
// Scroll through the page so appear-on-scroll animations trigger, then back to top.
await page.evaluate(async () => {
  await new Promise((resolve) => {
    let y = 0;
    const step = () => {
      y += 400;
      window.scrollTo(0, y);
      if (y < document.body.scrollHeight) setTimeout(step, 60);
      else resolve();
    };
    step();
  });
});
await new Promise((r) => setTimeout(r, 1200));
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 800));
await page.screenshot({ path: file, fullPage: true });
await browser.close();
console.log(file);
