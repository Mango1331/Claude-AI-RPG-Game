import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { meta, vertrag, staette } from './zwei_fluten_bellwater.mjs'
import { staettenAus } from '../brett/planer.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, STEIN = 'ort.vale-09c.laeutstein', KRYPTA = 'vale.bellwater-crypt', UFER = 'ort.vale-09c.bellwater-ufer'
const ST = meta.staette.id, Q = 'q.zwei_fluten_bellwater', MERRIT = `${Q}.merrit`, ID = 'zwei_fluten_bellwater'
// Kern v2.1 (Regel 15): Die Einmalstätte entsteht mit dem Aushang (der Planer hängt sie als v.staetten an), nicht ab Tag 1.
const neu = () => chat({ hier: H, hallen: [H] })
const aushang = () => ({ t: 'aushang', v: { ...vertrag(), staetten: staette() } })
const start = () => { const c = neu(); spielzug(c, [aushang(), { t: 'annahme', id: ID }]); return c }
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]).siegel }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const wort = option => ({ t: 'wahl', id: ID, schritt: 'wort', option })
const feld = (f, von = 'pc') => ({ t: 'ebene.feld', ebene: ST, instanz: 1, feld: f, von })
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const ertrunkene = (wie = 'geflohen') => [1, 2].map(i => ({ t: 'ende', id: `${Q}.ertrunkener${i}`, wie, von: 'pc' }))
const atlasName = o => o.anker ? welt.siedlungen.find(s => s.id === o.anker)?.anker.find(a => a.name === o.name)?.name
  : [...welt.orte, ...welt.gebiete, ...welt.siedlungen, ...welt.dungeons].find(x => x.id === o.id)?.name
// Weg der Fährleute bis zum Setzen der Glocke. Kern v2.1 (Regel 7): Abgelegt wird nur aus Alarics Hand und vor Ort,
// darum nimmt Alaric die Glocke von Merrits Karren, bevor er sie am Ufer aufhängt.
const ersatzGesetzt = c => {
  spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('faehrleute'), { t: 'folgt', id: MERRIT, an: true }, { t: 'reise', nach: UFER }])
  spielzug(c, [{ t: 'gibt', id: `${Q}.ersatzglocke`, an: 'pc' }, { t: 'gibt', id: `${Q}.ersatzglocke`, an: UFER }])
}

test('Atlas: Bellwater Crypt ist ein Atlas-Dungeon ohne Engine-Ebenen an der Glockenfurt; Einmalstätte ohne Erneuerung; XP nach Formel', () => {
  for (const o of meta.orte.filter(o => o.quelle === 'atlas')) assert.equal(atlasName(o), o.name, o.id)
  const d = welt.dungeons.find(x => x.id === KRYPTA); assert.equal(d.inEngine, false); assert.equal(d.gebiet, meta.gebiet); assert.equal(d.zeile, 'Gewölbe flussabwärts')
  assert.ok(!welt.engineDungeons.some(e => e.name === 'Bellwater Crypt'))
  assert.deepEqual(welt.wege.find(w => w.name === 'Glockenfurt').halte, ['Alderwatch', 'Bellwater Crypt'])
  assert.equal(welt.gebiete.find(x => x.id === meta.gebiet).gefahr, 2); assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  for (const w of vertrag().wege) assert.equal(w.xp, Math.round(6 * 15 * 2) * 5)
  assert.equal(vertrag().teil.gold, 85); assert.equal(meta.staette.erneuerung, null)
  assert.deepEqual(Object.keys(staettenAus([{ meta, vertrag, staette }])), [ST], 'der Planer legt die Stätte aus dem Modul an')
  assert.equal(staette()[ST].einmal, true, 'Einmalstätte: wird nie erneuert')
})

test('Hauptweg „Ruhe für die Toten“: Wort an die Lodge, Gewölbe geräumt, Totenglocke am Schalter → 170 G / 900 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('lodge'), { t: 'reise', nach: KRYPTA }])
  spielzug(c, [feld('ertrunkene'), feld('gloeckner'), { t: 'gibt', id: `${Q}.totenglocke`, an: 'pc' }])
  assert.equal(falten(c).ebenen[ST].geraeumt.gutschrift, 'pc')
  heim(c); const s = falten(c); assert.equal(s.gold, 170); assert.equal(s.xp, 900); assert.equal(s.vertraege[ID].ergebnis.stufe, 'lodge')
  assert.equal(s.dinge[`${Q}.totenglocke`].halter, 'gilde')
})

