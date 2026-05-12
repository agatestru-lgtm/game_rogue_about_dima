const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const issues = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') issues.push(`console:${msg.text()}`);
  });
  page.on('pageerror', (error) => {
    issues.push(`page:${error.message}`);
  });

  await page.goto('http://127.0.0.1:5174/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('canvas');
  await page.waitForTimeout(1500);
  await browser.close();

  if (issues.length) {
    console.error(issues.join('\n'));
    process.exit(1);
  }

  console.log('phaser-boot-ok');
})();
