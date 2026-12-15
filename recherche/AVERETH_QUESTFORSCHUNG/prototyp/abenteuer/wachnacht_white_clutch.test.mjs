import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { meta, vertrag, NACHT_START, NACHT_ENDE } from './wachnacht_white_clutch.mjs'
import { meta as floesserMeta, vertrag as floesser } from './sechs_floesser.mjs'

const H = meta.halle, CLUTCH = 'dusk.white-clutch', REEDCROSS = 'town.reedcross'
const CORRAN = 'q.wachnacht_white_clutch.corran', NESS = 'q.wachnacht_white_clutch.ness'
const KNOTEN = 'q.wachnacht_white_clutch.gastknoten', GELEGE = 'q.wachnacht_white_clutch.gelege'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[meta.id]) }
const ankunft = c => spielzug(c, [{ t: 'reise', nach: REEDCROSS }, { t: 'zeit', minute: NACHT_START - 60 }, { t: 'reise', nach: CLUTCH }])
const wahl = option => ({ t: 'wahl', id: meta.id, schritt: 'entscheid', option })
const morgen = c => spielzug(c, [{ t: 'zeit', minute: NACHT_ENDE }, { t: 'reise', nach: REEDCROSS }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
const xpNachFormat = (L, typ) => Math.round(L * 15 * { minor: 1.5, standard: 2, dangerous: 3, major: 5 }[typ]) * 5

test('Lohn nach FORMAT §2: L5 standard 750 XP je Weg, Gold 90–180, Teil die Hälfte von „Abgewehrt“', () => {
  const v = vertrag()
  for (const w of v.wege) { assert.equal(w.xp, xpNachFormat(5, 'standard')); assert.ok(w.gold >= 90 && w.gold <= 180) }
  assert.equal(v.teil.gold, 140 / 2); assert.equal(v.teil.xp, 375)
})

test('Voraussetzung: Jeder volle Weg der Rettung öffnet die Wache, und die Rettung verweist auf sie', () => {
  const wege = floesser().wege.map(w => w.id)
  assert.deepEqual([...meta.voraussetzung.weg].sort(), [...wege].sort())
  assert.deepEqual(floesserMeta.folgt.filter(f => f.oeffnet === meta.id).map(f => f.wenn.weg).sort(), [...wege].sort())
})

test('Hauptweg „Abgewehrt“: Ankunft vor der Nacht, Abwehr gewählt, Corran flieht, Ness ergibt sich, Nacht gehalten: 140/750', () => {
  const c = start(); ankunft(c)
  let s = falten(c); assert.equal(s.dinge[KNOTEN].halter, 'pc'); assert.equal(s.dinge[GELEGE].halter, CLUTCH)
  spielzug(c, [wahl('abwehr'), { t: 'zeit', minute: NACHT_START + 120 }, { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: NESS, wie: 'ergeben', von: 'pc' }])
  morgen(c); s = falten(c); assert.equal(s.gold, 140); assert.equal(s.xp, 750); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'abgewehrt')
})

test('Weg „Gastrecht“: Der Gastknoten geht an Corran (oder an Ness), beide sitzen bis zum Morgen am Feuer: 160, kein Kampf', () => {
  const c = start(); ankunft(c); spielzug(c, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }])
  assert.equal(eva(c).schritte.knoten.erfuellt, true); morgen(c)
  const s = falten(c); assert.equal(s.gold, 160); assert.equal(s.wesen[CORRAN].ende, null); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'gastrecht')
  const d = start(); ankunft(d); spielzug(d, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: NESS }]); morgen(d)
  const t = falten(d); assert.equal(t.gold, 160); assert.equal(t.vertraege[meta.id].ergebnis.stufe, 'gastrecht_ness')
})

test('Weg „Gehalten, Blut im Ried“: Corran fällt, Ness flieht: 100', () => {
  const c = start(); ankunft(c); spielzug(c, [wahl('abwehr'), { t: 'ende', id: CORRAN, wie: 'getoetet', von: 'pc' }, { t: 'ende', id: NESS, wie: 'geflohen', von: 'pc' }])
  assert.equal(eva(c).verbaut.abgewehrt, true); morgen(c); assert.equal(falten(c).gold, 100)
})

test('Teilstufe: Diebe gestellt, aber den Posten nach Einbruch der Nacht und vor dem Morgen verlassen – 70/375 (Wachbeginn halten.ab, Kern v2.2 R24)', () => {
  const c = start(); ankunft(c)
  spielzug(c, [wahl('abwehr'), { t: 'zeit', minute: NACHT_START + 90 }, { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: NESS, wie: 'geflohen', von: 'pc' },
    { t: 'reise', nach: REEDCROSS }])
  const e = eva(c); assert.equal(e.schritte.nacht.unmoeglich, true); assert.equal(e.schritte.nacht.warum, 'Posten vor Ablauf verlassen'); assert.equal(e.unmoeglich, true)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }]); const s = falten(c); assert.equal(s.gold, 70); assert.equal(s.xp, 375)
})

