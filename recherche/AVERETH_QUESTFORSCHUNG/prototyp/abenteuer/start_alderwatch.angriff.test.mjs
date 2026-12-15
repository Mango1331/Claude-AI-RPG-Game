// Red Team „Valedorn“ · Angriffe auf „Die Fähe im Birnbaum“ (Startauftrag Alderwatch).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { staettenAus } from '../brett/planer.mjs'
import { ladeBibliothek } from '../brett/simulation.mjs'
import { meta, vertrag } from './start_alderwatch.mjs'

const H = meta.halle, BIRNEN = 'vale.wolf-pear', PRESSE = 'vale.the-low-press', Q = 'q.start_alderwatch'
const FAEHE = `${Q}.faehe`, KORB = `${Q}.korb`, ID = 'start_alderwatch'
const start = (extra = []) => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, ...extra, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]).siegel }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const ende = (wie, von = 'pc') => ({ t: 'ende', id: FAEHE, wie, von })
const korbHolen = c => { spielzug(c, [{ t: 'reise', nach: BIRNEN }]); spielzug(c, [{ t: 'reise', nach: PRESSE }, { t: 'gibt', id: KORB, an: 'pc' }]) }
const koedern = c => { korbHolen(c); spielzug(c, [{ t: 'reise', nach: BIRNEN }, { t: 'gibt', id: KORB, an: BIRNEN }]) }
const wolfsjagd = { id: 'wolfsjagd', titel: 'Laubwölfe in Bell Vale', halle: H, art: 'jagd', stufe: 2, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'wolf', gebiet: 'vale-09c', n: 1, text: 'Einen Laubwolf erlegen' }],
  wege: [{ id: 'voll', name: 'Laubwolf erlegt', braucht: ['jagd'], gold: 40, xp: 300 }] }

test('Angriff Revision durch Folgehandlung: Nach der Flucht schleppt die Fähe den Korb ins Dickicht, Alaric legt ihn neu oder trägt ihn zur Presse zurück → weiter 60 G (vorher 45 G; behoben)', () => {
  const danach = [
    [{ t: 'gibt', id: KORB, an: FAEHE }],
    [{ t: 'gibt', id: KORB, an: 'pc' }, { t: 'gibt', id: KORB, an: BIRNEN }],
    [{ t: 'gibt', id: KORB, an: 'pc' }, { t: 'reise', nach: PRESSE }, { t: 'gibt', id: KORB, an: PRESSE }]]
  for (const [i, folge] of danach.entries()) {
    const c = start(); koedern(c); spielzug(c, [ende('geflohen'), ...folge]); heim(c)
    const s = falten(c); assert.equal(s.gold, 60, `Fall ${i + 1}`); assert.equal(s.vertraege[ID].ergebnis.stufe, 'fortgelockt', `Fall ${i + 1}`)
  }
  const k = vertrag().schritte.find(x => x.id === 'koeder')
  assert.equal(k.frage, 'ORT'); assert.equal(k.ort, BIRNEN); assert.equal(k.traegt, KORB, 'der Köder ist eine Tat (Ankunft mit dem Korb), kein Zustand')
  assert.deepEqual(vertrag().wege.find(w => w.id === 'fortgelockt').braucht, ['birnen', 'presse', 'koeder', 'fort'])
})

test('Angriff Unfaire Sackgasse: Die Fähe duckt sich und gibt auf (Engine „ergeben“) → „bezwungen“ zahlt 45 G (vorher UNERFÜLLBAR ohne Teilstufe, 0 G; behoben)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BIRNEN }]); spielzug(c, [ende('ergeben')])
  let e = eva(c); assert.equal(e.unmoeglich, false); assert.equal(e.verbaut.fortgelockt, true); assert.equal(e.weg.id, 'bezwungen')
  assert.equal(siegel(c), 'BEREIT'); heim(c)
  const s = falten(c); assert.equal(s.gold, 45); assert.equal(s.vertraege[ID].ergebnis.stufe, 'bezwungen')
  // Gibt sie auf, statt dem Köder zu folgen, bleibt es beim kürzeren Weg; Fremde, denen sie sich ergibt, zahlen nichts.
  const d = start(); koedern(d); spielzug(d, [ende('ergeben')]); heim(d); assert.equal(falten(d).gold, 45)
  const f = start(); spielzug(f, [{ t: 'reise', nach: BIRNEN }, ende('ergeben', 'fremd')])
  e = eva(f); assert.equal(e.unmoeglich, true); assert.equal(siegel(f), 'UNERFÜLLBAR')
})

