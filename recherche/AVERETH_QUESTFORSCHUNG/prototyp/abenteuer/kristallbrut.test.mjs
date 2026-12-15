import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './kristallbrut.mjs'
import { planeBrett, ebenenStart } from '../brett/planer.mjs'
import { ladeBibliothek } from '../brett/simulation.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, SHELF = 'cael.moult-shelf', FENSTER = 'cael.the-low-window', ID = 'kristallbrut'
const STEIN = 'q.kristallbrut.brutstein', W1 = 'q.kristallbrut.waechter1', W2 = 'q.kristallbrut.waechter2'
const start = () => { const c = chat({ hier: H, hallen: [H], ebenen: ebenenStart() }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, teil) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...(teil ? { teil: true } : {}) }])
// Wilde Kristallkäfer der Singing Banks: gewöhnliche Engine-Begegnungen (keine q.-ID), wie sie die Jagdlogik auf die Bühne bringt.
let nr = 0
const kaeferErlegt = (n, stufe = 4) => Array.from({ length: n }, () => { const id = `wild.kristallkaefer.${++nr}`
  return [{ t: 'wesen', id, name: 'Kristallkäfer', familie: 'arthropod', gebiet: 'cael-05d', stufe, rolle: 'gegner' }, { t: 'ende', id, wie: 'getoetet', von: 'pc' }] }).flat()
const umsiedeln = c => {
  spielzug(c, [{ t: 'reise', nach: SHELF }]); spielzug(c, [{ t: 'gibt', id: STEIN, an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: FENSTER }]); spielzug(c, [{ t: 'gibt', id: STEIN, an: FENSTER }])
}

test('Atlas: Moult Shelf, Low Window, Even Edge und Gefahrgrad stimmen mit welt.json; Stufe, XP und Gold nach FORMAT §2', () => {
  const shelf = welt.orte.find(x => x.id === SHELF), fenster = welt.orte.find(x => x.id === FENSTER)
  assert.equal(shelf.name, 'Moult Shelf'); assert.equal(shelf.zeile, 'Brut der Kristallkäfer'); assert.equal(shelf.gebiet, meta.gebiet)
  assert.equal(fenster.name, 'The Low Window'); assert.equal(fenster.zeile, 'Blick in die Kristallader'); assert.equal(fenster.gebiet, 'cael-05c')
  assert.equal(welt.siedlungen.find(x => x.id === H).anker.find(a => a.name === 'Even Edge').zeile, 'Ankauf von Rohkristall')
  assert.equal(welt.landschaften.find(l => l.id === 'cael-06').leitfauna, 'Kristallkäfer am Erz')
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'Singing Banks'); assert.equal(g.gefahr, 3)
  assert.ok(meta.stufe >= 4 && meta.stufe <= 7, 'Gefahr 3 → Fenster [4,7]')
  const v = vertrag()
  for (const w of v.wege) { assert.equal(w.xp, Math.round(4 * 15 * 2) * 5); assert.ok(w.gold >= 90 && w.gold <= 180) }
  assert.equal(v.teil.xp, 300); assert.equal(v.teil.gold, v.wege.find(w => w.id === 'umgesiedelt').gold / 2)
  assert.equal(welt.monster.find(m => m.id === 'arthropod').range, 'ENGAGED')
})

// Kern v2.2 R19: Die Wächter stehen am Shelf (Ort ihres Auftritts); abgeschüttelt werden sie dort, nicht erst an der Low Window.
test('Hauptweg „umgesiedelt“: Stein aufnehmen, Wächter treten am Shelf auf und werden abgeschüttelt, an der Low Window einsetzen → 150 G / 600 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }])
  assert.equal(falten(c).dinge[STEIN].halter, SHELF)
  spielzug(c, [{ t: 'gibt', id: STEIN, an: 'pc' }])
  let s = falten(c); assert.equal(s.wesen[W1].quelle, 'engine'); assert.equal(s.wesen[W2].stufe, 4); assert.equal(s.wesen[W1].ort, SHELF)
  spielzug(c, [{ t: 'ende', id: W1, wie: 'geflohen', von: 'pc' }, { t: 'reise', nach: FENSTER }, { t: 'gibt', id: STEIN, an: FENSTER }]); heim(c)
  assert.equal(falten(c).wesen[W1].ende.wie, 'geflohen'); assert.deepEqual(abgelehnt(c), [])
  s = falten(c); assert.equal(s.gold, 150); assert.equal(s.xp, 600); assert.equal(s.vertraege[ID].ergebnis.stufe, 'umgesiedelt')
  assert.equal(s.dinge[STEIN].halter, FENSTER, 'der Stein bleibt an der Ader')
})

