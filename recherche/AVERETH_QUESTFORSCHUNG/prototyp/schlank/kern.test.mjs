// Zuverlässigkeitsliste des Auftrags (research/00_USER_BRIEF.md §6) für ERLEGEN, RAEUMEN, STELLEN. node --test schlank/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { falte, brett, ansicht, wische, bearbeite, neuLaden, wesen, zaehltNicht } from './kern.mjs'
import { auftrag } from './auftrag.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt295.json', import.meta.url)))
const H = 'loc.ashbridge.guild_hall'
const WOLF = { art: 'ERLEGEN', population: 'dusk-02d#cleft wolf' }               // Anzahl 4, Lohn 445, XP 1800
const CLEFT = 'dusk.howling-cleft#1'                                                // Plätze watch1, watch2, Kopf watch3
const R = { art: 'RAEUMEN', etage: CLEFT }, ST = { art: 'STELLEN', etage: CLEFT }
const v = (wahl, id = wahl.art, tag = 1) => ({ ...auftrag(welt, wahl, { halle: H }), id, halle: H, aushang: { tag, bisTag: tag + 2 } })

function spiel() {
  const log = []; let msg = 0, w = 0
  const g = {
    log, zug: (...evs) => { msg++; evs.forEach(e => log.push({ ...e, msg })); return msg },
    s: () => falte(log, welt),
    kill: (opt = {}) => ({ t: 'kill', wesen: `w${++w}`, pop: 'dusk-02d#cleft wolf', von: 'pc', ...opt }),
    platz: (platz, von = 'pc', instanz = 1) => ({ t: 'platz', etage: CLEFT, instanz, platz, von })
  }
  return g
}
const grund = (s, i = -1) => s.abgelehnt.at(i)?.warum

// ---------------------------------------------------------------- falsche Erfüllung
test('Falsche Erfüllung: vor der Annahme, durch andere, geflohen, ergeben, fremde Familie, andere Landschaft, unter dem Fenster, jung, Fund, Dungeon zählen nicht', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, g.kill())                                   // vor der Annahme
  g.zug({ t: 'annahme', id: 'ERLEGEN' })
  g.zug(g.kill({ von: 'andere' }), g.kill({ wie: 'geflohen' }), g.kill({ wie: 'ergeben' }),
    g.kill({ pop: 'dusk-02d#scree sentinel' }),                                    // fremde Familie am selben Ort
    g.kill({ pop: undefined, art: 'resin slime', koerper: 'slime', gebiet: 'dusk-02b', level: 12 }),   // fremde Familie, Nachbarteilgebiet
    g.kill({ pop: undefined, art: 'wain wolf', koerper: 'wolf', gebiet: 'dusk-01a', level: 12 }),       // Familie, aber andere Landschaft
    g.kill({ level: 11 }),                                                         // unter der Fensteruntergrenze 12
    g.kill({ alter: 'young' }), g.kill({ kampf: false }),                           // jung; Fund / Tod außerhalb eines Kampfes
    g.kill({ etage: 'dusk.howling-cleft#1', level: 12 }),                          // Wesen eines Dungeons
    g.kill({ pop: undefined, art: 'cleft wolf', koerper: 'feline', gebiet: 'dusk-02d', level: 12 }))   // gleicher Name, anderer Körper
  const s = g.s()
  assert.equal(s.vertraege.ERLEGEN.gezaehlt.length, 0)
  assert.equal(ansicht(s, s.vertraege.ERLEGEN).stand, '0/4')
  const w = wesen(welt, { pop: 'dusk-02d#cleft wolf' }), b = s.vertraege.ERLEGEN
  assert.deepEqual(['andere', 'jung'].map(x => zaehltNicht(welt, b, x === 'jung' ? { ...w, alter: 'young' } : w, { von: x === 'andere' ? 'andere' : 'pc' })), ['nicht_sein_kampf', 'alter'])
})

