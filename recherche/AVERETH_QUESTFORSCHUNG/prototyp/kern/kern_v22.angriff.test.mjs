// Unabhängiges Red Team gegen den Erfüllungskern v2.2 (kern.mjs, Regeln R18–R31). Jeder Test hält einen Angriff fest.
// H1–H16: gehaltene Angriffe (v2.2 entscheidet richtig). V1–V19: Befunde gegen v2.2 als todo mit der erwarteten Entscheidung.
// „Regression“ heißt: v2.1 (kern_v21.mjs.bak) entschied denselben Fall richtig, v2.2 falsch (gegen die alte Fassung nachgeprüft).
// Nur Importe aus kern.mjs und beispiele.mjs; kleine Inline-Verträge stehen beim Test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, waehleSwipe, bearbeite, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { HALLE, laternen, woelfe, zaehlbuch } from '../kern/beispiele.mjs'

const welt = (extra = {}) => ({ hier: HALLE, hallen: [HALLE], ...extra })
const eva = (c, id) => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
const siegel = (c, id) => { const s = falten(c); return ansicht(s, s.vertraege[id]).siegel }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const annehmen = (c, ...vs) => spielzug(c, [...vs.map(x => ({ t: 'aushang', v: x })), ...vs.map(x => ({ t: 'annahme', id: x.id }))])
const ort = (id, o, extra = {}) => ({ id, frage: 'ORT', ort: o, text: id, ...extra })
const V = (id, schritte, wege, extra = {}) => ({ id, titel: id, halle: HALLE, art: 'test', stufe: 3, typ: 'standard', schritte, wege, ...extra })
const weg = (id, braucht, gold, extra = {}) => ({ id, name: id, braucht, gold, xp: 300, ...extra })
const wolf = (i, gebiet = 'g') => [{ t: 'wesen', id: `wild.w${i}`, familie: 'wolf', gebiet, stufe: 3 }, { t: 'ende', id: `wild.w${i}`, wie: 'getoetet', von: 'pc' }]

// Singnacht-artiger Posten (abenteuer/singnacht.mjs): Mit dem Prisma vor der Nacht in der Kammer sein, dann die Nacht halten.
const NS = 2 * 1440 + 22 * 60, NE = 3 * 1440 + 4 * 60
const nacht = () => V('nacht', [ort('tor', 'ort.tor'),
  ort('abend', 'ort.kammer', { traegt: 'q.nacht.prisma', halten: { ab: NS, bis: NS } }),
  ort('nacht', 'ort.kammer', { traegt: 'q.nacht.prisma', halten: { ab: NS, bis: NE } })],
[weg('voll', ['tor', 'abend', 'nacht'], 340)],
{ buehne: [{ nach: 'tor', fakt: 'Die Torwartin hält das Siegelprisma bereit.', schafft: [{ t: 'wesen', id: 'q.nacht.wartin', name: 'Torwartin' },
  { t: 'ding', id: 'q.nacht.prisma', name: 'Siegelprisma', halter: 'q.nacht.wartin' }] }] })

// =================================================================== Gehaltene Angriffe

test('H1 · R18: Eine erzählte Heimreise mit Tamsin bewegt weder Alaric noch das Gefolge; Swipe, Swipe-Wahl, Reload und ein leerer Zug ändern Karte und Engine-Ort nicht', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }])
  antwort(c, [{ t: 'reise', nach: HALLE }, { t: 'reise', nach: 'ort.krypta' }], 'Sie erreichen Blackgate im Morgengrauen.')
  const bild = c => { const s = falten(c); return JSON.stringify([s.hier, s.wesen['q.laternen.tamsin'].ort, ansicht(s, s.vertraege.laternen)]) }
  const a = bild(c)
  wische(c, [{ t: 'behauptung', text: 'Tamsin ist daheim.' }], 'B'); const b = bild(c)
  waehleSwipe(c, 0); assert.equal(bild(c), a); assert.equal(bild(neuLaden(c)), a); assert.equal(a, b, 'die erzählte Reise ist reine Anzeige')
  spielzug(c, [], 'Ich schaue mich um.')
  const s = falten(c)
  assert.deepEqual([s.hier, s.wesen['q.laternen.tamsin'].ort], ['ort.schaeferhuette', 'ort.schaeferhuette'])
  assert.equal(auswerten(s, s.vertraege.laternen).schritte.heim.erfuellt, false)
})

test('H2 · R19: Zurückgelassene Begleiterin bleibt am Ort; Alaric kann sie aus der Ferne weder töten noch beenden; andere können es (kein Ortszwang für fremd); Tote melden schon_tot vor nicht_vor_ort', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: 'ort.furt' },
    { t: 'folgt', id: 'q.laternen.tamsin', an: false }, { t: 'reise', nach: HALLE }])
  assert.equal(falten(c).wesen['q.laternen.tamsin'].ort, 'ort.furt')
  spielzug(c, [{ t: 'stirbt', id: 'q.laternen.tamsin', von: 'pc' }, { t: 'ende', id: 'q.laternen.tamsin', wie: 'ergeben', von: 'pc' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort'])
  spielzug(c, [{ t: 'stirbt', id: 'q.laternen.tamsin', von: 'fremd' }, { t: 'ende', id: 'q.laternen.tamsin', wie: 'getoetet', von: 'pc' }])
  assert.equal(abgelehnt(c).at(-1), 'schon_tot'); assert.equal(eva(c, 'laternen').schritte.heim.unmoeglich, true)
})

test('H3 · R20: Ein Brief in der Tasche eines lebenden Gegners: weder aus der Ferne noch vor Ort ohne Kampf; nach seiner Flucht vor Ort ja; Verlieren ist immer möglich', () => {
  const c = chat(welt())
  spielzug(c, [{ t: 'wesen', id: 'q.x.raeuber', name: 'Räuber', rolle: 'gegner', ort: 'ort.lager' }, { t: 'ding', id: 'q.x.tasche', name: 'Tasche', halter: 'q.x.raeuber' },
    { t: 'ding', id: 'q.x.brief', name: 'Brief', halter: 'q.x.tasche' }, { t: 'gibt', id: 'q.x.brief', an: 'pc' }, { t: 'gibt', id: 'q.x.brief', an: 'haendler.hehler' },
    { t: 'reise', nach: 'ort.lager' }, { t: 'gibt', id: 'q.x.brief', an: 'pc' }, { t: 'ende', id: 'q.x.raeuber', wie: 'geflohen', von: 'pc' }, { t: 'gibt', id: 'q.x.brief', an: 'pc' }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort', 'geber_wehrt_sich'])
  assert.equal(falten(c).dinge['q.x.brief'].halter, 'pc')
  const d = chat(welt()); spielzug(d, [{ t: 'ding', id: 'q.x.siegel', name: 'Siegel', halter: 'ort.fern' }, { t: 'gibt', id: 'q.x.siegel', an: 'verloren' }])
  assert.equal(falten(d).dinge['q.x.siegel'].halter, 'verloren')
})

test('H4 · R21: Auch ein Engine-Wesen mit Orts-ID macht den Ort nicht zum Wesen (Ablegen nur vor Ort); erzählte Figuren mit anker./haendler.-ID werden abgelehnt', () => {
  const c = chat(welt()); annehmen(c, zaehlbuch())
  spielzug(c, [{ t: 'wesen', id: 'ort.alder.kapelle', name: 'Küster' }, { t: 'reise', nach: 'ort.alder.kapelle' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' },
    { t: 'reise', nach: HALLE }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'ort.alder.kapelle' }])
  assert.equal(abgelehnt(c).at(-1), 'nicht_vor_ort'); assert.equal(falten(c).dinge['q.buch.zaehlbuch'].halter, 'pc')
  antwort(c, [{ t: 'wesen', id: 'anker.brunnen', name: 'Brunnen' }, { t: 'wesen', id: 'haendler.marl', name: 'Marl' }])
  assert.deepEqual(abgelehnt(c).slice(-2), ['reservierte_identitaet', 'reservierte_identitaet'])
})

test('H5 · R22: Tod durch andere nach eigener Kapitulation lässt „ergeben“ stehen (Tabu wortbruch:true trifft nicht); stirbt ohne Urheber zählt nicht als Jagd', () => {
  const q = V('wort', [{ id: 'gestellt', frage: 'AUSGANG', ziel: 'q.wort.varr', wie: ['ergeben'], text: 'g' }],
    [weg('wort', ['gestellt'], 80, { tabu: [{ frage: 'AUSGANG', ziel: 'q.wort.varr', wortbruch: true }] })])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'wesen', id: 'q.wort.varr', name: 'Varr' }, { t: 'ende', id: 'q.wort.varr', wie: 'ergeben', von: 'pc' }, { t: 'stirbt', id: 'q.wort.varr', von: 'fremd' }, { t: 'abgabe', id: 'wort' }])
  assert.equal(falten(c).gold, 80)
  const w = chat(welt()); annehmen(w, woelfe('w', 1))
  spielzug(w, [{ t: 'wesen', id: 'wild.w1', familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'stirbt', id: 'wild.w1' }])
  assert.equal(eva(w, 'w').schritte.jagd.erfuellt, false)
})

