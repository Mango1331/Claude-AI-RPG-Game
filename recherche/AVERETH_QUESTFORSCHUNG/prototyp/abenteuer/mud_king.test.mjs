import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './mud_king.mjs'

const H = meta.halle, STERN = 'dusk.broken-stern', HALF_OAR = 'dusk.half-oar', LOCH = 'dusk.mud-king'
const KOENIG = 'q.mud_king.koenig', MUNA = 'q.mud_king.muna'
// Munas Preis bucht die Engine mit der Wahl (WAHL preis). Wer zahlen will, startet mit 40 G in der Börse: 40 − 40 + 320 = 320.
const start = (gold = 0) => { const c = chat({ hier: H, hallen: [H], gold }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[meta.id]) }
const wahl = option => ({ t: 'wahl', id: meta.id, schritt: 'handel', option })
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
const auftritte = (c, i) => c.msgs[i].swipes[0].ereignisse.filter(e => e.t === 'buehne').map(e => e.nach)
const xpNachFormat = (L, typ) => Math.round(L * 15 * { minor: 1.5, standard: 2, dangerous: 3, major: 5 }[typ]) * 5

test('Lohn nach FORMAT §2: L10 dangerous 2250 XP je Weg, Gold im Band 200–350, keine Teilstufe', () => {
  const v = vertrag()
  assert.equal(xpNachFormat(10, 'dangerous'), 2250)
  for (const w of v.wege) { assert.equal(w.xp, 2250); assert.ok(w.gold >= 200 && w.gold <= 350, w.id) }
  assert.equal(v.teil, undefined); assert.equal(meta.kampfPflicht, false, 'die Rinne ist ein Vollweg ohne AUSGANG')
  assert.ok(v.wege.some(w => w.braucht.some(id => v.schritte.find(x => x.id === id).frage === 'AUSGANG')), 'dangerous braucht einen Kampfweg')
})

test('Hauptweg „Rinne“: Half Oar, 40 G an Muna (die Engine bucht sie mit der Wahl), mit Muna durch die alte Rinne: 320/2250, netto 280; der König tritt nie auf', () => {
  const c = start(40)
  assert.deepEqual(auftritte(c, spielzug(c, [{ t: 'reise', nach: HALF_OAR }])), ['oar'])
  assert.match(falten(c).vertraege[meta.id].gezeigt.oar.fakt, /vierzig Gold/)
  assert.deepEqual(auftritte(c, spielzug(c, [wahl('zahlen')])), ['handel'])
  const z = falten(c); assert.equal(z.gold, 0, 'Munas Preis ist gezahlt'); assert.deepEqual(z.ausgaben.map(a => [a.option, a.gold]), [['zahlen', 40]])
  spielzug(c, [{ t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }])
  assert.equal(eva(c).weg.id, 'rinne')
  heim(c); const s = falten(c)
  assert.equal(s.gold, 320); assert.equal(s.xp, 2250); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'rinne')
  assert.equal(s.wesen[KOENIG], undefined, 'die Rinne braucht keinen Auftritt des Königs')
  assert.ok(s.perfBezahlt.has(`geleit:${MUNA}`))
})

test('Weg „vertrieben“: am Broken Stern den König aus der Enge treiben: 300', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: STERN }])
  assert.deepEqual(auftritte(c, i), ['stern'])
  const s0 = falten(c); assert.equal(s0.wesen[KOENIG].elite, true); assert.equal(s0.wesen[KOENIG].stufe, 10)
  assert.ok(ansicht(s0, s0.vertraege[meta.id]).schritte.some(x => x.id === 'vertrieben'), 'der Auftritt zeigt die Kampfschritte')
  spielzug(c, [{ t: 'ende', id: KOENIG, wie: 'geflohen', von: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 300); assert.equal(s.xp, 2250)
})

test('Weg „erlegt“: 260; wer am Half Oar „kämpfen“ wählt, verbaut nur die Rinne, zahlt nichts und trifft Muna nicht am Floß', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('kaempfen')])
  assert.deepEqual(eva(c).verbaut, { rinne: true, vertrieben: false, erlegt: false })
  const z = falten(c); assert.equal(z.wesen[MUNA], undefined, 'bedingter Auftritt (v2.2 R27, je Eintrag): Muna kommt nur nach „zahlen“'); assert.equal(z.ausgaben.length, 0)
  spielzug(c, [{ t: 'reise', nach: STERN }, { t: 'ende', id: KOENIG, wie: 'getoetet', von: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 260); assert.ok(s.perfBezahlt.has(`ausgang:${KOENIG}`))
})

