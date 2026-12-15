import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './start_glassmere.mjs'
import { ladeWelt, ladeBibliothek, simuliere } from '../brett/simulation.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ID = 'start_glassmere', Q = 'q.start_glassmere'
const WERDER = 'ort.cael-06c.weidenwerder', STEPS = 'ort.cael-06c.lantern-steps'
const GROSS = `${Q}.dornlaeuferin`, KLEIN = `${Q}.dornlaeufer`, BUENDEL = `${Q}.rutenbuendel`
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, teil) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...(teil ? { teil: true } : {}) }])
const ende = (id, wie = 'getoetet', von = 'pc') => ({ t: 'ende', id, wie, von })
const ruten = c => spielzug(c, [{ t: 'gibt', id: BUENDEL, an: 'pc' }, { t: 'reise', nach: H }, { t: 'reise', nach: STEPS }, { t: 'gibt', id: BUENDEL, an: STEPS }])

test('Atlas: Halle, Lantern Edge, Lantern Steps und die Dornläufer stimmen mit welt.json; Stufe, XP und Gold nach FORMAT §2', () => {
  const gm = welt.siedlungen.find(x => x.id === H); assert.equal(gm.halle, true); assert.equal(gm.gebiet, meta.gebiet)
  assert.equal(gm.anker.find(a => a.name === 'Lantern Steps').zeile, 'Boote für die Ertrunkenen')
  const g = welt.gebiete.find(x => x.id === meta.gebiet)
  assert.equal(g.name, 'Lantern Edge'); assert.equal(g.gefahr, 1); assert.equal(g.familie, 'Dornläufer'); assert.equal(g.habitat, 'Hecken, lichte Haine und Weiden')
  assert.ok(meta.stufe >= 1 && meta.stufe <= 3, 'Gefahr 1 → Fenster [1,3]')
  const v = vertrag(); for (const w of v.wege) { assert.equal(w.xp, Math.round(2 * 15 * 2) * 5); assert.ok(w.gold >= 30 && w.gold <= 80) }
  assert.equal(v.teil.gold, v.wege.find(w => w.id === 'frei').gold / 2); assert.equal(v.teil.xp, 150)
})

test('Startgarantie: höchstens 2 Gegner, Stufe 1–4, skaliert HP ≤ 45 und ATK ≤ 15, nur Nahkampf; der Planer hängt ein Glassmere-Startmodul als erstes Brett aus', async () => {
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
  const kandidaten = bib.filter(m => m.meta.halle === H && (m.meta.einstieg || m.meta.art === 'einstieg')).map(m => m.meta.id)
  assert.ok(kandidaten.includes(ID))
  for (const saat of ['k0', 'k1', 'k2']) {
    const e = simuliere({ welt: ladeWelt(), bib, saat, halle: H, tage: 1 }).verlauf[0].plan.neu.find(v => v.karte.slot === 'E')
    assert.equal(e.modul, kandidaten[0], `${saat}: erstes Brett von Glassmere`)
  }
})

test('Hauptweg „Werder frei“: beide Dornläufer vertrieben oder erlegt → 50 G / 300 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }]); spielzug(c, [ende(GROSS), ende(KLEIN, 'geflohen')]); heim(c)
  const s = falten(c); assert.equal(s.gold, 50); assert.equal(s.xp, 300); assert.equal(s.vertraege[ID].ergebnis.stufe, 'frei')
  assert.equal(s.wesen[KLEIN].lebt, true)
})

test('Weg „Ruten geliefert“: Werder frei und das gebundene Bündel an die Lantern Steps → 65 G / 300 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS, 'geflohen'), ende(KLEIN, 'geflohen')]); ruten(c); heim(c)
  const s = falten(c); assert.equal(s.gold, 65); assert.equal(s.vertraege[ID].ergebnis.stufe, 'boote'); assert.equal(s.dinge[BUENDEL].halter, STEPS)
})