test('H6 · R23: Ergibt sich die Anführerin vor dem Aushang der Stätte, übernimmt das Feld {pc, ergeben}; spätere Feldereignisse sind feld_schon_aufgeloest, die alte Tat zahlt nicht', () => {
  const st = { 'turm.marl': { instanz: 1, felder: ['knechte', 'mabry'], kopf: 'mabry', wesen: { mabry: 'q.turm.mabry' } } }
  const q = V('turm', [{ id: 'gestellt', frage: 'AUSGANG', ebene: 'turm.marl', feld: 'mabry', wie: ['ergeben'], text: 'g' }], [weg('v', ['gestellt'], 140)], { staetten: st })
  const c = chat(welt())
  spielzug(c, [{ t: 'wesen', id: 'q.turm.mabry', name: 'Mabry' }, { t: 'ende', id: 'q.turm.mabry', wie: 'ergeben', von: 'pc' }, { t: 'aushang', v: q }, { t: 'annahme', id: 'turm' },
    { t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'mabry', von: 'pc', wie: 'ergeben' }])
  const s = falten(c)
  assert.deepEqual([s.ebenen['turm.marl'].fortschritt.mabry, s.ebenen['turm.marl'].feldWie.mabry], ['pc', 'ergeben'])
  assert.equal(abgelehnt(c).at(-1), 'feld_schon_aufgeloest')
  assert.equal(auswerten(s, s.vertraege.turm).schritte.gestellt.unmoeglich, true, 'die Kapitulation lag vor der Annahme')
})

test('H7 · R24: Posten ohne Wachbeginn: wer beim vorigen Schritt dort steht, ist angekommen; wer danach vor der Frist geht, hat ihn gebrochen; zurückkommen heilt nichts', () => {
  const q = V('w', [{ id: 'x', frage: 'AUSGANG', ziel: 'q.w.x', text: 'x' }, ort('p', 'ort.p', { halten: { bis: 900 } })], [weg('v', ['x', 'p'], 60)])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.p' }, { t: 'wesen', id: 'q.w.x', name: 'X' }, { t: 'ende', id: 'q.w.x', wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: 'ort.q' },
    { t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 900 }])
  const r = eva(c, 'w').schritte.p; assert.deepEqual([r.unmoeglich, r.warum], [true, 'Posten vor Ablauf verlassen'])
})

test('H8 · R25: Eine geordnete Populationsjagd zählt nur Wölfe nach dem vorigen Schritt', () => {
  const q = V('j', [ort('koppel', 'ort.koppel'), { id: 'jagd', frage: 'AUSGANG', familie: 'wolf', gebiet: 'g', n: 1, text: 'j' }], [weg('v', ['koppel', 'jagd'], 60)])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [...wolf(1), { t: 'reise', nach: 'ort.koppel' }]); assert.equal(eva(c, 'j').schritte.jagd.erfuellt, false)
  spielzug(c, wolf(2)); assert.equal(eva(c, 'j').bereit, true)
})

test('H9 · R26: Edit vor dem Auftritt nimmt die Aufdeckung zurück – die verdeckte Wahl ist wieder nicht wählbar, der Preis wird nicht gebucht', () => {
  const q = V('hof', [ort('hof', 'ort.hof'), { id: 'w', frage: 'WAHL', optionen: ['zahlen', 'nein'], preis: { zahlen: 30 }, frei: true, sichtbar: false, text: 'w' }],
    [weg('voll', ['hof', 'w'], 50, { wahl: { w: 'zahlen' } })], { buehne: [{ nach: 'hof', fakt: 'Der Wirt nennt den Preis.', zeigt: ['w'], schafft: [] }] })
  const c = chat(welt({ gold: 40 })); annehmen(c, q)
  const i = spielzug(c, [{ t: 'reise', nach: 'ort.hof' }, { t: 'wahl', id: 'hof', schritt: 'w', option: 'zahlen' }])
  assert.equal(falten(c).gold, 10)
  bearbeite(c, i, [{ t: 'reise', nach: 'ort.markt' }, { t: 'wahl', id: 'hof', schritt: 'w', option: 'zahlen' }])
  const s = falten(neuLaden(c)); assert.equal(s.gold, 40); assert.equal(s.abgelehnt.at(-1).warum, 'wahl_noch_nicht_moeglich')
})

