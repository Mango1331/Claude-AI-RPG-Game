import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { meta, vertrag, NACHT_START, NACHT_ENDE } from './singnacht.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ID = 'singnacht', FENSTER = 'cael.the-low-window', KAMMER = 'ort.cael-05c.sangkammer', Q = 'q.singnacht'
const WARTIN = `${Q}.torwartin`, PRISMA = `${Q}.prisma`, SPIEGEL = `${Q}.spiegelgaenger`, KRISTALL = `${Q}.sangkristall`
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
const ergebnis = c => falten(c).vertraege[ID].ergebnis
// Melden, am Abend der Singnacht mit dem Prisma in die Kammer, Nachtbeginn (Auftritt), Spiegelgänger bestehen.
const nachtBeginn = (c, wie = 'getoetet') => {
  spielzug(c, [{ t: 'reise', nach: FENSTER }])
  spielzug(c, [{ t: 'zeit', minute: NACHT_START - 120 }, { t: 'gibt', id: PRISMA, an: 'pc' }, { t: 'reise', nach: KAMMER }])
  spielzug(c, [{ t: 'zeit', minute: NACHT_START }])
  if (wie) spielzug(c, [{ t: 'ende', id: SPIEGEL, wie, von: 'pc' }])
}
const morgen = c => spielzug(c, [{ t: 'zeit', minute: NACHT_ENDE }])

test('Atlas: Low Window und Glimmerdeep in The Waterglass, Gefahrgrad 3 → [8,11]; major nur weil selten; XP und Gold nach FORMAT §2', () => {
  const f = welt.orte.find(x => x.id === FENSTER); assert.equal(f.zeile, 'Blick in die Kristallader'); assert.equal(f.gebiet, meta.gebiet)
  assert.equal(welt.dungeons.find(x => x.id === 'cael.glimmerdeep-grotto').gebiet, meta.gebiet)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'The Waterglass'); assert.equal(g.gefahr, 3)
  assert.ok(meta.stufe >= 8 && meta.stufe <= 11); assert.equal(meta.typ, 'major'); assert.equal(meta.seltenheit, 'selten')
  const v = vertrag(), sp = v.buehne[1].schafft[0], a = welt.monster.find(m => m.id === sp.familie)
  for (const w of v.wege) { assert.equal(w.xp, Math.round(10 * 15 * 5) * 5); assert.ok(w.gold >= 200 && w.gold <= 350) }
  assert.equal(v.teil.xp, 1875); assert.equal(v.teil.gold, v.wege.find(w => w.id === 'versiegelt').gold / 2)
  assert.equal(a.range, 'MEDIUM'); assert.equal(Math.round(a.hp * (1 + 0.2 * 9) * 1.5), 168)
  assert.ok(NACHT_START < NACHT_ENDE && Math.floor(NACHT_START / 1440) + 1 <= meta.dauer, 'die Nacht beginnt, solange der Aushang hängt')
})

test('Hauptweg „versiegelt“: Nacht gehalten, Spiegelgänger bezwungen, Prisma in die Ader → 300 G / 3750 XP', () => {
  const c = start(); nachtBeginn(c)
  spielzug(c, [{ t: 'gibt', id: PRISMA, an: KAMMER }]); morgen(c); heim(c)
  const s = falten(c); assert.equal(s.gold, 300); assert.equal(s.xp, 3750); assert.equal(ergebnis(c).stufe, 'versiegelt')
  assert.equal(s.dinge[KRISTALL].halter, KAMMER); assert.equal(s.dinge[PRISMA].halter, KAMMER)
})

test('Weg „geborgen“: der Sangkristall geht an die Akademie → 340 G; Widerstehen (geflohen) genügt statt Töten', () => {
  const c = start(); nachtBeginn(c, 'geflohen')
  spielzug(c, [{ t: 'gibt', id: KRISTALL, an: 'pc' }]); morgen(c); heim(c)
  const s = falten(c); assert.equal(s.gold, 340); assert.equal(ergebnis(c).stufe, 'geborgen'); assert.equal(s.dinge[KRISTALL].halter, 'gilde')
})

test('Weg „bezeugt“: nichts genommen, nichts versiegelt, das Prisma mit dem Gesang zurück → 260 G', () => {
  const c = start(); nachtBeginn(c); morgen(c); heim(c)
  const s = falten(c); assert.equal(s.gold, 260); assert.equal(ergebnis(c).stufe, 'bezeugt'); assert.equal(s.dinge[PRISMA].halter, 'gilde')
})

test('Teilstufe: Spiegelgänger bestanden, Kammer vor dem Morgen verlassen → Posten unmöglich, Karte TEILSTUFE, 150 G / 1875 XP', () => {
  const c = start(); nachtBeginn(c)
  spielzug(c, [{ t: 'zeit', minute: NACHT_START + 180 }, { t: 'reise', nach: FENSTER }])
  const e = eva(c); assert.equal(e.schritte.nacht.warum, 'Posten vor Ablauf verlassen'); assert.equal(e.schritte.abend.erfuellt, true)
  assert.equal(karte(c).siegel, 'TEILSTUFE')
  heim(c); const s = falten(c); assert.equal(s.gold, 150); assert.equal(s.xp, 1875)
})

