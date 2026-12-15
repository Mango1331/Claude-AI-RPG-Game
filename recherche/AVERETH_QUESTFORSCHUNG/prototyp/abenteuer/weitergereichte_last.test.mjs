import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './weitergereichte_last.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, KREUZ = 'vale.grey-cross', MUEHLE = 'vale.stilt-mill', PIPPIN = 'town.pippin', HAENDLER = 'haendler.pippin.grey-scale'
const Q = 'q.weitergereichte_last', LADE = `${Q}.lade`, SIEGEL = `${Q}.siegel`, KOBOLD = `${Q}.nettelruf`, WARDEIN = `${Q}.wardein`
const ID = 'weitergereichte_last'
const start = (f = 'nettelruf') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(f) }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const bisMuehle = c => { spielzug(c, [{ t: 'reise', nach: KREUZ }]); spielzug(c, [{ t: 'reise', nach: MUEHLE }]) }
const atlasName = o => o.anker ? welt.siedlungen.find(s => s.id === o.anker)?.anker.find(a => a.name === o.name)?.name
  : [...welt.orte, ...welt.gebiete, ...welt.siedlungen, ...welt.dungeons].find(x => x.id === o.id)?.name

test('Atlas: Grey Cross, Stilt Mill, Pippin mit Grey Scale und Halle stimmen; Stufe passt zum Gefahrgrad; XP und Gold nach Formel', () => {
  for (const o of meta.orte) assert.equal(atlasName(o), o.name, o.id)
  assert.equal(welt.orte.find(x => x.id === KREUZ).zeile, 'Pilger geben die Last weiter')
  assert.equal(welt.orte.find(x => x.id === MUEHLE).gebiet, 'vale-09b')
  assert.equal(welt.siedlungen.find(x => x.id === PIPPIN).anker.find(a => a.name === 'Grey Scale').zeile, 'Ankauf von Häuten und Wachs')
  assert.ok(welt.siedlungen.find(x => x.id === 'town.abbotshorn').anker.some(a => a.name === 'Tallow Cloister'))
  assert.equal(welt.siedlungen.find(x => x.id === H).halle, true)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'Pippin Banks'); assert.equal(g.gefahr, 2)
  assert.equal(g.familie, 'Heckenkobolde'); assert.ok(g.wege.includes('Pilgerweg'))
  assert.ok(meta.stufe >= 4 && meta.stufe <= 7, 'Gefahr 2 → Fenster [1,3]/[4,7]')
  assert.ok(welt.monster.some(m => m.id === 'goblin'))
  for (const f of meta.fassungen) {
    const v = vertrag(f)
    for (const w of v.wege) { assert.equal(w.xp, Math.round(4 * 15 * 2) * 5); assert.ok(w.gold >= 90 && w.gold <= 180) }
    assert.equal(v.teil.xp, 300); assert.equal(v.teil.gold, v.wege[0].gold / 2)
  }
})

test('Hauptweg (Fassung Nettelruf, Tausch): Schellen gegen die Lade, zurück an den Grey Cross → 100 G / 600 XP, der Kobold lebt', () => {
  const c = start(); bisMuehle(c)
  spielzug(c, [{ t: 'ding', id: 'haendler.alderwatch.apple-ring.schellen', name: 'Schellenkranz vom Apple Ring', halter: 'pc' },
    { t: 'gibt', id: 'haendler.alderwatch.apple-ring.schellen', an: KOBOLD }, { t: 'gibt', id: LADE, an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'gibt', id: LADE, an: WARDEIN }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 100); assert.equal(s.xp, 600); assert.equal(s.vertraege[ID].ergebnis.stufe, 'kreuz')
  assert.equal(s.dinge[LADE].halter, WARDEIN, 'die Lade geht am Grey Cross weiter, nicht an den Schalter')
  assert.equal(s.dinge[SIEGEL].halter, LADE); assert.equal(s.wesen[KOBOLD].lebt, true)
})

test('Weg „Schalter“ (Kampf): Nettelruf erschlagen verbaut den Grey Cross; die Lade am Schalter zahlt 90 G / 600 XP', () => {
  const c = start(); bisMuehle(c)
  spielzug(c, [{ t: 'ende', id: KOBOLD, wie: 'getoetet', von: 'pc' }, { t: 'gibt', id: LADE, an: 'pc' }])
  const e = eva(c); assert.equal(e.verbaut.kreuz, true); assert.equal(e.verbaut.schalter, false)
  heim(c)
  const s = falten(c); assert.equal(s.gold, 90); assert.equal(s.xp, 600); assert.equal(s.vertraege[ID].ergebnis.stufe, 'schalter')
  assert.equal(s.dinge[LADE].halter, 'gilde')
})

test('Fassung Grey Scale: an der Mühle nur Nettelruf mit Wachskuchen, die Spur führt nach Pippin; dort gekauft, am Grey Cross übergeben → 100 G', () => {
  const c = start('grey_scale'); bisMuehle(c)
  let s = falten(c); assert.equal(s.dinge[LADE], undefined, 'keine Lade an der Mühle')
  assert.ok(karte(c).schritte.some(x => x.id === 'pippin'), 'der Auftritt zeigt den Weg nach Pippin')
  spielzug(c, [{ t: 'reise', nach: PIPPIN }])
  s = falten(c); assert.equal(s.dinge[LADE].halter, HAENDLER); assert.equal(s.dinge[SIEGEL].halter, LADE)
  assert.match(karte(c).schritte.find(x => x.id === 'lade').warum, /liegt bei haendler\.pippin\.grey-scale/)
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'pc' }, { t: 'reise', nach: KREUZ }, { t: 'gibt', id: LADE, an: WARDEIN }]); heim(c)
  s = falten(c); assert.equal(s.gold, 100); assert.equal(s.xp, 600)
})

