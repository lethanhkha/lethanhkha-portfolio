import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4173/';
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(base, { waitUntil: 'networkidle' });
    const project = page.locator('.project-arc').first();
    await expect(project).toHaveAttribute('data-reveal-state', 'pending');
    await expect(project).toHaveCSS('opacity', '0');
    await project.scrollIntoViewIfNeeded();
    await expect(project).toHaveAttribute('data-reveal-state', 'visible');
    await expect(project).toHaveCSS('opacity', '1');
    await expect(project).toHaveCSS('transform', 'none');
    await page.evaluate(() => scrollTo(0, 0));
    await expect(project).toHaveAttribute('data-reveal-state', 'visible');

    const skill = page.locator('.skill-group').last();
    await expect(skill).toHaveAttribute('data-reveal-state', 'pending');
    await skill.locator('summary').focus();
    await expect(skill).toHaveAttribute('data-reveal-state', 'visible');
    await expect(skill).toHaveCSS('opacity', '1');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('[data-reveal-state="pending"]')).toHaveCount(0);
    await expect(page.locator('.contact-main')).toHaveCSS('opacity', '1');
    await expect(page.locator('.contact-main')).toHaveCSS('transition-duration', '0s');
    assert.deepEqual(errors, []);
    console.log(`PASS ${width}px: reveal on scroll, reveal once, keyboard visibility, live reduced-motion`);
    await context.close();
  }
  for (const mode of ['reduced', 'no-observer']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference' });
    if (mode === 'no-observer') await context.addInitScript(() => { delete window.IntersectionObserver; });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(base, { waitUntil: 'networkidle' });
    await expect(page.locator('[data-reveal-state="pending"]')).toHaveCount(0);
    await expect(page.locator('.project-arc').first()).toHaveCSS('opacity', '1');
    await expect(page.locator('.contact-main')).toHaveCSS('opacity', '1');
    assert.deepEqual(errors, []);
    console.log(`PASS ${mode}: all content visible immediately`);
    await context.close();
  }
} finally { await browser.close(); }
