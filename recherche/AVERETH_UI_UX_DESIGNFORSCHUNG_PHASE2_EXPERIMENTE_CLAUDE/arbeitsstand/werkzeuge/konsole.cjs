const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto('file://' + process.argv[2]); await p.waitForTimeout(4000);
  console.log(JSON.stringify(errs.slice(0, 8), null, 1)); await b.close();
})();
