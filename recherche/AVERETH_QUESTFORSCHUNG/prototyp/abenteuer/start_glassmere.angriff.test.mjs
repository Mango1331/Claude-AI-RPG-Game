// Red Team „Caelreth und Ränder“ · Angriffe auf „Weiden für die Laternenboote“ (Startauftrag Glassmere).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './start_glassmere.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ID = 'start_glassmere', Q = 'q.start_glassmere'
const WERDER = 'ort.cael-06c.weidenwerder', STEPS = 'ort.cael-06c.lantern-steps'
const GROSS = `${Q}.dornlaeuferin`, KLEIN = `${Q}.dornlaeufer`, BUENDEL = `${Q}.rutenbuendel`
const start = (hallen = [H]) => { const c = chat({ hier: H, hallen }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]).siegel }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const ende = (id, wie = 'getoetet', von = 'pc') => ({ t: 'ende', id, wie, von })
const ergebnis = c => falten(c).vertraege[ID]?.ergebnis?.stufe
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const frei = c => spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS), ende(KLEIN, 'geflohen')])
const ruten = c => spielzug(c, [{ t: 'gibt', id: BUENDEL, an: 'pc' }, { t: 'reise', nach: H }, { t: 'reise', nach: STEPS }, { t: 'gibt', id: BUENDEL, an: STEPS }])
const NPC = ['commoner', 'laborer', 'hunter', 'guard', 'bandit', 'hedge_mage', 'adventurer']

// Früher Kernbefund, mit Kern v2.1 geschlossen (Regel 7, in v2.2 R20): gibt an eine Orts-ID nur aus Alarics Hand und nur vor Ort.
test('Angriff Lohn ohne Tat: Das Bündel „an die Lantern Steps gegeben“, während Alaric noch am Werder steht → abgelehnt nicht_vor_ort bzw. nicht_in_der_hand; „Werder frei“ zahlt 50 G (gehalten, Regel 7)', () => {
  const c = start(); frei(c); spielzug(c, [{ t: 'gibt', id: BUENDEL, an: STEPS }])
  assert.ok(abgelehnt(c).includes('nicht_in_der_hand'), 'das Bündel liegt noch am Ufer, nicht in Alarics Hand')
  spielzug(c, [{ t: 'gibt', id: BUENDEL, an: 'pc' }, { t: 'gibt', id: BUENDEL, an: STEPS }])
  assert.equal(falten(c).hier, WERDER); assert.ok(abgelehnt(c).includes('nicht_vor_ort'))
  assert.equal(falten(c).dinge[BUENDEL].halter, 'pc')
  assert.equal(eva(c).schritte.ruten.erfuellt, false, 'Alaric war nie an den Lantern Steps')
  heim(c); assert.equal(falten(c).gold, 50); assert.equal(falten(c).vertraege[ID].ergebnis.stufe, 'frei')
})

// Früherer Kernbefund „Abgabe in jeder Halle“, mit Kern v2.1 als Eigentümerentscheidung abgebildet (Regel 17): Standard 'netz' zahlt in jeder
// Gildenhalle wie das Produkt (commands.js quest.turn_in → hallOf); chat({abgabe:'aushang'}) verlangt die aushängende Halle.
test('Angriff Abgabe: Der Glassmere-Auftrag am Schalter von Blackgate – Modus netz zahlt wie das Produkt, Modus aushang lehnt mit falsche_halle ab und zahlt erst in Glassmere (Regel 17)', () => {
  const BG = 'town.blackgate'
  const netz = start([H, BG]); frei(netz); spielzug(netz, [{ t: 'reise', nach: BG }, { t: 'abgabe', id: ID }])
  assert.equal(falten(netz).gold, 50, 'Hallennetz: jeder Gildenschalter zahlt')
  const c = chat({ hier: H, hallen: [H, BG], abgabe: 'aushang' }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }])
  frei(c); spielzug(c, [{ t: 'reise', nach: BG }, { t: 'abgabe', id: ID }])
  assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('falsche_halle'))
  heim(c); assert.equal(falten(c).gold, 50, 'am Schalter in Glassmere')
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 12): NUR TEILSTUFE, solange die Teilstufe noch geht.
test('Angriff Karte: Fischer erschlagen die Dornläuferin → Siegel NUR TEILSTUFE, nicht UNERFÜLLBAR, solange das Bündel noch die Teilstufe trägt (gehalten, Regel 12)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS, 'getoetet', 'fremd')])
  assert.equal(eva(c).schritte.ruten.unmoeglich, undefined, 'das Bündel liegt noch am Ufer')
  assert.equal(siegel(c), 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'gibt', id: BUENDEL, an: 'verloren' }]); assert.equal(siegel(c), 'UNERFÜLLBAR', 'erst ohne Bündel ist nichts mehr zu holen')
})