test('E6: Nachbarteilgebiet und Namensvariante derselben Familie zählen wie im Produkt (huntWhyNot)', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' })
  g.zug(g.kill({ pop: 'dusk-02b#cleft wolf' }), g.kill({ pop: 'dusk-02a#cleft wolf', level: 14 }),       // Nachbarteilgebiete von Thornfell
    g.kill({ pop: undefined, art: 'grey she-wolf', familie: 'wolf', koerper: 'wolf', gebiet: 'dusk-02c', level: 13 }),   // Variante (Engine nennt Familie)
    g.kill({ pop: undefined, art: 'cleft wolf', gebiet: 'dusk-02', level: 12 }))   // in der Landschaft selbst, Körper unbekannt
  const s = g.s()
  assert.equal(s.vertraege.ERLEGEN.gezaehlt.length, 4); assert.ok(s.vertraege.ERLEGEN.erfuellt)
  const alt = spiel()                                                               // Gegenprobe: alte Zählung nach exakter Population hätte 0/4
  alt.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' }, alt.kill({ pop: 'dusk-02b#cleft wolf' }))
  assert.equal(alt.s().vertraege.ERLEGEN.gezaehlt.length, 1)
})

test('E6: Allokation – zwei Verträge derselben Familie in einer Landschaft; ein Ende zählt für genau einen', () => {
  const RIVER = { art: 'ERLEGEN', population: 'dusk-04a#river slime', anzahl: 2 }, HUSK = { art: 'ERLEGEN', population: 'dusk-04c#husk slime', anzahl: 1 }
  const g = spiel(), k = (gebiet, art, level = 1) => g.kill({ pop: undefined, art, koerper: 'slime', gebiet, level })
  g.zug({ t: 'aushang', v: v(RIVER, 'R') }, { t: 'aushang', v: v(HUSK, 'H') }, { t: 'annahme', id: 'H' }, { t: 'annahme', id: 'R' })
  g.zug(k('dusk-04a', 'river slime'))                                               // eigener Fundort und Art: R (obwohl H zuerst angenommen)
  let s = g.s(); assert.deepEqual([s.vertraege.R.gezaehlt.length, s.vertraege.H.gezaehlt.length], [1, 0])
  g.zug(k('dusk-04b', 'river slime'))                                               // Nachbarteilgebiet: eigene Art entscheidet → R
  s = g.s(); assert.deepEqual([s.vertraege.R.gezaehlt.length, s.vertraege.H.gezaehlt.length], [2, 0]); assert.ok(s.vertraege.R.erfuellt)
  g.zug(k('dusk-04a', 'river slime'))                                               // R voll: offene Anzahl zuerst → H
  s = g.s(); assert.deepEqual([s.vertraege.R.gezaehlt.length, s.vertraege.H.gezaehlt.length], [2, 1]); assert.ok(s.vertraege.H.erfuellt)
  g.zug(k('dusk-04c', 'husk slime'))                                                // beide voll: bleibt bei einem, zählt nirgends doppelt
  s = g.s()
  const zugeteilt = Object.values(s.enden).filter(x => x.fuer).map(x => x.fuer)
  assert.equal(zugeteilt.length, 4); assert.equal(s.vertraege.R.gezaehlt.length + s.vertraege.H.gezaehlt.length, 3)
  assert.equal(new Set([...s.vertraege.R.gezaehlt, ...s.vertraege.H.gezaehlt]).size, 3)
  g.zug({ t: 'abgabe', id: 'R' }, { t: 'abgabe', id: 'H' })
  assert.equal(g.s().zahlungen.length, 2)
})

test('E6: Erzähltes Ende zählt nie, auch nicht mit allen Feldern, auch nicht im Nachbarteilgebiet', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' })
  g.zug(...['dusk-02a', 'dusk-02b', 'dusk-02c', 'dusk-02d'].map(gebiet => g.kill({ pop: undefined, art: 'cleft wolf', koerper: 'wolf', gebiet, level: 12, kampf: true, quelle: 'erzaehlung' })))
  const s = g.s(); assert.equal(s.vertraege.ERLEGEN.gezaehlt.length, 0); assert.equal(Object.keys(s.enden).length, 0)
  assert.equal(s.abgelehnt.filter(x => x.warum === 'erzaehlt').length, 4)
})

test('Erzählte Behauptungen zählen nie (Tötung, Räumung, Annahme, Abgabe aus der Antwort)', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' })
  g.zug(...[1, 2, 3, 4].map(() => g.kill({ quelle: 'erzaehlung' })), g.platz('watch3', 'pc'), { t: 'abgabe', id: 'ERLEGEN', quelle: 'erzaehlung' })
  g.log.at(-2).quelle = 'erzaehlung'
  const s = g.s()
  assert.equal(s.vertraege.ERLEGEN.gezaehlt.length, 0); assert.equal(s.gold, 0); assert.equal(s.etagen[CLEFT], undefined)
  assert.equal(s.abgelehnt.filter(x => x.warum === 'erzaehlt').length, 6)
})

