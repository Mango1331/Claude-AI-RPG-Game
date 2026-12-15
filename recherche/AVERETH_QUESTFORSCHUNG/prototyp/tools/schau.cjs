// Öffnet die HTML-Datei in Chromium, sammelt Konsolenfehler und macht einen Screenshot.
const { chromium } = require('playwright')
;(async () => {
  const [,, datei, bild, scale = '1', ...aktionen] = process.argv
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: Number(scale) })
  const fehler = []; p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()) }); p.on('pageerror', e => fehler.push(String(e)))
  await p.goto('file://' + datei); await p.waitForTimeout(400)
  for (const a of aktionen) {
    const [art, wert] = a.split('=')
    if (art === 'klick') await p.getByRole('button', { name: wert }).first().click()
    if (art === 'karte') await p.locator('.karte').nth(Number(wert)).click()
    if (art === 'kartentext') await p.locator('.karte', { hasText: wert }).first().click()
    if (art === 'knopfteil') await p.locator('button', { hasText: wert }).first().click()
    if (art === 'halle') await p.selectOption('#halle', wert)
    if (art === 'warte') await p.waitForTimeout(Number(wert))
    if (art === 'saat') { await p.locator('#saat').fill(wert); await p.locator('#saat').blur() }
    if (art === 'rang') { await p.selectOption('#rang', wert) }
    // Schlankes-Brett.html (tools/bilder_schlank.sh): Auswahlfeld per id, Reiter, Abenteuerkarte, Knopf der Ereignisprobe
    if (art === 'wahl') { const [id, w] = wert.split(':'); await p.selectOption('#' + id, w) }
    if (art === 'reiter') await p.locator(`#reiter button[data-r="${wert}"]`).click()
    if (art === 'abenteuer') await p.locator('.karte.b-ABENTEUER').nth(Number(wert)).click()
    if (art === 'probe') await p.locator(`#probe button[data-probe="${wert}"]`).first().click()
  }
  await p.waitForTimeout(200)
  await p.screenshot({ path: bild, fullPage: true, ...(/\.jpe?g$/.test(bild) ? { type: 'jpeg', quality: 82 } : {}) })
  console.log(JSON.stringify({ fehler, titel: await p.title() }))
  await b.close()
})()
