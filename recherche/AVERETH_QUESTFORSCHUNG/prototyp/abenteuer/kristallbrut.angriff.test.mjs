// Red Team „Caelreth und Ränder“ · Angriffe auf „Kristallbrut am Moult Shelf“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './kristallbrut.mjs'
import * as glassmere from './start_glassmere.mjs'
import { planeBrett } from '../brett/planer.mjs'
import { ladeBibliothek } from '../brett/simulation.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, SHELF = 'cael.moult-shelf', FENSTER = 'cael.the-low-window', ID = 'kristallbrut'
const STEIN = 'q.kristallbrut.brutstein', W1 = 'q.kristallbrut.waechter1', W2 = 'q.kristallbrut.waechter2'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]).siegel }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
// Wilde Kristallkäfer als gewöhnliche Engine-Begegnungen (keine q.-ID).
let nr = 0
const kaefer = (n, { stufe = 4, gebiet = 'cael-05d', von = 'pc' } = {}) => Array.from({ length: n }, () => {
  const id = `wild.kristallkaefer.rt${++nr}`
  return [{ t: 'wesen', id, name: 'Kristallkäfer', familie: 'arthropod', gebiet, stufe, rolle: 'gegner' }, { t: 'ende', id, wie: 'getoetet', von }]
}).flat()
// Eine parallele Rahmenjagd der Gilde über dieselbe Population (wie sie der Planer für arthropod in cael-05d schreiben könnte).
const rahmenJagd = () => ({ id: 'jagd.glassmere.2.1', titel: 'Panzerkrabbler an den Singing Banks', halle: H, art: 'jagd', stufe: 4, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'arthropod', gebiet: 'cael-05d', n: 4, minStufe: 4, text: '4 Panzerkrabbler erlegen' }],
  wege: [{ id: 'voll', name: 'Erlegt', braucht: ['jagd'], gold: 120, xp: 600 }] })
const NPC = ['commoner', 'laborer', 'hunter', 'guard', 'bandit', 'hedge_mage', 'adventurer']

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 7, in v2.2 R20): gibt an eine Orts-ID nur aus Alarics Hand und nur vor Ort.
test('Angriff Lohn ohne Tat: Mit dem Stein an der Low Window angekommen, ihn wieder nach Glassmere getragen und dort „an die Ader gegeben“ → nicht_vor_ort, „umgesiedelt“ zahlt nicht (gehalten, Regel 7)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }, { t: 'reise', nach: FENSTER }])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'gibt', id: STEIN, an: FENSTER }])
  assert.equal(falten(c).hier, H); assert.ok(abgelehnt(c).includes('nicht_vor_ort')); assert.equal(falten(c).dinge[STEIN].halter, 'pc')
  assert.equal(eva(c).schritte.gesetzt.erfuellt, false, 'der Stein liegt nicht an der Ader, Alaric steht in Glassmere')
  spielzug(c, [{ t: 'abgabe', id: ID }]); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 14): auswerten() leitet die verbrauchten Wesen selbst ab.
test('Angriff Karte: Eine Rahmenjagd verbraucht die vier Käfer; die Karte der Kristallbrut zeigt danach OFFEN wie der Schalter (gehalten, Regel 14)', () => {
  const c = start(); spielzug(c, [{ t: 'aushang', v: rahmenJagd() }, { t: 'annahme', id: 'jagd.glassmere.2.1' }])
  spielzug(c, [{ t: 'reise', nach: SHELF }]); spielzug(c, kaefer(4))
  assert.equal(siegel(c), 'BEREIT', 'vor der Rahmenjagd-Abgabe trägt die Brut den Weg')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'jagd.glassmere.2.1' }])
  assert.equal(siegel(c), 'OFFEN', 'die Käfer sind schon bezahlt'); assert.equal(eva(c).schritte.jagd.warum, '0/4')
  spielzug(c, [{ t: 'abgabe', id: ID }]); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

// Früherer Kernbefund (S4-K1), mit Kern v2.2 geschlossen (R20): Der Geber wird geprüft; was an einer Orts-ID liegt, nimmt nur, wer dort steht.
test('Angriff Lohn ohne Tat: Den Brutstein am Shelf gesehen, in Glassmere „aufgehoben“ → nicht_vor_ort, keine Wächter in der Stadt, die Teilstufe zahlt nicht (behoben in v2.2 R20)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'reise', nach: H }, { t: 'gibt', id: STEIN, an: 'pc' }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort'), 'der Stein liegt am Shelf, Alaric steht in Glassmere'); assert.equal(falten(c).dinge[STEIN].halter, SHELF)
  assert.equal(falten(c).wesen[W1], undefined, 'die Verfolger kommen erst mit dem echten Aufnehmen')
  spielzug(c, [{ t: 'abgabe', id: ID, teil: true }]); assert.equal(falten(c).gold, 0)
})

