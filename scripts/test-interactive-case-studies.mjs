import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import * as THREE from 'three';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4173/';
const results = [];
const errors = [];
const pass = (name) => { results.push(name); console.log(`PASS ${name}`); };
await fs.mkdir('.cache/interactive-review', { recursive: true });

try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const modelPage = await desktop.newPage();
  modelPage.on('pageerror', (error) => errors.push(error.message));
  await modelPage.goto(base, { waitUntil: 'networkidle' });
  await modelPage.locator('[data-scene-ready="true"]').waitFor();
  await modelPage.waitForTimeout(1500);

  // Click the rendered figure itself, not the text buttons. Camera projection
  // supplies repeatable visible points on the centers and outside the front rim.
  for (const [index, layer] of ['ui', 'api', 'data'].entries()) {
    for (const pointType of ['center', 'rim']) {
      await modelPage.mouse.move(0, 0);
      await modelPage.waitForTimeout(1100);
      const rect = await modelPage.locator('.architecture-canvas').boundingBox();
      const camera = new THREE.PerspectiveCamera(34, rect.width / rect.height, 0.1, 40);
      camera.position.set(5.5, 4.1, 7);
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      const rotation = new THREE.Matrix4().makeRotationY(-0.15);
      const project = (x, y, z) => {
        const p = new THREE.Vector3(x, y, z).applyMatrix4(rotation).project(camera);
        return { x: rect.x + (p.x + 1) * rect.width / 2, y: rect.y + (1 - p.y) * rect.height / 2 };
      };
      const center = project(0, 1.05 - index * 1.05 + 0.09, 0);
      const point = pointType === 'center' ? center : project(1.5, 1.05 - index * 1.05 + 0.09, 1.025);
      if (pointType === 'rim') {
        const distance = Math.hypot(point.x - center.x, point.y - center.y);
        point.x += (point.x - center.x) / distance * 10;
        point.y += (point.y - center.y) / distance * 10;
      }
      await modelPage.mouse.move(point.x, point.y);
      await expect(modelPage.locator('.architecture-canvas')).toHaveCSS('cursor', 'pointer');
      await modelPage.mouse.down();
      await modelPage.waitForTimeout(90);
      await modelPage.mouse.up();
      await expect(modelPage.locator('.architecture-shell')).toHaveAttribute('data-selected-layer', layer);
      await modelPage.locator(`.architecture-label.layer-${layer}`).click();
      await expect(modelPage.locator('.architecture-shell')).toHaveAttribute('data-selected-layer', 'all');
      pass(`Figure click: ${layer} ${pointType}, including held pointer while the scene moves`);
    }
  }
  await modelPage.screenshot({ path: '.cache/interactive-review/figure-picking.png' });
  await desktop.close();

  for (const width of [1440, 390, 320]) {
    const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(base, { waitUntil: 'networkidle' });
    for (const locale of ['en', 'vi']) {
      await page.locator('.header-controls').getByRole('button', { name: locale === 'en' ? 'EN — English' : 'VI — Tiếng Việt', exact: true }).click();
      for (const name of ['Oruva', 'Tideway', 'Daybreak']) {
        await expect(page.locator('.arc-project-copy h3')).toHaveText(name);
        await expect(page.locator('.arc-project-copy')).toContainText(name === 'Oruva' ? (locale === 'en' ? 'NEARING COMPLETION' : 'ĐANG HOÀN THIỆN') : (locale === 'en' ? 'IN PLANNING' : 'ĐANG LÊN KẾ HOẠCH'));
        await page.locator('.arc-arrows button').last().click();
      }
      const copy = await page.locator('body').innerText();
      assert(!/Flux|Vendora|Understory|Elixir/.test(copy));
      await expect(page.locator('.hero-facts dt').first()).toHaveText('03');
      await expect(page.locator('.hero-facts dt').nth(1)).toHaveText('02');
      await expect(page.locator('#projects a[href*="tideway"], #projects a[href*="daybreak"]')).toHaveCount(0);
      await page.locator('#contact').scrollIntoViewIfNeeded();
      const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      assert.deepEqual(audit.violations.map((item) => ({ id: item.id, nodes: item.nodes.map((node) => node.target) })), []);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.locator('#projects').scrollIntoViewIfNeeded();
      await page.screenshot({ path: `.cache/interactive-review/projects-${width}-${locale}.png`, fullPage: true });
      pass(`${width}px / ${locale}: exactly three projects, truthful states, no planned demo links, accessible layout`);
    }

    for (const [id, name] of [['oruva', 'Oruva'], ['tideway', 'Tideway'], ['daybreak', 'Daybreak']]) {
      await page.goto(`${base}?project=${id}`, { waitUntil: 'networkidle' });
      const dialog = page.getByRole('dialog', { name, exact: true });
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole('tablist')).toHaveCount(0);
      await expect(dialog).toContainText('GIỚI THIỆU DỰ ÁN');
      if (id !== 'oruva') {
        await expect(dialog.getByRole('link')).toHaveCount(0);
        await expect(dialog).toContainText('Công nghệ dự kiến');
      }
      await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
    }
    pass(`${width}px: overview-only drawers, no finished case study or fake release claims`);
    await context.close();
  }

  // Keep the image-to-drawer transition on the existing Oruva preview.
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  const preview = page.locator('.arc-card[data-slot="0"]');
  await preview.click();
  const dialog = page.getByRole('dialog', { name: 'Oruva', exact: true });
  await expect(dialog).toHaveAttribute('data-preview-transition', 'complete');
  await expect(page.locator('.preview-flight')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(preview).toBeFocused();
  pass('Oruva image transition, cleanup, and focus return preserved');
  await context.close();
  assert.deepEqual(errors, []);
  pass('No uncaught browser errors');
} finally {
  await fs.writeFile('.cache/interactive-review/results.json', JSON.stringify({ results, errors }, null, 2));
  await browser.close();
}