test('Angriff Lohn ohne Tat: eine erzählte Dornläuferin mit reservierter ID wird abgelehnt, ein erzählter Doppelgänger gleichen Namens bindet nicht; die echte entsteht am Werder (gehalten)', () => {
  const c = start()
  antwort(c, [{ t: 'wesen', id: GROSS, name: 'Dornläuferin', familie: 'arthropod', gebiet: 'cael-06c', stufe: 2 },
    { t: 'wesen', id: 'npc.dornlaeuferin', name: 'Dornläuferin', familie: 'arthropod', gebiet: 'cael-06c', stufe: 2 }], 'Am Schilf zischt eine Dornläuferin.')
  assert.ok(abgelehnt(c).includes('reservierte_identitaet')); assert.equal(falten(c).wesen[GROSS], undefined)
  spielzug(c, [ende('npc.dornlaeuferin'), { t: 'reise', nach: WERDER }, ende(KLEIN)])
  const s = falten(c); assert.equal(s.wesen[GROSS].quelle, 'engine'); assert.equal(s.wesen[GROSS].ende, null)
  assert.ok(!abgelehnt(c).includes('id_vergeben'), 'die reservierte ID war für den Auftritt frei')
  assert.equal(eva(c).schritte.gross.erfuellt, false)
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

// Kern v2.2 R18 (ersetzt die Einphasen-Regel von v2.1): Eine erzählte Ankunft zählt gar nicht mehr, auch behalten nicht. Sie bewegt Alaric
// nicht, rastet keinen Schritt ein und ruft keinen Auftritt; früher kamen die Dornläufer am Anfang des nächsten Zugs.
test('Angriff Revision: erzählte Ankunft am Werder, weggeswipt oder behalten → kein Auftritt, Kampfbefehle gehen ins Leere; erst die Engine-Reise bringt die Dornläufer mit denselben IDs; Edit des Kampfzugs nimmt nur den Kampf zurück (gehalten, R18)', () => {
  const c = start(); antwort(c, [{ t: 'reise', nach: WERDER }], 'Alaric geht am Ufer hinaus zum Werder.')
  wische(c, [], 'Alaric bleibt am Steg und hört den Bootsbauern zu.')
  spielzug(c, []); assert.equal(falten(c).wesen[GROSS], undefined); assert.equal(falten(c).dinge[BUENDEL], undefined)
  antwort(c, [{ t: 'reise', nach: WERDER }], 'Er geht hinaus zum Werder.')
  spielzug(c, [ende(GROSS), ende(KLEIN)])
  let s = falten(c); assert.equal(s.hier, H, 'die erzählte Reise bewegt Alaric nicht'); assert.equal(s.wesen[GROSS], undefined); assert.equal(s.dinge[BUENDEL], undefined)
  assert.equal(abgelehnt(c).filter(x => x === 'kein_engine_wesen').length, 2); assert.equal(eva(c).schritte.werder.erfuellt, false)
  assert.ok(s.log.some(x => x.t === 'reise' && x.erzaehlt && x.nach === WERDER), 'erzählt steht sie nur zur Anzeige im Protokoll')
  const i = spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS), ende(KLEIN)])
  s = falten(c); assert.equal(s.wesen[GROSS].quelle, 'engine'); assert.equal(s.wesen[GROSS].ort, WERDER); assert.equal(s.dinge[BUENDEL].halter, WERDER)
  assert.deepEqual(c.msgs[i].swipes[0].ereignisse.slice(0, 2).map(x => x.t), ['reise', 'buehne'], 'der Auftritt folgt direkt auf die Engine-Reise')
  bearbeite(c, i, [{ t: 'reise', nach: WERDER }, ende(GROSS, 'geflohen')])
  s = falten(c); assert.equal(s.wesen[GROSS].ende.wie, 'geflohen'); assert.equal(s.wesen[KLEIN].ende, null)
  assert.equal(s.dinge[BUENDEL].halter, WERDER); assert.equal(Object.keys(s.wesen).length, 2, 'kein zweiter Satz Dornläufer')
})

