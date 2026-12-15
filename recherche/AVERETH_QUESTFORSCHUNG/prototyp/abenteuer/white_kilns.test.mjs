import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import * as modul from './white_kilns.mjs'
import { modulVertrag } from '../brett/planer.mjs'
const { meta, vertrag, staette } = modul

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, KILNS = 'dusk.white-kilns', ST = meta.staette.id, ID = 'white_kilns'
const MEREL = 'q.white_kilns.merel', NELL = 'q.white_kilns.nell'
// Kern v2.1 (Regel 15): Die Einmalstätte entsteht mit dem Aushang (modulVertrag → staetten), nicht ab Tag 1; ihr Kopffeld ist an Merel gekoppelt.
const neu = () => chat({ hier: H, hallen: [H] })
const aushang = () => ({ t: 'aushang', v: modulVertrag(modul, { saat: 'white_kilns' }, 1) })
const start = () => { const c = neu(); spielzug(c, [aushang(), { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const feld = (f, von = 'pc') => ({ t: 'ebene.feld', ebene: ST, instanz: 1, feld: f, von })
const merel = wie => ({ t: 'ende', id: MEREL, wie, von: 'pc' })
const wort = { t: 'wahl', id: ID, schritt: 'wort', option: 'abzug' }
const nellHeim = c => spielzug(c, [{ t: 'folgt', id: NELL, an: true }, { t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
const ergebnis = c => falten(c).vertraege[ID].ergebnis

test('Atlas: White Kilns in den Kiln Banks, Königsstraße und Wildpfad über Waywain, Axle Keep; Stufe passt zu Gefahr 3; XP nach Formel', () => {
  const k = welt.orte.find(x => x.id === KILNS); assert.equal(k.name, 'White Kilns'); assert.equal(k.art, 'R'); assert.equal(k.gebiet, meta.gebiet)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'Kiln Banks'); assert.equal(g.gefahr, 3); assert.ok(g.wege.includes('Königsstraße'))
  assert.ok(meta.stufe >= 8 && meta.stufe <= 11)
  const ws = welt.siedlungen.find(x => x.id === H); assert.equal(ws.halle, true); assert.equal(ws.anker.find(a => a.name === 'Axle Keep').zeile, 'Gespanne und Radwechsel')
  assert.deepEqual(welt.wege.find(w => w.name === 'Wildpfad').halte, ['Gorse', 'Waywain'])
  assert.ok(['Waywain', 'Ashbridge'].every(n => welt.wege.find(w => w.name === 'Königsstraße').halte.includes(n)))
  assert.equal(welt.siedlungen.find(x => x.id === 'town.blackgate').anker.find(a => a.name === 'Lost Company').zeile, 'Namen vermisster Trupps')
  const v = vertrag(); for (const w of v.wege) { assert.equal(w.xp, Math.round(10 * 15 * 3) * 5); assert.ok(w.gold >= 200 && w.gold <= 350) }
  assert.equal(v.teil.gold, v.wege.find(w => w.id === 'sturm').gold / 2); assert.equal(v.teil.xp, 1125); assert.equal(meta.staette.erneuerung, null)
  assert.equal(v.buehne[0].schafft.filter(x => x.rolle === 'schuetzling').length, 1, 'genau ein Schützling')
})

test('Hauptweg „Abzug ohne Blut“: Merel nimmt an und zieht ab, Alaric gibt sein Wort, Nell heim → 320 G / 2250 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }])
  assert.equal(falten(c).wesen[MEREL].elite, true)
  spielzug(c, [merel('geflohen'), wort]); nellHeim(c)
  const s = falten(c); assert.equal(s.gold, 320); assert.equal(s.xp, 2250); assert.equal(ergebnis(c).stufe, 'abzug')
  assert.equal(s.wesen[MEREL].lebt, true)
})

test('Weg „Öfen geräumt“: Torwache, Plünderer und Merel im Kampf (Merels Tod löst ihr Kopffeld auf, Regel 15), Stätte mit Gutschrift für Alaric, Nell heim → 300 G', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }])
  spielzug(c, [feld('torwache'), feld('pluenderer'), merel('getoetet')])
  assert.equal(falten(c).ebenen[ST].fortschritt.garbe, 'pc'); assert.equal(falten(c).ebenen[ST].geraeumt.gutschrift, 'pc')
  nellHeim(c); const s = falten(c); assert.equal(s.gold, 300); assert.equal(s.xp, 2250); assert.equal(ergebnis(c).stufe, 'sturm')
})

test('Teilstufe: nur Nell nachts aus dem unteren Ofen geholt, ausdrücklich als Teil abgegeben → 150 G / 1125 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }]); nellHeim(c)
  assert.ok(abgelehnt(c).includes('nicht_bereit'))
  spielzug(c, [{ t: 'abgabe', id: ID, teil: true }])
  const s = falten(c); assert.equal(s.gold, 150); assert.equal(s.xp, 1125); assert.equal(s.ebenen[ST].geraeumt, null)
})

