import { chromium } from '@playwright/test';
import sharp from 'sharp';
import fs from 'node:fs/promises';

await fs.mkdir('public/projects', { recursive: true });
await fs.mkdir('.cache', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const results = [];
try {
  // Planned projects are deliberately not queried as if a live app already existed.
  for (const name of ['oruva', 'solva', 'grada']) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    try {
      const response = await page.goto(`https://${name}.lethanhkha.id.vn`, { waitUntil: 'networkidle', timeout: 25000 });
      if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      const title = await page.title();
      const text = await page.locator('body').innerText();
      // Do not present a gateway, challenge, or browser error as a product screenshot.
      if (/just a moment|bad gateway|not found|checking your browser|access denied/i.test(title + text.slice(0, 200))) throw new Error('Site unavailable or showing a challenge');
      const screenshot = await page.screenshot();
      await sharp(screenshot).webp({ quality: 82 }).toFile(`public/projects/${name}.webp`);
      await sharp(screenshot).resize(640).webp({ quality: 82 }).toFile(`public/projects/${name}-640.webp`);
      results.push({ name, title, url: page.url(), captured: true, text: text.slice(0, 900) });
    } catch (error) { results.push({ name, captured: false, error: error.message }); }
    await page.close();
  }
} finally { await browser.close(); }
await fs.writeFile('.cache/project-captures.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