test('Fehler: falsche Reihenfolge – Wahl vor dem Half Oar abgelehnt (kein Gold gebucht); eine frühe Reise zum Loch bindet nichts', () => {
  const c = start(40); spielzug(c, [wahl('zahlen'), { t: 'reise', nach: LOCH }, { t: 'folgt', id: MUNA, an: true }])
  const s = falten(c)
  assert.ok(s.abgelehnt.some(x => x.warum === 'wahl_noch_nicht_moeglich')); assert.equal(s.gold, 40, 'eine abgelehnte Wahl kostet nichts')
  assert.ok(s.abgelehnt.some(x => x.t === 'folgt' && x.warum === 'nicht_da'), 'Muna gibt es vor dem Handel nicht')
  assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.rinne.warum, 'noch nicht aufgedeckt', 'die Rinne zeigt erst der Handel (v2.2 R26)')
  spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }]); heim(c)
  assert.equal(falten(c).gold, 320, 'der richtige Ablauf danach zahlt voll')
})

test('Fehler: Tabu verletzt – erst gezahlt, dann den König doch erschlagen: die Rinne ist verbaut, es zahlt „erlegt“ (die 40 G an Muna sind weg)', () => {
  const c = start(40)
  spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }])
  spielzug(c, [{ t: 'reise', nach: STERN }, { t: 'ende', id: KOENIG, wie: 'getoetet', von: 'pc' }])
  const e = eva(c); assert.equal(e.verbaut.rinne, true); assert.equal(e.weg.id, 'erlegt')
  heim(c); assert.equal(falten(c).gold, 260)
})

test('Fehler: Fremde erschlagen den König – Kampfwege verbaut, die Rinne bleibt offen und zahlt 320', () => {
  const c = start(40); spielzug(c, [{ t: 'reise', nach: STERN }, { t: 'ende', id: KOENIG, wie: 'getoetet', von: 'fremd' }])
  const e = eva(c); assert.deepEqual(e.verbaut, { rinne: false, vertrieben: true, erlegt: true }); assert.equal(e.unmoeglich, false)
  assert.match(e.schritte.erlegt.warum, /von anderen bezwungen/)
  spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }]); heim(c)
  assert.equal(falten(c).gold, 320)
})

test('Fehler: Muna stirbt unterwegs – die Rinne ist unmöglich, der Vertrag bleibt über die Kampfwege offen', () => {
  const c = start(40); spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }, { t: 'stirbt', id: MUNA }])
  const e = eva(c); assert.equal(e.schritte.rinne.unmoeglich, true); assert.equal(e.verbaut.rinne, true); assert.equal(e.unmoeglich, false)
  spielzug(c, [{ t: 'reise', nach: STERN }, { t: 'ende', id: KOENIG, wie: 'geflohen', von: 'pc' }]); heim(c)
  assert.equal(falten(c).gold, 300)
})

test('Fehler: erzählter König, erzählte Muna und Behauptungen vergeben nichts', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: STERN }])
  antwort(c, [{ t: 'wesen', id: KOENIG, name: 'Der Schlammkönig' }, { t: 'wesen', id: 'npc.muna', name: 'Muna Reedgate' },
    { t: 'behauptung', text: 'Der Schlammkönig treibt tot im Wrack.' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.muna', an: true }, { t: 'reise', nach: LOCH }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(c)
  assert.ok(s.abgelehnt.some(x => x.warum === 'reservierte_identitaet'))
  assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_bereit'))
  assert.equal(s.gold, 0); assert.equal(s.wesen[KOENIG].lebt, true)
  assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.rinne.warum, 'noch nicht aufgedeckt')
})

test('Fehler: Swipe nach dem Handel und Reload ändern nichts; ein Edit des Handels entscheidet neu und gibt die 40 G zurück', () => {
  const c = start(40); spielzug(c, [{ t: 'reise', nach: HALF_OAR }]); const i = spielzug(c, [wahl('zahlen')]); antwort(c, [], 'A')
  wische(c, [{ t: 'behauptung', text: 'Muna lacht und stakt allein davon.' }], 'B')
  const r = falten(neuLaden(c)); assert.equal(r.vertraege[meta.id].wahlen.handel.option, 'zahlen'); assert.equal(r.wesen[MUNA].lebt, true); assert.equal(r.gold, 0)
  bearbeite(c, i, [wahl('kaempfen')])
  const s = falten(c); assert.equal(s.vertraege[meta.id].wahlen.handel.option, 'kaempfen'); assert.equal(s.gold, 40, 'mit dem Edit ist die Zahlung nie geschehen')
  assert.equal(s.wesen[MUNA], undefined)
  assert.equal(auswerten(s, s.vertraege[meta.id]).verbaut.rinne, true)
  spielzug(c, [wahl('zahlen')]); assert.ok(falten(c).abgelehnt.some(x => x.warum === 'schon_entschieden'))
})

test('Fehler: Abgabe am Loch (keine Halle) abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(40); spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }, { t: 'abgabe', id: meta.id }])
  assert.ok(falten(c).abgelehnt.some(x => x.warum === 'keine_halle'))
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: meta.id }])
  const s = falten(c); assert.equal(s.gold, 320); assert.equal(s.auszahlungen, 1)
  assert.ok(s.abgelehnt.some(x => x.t === 'abgabe' && x.warum === 'nicht_aktiv'))
})