// Kernregeln 13 und 15 (v2.1): Die Stätte gibt es erst mit dem Aushang (davor keine_ebene). Ist sie vor der Annahme geräumt, sind beide Vollwege
// gesperrt, die Teilstufe (Nell heim) geht aber noch: Der Aushang bleibt annehmbar, die Karte zeigt sofort NUR TEILSTUFE (früher: nicht annehmbar).
// Kern v2.2 R30: Hat Alaric selbst vor der Annahme geräumt, nennt der Grund ihn (vorher hieß es fälschlich „von anderen geräumt“).
// Kern v2.2 R26: Das verdeckte Wort ist vor seiner Aufdeckung nicht wählbar (wahl_noch_nicht_moeglich, kein Preis).
test('Ohne Fassung; die Einmalstätte entsteht mit dem Aushang: vorher keine_ebene, von Alaric vor der Annahme geräumt → Vollwege gesperrt mit Grund „von Alaric“ (R30), der Aushang bleibt für Nell (Regel 13); das Wort erst nach Aufdeckung und Zusage (R26)', () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  const c = start(); spielzug(c, [wort]); assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich'))
  assert.deepEqual(karte(c).schritte.map(x => x.id), ['kilns', 'geraeumt'])
  spielzug(c, [{ t: 'reise', nach: KILNS }, wort]); assert.equal(abgelehnt(c).filter(x => x === 'wahl_noch_nicht_moeglich').length, 2, 'an den Öfen, aber vor Merels Zusage')
  spielzug(c, [merel('geflohen'), wort, wort]); assert.ok(abgelehnt(c).includes('schon_entschieden'))
  assert.deepEqual(karte(c).schritte.map(x => x.id), ['kilns', 'geraeumt', 'abgezogen', 'wort', 'heim'])
  const c2 = neu(); spielzug(c2, [feld('torwache')]); assert.ok(abgelehnt(c2).includes('keine_ebene'), 'vor dem Aushang gibt es die Stätte nicht')
  // An den Öfen geräumt (nicht aus Waywain; Felder einer Stätte prüft der Kern noch nicht auf den Ort, siehe white_kilns.angriff).
  spielzug(c2, [aushang(), { t: 'reise', nach: KILNS }, feld('torwache'), feld('pluenderer'), feld('garbe'), { t: 'reise', nach: H }, { t: 'annahme', id: ID }])
  const s2 = falten(c2); assert.equal(s2.vertraege[ID].status, 'aktiv'); assert.equal(s2.wesen[MEREL].ende.wie, 'getoetet', 'das Kopffeld entscheidet Merels Ausgang')
  let e2 = auswerten(s2, s2.vertraege[ID]); assert.equal(e2.verbaut.sturm, true); assert.equal(e2.teilMoeglich, true)
  assert.equal(e2.schritte.geraeumt.warum, 'von Alaric vor der Annahme geräumt; die Stätte kehrt nicht wieder', 'Alaric hat selbst zu früh geräumt (R30)')
  // R26: Der verdeckte Abzug ist schon vor seiner Aufdeckung unmöglich (Merel fiel über ihr Kopffeld); er meldet das neutral, damit Siegel und
  // Abnahme stimmen, und sein Text bleibt verdeckt (früher: noch offen bis zur Ankunft).
  assert.equal(e2.verbaut.abzug, true); assert.equal(e2.schritte.abgezogen.warum, 'nicht mehr erreichbar')
  assert.ok(!karte(c2).schritte.some(x => x.id === 'abgezogen'), 'der Text bleibt verdeckt'); assert.equal(karte(c2).siegel, 'NUR TEILSTUFE')
  spielzug(c2, [{ t: 'reise', nach: KILNS }]); assert.ok(!abgelehnt(c2).includes('id_vergeben'), 'Merel wird nicht noch einmal geschaffen')
  assert.deepEqual(falten(c2).abgelehnt.filter(x => x.warum !== 'wahl_noch_nicht_moeglich').map(x => x.warum), ['keine_ebene'], 'kein Schritt vom falschen Ort')
  e2 = eva(c2); assert.equal(e2.verbaut.abzug, true); assert.equal(e2.schritte.abgezogen.warum, 'vor der Annahme geschehen')
  assert.equal(karte(c2).siegel, 'NUR TEILSTUFE')
  nellHeim(c2); assert.equal(falten(c2).gold, 150); assert.equal(ergebnis(c2).stufe, 'teil')
})

