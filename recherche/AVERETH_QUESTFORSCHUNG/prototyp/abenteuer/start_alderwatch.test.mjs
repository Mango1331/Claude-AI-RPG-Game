import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './start_alderwatch.mjs'
import { ladeWelt, ladeBibliothek, simuliere } from '../brett/simulation.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, BIRNEN = 'vale.wolf-pear', PRESSE = 'vale.the-low-press', Q = 'q.start_alderwatch'
const FAEHE = `${Q}.faehe`, KORB = `${Q}.korb`, ID = 'start_alderwatch'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
const flucht = (von = 'pc') => ({ t: 'ende', id: FAEHE, wie: 'geflohen', von })
// Köderweg: erst Wolf Pear (die Fähe tritt auf), dann der Korb von der Low Press, ablegen, die Fähe folgt ihm.
const koedern = c => {
  spielzug(c, [{ t: 'reise', nach: BIRNEN }]); spielzug(c, [{ t: 'reise', nach: PRESSE }, { t: 'gibt', id: KORB, an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: BIRNEN }, { t: 'gibt', id: KORB, an: BIRNEN }])
}

test('Atlas: Halle, Wolf Pear, The Low Press, Orchard Gate und Bell Vale stimmen mit welt.json; Stufe und XP nach Formel', () => {
  assert.equal(welt.siedlungen.find(x => x.id === H).halle, true)
  assert.equal(welt.siedlungen.find(x => x.id === H).anker.find(a => a.name === 'Orchard Gate').zeile, 'Tor zu den Krongärten')
  const birnen = welt.orte.find(x => x.id === BIRNEN), presse = welt.orte.find(x => x.id === PRESSE)
  assert.equal(birnen.name, 'Wolf Pear'); assert.equal(birnen.zeile, 'Laubwölfe in den Birnbäumen'); assert.equal(birnen.gebiet, meta.gebiet)
  assert.equal(presse.name, 'The Low Press'); assert.equal(presse.zeile, 'Fallobst der Krone'); assert.equal(presse.gebiet, meta.gebiet)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'Bell Vale'); assert.equal(g.gefahr, 2)
  assert.ok(meta.stufe >= 1 && meta.stufe <= 3, 'Gefahr 2 → Fenster [1,3]')
  for (const w of vertrag().wege) { assert.equal(w.xp, Math.round(meta.stufe * 15 * 2) * 5); assert.ok(w.gold >= 30 && w.gold <= 80) }
  assert.equal(vertrag().teil, null)
})

test('Startgarantie: höchstens 2 Gegner, Stufe 1–4, skaliert HP ≤ 45 und ATK ≤ 15, nur Nahkampf; der Planer hängt das Startmodul als erstes Brett aus', async () => {
  const gegner = vertrag().buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.rolle === 'gegner')
  assert.ok(gegner.length >= 1 && gegner.length <= meta.einstieg.maxGegner)
  for (const w of gegner) {
    const a = welt.monster.find(m => m.id === w.familie), g = w.stufe - 1
    assert.ok(w.stufe >= meta.einstieg.stufen[0] && w.stufe <= meta.einstieg.stufen[1])
    assert.ok(a.hp * (1 + 0.2 * g) <= meta.einstieg.maxHp, `${w.name} HP`); assert.ok(a.atk * (1 + 0.22 * g) <= meta.einstieg.maxAtk, `${w.name} ATK`)
    assert.equal(a.range, meta.einstieg.reichweite)
  }
  assert.ok(meta.stufe >= 1 && meta.stufe <= 4); assert.equal(meta.kampfPflicht, true)
  const bib = await ladeBibliothek()
  for (const saat of ['k0', 'k1', 'k2']) {
    const e = simuliere({ welt: ladeWelt(), bib, saat, halle: H, tage: 1 }).verlauf[0].plan.neu.find(v => v.karte.slot === 'E')
    assert.equal(e.modul, ID, `${saat}: erstes Brett von Alderwatch`)
  }
})

test('Hauptweg „fortgelockt“: Fähe gesehen, Fallobst von der Low Press ausgelegt, sie folgt ihm → 60 G / 300 XP', () => {
  const c = start(); koedern(c); spielzug(c, [flucht()]); heim(c)
  const s = falten(c); assert.equal(s.gold, 60); assert.equal(s.xp, 300); assert.equal(s.vertraege[ID].ergebnis.stufe, 'fortgelockt')
  assert.equal(s.wesen[FAEHE].lebt, true); assert.equal(s.dinge[KORB].halter, BIRNEN, 'der Korb bleibt im Obstgarten')
})

test('Weg „bezwungen“: die Fähe im Kampf erlegt → 45 G / 300 XP; „fortgelockt“ ist damit verbaut', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BIRNEN }]); spielzug(c, [{ t: 'ende', id: FAEHE, wie: 'getoetet', von: 'pc' }])
  const e = eva(c); assert.equal(e.verbaut.fortgelockt, true); assert.equal(e.weg.id, 'bezwungen')
  heim(c); const s = falten(c); assert.equal(s.gold, 45); assert.equal(s.xp, 300)
})