test('Angriff Doppelter Lohn: dieselben vier Käfer für „ausgedünnt“ und eine parallele Rahmenjagd → nur ein Vertrag zahlt, in beiden Reihenfolgen (gehalten)', () => {
  for (const zuerst of [ID, 'jagd.glassmere.2.1']) {
    const zweit = zuerst === ID ? 'jagd.glassmere.2.1' : ID
    const c = start(); spielzug(c, [{ t: 'aushang', v: rahmenJagd() }, { t: 'annahme', id: 'jagd.glassmere.2.1' }])
    spielzug(c, [{ t: 'reise', nach: SHELF }]); spielzug(c, kaefer(4))
    spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: zuerst }, { t: 'abgabe', id: zweit }])
    const s = falten(c); assert.equal(s.auszahlungen, 1, zuerst); assert.equal(s.gold, 120); assert.equal(s.vertraege[zuerst].status, 'erledigt')
    assert.equal(s.vertraege[zweit].status, 'aktiv'); assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_bereit'))
  }
})

test('Angriff Doppelter Lohn und Folge: Teilstufe abgegeben, Stein vom Schalter zurück und an der Ader eingesetzt → keine zweite Zahlung, weder Singnacht noch Pegel hängen aus (gehalten)', async () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }]); heim(c, { teil: true })
  spielzug(c, [{ t: 'gibt', id: STEIN, an: 'pc' }, { t: 'reise', nach: FENSTER }, { t: 'gibt', id: STEIN, an: FENSTER }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 75); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_aktiv'))
  const bib = await ladeBibliothek(); const gesehen = new Set()
  for (let i = 0; i < 40; i++) for (const tag of [2, 3]) planeBrett({ welt, bib, kampagne: { saat: `rt${i}` }, halle: H, tag, s }).neu.forEach(v => gesehen.add(v.modul))
  assert.ok(!gesehen.has('singnacht') && !gesehen.has('pegel_spill_house'), 'die Teilstufe öffnet keine Folge')
})

test('Angriff Revision: erzählte Ankunft an der Low Window weggeswipt → kein Einrasten; erzählter dritter Brutwächter mit reservierter ID abgelehnt; Edit des Aufnehmens nimmt die Wächter zurück, gleiche IDs beim neuen Aufnehmen (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }]); const i = spielzug(c, [{ t: 'gibt', id: STEIN, an: 'pc' }])
  assert.equal(falten(c).wesen[W1].quelle, 'engine')
  antwort(c, [{ t: 'reise', nach: FENSTER }, { t: 'wesen', id: 'q.kristallbrut.waechter3', name: 'dritter Brutwächter', familie: 'arthropod', gebiet: 'cael-05d', stufe: 4 }], 'A')
  assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
  wische(c, [], 'B: Alaric rastet noch am Shelf.'); spielzug(c, [{ t: 'gibt', id: STEIN, an: FENSTER }])
  assert.equal(eva(c).schritte.fenster.erfuellt, false); assert.equal(eva(c).bereit, false, 'ohne Ankunft mit dem Stein kein „umgesiedelt“')
  bearbeite(c, i, []); let s = falten(c); assert.equal(s.wesen[W1], undefined); assert.equal(s.dinge[STEIN].halter, SHELF)
  spielzug(c, [{ t: 'gibt', id: STEIN, an: 'pc' }]); s = falten(c)
  assert.equal(s.wesen[W2].stufe, 4); assert.equal(s.wesen[W1].quelle, 'engine'); assert.equal(Object.keys(s.wesen).length, 2)
})

test('Angriff Lohn ohne Tat: das Rutenbündel aus Glassmeres Startauftrag an der Ader, Käfer von Fremden erlegt und Käfer aus The Waterglass zählen nicht (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: glassmere.vertrag() }, { t: 'annahme', id: 'start_glassmere' }, { t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }])
  spielzug(c, [{ t: 'reise', nach: 'ort.cael-06c.weidenwerder' }, { t: 'gibt', id: 'q.start_glassmere.rutenbuendel', an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'reise', nach: FENSTER }, { t: 'gibt', id: 'q.start_glassmere.rutenbuendel', an: FENSTER }])
  let e = eva(c); assert.equal(e.schritte.fenster.erfuellt, false); assert.equal(e.schritte.gesetzt.erfuellt, false)
  spielzug(c, kaefer(4, { von: 'fremd' })); spielzug(c, kaefer(4, { gebiet: 'cael-05c' })); spielzug(c, kaefer(4, { stufe: 3 }))
  e = eva(c); assert.equal(e.schritte.jagd.warum, '0/4')
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Angriff Gegenstandslohn: Wer ausdünnt und den Brutstein trotzdem einsteckt, gibt ihn am Schalter ab; der Stein ist nie Lohn (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }]); spielzug(c, kaefer(4)); heim(c)
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Alaric behält den warmen Stein als Andenken.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.vertraege[ID].ergebnis.stufe, 'ausgeduennt'); assert.equal(s.gold, 120)
  assert.equal(s.dinge[STEIN].halter, 'gilde')
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.2 (Stapel S4)