test('Fehler: Wortbruch – Merel zieht ab, Wort gegeben, dann die abziehende Torwache und die Plünderer gestürmt → beide Vollwege verbaut, nur die Teilstufe', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, merel('geflohen'), wort])
  assert.equal(falten(c).ebenen[ST].fortschritt.garbe, 'pc', 'Merels Abzug löst ihr Kopffeld auf (Kopplung)')
  spielzug(c, [feld('torwache'), feld('pluenderer')])
  const e = eva(c); assert.equal(e.verbaut.abzug, true); assert.equal(e.verbaut.sturm, true)
  assert.equal(e.schritte.abgezogen.erfuellt, true); assert.equal(falten(c).ebenen[ST].geraeumt.gutschrift, 'pc')
  nellHeim(c); const s = falten(c); assert.equal(s.gold, 150); assert.equal(ergebnis(c).stufe, 'teil')
})

test('Fehler: falscher Ausgang – Merel ergibt sich statt abzuziehen → „Abzug“ verbaut, „Öfen geräumt“ bleibt offen', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, merel('ergeben')])
  const e = eva(c); assert.equal(e.verbaut.abzug, true); assert.equal(e.verbaut.sturm, false); assert.equal(karte(c).siegel, 'OFFEN')
})

test('Fehler: Nell stirbt → nichts mehr zahlbar (UNERFÜLLBAR); erzählte Fremdräumung und erzählte Felder binden nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }])
  antwort(c, [{ t: 'behauptung', text: 'Eine Söldnertruppe aus Waywain war schneller und hat die Öfen geleert.' }, feld('torwache', 'fremd')])
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.deepEqual(falten(c).ebenen[ST].fortschritt, {})
  spielzug(c, [{ t: 'stirbt', id: NELL }])
  const e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.teil, null); assert.equal(karte(c).siegel, 'UNERFÜLLBAR')
  assert.equal(e.schritte.heim.warum, 'Nell Dray, Fuhrknecht von Axle Keep ist tot')
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: KILNS }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Merel sticht Nell nieder.' }], 'B')
  const s0 = falten(neuLaden(c)); assert.equal(s0.wesen[NELL].lebt, true); assert.equal(s0.wesen[MEREL].ende, null)
  bearbeite(c, i, [{ t: 'reise', nach: 'dusk-01a' }]); assert.equal(falten(c).wesen[MEREL], undefined)
  spielzug(c, [{ t: 'reise', nach: KILNS }]); assert.equal(falten(c).wesen[NELL].rolle, 'schuetzling')
})

test('Fehler: Abgabe an den Öfen abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, merel('geflohen'), wort, { t: 'abgabe', id: ID }])
  assert.ok(abgelehnt(c).includes('keine_halle'))
  nellHeim(c); spielzug(c, [{ t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 320); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})
