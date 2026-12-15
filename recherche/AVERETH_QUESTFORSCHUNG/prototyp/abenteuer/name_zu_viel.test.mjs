import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './name_zu_viel.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ROOKERY = 'dusk.rookery', OFEN = 'dusk.blue-pitch', HOB = 'q.name_zu_viel.hob', RINDE = 'q.name_zu_viel.rinde'
const start = (fassung = 'schuld') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, { t: 'annahme', id: 'name_zu_viel' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.name_zu_viel) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const spur = c => { spielzug(c, [{ t: 'reise', nach: ROOKERY }]); return spielzug(c, [{ t: 'reise', nach: OFEN }]) }
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'name_zu_viel' }])
const folgt = { t: 'folgt', id: HOB, an: true }

test('Atlas: Rookery, Blue Pitch, Quiet Teeth und Nine Names stimmen mit welt.json; Stufe, Typ und XP nach FORMAT', () => {
  for (const id of [ROOKERY, OFEN]) assert.equal(welt.orte.find(x => x.id === id).gebiet, meta.gebiet)
  assert.equal(welt.orte.find(x => x.id === ROOKERY).zeile, 'Jagdhaus am Buchenrain'); assert.equal(welt.orte.find(x => x.id === OFEN).zeile, 'Pechöfen vor dem Forst')
  assert.equal(welt.gebiete.find(x => x.id === 'dusk-02b').name, 'The Quiet Teeth')
  assert.ok(welt.siedlungen.find(x => x.id === H).anker.some(a => a.name === 'Nine Names'))
  assert.equal(welt.gebiete.find(x => x.id === meta.gebiet).gefahr, 3); assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  for (const f of meta.fassungen) for (const w of vertrag(f).wege) assert.equal(w.xp, 750)
  assert.equal(meta.kampfPflicht, false); assert.ok(vertrag('schuld').schritte.every(s => s.frage !== 'WAHL'), 'kein Abgabequiz')
})

