import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './luchslinie_folge.mjs'
import { meta as jagdhausMeta, vertrag as jagdhaus } from './luchslinie_jagdhaus.mjs'
import { meta as schaeferMeta } from './luchslinie_schaefer.mjs'

const H = meta.halle, WEIDE = 'ort.dusk-02c.kiesweide', HEIDE = 'dusk.cairn-hollow', TRIEB = 'ort.dusk-02a.neuer-trieb'
const TOBIN = 'q.luchslinie.tobin', BAERIN = 'q.luchslinie_folge.baerin'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[meta.id]) }
const abgabe = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
const xpNachFormat = (L, typ) => Math.round(L * 15 * { minor: 1.5, standard: 2, dangerous: 3, major: 5 }[typ]) * 5

test('Lohn nach FORMAT §2: L6 standard 900 XP für jeden Weg; Tumbled Grey (Gefahr 3) trägt L6', () => {
  for (const w of vertrag().wege) { assert.equal(w.xp, xpNachFormat(6, 'standard')); assert.ok(w.gold >= 90 && w.gold <= 180) }
})

test('Folge je Seite: Nur die Jagdhaus-Wege öffnen die Bärin, die Schäfer-Seite nicht', () => {
  const wege = jagdhaus().wege.map(w => w.id)
  assert.deepEqual(meta.voraussetzung.weg.filter(w => wege.includes(w)), meta.voraussetzung.weg, 'jeder geforderte Weg existiert')
  assert.deepEqual(jagdhausMeta.folgt.filter(f => f.oeffnet === meta.id).map(f => f.wenn.weg).sort(), [...meta.voraussetzung.weg].sort())
  assert.equal(schaeferMeta.folgt.some(f => f.oeffnet === meta.id), false)
})

test('Hauptweg „vertrieben“: Kiesweide, die Bärin flieht aus dem Engine-Kampf: 170/900', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }])
  assert.equal(falten(c).wesen[BAERIN].familie, 'bear')
  spielzug(c, [{ t: 'ende', id: BAERIN, wie: 'geflohen', von: 'pc' }]); abgabe(c)
  const s = falten(c); assert.equal(s.gold, 170); assert.equal(s.xp, 900)
})

test('Weg „umgestellt“: Tobin und die Herde zur Heide am Cairn Hollow, ohne Kampf: 140', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }]); abgabe(c)
  assert.equal(falten(c).gold, 140)
})

test('Weg „erlegt“: 120; wer erst umstellt und dann die Bärin tötet, bekommt den Erlegt-Lohn (TABU)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }, { t: 'reise', nach: WEIDE },
    { t: 'ende', id: BAERIN, wie: 'getoetet', von: 'pc' }])
  assert.equal(eva(c).verbaut.umgestellt, true); abgabe(c); assert.equal(falten(c).gold, 120)
})

test('Kette: Nach dem Jagdhaus-Weg bleibt Tobin derselbe; die Folge legt keinen zweiten Tobin an (kein id_vergeben – v2.2 R27)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: jagdhaus() }, { t: 'annahme', id: 'luchslinie_jagdhaus' }, { t: 'reise', nach: TRIEB }, { t: 'folgt', id: TOBIN, an: true },
    { t: 'reise', nach: WEIDE }, { t: 'folgt', id: TOBIN, an: false }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'luchslinie_jagdhaus' }])
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }, { t: 'reise', nach: WEIDE }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }])
  abgabe(c); const s = falten(c)
  assert.ok(!s.abgelehnt.some(x => x.t === 'wesen'), 'der Folge-Auftritt schafft Tobin nicht noch einmal')
  assert.equal(Object.keys(s.wesen).filter(id => id === TOBIN).length, 1); assert.ok(s.wesen[BAERIN], 'die Bärin entsteht trotzdem')
  assert.equal(s.gold, 110 + 140)
})

test('Fehler: Fremde erschlagen die Bärin – Vertreiben und Erlegen sind verbaut, Umstellen zahlt weiter', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'ende', id: BAERIN, wie: 'getoetet', von: 'fremd' }])
  const e = eva(c); assert.equal(e.verbaut.vertrieben, true); assert.equal(e.verbaut.erlegt, true); assert.equal(e.verbaut.umgestellt, false)
  spielzug(c, [{ t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }]); abgabe(c); assert.equal(falten(c).gold, 140)
})

test('Fehler: erzählte Bärin und Behauptung binden nicht; falscher Ausgang (getötet statt vertrieben) zahlt nur den Erlegt-Lohn', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }])
  antwort(c, [{ t: 'wesen', id: 'npc.baerin', name: 'Die alte Bärin', familie: 'bear' }, { t: 'behauptung', text: 'Die Bärin trollt sich für immer.' }])
  spielzug(c, [{ t: 'ende', id: 'npc.baerin', wie: 'geflohen', von: 'pc' }])
  assert.equal(eva(c).schritte.vertrieben.erfuellt, false)
  spielzug(c, [{ t: 'ende', id: BAERIN, wie: 'getoetet', von: 'pc' }])
  assert.match(eva(c).schritte.vertrieben.warum, /getötet/); abgabe(c); assert.equal(falten(c).gold, 120)
})

test('Fehler: Tobin stirbt – Umstellen unerfüllbar, Vertreiben bleibt; Swipe und Reload ändern nichts; Abgabe draußen abgelehnt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'stirbt', id: TOBIN }])
  antwort(c, []); wische(c, [{ t: 'behauptung', text: 'Tobin steht wieder auf.' }])
  const s = falten(neuLaden(c)); assert.equal(auswerten(s, s.vertraege[meta.id]).verbaut.umgestellt, true); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'OFFEN')
  spielzug(c, [{ t: 'ende', id: BAERIN, wie: 'geflohen', von: 'pc' }, { t: 'reise', nach: HEIDE }, { t: 'abgabe', id: meta.id }])
  assert.ok(falten(c).abgelehnt.some(x => x.warum === 'keine_halle')); abgabe(c); assert.equal(falten(c).gold, 170)
})