test('Angriff Lohn ohne Tat: erzählte Fähe mit q.-ID vor dem Auftritt, erzählter Korb, erzählte Ankunft mit dem Korb (Regel 1), verlorener Korb (gehalten)', () => {
  const c = start()
  antwort(c, [{ t: 'wesen', id: FAEHE, name: 'Laubwölfin', familie: 'wolf', gebiet: 'vale-09c', stufe: 1 }, { t: 'ding', id: KORB, name: 'Korb', halter: 'pc' }],
    'Am Wegrand liegt schon eine Wölfin, und Juna drückt Alaric einen Korb in die Hand.')
  assert.ok(abgelehnt(c).includes('reservierte_identitaet')); assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  assert.equal(falten(c).wesen[FAEHE], undefined); assert.equal(falten(c).dinge[KORB], undefined)
  spielzug(c, [{ t: 'reise', nach: BIRNEN }]); let s = falten(c)
  assert.equal(s.wesen[FAEHE].quelle, 'engine'); assert.equal(s.wesen[FAEHE].stufe, 2, 'der echte Auftritt ist nicht blockiert')
  spielzug(c, [{ t: 'reise', nach: PRESSE }, { t: 'gibt', id: KORB, an: 'pc' }])
  // Kern v2.1 Regel 1: Eine erzählte Ankunft trägt nichts; der Köder (ORT mit traegt) rastet nur aus einer Engine-Reise ein.
  antwort(c, [{ t: 'reise', nach: BIRNEN }], 'Mit dem Korb zurück in den Garten.'); assert.equal(eva(c).schritte.koeder.erfuellt, false)
  wische(c, [], 'Alaric rastet noch an der Presse.'); assert.equal(eva(c).schritte.koeder.erfuellt, false)
  spielzug(c, [{ t: 'gibt', id: KORB, an: 'verloren' }, { t: 'reise', nach: BIRNEN }])
  assert.equal(eva(c).schritte.koeder.erfuellt, false); assert.equal(siegel(c), 'OFFEN', 'ohne Korb bleibt der Kampf')
  spielzug(c, [ende('geflohen')]); heim(c); s = falten(c); assert.equal(s.gold, 45); assert.equal(s.vertraege[ID].ergebnis.stufe, 'bezwungen')
})

test('Angriff Doppelter Lohn: Die Fähe zählt für keine Wolfsjagd; Köder und Flucht erfüllen beide Wege, gezahlt wird einmal; Teil gewünscht ohne Teilstufe; Swipe und Reload (gehalten)', () => {
  const c = start([{ t: 'aushang', v: wolfsjagd }, { t: 'annahme', id: 'wolfsjagd' }]); koedern(c); spielzug(c, [ende('geflohen')])
  const e = eva(c); assert.equal(e.schritte.bezwungen.erfuellt, true); assert.equal(e.weg.id, 'fortgelockt')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'wolfsjagd' }, { t: 'abgabe', id: ID }, { t: 'abgabe', id: ID }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Juna legt noch einen Silberling dazu.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 60); assert.equal(s.xp, 300); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
  assert.equal(auswerten(s, s.vertraege.wolfsjagd).schritte.jagd.warum, '0/1', 'Bühnenwesen mit q.-ID gehören zu keiner Population')
  const d = start(); spielzug(d, [{ t: 'reise', nach: BIRNEN }]); heim(d, { teil: true })
  assert.equal(falten(d).gold, 0); assert.ok(abgelehnt(d).includes('nicht_bereit')); assert.equal(vertrag().teil, null)
})