test('Fehler: Gastrecht gewährt und dann gebrochen (Corran erschlagen) – alle vollen Wege verbaut, nur die Teilstufe bleibt', () => {
  const c = start(); ankunft(c); spielzug(c, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'ende', id: CORRAN, wie: 'getoetet', von: 'pc' }, { t: 'ende', id: NESS, wie: 'geflohen', von: 'pc' }])
  assert.deepEqual(eva(c).verbaut, { gastrecht: true, gastrecht_ness: true, abgewehrt: true, gehalten: true }); morgen(c); assert.equal(falten(c).gold, 70)
})

test('Fehler: Wahl vor dem Auftritt, doppelte Wahl und Wahl aus der Erzählung werden abgelehnt', () => {
  const c = start(); spielzug(c, [wahl('gast')]); ankunft(c)
  antwort(c, [wahl('abwehr')]); spielzug(c, [wahl('gast'), wahl('abwehr')])
  const s = falten(c); const w = s.abgelehnt.map(x => x.warum)
  assert.ok(w.includes('wahl_noch_nicht_moeglich')); assert.ok(w.includes('nur_befehlsphase')); assert.ok(w.includes('schon_entschieden'))
  assert.equal(s.vertraege[meta.id].wahlen.entscheid.option, 'gast')
})

test('Fehler: Erzählter Raub bewegt das Gelege nicht; ein Engine-Raub schon – Corran gibt es erst her, wenn er bezwungen ist (R20), und erst das Zurücklegen am Schrein bindet wieder', () => {
  const c = start(); ankunft(c); antwort(c, [{ t: 'gibt', id: GELEGE, an: CORRAN }, { t: 'behauptung', text: 'Zwei Eier verschwinden im Kahn.' }])
  assert.equal(falten(c).dinge[GELEGE].halter, CLUTCH)
  spielzug(c, [wahl('abwehr'), { t: 'gibt', id: GELEGE, an: CORRAN }]); assert.match(eva(c).schritte.gelege.warum, /Corran/)
  spielzug(c, [{ t: 'gibt', id: GELEGE, an: 'pc' }])
  assert.ok(falten(c).abgelehnt.some(x => x.warum === 'geber_wehrt_sich'), 'ein unbezwungener Dieb gibt das Gelege nicht her'); assert.equal(falten(c).dinge[GELEGE].halter, CORRAN)
  spielzug(c, [{ t: 'ende', id: CORRAN, wie: 'ergeben', von: 'pc' }, { t: 'gibt', id: GELEGE, an: 'pc' }])
  assert.equal(eva(c).schritte.gelege.erfuellt, false, 'in Alarics Hand ist es nicht im White Clutch')
  spielzug(c, [{ t: 'gibt', id: GELEGE, an: CLUTCH }]); assert.equal(eva(c).schritte.gelege.erfuellt, true)
  spielzug(c, [{ t: 'ende', id: NESS, wie: 'geflohen', von: 'pc' }]); morgen(c); assert.equal(falten(c).gold, 140, 'zurückgelegt und die Nacht gehalten: Abgewehrt')
})

test('Fehler: Fenster verpasst – Ankunft nach der Nacht ist unerfüllbar ohne Auftritt; der ungenommene Aushang fällt mit Grund', () => {
  const c = start(); spielzug(c, [{ t: 'zeit', minute: NACHT_ENDE + 60 }, { t: 'reise', nach: CLUTCH }])
  const s = falten(c); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'UNERFÜLLBAR'); assert.equal(s.wesen[CORRAN], undefined)
  const d = chat({ hier: H, hallen: [H] }); spielzug(d, [{ t: 'aushang', v: vertrag() }, { t: 'zeit', minute: NACHT_ENDE + 60 }])
  assert.equal(brett(falten(d), H).abgenommen[0].warum, 'fenster_geschlossen')
})

test('Fehler: Abgabe am White Clutch abgelehnt; Swipe, Reload und doppelte Abgabe zahlen einmal', () => {
  const c = start(); ankunft(c); spielzug(c, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'zeit', minute: NACHT_ENDE }, { t: 'abgabe', id: meta.id }])
  assert.ok(falten(c).abgelehnt.some(x => x.warum === 'keine_halle'))
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: meta.id }])
  antwort(c, []); wische(c, [{ t: 'behauptung', text: 'Das Mooring House zahlt doppelt.' }])
  const s = falten(neuLaden(c)); assert.equal(s.gold, 160); assert.equal(s.auszahlungen, 1)
})
