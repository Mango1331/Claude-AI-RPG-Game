import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './pegel_spill_house.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ID = 'pegel_spill_house', Q = 'q.pegel_spill_house'
const SPILL = 'cael.spill-house', MOON = 'cael.false-moon', LIP = 'cael.singing-lip', AKADEMIE = 'ort.cael-06c.blue-academy'
const WART = `${Q}.pegelwart`, STUDENTIN = `${Q}.studentin`, MUTTER = `${Q}.brutmutter`
const BRIEF = `${Q}.schuerfbrief`, GALLERT = `${Q}.brutgallert`, BUCH = `${Q}.pegelbuch`
const start = (f = 'grabung') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(f) }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
const ergebnis = c => falten(c).vertraege[ID].ergebnis
const alleOrte = c => { spielzug(c, [{ t: 'reise', nach: SPILL }]); spielzug(c, [{ t: 'reise', nach: MOON }]); spielzug(c, [{ t: 'reise', nach: LIP }]) }

test('Atlas: Spill House, False Moon, Singing Lip, Singing Seam und Blue Academy stimmen mit welt.json; Stufe und XP nach FORMAT §2', () => {
  assert.equal(welt.orte.find(x => x.id === SPILL).zeile, 'Blaue Mäntel am Pegel')
  assert.equal(welt.orte.find(x => x.id === MOON).zeile, 'Schleime in Spiegelpfützen')
  assert.equal(welt.orte.find(x => x.id === LIP).name, 'Singing Lip')
  for (const id of [SPILL, MOON, LIP]) assert.equal(welt.orte.find(x => x.id === id).gebiet, meta.gebiet)
  const seam = welt.dungeons.find(x => x.id === 'cael.singing-seam'); assert.equal(seam.zeile, 'Singender Aufschluss'); assert.equal(seam.inEngine, false)
  assert.equal(welt.siedlungen.find(x => x.id === H).anker.find(a => a.name === 'Blue Academy').zeile, 'Hof der offenen Vorlesung')
  assert.equal(welt.siedlungen.find(x => x.id === 'town.spillwell').anker.find(a => a.name === 'Blue Rod').zeile, 'Quellhöhe und Schürfbriefe')
  assert.equal(welt.landschaften.find(l => l.id === 'cael-05').zeile, 'Die Akademie vergibt Schürftage nach Quellhöhe.')
  assert.equal(welt.gebiete.find(x => x.id === meta.gebiet).gefahr, 3); assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  for (const f of meta.fassungen) for (const w of vertrag(f).wege) { assert.equal(w.xp, Math.round(5 * 15 * 2) * 5); assert.ok(w.gold >= 90 && w.gold <= 180) }
})

test('Hauptweg (Fassung „grabung“): Graben am Singing Lip, die Studentin folgt vor den Proktor → „Ursache abgestellt“ 150 G / 750 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: LIP }])
  const s0 = falten(c); assert.equal(s0.wesen[STUDENTIN].rolle, 'zeuge'); assert.equal(s0.dinge[BRIEF].halter, STUDENTIN)
  spielzug(c, [{ t: 'folgt', id: STUDENTIN, an: true }, { t: 'reise', nach: AKADEMIE }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 150); assert.equal(s.xp, 750); assert.equal(ergebnis(c).stufe, 'abhilfe')
})

test('Weg „Beleg“ (Fassung „grabung“): nur der gefälschte Schürfbrief am Schalter → 110 G / 750 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: LIP }, { t: 'gibt', id: BRIEF, an: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 110); assert.equal(s.xp, 750); assert.equal(s.dinge[BRIEF].halter, 'gilde')
})

test('Fassung „brut“: Brutmutter im Zulauf; vertrieben → 150 G, oder nur der Brutgallert → 110 G', () => {
  const c = start('brut'); spielzug(c, [{ t: 'reise', nach: MOON }])
  assert.equal(falten(c).wesen[MUTTER].familie, 'slime')
  spielzug(c, [{ t: 'ende', id: MUTTER, wie: 'geflohen', von: 'pc' }]); heim(c); assert.equal(falten(c).gold, 150)
  const c2 = start('brut'); spielzug(c2, [{ t: 'reise', nach: MOON }, { t: 'gibt', id: GALLERT, an: 'pc' }]); heim(c2)
  assert.equal(falten(c2).gold, 110); assert.equal(ergebnis(c2).stufe, 'beleg')
})

test('Fassung „pegel“: frische Kerben im Spill House; der Pegelwart vor dem Proktor → 150 G, oder das zweite Pegelbuch → 110 G', () => {
  const c = start('pegel'); spielzug(c, [{ t: 'reise', nach: SPILL }])
  assert.equal(falten(c).dinge[BUCH].halter, WART)
  spielzug(c, [{ t: 'folgt', id: WART, an: true }, { t: 'reise', nach: AKADEMIE }]); heim(c); assert.equal(falten(c).gold, 150)
  const c2 = start('pegel'); spielzug(c2, [{ t: 'reise', nach: SPILL }, { t: 'gibt', id: BUCH, an: 'pc' }]); heim(c2)
  assert.equal(falten(c2).gold, 110)
})