test('Angriff Reihenfolge: Wolf Pear vor der Annahme ruft niemanden; die Low Press vor dem Garten gibt keinen Korb heraus (Regel 10); erst Garten, Presse, mit dem Korb zurück → 60 G; Köder und dann erlegt → 45 G (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'reise', nach: BIRNEN }, { t: 'annahme', id: ID }])
  assert.equal(falten(c).wesen[FAEHE], undefined); assert.equal(eva(c).schritte.birnen.erfuellt, false)
  // Wer die Orts-ID der Presse kennt, überspringt Junas Hinweis nicht: Der verdeckte Schritt zählt erst ab seiner Aufdeckung.
  spielzug(c, [{ t: 'reise', nach: PRESSE }, { t: 'gibt', id: KORB, an: 'pc' }])
  assert.equal(falten(c).dinge[KORB], undefined, 'vor dem Garten weiß an der Presse niemand von einem Korb für die Krongärten')
  assert.ok(abgelehnt(c).includes('kein_engine_ding')); assert.equal(eva(c).schritte.presse.warum, 'noch nicht aufgedeckt')
  spielzug(c, [{ t: 'reise', nach: BIRNEN }]); assert.equal(falten(c).wesen[FAEHE].quelle, 'engine')
  spielzug(c, [{ t: 'reise', nach: PRESSE }, { t: 'gibt', id: KORB, an: 'pc' }]); spielzug(c, [{ t: 'reise', nach: BIRNEN }])
  const e = eva(c); assert.equal(e.schritte.birnen.erfuellt, true); assert.equal(e.schritte.koeder.erfuellt, true)
  spielzug(c, [{ t: 'gibt', id: KORB, an: BIRNEN }, ende('geflohen')]); heim(c); assert.equal(falten(c).gold, 60)
  const d = start(); koedern(d); spielzug(d, [ende('getoetet')])
  assert.equal(eva(d).verbaut.fortgelockt, true); heim(d); assert.equal(falten(d).gold, 45)
})

test('Angriff Billiger Weg: Der Mehrlohn verlangt den Umweg zur Presse; wer den Korb nur mitträgt und die Fähe verjagt, hat denselben Umweg gemacht (gehalten)', () => {
  const v = vertrag(), [fort, bez] = ['fortgelockt', 'bezwungen'].map(id => v.wege.find(w => w.id === id))
  assert.ok(fort.gold > bez.gold); assert.ok(bez.braucht.every(x => x === 'birnen' || x === 'bezwungen'))
  assert.ok(['presse', 'koeder', 'fort'].every(x => fort.braucht.includes(x)), 'kein Mehrlohn ohne Presse, Korb und Flucht')
  const c = start(); korbHolen(c); spielzug(c, [{ t: 'reise', nach: BIRNEN }]); spielzug(c, [ende('geflohen')]); heim(c)
  let s = falten(c); assert.equal(s.gold, 60); assert.equal(s.dinge[KORB].halter, 'pc', 'kein Gegenstandslohn: ein Korb Fallobst')
  const d = start(); spielzug(d, [{ t: 'reise', nach: BIRNEN }]); spielzug(d, [ende('geflohen')]); heim(d)
  s = falten(d); assert.equal(s.gold, 45); assert.equal(s.vertraege[ID].ergebnis.stufe, 'bezwungen')
})

test('Angriff Fremde und Startgarantie: keine Stätte und kein anderer Vertrag am Wolf Pear; Fremde vertreiben die Fähe → nichts für Alaric (gehalten)', async () => {
  const bib = await ladeBibliothek()
  for (const m of bib.filter(b => b.meta.staette)) assert.ok(![BIRNEN, PRESSE].includes(m.meta.staette.ort), m.meta.id)
  assert.equal(Object.keys(staettenAus(bib)).some(id => /wolf-pear|low-press/.test(id)), false)
  const andere = bib.filter(b => b.meta.id !== ID && typeof b.vertrag === 'function').filter(b => JSON.stringify(b.vertrag()).includes(`"ort:${BIRNEN}"`))
  assert.deepEqual(andere.map(b => b.meta.id), [])
  const c = start(); koedern(c); spielzug(c, [ende('geflohen', 'fremd')])
  assert.equal(eva(c).unmoeglich, true); assert.equal(siegel(c), 'UNERFÜLLBAR'); heim(c); assert.equal(falten(c).gold, 0)
})

