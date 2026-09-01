// Structural health probe: document height, scroll spacer, console errors.
// Usage: node probe.mjs <baseUrl>
// Exits non-zero if the scroll runway is wrong or the page throws errors.
import { chromium } from 'playwright-core';

const [, , baseUrl] = process.argv;
if (!baseUrl) {
	console.error('usage: node probe.mjs <baseUrl>');
	process.exit(1);
}

const browser = await chromium.launch({
	channel: 'chrome',
	headless: true,
	args: ['--use-angle=swiftshader']
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const errors = [];
page.on('console', (m) => {
	if (m.type() === 'error') errors.push(m.text());
});
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));

await page.goto(baseUrl, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

const info = await page.evaluate(() => ({
	scrollHeight: document.documentElement.scrollHeight,
	viewport: window.innerHeight,
	spacerExists: !!document.getElementById('scroll-spacer'),
	asciiEffectExists: !!document.getElementById('ascii-effect')
}));

await browser.close();

console.log(JSON.stringify({ ...info, consoleErrors: errors }, null, 1));

// Scroll choreography requires a 300vh document (see CLAUDE.md).
const ok = info.scrollHeight === info.viewport * 3 && info.spacerExists && errors.length === 0;
process.exit(ok ? 0 : 1);