test('Weg „Ersatzglocke“: Wort an die Fährleute, Merrit ans Ufer, Glocke gesetzt, Ertrunkene zurückgetrieben → 160 G', () => {
  const c = start(); ersatzGesetzt(c)
  assert.equal(falten(c).wesen[`${Q}.ertrunkener1`].familie, 'skeleton', 'die Ertrunkenen steigen erst, wenn die Glocke hängt')
  spielzug(c, ertrunkene()); heim(c)
  const s = falten(c); assert.equal(s.gold, 160); assert.equal(s.vertraege[ID].ergebnis.stufe, 'faehrleute')
  assert.equal(s.ebenen[ST].geraeumt, null, 'die Krypta bleibt unberührt')
})

test('Teilstufe: Merrit fällt vor dem Ufer, die Totenglocke wird geborgen → von selbst 85 G / 450 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('faehrleute'), { t: 'stirbt', id: MERRIT }])
  spielzug(c, [{ t: 'reise', nach: KRYPTA }, { t: 'gibt', id: `${Q}.totenglocke`, an: 'pc' }])
  const e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.teil.id, 'teil')
  heim(c); const s = falten(c); assert.equal(s.gold, 85); assert.equal(s.xp, 450)
})

test('Ohne Fassung, aber zwei Auftraggeber: beide stehen erst am Läutstein auf der Bühne; die Wahl verbaut den anderen Weg', () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  const c = start(); let s = falten(c); assert.deepEqual(ansicht(s, s.vertraege[ID]).schritte.map(x => x.id), ['stein'])
  spielzug(c, [{ t: 'reise', nach: STEIN }]); s = falten(c)
  assert.ok(s.wesen[`${Q}.wendel`] && s.wesen[MERRIT]); assert.equal(s.dinge[`${Q}.ersatzglocke`].halter, MERRIT)
  spielzug(c, [wort('lodge')])
  const e = eva(c); assert.equal(e.verbaut.faehrleute, true); assert.equal(e.verbaut.lodge, false)
})

test('Fehler: Wort vor dem Läutstein abgelehnt; Lodge gewählt, dann die Ersatzglocke gesetzt → zahlt nicht den Fährleutenweg', () => {
  const c = start(); spielzug(c, [wort('faehrleute')]); assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich'))
  spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('lodge'), { t: 'folgt', id: MERRIT, an: true }, { t: 'gibt', id: `${Q}.ersatzglocke`, an: 'pc' },
    { t: 'reise', nach: UFER }, { t: 'gibt', id: `${Q}.ersatzglocke`, an: UFER }, ...ertrunkene('getoetet')])
  const e = eva(c); assert.equal(e.schritte.gesetzt.erfuellt, true); assert.equal(e.bereit, false); assert.equal(e.verbaut.faehrleute, true)
  heim(c); assert.equal(falten(c).gold, 0)
})

test('Fehler: Glocke ohne Merrit gesetzt (falsche Reihenfolge) zahlt nicht; kommt Merrit danach ans Ufer, gilt die hängende Glocke ab ihrer Ankunft (Regel 8: SACHE ist ein Zustand, kein Neusetzen nötig)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }])
  spielzug(c, [wort('faehrleute'), { t: 'gibt', id: `${Q}.ersatzglocke`, an: 'pc' }, { t: 'reise', nach: UFER }, { t: 'gibt', id: `${Q}.ersatzglocke`, an: UFER }])
  assert.equal(eva(c).schritte.ufer.erfuellt, false); assert.equal(eva(c).bereit, false)
  spielzug(c, ertrunkene()); heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  spielzug(c, [{ t: 'reise', nach: STEIN }, { t: 'folgt', id: MERRIT, an: true }, { t: 'reise', nach: UFER }])
  const e = eva(c); assert.equal(e.schritte.ufer.erfuellt, true); assert.equal(e.schritte.gesetzt.erfuellt, true)
  assert.equal(e.schritte.gesetzt.at, e.schritte.ufer.at, 'die Glocke rastet mit Merrits Ankunft ein, nicht früher')
  heim(c); assert.equal(falten(c).gold, 160)
})