test('Angriff Doppelter Lohn: eine Dornläufer-Jagd über Lantern Edge zählt die Bühnenwesen nicht; Teilstufe, dann Vollweg zahlt kein zweites Mal; Swipe und Reload nach der Abgabe (gehalten)', () => {
  const jagd = { id: 'jagd.glassmere.1.0', titel: 'Dornläufer an den Weiden', halle: H, art: 'jagd', stufe: 2, typ: 'standard',
    schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'arthropod', gebiet: 'cael-06c', n: 2, wie: ['getoetet', 'geflohen'], text: '2 Dornläufer' }],
    wege: [{ id: 'voll', name: 'Erlegt', braucht: ['jagd'], gold: 50, xp: 300 }] }
  const c = start(); spielzug(c, [{ t: 'aushang', v: jagd }, { t: 'annahme', id: jagd.id }]); frei(c)
  const s0 = falten(c); assert.equal(auswerten(s0, s0.vertraege[jagd.id]).schritte.jagd.warum, '0/2', 'gesetzte Wesen gehören nie zu Jagdpopulationen')
  heim(c); spielzug(c, [{ t: 'abgabe', id: jagd.id }])
  let s = falten(c); assert.equal(s.gold, 50); assert.equal(s.auszahlungen, 1)
  const d = start(); spielzug(d, [{ t: 'reise', nach: WERDER }]); ruten(d); heim(d, { teil: true })
  frei(d); heim(d); antwort(d, [], 'A'); wische(d, [{ t: 'behauptung', text: 'Wenna Callow legt noch einmal fünfzig Gold drauf.' }], 'B')
  s = falten(neuLaden(d)); assert.equal(s.gold, 25); assert.equal(s.xp, 150); assert.equal(s.auszahlungen, 1)
  assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_aktiv'))
})

