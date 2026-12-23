import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
await fs.mkdir('.cache/arc-review',{recursive:true});
try {
 for(const width of [1440,768,390,320]) {
  const context=await browser.newContext({viewport:{width,height:900}}); const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
  await page.locator('.project-arc').scrollIntoViewIfNeeded();
  await page.waitForTimeout(750);
  for(const locale of ['en','vi']) {
   await page.locator('.header-controls').getByRole('button',{name:locale==='en'?'EN — English':'VI — Tiếng Việt',exact:true}).click();
   await page.locator('.project-arc').scrollIntoViewIfNeeded();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.locator('#contact').scrollIntoViewIfNeeded();
   await page.waitForTimeout(750);
   await page.locator('.project-arc').scrollIntoViewIfNeeded();
   await page.waitForTimeout(750);
   const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
   assert.deepEqual(audit.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[]);
   console.log(`PASS ${width}/${locale} accessibility and overflow`);
  }
  await page.locator('.arc-card[data-slot="1"]').click();
  await expect(page.locator('.arc-project-copy h3')).toHaveText('Solva');
  await page.waitForTimeout(700);
  await page.locator('.arc-picker').getByRole('button',{name:/Tideway/}).click();
  await page.waitForTimeout(700);
  await expect(page.locator('.arc-project-copy h3')).toHaveText('Tideway');
  const tidewayCard=page.locator('.arc-card[data-slot="3"]');
  await tidewayCard.click();
  const dialog=page.getByRole('dialog',{name:'Tideway',exact:true});
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(tidewayCard).toBeFocused();
  await page.getByRole('button',{name:'Dự án sau',exact:true}).click({clickCount:5,delay:100});
  await page.waitForTimeout(700);
  await expect(page.locator('.arc-project-copy h3')).toHaveText('Tideway');
  const box=await page.locator('.arc-stage').boundingBox();
  await page.mouse.move(box.x+box.width*.65,box.y+box.height/2);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width*.65-Math.min(320,box.width*.65),box.y+box.height/2,{steps:15});
  await page.mouse.up();
  await page.waitForTimeout(800);
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.locator('.arc-project-copy h3')).toHaveText('Daybreak');
  await page.locator('.arc-project-copy .text-link').first().click();
  await expect(page.getByRole('dialog',{name:'Daybreak',exact:true})).toBeVisible();
  await page.keyboard.press('Escape');
  await page.evaluate(()=>document.activeElement?.blur());
  await page.screenshot({path:`.cache/arc-review/${width}.png`});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByRole('button',{name:'Dự án sau',exact:true}).click();
  await expect(page.locator('.arc-project-copy h3')).toHaveText('Oruva');
  await page.locator('.arc-project-copy .text-link').first().click();
  await expect(page.getByRole('dialog',{name:'Oruva',exact:true})).toBeVisible();
  await page.keyboard.press('Escape');
  console.log(`PASS ${width} side selection, center open, focus return, infinite wrap, drag, reduced motion`);
  await context.close();
 }
 assert.deepEqual(errors,[]);
 console.log('PASS no uncaught browser errors');
} finally {await browser.close();}