test('H10 · R27: ausser sieht einen Ziel-Tod vor der Annahme; ein Eintrag mit eigener id wird als solcher gemerkt; ein Ziel-Tod durch andere unterdrückt ihn nicht', () => {
  const mk = () => V('fuchs', [ort('bau', 'ort.bau'), { id: 'tot', frage: 'AUSGANG', ziel: 'q.alt.fuchs', frei: true, sichtbar: false, text: 't' }], [weg('v', ['bau'], 20)],
    { buehne: [{ id: 'jaeger', nach: 'bau', ausser: ['tot'], fakt: 'Der Jäger wartet noch auf den Fuchs.', schafft: [{ t: 'wesen', id: 'q.fuchs.jaeger', name: 'Jäger' }] }] })
  const lauf = von => { const c = chat(welt()); spielzug(c, [{ t: 'wesen', id: 'q.alt.fuchs', name: 'Fuchs' }, { t: 'ende', id: 'q.alt.fuchs', wie: 'getoetet', von }]); annehmen(c, mk()); spielzug(c, [{ t: 'reise', nach: 'ort.bau' }]); return falten(c) }
  assert.equal(lauf('pc').wesen['q.fuchs.jaeger'], undefined)
  const s = lauf('fremd'); assert.ok(s.wesen['q.fuchs.jaeger']); assert.deepEqual(Object.keys(s.vertraege.fuchs.auftritte), ['jaeger'])
})

test('H11 · R28: Hält der Empfänger den Ring schon, nimmt sein späterer Tod die Übergabe nicht zurück', () => {
  const q = V('ring', [ort('kapelle', 'ort.kapelle'), { id: 'ring', frage: 'SACHE', sache: 'q.ring.ring', an: 'q.ring.bruder', frei: true, text: 'r' }], [weg('v', ['kapelle', 'ring'], 50)],
    { buehne: [{ nach: 'kapelle', fakt: 'f', schafft: [{ t: 'wesen', id: 'q.ring.bruder', name: 'Bruder' }, { t: 'ding', id: 'q.ring.ring', name: 'Ring', halter: 'pc' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.kapelle' }, { t: 'gibt', id: 'q.ring.ring', an: 'q.ring.bruder' }, { t: 'stirbt', id: 'q.ring.bruder', von: 'fremd' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'ring' }])
  assert.equal(falten(c).gold, 50)
})

test('H12 · R29: Tötet Alaric das Schonziel nach dem Aushang, aber vor der Annahme, trägt der Aushang NUR TEILSTUFE; Brett, Siegel und Annahme stimmen überein', () => {
  const q = V('schon', [ort('hof', 'ort.hof', { frei: true }), ort('spur', 'ort.spur', { frei: true })],
    [weg('mild', ['hof'], 80, { tabu: [{ frage: 'AUSGANG', ziel: 'q.alt.bote', wie: ['getoetet'] }] })], { teil: { id: 'teil', name: 't', braucht: ['spur'], gold: 30, xp: 100 } })
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: q }, { t: 'wesen', id: 'q.alt.bote', name: 'Bote' }, { t: 'ende', id: 'q.alt.bote', wie: 'getoetet', von: 'pc' }])
  const s = falten(c); assert.equal(brett(s, HALLE).offen[0].hinweis, 'NUR TEILSTUFE'); assert.equal(ansicht(s, s.vertraege.schon).siegel, 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'annahme', id: 'schon' }, { t: 'reise', nach: 'ort.hof' }, { t: 'reise', nach: 'ort.spur' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'schon' }])
  assert.equal(falten(c).gold, 30)
})

test('H13 · R30: Räumt Alaric eine Einmalstätte nach der Annahme, aber vor dem vorigen Schritt, nennt der Grund ihn und den vorigen Schritt', () => {
  const q = V('st', [ort('hof', 'ort.hof'), { id: 'raeumen', frage: 'AUSGANG', ebene: 'hof.st', text: 'r' }], [weg('v', ['hof', 'raeumen'], 90)], { staetten: { 'hof.st': { instanz: 1, felder: ['a'] } } })
  const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'ebene.feld', ebene: 'hof.st', instanz: 1, feld: 'a', von: 'pc' }, { t: 'reise', nach: 'ort.hof' }])
  const r = eva(c, 'st').schritte.raeumen; assert.equal(r.unmoeglich, true); assert.match(r.warum, /^von Alaric vor dem vorigen Schritt geräumt/)
})

test('H14 · R31: Neuaushang nach Aufgabe ist erlaubt, nach Erledigung nicht; doppelte Schritt-IDs sind ungültig; waehleSwipe verlangt eine ganze Zahl', () => {
  const c = chat(welt()); annehmen(c, woelfe('a', 1)); spielzug(c, [{ t: 'aufgabe', id: 'a' }]); annehmen(c, woelfe('a', 1))
  assert.equal(falten(c).vertraege.a.status, 'aktiv')
  spielzug(c, [...wolf(1, 'dusk-02c').map(e => e.t === 'wesen' ? { ...e, stufe: 5 } : e), { t: 'abgabe', id: 'a' }, { t: 'aushang', v: woelfe('a', 1) }])
  assert.equal(abgelehnt(c).at(-1), 'schon_ausgehaengt'); assert.equal(falten(c).gold, 120)
  spielzug(c, [{ t: 'aushang', v: V('d', [ort('o', 'ort.o'), ort('o', 'ort.p')], [weg('v', ['o'], 1)]) }]); assert.equal(abgelehnt(c).at(-1), 'vertrag_ungueltig: schritt_doppelt')
  antwort(c, []); assert.throws(() => waehleSwipe(c, 0.5)); assert.throws(() => waehleSwipe(c, '0'))
})

test('H15 · Determinismus: Swipes mit erzählten Figuren, erzählten Reisen und Behauptungen, hin und her gewählt, Reload und doppeltes Falten ergeben denselben Zustand', () => {
  const c = chat(welt({ gold: 50 })); annehmen(c, laternen(), woelfe('w', 2))
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, ...wolf(1, 'dusk-02c')])
  antwort(c, [{ t: 'wesen', id: 'npc.hirte', name: 'Hirte' }, { t: 'reise', nach: HALLE }], 'A')
  wische(c, [{ t: 'behauptung', text: 'Drei Wölfe liegen tot.' }, { t: 'stirbt', id: 'q.laternen.tamsin' }], 'B')
  const bild = c => { const s = falten(c); return JSON.stringify([s.gold, s.hier, s.wesen, s.dinge, s.vertraege, s.abgelehnt, s.log, [...s.gefolge]]) }
  const b1 = bild(c); waehleSwipe(c, 0); const a1 = bild(c); waehleSwipe(c, 1)
  assert.equal(bild(c), b1); assert.equal(bild(neuLaden(c)), b1); waehleSwipe(c, 0); assert.equal(bild(neuLaden(c)), a1)
})

test('H16 · Doppelte Abgabe über Edit und Reload zahlt genau einmal', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }])
  const i = spielzug(c, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen' }, { t: 'abgabe', id: 'laternen' }])
  bearbeite(c, i, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen' }]); antwort(c, [{ t: 'behauptung', text: 'Die Gilde zahlt doppelt.' }])
  const s = falten(neuLaden(c)); assert.deepEqual([s.gold, s.auszahlungen], [180, 1])
})

// =================================================================== Befunde gegen v2.2 (todo, mit erwarteter Entscheidung)