test('Jede Fassung: nur der wahre Ort bringt Täter und Beleg auf die Bühne, die anderen widerlegen; die Karte verrät die Wahrheit nicht', () => {
  const erwartet = { grabung: [STUDENTIN, BRIEF], brut: [MUTTER, GALLERT], pegel: [BUCH] }
  for (const f of meta.fassungen) {
    const c = start(f); assert.deepEqual(karte(c).wege.map(w => [w.id, w.name, w.gold]), karte(start('grabung')).wege.map(w => [w.id, w.name, w.gold]))
    assert.deepEqual(karte(c).schritte.map(x => x.id), ['latte', 'pfuetzen', 'ufer'])
    alleOrte(c); const s = falten(c)
    const ids = [...Object.keys(s.wesen), ...Object.keys(s.dinge)].filter(x => x !== WART).sort()
    assert.deepEqual(ids, [...erwartet[f]].sort(), f)
    assert.equal(s.wesen[WART].lebt, true, 'der Pegelwart steht in jeder Fassung im Spill House')
    assert.deepEqual(s.vertraege[ID].buehne.filter(b => b.zeigt.length).map(b => b.nach), [{ grabung: 'ufer', brut: 'pfuetzen', pegel: 'latte' }[f]])
    assert.deepEqual(karte(c).schritte.map(x => x.id), ['latte', 'pfuetzen', 'ufer', 'abhilfe', 'beleg'])
  }
})

test('Fehler: falscher Verdacht zahlt nichts – in „grabung“ den Pegelwart vor den Proktor; erzählte Täterin und Behauptung binden nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SPILL }])
  spielzug(c, [{ t: 'folgt', id: WART, an: true }, { t: 'reise', nach: AKADEMIE }])
  antwort(c, [{ t: 'behauptung', text: 'Kein Zweifel, es waren die Studenten!' }, { t: 'wesen', id: 'npc.studentin', name: 'Lio Marsh' },
    { t: 'wesen', id: STUDENTIN, name: 'Lio Marsh' }])
  assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
  spielzug(c, [{ t: 'folgt', id: 'npc.studentin', an: true }, { t: 'reise', nach: LIP }, { t: 'reise', nach: AKADEMIE }])
  const e = eva(c); assert.equal(e.schritte.abhilfe.erfuellt, false); assert.equal(e.schritte.abhilfe.warum, 'Lio Marsh, Studentin der Blue Academy folgt ihm nicht')
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Fehler: Swipe und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück, die Fassung bleibt beim Wiederkommen dieselbe', () => {
  const c = start('brut'); const i = spielzug(c, [{ t: 'reise', nach: MOON }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Bei False Moon ist nichts, die Studenten sind schuld.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen[MUTTER].lebt, true)
  bearbeite(c, i, [{ t: 'reise', nach: LIP }]); let s = falten(c)
  assert.equal(s.wesen[MUTTER], undefined); assert.equal(s.wesen[STUDENTIN], undefined, 'Edit würfelt die Fassung nicht neu')
  spielzug(c, [{ t: 'reise', nach: MOON }]); s = falten(c); assert.equal(s.wesen[MUTTER].stufe, 6)
})

test('Fehler: Fremde vertreiben die Brutmutter → „Ursache abgestellt“ unmöglich, der Beleg zahlt noch; Beleg verloren → UNERFÜLLBAR', () => {
  const c = start('brut'); spielzug(c, [{ t: 'reise', nach: MOON }, { t: 'ende', id: MUTTER, wie: 'geflohen', von: 'fremd' }])
  let e = eva(c); assert.equal(e.verbaut.abhilfe, true); assert.equal(e.verbaut.beleg, false)
  assert.equal(e.schritte.abhilfe.warum, 'Brutmutter der Spiegelpfützen wurde von anderen bezwungen')
  spielzug(c, [{ t: 'gibt', id: GALLERT, an: 'verloren' }])
  e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(karte(c).siegel, 'UNERFÜLLBAR')
  heim(c); assert.equal(falten(c).gold, 0)
})

test('Fehler: die Studentin stirbt → Proktorweg unmöglich, der Schürfbrief zahlt; Abgabe außerhalb der Halle und doppelt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: LIP }, { t: 'gibt', id: BRIEF, an: 'pc' }, { t: 'stirbt', id: STUDENTIN }])
  const e = eva(c); assert.equal(e.verbaut.abhilfe, true); assert.equal(e.schritte.abhilfe.warum, 'Lio Marsh, Studentin der Blue Academy ist tot')
  spielzug(c, [{ t: 'abgabe', id: ID }]); assert.ok(abgelehnt(c).includes('keine_halle'))
  heim(c); spielzug(c, [{ t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 110); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})