test('Weg „ausgedünnt“: vier Kristallkäfer der Singing Banks erlegt → 120 G / 600 XP; Töten ist nicht nötig für „umgesiedelt“', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }]); spielzug(c, kaeferErlegt(4)); heim(c)
  const s = falten(c); assert.equal(s.gold, 120); assert.equal(s.xp, 600); assert.equal(s.vertraege[ID].ergebnis.stufe, 'ausgeduennt')
  const c2 = start(); umsiedeln(c2)
  assert.deepEqual(Object.values(falten(c2).wesen).filter(w => !w.lebt), [], 'umgesiedelt ohne einen toten Käfer')
})

test('Teilstufe: nur den Brutstein nach Glassmere gebracht, ausdrücklich als Teil abgegeben → 75 G / 300 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }]); heim(c)
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'ohne Teilwunsch keine Zahlung, beide Wege sind noch offen')
  spielzug(c, [{ t: 'abgabe', id: ID, teil: true }])
  const s = falten(c); assert.equal(s.gold, 75); assert.equal(s.xp, 300); assert.equal(s.dinge[STEIN].halter, 'gilde')
})

test('Ohne Fassung; die Wahl öffnet verschiedene Folgen: „umgesiedelt“ die Singnacht, „ausgedünnt“ den Pegel von Spill House', async () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  assert.deepEqual(meta.folgt.map(f => [f.wenn.weg, f.oeffnet]), [['umgesiedelt', 'singnacht'], ['ausgeduennt', 'pegel_spill_house']])
  const bib = await ladeBibliothek()
  for (const f of meta.folgt) assert.equal(bib.find(m => m.meta.id === f.oeffnet).meta.voraussetzung.weg, f.wenn.weg)
  const nach = weg => {
    const c = start(); if (weg === 'umgesiedelt') umsiedeln(c); else { spielzug(c, [{ t: 'reise', nach: SHELF }]); spielzug(c, kaeferErlegt(4)) }
    heim(c); const s = falten(c); assert.equal(s.vertraege[ID].ergebnis.stufe, weg)
    const gesehen = new Set()
    for (let i = 0; i < 60; i++) for (const tag of [2, 3]) planeBrett({ welt, bib, kampagne: { saat: `kb${i}` }, halle: H, tag, s }).neu.forEach(v => gesehen.add(v.modul))
    return gesehen
  }
  const u = nach('umgesiedelt'), a = nach('ausgeduennt')
  assert.ok(u.has('singnacht') && !u.has('pegel_spill_house')); assert.ok(a.has('pegel_spill_house') && !a.has('singnacht'))
})

test('Fehler: ein gekaufter „Brutstein“ vom Seven-Colours-Markt bindet nicht; der echte, verkauft und zurückgekauft, bindet (ENT-440)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }])
  spielzug(c, [{ t: 'ding', id: 'haendler.glassmere.seven-colours.brutstein', name: 'Brutstein (Seven Colours)', halter: 'pc' }, { t: 'reise', nach: FENSTER }])
  assert.equal(eva(c).schritte.fenster.erfuellt, false)
  spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }, { t: 'reise', nach: H }, { t: 'gibt', id: STEIN, an: 'haendler.glassmere.even-edge' }])
  assert.equal(eva(c).schritte.stein.warum, 'Brutstein vom Moult Shelf liegt bei haendler.glassmere.even-edge')
  spielzug(c, [{ t: 'gibt', id: STEIN, an: 'pc' }, { t: 'reise', nach: FENSTER }, { t: 'gibt', id: STEIN, an: FENSTER }]); heim(c)
  assert.equal(falten(c).vertraege[ID].ergebnis.stufe, 'umgesiedelt')
})