test('Abgabe ohne Erfüllung zahlt nichts; nicht angenommene Verträge lassen sich nicht abgeben', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'abgabe', id: 'ERLEGEN' })
  assert.equal(grund(g.s()), 'nicht_aktiv')
  g.zug({ t: 'annahme', id: 'ERLEGEN' }, g.kill(), { t: 'abgabe', id: 'ERLEGEN' })
  const s = g.s(); assert.equal(grund(s), 'nicht_erfuellt'); assert.equal(s.gold, 0); assert.equal(s.xp, 0)
})

test('Ein Ende ohne Population (z. B. Etagenwesen) erfüllt weder STELLEN noch RAEUMEN; nur Plätze zählen dort (E5)', () => {
  for (const [wahl, n] of [[ST, 1], [R, 3]]) {
    const g = spiel()
    g.zug({ t: 'aushang', v: v(wahl) }, { t: 'annahme', id: wahl.art })
    g.zug(...Array.from({ length: n }, () => g.kill({ pop: undefined })), { t: 'abgabe', id: wahl.art })
    const s = g.s()
    assert.equal(s.vertraege[wahl.art].erfuellt, null, wahl.art); assert.equal(s.gold, 0, wahl.art)
    assert.deepEqual(s.vertraege[wahl.art].gezaehlt, [], wahl.art); assert.equal(grund(s), 'nicht_erfuellt')
  }
})

test('Räumung durch Kompanien ohne Kopf und ohne Hälfte gibt keine Gutschrift; Kopf durch Kompanie erfüllt STELLEN nicht', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(R) }, { t: 'annahme', id: 'RAEUMEN' })
  g.zug(g.platz('watch1'), g.platz('watch2', 'kompanie'), g.platz('watch3', 'kompanie'))
  const s = g.s()
  assert.deepEqual(s.etagen[CLEFT].geraeumt.von, 'kompanie'); assert.equal(s.vertraege.RAEUMEN.erfuellt, null)
  const h = spiel()
  h.zug({ t: 'aushang', v: v(ST) }, { t: 'annahme', id: 'STELLEN' }, h.platz('watch3', 'kompanie'))
  assert.equal(h.s().vertraege.STELLEN.erfuellt, null)
})

// ---------------------------------------------------------------- verpasste Erfüllung
test('Jagd: jedes eigene getötete Mitglied zählt einzeln; bei Anzahl bereit; Abgabe zahlt Lohn und XP genau einmal', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' })
  g.zug(g.kill(), g.kill(), g.kill({ wie: 'geflohen' }))
  assert.equal(ansicht(g.s(), g.s().vertraege.ERLEGEN).stand, '2/4')
  g.zug(g.kill(), g.kill())
  assert.equal(ansicht(g.s(), g.s().vertraege.ERLEGEN).bereit, true)
  g.zug({ t: 'abgabe', id: 'ERLEGEN' })
  const s = g.s(); assert.equal(s.gold, 445); assert.equal(s.xp, 1800); assert.equal(s.vertraege.ERLEGEN.status, 'erledigt')
})

test('Räumung: Gutschrift für ihn über den Kopf allein oder über die Hälfte der Plätze (living.js:1075)', () => {
  const kopf = spiel()
  kopf.zug({ t: 'aushang', v: v(R) }, { t: 'annahme', id: 'RAEUMEN' }, kopf.platz('watch1', 'kompanie'), kopf.platz('watch2', 'kompanie'), kopf.platz('watch3'))
  assert.ok(kopf.s().vertraege.RAEUMEN.erfuellt)
  const haelfte = spiel()
  haelfte.zug({ t: 'aushang', v: v(R) }, { t: 'annahme', id: 'RAEUMEN' }, haelfte.platz('watch1'), haelfte.platz('watch2'), haelfte.platz('watch3', 'kompanie'))
  assert.ok(haelfte.s().vertraege.RAEUMEN.erfuellt)
})

test('Räumung: Plätze vor der Annahme zählen, wenn die räumende Tat danach kommt (creditContracts living.js:305-313)', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(R) }, g.platz('watch1'), g.platz('watch2'))
  g.zug({ t: 'annahme', id: 'RAEUMEN' }, g.platz('watch3', 'kompanie'))
  assert.ok(g.s().vertraege.RAEUMEN.erfuellt)
})

