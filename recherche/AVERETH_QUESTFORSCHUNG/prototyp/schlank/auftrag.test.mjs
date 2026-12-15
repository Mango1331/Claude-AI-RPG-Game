// Ableitung eines Auftrags aus der minimalen Wahl, gegen .295-Daten (data/welt295.json). node --test schlank/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { auftrag, xp, lohn, wahlen, halte } from './auftrag.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt295.json', import.meta.url)))
const H = 'loc.ashbridge.guild_hall'
const WOLF = { art: 'ERLEGEN', population: 'dusk-02d#cleft wolf' }

test('ERLEGEN: Ort, Wesen, Gefahr, Anzahl, Level, Lohn, XP, Bedingung und Markierung kommen aus den Daten', () => {
  const v = auftrag(welt, WOLF, { halle: H })
  assert.deepEqual(v.ort, { atlas: 'dusk-02d', name: 'Wolf Steam', landschaft: 'Thornfell', landschaft_id: 'dusk-02', ring: 2, weg: 'Hirtensteig bis Howling Cleft, 1 Halt' })
  assert.deepEqual(v.wesen, { art: 'cleft wolf', koerper: 'wolf', familie: 'wolf', fenster: [12, 14], gruppe: [1, 9], spur: 'a lone caller draws prey across side tracks' })
  assert.equal(v.gefahr, 'severe')
  assert.equal(v.anzahl, 4)                       // round(Ø huntGroupSize 1–9 = 3,55)
  assert.equal(v.stufe, 12); assert.equal(v.qtype, 'standard'); assert.equal(v.rang, 'F')
  assert.equal(v.xp, 1800)                        // questXp(12, standard), Produkt
  assert.equal(v.lohn, 445)                       // 350 + 250 × 3/8, Band 12–14 (rules.json:545)
  // E6: zählt wie das Produkt (Familie + Körper, Landschaft, ab Fensteruntergrenze), nicht nach exakter Population
  assert.deepEqual({ ...v.bedingung, text: undefined }, { zaehlt: 'kill', familie: 'wolf', koerper: 'wolf', art: 'cleft wolf', landschaft: 'dusk-02', gebiet: 'dusk-02d',
    ab: 12, alter: 'adult', von: 'pc', wie: 'getoetet', anzahl: 4, text: undefined })
  assert.match(v.bedingung.text, /^4 × cleft wolf ab Stufe 12, irgendwo in Thornfell außerhalb von Dungeons \(gesichtet bei Wolf Steam\)/)
  assert.deepEqual(v.wahl, { art: 'ERLEGEN', population: 'dusk-02d#cleft wolf', anzahl: 4 })
  assert.deepEqual(v.markierung, { atlas: 'dusk-02d' })
  assert.deepEqual(v.kreativ, { titel: null, auftraggeber: null, anlass: null })
})

test('ERLEGEN: gewählte Anzahl wirkt auf den Lohn, ungültige fällt auf die Ableitung zurück, höchstens eine volle Gruppe', () => {
  assert.equal(auftrag(welt, { ...WOLF, anzahl: 2 }).lohn, 380)
  assert.equal(auftrag(welt, { ...WOLF, anzahl: 'drei' }).anzahl, 4)
  assert.equal(auftrag(welt, { ...WOLF, anzahl: 0 }).anzahl, 4)
  const viel = auftrag(welt, { ...WOLF, anzahl: 20 })
  assert.equal(viel.anzahl, 9); assert.equal(viel.lohn, 600)
  assert.equal(auftrag(welt, { art: 'ERLEGEN', population: 'dusk-02d#scree sentinel' }).anzahl, 1)   // Einzelgänger
})

test('RAEUMEN: Referenzlevel, XP, Lohn und Bedingung wie clearReference; E-Etage aus Proven-Richtwerten', () => {
  const v = auftrag(welt, { art: 'RAEUMEN', etage: 'dusk.howling-cleft#1' }, { halle: H })
  assert.equal(v.stufe, 5); assert.equal(v.xp, 750); assert.equal(v.lohn, 180); assert.equal(v.anzahl, 3)
  assert.equal(v.ort.ring, 2); assert.equal(v.ort.weg, 'Hirtensteig, 1 Halt')
  assert.equal(v.ziel, 'etage:dusk.howling-cleft#1'); assert.equal(v.bedingung.zaehlt, 'raeumung')
  const e = auftrag(welt, { art: 'RAEUMEN', etage: 'cael.crayfish-vault#1' })
  assert.equal(e.rang, 'E'); assert.equal(e.stufe, 20); assert.equal(e.xp, 3000); assert.equal(e.lohn, 350)
})

test('STELLEN: benannte Sonderrolle ohne neue Mechanik (Kopfplatz, Rollenfenster)', () => {
  const v = auftrag(welt, { art: 'STELLEN', etage: 'dusk.howling-cleft#1' }, { halle: H })
  assert.equal(v.wesen.name, 'the Split Ear'); assert.equal(v.wesen.rolle, 'guard'); assert.equal(v.wesen.art, 'cleft wolf')
  assert.deepEqual(v.wesen.fenster, [4, 8]); assert.equal(v.stufe, 4); assert.equal(v.xp, 600); assert.equal(v.lohn, 135)
  assert.deepEqual(v.bedingung, { ...v.bedingung, zaehlt: 'kopf', etage: 'dusk.howling-cleft#1', platz: 'watch3' })
  assert.equal(v.ziel, auftrag(welt, { art: 'RAEUMEN', etage: 'dusk.howling-cleft#1' }).ziel)   // eine Etage, eine Bindung
  assert.equal(auftrag(welt, { art: 'STELLEN', etage: 'dusk.mossback-warrens#1' }).wesen.name, 'the Palisade Chief')
})

