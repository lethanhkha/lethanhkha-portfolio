import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const errors=[];
await fs.mkdir('.cache/polish-review',{recursive:true});
try {
 for(const width of [1440,390,320]) {
  const context=await browser.newContext({viewport:{width,height:900}});
  const page=await context.newPage(); page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
  await page.locator('.project-arc').scrollIntoViewIfNeeded(); await page.waitForTimeout(750);
  for(const name of ['Daybreak','Tideway','Grada','Solva','Oruva']) {
   await page.locator('.arc-picker').getByRole('button',{name:new RegExp(name)}).click();
   await expect(page.locator('.arc-project-copy h3')).toHaveText(name);
   await expect(page.locator('.arc-picker button[aria-current="true"]')).toContainText(name);
   await page.waitForTimeout(650);
  }
  await page.locator('.arc-picker').getByRole('button',{name:/Tideway/}).click(); await page.waitForTimeout(650);
  const card=page.locator('.arc-card').filter({has:page.locator('.cover-tideway')}).filter({hasText:'Project overview'});
  await card.click();
  const dialog=page.getByRole('dialog',{name:'Tideway',exact:true});
  await expect(dialog).toHaveAttribute('data-preview-transition','complete');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveAttribute('data-preview-transition','closing');
  await expect(dialog).not.toBeVisible();
  await expect(page.locator('.preview-flight')).toHaveCount(0);
  await expect(card).toBeFocused();
  await expect(page.locator('.arc-project-copy h3')).toHaveText('Tideway');
  await card.click(); await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible(); await expect(page.locator('.preview-flight')).toHaveCount(0);
  await card.click(); await expect(dialog).toHaveAttribute('data-preview-transition','complete');
  await page.keyboard.press('Escape'); await page.setViewportSize({width:width+10,height:900});
  await expect(dialog).not.toBeVisible();
  await page.emulateMedia({reducedMotion:'reduce'});
  await card.click(); await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape'); await expect(dialog).not.toBeVisible();
  for(const locale of ['en','vi']) {
   await page.locator('.header-controls').getByRole('button',{name:locale==='en'?'EN — English':'VI — Tiếng Việt',exact:true}).click();
   const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
   assert.deepEqual(audit.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[]);
  }
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('#projects').evaluate(el=>el.scrollIntoView({block:'start'})); await page.evaluate(()=>scrollBy(0,-90));
  await page.screenshot({path:`.cache/polish-review/${width}.png`});
  console.log(`PASS ${width}: quick picker, covers, forward/reverse transition, rapid close, resize, reduced motion, focus, EN/VI accessibility`);
  await context.close();
 }
 assert.deepEqual(errors,[]);
} finally {await browser.close();}