test('Angriff Kanon: Aushang ohne Countdown, ohne Eingreifen stirbt niemand, Zeit verschlimmert nichts, keine Spielerskalierung (gehalten)', () => {
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|getötet|verhungert/); assert.match(meta.ohneEingreifen, /Niemand kommt dadurch zu Schaden/)
  assert.deepEqual(meta.kanon, []); assert.equal(vertrag.length, 0); assert.deepEqual(vertrag(), vertrag()); assert.equal(vertrag().stufe, meta.stufe)
  const c = start(); spielzug(c, [{ t: 'reise', nach: BIRNEN }, { t: 'zeit', minute: 12 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[FAEHE].lebt, true); assert.equal(s.wesen[FAEHE].stufe, 2); assert.equal(s.wesen[FAEHE].ende, null)
  assert.equal(siegel(c), 'OFFEN')
})

test('Angriff Erzählte Hinreise: Der erste Auftrag ohne einen Schritt vor die Tür – erzählte Ankunft in Wolf Pear, dann im Spielerzug die Fähe vertreiben und am Schalter abgeben → nichts (vorher 45 G; behoben im Kern v2.2, R18)', () => {
  const c = start(); antwort(c, [{ t: 'reise', nach: BIRNEN }], 'Alaric geht hinaus zu den Birnbäumen von Wolf Pear.')
  spielzug(c, [ende('geflohen'), { t: 'abgabe', id: ID }], 'Ich verjage die Fähe und melde es Juna.')
  const s = falten(c); assert.equal(s.gold, 0, 'ohne Engine-Reise nach Wolf Pear und zurück kein Lohn')
  // R18: Die erzählte Reise ist nur Anzeige. Sie rastet nichts ein, ruft keine Fähe, und die Engine steht weiter in Alderwatch.
  assert.equal(s.wesen[FAEHE], undefined); assert.equal(s.hier, H); assert.ok(s.log.some(x => x.t === 'reise' && x.erzaehlt))
  assert.ok(abgelehnt(c).includes('kein_engine_wesen')); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  assert.equal(eva(c).schritte.birnen.erfuellt, false); assert.equal(siegel(c), 'OFFEN')
  spielzug(c, [{ t: 'reise', nach: BIRNEN }, ende('geflohen')]); heim(c); assert.equal(falten(c).gold, 45, 'erst die Engine-Reise ruft die Fähe')
})

test('Angriff Ferne, Standort, Wortbruch (v2.2): Fähe vom Schalter aus vertreiben, „Ankunft“ am eigenen Standort, Korb von der Presse aus der Ferne nehmen, Fähe nach Aufgabe oder Abzug doch erlegen → nichts davon zahlt (R19, R20, R22; gehalten)', () => {
  // R19: Der Ausgang entscheidet sich, wo die Fähe liegt.
  const a = start(); spielzug(a, [{ t: 'reise', nach: BIRNEN }]); spielzug(a, [{ t: 'reise', nach: H }, ende('geflohen')])
  assert.ok(abgelehnt(a).includes('nicht_vor_ort')); assert.equal(falten(a).wesen[FAEHE].ende, null); assert.equal(falten(a).wesen[FAEHE].ort, BIRNEN)
  // R20: Den Korb an der Presse nimmt nur, wer dort steht.
  spielzug(a, [{ t: 'reise', nach: PRESSE }, { t: 'reise', nach: BIRNEN }, { t: 'gibt', id: KORB, an: 'pc' }])
  assert.ok(abgelehnt(a).includes('nicht_vor_ort')); assert.equal(falten(a).dinge[KORB].halter, PRESSE)
  // R19: Eine Engine-Reise an den eigenen Standort ist keine Ankunft (schon_dort); der Garten rastet erst mit einer echten Ankunft ein.
  const b = chat({ hier: BIRNEN, hallen: [H] }); spielzug(b, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }, { t: 'reise', nach: BIRNEN }])
  assert.ok(abgelehnt(b).includes('schon_dort')); assert.equal(falten(b).wesen[FAEHE], undefined)
  // R22 (Standard v2.2, bewusst übernommen): Wer die Fähe nach ihrer Aufgabe oder nach ihrem Abzug doch erlegt, bekommt keinen Weg bezahlt.
  for (const [erst, grund] of [['ergeben', /nach der Aufgabe getötet/], ['geflohen', /nach dem Abzug getötet/]]) {
    const c = start(); koedern(c); spielzug(c, [ende(erst), ende('getoetet')])
    const e = eva(c); assert.equal(e.schritte.bezwungen.unmoeglich, true, erst); assert.match(e.schritte.bezwungen.warum, grund)
    assert.equal(e.unmoeglich, true); assert.equal(siegel(c), 'UNERFÜLLBAR'); heim(c); assert.equal(falten(c).gold, 0)
  }
  assert.ok(vertrag().schritte.every(st => !st.wortbruch), 'kein Schritt erlaubt den Wortbruch')
})
