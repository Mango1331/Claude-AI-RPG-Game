import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './eidbrecher.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ASH = 'town.stadt_bild', BEACON = 'dusk.hollow-beacon', PFERCH = 'ort.dusk-06b.windpferch'
const HALLAM = 'q.eidbrecher.hallam', BUCH = 'q.eidbrecher.feuerbuch', GLAS = 'q.eidbrecher.glas'
const start = (fassung = 'wahr', hallen = [H]) => { const c = chat({ hier: H, hallen }); spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, { t: 'annahme', id: 'eidbrecher' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.eidbrecher) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const wahl = (schritt, option) => ({ t: 'wahl', id: 'eidbrecher', schritt, option })
const hallam = (wie, von = 'pc') => ({ t: 'ende', id: HALLAM, wie, von })
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'eidbrecher' }])
const buchHolen = [{ t: 'reise', nach: PFERCH }, { t: 'gibt', id: BUCH, an: 'pc' }]

test('Atlas: Leuchtfeuer, Gebiet und Contract Court stimmen mit welt.json; Stufe, Typ, XP und Gold nach FORMAT', () => {
  const o = welt.orte.find(x => x.id === BEACON); assert.equal(o.name, 'Hollow Beacon'); assert.equal(o.gebiet, meta.gebiet)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'Empty Signal'); assert.equal(g.gefahr, 3)
  assert.ok(welt.siedlungen.find(x => x.id === H).anker.some(a => a.name === 'Contract Court'))
  assert.ok(PFERCH.startsWith(`ort.${meta.gebiet}.`), 'organischer Ort in einem echten Gebiet')
  assert.ok(meta.stufe >= 8 && meta.stufe <= 11)
  for (const w of vertrag().wege) { assert.equal(w.xp, Math.round(9 * 15 * 3) * 5); assert.ok(w.gold >= 200 && w.gold <= 350) }
  assert.equal(vertrag().teil, undefined)
})

test('Hauptweg „Lebend vor dem Contract Court“: Hallam ergibt sich und kommt mit nach Blackgate → 320 G / 2025 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }]); spielzug(c, [hallam('ergeben'), { t: 'folgt', id: HALLAM, an: true }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 320); assert.equal(s.xp, 2025); assert.equal(s.vertraege.eidbrecher.ergebnis.stufe, 'gericht')
})

test('Weg „Garnisonsrecht“: Hallam fällt im Kampf → 220 G', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('getoetet')]); heim(c)
  const s = falten(c); assert.equal(s.gold, 220); assert.equal(s.xp, 2025)
})

test('Weg „Die Bitte gewährt“: Feuerbuch im Windpferch geholt, Bitte gewährt, Buch an den Hof → 260 G, ohne Kampf', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }]); spielzug(c, buchHolen); spielzug(c, [wahl('bitte', 'gewaehren')]); heim(c)
  const s = falten(c); assert.equal(s.gold, 260); assert.equal(s.dinge[BUCH].halter, 'gilde'); assert.equal(s.wesen[HALLAM].ende, null)
})

test('Fassungen: Das Feuerbuch zeigt je Fassung eine andere Wahrheit; beide führen zu denselben Wegen, Swipe und Reload ändern nichts', () => {
  const fakt = f => { const c = start(f); spielzug(c, [{ t: 'reise', nach: BEACON }, ...buchHolen]); antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Das Buch ist leer.' }], 'B')
    return falten(neuLaden(c)).vertraege.eidbrecher.gezeigt.pferch.fakt }
  assert.match(fakt('wahr'), /Abgelehnt/); assert.match(fakt('luege'), /Glashändler/)
  // Kern v2.2 (R19): Hallam ergibt sich am Leuchtfeuer, wo er steht; als Gefangener reist er mit zum Windpferch und nach Blackgate.
  const c = start('luege'); spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('ergeben'), { t: 'folgt', id: HALLAM, an: true }, ...buchHolen]); heim(c)
  assert.equal(falten(c).wesen[HALLAM].ort, H, 'das Gefolge reist mit'); assert.deepEqual(abgelehnt(c), [])
  assert.equal(falten(c).gold, 320, 'mit Beweis vor Gericht zahlt derselbe Weg wie ohne')
  const d = start('luege'); spielzug(d, [{ t: 'reise', nach: BEACON }, ...buchHolen, wahl('bitte', 'gewaehren')]); heim(d)
  assert.equal(falten(d).gold, 260)
})

