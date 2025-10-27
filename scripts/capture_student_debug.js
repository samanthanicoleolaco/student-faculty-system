const fs = require('fs');
const path = require('path');
const url = process.env.URL || 'http://127.0.0.1:8000/student';

(async () => {
  const puppeteer = require('puppeteer');
  const browser = await puppeteer.launch({ args: ['--no-sandbox','--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  const logs = [];
  page.on('console', msg => {
    const type = msg.type();
    const text = msg.text();
    logs.push({ type, text });
    console.log(`[console:${type}] ${text}`);
  });
  page.on('pageerror', err => {
    console.log('[pageerror] ' + err.toString());
    logs.push({ type: 'pageerror', text: err.toString() });
  });
  page.on('response', res => {
    if (res.status() >= 400) {
      console.log('[response] ' + res.status() + ' ' + res.url());
      logs.push({ type: 'response', status: res.status(), url: res.url() });
    }
  });

  try {
    await page.setViewport({ width: 1200, height: 900 });
    const resp = await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
    console.log('[goto] status=' + (resp && resp.status()));
    // Give some time for JS to run
    await page.waitForTimeout(1000);

    const html = await page.content();
    fs.writeFileSync(path.join(__dirname, 'student_page.html'), html, 'utf8');

    const shotPath = path.join(__dirname, 'student_screenshot.png');
    await page.screenshot({ path: shotPath, fullPage: true });
    console.log('[screenshot] saved to ' + shotPath);

    fs.writeFileSync(path.join(__dirname, 'student_console_log.json'), JSON.stringify(logs, null, 2));
    console.log('[logs] saved to student_console_log.json');
  } catch (err) {
    console.error('ERROR:', err);
  } finally {
    await browser.close();
  }
})();
