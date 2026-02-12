import { chromium } from 'playwright';

const logs = [];
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
page.on('console', (msg) => logs.push({ type: msg.type(), text: msg.text() }));
await page.goto('http://localhost:8080', { waitUntil: 'domcontentloaded', timeout: 10000 });
await page.waitForSelector('body', { timeout: 5000 });
await page.waitForTimeout(1000);
const bodyHTML = await page.evaluate(() => document.body.innerHTML);
const hasNav = await page.evaluate(() => !!document.querySelector('nav'));
const h1Text = await page.evaluate(() => {
  const h1 = document.querySelector('h1');
  return h1 ? h1.textContent.trim() : null;
});
await browser.close();

console.log('=== REACT ROOT CHECK ===');
console.log('nav present:', hasNav);
console.log('h1 text:', JSON.stringify(h1Text));
console.log('\n=== BODY INNER HTML (first 3000 chars) ===');
console.log(bodyHTML.substring(0, 3000));
console.log('\n=== CONSOLE MESSAGES ===');
logs.forEach((l) => console.log(l.type + ':', l.text));
