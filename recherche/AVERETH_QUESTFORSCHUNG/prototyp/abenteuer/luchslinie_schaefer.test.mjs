import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, brett } from '../kern/kern.mjs'
import { meta, vertrag } from './luchslinie_schaefer.mjs'
import { vertrag as jagdhaus } from './luchslinie_jagdhaus.mjs'

const H = meta.halle, TRIEB = 'ort.dusk-02a.neuer-trieb', WEIDE = 'ort.dusk-02c.kiesweide', TOBIN = 'q.luchslinie.tobin'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = (c, id = meta.id) => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
// Engine-Luchse der Population (Gebietsjagd): erscheinen und enden in der Befehlsphase.
const luchs = (id, { gebiet = 'dusk-02a', stufe = 5, von = 'pc', wie = 'getoetet' } = {}) =>
  [{ t: 'wesen', id, name: 'Luchs', familie: 'feline', gebiet, stufe }, { t: 'ende', id, wie, von }]
const xpNachFormat = (L, typ) => Math.round(L * 15 * { minor: 1.5, standard: 2, dangerous: 3, major: 5 }[typ]) * 5

test('Lohn nach FORMAT §2: L5 standard 750 XP, Gold im Band 90–180; Gorse Crown (Gefahr 2) trägt L5', () => {
  const w = vertrag().wege[0]; assert.equal(w.xp, xpNachFormat(5, 'standard')); assert.ok(w.gold >= 90 && w.gold <= 180)
})

test('Hauptweg: Trieb, zwei Luchse in Gorse Crown, Abgabe in Waywain 130/750', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: 'town.gorse' }, { t: 'reise', nach: TRIEB }])
  assert.equal(falten(c).wesen[TOBIN].name, 'Tobin, Schäfer aus Gorse')
  spielzug(c, [...luchs('l1'), ...luchs('l2', { stufe: 6 }), { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(c); assert.equal(s.gold, 130); assert.equal(s.xp, 750)
})

test('Entscheidungspaar: Die Schäfer-Seite nimmt das Jagdhaus vom Brett; nach der Aufgabe ist die andere Seite annehmbar', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'aushang', v: jagdhaus() }, { t: 'annahme', id: meta.id }, { t: 'annahme', id: 'luchslinie_jagdhaus' }])
  let s = falten(c)
  assert.deepEqual(brett(s, H).abgenommen.map(x => [x.id, x.warum]), [['luchslinie_jagdhaus', 'schon_vergeben:lage:luchslinie:1']])
  assert.ok(s.abgelehnt.some(x => x.t === 'annahme' && x.warum === 'schon_vergeben:lage:luchslinie:1'))
  spielzug(c, [{ t: 'aufgabe', id: meta.id }, { t: 'annahme', id: 'luchslinie_jagdhaus' }])
  s = falten(c); assert.equal(s.vertraege.luchslinie_jagdhaus.status, 'aktiv')
})

test('Gemeinsame Identität: Nach Seitenwechsel bleibt Tobin derselbe (keine zweite Engine-Person, kein id_vergeben – v2.2 R27), das Geleit zahlt', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'aushang', v: jagdhaus() }, { t: 'annahme', id: meta.id }, { t: 'reise', nach: TRIEB }])
  spielzug(c, [{ t: 'aufgabe', id: meta.id }, { t: 'annahme', id: 'luchslinie_jagdhaus' }, { t: 'reise', nach: H }, { t: 'reise', nach: TRIEB }])
  let s = falten(c)
  assert.ok(!s.abgelehnt.some(x => x.t === 'wesen' && x.id === TOBIN), 'der Jagdhaus-Auftritt schafft Tobin nicht noch einmal')
  assert.ok(s.wesen['q.luchslinie_jagdhaus.luchsin'], 'die übrigen Bühnenwesen des Auftritts entstehen trotzdem')
  assert.equal(Object.keys(s.wesen).filter(id => id.endsWith('tobin')).length, 1)
  spielzug(c, [{ t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'luchslinie_jagdhaus' }])
  s = falten(c); assert.equal(s.gold, 110)
})

test('Fehler: erzählte Luchse und eine Behauptung zählen nicht; Abgabe vor dem Ziel wird abgelehnt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }])
  antwort(c, [{ t: 'wesen', id: 'n1', familie: 'feline', gebiet: 'dusk-02a', stufe: 6 }, { t: 'behauptung', text: 'Alaric erlegt beide Luchse am Kamm.' }])
  spielzug(c, [{ t: 'ende', id: 'n1', wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(c); assert.equal(s.gold, 0); assert.equal(eva(c).schritte.jagd.warum, '0/2')
  assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_bereit'))
})

test('Fehler: falsches Teilgebiet, zu junge Luchse, Fremde und Luchse vor der Annahme zählen nicht', () => {
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, ...luchs('vorher')])
  spielzug(c, [{ t: 'annahme', id: meta.id }, { t: 'reise', nach: TRIEB }, ...luchs('teeth', { gebiet: 'dusk-02b' }),
    ...luchs('jung', { stufe: 2 }), ...luchs('fremd', { von: 'fremd' })])
  assert.equal(eva(c).schritte.jagd.warum, '0/2')
  spielzug(c, [...luchs('l1'), ...luchs('l2')]); assert.equal(eva(c).bereit, true)
})

test('Fehler: Abgabe in Gorse (keine Halle) abgelehnt; Swipe, Reload und doppelte Abgabe zahlen genau einmal', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, ...luchs('l1'), ...luchs('l2'), { t: 'reise', nach: 'town.gorse' }, { t: 'abgabe', id: meta.id }])
  assert.ok(falten(c).abgelehnt.some(x => x.warum === 'keine_halle'))
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: meta.id }])
  antwort(c, []); wische(c, [{ t: 'behauptung', text: 'Tobin zahlt noch einmal.' }])
  const s = falten(neuLaden(c)); assert.equal(s.gold, 130); assert.equal(s.auszahlungen, 1)
})

test('Fehler: Edit der Jagdnachricht nimmt die Luchse zurück; die Jagd ist wieder offen', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }]); const i = spielzug(c, [...luchs('l1'), ...luchs('l2')]); antwort(c, [])
  assert.equal(eva(c).bereit, true)
  bearbeite(c, i, [{ t: 'reise', nach: 'town.gorse' }]); assert.equal(eva(c).schritte.jagd.warum, '0/2')
})