// ---------------------------------------------------------------- Fremdräumung und Zyklen
test('Fremdräumung: Aushang wird abgenommen und nicht annehmbar; ein angenommener Vertrag gilt für die nächste Instanz', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(R) }, { t: 'aushang', v: { ...v(R), id: 'R2', ziel: 'etage:test' } })
  g.zug({ t: 'annahme', id: 'RAEUMEN' })
  g.zug(g.platz('watch1', 'kompanie'), g.platz('watch2', 'kompanie'), g.platz('watch3', 'kompanie'))
  let s = g.s()
  assert.deepEqual(brett(s, H).abgenommen, [{ id: 'R2', warum: 'geraeumt_kompanie' }])
  g.zug({ t: 'annahme', id: 'R2' }); assert.equal(grund(g.s()), 'geraeumt_kompanie')
  assert.equal(s.vertraege.RAEUMEN.status, 'aktiv'); assert.match(ansicht(s, s.vertraege.RAEUMEN).stand, /Kompanie.*Instanz 2/)
  g.zug(g.platz('watch1', 'pc', 1)); assert.equal(grund(g.s()), 'schon_geraeumt')
  g.zug({ t: 'erneuerung', etage: CLEFT, instanz: 2 }, g.platz('watch1', 'pc', 1))
  assert.equal(grund(g.s()), 'alte_instanz')
  g.zug(g.platz('watch1', 'pc', 2), g.platz('watch3', 'pc', 2), g.platz('watch2', 'kompanie', 2), { t: 'abgabe', id: 'RAEUMEN' })
  s = g.s(); assert.equal(s.vertraege.RAEUMEN.erfuellt.instanz, 2); assert.equal(s.gold, 180); assert.equal(s.xp, 750)
})

test('Kompanien zu weit: Kopf und Mehrheit genommen, Etage noch nicht geräumt → nicht aushängbar', () => {
  const g = spiel()
  g.zug(g.platz('watch1', 'kompanie'), g.platz('watch3', 'kompanie'), { t: 'aushang', v: v(R) }, { t: 'aushang', v: v(ST) })
  const s = g.s()
  assert.deepEqual(s.abgelehnt.map(x => x.warum), ['kompanien_zu_weit', 'kopf_kompanie'])
})

test('Anzeige: Haben Kompanien Kopf und Mehrheit, sagt der laufende Räumungsvertrag schon vor der Räumung „ab Instanz 2“ (E5)', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(R) }, { t: 'annahme', id: 'RAEUMEN' }, g.platz('watch1', 'kompanie'), g.platz('watch3', 'kompanie'))
  assert.match(ansicht(g.s(), g.s().vertraege.RAEUMEN).stand, /Kompanie.*Instanz 2/)
  const h = spiel()                                                                   // nur ein fremder Platz: weiter räumbar
  h.zug({ t: 'aushang', v: v(R) }, { t: 'annahme', id: 'RAEUMEN' }, h.platz('watch1', 'kompanie'))
  assert.equal(ansicht(h.s(), h.s().vertraege.RAEUMEN).stand, '0/3 Plätze von ihm, Instanz 1')
  h.zug(h.platz('watch2'), h.platz('watch3'))                                         // von ihm geräumt: keine Kompanie-Zeile
  const s = h.s(); assert.equal(ansicht(s, s.vertraege.RAEUMEN).stand, '2/3 Plätze von ihm, Instanz 1'); assert.ok(ansicht(s, s.vertraege.RAEUMEN).bereit)
})

test('STELLEN: Kopf von einer Kompanie genommen → gilt ab der Erneuerung; dann Kopf durch ihn → bereit', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(ST) }, { t: 'annahme', id: 'STELLEN' }, g.platz('watch3', 'kompanie'))
  assert.match(ansicht(g.s(), g.s().vertraege.STELLEN).stand, /Kompanie/)
  g.zug({ t: 'erneuerung', etage: CLEFT, instanz: 2 }, g.platz('watch3', 'pc', 2), { t: 'abgabe', id: 'STELLEN' })
  const s = g.s(); assert.equal(s.gold, 135); assert.equal(s.xp, 600)
})

// ---------------------------------------------------------------- unklare Bedingung
test('Eine Bedingung je Vertrag, lesbar; dieselbe Art oder Etage hängt und läuft nie zweimal', () => {
  const a = v(WOLF)
  assert.ok(a.bedingung.text.includes('4 × cleft wolf ab Stufe 12, irgendwo in Thornfell'))
  const g = spiel()
  g.zug({ t: 'aushang', v: a }, { t: 'aushang', v: v({ art: 'ERLEGEN', population: 'dusk-02c#cleft wolf' }, 'W2') })
  g.zug({ t: 'aushang', v: v(R) }, { t: 'aushang', v: v(ST) })
  assert.deepEqual(g.s().abgelehnt.map(x => x.warum), ['gebunden', 'gebunden'])
})

