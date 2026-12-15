import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './marl_watch.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, TURM = 'dusk.marl-watch'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: 'marl_watch' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.marl_watch) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const beide = (a = 'geflohen', b = 'geflohen') => [{ t: 'ende', id: 'q.marl_watch.hahn', wie: a, von: 'pc' }, { t: 'ende', id: 'q.marl_watch.henne', wie: b, von: 'pc' }]
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'marl_watch' }])

test('Atlas: Halle, Gebiet und Turm stimmen mit welt.json; Stufe passt zum Gefahrgrad; XP nach Formel', () => {
  assert.equal(welt.siedlungen.find(x => x.id === H).halle, true)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'Miller’s Run'); assert.equal(g.gefahr, 2)
  assert.equal(welt.orte.find(x => x.id === TURM).name, 'Marl Watch')
  assert.ok(meta.stufe >= 1 && meta.stufe <= 3, 'Gefahr 2 → Fenster [1,3]')
  const xp = Math.round(meta.stufe * 15 * 2) * 5
  for (const w of vertrag().wege) assert.equal(w.xp, xp); assert.equal(vertrag().teil.xp, xp / 2)
})

test('Startgarantie: höchstens 2 Gegner, Stufe 1–4, skaliert HP ≤ 45 und ATK ≤ 15, nur Nahkampf', () => {
  const gegner = vertrag().buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.rolle === 'gegner')
  assert.ok(gegner.length <= meta.einstieg.maxGegner)
  for (const w of gegner) {
    const a = welt.monster.find(m => m.id === w.familie), g = w.stufe - 1
    assert.ok(w.stufe >= 1 && w.stufe <= 4)
    assert.ok(a.hp * (1 + 0.2 * g) <= 45, `${w.name} HP`); assert.ok(a.atk * (1 + 0.22 * g) <= 15, `${w.name} ATK`)
    assert.equal(a.range, 'ENGAGED')
  }
})

test('Hauptweg: Turm, beide Krähen vertrieben, Abgabe 50 G / 450 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }]); spielzug(c, beide()); heim(c)
  const s = falten(c); assert.equal(s.gold, 50); assert.equal(s.xp, 450); assert.equal(s.vertraege.marl_watch.ergebnis.stufe, 'frei')
})

test('Weg „Siegel“: eine erlegt, eine vertrieben, Siegel aus dem Nest → 60 G, Siegel geht an die Gilde', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }])
  spielzug(c, [...beide('getoetet', 'geflohen'), { t: 'gibt', id: 'q.marl_watch.siegel', an: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 60); assert.equal(s.xp, 450); assert.equal(s.dinge['q.marl_watch.siegel'].halter, 'gilde')
})

test('Teilstufe: Ein Fuhrmann schießt die Henne vom Turm (fremd); NUR TEILSTUFE (Regel 12), das Siegel zahlt die fixierte Hälfte', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }])
  spielzug(c, [{ t: 'ende', id: 'q.marl_watch.henne', wie: 'getoetet', von: 'fremd' }, { t: 'ende', id: 'q.marl_watch.hahn', wie: 'geflohen', von: 'pc' }])
  let s = falten(c); assert.equal(ansicht(s, s.vertraege.marl_watch).siegel, 'NUR TEILSTUFE', 'Vollwege verbaut, das Siegel liegt noch im Nest')
  spielzug(c, [{ t: 'gibt', id: 'q.marl_watch.siegel', an: 'pc' }])
  s = falten(c); assert.equal(ansicht(s, s.vertraege.marl_watch).siegel, 'TEILSTUFE')
  const e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.verbaut.frei, true); assert.equal(e.verbaut.siegel, true)
  heim(c); s = falten(c); assert.equal(s.gold, 25); assert.equal(s.xp, 225)
})

test('Ohne Fassung: der Vertrag ist bei jedem Aufruf identisch; verdeckte Ziele erscheinen erst mit dem Auftritt', () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  const c = start(); let s = falten(c)
  assert.deepEqual(ansicht(s, s.vertraege.marl_watch).schritte.map(x => x.id), ['turm'])
  spielzug(c, [{ t: 'reise', nach: TURM }]); s = falten(c)
  assert.deepEqual(ansicht(s, s.vertraege.marl_watch).schritte.map(x => x.id), ['turm', 'hahn', 'henne', 'siegel'])
  assert.equal(s.wesen['q.marl_watch.hahn'].quelle, 'engine')
})

test('Fehler: erzählte Flucht und erzählte Erfüllung zahlen nichts', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }])
  antwort(c, [{ t: 'behauptung', text: 'Kreischend fliegen beide Krähen nach Osten davon.' }, { t: 'ende', id: 'q.marl_watch.hahn', wie: 'geflohen', von: 'pc' }])
  heim(c)
  const s = falten(c); assert.equal(s.gold, 0); assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  assert.equal(s.wesen['q.marl_watch.hahn'].ende, null)
})

test('Fehler: erzählte dritte Krähe zählt nicht; reservierte ID aus der Antwortphase wird abgelehnt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }])
  antwort(c, [{ t: 'wesen', id: 'npc.kraehe3', name: 'eine dritte Krähe', familie: 'raptor', gebiet: 'dusk-04a', stufe: 3 },
              { t: 'wesen', id: 'q.marl_watch.henne2', name: 'Felsenkrähe (Henne)' }])
  spielzug(c, [{ t: 'ende', id: 'npc.kraehe3', wie: 'getoetet', von: 'pc' }, { t: 'ende', id: 'q.marl_watch.hahn', wie: 'getoetet', von: 'pc' }])
  assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
  assert.equal(eva(c).schritte.henne.erfuellt, false); assert.equal(eva(c).bereit, false)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück, gleiche IDs beim Wiederkommen', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: TURM }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Der Turm ist leer, die Krähen sind fort.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.wesen['q.marl_watch.hahn'].lebt, true); assert.equal(s.wesen['q.marl_watch.henne'].ende, null)
  bearbeite(c, i, [{ t: 'reise', nach: 'dusk.whitewheel' }]); assert.equal(falten(c).wesen['q.marl_watch.hahn'], undefined)
  spielzug(c, [{ t: 'reise', nach: TURM }]); assert.equal(falten(c).wesen['q.marl_watch.hahn'].stufe, 3)
})

test('Fehler: Abgabe am Turm statt in der Halle wird abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, ...beide(), { t: 'abgabe', id: 'marl_watch' }])
  assert.ok(abgelehnt(c).includes('keine_halle')); assert.equal(falten(c).gold, 0)
  heim(c); spielzug(c, [{ t: 'abgabe', id: 'marl_watch' }])
  const s = falten(c); assert.equal(s.gold, 50); assert.equal(s.auszahlungen, 1)
})
