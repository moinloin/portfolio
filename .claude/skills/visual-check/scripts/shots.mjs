// Captures screenshots of the portfolio's key visual states.
// Usage: node shots.mjs <baseUrl> <prefix> [outDir]
// Writes <outDir>/<prefix>-{top,projects,about,modal}.png (outDir defaults to /tmp).
import { chromium } from 'playwright-core';

const [, , baseUrl, prefix, outDir = '/tmp'] = process.argv;
if (!baseUrl || !prefix) {
	console.error('usage: node shots.mjs <baseUrl> <prefix> [outDir]');
	process.exit(1);
}

const browser = await chromium.launch({
	channel: 'chrome',
	headless: true,
	args: ['--use-angle=swiftshader', '--hide-scrollbars']
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

// 1. Top of page: logo, bio, ASCII rock scene
await page.screenshot({ path: `${outDir}/${prefix}-top.png` });

// 2. Projects view (scroll zone between 1x and 1.5x viewport height)
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.25));
await page.waitForTimeout(1500);
await page.screenshot({ path: `${outDir}/${prefix}-projects.png` });

// 3. About view (>= 2x viewport height: shader background + content grid)
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2));
await page.waitForTimeout(2000);
await page.screenshot({ path: `${outDir}/${prefix}-about.png` });

// 4. GitHub modal: back to projects view, open the first code project
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.25));
await page.waitForTimeout(800);
await page.click('#code-list a >> nth=0');
await page.waitForTimeout(1500);
await page.screenshot({ path: `${outDir}/${prefix}-modal.png` });

await browser.close();
console.log(`done: ${outDir}/${prefix}-{top,projects,about,modal}.png`);