test('Fehler: Fremde räumen das Gewölbe vor der Annahme → der Aushang bleibt, denn der Weg der Fährleute geht noch (Regel 13); der verdeckte Schritt meldet neutral „nicht mehr erreichbar“ (R26); nach der Annahme geräumt → NUR TEILSTUFE, die Totenglocke zahlt von selbst (Regel 15)', () => {
  const a = neu(); spielzug(a, [aushang(), feld('ertrunkene', 'fremd'), feld('gloeckner', 'fremd')])
  assert.deepEqual(brett(falten(a), H).abgenommen, []); assert.ok(brett(falten(a), H).offen.some(q => q.id === ID && !q.hinweis), 'ein Vollweg geht noch: kein NUR TEILSTUFE (R30)')
  spielzug(a, [{ t: 'annahme', id: ID }]); assert.equal(falten(a).vertraege[ID].status, 'aktiv')
  // R26: Die Räumung ist ein verdeckter Schritt, der schon vor seiner Aufdeckung unmöglich ist. Er meldet das neutral, ohne seinen Text
  // zu zeigen; der Weg der Lodge gilt schon als verbaut, die Karte bleibt OFFEN (Fährleute). Am Läutstein zeigt sie den Grund.
  let e = eva(a); assert.equal(e.schritte.raeumen.unmoeglich, true); assert.equal(e.schritte.raeumen.warum, 'nicht mehr erreichbar'); assert.equal(e.verbaut.lodge, true)
  let s0 = falten(a); assert.deepEqual(ansicht(s0, s0.vertraege[ID]).schritte.map(x => x.id), ['stein']); assert.equal(siegel(a), 'OFFEN')
  spielzug(a, [{ t: 'reise', nach: STEIN }])
  e = eva(a); assert.equal(e.verbaut.lodge, true); assert.match(e.schritte.raeumen.warum, /kehrt nicht wieder/); assert.equal(e.verbaut.faehrleute, false)
  ersatzGesetzt(a); spielzug(a, ertrunkene()); heim(a); assert.equal(falten(a).gold, 160, 'fremde Räumung vor der Annahme ist kein Wortbruch Alarics')
  const b = start(); spielzug(b, [{ t: 'reise', nach: STEIN }, wort('lodge'), { t: 'reise', nach: KRYPTA }, feld('ertrunkene', 'fremd'), feld('gloeckner', 'fremd')])
  e = eva(b); assert.equal(e.verbaut.lodge, true); assert.equal(e.unmoeglich, true); assert.equal(siegel(b), 'NUR TEILSTUFE')
  spielzug(b, [{ t: 'gibt', id: `${Q}.totenglocke`, an: 'pc' }]); assert.equal(siegel(b), 'TEILSTUFE'); heim(b)
  const s = falten(b); assert.equal(s.gold, 85); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
})

test('Fehler: erzählte Ruhe und ein erzählter dritter Ertrunkener zählen nicht; Ersatzglocke in den Fluss verloren → Fährleutenweg unmöglich', () => {
  const c = start(); ersatzGesetzt(c)
  antwort(c, [{ t: 'behauptung', text: 'Die Toten sinken zurück, die Glocke schweigt.' }, { t: 'wesen', id: `${Q}.ertrunkener3`, name: 'Ertrunkener' }])
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
  const d = start(); spielzug(d, [{ t: 'reise', nach: STEIN }, wort('faehrleute'), { t: 'gibt', id: `${Q}.ersatzglocke`, an: 'verloren' }])
  assert.equal(eva(d).schritte.gesetzt.unmoeglich, true); assert.equal(eva(d).verbaut.faehrleute, true)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Läutstein nimmt beide Auftraggeber zurück', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: STEIN }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Am Stein wartet niemand.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen[MERRIT].lebt, true)
  bearbeite(c, i, [{ t: 'reise', nach: 'vale.grey-cross' }]); assert.equal(falten(c).wesen[MERRIT], undefined)
  spielzug(c, [{ t: 'reise', nach: STEIN }]); assert.equal(falten(c).dinge[`${Q}.ersatzglocke`].halter, MERRIT)
})
