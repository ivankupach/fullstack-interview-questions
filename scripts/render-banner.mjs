#!/usr/bin/env node
// Renders assets/banner.html to assets/banner-dark.png and assets/banner-light.png.
// Usage: npm run banner
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer'; // installed with mermaid-cli

const assets = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const browser = await puppeteer.launch();
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 400, deviceScaleFactor: 1.5 });
  await page.goto(pathToFileURL(join(assets, 'banner.html')).href);
  for (const theme of ['dark', 'light']) {
    await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
    await page.screenshot({ path: join(assets, `banner-${theme}.png`), omitBackground: true });
    console.log(`ok   assets/banner-${theme}.png`);
  }
} finally {
  await browser.close();
}
