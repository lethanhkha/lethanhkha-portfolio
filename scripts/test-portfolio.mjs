import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('dist');
const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://local').pathname);
    let file = path.resolve(root, '.' + pathname);
    if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403).end(); return; }
    if (pathname.endsWith('/')) file = path.join(file, 'index.html');
    const data = await fs.readFile(file);
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404).end(); }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
await fs.mkdir('.cache/review', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
const errors = [];
const report = (name, data = {}) => { results.push({ name, ...data }); console.log(`PASS ${name}`, JSON.stringify(data)); };
const overflow = (page) => page.evaluate(() => ({ width: innerWidth, content: document.documentElement.scrollWidth }));
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(() => {
    window.__auditRafCalls = 0;
    const original = window.requestAnimationFrame;
    window.requestAnimationFrame = (callback) => { window.__auditRafCalls++; return original.call(window, callback); };
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  console.log('Rendered:', await page.locator('h1').innerText(), '| controls:', await page.getByRole('button').allTextContents());
  await page.locator('[data-scene-ready="true"]').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1400);
  if (process.argv.includes('--generate-poster')) {
    const posterData = await page.locator('.architecture-canvas canvas').evaluate((canvas) => canvas.toDataURL('image/png'));
    await sharp(Buffer.from(posterData.split(',')[1], 'base64')).webp({ quality: 90 }).toFile('public/architecture-poster.webp');
  }
  await page.screenshot({ path: '.cache/review/hero-desktop.png' });
  report('Desktop 3D renders');
  const restingFrames = await page.evaluate(() => window.__auditRafCalls);
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => window.__auditRafCalls), restingFrames, '3D keeps rendering while idle');
  await page.locator('.architecture-canvas canvas').evaluate((canvas) => canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
  await expect(page.locator('.architecture-canvas')).toHaveAttribute('data-scene-ready', 'false');
  await expect(page.locator('.architecture-poster')).toHaveCSS('opacity', '1');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.architecture-canvas canvas')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('[data-scene-ready="true"]').waitFor();
  report('3D rests when idle; runtime context loss and motion preference changes recover');
  for (const width of (process.argv.includes('--interactions-only') ? [] : [320, 390, 768, 1024, 1440])) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : width === 768 ? 1024 : 900 });
    for (const locale of ['en', 'vi']) {
      await page.locator('.header-controls').getByRole('button', { name: locale === 'en' ? 'EN — English' : 'VI — Tiếng Việt', exact: true }).click();
      await page.evaluate(() => document.fonts.ready);
      const size = await overflow(page);
      assert(size.content <= size.width, `Overflow at ${width}/${locale}: ${JSON.stringify(size)}`);
      assert.equal(await page.locator('html').getAttribute('lang'), locale);
      // Walk the page like a reader so reveal-on-scroll blocks enter the viewport.
      const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < pageHeight; y += 600) {
        await page.evaluate((top) => scrollTo(0, top), y);
        await page.waitForTimeout(60);
      }
      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.waitForTimeout(700);
      const failures = await page.locator('img').evaluateAll((images) => images.filter((image) => !image.complete || !image.naturalWidth).map((image) => image.src));
      assert.deepEqual(failures, [], `Broken preview images at ${width}/${locale}`);
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(100);
      await page.screenshot({ path: `.cache/review/${width}-${locale}.png`, fullPage: true });
      const a11y = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      assert.deepEqual(a11y.violations.map((item) => ({ id: item.id, nodes: item.nodes.map((node) => node.target) })), [], `Accessibility at ${width}/${locale}`);
      report(`Responsive + accessibility ${width}px / ${locale}`, { height: await page.evaluate(() => document.documentElement.scrollHeight) });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.header-controls').getByRole('button', { name: 'EN — English', exact: true }).click();
  const menuButton = page.getByRole('button', { name: 'Open menu', exact: true });
  await menuButton.click();
  const menu = page.getByRole('dialog', { name: 'Navigation', exact: true });
  assert(await menu.isVisible());
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    assert(await menu.evaluate((element) => element.contains(document.activeElement)), 'Menu leaked keyboard focus');
  }
  await page.keyboard.press('Escape');
  await expect(menuButton).toBeFocused();
  await menuButton.click();
  await menu.getByRole('link', { name: /Projects/ }).click();
  assert.equal(new URL(page.url()).hash, '#projects');
  assert.equal(await page.locator('body').evaluate((body) => body.style.overflow), '');
  report('Menu focus containment, Escape, focus return, navigation and scroll unlock');
  const trigger = page.getByRole('button', { name: 'Project overview — Oruva', exact: true });
  // Preview and text actions both have accessible names; use the text action.
  await trigger.first().click();
  const drawer = page.getByRole('dialog', { name: 'Oruva', exact: true });
  assert(await drawer.isVisible());
  assert.equal(new URL(page.url()).searchParams.get('project'), 'oruva');
  await page.locator('.drawer-panel').evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished)));
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    assert(await drawer.evaluate((element) => element.contains(document.activeElement)), 'Drawer leaked keyboard focus');
  }
  const modalA11y = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  assert.deepEqual(modalA11y.violations.map((item) => ({ id: item.id, nodes: item.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) })), []);
  await page.screenshot({ path: '.cache/review/drawer-mobile.png' });
  await page.keyboard.press('Escape');
  await page.waitForURL((url) => !url.searchParams.has('project'));
  await expect(drawer).not.toBeVisible();
  await expect(trigger.first()).toBeFocused();
  await trigger.first().click();
  await page.goBack();
  await expect(drawer).not.toBeVisible();
  await page.goForward();
  await expect(drawer).toBeVisible();
  await page.getByRole('button', { name: 'Close project', exact: true }).click();
  await page.waitForURL((url) => !url.searchParams.has('project'));
  report('Case study modal accessibility, focus, Escape and Back/Forward');
  await page.goto(`${base}/?project=tideway#projects`, { waitUntil: 'networkidle' });
  assert(await page.getByRole('dialog', { name: 'Tideway', exact: true }).isVisible());
  assert.equal(await page.getByRole('dialog', { name: 'Tideway', exact: true }).getByRole('link', { name: /Live demo/ }).count(), 0);
  await page.getByRole('button', { name: 'Close project', exact: true }).click();
  assert.equal(new URL(page.url()).searchParams.get('project'), null);
  report('Direct case study link and planned project has no fake demo');
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy email', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Email copied', exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('thanhkhale911@gmail.com');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('denied')) } }));
  await page.getByRole('button', { name: 'Email copied', exact: true }).click();
  assert.match(await page.locator('.contact-copy').getByRole('status').innerText(), /Copy unavailable/);
  assert.equal(await page.locator('.email-address').getAttribute('href'), 'mailto:thanhkhale911@gmail.com');
  report('Clipboard success and denied-permission fallback');
  await page.locator('.skill-group summary').first().click();
  assert(await page.locator('.skill-group details').first().evaluate((element) => element.open));
  report('Expandable technology lists');
  await page.close();

  for (const mode of ['mobile', 'reduced', 'storage-blocked', 'webgl-blocked', 'chunk-blocked']) {
    const context = await browser.newContext({ viewport: { width: mode === 'mobile' ? 390 : 1440, height: 900 }, reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference' });
    if (mode === 'storage-blocked') await context.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked'); } }); });
    if (mode === 'webgl-blocked') await context.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type, ...args) { return /webgl/.test(type) ? null : original.call(this, type, ...args); };
    });
    if (mode === 'chunk-blocked') await context.route(/ArchitectureScene.*\.js/, (route) => route.abort());
    const fallbackPage = await context.newPage();
    const requests = [];
    fallbackPage.on('request', (request) => requests.push(request.url()));
    fallbackPage.on('pageerror', (error) => errors.push(error.message));
    await fallbackPage.goto(base, { waitUntil: 'networkidle' });
    await fallbackPage.evaluate(() => document.fonts.ready);
    if (mode === 'mobile' || mode === 'reduced') assert(!requests.some((url) => /three-|ArchitectureScene/.test(url)), `${mode} downloaded 3D`);
    if (mode !== 'storage-blocked') {
      assert.equal(await fallbackPage.locator('.architecture-poster').evaluate((element) => element.complete && element.naturalWidth > 0 && getComputedStyle(element).opacity !== '0'), true);
    }
    if (mode === 'reduced') assert.equal(await fallbackPage.locator('h1').evaluate((element) => getComputedStyle(element).animationName), 'none');
    await fallbackPage.getByRole('button', { name: 'VI — Tiếng Việt', exact: true }).first().click();
    assert.equal(await fallbackPage.locator('html').getAttribute('lang'), 'vi');
    report(`${mode} fallback; language and content remain functional`);
    await context.close();
  }
  assert.deepEqual(errors, [], 'Uncaught browser errors');
  report('No uncaught browser errors');
} finally {
  await fs.writeFile('.cache/review/results.json', JSON.stringify({ results, errors }, null, 2));
  await browser.close();
  server.close();
}