test('V1 · Regression R24 · Posten prüft traegt und mit nicht mehr: der Singnacht-Weg zahlt ohne das Prisma, das Geleit-Posten ohne die Person', {
  todo: 'Befund (hoch, Regression): wache() filtert die Ankünfte nur nach k.ort; traegt, mit (und bis) aus der ORT-Tabelle fallen für Posten weg. ' +
    'v2.1 prüfte sie über passt(). Folge in abenteuer/singnacht.mjs: Weg „geborgen“ zahlt 340 G / 3750 XP, obwohl Alaric das Prisma nie genommen hat. ' +
    'Vorschlag: In wache() Ankünfte über dieselbe Bedingung wie ORT filtern (mit/traegt/bis); die Anwesenheit beim vorigen Schritt nur zählen, ' +
    'wenn das Ding zu diesem Zeitpunkt bei Alaric liegt bzw. die Person im Gefolge ist.'
}, () => {
  const c = chat(welt()); annehmen(c, nacht())
  spielzug(c, [{ t: 'reise', nach: 'ort.tor' }, { t: 'zeit', minute: NS - 120 }, { t: 'reise', nach: 'ort.kammer' }, { t: 'zeit', minute: NS }, { t: 'zeit', minute: NE },
    { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'nacht' }])
  const s = falten(c); assert.equal(s.dinge['q.nacht.prisma'].halter, 'q.nacht.wartin')
  assert.equal(s.gold, 0, 'ohne das Prisma ist die Nacht nicht gehalten')
  const g = V('obhut', [ort('p', 'ort.p', { mit: 'q.obhut.kind', halten: { bis: 900 } })], [weg('v', ['p'], 60)])
  const d = chat(welt()); annehmen(d, g)
  spielzug(d, [{ t: 'wesen', id: 'q.obhut.kind', name: 'Kind', ort: HALLE }, { t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 900 }])
  assert.equal(eva(d, 'obhut').schritte.p.erfuellt, false, 'das Kind blieb in der Halle')
})

test('V2 · Regression R24 · Posten nach einem Schritt, der während der Wache einrastet: Anwesenheit wird mit der Minute des vorigen Schritts statt der Ankunft gemessen', {
  todo: 'Befund (hoch, Regression): wache() setzt für die Anwesenheit beim vorigen Schritt minute = minuteBei(ab). Liegt der vorige Schritt nach halten.ab ' +
    '(Kampf während der Wache) oder ist er dasselbe Zeitereignis (Posten nach Posten, ein Zeitsprung), gilt der seit Stunden anwesende Wächter als ' +
    '„nicht rechtzeitig auf dem Posten“ bzw. „Zeitfenster geschlossen“. Singnacht: Wer um 20 Uhr mit dem Prisma in der Kammer ist und die Engine-Zeit ' +
    'auf 23 Uhr stellt (oder bis zum Morgen wartet), verliert die Nacht (TEILSTUFE). v2.1 entschied alle drei Fälle richtig. Vorschlag: Für die ' +
    'Anwesenheit die tatsächliche Ankunftsminute (letzte Engine-Reise an k.ort vor ab, sonst Startminute) verwenden; „zu spät“ nur an echten Ankünften ' +
    'nach ab messen; die Frist darf dasselbe Ereignis wie der vorige Schritt sein (wie bei AUSGANG: gleiche Position trägt zwei Schritte).'
}, () => {
  const c = chat(welt()); annehmen(c, nacht())
  spielzug(c, [{ t: 'reise', nach: 'ort.tor' }, { t: 'gibt', id: 'q.nacht.prisma', an: 'pc' }, { t: 'zeit', minute: NS - 120 }, { t: 'reise', nach: 'ort.kammer' },
    { t: 'zeit', minute: NS + 60 }, { t: 'zeit', minute: NE }])
  assert.equal(eva(c, 'nacht').bereit, true, 'seit 20 Uhr mit dem Prisma in der Kammer, bis zum Morgen geblieben')
  const k = V('k', [{ id: 'x', frage: 'AUSGANG', ziel: 'q.k.dieb', text: 'x' }, ort('p', 'ort.p', { halten: { ab: 20 * 60, bis: 30 * 60 } })], [weg('v', ['x', 'p'], 60)])
  const d = chat(welt()); annehmen(d, k)
  spielzug(d, [{ t: 'zeit', minute: 19 * 60 }, { t: 'reise', nach: 'ort.p' }, { t: 'wesen', id: 'q.k.dieb', name: 'Dieb' }, { t: 'zeit', minute: 21 * 60 },
    { t: 'ende', id: 'q.k.dieb', wie: 'getoetet', von: 'pc' }, { t: 'zeit', minute: 30 * 60 }])
  assert.equal(eva(d, 'k').bereit, true, 'den Dieb während der Wache gestellt, die Wache nie verlassen')
  const z = V('z', [ort('p1', 'ort.p', { halten: { bis: 600 } }), ort('p2', 'ort.p', { halten: { bis: 900 } })], [weg('v', ['p1', 'p2'], 60)])
  const e = chat(welt()); annehmen(e, z); spielzug(e, [{ t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 900 }])
  assert.equal(eva(e, 'z').bereit, true, 'ein Zeitsprung trägt beide Posten')
})

