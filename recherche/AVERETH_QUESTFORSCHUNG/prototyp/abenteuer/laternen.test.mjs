import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten } from '../kern/kern.mjs'
import { meta, vertrag } from './laternen.mjs'

const H = meta.halle, HUETTE = meta.orte[2].id
const start = (fassung = 'keiler') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, { t: 'annahme', id: 'laternen' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.laternen) }
const heim = c => spielzug(c, [{ t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'laternen' }])

test('Hauptweg: Hütte, Tamsin heim, Abgabe 180/900', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 180); assert.equal(s.xp, 900)
})
test('Weg „Ruhe“: Keiler vertrieben und erlegt, dann heim 210', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }])
  spielzug(c, [{ t: 'ende', id: 'q.laternen.keiler1', wie: 'getoetet', von: 'pc' }, { t: 'ende', id: 'q.laternen.keiler2', wie: 'geflohen', von: 'pc' }]); heim(c)
  assert.equal(falten(c).gold, 210)
})
test('Fassung Schlammgeist: anderer Gegner, gleiche Wege', () => {
  const c = start('schlammgeist'); spielzug(c, [{ t: 'reise', nach: HUETTE }])
  assert.ok(falten(c).wesen['q.laternen.geist'])
  spielzug(c, [{ t: 'ende', id: 'q.laternen.geist', wie: 'geflohen', von: 'pc' }]); heim(c)
  assert.equal(falten(c).gold, 210)
})
test('Teilstufe: Tamsin fällt, die Laterne zahlt die Hälfte', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }])
  spielzug(c, [{ t: 'stirbt', id: 'q.laternen.tamsin' }, { t: 'gibt', id: 'q.laternen.laterne', an: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'laternen' }])
  assert.equal(falten(c).gold, 90)
})
test('Fehler: erzählte Rettung und erzählte zweite Tamsin binden nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }])
  antwort(c, [{ t: 'wesen', id: 'npc.tamsin', name: 'Tamsin Reed' }, { t: 'behauptung', text: 'Tamsin ist in Sicherheit.' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.tamsin', an: true }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'laternen' }])
  assert.equal(falten(c).gold, 0); assert.equal(eva(c).schritte.heim.erfuellt, false)
})
test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: HUETTE }]); antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Die Hütte ist leer.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen['q.laternen.tamsin'].lebt, true)
  bearbeite(c, i, [{ t: 'reise', nach: 'dusk-08a' }]); assert.equal(falten(c).wesen['q.laternen.tamsin'], undefined)
})
test('Fehler: doppelte Abgabe zahlt einmal; Abgabe vor dem Ziel wird abgelehnt', () => {
  const c = start(); spielzug(c, [{ t: 'abgabe', id: 'laternen' }]); spielzug(c, [{ t: 'reise', nach: HUETTE }]); heim(c); spielzug(c, [{ t: 'abgabe', id: 'laternen' }])
  const s = falten(c); assert.equal(s.gold, 180); assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_bereit'))
})
// Kern v2.2: Nur Engine-Ankünfte zählen und rufen Auftritte (R18); Tamsin steht am Engine-Ort ihres Auftritts, mitnehmen kann sie nur,
// wer dort steht, und im Gefolge reist sie mit (R19).
test('Fehler (R18, R19): erzählte Ankunft an der Hütte ruft niemanden; Tamsin aus Blackgate mitnehmen → nicht_vor_ort; im Gefolge reist sie mit', () => {
  const c = start(); antwort(c, [{ t: 'reise', nach: HUETTE }], 'Am Jägersteg brennt noch Licht in der Hütte.'); spielzug(c, [], 'Ich trete ein.')
  assert.equal(falten(c).wesen['q.laternen.tamsin'], undefined); assert.equal(eva(c).schritte.huette.erfuellt, false)
  spielzug(c, [{ t: 'reise', nach: HUETTE }, { t: 'reise', nach: H }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'gibt', id: 'q.laternen.laterne', an: 'pc' }, { t: 'abgabe', id: 'laternen' }])
  let s = falten(c); assert.deepEqual(s.abgelehnt.map(x => x.warum), ['nicht_vor_ort', 'nicht_vor_ort', 'nicht_bereit'])
  assert.equal(s.wesen['q.laternen.tamsin'].ort, HUETTE); assert.equal(s.gefolge.size, 0); assert.equal(s.gold, 0)
  spielzug(c, [{ t: 'reise', nach: HUETTE }]); heim(c)
  s = falten(c); assert.equal(s.wesen['q.laternen.tamsin'].ort, H); assert.equal(s.gold, 180)
})
