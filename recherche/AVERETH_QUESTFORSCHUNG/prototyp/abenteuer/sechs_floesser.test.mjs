import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { meta, vertrag, FENSTER } from './sechs_floesser.mjs'

const H = meta.halle, REEDCROSS = 'town.reedcross', HALF_OAR = 'dusk.half-oar', REACH = 'dusk.snappers-reach', INSEL = 'ort.dusk-12b.helle-insel'
const MUTTER = 'q.sechs_floesser.mutter', TAM = 'q.sechs_floesser.tam', ODA = 'q.sechs_floesser.oda', KNOTEN = 'q.sechs_floesser.knoten'
const start = (fassung = 'tam') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, { t: 'annahme', id: meta.id }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[meta.id]) }
const heim = (c, wer = TAM) => spielzug(c, [{ t: 'folgt', id: wer, an: true }, { t: 'reise', nach: REEDCROSS }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
const spaet = { t: 'zeit', minute: FENSTER + 6 * 60 }
// Die Reach ist eine Spur vom Half Oar: verdeckt, bis der Fährmann sie zeigt (Kern v2.2 R26). Jeder Lauf fragt erst am Half Oar.
const spur = { t: 'reise', nach: HALF_OAR }
const xpNachFormat = (L, typ) => Math.round(L * 15 * { minor: 1.5, standard: 2, dangerous: 3, major: 5 }[typ]) * 5

test('Lohn nach FORMAT §2: L8 dangerous 1800 XP je Weg, Gold 200–350, Teil die Hälfte von „Heimgebracht“', () => {
  for (const f of meta.fassungen) {
    const v = vertrag(f)
    for (const w of v.wege) { assert.equal(w.xp, xpNachFormat(8, 'dangerous')); assert.ok(w.gold >= 200 && w.gold <= 350) }
    assert.equal(v.teil.gold, v.wege.find(w => w.id === 'heim').gold / 2); assert.equal(v.teil.xp, 900)
  }
})

test('Hauptweg „Heimgebracht“: spät an der Reach, die Wachzeile sagt „die Mutter ist wach“, Alaric flieht mit Tam: 260/1800; Zeit allein tötet niemanden (R27: zwei Einträge auf „reach“)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HALF_OAR }, spaet]); const i = spielzug(c, [{ t: 'reise', nach: REACH }])
  const s = falten(c); assert.equal(s.wesen[TAM].lebt, true, 'Tam lebt, obwohl das Fenster vorbei ist')
  assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.leise.unmoeglich, true)
  assert.equal(s.vertraege[meta.id].gezeigt.leise, undefined, 'keine Schlafzeile nach dem Fenster')
  assert.deepEqual(c.msgs[i].swipes[0].ereignisse.filter(e => e.t === 'buehne').map(e => e.eintrag), ['1', 'wach'], 'Fundzeile und Wachzeile, jede für sich')
  assert.match(s.vertraege[meta.id].auftritte.wach.fakt, /ist wach/); assert.match(s.vertraege[meta.id].gezeigt.reach.fakt, /Tam Holt/)
  heim(c); const t = falten(c); assert.equal(t.gold, 260); assert.equal(t.xp, 1800); assert.equal(t.vertraege[meta.id].ergebnis.stufe, 'heim')
})

test('Weg „leise“: im Fenster an der Reach, die Mutter schläft, Tam heim nach Reedcross: 320', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HALF_OAR }])
  assert.match(falten(c).vertraege[meta.id].gezeigt.half_oar.fakt, /Tam Holt/)
  const i = spielzug(c, [{ t: 'reise', nach: REACH }])
  assert.deepEqual(c.msgs[i].swipes[0].ereignisse.filter(e => e.t === 'buehne').map(e => e.nach), ['reach', 'leise'], 'im Fenster keine Wachzeile')
  heim(c); const s = falten(c); assert.equal(s.gold, 320); assert.equal(s.vertraege[meta.id].auftritte.wach, undefined, 'auch später nicht')
})

test('Wege „vertrieben“ (300) und „erlegt“ (220); ein später Kampf verbaut „leise“ (TABU), „vertrieben“ zahlt', () => {
  const lauf = (wie, spaetKampf) => { const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }])
    if (!spaetKampf) spielzug(c, [{ t: 'ende', id: MUTTER, wie, von: 'pc' }])
    spielzug(c, [{ t: 'folgt', id: TAM, an: true }, { t: 'reise', nach: REEDCROSS }])
    if (spaetKampf) spielzug(c, [{ t: 'reise', nach: REACH }, { t: 'ende', id: MUTTER, wie, von: 'pc' }])
    spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }]); return falten(c) }
  assert.equal(lauf('geflohen').gold, 300); assert.equal(lauf('getoetet').gold, 220); assert.equal(lauf('geflohen', true).gold, 300)
})