test('V3 · Regression R22 · „Wortbruch“ an einer Kreatur: ein vertriebener Krähenhahn kehrt zurück und fällt durch Alaric → der schon erfüllte Schritt wird unmöglich', {
  todo: 'Befund (hoch, Regression; auch in abenteuer/start_glassmere, start_alderwatch, singnacht als Modul-todo gemeldet): ausgangVon wertet jede Tötung durch ' +
    'Alaric nach eigenem „geflohen“ als Wortbruch, auch bei Tieren und Geistern, die kein Wort geben. Ein Schritt wie [getoetet, geflohen] war erfüllt ' +
    'und wird rückwirkend „nach dem Abzug getötet“. v2.1 kannte den Nachtod nur nach „ergeben“. Vorschlag: Wortbruch nur nach „ergeben“ (oder bei ' +
    'Wesen mit vorlage/Person-Rolle); nach eigenem „geflohen“ einer Kreatur bleibt der frühere Ausgang stehen bzw. gilt der Tod als gewöhnliches „getötet“. ' +
    'Zusätzlich: wortbruch:true soll ihn erlauben können (R22-Text), nicht nur verlangen.'
}, () => {
  const q = V('hahn', [ort('turm', 'ort.turm'), { id: 'frei', frage: 'AUSGANG', ziel: 'q.hahn.hahn', wie: ['getoetet', 'geflohen'], frei: true, text: 'f' }], [weg('v', ['turm', 'frei'], 50)],
    { buehne: [{ nach: 'turm', fakt: 'Ein Krähenhahn hockt im Gebälk.', schafft: [{ t: 'wesen', id: 'q.hahn.hahn', name: 'Krähenhahn', familie: 'raptor', rolle: 'gegner' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.turm' }, { t: 'ende', id: 'q.hahn.hahn', wie: 'geflohen', von: 'pc' }])
  assert.equal(eva(c, 'hahn').bereit, true)
  spielzug(c, [{ t: 'ende', id: 'q.hahn.hahn', wie: 'getoetet', von: 'pc' }])
  assert.equal(eva(c, 'hahn').bereit, true, 'ein Tier bricht kein Wort')
})

test('V4 · Regression R27 · ausser im Weltzustand zählt alte, schon bezahlte Jagden: der Schäfer erscheint nie, der verdeckte Bau bleibt still verdeckt (OFFEN)', {
  todo: 'Befund (mittel, Regression): buehnenauftritte wertet ausser-AUSGANG-Schritte mit {ab:-Infinity, tabu:true} und ohne benutzt aus. Das ist für Ziele gedacht, ' +
    'trifft aber auch Populationen und Ebenen: Zwei Wölfe, die Alaric vor Wochen für einen erledigten Vertrag erlegt hat, unterdrücken den Eintrag des neuen ' +
    'Vertrags für immer; dessen verdeckter Schritt wird nie aufgedeckt und die Karte steht still auf OFFEN (machbar meldet nichts). v2.1 zeigte den Auftritt. ' +
    'Vorschlag: Weltzustand nur für AUSGANG mit ziel (und Feld); Population/Ebene in ausser wie in auswerten (ab Annahme, verbrauchte Wesen ausgenommen).'
}, () => {
  const alt = V('alt', [{ id: 'jagd', frage: 'AUSGANG', familie: 'wolf', gebiet: 'g', n: 2, text: 'j' }], [weg('v', ['jagd'], 50)])
  const q = V('neu', [ort('koppel', 'ort.koppel'), { id: 'jagd', frage: 'AUSGANG', familie: 'wolf', gebiet: 'g', n: 2, frei: true, text: 'j' }, ort('bau', 'ort.bau', { sichtbar: false, frei: true })],
    [weg('v', ['koppel', 'jagd', 'bau'], 120)],
    { buehne: [{ nach: 'koppel', ausser: ['jagd'], fakt: 'Der Schäfer zeigt die frischen Spuren zum Bau.', zeigt: ['bau'], schafft: [{ t: 'wesen', id: 'q.neu.schaefer', name: 'Schäfer' }] }] })
  const c = chat(welt()); annehmen(c, alt); spielzug(c, [...wolf(1), ...wolf(2), { t: 'abgabe', id: 'alt' }])
  annehmen(c, q); spielzug(c, [{ t: 'reise', nach: 'ort.koppel' }])
  const s = falten(c)
  assert.ok(s.wesen['q.neu.schaefer'], 'für den neuen Vertrag ist noch kein Wolf erlegt')
  assert.deepEqual(ansicht(s, s.vertraege.neu).schritte.map(x => x.id), ['koppel', 'jagd', 'bau'])
})

test('V5 · Regression R31 · Vertragsprüfung wirft bei einer Liste in falscher Form: spielzug wirft statt abzulehnen, bearbeite verliert den Verlauf, ein gespeicherter Chat faltet nicht mehr', {
  todo: 'Befund (mittel, Regression): vertragFehler ruft (liste ?? []).some(...) auf; ist zeigt/ausser eine Zeichenkette oder tabu ein Objekt, wirft anwenden() ' +
    'TypeError. Folgen: spielzug wirft statt „vertrag_ungueltig“; bearbeite kappt c.msgs zuerst und wirft dann (der spätere Verlauf ist weg, die Bearbeitung ' +
    'nicht gespeichert); ein Chat mit so einem Aushang, der unter v2.1 gespeichert wurde (v2.1 faltete ihn), ist unter v2.2 bei jedem Lesen unfaltbar. ' +
    'R31 sollte gerade solche Daten abweisen. Vorschlag: Array.isArray für zeigt, ausser, tabu, schafft, optionen, felder prüfen („vertrag_ungueltig: ' +
    'form:<feld>“); bearbeite erst nach erfolgreichem Entwurf kappen.'
}, () => {
  const q = V('z', [ort('o', 'ort.o')], [weg('v', ['o'], 10)], { buehne: [{ nach: 'o', fakt: 'f', zeigt: 'o', schafft: [] }] })
  const t = V('t', [ort('o', 'ort.o')], [weg('v', ['o'], 10, { tabu: { frage: 'ORT', ort: 'ort.x' } })])
  const c = chat(welt()); spielzug(c, [{ t: 'reise', nach: 'ort.a' }]); antwort(c, []); spielzug(c, [{ t: 'reise', nach: 'ort.b' }])
  assert.doesNotThrow(() => bearbeite(c, 2, [{ t: 'aushang', v: q }, { t: 'aushang', v: t }]))
  assert.equal(c.msgs.length, 3); assert.deepEqual(abgelehnt(c).map(w => w.split(':')[0]), ['vertrag_ungueltig', 'vertrag_ungueltig'])
  const gespeichert = neuLaden({ welt: welt(), msgs: [{ rolle: 'spieler', swipes: [{ text: '', ereignisse: [{ t: 'aushang', v: q }] }], sel: 0 }] })
  assert.doesNotThrow(() => falten(gespeichert))
})

test('V6 · Reload-Abweichung (R31) · NaN/Infinity in einem Aushang oder in der Engine-Zeit: vor dem Reload abgelehnt bzw. angenommen, danach umgekehrt', {
  todo: 'Befund (mittel, teils Regression): spielzug speichert Ereignisse roh, neuLaden geht über JSON (NaN/Infinity → null). Ein Aushang mit bis: NaN ist vor ' +
    'dem Reload vertrag_ungueltig, danach (bis: null = kein Fenster) gelistet und annehmbar; ein zeit-Ereignis mit NaN setzt s.minute = NaN (Fenster und ' +
    'Aushangdauer schließen nie mehr), nach dem Reload ist es zeit_rueckwaerts. Vorschlag: spielzug/antwort normalisieren Ereignisse beim Speichern ' +
    '(JSON-Rundreise oder Prüfung), zeit verlangt eine endliche Zahl (sonst zeit_ungueltig).'
}, () => {
  const q = V('n', [ort('o', 'ort.o', { bis: NaN })], [weg('v', ['o'], 10)])
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: q }, { t: 'zeit', minute: NaN }])
  const vorher = falten(c), nachher = falten(neuLaden(c))
  assert.deepEqual(Object.keys(nachher.vertraege), Object.keys(vorher.vertraege))
  assert.deepEqual(nachher.abgelehnt.map(x => x.warum), vorher.abgelehnt.map(x => x.warum))
  assert.ok(Number.isFinite(vorher.minute), 'Engine-Zeit bleibt eine Zahl')
})

test('V7 · Lücke R21 · Erzählte Figur mit Atlas-ID (dusk./vale./cael./ash./loc.): die Zollkiste am Marl Watch wird aus der Halle geholt und abgeliefert', {
  todo: 'Befund (hoch): RESERVIERT_ERZAEHLT deckt nur q./ort./town./halle./haendler./anker. ab. Atlasorte und Dungeons heißen aber dusk.marl-watch, ' +
    'cael.moult-shelf, vale.grey-cross, loc.… (FORMAT §1.8). Nennt der Erzähler „den Turm“ als Figur mit dieser ID, ordnet halterArt die Orts-ID als Wesen ' +
    'ohne Ort ein: Geber- und Empfängerprüfung (R20) entfallen, Dinge an diesem Ort sind aus jeder Entfernung greifbar. Betroffen: zoellner, marl_watch ' +
    '(Kiste/Siegel am Turm), kristallbrut (Brutstein am Shelf), eidbrecher (Glas am Beacon). Vorschlag: erzählte Figuren bekommen einen eigenen ' +
    'Namensraum (z. B. nur npc.-IDs) oder alle Atlas-IDs/IDs von Ding-Haltern sind reserviert; zusätzlich zählen erzählte Wesen nie als Halter.'
}, () => {
  const TURM = 'dusk.marl-watch'
  const q = V('zoll', [ort('turm', TURM), { id: 'kiste', frage: 'SACHE', sache: 'q.zoll.kiste', frei: true, text: 'k' }], [weg('v', ['turm', 'kiste'], 120)],
    { buehne: [{ nach: 'turm', fakt: 'Die Zollkiste steht neben der Treppe.', schafft: [{ t: 'ding', id: 'q.zoll.kiste', name: 'Zollkiste', halter: TURM }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'reise', nach: HALLE }, { t: 'gibt', id: 'q.zoll.kiste', an: 'pc' }])
  assert.equal(abgelehnt(c).at(-1), 'nicht_vor_ort', 'ohne Erzählung hält R20')
  antwort(c, [{ t: 'wesen', id: TURM, name: 'der alte Turmwächter' }], 'Der Turm selbst scheint zu flüstern.')
  spielzug(c, [{ t: 'gibt', id: 'q.zoll.kiste', an: 'pc' }, { t: 'gibt', id: 'q.zoll.kiste', an: 'gilde' }, { t: 'abgabe', id: 'zoll' }])
  const s = falten(c); assert.equal(s.dinge['q.zoll.kiste'].halter, TURM); assert.equal(s.gold, 0)
})

test('V8 · XP-Fehler · Ein Folgevertrag mit derselben Begleitperson zahlt für das neue Geleit keine XP (perf geleit:<id> gilt vertragsübergreifend)', {
  todo: 'Befund (mittel, nicht Regression): perf-Schlüssel geleit:<person> und sache:<ding> enthalten weder Vertrag noch Ziel. Ein zweites, echtes Geleit ' +
    'derselben Person (abenteuer/luchslinie_jagdhaus → luchslinie_folge mit q.luchslinie.tobin) oder eine zweite Bergung desselben Dings gilt als ' +
    '„dieselbe Tat“: Gold ja, XP 0. Vorschlag: geleit:<person>:<ort>:<ankunfts-pos> bzw. sache:<ding>:<strecken-beginn> (die Tat, nicht die Identität).'
}, () => {
  const a = V('a', [ort('weide', 'ort.weide', { mit: 'q.lage.tobin' })], [weg('v', ['weide'], 100)])
  const b = V('b', [ort('heide', 'ort.heide', { mit: 'q.lage.tobin' })], [weg('v', ['heide'], 100)])
  const c = chat(welt()); spielzug(c, [{ t: 'wesen', id: 'q.lage.tobin', name: 'Tobin' }, { t: 'folgt', id: 'q.lage.tobin', an: true }])
  annehmen(c, a); spielzug(c, [{ t: 'reise', nach: 'ort.weide' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'a' }])
  annehmen(c, b); spielzug(c, [{ t: 'reise', nach: 'ort.heide' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'b' }])
  const s = falten(c); assert.equal(s.gold, 200); assert.equal(s.xp, 600, 'zwei Geleite an zwei Orte sind zwei Taten')
})

test('V9 · Lohn ohne Tat · Ein Ding, das für einen erledigten Vertrag schon am Schalter liegt, erfüllt jede spätere SACHE sofort (zweiter Goldlohn)', {
  todo: 'Befund (mittel, nicht Regression): SACHE ist ein Zustand und rastet frühestens mit der Annahme ein; die Abgabe zieht das Ding nicht ein. Ein zweiter ' +
    'Vertrag mit derselben SACHE (Folge-/Paarvertrag ohne Bühnen-Umsetzung, Neuaushang unter anderer ID) ist sofort BEREIT und zahlt Gold ohne Tat ' +
    '(XP 0 über perf). exklusiv sperrt nur gleichzeitig aktive Verträge. Vorschlag: Die Abgabe zieht SACHE-Dinge ein (halter „eingezogen“ bzw. ' +
    'verbraucht-Menge wie bei Wesen), oder SACHE verlangt eine Strecke, die nach der Annahme begann.'
}, () => {
  const sache = id => V(id, [{ id: 's', frage: 'SACHE', sache: 'q.x.brief', text: 's' }], [weg('v', ['s'], 100)])
  const c = chat(welt()); spielzug(c, [{ t: 'ding', id: 'q.x.brief', name: 'Brief', halter: 'pc' }]); annehmen(c, sache('a')); spielzug(c, [{ t: 'abgabe', id: 'a' }])
  annehmen(c, sache('b')); spielzug(c, [{ t: 'abgabe', id: 'b' }])
  assert.equal(falten(c).gold, 100, 'ein Brief, eine Lieferung')
})

test('V10 · Stiller Softlock (R25) · Ein Ziel, das vor dem vorigen Schritt fiel, bleibt „vor dem vorigen Schritt geschehen“ und OFFEN, obwohl es nie wieder fallen kann', {
  todo: 'Befund (mittel, nicht Regression): R25 macht eine zu frühe WAHL unmöglich und R24 einen Posten mit vergangener Frist, aber AUSGANG mit ziel liefert ' +
    'nur {erfuellt:false} ohne unmoeglich (ebenso der allgemeine Nachtest r.at < ab). Ein Toter stirbt nicht zweimal: Karte OFFEN, Abnahme nie, Teilstufe ' +
    'nie automatisch. Vorschlag: Ziel mit wirksamem Ausgang vor ab → unmoeglich („vor dem vorigen Schritt bezwungen“), wie WAHL.'
}, () => {
  const q = V('k', [ort('spur', 'ort.spur'), { id: 'x', frage: 'AUSGANG', ziel: 'q.k.x', text: 'x' }], [weg('v', ['spur', 'x'], 60)])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'wesen', id: 'q.k.x', name: 'X' }, { t: 'ende', id: 'q.k.x', wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: 'ort.spur' }])
  assert.equal(eva(c, 'k').schritte.x.unmoeglich, true); assert.equal(siegel(c, 'k'), 'UNERFÜLLBAR')
})

test('V11 · Reihenfolge-Leck · Ein geordneter Schritt nach einem unerfüllten rastet ein: seine Bühne feuert und deckt auf, bevor der erste Schritt getan ist', {
  todo: 'Befund (mittel, nicht Regression): auswerten setzt vorher nur bei erfüllten Schritten weiter; nach einem unerfüllten Schritt prüft der nächste ab dem ' +
    'letzten erfüllten (hier: der Annahme). Der Weg zahlt zwar erst nach allen Schritten, aber Bühnenauftritte, Aufdeckungen, WAHL.nach und die Karte ' +
    'laufen außer der Reihe (Wächter und Kellerschritt erscheinen, ohne dass Alaric je an Ort a war). Vorschlag: Ist ein geordneter Schritt unerfüllt, ' +
    'sind alle späteren geordneten Schritte „noch nicht an der Reihe“ (ab = null bzw. ∞).'
}, () => {
  const q = V('r', [ort('a', 'ort.a'), ort('b', 'ort.b'), ort('c', 'ort.c', { sichtbar: false })], [weg('v', ['a', 'b', 'c'], 60)],
    { buehne: [{ nach: 'b', fakt: 'Im Keller wartet ein Wächter.', zeigt: ['c'], schafft: [{ t: 'wesen', id: 'q.r.waechter', name: 'Wächter' }] }] })
  const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'reise', nach: 'ort.b' }])
  const s = falten(c)
  assert.equal(auswerten(s, s.vertraege.r).schritte.b.erfuellt, false); assert.equal(s.wesen['q.r.waechter'], undefined)
})

