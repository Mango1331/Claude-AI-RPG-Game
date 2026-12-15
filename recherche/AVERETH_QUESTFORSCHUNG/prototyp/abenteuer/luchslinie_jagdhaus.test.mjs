import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './luchslinie_jagdhaus.mjs'

const H = meta.halle, TRIEB = 'ort.dusk-02a.neuer-trieb', WEIDE = 'ort.dusk-02c.kiesweide'
const TOBIN = 'q.luchslinie.tobin', LUCHSIN = 'q.luchslinie_jagdhaus.luchsin'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = (c, id = meta.id) => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
const umlenken = c => spielzug(c, [{ t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: 'dusk-02c' }, { t: 'reise', nach: WEIDE }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
const luchs = (id, { gebiet = 'dusk-02a', von = 'pc', wie = 'getoetet' } = {}) =>
  [{ t: 'wesen', id, name: 'Luchs', familie: 'feline', gebiet, stufe: 5 }, { t: 'ende', id, wie, von }]
const xpNachFormat = (L, typ) => Math.round(L * 15 * { minor: 1.5, standard: 2, dangerous: 3, major: 5 }[typ]) * 5

test('Lohn nach FORMAT §2: beide Wege 750 XP, Teil die Hälfte des Hauptwegs „geschont“', () => {
  const v = vertrag()
  for (const w of v.wege) { assert.equal(w.xp, xpNachFormat(5, 'standard')); assert.ok(w.gold >= 90 && w.gold <= 180) }
  assert.equal(v.teil.gold, 110 / 2); assert.equal(v.teil.xp, 375)
})

test('Hauptweg „geschont“: Trieb, Tobin folgt über den Wildpfad zur Kiesweide, kein Kampf: 110/750', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }])
  let s = falten(c); assert.ok(s.wesen[TOBIN] && s.wesen[LUCHSIN])
  umlenken(c); s = falten(c); assert.equal(s.gold, 110); assert.equal(s.xp, 750); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'geschont')
})

test('Weg „vergrämt“: Die Kammluchsin flieht aus dem Engine-Kampf, dann die Herde umgelenkt: 140', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'ende', id: LUCHSIN, wie: 'geflohen', von: 'pc' }]); umlenken(c)
  assert.equal(falten(c).gold, 140)
})

test('Teilstufe (TABU): Ein Luchs aus Gorse Crown stirbt durch Alaric – volle Wege verbaut, das Jagdhaus zahlt die Hälfte 55/375', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, ...luchs('l1')])
  const e = eva(c); assert.deepEqual(e.verbaut, { vergraemt: true, geschont: true })
  umlenken(c); const s = falten(c); assert.equal(s.gold, 55); assert.equal(s.xp, 375); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'teil')
})

test('TABU an der ID: Die getötete Kammluchsin verbaut ebenfalls; ein Luchs abseits des Weges (Quiet Teeth) oder durch Fremde verbaut nicht', () => {
  const a = start(); spielzug(a, [{ t: 'reise', nach: TRIEB }, { t: 'ende', id: LUCHSIN, wie: 'getoetet', von: 'pc' }]); umlenken(a)
  assert.equal(falten(a).gold, 55)
  // Red Team: Der Tumbled Grey gehört zum Weg der Herde und fällt unter das Tabu (siehe luchslinie_jagdhaus.angriff.test.mjs).
  const b = start(); spielzug(b, [{ t: 'reise', nach: TRIEB }, ...luchs('teeth', { gebiet: 'dusk-02b' }), ...luchs('fremd', { von: 'fremd' }),
    ...luchs('grey_fremd', { gebiet: 'dusk-02c', von: 'fremd' })]); umlenken(b)
  assert.equal(falten(b).gold, 110)
})

test('Bühnenwesen gehören zu keiner Population: Die Kammluchsin zählt nicht für eine parallele Luchsjagd in Gorse Crown', () => {
  const jagd = { id: 'luchsjagd', titel: 'Luchse in Gorse Crown', halle: H, art: 'jagd', stufe: 5, typ: 'standard',
    schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'feline', gebiet: 'dusk-02a', n: 1 }], wege: [{ id: 'voll', name: 'Erlegt', braucht: ['jagd'], gold: 90, xp: 750 }] }
  const c = start(); spielzug(c, [{ t: 'aushang', v: jagd }, { t: 'annahme', id: 'luchsjagd' }, { t: 'reise', nach: TRIEB }, { t: 'ende', id: LUCHSIN, wie: 'getoetet', von: 'pc' }])
  assert.equal(eva(c, 'luchsjagd').schritte.jagd.warum, '0/1')
})

test('Fehler: Tobin zurückgelassen zählt nicht; ein erzählter Tobin bindet nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }])
  antwort(c, [{ t: 'wesen', id: 'npc.tobin', name: 'Tobin' }, { t: 'behauptung', text: 'Tobin treibt die Herde allein voraus.' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.tobin', an: true }, { t: 'reise', nach: WEIDE }])
  const s = falten(c); assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.weide.warum, 'Tobin, Schäfer aus Gorse folgt ihm nicht')
  assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'OFFEN')
})

test('Fehler: Tobin stirbt im Kampf – Geleit und Teilstufe unerfüllbar (Siegel mit Grund)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'stirbt', id: TOBIN }])
  const s = falten(c); const a = ansicht(s, s.vertraege[meta.id])
  assert.equal(a.siegel, 'UNERFÜLLBAR'); assert.match(a.schritte.find(x => x.id === 'weide').warum, /tot/)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt Tobin zurück', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: TRIEB }]); antwort(c, [], 'A')
  wische(c, [{ t: 'behauptung', text: 'Die Luchsin ist längst fort.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.wesen[LUCHSIN].lebt, true); assert.equal(s.wesen[LUCHSIN].ende, null)
  bearbeite(c, i, [{ t: 'reise', nach: 'town.gorse' }]); assert.equal(falten(c).wesen[TOBIN], undefined)
})