test('Ohne Fassung: der Vertrag ist bei jedem Aufruf identisch; Low Press und Köder erscheinen erst mit dem Auftritt der Fähe', () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  const c = start(); assert.deepEqual(karte(c).schritte.map(x => x.id), ['birnen'])
  spielzug(c, [{ t: 'reise', nach: BIRNEN }])
  assert.deepEqual(karte(c).schritte.map(x => x.id), ['birnen', 'presse', 'koeder', 'fort', 'bezwungen'])
  const s = falten(c); assert.equal(s.wesen[FAEHE].quelle, 'engine'); assert.equal(s.dinge[KORB], undefined, 'der Korb entsteht erst an der Presse')
})

test('Fehler: Birnen vom Apple Ring binden nicht; die Fähe flieht trotzdem → nur „bezwungen“ 45 G; der echte Korb danach kommt zu spät', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BIRNEN }])
  spielzug(c, [{ t: 'ding', id: 'haendler.alderwatch.apple-ring.birnen', name: 'Korb Birnen vom Apple Ring', halter: 'pc' },
    { t: 'gibt', id: 'haendler.alderwatch.apple-ring.birnen', an: BIRNEN }, flucht()])
  let e = eva(c); assert.equal(e.schritte.koeder.erfuellt, false); assert.equal(e.weg.id, 'bezwungen')
  spielzug(c, [{ t: 'reise', nach: PRESSE }, { t: 'gibt', id: KORB, an: 'pc' }, { t: 'reise', nach: BIRNEN }, { t: 'gibt', id: KORB, an: BIRNEN }])
  e = eva(c); assert.equal(e.schritte.koeder.erfuellt, true)
  assert.equal(e.schritte.fort.erfuellt, false); assert.equal(e.schritte.fort.warum, 'vor dem vorigen Schritt geschehen')
  heim(c); const s = falten(c); assert.equal(s.gold, 45); assert.equal(s.vertraege[ID].ergebnis.stufe, 'bezwungen')
})

test('Fehler: erzählte Flucht und erzählte Erfüllung zahlen nichts; ein erzählter zweiter Wolf zählt nicht', () => {
  const c = start(); koedern(c)
  antwort(c, [{ t: 'behauptung', text: 'Die Fähe schnuppert am Korb und trottet ins Erlendickicht.' }, flucht(),
    { t: 'wesen', id: `${Q}.ruede`, name: 'Laubwolf (Rüde)' }, { t: 'wesen', id: 'npc.laubwolf', name: 'ein zweiter Laubwolf', familie: 'wolf', gebiet: 'vale-09c', stufe: 2 }])
  const a = abgelehnt(c); assert.ok(a.includes('nur_befehlsphase')); assert.ok(a.includes('reservierte_identitaet'))
  assert.equal(falten(c).wesen[FAEHE].ende, null)
  spielzug(c, [{ t: 'ende', id: 'npc.laubwolf', wie: 'getoetet', von: 'pc' }])
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Fehler: Fremde erlegen die Fähe → beide Wege unmöglich, Karte UNERFÜLLBAR, keine Teilstufe', () => {
  const c = start(); koedern(c); spielzug(c, [{ t: 'ende', id: FAEHE, wie: 'getoetet', von: 'fremd' }])
  const e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.teil, null); assert.equal(karte(c).siegel, 'UNERFÜLLBAR')
  heim(c); assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(falten(c).gold, 0)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück, gleiche ID beim Wiederkommen', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: BIRNEN }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Die Birnbäume sind leer.' }], 'B')
  let s = falten(neuLaden(c)); assert.equal(s.wesen[FAEHE].lebt, true); assert.equal(s.wesen[FAEHE].ende, null)
  // Regel 10: Die Low Press ist verdeckt, bis die Fähe aufgetreten ist; nach dem Edit gibt es dort keinen Korb.
  bearbeite(c, i, [{ t: 'reise', nach: PRESSE }]); s = falten(c)
  assert.equal(s.wesen[FAEHE], undefined); assert.equal(s.dinge[KORB], undefined)
  spielzug(c, [{ t: 'reise', nach: BIRNEN }]); s = falten(c); assert.equal(s.wesen[FAEHE].stufe, 2); assert.equal(s.wesen[FAEHE].lebt, true)
  spielzug(c, [{ t: 'reise', nach: PRESSE }]); assert.equal(falten(c).dinge[KORB].halter, PRESSE)
})

test('Fehler: Abgabe in Wolf Pear wird abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BIRNEN }]); spielzug(c, [flucht(), { t: 'abgabe', id: ID }])
  assert.ok(abgelehnt(c).includes('keine_halle')); assert.equal(falten(c).gold, 0)
  heim(c); spielzug(c, [{ t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 45); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})