test('Fassungen: jede zeigt sich erst über Auftritte; Diebstahl beim schlafenden Kobold ist eine Engine-Übergabe und verbaut nichts', () => {
  const c = start(); let k = karte(c)
  assert.deepEqual(k.schritte.map(x => x.id), ['kreuz', 'lade', 'siegel'], 'vor dem Grey Cross: weder Mühle noch Wardein')
  spielzug(c, [{ t: 'reise', nach: KREUZ }]); k = karte(c)
  assert.deepEqual(k.schritte.map(x => x.id), ['kreuz', 'muehle', 'lade', 'uebergabe', 'siegel'])
  spielzug(c, [{ t: 'reise', nach: MUEHLE }]); assert.equal(falten(c).dinge[LADE].halter, KOBOLD)
  antwort(c, [], 'Nettelruf schläft über seinem Lied ein.'); wische(c, [], 'Nettelruf singt weiter.')
  assert.equal(falten(neuLaden(c)).dinge[LADE].halter, KOBOLD, 'Swipe und Reload würfeln die Fassung nicht neu')
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'pc' }], 'Ich ziehe ihm die Lade leise unter dem Arm weg.')
  const e = eva(c); assert.equal(e.bereit, true); assert.equal(e.weg.id, 'schalter'); assert.equal(e.verbaut.kreuz, false)
  for (const f of meta.fassungen) assert.deepEqual(vertrag(f), vertrag(f))
})

test('Teilstufe: Alaric bricht das Siegel → beide Vollwege verbaut, die Lade zahlt von selbst 50 G / 300 XP', () => {
  const c = start(); bisMuehle(c)
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'pc' }, { t: 'gibt', id: SIEGEL, an: 'verloren' }])
  const e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.verbaut.kreuz, true); assert.equal(e.verbaut.schalter, true)
  assert.equal(karte(c).siegel, 'TEILSTUFE')
  heim(c); const s = falten(c); assert.equal(s.gold, 50); assert.equal(s.xp, 300); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
})

test('Fehler: Ersatzlade vom Red Nails bindet nicht; die echte Lade beim Pear Weight verkauft und zurückgekauft bindet wieder (ENT-440)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KREUZ }])
  spielzug(c, [{ t: 'ding', id: 'haendler.alderwatch.red-nails.lade', name: 'Eisenbeschlagene Lade', halter: 'pc' }])
  heim(c); assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: MUEHLE }, { t: 'gibt', id: LADE, an: 'pc' }, { t: 'reise', nach: H },
    { t: 'gibt', id: LADE, an: 'haendler.alderwatch.pear-weight' }])
  assert.equal(eva(c).bereit, false)
  assert.match(karte(c).schritte.find(x => x.id === 'lade').warum, /liegt bei haendler\.alderwatch\.pear-weight/)
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'pc' }, { t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 90); assert.equal(s.auszahlungen, 1)
})