test('Angriff Sackgasse: Bündel verloren lässt „Werder frei“ offen; Teilwunsch bei bereitem Vollweg zahlt den Vollweg; Bündel fort und Fischer vertreiben das Junge → ehrlich UNERFÜLLBAR (gehalten)', () => {
  const a = start(); spielzug(a, [{ t: 'reise', nach: WERDER }, { t: 'gibt', id: BUENDEL, an: 'pc' }, { t: 'gibt', id: BUENDEL, an: 'verloren' }])
  let e = eva(a); assert.equal(e.verbaut.boote, true); assert.equal(e.verbaut.frei, false); assert.equal(siegel(a), 'OFFEN')
  spielzug(a, [ende(GROSS), ende(KLEIN)]); heim(a, { teil: true })
  assert.equal(falten(a).vertraege[ID].ergebnis.stufe, 'frei'); assert.equal(falten(a).gold, 50)
  const b = start(); spielzug(b, [{ t: 'reise', nach: WERDER }, { t: 'gibt', id: BUENDEL, an: 'verloren' }, ende(KLEIN, 'geflohen', 'fremd')])
  e = eva(b); assert.equal(e.unmoeglich, true); assert.equal(e.teil, null); assert.equal(siegel(b), 'UNERFÜLLBAR')
  heim(b, { teil: true }); assert.equal(falten(b).gold, 0)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.1 (Stapel S4)

// Früherer Kernbefund (S4-K3), mit Kern v2.2 geschlossen (R22): Tod ohne vorigen Ausgang ist „getötet“ mit dem Urheber aus stirbt.
test('Angriff Sackgasse ohne Signal: Die Dornläuferin stirbt ohne Kampfausgang (stirbt von:fremd) → Vollwege unmöglich, Karte NUR TEILSTUFE; stirbt von:pc zählt als Alarics Tat (behoben in v2.2 R22)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }, { t: 'stirbt', id: GROSS, von: 'fremd' }])
  assert.equal(eva(c).schritte.gross.unmoeglich, true, 'eine tote Dornläuferin wird nie mehr vertrieben'); assert.equal(siegel(c), 'NUR TEILSTUFE')
  spielzug(c, [ende(GROSS)]); assert.ok(abgelehnt(c).includes('schon_tot'))
  const d = start(); spielzug(d, [{ t: 'reise', nach: WERDER }, { t: 'stirbt', id: GROSS, von: 'pc' }, ende(KLEIN)])
  assert.equal(eva(d).schritte.gross.erfuellt, true, 'Alaric hat sie getötet'); heim(d); assert.equal(falten(d).gold, 50)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.2 (Stapel S4)

// Früherer Kernbefund (S4-K1, kristallbrut.angriff), mit Kern v2.2 geschlossen (R20); dazu R19 für die Dornläufer.
test('Angriff aus der Ferne (R19/R20): Dornläufer am Werder gesehen, aus Glassmere „erlegt“ und das Bündel aus der Stadt „aufgehoben“ → nicht_vor_ort; erst am Werder zählt es (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }, { t: 'reise', nach: H }, ende(GROSS), { t: 'stirbt', id: KLEIN, von: 'pc' }, { t: 'gibt', id: BUENDEL, an: 'pc' }])
  assert.equal(abgelehnt(c).filter(x => x === 'nicht_vor_ort').length, 3)
  let s = falten(c); assert.equal(s.wesen[GROSS].lebt, true); assert.equal(s.wesen[KLEIN].lebt, true); assert.equal(s.dinge[BUENDEL].halter, WERDER)
  spielzug(c, [{ t: 'abgabe', id: ID, teil: true }]); assert.equal(falten(c).gold, 0, 'ohne das Bündel keine Teilstufe')
  spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS), ende(KLEIN, 'geflohen')]); ruten(c); heim(c)
  assert.equal(ergebnis(c), 'boote'); assert.equal(falten(c).gold, 65)
})