test('Fassung oda: Die Reach zeigt nur die Mutter und Odas Spur; Oda erscheint auf der hellen Insel; leise 320', () => {
  const c = start('oda'); spielzug(c, [{ t: 'reise', nach: HALF_OAR }, { t: 'reise', nach: REACH }])
  let s = falten(c); assert.ok(s.wesen[MUTTER]); assert.equal(s.wesen[ODA], undefined)
  assert.ok(ansicht(s, s.vertraege[meta.id]).schritte.some(x => x.id === 'insel'))
  spielzug(c, [{ t: 'reise', nach: INSEL }]); s = falten(c); assert.equal(s.wesen[ODA].name, 'Oda Fenn')
  heim(c, ODA); assert.equal(falten(c).gold, 320)
})

test('Fassung oda: spät, Mutter vertrieben, Oda heim: 300 – jede Fassung ist lösbar', () => {
  const c = start('oda'); spielzug(c, [spaet, spur, { t: 'reise', nach: REACH }, { t: 'ende', id: MUTTER, wie: 'geflohen', von: 'pc' }, { t: 'reise', nach: INSEL }]); heim(c, ODA)
  assert.equal(falten(c).gold, 300)
})

test('Teilstufe: Tam fällt im Kampf, der Hausknoten zahlt 130/900', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'stirbt', id: TAM }, { t: 'gibt', id: KNOTEN, an: 'pc' }])
  assert.equal(eva(c).unmoeglich, true)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }]); const s = falten(c); assert.equal(s.gold, 130); assert.equal(s.xp, 900)
})

test('Fenster (ENT-65): Das Fenster schließt nur „leise“ – ein nicht angenommener Aushang hängt weiter (ohne NUR-TEILSTUFE-Hinweis) und fällt erst mit seinem Ende, ein angenommener bleibt offen', () => {
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: { ...vertrag(), aushang: { tag: 1, bisTag: 4 } } }, spaet])
  let b = brett(falten(c), H); assert.equal(b.offen.length, 1, 'drei Wege gehen noch: kein Abnehmen wegen eines Teilfensters'); assert.deepEqual(b.abgenommen, [])
  assert.equal(b.offen[0].hinweis, undefined, 'Vollwege gehen noch (R30)')
  spielzug(c, [{ t: 'zeit', minute: 4 * 1440 + 60 }]); b = brett(falten(c), H); assert.deepEqual(b.abgenommen.map(x => x.warum), ['abgelaufen'])
  const d = start(); spielzug(d, [spur, spaet]); const e = eva(d)
  assert.deepEqual(e.verbaut, { leise: true, vertrieben: false, heim: false, erlegt: false }); assert.equal(e.unmoeglich, false)
  assert.match(e.schritte.leise.warum, /Zeitfenster/)
})

test('Fehler: erzählte Rettung und erzählter zweiter Tam binden nicht; die Flößer „gehen allein voraus“ ändert nichts', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }])
  antwort(c, [{ t: 'wesen', id: 'npc.tam', name: 'Tam Holt' }, { t: 'behauptung', text: 'Tam stakt allein voraus nach Reedcross.' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.tam', an: true }, { t: 'reise', nach: REEDCROSS }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(c); assert.equal(s.gold, 0); assert.match(auswerten(s, s.vertraege[meta.id]).schritte.heim.warum, /folgt ihm nicht/)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück', () => {
  const c = start(); spielzug(c, [spur]); const i = spielzug(c, [{ t: 'reise', nach: REACH }]); antwort(c, [], 'A')
  wische(c, [{ t: 'behauptung', text: 'Die Schlammbank ist leer, die Mutter hat Tam geholt.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen[TAM].lebt, true)
  bearbeite(c, i, [{ t: 'reise', nach: HALF_OAR }]); assert.equal(falten(c).wesen[TAM], undefined)
})

test('Fehler: Fremde erschlagen die Mutter – Vertreiben und Erlegen verbaut, „leise“ und „heim“ bleiben offen', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'ende', id: MUTTER, wie: 'getoetet', von: 'fremd' }])
  assert.deepEqual(eva(c).verbaut, { leise: false, vertrieben: true, heim: false, erlegt: true })
  heim(c); assert.equal(falten(c).gold, 320)
})

test('Fehler: Abgabe in Reedcross (keine Halle) abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'folgt', id: TAM, an: true }, { t: 'reise', nach: REEDCROSS }, { t: 'abgabe', id: meta.id }])
  assert.ok(falten(c).abgelehnt.some(x => x.warum === 'keine_halle'))
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: meta.id }])
  const s = falten(c); assert.equal(s.gold, 320); assert.equal(s.auszahlungen, 1)
})
