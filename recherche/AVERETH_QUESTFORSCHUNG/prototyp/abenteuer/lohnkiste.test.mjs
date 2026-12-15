import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './lohnkiste.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, HUETTE = 'dusk.quarrymens-hut', BRUCH = 'dusk.old-quarry', KISTE = 'q.lohnkiste.kiste'
const start = (fassung = 'spaeher') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, { t: 'annahme', id: 'lohnkiste' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.lohnkiste) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const spaeher = (a = 'getoetet', b = 'geflohen') => [{ t: 'ende', id: 'q.lohnkiste.spaeher1', wie: a, von: 'pc' }, { t: 'ende', id: 'q.lohnkiste.spaeher2', wie: b, von: 'pc' }]
const cade = wie => ({ t: 'ende', id: 'q.lohnkiste.cade', wie, von: 'pc' })
const nimm = { t: 'gibt', id: KISTE, an: 'pc' }
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'lohnkiste', ...x }])

test('Atlas: Hütte, Bruch, Pfad und Halle stimmen mit welt.json; Stufe passt zum Gefahrgrad; XP nach Formel', () => {
  for (const o of meta.orte) assert.equal((welt.orte.find(x => x.id === o.id) ?? welt.gebiete.find(x => x.id === o.id) ?? welt.siedlungen.find(x => x.id === o.id)).name, o.name)
  assert.ok(welt.siedlungen.find(x => x.id === H).anker.some(a => a.name === 'Flint & Bell'))
  assert.deepEqual(welt.wege.find(w => w.name === 'Alter Steinbruchpfad').halte, ['Ashbridge', 'Mossback Warrens', 'Scarp Hold'])
  assert.equal(welt.gebiete.find(x => x.id === meta.gebiet).gefahr, 3); assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  for (const f of meta.fassungen) { const v = vertrag(f); for (const w of v.wege) assert.equal(w.xp, 900); assert.equal(v.teil.xp, 450); assert.equal(v.teil.gold, 80) }
})

test('Hauptweg (Späher): Hütte, Spur zum Old Quarry, Späher erlegt und verjagt, Kiste am Schalter → 160 G / 900 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }]); spielzug(c, [{ t: 'reise', nach: BRUCH }])
  spielzug(c, [...spaeher(), nimm]); heim(c)
  const s = falten(c); assert.equal(s.gold, 160); assert.equal(s.xp, 900); assert.equal(s.dinge[KISTE].halter, 'gilde')
})

