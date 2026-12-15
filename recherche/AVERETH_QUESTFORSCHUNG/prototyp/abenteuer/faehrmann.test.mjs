import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './faehrmann.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, FAEHRE = 'ort.vale-10c.zungenfaehre', MASS = 'ort.vale-10a.house-of-measures', Q = 'q.faehrmann', VOSS = `${Q}.voss`
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: 'faehrmann' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.faehrmann) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const voss = (wie, von = 'pc') => ({ t: 'ende', id: VOSS, wie, von })
const urteil = option => ({ t: 'wahl', id: 'faehrmann', schritt: 'urteil', option })
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'faehrmann', ...x }])
const atlasName = o => o.anker ? welt.siedlungen.find(s => s.id === o.anker)?.anker.find(a => a.name === o.name)?.name
  : [...welt.orte, ...welt.gebiete, ...welt.siedlungen, ...welt.dungeons].find(x => x.id === o.id)?.name

test('Atlas: Crownheart, Silt Tongue, House of Measures und Flussdamm stimmen mit welt.json; Stufe passt; XP nach Formel', () => {
  for (const o of meta.orte.filter(o => o.quelle === 'atlas')) assert.equal(atlasName(o), o.name, o.id)
  const org = meta.orte.find(o => o.quelle === 'organisch'); assert.match(org.id, /^ort\.vale-10c\./)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.gefahr, 2); assert.ok(g.wege.includes('Flussdamm'))
  assert.deepEqual(welt.wege.find(w => w.name === 'Flussdamm').halte, ['Crownheart', null, 'Maltrow'])
  assert.equal(welt.siedlungen.find(x => x.id === H).anker.find(a => a.name === 'House of Measures').zeile, 'Gewichte und Pegelbriefe')
  assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  const v = vertrag(); for (const w of v.wege) assert.equal(w.xp, Math.round(7 * 15 * 2) * 5)
  assert.equal(v.teil.gold, v.wege[0].gold / 2); assert.equal(v.teil.xp, 525)
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-212')), 'Person als Ziel braucht den Kanoneintrag')
})

test('Hauptweg „Vor die Waage“: Voss ergibt sich, Urteil Gericht, Geleit zum House of Measures → 200 G / 1050 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }])
  spielzug(c, [voss('ergeben'), urteil('vor_gericht'), { t: 'folgt', id: VOSS, an: true }, { t: 'reise', nach: MASS }])
  heim(c)
  const s = falten(c); assert.equal(s.gold, 200); assert.equal(s.xp, 1050); assert.equal(s.vertraege.faehrmann.ergebnis.stufe, 'gericht')
})

test('Weg „Vergleich“: Voss ergibt sich, Urteil Vergleich, die Flutgeldkasse geht an den Schalter → 160 G', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }])
  spielzug(c, [voss('ergeben'), urteil('vergleich'), { t: 'gibt', id: `${Q}.kasse`, an: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 160); assert.equal(s.vertraege.faehrmann.ergebnis.stufe, 'vergleich')
  assert.equal(s.dinge[`${Q}.kasse`].halter, 'gilde'); assert.equal(s.wesen[VOSS].lebt, true)
})

test('Weg „Beseitigt“: Voss erschlagen → 130 G; Gericht und Vergleich sind verbaut', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('getoetet')])
  const e = eva(c); assert.equal(e.verbaut.gericht, true); assert.equal(e.verbaut.vergleich, true); assert.equal(e.weg.id, 'beseitigt')
  heim(c); assert.equal(falten(c).gold, 130)
})

test('Teilstufe: Voss flieht über den Fluss, die Kasse bleibt im Fährhaus → von selbst 100 G / 525 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('geflohen'), { t: 'gibt', id: `${Q}.kasse`, an: 'pc' }])
  assert.equal(eva(c).unmoeglich, true); heim(c)
  const s = falten(c); assert.equal(s.gold, 100); assert.equal(s.xp, 525)
})