test('Fehler: Übergabe am Schalter an die Gilde zählt (ENT-436); Abgabe am Grey Cross wird abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); bisMuehle(c)
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'pc' }, { t: 'reise', nach: KREUZ }, { t: 'abgabe', id: ID }])
  assert.ok(abgelehnt(c).includes('keine_halle')); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'gibt', id: LADE, an: 'gilde' }])
  assert.equal(eva(c).schritte.lade.erfuellt, true)
  spielzug(c, [{ t: 'abgabe', id: ID }, { t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 90); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})

test('Fehler: erzählter Siegelbruch, erzählte Lade und ein erzählter zweiter Kobold vergeben und verbauen nichts', () => {
  const c = start(); bisMuehle(c)
  antwort(c, [{ t: 'gibt', id: SIEGEL, an: 'verloren' }, { t: 'ding', id: `${Q}.lade2`, name: 'Versiegelte Lade', halter: 'pc' },
    { t: 'wesen', id: `${Q}.nettelruf2`, name: 'Nettelrufs Bruder' },
    { t: 'behauptung', text: 'Alaric trägt die Lade zurück, und Merek trägt sie ins Buch ein.' }])
  const a = abgelehnt(c); assert.ok(a.includes('nur_befehlsphase')); assert.ok(a.includes('reservierte_identitaet'))
  const s = falten(c); assert.equal(s.dinge[SIEGEL].halter, LADE); assert.equal(s.dinge[LADE].halter, KOBOLD)
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Fehler: Tabu – erst Nettelruf erschlagen, dann am Grey Cross übergeben zahlt nicht; Merek gibt die Lade zurück, der Schalter zahlt 90 G', () => {
  const c = start(); bisMuehle(c)
  spielzug(c, [{ t: 'ende', id: KOBOLD, wie: 'getoetet', von: 'pc' }, { t: 'gibt', id: LADE, an: 'pc' }, { t: 'reise', nach: KREUZ },
    { t: 'gibt', id: LADE, an: WARDEIN }])
  let e = eva(c); assert.equal(e.schritte.uebergabe.erfuellt, true); assert.equal(e.verbaut.kreuz, true); assert.equal(e.bereit, false)
  heim(c); assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'gibt', id: LADE, an: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 90); assert.equal(s.vertraege[ID].ergebnis.stufe, 'schalter')
})

test('Fehler: Fremde erschlagen Nettelruf → kein Tabu; Lade an der Mühle abgelegt und wieder aufgehoben bindet; im Fluss verloren → unerfüllbar', () => {
  const c = start(); bisMuehle(c)
  spielzug(c, [{ t: 'ende', id: KOBOLD, wie: 'getoetet', von: 'fremd' }, { t: 'gibt', id: LADE, an: 'pc' }, { t: 'gibt', id: LADE, an: MUEHLE }])
  let e = eva(c); assert.equal(e.verbaut.kreuz, false, 'nur Alarics Ausgang verletzt das Tabu'); assert.equal(e.bereit, false)
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'pc' }]); e = eva(c); assert.equal(e.bereit, true)
  const c2 = start(); bisMuehle(c2); spielzug(c2, [{ t: 'gibt', id: LADE, an: 'pc' }, { t: 'gibt', id: LADE, an: 'verloren' }])
  e = eva(c2); assert.equal(e.unmoeglich, true); assert.equal(e.teil, null); assert.equal(karte(c2).siegel, 'UNERFÜLLBAR')
  spielzug(c2, [{ t: 'gibt', id: LADE, an: 'pc' }]); assert.ok(abgelehnt(c2).includes('endgueltig_verloren'))
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor der Mühle nimmt den Auftritt zurück, gleiche IDs beim Wiederkommen', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KREUZ }]); const i = spielzug(c, [{ t: 'reise', nach: MUEHLE }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Der Kobold wirft Alaric die Lade vor die Füße.' }], 'B')
  let s = falten(neuLaden(c)); assert.equal(s.dinge[LADE].halter, KOBOLD); assert.equal(s.wesen[KOBOLD].lebt, true)
  bearbeite(c, i, [{ t: 'reise', nach: PIPPIN }]); s = falten(c)
  assert.equal(s.wesen[KOBOLD], undefined); assert.equal(s.dinge[LADE], undefined)
  spielzug(c, [{ t: 'reise', nach: MUEHLE }]); s = falten(c)
  assert.equal(s.dinge[LADE].halter, KOBOLD); assert.equal(s.wesen[KOBOLD].stufe, 4); assert.equal(s.wesen[KOBOLD].quelle, 'engine')
})