test('Fehler: erzählte Käfer, die Brutwächter des Auftritts und Käfer vor der Annahme zählen nicht zur Population', () => {
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }]); spielzug(c, kaeferErlegt(1)); spielzug(c, [{ t: 'annahme', id: ID }])
  spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }])
  antwort(c, [{ t: 'wesen', id: 'npc.kaefer', name: 'ein riesiger Kristallkäfer', familie: 'arthropod', gebiet: 'cael-05d', stufe: 6 },
    { t: 'behauptung', text: 'Alaric zertritt ein Dutzend Käfer.' }])
  spielzug(c, [{ t: 'ende', id: W1, wie: 'getoetet', von: 'pc' }, { t: 'ende', id: W2, wie: 'getoetet', von: 'pc' }, { t: 'ende', id: 'npc.kaefer', wie: 'getoetet', von: 'pc' }])
  assert.equal(falten(c).wesen[W1].lebt, false, 'die Wächter sind am Shelf wirklich gefallen'); assert.equal(falten(c).wesen[W2].lebt, false)
  spielzug(c, kaeferErlegt(2))
  assert.equal(eva(c).schritte.jagd.warum, '2/4')
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Fehler: der Brutstein geht verloren → „umgesiedelt“ verbaut, „ausgedünnt“ bleibt offen; zu junge Käfer zählen nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }, { t: 'gibt', id: STEIN, an: 'verloren' }])
  let e = eva(c); assert.equal(e.verbaut.umgesiedelt, true); assert.equal(e.verbaut.ausgeduennt, false); assert.equal(karte(c).siegel, 'OFFEN')
  spielzug(c, [{ t: 'gibt', id: STEIN, an: 'pc' }]); assert.ok(abgelehnt(c).includes('endgueltig_verloren'))
  spielzug(c, kaeferErlegt(2, 2)); assert.equal(eva(c).schritte.jagd.warum, '0/4')
  spielzug(c, kaeferErlegt(4)); heim(c); assert.equal(falten(c).gold, 120)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt den Stein zurück, gleiche ID beim Wiederkommen', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: SHELF }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Der Brutstein ist längst zersprungen.' }], 'B')
  assert.equal(falten(neuLaden(c)).dinge[STEIN].halter, SHELF)
  bearbeite(c, i, [{ t: 'reise', nach: FENSTER }]); let s = falten(c)
  assert.equal(s.dinge[STEIN], undefined); assert.deepEqual(karte(c).schritte.map(x => x.id), ['shelf'])
  spielzug(c, [{ t: 'reise', nach: SHELF }]); s = falten(c); assert.equal(s.dinge[STEIN].name, 'Brutstein vom Moult Shelf')
})

// Kernregel 7 (v2.1): Das Einsetzen vom Shelf aus wird schon als Befehl abgelehnt (der Stein ist nicht in Alarics Hand, die Ader nicht vor Ort).
test('Fehler: falsche Reihenfolge – Stein vor der Ankunft „eingesetzt“ (abgelehnt, Regel 7) und ohne Stein angekommen zählt nicht; Abgabe am Shelf abgelehnt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: FENSTER }, { t: 'reise', nach: FENSTER }])
  assert.ok(abgelehnt(c).includes('nicht_in_der_hand')); assert.equal(falten(c).dinge[STEIN].halter, SHELF)
  let e = eva(c); assert.equal(e.schritte.fenster.erfuellt, false); assert.equal(e.bereit, false)
  spielzug(c, [{ t: 'abgabe', id: ID }]); assert.ok(abgelehnt(c).includes('keine_halle'))
  spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }, { t: 'reise', nach: 'cael-05c' }, { t: 'reise', nach: FENSTER }, { t: 'gibt', id: STEIN, an: FENSTER }])
  heim(c); spielzug(c, [{ t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 150); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})