test('Teilstufe: nur das Bündel leise geholt, ausdrücklich als Teil abgegeben → 25 G / 150 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }]); ruten(c); heim(c)
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'ohne Teilwunsch keine Zahlung')
  spielzug(c, [{ t: 'abgabe', id: ID, teil: true }])
  const s = falten(c); assert.equal(s.gold, 25); assert.equal(s.xp, 150)
})

test('Ohne Fassung: der Vertrag ist bei jedem Aufruf gleich; Gegner und Bündel erscheinen erst am Werder', () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  const c = start(); assert.deepEqual(karte(c).schritte.map(x => x.id), ['werder'])
  spielzug(c, [{ t: 'reise', nach: WERDER }])
  assert.deepEqual(karte(c).schritte.map(x => x.id), ['werder', 'gross', 'klein', 'ruten'])
  const s = falten(c); assert.equal(s.wesen[GROSS].quelle, 'engine'); assert.equal(s.dinge[BUENDEL].halter, WERDER)
})

test('Fehler: erzählter Sieg und erzählter dritter Dornläufer zahlen nichts; Ruten vom Markt binden nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }])
  antwort(c, [{ t: 'behauptung', text: 'Alaric verjagt beide Dornläufer mit einer Fackel.' }, ende(GROSS, 'geflohen'),
    { t: 'wesen', id: 'npc.dornlaeufer', name: 'ein dritter Dornläufer', familie: 'arthropod', gebiet: 'cael-06c', stufe: 1 }])
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.equal(falten(c).wesen[GROSS].ende, null)
  spielzug(c, [{ t: 'ende', id: 'npc.dornlaeufer', wie: 'getoetet', von: 'pc' }, ende(KLEIN),
    { t: 'ding', id: 'haendler.glassmere.seven-colours.ruten', name: 'Weidenruten vom Markt', halter: 'pc' }, { t: 'reise', nach: H }, { t: 'reise', nach: STEPS },
    { t: 'gibt', id: 'haendler.glassmere.seven-colours.ruten', an: STEPS }])
  assert.equal(falten(c).dinge['haendler.glassmere.seven-colours.ruten'].halter, STEPS, 'die Marktruten liegen wirklich an den Steps (vor Ort abgelegt, R20)')
  const e = eva(c); assert.equal(e.schritte.gross.erfuellt, false); assert.equal(e.schritte.ruten.erfuellt, false)
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

// Kernregel 12 (v2.1): Sind alle Vollwege verbaut, die Teilstufe aber noch erreichbar, zeigt die Karte NUR TEILSTUFE statt UNERFÜLLBAR.
test('Fehler: Fischer erschlagen die Dornläuferin → Vollwege unmöglich, Karte NUR TEILSTUFE (Regel 12); die Ruten tragen dann ohne Teilwunsch die Teilstufe', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS, 'getoetet', 'fremd')])
  const e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.schritte.gross.warum, 'Dornläuferin wurde von anderen bezwungen')
  assert.equal(e.teilMoeglich, true); assert.equal(karte(c).siegel, 'NUR TEILSTUFE')
  ruten(c); assert.equal(karte(c).siegel, 'TEILSTUFE'); heim(c); assert.equal(falten(c).gold, 25)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück, gleiche IDs beim Wiederkommen', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: WERDER }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Der Werder ist leer.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen[GROSS].lebt, true)
  bearbeite(c, i, [{ t: 'reise', nach: STEPS }]); assert.equal(falten(c).wesen[GROSS], undefined)
  spielzug(c, [{ t: 'reise', nach: WERDER }]); assert.equal(falten(c).wesen[KLEIN].stufe, 1)
})

test('Fehler: Abgabe am Werder abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS), ende(KLEIN), { t: 'abgabe', id: ID }])
  assert.ok(abgelehnt(c).includes('keine_halle'))
  heim(c); spielzug(c, [{ t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 50); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})
