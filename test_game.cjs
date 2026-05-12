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

  await page.mouse.click(640, 380);
  await page.waitForTimeout(1200);

  await page.keyboard.down('d');
  await page.waitForTimeout(900);
  await page.keyboard.up('d');

  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(600);
  await page.keyboard.up('ArrowRight');

  await page.keyboard.down('w');
  await page.waitForTimeout(1100);
  await page.keyboard.up('w');

  await page.keyboard.down('ArrowUp');
  await page.waitForTimeout(800);
  await page.keyboard.up('ArrowUp');

  await page.waitForTimeout(1800);
  await browser.close();

  if (issues.length) {
    console.error(issues.join('\n'));
    process.exit(1);
  }

  console.log('game-smoke-ok');
})();
