import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const root = path.resolve('dist');
const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const server = http.createServer(async (req, res) => {
  try {
    let file = path.resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://local').pathname));
    if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403).end(); return; }
    if ((await fs.stat(file)).isDirectory()) file = path.join(file, 'index.html');
    const data = await fs.readFile(file);
    const compress = /\.(html|js|css|svg|xml|txt)$/.test(file);
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control': file.endsWith('index.html') ? 'no-cache' : 'public, max-age=31536000', ...(compress ? { 'Content-Encoding': 'gzip' } : {}) });
    res.end(compress ? gzipSync(data) : data);
  } catch { res.writeHead(404).end(); }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const chrome = await launch({ chromePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', chromeFlags: ['--headless=new', '--disable-gpu', '--no-first-run'], logLevel: 'error' });
const results = [];
await fs.mkdir('.cache/review', { recursive: true });
try {
  for (let i = 1; i <= 3; i++) {
    const report = await lighthouse(`http://127.0.0.1:${server.address().port}`, { port: chrome.port, output: ['html', 'json'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], formFactor: 'mobile', screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 1, disabled: false } });
    await fs.writeFile(`.cache/review/lighthouse-${i}.html`, report.report[0]);
    await fs.writeFile(`.cache/review/lighthouse-${i}.json`, report.report[1]);
    const { lhr } = report;
    const result = { run: i, scores: Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [key, Math.round(category.score * 100)])), lcp: lhr.audits['largest-contentful-paint'].numericValue, cls: lhr.audits['cumulative-layout-shift'].numericValue,
      findings: Object.entries(lhr.audits).filter(([, audit]) => audit.score !== null && audit.score < 1).map(([id, audit]) => ({ id, title: audit.title, display: audit.displayValue })) };
    results.push(result);
    console.log(JSON.stringify(result));
  }
  const median = (values) => values.sort((a, b) => a - b)[1];
  const summary = { scores: Object.fromEntries(Object.keys(results[0].scores).map((key) => [key, median(results.map((result) => result.scores[key]))])), lcp: median(results.map((result) => result.lcp)), cls: median(results.map((result) => result.cls)) };
  await fs.writeFile('.cache/review/performance.json', JSON.stringify({ summary, results }, null, 2));
  console.log('MEDIAN', JSON.stringify(summary));
} finally { await chrome.kill(); server.close(); }