test('Ohne Fassung: Vertrag stets gleich; Voss’ Angebot und das Urteil erscheinen erst nach seiner Kapitulation', () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }])
  let s = falten(c); assert.deepEqual(ansicht(s, s.vertraege.faehrmann).schritte.map(x => x.id), ['faehre', 'gestellt', 'erschlagen', 'kasse'])
  spielzug(c, [voss('ergeben')]); s = falten(c)
  assert.ok(s.vertraege.faehrmann.gezeigt.gestellt, 'das Angebot ist ein Bühnenauftritt')
  assert.deepEqual(ansicht(s, s.vertraege.faehrmann).schritte.map(x => x.id), ['faehre', 'gestellt', 'erschlagen', 'urteil', 'gericht', 'kasse'])
})

test('Fehler: Urteil vor der Kapitulation abgelehnt; ein zweites Urteil ändert nichts; Vergleich verbaut dann das Gericht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, urteil('vergleich')])
  assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich'))
  spielzug(c, [voss('ergeben'), urteil('vergleich'), urteil('vor_gericht')])
  assert.ok(abgelehnt(c).includes('schon_entschieden'))
  spielzug(c, [{ t: 'folgt', id: VOSS, an: true }, { t: 'reise', nach: MASS }])
  const e = eva(c); assert.equal(e.verbaut.gericht, true); assert.equal(e.schritte.gericht.erfuellt, true); assert.equal(e.bereit, false)
})

test('Fehler: erzählte Kapitulation und ein erzählter zweiter Voss binden nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }])
  antwort(c, [voss('ergeben'), { t: 'behauptung', text: 'Voss gibt auf und schwört bei der Waage.' },
              { t: 'wesen', id: 'npc.voss', name: 'Harl Voss' }, { t: 'wesen', id: `${Q}.voss2`, name: 'Harl Voss' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.voss', an: true }, { t: 'reise', nach: MASS }])
  const s = falten(c); assert.equal(s.wesen[VOSS].ende, null)
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
  assert.equal(eva(c).schritte.gericht.erfuellt, false)
})

test('Fehler: Voss stirbt auf dem Weg nach Crownheart → Gericht unmöglich; die Kasse zahlt die Teilstufe', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }])
  spielzug(c, [voss('ergeben'), urteil('vor_gericht'), { t: 'folgt', id: VOSS, an: true }, { t: 'gibt', id: `${Q}.kasse`, an: 'pc' }, { t: 'stirbt', id: VOSS }])
  const e = eva(c); assert.equal(e.schritte.gericht.unmoeglich, true); assert.equal(e.unmoeglich, true)
  heim(c); assert.equal(falten(c).gold, 100)
})

test('Fehler: Die Kronwache greift Voss zuerst (fremd) → kein Vollweg; zurückgelassener Voss zählt nicht fürs Gericht', () => {
  const a = start(); spielzug(a, [{ t: 'reise', nach: FAEHRE }, voss('ergeben', 'fremd')])
  assert.equal(eva(a).schritte.gestellt.unmoeglich, true); assert.equal(eva(a).unmoeglich, true)
  const b = start(); spielzug(b, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vor_gericht'), { t: 'reise', nach: MASS }])
  assert.equal(eva(b).schritte.gericht.erfuellt, false); assert.match(eva(b).schritte.gericht.warum, /folgt ihm nicht/)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: FAEHRE }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Die Fähre ist verlassen.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen[VOSS].lebt, true)
  bearbeite(c, i, [{ t: 'reise', nach: 'vale-10a' }]); assert.equal(falten(c).wesen[VOSS], undefined)
  spielzug(c, [{ t: 'reise', nach: FAEHRE }]); assert.equal(falten(c).dinge[`${Q}.kasse`].halter, FAEHRE)
})

test('Fehler: Abgabe an der Fähre wird abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('getoetet'), { t: 'abgabe', id: 'faehrmann' }])
  assert.ok(abgelehnt(c).includes('keine_halle'))
  heim(c); spielzug(c, [{ t: 'abgabe', id: 'faehrmann' }])
  const s = falten(c); assert.equal(s.gold, 130); assert.equal(s.auszahlungen, 1)
})