test('Fehler (Tabu): Bestechung angenommen → jeder Weg verbaut, auch wenn Alaric Hallam danach doch abführt', () => {
  // Kern v2.2 (R20, R27): Der unbezwungene Hallam gibt nichts her; die Wahl lässt ihn die Kiste vorschieben (Bühneneintrag), dann nimmt Alaric sie.
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, wahl('handel', 'glas_nehmen'), { t: 'gibt', id: GLAS, an: 'pc' }])
  assert.equal(falten(c).dinge[GLAS].verlauf[0].auftritt, 'eidbrecher', 'die Engine legt die Kiste hin'); assert.deepEqual(abgelehnt(c), [])
  spielzug(c, [hallam('ergeben'), { t: 'folgt', id: HALLAM, an: true }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 0); assert.equal(s.dinge[GLAS].halter, 'pc')
  assert.equal(ansicht(s, s.vertraege.eidbrecher).siegel, 'UNERFÜLLBAR'); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Fehler: Edit nimmt die Bestechung samt Glas zurück (kein Orakel: die Wahl deckt nichts Verdecktes auf)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }]); const i = spielzug(c, [wahl('handel', 'glas_nehmen'), { t: 'gibt', id: GLAS, an: 'pc' }])
  assert.equal(eva(c).unmoeglich, true)
  bearbeite(c, i, [hallam('ergeben')])
  const s = falten(c); assert.equal(s.dinge[GLAS].halter, HALLAM); assert.deepEqual(s.vertraege.eidbrecher.wahlen, {}); assert.equal(eva(c).verbaut.gericht, false)
})

test('Fehler: Bitte vor dem Feuerbuch und Handel vor dem Leuchtfeuer werden abgelehnt (falsche Reihenfolge)', () => {
  const c = start(); spielzug(c, [wahl('handel', 'glas_nehmen'), { t: 'reise', nach: BEACON }, wahl('bitte', 'gewaehren')])
  assert.deepEqual(abgelehnt(c), ['wahl_noch_nicht_moeglich', 'wahl_noch_nicht_moeglich']); assert.deepEqual(falten(c).vertraege.eidbrecher.wahlen, {})
})

test('Fehler: Ein Getreuer erschlägt Hallam (fremd) → Gericht und Garnison unmöglich, das Feuerbuch bleibt ein Weg', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('getoetet', 'fremd')])
  const e = eva(c); assert.equal(e.verbaut.gericht, true); assert.equal(e.verbaut.garnison, true); assert.equal(e.verbaut.gewaehrt, false)
  spielzug(c, [...buchHolen, wahl('bitte', 'gewaehren')]); heim(c); assert.equal(falten(c).gold, 260)
})

test('Fehler: Hallam nach Ashbridge statt Blackgate gebracht → kein Gericht, Abgabe dort nicht bereit; weiter nach Blackgate zählt', () => {
  const c = start('wahr', [H, ASH]); spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('ergeben'), { t: 'folgt', id: HALLAM, an: true }, { t: 'reise', nach: ASH }, { t: 'abgabe', id: 'eidbrecher' }])
  assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(eva(c).schritte.gericht.erfuellt, false)
  heim(c); assert.equal(falten(c).gold, 320)
})

test('Fehler (Tabu): Bitte gewährt, dann Hallam erschlagen → gebrochenes Wort, kein Weg zahlt; erzählter Tod und Tat aus der Ferne bewirken nichts', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, ...buchHolen, wahl('bitte', 'gewaehren')])
  antwort(c, [{ t: 'stirbt', id: HALLAM }, { t: 'behauptung', text: 'Ein Bolzen seiner eigenen Leute trifft Hallam.' }])
  assert.equal(falten(c).wesen[HALLAM].lebt, true); assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  // Kern v2.2 (R19): Hallam sitzt am Leuchtfeuer; aus dem Windpferch erschlägt Alaric niemanden.
  spielzug(c, [hallam('getoetet')]); assert.ok(abgelehnt(c).includes('nicht_vor_ort')); assert.equal(falten(c).wesen[HALLAM].lebt, true)
  spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('getoetet')]); heim(c)
  const s = falten(c); assert.equal(s.gold, 0); assert.equal(auswerten(s, s.vertraege.eidbrecher).unmoeglich, true)
})
