const puppeteer = require('puppeteer-core');
const path = require('path');

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.BASE || 'http://localhost:5174';

const routes = (process.env.ROUTES || '/').split(',');
const VW = parseInt(process.env.VW || '1440', 10);
const VH = parseInt(process.env.VH || '900', 10);
const SCROLL = parseInt(process.env.SCROLL || '0', 10);

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--no-sandbox', '--hide-scrollbars'],
  });
  try {
    for (const route of routes) {
      const page = await browser.newPage();
      await page.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 });
      const url = BASE + route;
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      // give fonts / lazy content a beat
      await new Promise((r) => setTimeout(r, 800));

      const settle = parseInt(process.env.SETTLE || '700', 10);
      if (process.env.SELECTOR) {
        const offset = parseInt(process.env.OFFSET || '60', 10);
        await page.evaluate((sel, off) => {
          const el = document.querySelector(sel);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY;
            window.scrollTo(0, top - off);
          }
        }, process.env.SELECTOR, offset);
        await new Promise((r) => setTimeout(r, settle));
      } else if (SCROLL) {
        await page.evaluate((y) => window.scrollTo(0, y), SCROLL);
        await new Promise((r) => setTimeout(r, settle));
      }

      const name = route === '/' ? 'home' : route.replace(/[\/]/g, '_').replace(/^_/, '');
      const prefix = process.env.PREFIX || 'live';
      const out = path.resolve(__dirname, `${prefix}_${name}.png`);
      await page.screenshot({ path: out, fullPage: process.env.FULL === '1' });
      console.log('wrote', out);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