test('V12 · R25 · Eine zu früh getippte geordnete WAHL wird angenommen, ihr Preis gebucht – und der Vertrag ist danach UNERFÜLLBAR', {
  todo: 'Befund (mittel, gewollte Folge von R25, aber spielerfeindlich): Das wahl-Ereignis prüft nur nach und Aufdeckung, nicht die Reihenfolge. Die Engine ' +
    'nimmt den Befehl an, bucht 30 Gold und erklärt die Frage dann für „vor dem vorigen Schritt entschieden“. Vorschlag: Vor dem vorigen geordneten Schritt ' +
    'lehnt das wahl-Ereignis mit wahl_noch_nicht_moeglich ab (wie bei nach und R26), kein Preis.'
}, () => {
  const q = V('w', [ort('a', 'ort.a'), { id: 'route', frage: 'WAHL', optionen: ['zahlen', 'kampf'], preis: { zahlen: 30 }, text: 'r' }],
    [weg('kauf', ['a', 'route'], 100, { wahl: { route: 'zahlen' } }), weg('sturm', ['a', 'route'], 80, { wahl: { route: 'kampf' } })])
  const c = chat(welt({ gold: 50 })); annehmen(c, q); spielzug(c, [{ t: 'wahl', id: 'w', schritt: 'route', option: 'zahlen' }, { t: 'reise', nach: 'ort.a' }])
  assert.equal(abgelehnt(c).at(0), 'wahl_noch_nicht_moeglich'); assert.equal(falten(c).gold, 50); assert.equal(siegel(c, 'w'), 'OFFEN')
})

