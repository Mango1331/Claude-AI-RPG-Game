// Kennzahlen des Brettplaners über viele simulierte Kampagnen (für Kapitel 04 und den Prüfstand).
// Aufruf: node tools/statistik.mjs [saaten] [tage]
import { ladeWelt, ladeBibliothek, simuliere } from '../brett/simulation.mjs'

const SAATEN = Number(process.argv[2] ?? 25), TAGE = Number(process.argv[3] ?? 10)
const welt = ladeWelt(), bib = await ladeBibliothek()
const hallen = welt.siedlungen.filter(s => s.halle)
const KAMPF = q => q.rahmen !== 'raeumung' && q.karte?.kampf
let bretter = 0, groesse = 0, spanne = 0, spanneWeit = 0, modulAnteil = 0, aushaenge = 0, start = [], startOk = 0
const plaetze = {}, arten = {}, kampf = {}, mitR = { moeglich: 0, haengt: 0 }, stufen = {}
for (const h of hallen) for (let k = 0; k < SAATEN; k++) {
  const { verlauf } = simuliere({ welt, bib, saat: `stat-${k}`, halle: h.id, tage: TAGE })
  for (const e of verlauf) {
    const offen = e.offen
    bretter++; groesse += offen.length
    const st = offen.map(q => q.stufe); const sp = Math.max(...st) - Math.min(...st); spanne += sp; if (sp >= 4) spanneWeit++
    for (const q of offen) {
      aushaenge++; if (q.rahmen === 'modul') modulAnteil++
      plaetze[q.karte?.slot ?? 'F'] = (plaetze[q.karte?.slot ?? 'F'] ?? 0) + 1
      arten[q.art] = (arten[q.art] ?? 0) + 1
      const b = q.stufe <= 3 ? 'L1–3' : q.stufe <= 7 ? 'L4–7' : q.stufe <= 11 ? 'L8–11' : 'L12–14'
      stufen[b] = (stufen[b] ?? 0) + 1
    }
    const k2 = offen.filter(KAMPF).length; kampf[k2] = (kampf[k2] ?? 0) + 1
    if (['town.stadt_bild', 'town.glassmere'].includes(h.id)) { mitR.moeglich++; if (offen.some(q => q.rahmen === 'raeumung')) mitR.haengt++ }
    if (e.tag === 1) {
      const s = offen.find(q => q.karte?.slot === 'E'); start.push(!!s)
      if (s && s.stufe >= 1 && s.stufe <= 4) startOk++
    }
  }
}
const pct = (a, b) => `${(100 * a / b).toFixed(1)} %`
console.log(JSON.stringify({
  bretter, hallen: hallen.length, saaten: SAATEN, tage: TAGE,
  mittlereGroesse: (groesse / bretter).toFixed(2),
  mittlereSpanne: (spanne / bretter).toFixed(1), spanneMind4: pct(spanneWeit, bretter),
  modulAnteil: pct(modulAnteil, aushaenge),
  plaetze: Object.fromEntries(Object.entries(plaetze).map(([k, v]) => [k, pct(v, aushaenge)])),
  arten: Object.fromEntries(Object.entries(arten).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, pct(v, aushaenge)])),
  stufen: Object.fromEntries(Object.entries(stufen).map(([k, v]) => [k, pct(v, aushaenge)])),
  kampfauftraegeJeBrett: kampf,
  raeumungHaengtWoMoeglich: pct(mitR.haengt, mitR.moeglich),
  startbrettMitE_L1bis4: `${startOk}/${start.length}`
}, null, 1))
