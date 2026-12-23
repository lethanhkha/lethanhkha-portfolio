import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
await fs.mkdir('.cache/theme-review',{recursive:true});
try {
 for(const width of [1440,390,320]) {
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  const page=await context.newPage();
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
  await expect(page.locator('.back-to-top')).toHaveCount(0);
  for(const theme of ['light','dark']) {
   await page.locator('.theme-toggle').click();
   await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
   await page.reload({waitUntil:'networkidle'});
   await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
   for(const name of ['Oruva','Solva','Grada','Tideway','Daybreak']) {
    await page.locator('.arc-picker').getByRole('button',{name:new RegExp(name)}).click();
    const card=page.locator('.arc-card[aria-hidden="false"]').filter({has:page.locator(`.cover-${name.toLowerCase()}`)});
    await expect(card.locator('.arc-card-stack li')).toHaveCount(6);
    await expect(card.locator('.arc-card-stack')).toContainText('PostgreSQL');
    const stage=await page.locator('.arc-stage').boundingBox(); const stack=await card.locator('.arc-card-stack').boundingBox();
    assert(stack.y+stack.height<=stage.y+stage.height,'Card stack clipped');
   }
   await page.locator('#contact').scrollIntoViewIfNeeded();
   await expect(page.locator('.back-to-top')).toBeVisible();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
   assert.deepEqual(audit.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[]);
   await page.locator('.back-to-top').click();
   await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(0);
   await page.locator('#projects').scrollIntoViewIfNeeded();
   await page.screenshot({path:`.cache/theme-review/${width}-${theme}.png`});
   await page.locator('.arc-project-copy .text-link').first().click();
   const modal=page.getByRole('dialog',{name:'Daybreak',exact:true}); await expect(modal).toBeVisible();
   const modalAudit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
   assert.deepEqual(modalAudit.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[]);
   await page.keyboard.press('Escape');
   console.log(`PASS ${width}/${theme}: persistence, six technologies on cards, contrast, modal, floating top button, no overflow`);
  }
  await context.close();
 }
 const context=await browser.newContext();
 await context.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked');}}));
 const page=await context.newPage();await page.goto('http://127.0.0.1:4173/');await page.locator('.theme-toggle').click();
 await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 console.log('PASS storage-blocked theme toggle');
 await context.close();
} finally {await browser.close();}