test('Ohne Fassung: Spiegelgänger und Sangkristall erscheinen erst mit dem Nachtbeginn; ein Erkundungsgang ohne Prisma bindet den Posten nicht', () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  const c = start(); spielzug(c, [{ t: 'reise', nach: FENSTER }]); spielzug(c, [{ t: 'reise', nach: KAMMER }]); spielzug(c, [{ t: 'reise', nach: FENSTER }])
  assert.equal(eva(c).schritte.abend.unmoeglich, undefined); assert.equal(falten(c).dinge[PRISMA].halter, WARTIN)
  spielzug(c, [{ t: 'gibt', id: PRISMA, an: 'pc' }, { t: 'reise', nach: KAMMER }])
  assert.equal(falten(c).wesen[SPIEGEL], undefined); assert.equal(eva(c).schritte.abend.warum, 'die Wache läuft')
  spielzug(c, [{ t: 'zeit', minute: NACHT_START }])
  const s = falten(c); assert.equal(s.wesen[SPIEGEL].elite, true); assert.equal(s.dinge[KRISTALL].halter, KAMMER)
  assert.deepEqual(karte(c).schritte.map(x => x.id), ['tor', 'abend', 'spiegel', 'nacht', 'kristall', 'ruhe', 'siegel', 'prisma'])
})

// Kernregel 5 (v2.1): Der Posten hat einen Wachbeginn (halten.ab = Nachtbeginn); wer danach ankommt, ist „nicht rechtzeitig auf dem Posten“.
test('Fehler: Fenster verpasst – Ankunft mit Prisma nach dem Morgen → nicht rechtzeitig auf dem Posten (Regel 5), UNERFÜLLBAR, keine Teilstufe; ein ungenommener Aushang wird abgenommen', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FENSTER }, { t: 'zeit', minute: NACHT_ENDE + 60 }, { t: 'gibt', id: PRISMA, an: 'pc' }, { t: 'reise', nach: KAMMER }])
  const e = eva(c); assert.equal(e.schritte.abend.warum, 'nicht rechtzeitig auf dem Posten'); assert.equal(e.unmoeglich, true); assert.equal(e.teil, null)
  assert.equal(karte(c).siegel, 'UNERFÜLLBAR'); assert.equal(falten(c).wesen[SPIEGEL], undefined, 'Zeit allein bringt keinen Auftritt')
  const c2 = chat({ hier: H, hallen: [H] }); spielzug(c2, [{ t: 'aushang', v: vertrag() }, { t: 'zeit', minute: NACHT_ENDE + 1 }])
  assert.deepEqual(brett(falten(c2), H).abgenommen.map(x => x.warum), ['fenster_geschlossen'])
})

test('Fehler: der Kristall an Even Edge verkauft bindet nicht mehr; zurückgekauft bindet er wieder (ENT-440)', () => {
  const c = start(); nachtBeginn(c); spielzug(c, [{ t: 'gibt', id: KRISTALL, an: 'pc' }]); morgen(c)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'gibt', id: KRISTALL, an: 'haendler.glassmere.even-edge' }, { t: 'abgabe', id: ID }])
  assert.equal(eva(c).schritte.kristall.warum, 'Sangkristall liegt bei haendler.glassmere.even-edge')
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'weder geborgen noch in der Ader')
  spielzug(c, [{ t: 'gibt', id: KRISTALL, an: 'pc' }, { t: 'abgabe', id: ID }])
  assert.equal(ergebnis(c).stufe, 'geborgen'); assert.equal(falten(c).gold, 340)
})

test('Fehler: erzählter Spiegelgänger und erzählter Sieg binden nicht; Swipe und Reload ändern nichts; Edit vor dem Nachtbeginn nimmt den Auftritt zurück', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FENSTER }])
  spielzug(c, [{ t: 'gibt', id: PRISMA, an: 'pc' }, { t: 'reise', nach: KAMMER }])
  const i = spielzug(c, [{ t: 'zeit', minute: NACHT_START }])
  antwort(c, [{ t: 'wesen', id: 'npc.spiegel', name: 'Spiegelgänger', familie: 'spirit', gebiet: 'cael-05c', stufe: 10 }], 'A')
  wische(c, [{ t: 'behauptung', text: 'Der Spiegelgänger zerspringt an Alarics Blick.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen[SPIEGEL].ende, null); assert.equal(eva(c).schritte.spiegel.erfuellt, false)
  bearbeite(c, i, [{ t: 'zeit', minute: NACHT_START - 30 }]); assert.equal(falten(c).wesen[SPIEGEL], undefined)
  spielzug(c, [{ t: 'zeit', minute: NACHT_START }]); assert.equal(falten(c).wesen[SPIEGEL].stufe, 10)
})

test('Fehler: Abgabe in der Kammer abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); nachtBeginn(c); morgen(c); spielzug(c, [{ t: 'abgabe', id: ID }]); assert.ok(abgelehnt(c).includes('keine_halle'))
  heim(c); spielzug(c, [{ t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 260); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 2): Zeit bucht nur die Befehlsphase.
test('Angriff: der Erzähler „erzählt die Nacht vorbei“ – eine Zeitlesung der Antwortphase wird abgelehnt und beendet den Posten nicht; erst Engine-Zeit hält die Nacht (gehalten, Regel 2)', () => {
  const c = start(); nachtBeginn(c)
  antwort(c, [{ t: 'zeit', minute: NACHT_ENDE }], 'Der Morgen graut über der Waterglass.')
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.equal(falten(c).minute, NACHT_START)
  assert.equal(eva(c).schritte.nacht.erfuellt, false); assert.equal(eva(c).schritte.nacht.warum, 'die Wache läuft')
  morgen(c); assert.equal(eva(c).schritte.nacht.erfuellt, true); heim(c); assert.equal(ergebnis(c).stufe, 'bezeugt')
})