test('Weg „High Keep“ (Söldner): Cade ergibt sich, kommt mit nach Ashbridge, Kiste zurück → 180 G', () => {
  const c = start('soeldner'); spielzug(c, [{ t: 'reise', nach: HUETTE }])
  spielzug(c, [cade('ergeben'), nimm, { t: 'folgt', id: 'q.lohnkiste.cade', an: true }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 180); assert.equal(s.vertraege.lohnkiste.ergebnis.stufe, 'keep')
})

test('Weg „Pfad sicher“ (Söldner): Cade erschlagen → 160 G; oder ergeben und laufen gelassen → ebenfalls 160 G', () => {
  const a = start('soeldner'); spielzug(a, [{ t: 'reise', nach: HUETTE }, cade('getoetet'), nimm]); heim(a)
  assert.equal(falten(a).gold, 160); assert.equal(eva(a).verbaut.keep, true)
  const b = start('soeldner'); spielzug(b, [{ t: 'reise', nach: HUETTE }, cade('ergeben'), nimm]); heim(b)
  assert.equal(falten(b).gold, 160); assert.equal(falten(b).vertraege.lohnkiste.ergebnis.stufe, 'pfad')
})

test('Teilstufe: Kiste nachts aus dem Bruch geholt, Späher unbehelligt → 80 G / 450 XP; ohne die Spur der Hütte ruft der Bruch niemanden (Regel 10)', () => {
  // Regel 10 (Kern v2.1): Der Bruch ist ein verdeckter Schritt und zählt erst ab der Aufdeckung durch den Auftritt in der Hütte.
  // Wer die Orts-ID kennt und direkt hingeht, findet weder Späher noch Kiste; die frühere „Abkürzung“ gibt es nicht mehr.
  const c = start(); spielzug(c, [{ t: 'reise', nach: BRUCH }])
  let s = falten(c); assert.equal(s.wesen['q.lohnkiste.spaeher1'], undefined); assert.equal(s.dinge[KISTE], undefined)
  assert.equal(eva(c).schritte.bruch.warum, 'noch nicht aufgedeckt')
  spielzug(c, [{ t: 'reise', nach: HUETTE }]); spielzug(c, [{ t: 'reise', nach: BRUCH }])
  assert.ok(falten(c).wesen['q.lohnkiste.spaeher1'], 'nach der Spur zeigt sich der Bruch')
  spielzug(c, [nimm]); heim(c); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  spielzug(c, [{ t: 'abgabe', id: 'lohnkiste', teil: true }])
  s = falten(c); assert.equal(s.gold, 80); assert.equal(s.xp, 450)
})

test('Fassungen: Späher zeigen sich am Bruch, Söldner in der Hütte; jede ist lösbar und bleibt über Swipe und Reload gleich', () => {
  const p = start('spaeher'); spielzug(p, [{ t: 'reise', nach: HUETTE }])
  let s = falten(p); assert.equal(Object.keys(s.wesen).length, 0); assert.deepEqual(ansicht(s, s.vertraege.lohnkiste).schritte.map(x => x.id), ['huette', 'bruch'])
  const q = start('soeldner'); spielzug(q, [{ t: 'reise', nach: BRUCH }])
  assert.equal(Object.keys(falten(q).wesen).length, 0, 'in der Söldnerfassung ist der Bruch leer')
  spielzug(q, [{ t: 'reise', nach: HUETTE }]); antwort(q, [], 'A'); wische(q, [{ t: 'behauptung', text: 'Goblins! Es sind doch Goblins!' }], 'B')
  s = falten(neuLaden(q)); assert.equal(s.wesen['q.lohnkiste.cade'].vorlage, 'bandit'); assert.equal(s.dinge[KISTE].halter, HUETTE)
})

test('Fehler: erzählter Goblin in der Söldnerfassung zählt nicht; ein erzählter zweiter Cade wird abgelehnt', () => {
  const c = start('soeldner'); spielzug(c, [{ t: 'reise', nach: HUETTE }])
  antwort(c, [{ t: 'wesen', id: 'npc.goblin', name: 'Goblin', familie: 'goblin', gebiet: 'dusk-04d', stufe: 5 }, { t: 'wesen', id: 'q.lohnkiste.cade2', name: 'Cade Murrow' }])
  spielzug(c, [{ t: 'ende', id: 'npc.goblin', wie: 'getoetet', von: 'pc' }, nimm]); heim(c)
  assert.equal(falten(c).gold, 0); assert.equal(eva(c).schritte.bezwungen.erfuellt, false); assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
})

test('Fehler: Ersatzkiste vom Bell Market bindet nicht; verkaufte und zurückgekaufte echte Kiste bindet (ENT-440)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }, { t: 'reise', nach: BRUCH }, ...spaeher(), { t: 'ding', id: 'kauf.kiste', name: 'eine ähnliche Lohnkiste', halter: 'pc' }])
  assert.equal(eva(c).schritte.kiste.erfuellt, false)
  spielzug(c, [nimm, { t: 'gibt', id: KISTE, an: 'haendler.dry_scale' }]); assert.equal(eva(c).bereit, false)
  spielzug(c, [nimm]); heim(c); assert.equal(falten(c).gold, 160)
})

test('Fehler: Fremde erledigen einen Späher → Vollweg unmöglich, Siegel NUR TEILSTUFE (Regel 12), die Kiste zahlt die Teilstufe von selbst', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }, { t: 'reise', nach: BRUCH }, { t: 'ende', id: 'q.lohnkiste.spaeher1', wie: 'getoetet', von: 'fremd' },
    { t: 'ende', id: 'q.lohnkiste.spaeher2', wie: 'geflohen', von: 'pc' }])
  let s = falten(c); assert.equal(ansicht(s, s.vertraege.lohnkiste).siegel, 'NUR TEILSTUFE', 'Vollweg verbaut, die Kiste liegt noch im Bruch')
  spielzug(c, [nimm]); s = falten(c); assert.equal(ansicht(s, s.vertraege.lohnkiste).siegel, 'TEILSTUFE')
  assert.equal(eva(c).unmoeglich, true); heim(c); assert.equal(falten(c).gold, 80)
})

test('Fehler: Kiste in den Kalksee gestürzt (verloren) → unerfüllbar, keine Zahlung', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }, { t: 'reise', nach: BRUCH }, ...spaeher(), { t: 'gibt', id: KISTE, an: 'verloren' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 0); assert.equal(ansicht(s, s.vertraege.lohnkiste).siegel, 'UNERFÜLLBAR')
  assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Fehler: Edit vor dem Auftritt nimmt die Söldner zurück; Wiederkommen erzeugt dieselben IDs; getötet statt ergeben verbaut „High Keep“', () => {
  const c = start('soeldner'); const i = spielzug(c, [{ t: 'reise', nach: HUETTE }])
  bearbeite(c, i, [{ t: 'reise', nach: 'dusk.burnt-orchards' }]); assert.equal(falten(c).wesen['q.lohnkiste.cade'], undefined)
  spielzug(c, [{ t: 'reise', nach: HUETTE }, cade('getoetet')])
  const e = eva(c); assert.equal(e.verbaut.keep, true); assert.equal(e.verbaut.pfad, false)
})