// Kern v2.2 R21: Erzählte Figuren tragen keine Halter-, Orts-, Hallen-, Händler- oder Anker-ID; gibt prüft Sonderhalter und Orts-IDs zuerst.
test('Angriff reservierte Identität (R21): Der Erzähler macht die Lantern Steps zur Figur („Wenna nimmt die Ruten“) und erfindet einen Gildenboten → reservierte_identitaet; das Bündel vom Werder aus „an die Steps“ bleibt ein Ablegen am Ort mit Anwesenheitsprüfung (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS), ende(KLEIN, 'geflohen'), { t: 'gibt', id: BUENDEL, an: 'pc' }])
  antwort(c, [{ t: 'wesen', id: STEPS, name: 'Wenna Callow, Bootsbauerin' }, { t: 'wesen', id: 'gilde', name: 'ein Gildenbote' },
    { t: 'wesen', id: H, name: 'Glassmere' }], 'Wenna Callow kommt selbst zum Werder und nimmt die Ruten.')
  assert.equal(abgelehnt(c).filter(x => x === 'reservierte_identitaet').length, 3); assert.equal(falten(c).wesen[STEPS], undefined)
  spielzug(c, [{ t: 'gibt', id: BUENDEL, an: STEPS }, { t: 'gibt', id: BUENDEL, an: 'gilde' }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort')); assert.ok(abgelehnt(c).includes('keine_halle'))
  assert.equal(falten(c).dinge[BUENDEL].halter, 'pc'); assert.equal(eva(c).schritte.ruten.erfuellt, false)
  heim(c); assert.equal(ergebnis(c), 'frei'); assert.equal(falten(c).gold, 50)
})

// Kern v2.2 R22 trifft auch vertriebene Tiere: Alarics eigenes „geflohen“ mit späterem Tod durch Alaric gilt als Wortbruch.
test('Angriff Wortbruch an Tieren (Kern): Das Junge flieht vor Alaric ins Schilf, kommt zurück und fällt durch ihn → „Werder frei“ bleibt erfüllt, wie vertreiben und erlegen es beide verlangen',
  { todo: 'Kernbefund (v2.2, R22 zu weit): ausgangVon wertet jeden Tod durch Alaric nach seinem eigenen „geflohen“ als Wortbruch („nach dem Abzug ' +
    'getötet“), auch bei Tieren und Geistern, die kein Wort geben (hier ein Dornläufer, anker arthropod). Ein Schritt mit wie [getoetet, geflohen] war ' +
    'schon erfüllt und wird rückwirkend unmöglich; beide Vollwege des Startauftrags sind verbaut (Karte NUR TEILSTUFE). wortbruch: true kann den Fall ' +
    'nur verlangen, nicht zulassen (zaehlt = k.wortbruch ? a.wortbruch : !a.wortbruch), obwohl R22 von „erlaubt ihn ausdrücklich“ spricht. Richtig: ' +
    'Wortbruch nur nach „ergeben“ oder bei Wesen, die ein Wort geben können (Personen, rolle/vorlage), oder ein Schalter, der ihn am Schritt zulässt ' +
    '(z. B. wortbruch: \'erlaubt\'). Gleich in singnacht.angriff (UNERFÜLLBAR) und pegel_spill_house (Brutmutter).' }, () => {
    const c = start(); spielzug(c, [{ t: 'reise', nach: WERDER }, ende(GROSS), ende(KLEIN, 'geflohen')]); assert.equal(eva(c).schritte.klein.erfuellt, true)
    spielzug(c, [ende(KLEIN, 'getoetet')]); assert.ok(!abgelehnt(c).includes('schon_beendet'))
    const e = eva(c); assert.equal(e.schritte.klein.erfuellt, true, 'vertrieben und dann erlegt ist beides, was der Schritt verlangt'); assert.equal(e.verbaut.frei, false)
    assert.equal(siegel(c), 'BEREIT'); heim(c); assert.equal(falten(c).gold, 50)
  })

test('Angriff Kanon: kein Countdown im Aushang, kein Schaden ohne Eingreifen, nur Gold und XP, Gegner auf Engine-Ankern, keine Person als Ziel, Startgarantie ohne Spielerstufe (gehalten)', () => {
  assert.ok(!/\d/.test(meta.aushang) && !/stunde/i.test(meta.aushang)); assert.match(meta.ohneEingreifen, /Niemand kommt dadurch zu Schaden/)
  assert.equal(vertrag.length, 0, 'der Vertrag kennt keine Eingabe über Alaric')
  const v = vertrag()
  for (const w of v.wege) assert.deepEqual(Object.keys(w).filter(k => !['id', 'name', 'braucht', 'wahl', 'tabu', 'gold', 'xp'].includes(k)), [])
  for (const x of v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen')) {
    assert.ok(x.familie ? welt.monster.some(m => m.id === x.familie) : NPC.includes(x.vorlage), x.name)
    assert.equal(x.vorlage, undefined, 'keine Person auf der Bühne')
  }
  assert.deepEqual(meta.kanon, [])
})