test('V13 · machbar vs. Siegel (R26/R29) · Die Begleitperson ist vor dem Aushang tot: das Brett hängt offen aus, die Annahme gelingt, danach UNERFÜLLBAR', {
  todo: 'Befund (mittel, nicht Regression; Geschwister des Modulbefunds „verlorene SACHE“): gesperrt() kennt nur Fenster, Ebene und Ziel. Eine tote Person in ' +
    'ORT.mit (FORMAT §3 nennt „Person tot“ ausdrücklich als Fall, in dem Siegel und Abnahme übereinstimmen sollen), ein toter SACHE-Empfänger, ' +
    'ein schon bewegtes unberuehrt-Ding oder ein anders entschiedenes Feld nehmen den Aushang nicht ab. Vorschlag: gesperrt() wertet jeden Schritt wie ' +
    'auswerten mit ab = ∞ aus und übernimmt unmoeglich als Abnahmegrund (z. B. person_tot, sache_verloren).'
}, () => {
  const q = V('h', [ort('furt', 'ort.furt'), ort('heim', HALLE, { mit: 'q.alt.oda', sichtbar: false })], [weg('v', ['furt', 'heim'], 100)],
    { buehne: [{ nach: 'furt', fakt: 'Oda wartet an der Furt.', zeigt: ['heim'], schafft: [{ t: 'wesen', id: 'q.alt.oda', name: 'Oda' }] }] })
  const c = chat(welt()); spielzug(c, [{ t: 'wesen', id: 'q.alt.oda', name: 'Oda' }, { t: 'stirbt', id: 'q.alt.oda', von: 'fremd' }, { t: 'aushang', v: q }])
  assert.equal(brett(falten(c), HALLE).offen.length, 0, 'niemand kann Oda mehr heimbringen')
  spielzug(c, [{ t: 'annahme', id: 'h' }]); assert.equal(falten(c).vertraege.h.status, 'gelistet')
})

test('V14 · Lücke R19 · Wesen aus einem Feld haben keinen Engine-Ort: eine bei anderen gefangene Anführerin folgt Alaric aus jeder Entfernung', {
  todo: 'Befund (gering–mittel, nicht Regression): feldAufloesen legt das gekoppelte Wesen ohne ort an; vorOrt() prüft dann nichts (wie bei Populationen). ' +
    'folgt, ende und stirbt von pc wirken aus jeder Entfernung; ein Geleit „Mabry vor den Kronzoll“ braucht den Turm nie. Vorschlag: ausFeld-Wesen ' +
    'erhalten den Ort der Stätte (staette.ort, vgl. Modulbefunde „Feld aus der Ferne“) bzw. s.hier bei von pc; folgt verlangt außerdem einen Ausgang ' +
    'gegenüber Alaric (siehe V16).'
}, () => {
  const st = { 'turm.marl': { instanz: 1, felder: ['knechte', 'mabry'], kopf: 'mabry', wesen: { mabry: 'q.turm.mabry' } } }
  const q = V('turm', [{ id: 'heim', frage: 'ORT', ort: HALLE, mit: 'q.turm.mabry', text: 'h' }], [weg('v', ['heim'], 100)], { staetten: st })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'mabry', von: 'fremd', wie: 'ergeben' }, { t: 'folgt', id: 'q.turm.mabry', an: true },
    { t: 'reise', nach: 'ort.x' }, { t: 'reise', nach: HALLE }])
  assert.equal(abgelehnt(c)[0], 'nicht_vor_ort'); assert.equal(eva(c, 'turm').schritte.heim.erfuellt, false)
})

