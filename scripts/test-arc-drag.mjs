import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
    const stage = page.locator('.arc-stage');
    await stage.scrollIntoViewIfNeeded();
    await page.waitForTimeout(750);
    await page.evaluate(() => {
      window.nativeDrags = 0;
      document.addEventListener('dragstart', () => window.nativeDrags++);
    });
    const image = page.locator('.arc-card[data-slot="0"] img');
    await expect(image).toHaveAttribute('draggable', 'false');
    const imageBox = await image.boundingBox();
    const x = imageBox.x + imageBox.width / 2;
    const y = Math.max(100, imageBox.y + imageBox.height / 2);
    const before = await page.locator('.arc-card[data-slot="0"]').evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m41);
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 100, y, { steps: 12 });
    await page.waitForTimeout(40);
    const during = await page.locator('.arc-card[data-slot="0"]').evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m41);
    assert(during < before - 45, 'Carousel did not track the pointer during image drag');
    assert.equal(await page.evaluate(() => window.nativeDrags), 0);
    // A pause before release must discard stale flick velocity.
    await page.waitForTimeout(150);
    await page.mouse.up();
    await page.waitForTimeout(750);
    await expect(page.getByRole('dialog')).not.toBeVisible();
    assert.equal(await page.evaluate(() => getSelection().toString()), '');
    console.log(`PASS ${width}: drag from image, no native ghost/selection, follows hand, no accidental modal`);
    // Escape the bounds while dragging: capture must continue delivering movement.
    const box = await stage.boundingBox();
    await page.mouse.move(box.x + box.width / 2, Math.max(120, box.y + 100));
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 - 30, Math.max(120, box.y + 100), { steps: 4 });
    await page.mouse.move(box.x + 10, box.y + box.height + 35, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(750);
    await expect(page.getByRole('dialog')).not.toBeVisible();
    console.log(`PASS ${width}: pointer capture through release outside stage`);
    await context.close();
  }
} finally { await browser.close(); }