// ---------------------------------------------------------------- Doppelzahlung
test('Doppelzahlung: zweite Abgabe, doppelt gemeldetes Wesen, zweite Räumung derselben Instanz, doppelte Erneuerung', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' })
  const k = g.kill(); g.zug(k, { ...k }, g.kill(), g.kill(), g.kill(), { t: 'abgabe', id: 'ERLEGEN' }, { t: 'abgabe', id: 'ERLEGEN' })
  let s = g.s()
  assert.equal(s.gold, 445); assert.equal(s.zahlungen.length, 1)
  assert.deepEqual(s.abgelehnt.map(x => x.warum), ['schon_beendet', 'nicht_aktiv'])
  const r = spiel()
  r.zug({ t: 'aushang', v: v(R) }, { t: 'annahme', id: 'RAEUMEN' }, r.platz('watch1'), r.platz('watch2'), r.platz('watch3'), r.platz('watch3'))
  r.zug({ t: 'erneuerung', etage: CLEFT, instanz: 2 }, { t: 'erneuerung', etage: CLEFT, instanz: 2 }, { t: 'abgabe', id: 'RAEUMEN' }, { t: 'abgabe', id: 'RAEUMEN' })
  s = r.s()
  assert.equal(s.gold, 180); assert.deepEqual(s.abgelehnt.map(x => x.warum), ['schon_geraeumt', 'instanz_folge', 'nicht_aktiv'])
})

test('Neuer Vertrag auf dieselbe Population nach Abgabe: frühere Tötungen zählen nicht noch einmal', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' }, g.kill(), g.kill(), g.kill(), g.kill(), g.kill(), { t: 'abgabe', id: 'ERLEGEN' })
  g.zug({ t: 'aushang', v: v(WOLF, 'W2') }, { t: 'annahme', id: 'W2' }, { t: 'abgabe', id: 'W2' })
  const s = g.s(); assert.equal(s.vertraege.W2.gezaehlt.length, 0); assert.equal(s.zahlungen.length, 1)
})

// ---------------------------------------------------------------- Edit, Swipe, Regenerate, Reload
test('Swipe und Regenerate entfernen nur die Antwort; ihre Lesarten waren ohnehin wirkungslos', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' }, g.kill(), g.kill())
  const antwort = g.zug(g.kill({ quelle: 'erzaehlung' }), { t: 'abgabe', id: 'ERLEGEN', quelle: 'erzaehlung' })
  const vorher = g.s()
  const nachher = falte(wische(g.log, antwort), welt)
  assert.deepEqual(nachher.vertraege, vorher.vertraege); assert.equal(nachher.gold, vorher.gold)
  const regen = [...wische(g.log, antwort), { t: 'kill', wesen: 'x', pop: 'dusk-02d#cleft wolf', von: 'pc', quelle: 'erzaehlung', msg: antwort }]
  assert.deepEqual(falte(regen, welt).vertraege, vorher.vertraege)
  // Hängt die Engine einer Antwort eigene Ereignisse an (z. B. ein Kampfergebnis), nimmt der Swipe sie mit: Zustand wie davor
  const mitEngine = g.zug(g.kill(), g.kill()), davor = falte(wische(g.log, mitEngine), welt)
  assert.equal(g.s().vertraege.ERLEGEN.gezaehlt.length, 4)
  assert.equal(davor.vertraege.ERLEGEN.gezaehlt.length, 2); assert.equal(davor.vertraege.ERLEGEN.erfuellt, null)
})