test('V15 · Stiller Softlock (R26) · Ein verdeckter Schritt, dessen einziger aufdeckender Eintrag per ausser entfallen ist, bleibt für immer „noch nicht aufgedeckt“', {
  todo: 'Befund (gering, nicht Regression; mit R27 häufiger, weil nur noch gezeigte Einträge aufdecken): aufgedeckt() unterscheidet „noch nicht“ und „nie mehr“ nicht. ' +
    'Ist jeder Eintrag, der einen Schritt zeigt, durch ausser oder eine andere Wahl endgültig ausgeschlossen, bleibt der Weg OFFEN, machbar meldet nichts. ' +
    'Vorschlag: aufgedeckt() liefert „nie“ (alle zeigenden Einträge erledigt oder ausgeschlossen) → unmoeglich „nicht mehr erreichbar“; vertragFehler ' +
    'kann zudem warnen, wenn ein Weg einen nur bedingt aufdeckbaren Schritt braucht.'
}, () => {
  const q = V('g', [ort('a', 'ort.a', { frei: true }), ort('b', 'ort.b', { frei: true }), ort('geheim', 'ort.g', { sichtbar: false, frei: true })], [weg('v', ['a', 'geheim'], 60)],
    { buehne: [{ nach: 'a', ausser: ['b'], fakt: 'Der Alte verrät den Weg.', zeigt: ['geheim'], schafft: [] }] })
  const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'reise', nach: 'ort.b' }, { t: 'reise', nach: 'ort.a' }, { t: 'reise', nach: 'ort.g' }])
  const r = eva(c, 'g').schritte.geheim; assert.deepEqual([r.unmoeglich, r.warum], [true, 'nicht mehr erreichbar']); assert.equal(siegel(c, 'g'), 'UNERFÜLLBAR')
})

test('V16 · R20-Analogie · Ein lebender, unbezwungener Gegner folgt auf Befehl: Geleit ohne Kampf', {
  todo: 'Befund (gering, nicht Regression): R20 sagt „ein lebender Gegner ohne Ausgang gibt nichts her“, folgt prüft aber nur lebt und Ort. Ein Weg „X vor Gericht ' +
    'bringen“ ohne eigenen AUSGANG-Schritt zahlt das Geleit eines Gegners, der nie bezwungen wurde (die Module sichern sich heute mit einem ergeben-Schritt ab). ' +
    'Vorschlag: folgt an:true für rolle gegner nur mit wirksamem Ausgang gegenüber Alaric (ergeben), sonst wehrt_sich.'
}, () => {
  const q = V('g', [ort('lager', 'ort.lager'), ort('heim', HALLE, { mit: 'q.g.dieb', frei: true })], [weg('v', ['lager', 'heim'], 100)],
    { buehne: [{ nach: 'lager', fakt: 'Der Dieb zieht das Messer.', schafft: [{ t: 'wesen', id: 'q.g.dieb', name: 'Dieb', rolle: 'gegner' }] }] })
  const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'reise', nach: 'ort.lager' }, { t: 'folgt', id: 'q.g.dieb', an: true }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'g' }])
  assert.equal(falten(c).gold, 0)
})

test('V17 · R22 (bewusste Abweichung) · Alaric richtet einen Banditen hin, der sich anderen ergeben hat: „kein Bandit getötet“ bleibt unverletzt', {
  todo: 'Befund (gering, nicht Regression; im Umbaubericht als Abweichung genannt): ausgangVon behält „ergeben/fremd“, auch wenn Alaric den Gefangenen danach tötet ' +
    '(tot.von = pc). Populations- und Ziel-Tabus mit „getötet“ sehen die Engine-Tötung nicht; der unblutige Weg zahlt. Vorschlag: Für TABU zählt jede Tötung ' +
    'durch Alaric (tot.von = pc) als „getötet“, unabhängig vom vorigen Ausgang; für Lohnschritte bleibt der wirksame Ausgang.'
}, () => {
  const q = V('pass', [ort('pass', 'ort.pass')], [weg('unblutig', ['pass'], 100, { tabu: [{ frage: 'AUSGANG', familie: 'bandit', gebiet: 'g1', n: 1, wie: ['getoetet'] }] })])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'wesen', id: 'wild.b1', familie: 'bandit', gebiet: 'g1', stufe: 3 }, { t: 'ende', id: 'wild.b1', wie: 'ergeben', von: 'fremd' },
    { t: 'ende', id: 'wild.b1', wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: 'ort.pass' }])
  assert.equal(eva(c, 'pass').verbaut.unblutig, true)
})

test('V18 · R31/FORMAT §1.2 · Vertragsprüfung übersieht Bühnen-IDs ohne q., doppelte Eintragsschlüssel und Wahloptionen, die es nicht gibt', {
  todo: 'Befund (gering, nicht Regression): vertragFehler prüft Verweise auf Schritte, aber nicht (a) schafft-IDs mit q.-Präfix (FORMAT §1.2) – eine erzählte Figur ' +
    'mit der freien ID besetzt das Bühnenwesen, es hat dann keinen Engine-Ort und quelle „erzaehlt“; (b) eindeutige Eintragsschlüssel (id „0“ kollidiert mit ' +
    'Index 0, der zweite Auftritt wird auftritt_doppelt); (c) Optionswerte in weg.wahl (ein Weg mit unmöglicher Option bleibt still offen). ' +
    'Vorschlag: alle drei als vertrag_ungueltig (buehne_id, eintrag_doppelt, wahl_option).'
}, () => {
  const a = V('a', [ort('s', 'ort.s')], [weg('v', ['s'], 10)], { buehne: [{ nach: 's', fakt: 'Der Wirt.', schafft: [{ t: 'wesen', id: 'npc.wirt', name: 'Wirt' }] }] })
  const b = V('b', [ort('s', 'ort.s')], [weg('v', ['s'], 10)], { buehne: [{ nach: 's', fakt: 'A', schafft: [] }, { id: '0', nach: 's', fakt: 'B', schafft: [] }] })
  const w = V('w', [{ id: 'x', frage: 'WAHL', optionen: ['ja'], text: 'x' }], [weg('v', ['x'], 10, { wahl: { x: 'vielleicht' } })])
  const c = chat(welt()); spielzug(c, [a, b, w].map(v => ({ t: 'aushang', v })))
  assert.deepEqual(abgelehnt(c).map(x => x.split(':')[0]), ['vertrag_ungueltig', 'vertrag_ungueltig', 'vertrag_ungueltig'])
})

test('V19 · Population · Die Abgabe über einen Ortsweg verbraucht den Wolf des unbenutzten Jagdwegs; die parallele Jagd verliert ihn', {
  todo: 'Befund (gering, nicht Regression): abgabe sammelt perf und benutzteWesen aus allen erfüllten Schritten, nicht nur aus denen des bezahlten Weges. ' +
    'Vorschlag: perf/benutzteWesen nur aus stufe.braucht ableiten.'
}, () => {
  const a = V('a', [ort('hof', 'ort.hof', { frei: true }), { id: 'jagd', frage: 'AUSGANG', familie: 'wolf', gebiet: 'g', n: 1, frei: true, text: 'j' }], [weg('hof', ['hof'], 50), weg('jagd', ['jagd'], 80)])
  const b = V('b', [{ id: 'jagd', frage: 'AUSGANG', familie: 'wolf', gebiet: 'g', n: 1, text: 'j' }], [weg('jagd', ['jagd'], 80)])
  const c = chat(welt()); annehmen(c, a, b)
  spielzug(c, [...wolf(1), { t: 'reise', nach: 'ort.hof' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'a' }, { t: 'abgabe', id: 'b' }])
  const s = falten(c); assert.equal(s.vertraege.a.ergebnis.stufe, 'hof'); assert.equal(s.vertraege.b.status, 'erledigt')
})