test('Unbekannte Wahl ergibt null statt eines halben Auftrags', () => {
  assert.equal(auftrag(welt, { art: 'ERLEGEN', population: 'dusk-02d#grey wolf' }), null)
  assert.equal(auftrag(welt, { art: 'RAEUMEN', etage: 'vale.reed-palace#1' }), null)     // Atlas-D ohne Besetzung
  assert.equal(auftrag(welt, { art: 'BRINGEN' }), null)
  assert.equal(auftrag(welt, null), null)
})

test('XP-Formel gleich der Produktformel (Werte aus questXp beim Datenlesen)', () => {
  for (const [k, w] of Object.entries(welt.regeln.xp.probe)) assert.equal(xp(welt, Number(k.match(/L(\d+)/)[1])), w, k)
  assert.equal(lohn(welt, 1, 0), 30); assert.equal(lohn(welt, 14, 1), 600); assert.equal(lohn(welt, 15, 0), 100)
})

test('Keine Spielerstufe: dieselbe Wahl gibt denselben Auftrag, gleich was der Aufrufer über den Spieler weiß', () => {
  assert.deepEqual(auftrag(welt, WOLF, { halle: H, stufe: 1 }), auftrag(welt, WOLF, { halle: H, stufe: 25 }))
})

test('E6: Karte nennt die Landschaft und Artverwandte, die mitzählen; bedingung.text ist Spielertext ohne Codeverweise', () => {
  const slime = auftrag(welt, { art: 'ERLEGEN', population: 'dusk-04a#river slime' }, { halle: H })
  assert.match(slime.bedingung.text, /river slime oder Artverwandte \(husk slime\) ab Stufe 1, irgendwo in Ashbridge March/)
  const CODE = /\.(js|mjs|json)\b|:\d+|\b[a-z]+[A-Z]\w*\(|guild|living|rules\./
  let n = 0
  for (const h of welt.hallen) for (const rang of ['F', 'E']) for (const w of wahlen(welt, h.id, rang, { radius: 4 })) {
    const v = auftrag(welt, w, { halle: h.id }); n++
    assert.ok(!CODE.test(v.bedingung.text), `${h.name} ${w.population ?? w.etage}: ${v.bedingung.text}`)
    if (v.art === 'ERLEGEN') assert.ok(v.bedingung.text.includes(v.ort.landschaft), v.bedingung.text)
  }
  assert.ok(n > 500, String(n))
})

test('E6: Siegel von Old Crown 2 steht auf der Karte („erst Ebene 1“), Ebene 1 selbst trägt keins', () => {
  for (const art of ['RAEUMEN', 'STELLEN']) {
    const v = auftrag(welt, { art, etage: 'vale.old-crown-catacombs#2' }, { halle: 'loc.alderwatch.guild_hall' })
    assert.equal(v.bedingung.siegel, 'vale.old-crown-catacombs#1', art)
    assert.match(v.bedingung.text, /Erst Old Crown Catacombs, Ebene 1: Der Weg nach unten ist versiegelt/, art)
  }
  const e1 = auftrag(welt, { art: 'RAEUMEN', etage: 'vale.old-crown-catacombs#1' })
  assert.equal(e1.bedingung.siegel, undefined); assert.doesNotMatch(e1.bedingung.text, /versiegelt/)
})

test('E6: Radius ist ein Datenparameter (Standard R≤2); R3 und R4 erweitern nur den Datenumfang', () => {
  for (const h of welt.hallen) for (const rang of ['F', 'E']) {
    const [r2, r3, r4] = [2, 3, 4].map(radius => wahlen(welt, h.id, rang, { radius }))
    assert.deepEqual(wahlen(welt, h.id, rang), r2)
    assert.ok(r2.length <= r3.length && r3.length <= r4.length)
    assert.ok(r2.every(w => w.ring <= 2) && r4.every(w => w.ring <= 4))
  }
})


test('E9: Weg auf der Karte sagt „1 Halt“, sonst „n Halte“ (alle Hallen, F und E, R≤4)', () => {
  assert.equal(halte(1), '1 Halt'); assert.equal(halte(2), '2 Halte'); assert.equal(halte(0), '0 Halte')
  assert.equal(auftrag(welt, { art: 'ERLEGEN', population: 'vale-14a#reed slime' }, { halle: 'loc.alderwatch.guild_hall' }).ort.weg, 'Kronstraße bis Raft End, 2 Halte')
  const gesehen = new Set()
  for (const h of welt.hallen) for (const rang of ['F', 'E']) for (const w of wahlen(welt, h.id, rang, { radius: 4 })) {
    const weg = auftrag(welt, w, { halle: h.id })?.ort?.weg
    if (!weg) continue
    assert.doesNotMatch(weg, /\b1 Halte\b/, weg); assert.doesNotMatch(weg, /\b([02-9]|\d\d+) Halt$/, weg)
    gesehen.add(weg.match(/\d+ Halte?$/)?.[0].replace(/^\d+/, 'n'))
  }
  assert.deepEqual([...gesehen].sort(), ['n Halt', 'n Halte'])
})