test('Edit einer Spielernachricht nimmt Tötung, Räumung, Abgabe und Zahlung mit; Reload faltet identisch', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'annahme', id: 'ERLEGEN' }, { t: 'aushang', v: v(R) }, { t: 'annahme', id: 'RAEUMEN' })
  const z = g.zug(g.kill(), g.kill(), g.kill(), g.kill(), g.platz('watch1'), g.platz('watch2'), g.platz('watch3'))
  g.zug({ t: 'abgabe', id: 'ERLEGEN' }, { t: 'abgabe', id: 'RAEUMEN' })
  assert.equal(g.s().gold, 625)
  const edit = [...bearbeite(g.log, z), { t: 'kill', wesen: 'neu', pop: 'dusk-02d#cleft wolf', von: 'pc', msg: z }]
  const s = falte(edit, welt)
  assert.equal(s.gold, 0); assert.equal(s.vertraege.ERLEGEN.status, 'aktiv'); assert.equal(s.vertraege.ERLEGEN.gezaehlt.length, 1)
  assert.equal(s.etagen[CLEFT], undefined); assert.equal(s.vertraege.RAEUMEN.erfuellt, null)
  assert.deepEqual(falte(neuLaden(g.log), welt), g.s())
  assert.deepEqual(falte(neuLaden(edit), welt), s)
})

test('Edit, das die Annahme entfernt: spätere Tötungen zählen für keinen Vertrag', () => {
  const g = spiel()
  g.zug({ t: 'aushang', v: v(WOLF) })
  const z = g.zug({ t: 'annahme', id: 'ERLEGEN' })
  const log = [...bearbeite(g.log, z), ...[1, 2, 3, 4].map(i => ({ t: 'kill', wesen: `k${i}`, pop: 'dusk-02d#cleft wolf', von: 'pc', msg: z }))]
  const s = falte(log, welt); assert.equal(s.vertraege.ERLEGEN.status, 'gelistet'); assert.equal(s.vertraege.ERLEGEN.gezaehlt.length, 0)
})

// ---------------------------------------------------------------- machbar beim Aushängen, Anzeigen, Annehmen
test('machbar: nie Geräumtes aushängen; Abgelaufenes nicht anzeigen und nicht annehmen', () => {
  const g = spiel()
  g.zug(g.platz('watch1'), g.platz('watch2'), g.platz('watch3'), { t: 'aushang', v: v(R) })
  assert.equal(grund(g.s()), 'geraeumt_pc')
  g.zug({ t: 'aushang', v: v(WOLF) }, { t: 'zeit', tag: 4 }, { t: 'annahme', id: 'ERLEGEN' })
  const s = g.s(); assert.equal(grund(s), 'abgelaufen'); assert.deepEqual(brett(s, H), { offen: [], abgenommen: [] })
  g.zug({ t: 'zeit', tag: 3 }); assert.equal(grund(g.s()), 'zeit_rueckwaerts')
})

// ---------------------------------------------------------------- Siegel (Old Crown, living.js sealRefusal :847-859, Kompanien :1028)
test('E6: Siegel – Ebene 2 ist erst nach der Räumung von Ebene 1 in derselben Instanz erreichbar; nach der Erneuerung wieder versiegelt', () => {
  const OC1 = 'vale.old-crown-catacombs#1', OC2 = 'vale.old-crown-catacombs#2', AH = 'loc.alderwatch.guild_hall'
  const r2 = (id, tag = 1) => ({ ...auftrag(welt, { art: 'RAEUMEN', etage: OC2 }, { halle: AH }), id, halle: AH, aushang: { tag, bisTag: tag + 2 } })
  const P = (etage, platz, von = 'pc', instanz = 1) => ({ t: 'platz', etage, instanz, platz, von })
  const log = [], zug = (...evs) => evs.forEach(e => log.push({ ...e, msg: log.length }))
  zug({ t: 'aushang', v: r2('A') }, P(OC2, welt.etagen[OC2].plaetze[0].id, 'kompanie'))
  let s = falte(log, welt)
  assert.deepEqual(s.abgelehnt.map(x => x.warum), ['versiegelt', 'versiegelt'])                      // weder Aushang noch Kompanie
  zug(...welt.etagen[OC1].plaetze.map(p => P(OC1, p.id, 'kompanie')), { t: 'aushang', v: r2('B') }, { t: 'annahme', id: 'B' })
  s = falte(log, welt); assert.equal(s.vertraege.B.status, 'aktiv')                                  // Siegel gebrochen (Ebene 1 geräumt)
  zug({ t: 'erneuerung', etage: OC1, instanz: 2 })
  s = falte(log, welt); assert.match(ansicht(s, s.vertraege.B).stand, /^versiegelt: erst Old Crown Catacombs, Ebene 1/)   // Karte/HUD sagt es
  zug({ t: 'aufgabe', id: 'B' }, { t: 'aushang', v: r2('C') })
  s = falte(log, welt); assert.equal(s.abgelehnt.at(-1).warum, 'versiegelt')
})