test('Angriff Schalter ohne Sache (R20): Alaric steht am Schalter in Glassmere und „gibt den Brutstein ab“, der noch am Shelf liegt → nicht_in_der_hand; aus der Hand am Schalter abgelegt zählt er, der Einrastpunkt bleibt das Aufnehmen (R28) (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'reise', nach: H }, { t: 'gibt', id: STEIN, an: 'gilde' }, { t: 'abgabe', id: ID, teil: true }])
  assert.ok(abgelehnt(c).includes('nicht_in_der_hand')); assert.equal(falten(c).dinge[STEIN].halter, SHELF); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }])
  const auf = eva(c).schritte.stein.at
  spielzug(c, [{ t: 'gibt', id: STEIN, an: 'gilde' }]); assert.ok(abgelehnt(c).includes('keine_halle'), 'am Shelf gibt es keinen Schalter')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'gibt', id: STEIN, an: 'gilde' }])
  assert.equal(falten(c).dinge[STEIN].halter, 'gilde'); assert.equal(eva(c).schritte.stein.at, auf, 'pc → gilde verschiebt den Einrastpunkt nicht (R28)')
  spielzug(c, [{ t: 'abgabe', id: ID, teil: true }]); assert.equal(falten(c).gold, 75)
})

test('Angriff Neuaushang (R31/R27): Stein geholt, am Schalter abgelegt, Auftrag aufgegeben, neu ausgehängt und angenommen → nichts zählt aus dem alten Lauf; am Shelf setzt der Auftritt den Stein auf die Halde zurück, die Brutwächter entstehen nicht doppelt; die Teilstufe zahlt einmal (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SHELF }, { t: 'gibt', id: STEIN, an: 'pc' }, { t: 'reise', nach: H }, { t: 'gibt', id: STEIN, an: 'gilde' }])
  spielzug(c, [{ t: 'aushang', v: vertrag() }]); assert.ok(abgelehnt(c).includes('schon_ausgehaengt'), 'kein Neuaushang über dem laufenden Vertrag')
  spielzug(c, [{ t: 'aufgabe', id: ID }, { t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }, { t: 'gibt', id: STEIN, an: 'pc' }, { t: 'abgabe', id: ID, teil: true }])
  assert.equal(falten(c).gold, 0, 'der Stein aus dem alten Lauf trägt den neuen Vertrag nicht'); assert.equal(eva(c).schritte.stein.warum, 'noch nicht aufgedeckt')
  spielzug(c, [{ t: 'reise', nach: SHELF }])
  let s = falten(c); assert.equal(s.dinge[STEIN].halter, SHELF, 'der Auftritt legt den Stein zurück auf die Halde (R27)')
  assert.deepEqual(s.dinge[STEIN].verlauf.at(-1), { von: 'pc', an: SHELF, pos: s.dinge[STEIN].verlauf.at(-1).pos, auftritt: ID })
  spielzug(c, [{ t: 'gibt', id: STEIN, an: 'pc' }]); s = falten(c)
  assert.deepEqual(Object.keys(s.wesen).sort(), [W1, W2]); assert.ok(!abgelehnt(c).includes('id_vergeben'))
  heim(c, { teil: true }); spielzug(c, [{ t: 'abgabe', id: ID, teil: true }])
  s = falten(c); assert.equal(s.gold, 75); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
})

test('Angriff Kanon: kein Countdown im Aushang, kein Schaden ohne Eingreifen, nur Gold und XP, Gegner auf Engine-Ankern, keine Person als Ziel (gehalten)', () => {
  assert.ok(!/\d/.test(meta.aushang) && !/stunde/i.test(meta.aushang)); assert.match(meta.ohneEingreifen, /Niemand kommt dadurch zu Schaden/)
  assert.equal(vertrag.length, 0, 'der Vertrag kennt keine Eingabe über Alaric')
  const v = vertrag()
  for (const w of v.wege) assert.deepEqual(Object.keys(w).filter(k => !['id', 'name', 'braucht', 'wahl', 'tabu', 'gold', 'xp'].includes(k)), [])
  for (const x of v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen')) {
    assert.ok(x.familie ? welt.monster.some(m => m.id === x.familie) : NPC.includes(x.vorlage), x.name)
    assert.ok(x.id.startsWith('q.kristallbrut.'), 'Bühnenwesen tragen reservierte IDs und zählen nie zur Population')
  }
  assert.deepEqual(meta.kanon, [])
})
