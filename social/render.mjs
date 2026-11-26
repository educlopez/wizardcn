import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.WIZARDCN_PLAYWRIGHT || 'playwright-core');
const frameDir = process.argv[2];
assert(frameDir, 'Provide a temporary render directory');

const read = (name) => readFile(new URL(name, import.meta.url), 'utf8');
const [prototype, template, script] = await Promise.all([
  read('../prototype/index.html'), read('./index.html'), read('./anim.js'),
]);
function capture(pattern) {
  const match = prototype.match(pattern);
  assert(match, 'Prototype markup not found: ' + pattern);
  return match[1];
}
const sheets = ['back', 'front', 'flap'].map((layer) =>
  capture(new RegExp('(<svg class="sheet ' + layer + '"[^>]*>[\\s\\S]+?</svg>)')));
const seal = capture(/<button class="seal"[^>]*>(<svg[\s\S]+?<\/svg>)<\/button>/);
const html = template
  .replace('<!-- SVG_DEFS -->', capture(/(<svg width="0" height="0"[\s\S]+?<\/defs>\s*<\/svg>)/))
  .replace('<!-- MARK -->', capture(/<div class="brand">(<svg[\s\S]+?<\/svg>)/))
  .replace('<!-- INSTRUMENT -->', capture(/(<svg class="instrument"[\s\S]+?<\/svg>)/))
  .replace('<!-- ENVELOPE -->', [
    ...sheets, '<div class="seal" aria-hidden="true">' + seal + '</div>',
    capture(/(<div class="wax-bits"[\s\S]+?<\/div>)/),
  ].join('\n'))
  .replace('<script defer src="./anim.js"></script>', () => '<script>' + script + '</script>');

const scene = join(frameDir, 'scene.html');
await writeFile(scene, html);
let browser;
const limit = setTimeout(() => { void browser?.close(); }, 45000);
try {
  browser = await chromium.launch({channel:'chrome', headless:true, timeout:7000});
  const page = await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  await page.goto(pathToFileURL(scene).href, {timeout:7000});
  await page.evaluate(() => document.fonts.ready);
  const { duration, still } = await page.evaluate(() => ({duration:window.DURATION, still:window.STILL}));
  assert(duration > 0 && still > 0);
  const shot = async (millis, file) => {
    await page.evaluate((t) => {
      window.seek(t);
      return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    }, millis);
    return page.screenshot({path:join(frameDir,file),timeout:5000});
  };
  const textFits = await page.locator('h1').evaluate((heading) => {
    const range = document.createRange();
    range.selectNodeContents(heading);
    return range.getBoundingClientRect().right < heading.closest('.copy').getBoundingClientRect().right - 16;
  });
  assert(textFits,'Wordmark must not touch stage');
  await shot(still, 'still.png');
  const first = await shot(0, '0000.png');
  const last = await shot(duration, 'end.png');
  assert(first.equals(last), 'Loop renders must be identical at endpoints');

  const count = Math.round(duration * 30 / 1000);
  for (let i=1; i<count; i++) {
    const time = i * 1000 / 30;
    const name = String(i).padStart(4,'0') + '.png';
    if (time <= 975 || time >= 4750) await copyFile(join(frameDir,'0000.png'),join(frameDir,name));
    else if (time >= 1600 && time <= 2070) await copyFile(join(frameDir,'still.png'),join(frameDir,name));
    else if (time >= 2580 && time <= 3750 && i > 78) await copyFile(join(frameDir,'0078.png'),join(frameDir,name));
    else await shot(time,name);
  }
  assert.deepEqual(errors, []);
  console.log('Rendered '+count+' frames at 1200×630, 30 fps. Loop endpoints are pixel-identical.');
} finally {
  clearTimeout(limit);
  await browser?.close();
}