test('Hauptweg „Beleg“: Rookery, Blue Pitch, Namensrinde an die Nine Names → 120 G / 750 XP', () => {
  const c = start(); spur(c); spielzug(c, [{ t: 'gibt', id: RINDE, an: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 120); assert.equal(s.xp, 750); assert.equal(s.dinge[RINDE].halter, 'gilde')
})

test('Weg „Er spricht selbst“: Tobin kommt mit nach Ashbridge → 160 G; der Beleg zahlt dann nicht zusätzlich', () => {
  const c = start('bruder'); spur(c); spielzug(c, [folgt, { t: 'gibt', id: RINDE, an: 'pc' }]); heim(c); spielzug(c, [{ t: 'abgabe', id: 'name_zu_viel' }])
  const s = falten(c); assert.equal(s.gold, 160); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege.name_zu_viel.ergebnis.stufe, 'vor_den_namen')
})

test('Fassungen: Rinde und Auftritt zeigen Garet oder Tobin; Verrat verlangt die Aufgabe vor dem Mitkommen; jede Fassung ist lösbar', () => {
  const sieh = f => { const c = start(f); spur(c); const s = falten(c); return { s, c } }
  const a = sieh('schuld'), b = sieh('bruder'), v = sieh('verrat')
  assert.match(a.s.vertraege.name_zu_viel.gezeigt.ofen.fakt, /GARET LOWE/); assert.match(b.s.vertraege.name_zu_viel.gezeigt.ofen.fakt, /TOBIN LOWE/)
  assert.equal(a.s.wesen[HOB].rolle, 'zeuge'); assert.equal(v.s.wesen[HOB].rolle, 'gegner')
  assert.deepEqual(ansicht(v.s, v.s.vertraege.name_zu_viel).schritte.map(x => x.id), ['rookery', 'ofen', 'rinde', 'gestellt', 'spricht'])
  spielzug(v.c, [{ t: 'ende', id: HOB, wie: 'ergeben', von: 'pc' }, folgt]); heim(v.c); assert.equal(falten(v.c).gold, 160)
  spielzug(a.c, [folgt]); heim(a.c); assert.equal(falten(a.c).gold, 160)
})

test('Keine Abkürzung (Regel 10): Blue Pitch vor dem Jagdbuch ruft niemanden; nach der Rookery belegt die Rinde direkt, auch im Verrat ohne Kampf', () => {
  // Kern v2.1: Der Ofen ist verdeckt und zählt erst ab dem Auftritt in der Rookery. Wer die Orts-ID kennt, überspringt die Spur nicht.
  const c = start('verrat'); spielzug(c, [{ t: 'reise', nach: OFEN }, { t: 'gibt', id: RINDE, an: 'pc' }]); heim(c)
  assert.equal(falten(c).gold, 0); assert.equal(falten(c).wesen[HOB], undefined); assert.ok(abgelehnt(c).includes('kein_engine_ding'))
  assert.equal(eva(c).schritte.ofen.warum, 'noch nicht aufgedeckt')
  spur(c); spielzug(c, [{ t: 'gibt', id: RINDE, an: 'pc' }]); heim(c)
  assert.equal(falten(c).gold, 120, 'auch in der Fassung Verrat ohne Kampf')
})

test('Fehler: erzählter Doppelgänger in der Copper Kettle und Behauptung am Schalter zahlen nichts', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: ROOKERY }])
  antwort(c, [{ t: 'wesen', id: 'npc.garet_lowe', name: 'Garet Lowe' }, { t: 'behauptung', text: 'Garet lebt, er trinkt in der Copper Kettle.' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.garet_lowe', an: true }]); heim(c)
  assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(eva(c).schritte.spricht.erfuellt, false)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück, gleiche Person beim Wiederkommen', () => {
  const c = start('bruder'); const i = spur(c); antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Hob ist Garet.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen[HOB].name, 'Hob (Tobin Lowe)')
  bearbeite(c, i, [{ t: 'reise', nach: 'dusk.sheep-ford' }]); assert.equal(falten(c).wesen[HOB], undefined)
  spielzug(c, [{ t: 'reise', nach: OFEN }]); assert.equal(falten(c).wesen[HOB].name, 'Hob (Tobin Lowe)')
})

test('Fehler: gefälschte Rinde bindet nicht; verbrannte echte Rinde verbaut nur den Beleg', () => {
  const c = start(); spur(c); spielzug(c, [{ t: 'ding', id: 'kauf.rinde', name: 'eine Rinde mit eingeritztem GARET LOWE', halter: 'pc' }])
  assert.equal(eva(c).schritte.rinde.erfuellt, false)
  spielzug(c, [{ t: 'gibt', id: RINDE, an: 'verloren' }]); const e = eva(c); assert.equal(e.verbaut.beleg, true); assert.equal(e.verbaut.vor_den_namen, false)
})

test('Fehler (Verrat): ohne Aufgabe mitgeschleppt zählt nicht; getötet statt ergeben verbaut das Sprechen, der Beleg bleibt', () => {
  const c = start('verrat'); spur(c); spielzug(c, [folgt, { t: 'reise', nach: H }])
  assert.equal(eva(c).schritte.spricht.erfuellt, true); assert.equal(eva(c).bereit, false, 'der Weg verlangt „gestellt“')
  const d = start('verrat'); spur(d); spielzug(d, [{ t: 'ende', id: HOB, wie: 'getoetet', von: 'pc' }])
  const e = eva(d); assert.equal(e.verbaut.vor_den_namen, true); assert.equal(e.verbaut.beleg, false)
  spielzug(d, [{ t: 'gibt', id: RINDE, an: 'pc' }]); heim(d); assert.equal(falten(d).gold, 120)
})

test('Fehler: Abgabe in der Rookery statt in Ashbridge wird abgelehnt', () => {
  const c = start(); spur(c); spielzug(c, [{ t: 'gibt', id: RINDE, an: 'pc' }, { t: 'reise', nach: ROOKERY }, { t: 'abgabe', id: 'name_zu_viel' }])
  assert.ok(abgelehnt(c).includes('keine_halle')); assert.equal(falten(c).gold, 0)
})
