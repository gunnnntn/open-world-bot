import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
const require = createRequire('/home/hatch/workspace/makefun/.shot-tools/package.json');
const { chromium } = require('playwright-core');
const exe = '/home/hatch/workspace/makefun/.shot-tools/browsers/chromium_headless_shell-1187/chrome-linux/headless_shell';
const base = 'http://localhost:8963/index.html';
mkdirSync('/home/hatch/workspace/makefun/open-world-bot/screenshots', { recursive: true });
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const report = { shots: [], playtest: {}, errors: [] };
const step = (page, n) => page.evaluate(k => window.__AERALIS__.step(k, .05), n);
if (!process.argv[3]) {
  const page = await browser.newPage({ viewport: { width: 1152, height: 648 } });
  page.on('console', m => { if (m.type() === 'error') report.errors.push('console: ' + m.text()); });
  page.on('pageerror', e => report.errors.push('pageerror: ' + String(e)));
  await page.goto(base + '?shot=village', { waitUntil: 'load', timeout: 180000 });
  await step(page, 6);
  report.playtest.loaded = await page.evaluate(() => window.__AERALIS__.state());
  const p0 = report.playtest.loaded.pos;
  await page.keyboard.down('KeyW'); await step(page, 20); await page.keyboard.up('KeyW');
  const p1 = await page.evaluate(() => window.__AERALIS__.state().pos);
  report.playtest.walkMoved = Math.round(Math.hypot(p1.x - p0.x, p1.z - p0.z));
  await page.evaluate(() => window.__AERALIS__.teleport(2400, 1900, 900));
  await page.keyboard.down('Space'); await step(page, 24); await page.keyboard.up('Space');
  report.playtest.afterGlide = await page.evaluate(() => window.__AERALIS__.state());
  await page.evaluate(() => { const s = window.__AERALIS__.state(); window.__AERALIS__.teleport(s.pos.x, s.pos.z); });
  await step(page, 4);
  await page.keyboard.press('KeyF'); await step(page, 3);
  report.playtest.mountMode = await page.evaluate(() => window.__AERALIS__.state().mode);
  await page.keyboard.down('KeyW'); await page.keyboard.down('Space'); await step(page, 30);
  await page.keyboard.up('KeyW'); await page.keyboard.up('Space');
  report.playtest.afterFlight = await page.evaluate(() => window.__AERALIS__.state());
  await page.evaluate(() => window.__AERALIS__.fastTravel(window.__AERALIS__.ISLANDS[2]));
  await step(page, 6);
  report.playtest.afterFastTravel = await page.evaluate(() => window.__AERALIS__.state());
  await page.evaluate(() => { window.__AERALIS__.setTime(21.4); window.__AERALIS__.setWeather('rain'); });
  await step(page, 8);
  await page.keyboard.press('KeyM'); await step(page, 2);
  report.playtest.mapOpen = await page.evaluate(() => document.getElementById('mapwrap').style.display);
  await page.keyboard.press('KeyM');
  report.audit = await page.evaluate(() => window.__AERALIS__.audit());
  await page.close();
  console.log('PLAYTEST', JSON.stringify(report.playtest));
  console.log('AUDIT', JSON.stringify(report.audit));
  console.log('ERRORS', JSON.stringify(report.errors));
}
const poses = process.argv[2] ? process.argv[2].split(',') : ['aerial','village','waterfall','crystal','snow','volcanic','night','rain','mount','glider','map'];
{
  const page = await browser.newPage({ viewport: { width: 1152, height: 648 } });
  const errs = [];
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', e => errs.push(String(e)));
  await page.goto(`${base}?shot=${poses[0]}`, { waitUntil: 'load', timeout: 180000 });
  for (const name of poses) {
    const t0 = Date.now();
    await page.evaluate(n => window.__AERALIS__.applyShot(n), name);
    await step(page, 7);
    await page.screenshot({ path: `/home/hatch/workspace/makefun/open-world-bot/screenshots/${name}.png`, type: 'png', timeout: 180000 });
    const audit = await page.evaluate(() => window.__AERALIS__.audit()).catch(() => null);
    report.shots.push({ name, ms: Date.now() - t0, errors: errs.slice(), drawCalls: audit?.drawCalls, triangles: audit?.triangles, loadedChunks: audit?.loadedChunks });
    console.log(JSON.stringify(report.shots[report.shots.length - 1]));
  }
  await page.close();
}
await browser.close();
writeFileSync('/home/hatch/workspace/makefun/open-world-bot/screenshots/report.json', JSON.stringify(report, null, 2));
console.log('DONE');
