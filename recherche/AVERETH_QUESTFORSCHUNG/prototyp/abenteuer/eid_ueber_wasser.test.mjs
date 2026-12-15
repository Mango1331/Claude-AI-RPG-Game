import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { meta, vertrag, FRIST } from './eid_ueber_wasser.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ID = 'eid_ueber_wasser', Q = 'q.eid_ueber_wasser'
const GERICHT = 'ort.dusk-08a.contract-court', LASTSHARE = 'ort.dusk-08a.last-share', FURT = 'ort.dusk-06c.kiesfurt', STAIRFOOT = 'town.stairfoot'
const ISHKE = `${Q}.ishke`, RUSK = `${Q}.rusk`, MARKE = `${Q}.buergschaftsmarke`, VARR = `${Q}.varr`, SOLDBRIEF = `${Q}.soldbrief`
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const ergebnis = c => falten(c).vertraege[ID].ergebnis
const uebernehmen = c => spielzug(c, [{ t: 'reise', nach: GERICHT }, { t: 'folgt', id: ISHKE, an: true }])
const ankunft = c => spielzug(c, [{ t: 'reise', nach: STAIRFOOT }])
const heim = c => spielzug(c, [{ t: 'folgt', id: ISHKE, an: false }, { t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
const varr = (wie, von = 'pc') => ({ t: 'ende', id: VARR, wie, von })

test('Atlas: Contract Court, Last Share, Königsstraße und Kupferweg, Stairfoot im Dominion; Stufe passt zu The Divides; XP nach Formel', () => {
  const bg = welt.siedlungen.find(x => x.id === H)
  assert.equal(bg.anker.find(a => a.name === 'Contract Court').zeile, 'Vertragsgericht am Platz')
  assert.equal(bg.anker.find(a => a.name === 'Last Share').zeile, 'Teilung der Jagdbeute')
  const sf = welt.siedlungen.find(x => x.id === STAIRFOOT)
  assert.equal(sf.reich, 'ash'); assert.equal(sf.halle, false); assert.equal(sf.zeile, 'Sinter bildet Stufen über alten Schürfrechten.')
  assert.ok(['Blackgate', 'Cairnwall', 'Blue Cinder'].every(n => welt.wege.find(w => w.name === 'Königsstraße').halte.includes(n)))
  assert.ok(['Blue Cinder', 'Stairfoot'].every(n => welt.wege.find(w => w.name === 'Kupferweg').halte.includes(n)))
  assert.equal(welt.siedlungen.find(x => x.name === 'Blue Cinder'), undefined, 'Blue Cinder hat keine Atlas-ID (Kanonfrage)')
  assert.match(welt.siedlungen.find(x => x.id === 'town.threadwell').zeile, /Koboldfamilien/)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'The Divides'); assert.equal(g.gefahr, 3); assert.equal(g.habitat, 'Flussauen und Kiesbänke')
  assert.ok(g.wege.includes('Königsstraße')); assert.ok(meta.stufe >= 8 && meta.stufe <= 11)
  const v = vertrag(); for (const w of v.wege) { assert.equal(w.xp, Math.round(8 * 15 * 3) * 5); assert.ok(w.gold >= 200 && w.gold <= 350) }
  assert.equal(v.teil.gold, v.wege.find(w => w.id === 'eid').gold / 2); assert.equal(v.teil.xp, 900)
  assert.equal(v.buehne.flatMap(b => b.schafft).filter(x => x.rolle === 'schuetzling').length, 1, 'genau ein Schützling')
})

test('Hauptweg „Eid erneuert“: Ishke übernommen, über den Wachkamm statt die Furt, vor dem Neumond in Stairfoot → 260 G / 1800 XP', () => {
  const c = start(); uebernehmen(c); spielzug(c, [{ t: 'reise', nach: 'town.pinefold' }, { t: 'zeit', minute: FRIST - 120 }]); ankunft(c)
  assert.equal(falten(c).wesen[VARR], undefined, 'ohne Furt kein Überfall'); heim(c)
  const s = falten(c); assert.equal(s.gold, 260); assert.equal(s.xp, 1800); assert.equal(ergebnis(c).stufe, 'eid')
})

test('Weg „Bürgschaft gelöst“: Marke aus dem Last Share, an der Furt zieht Varr ab → 300 G', () => {
  const c = start(); uebernehmen(c); spielzug(c, [{ t: 'reise', nach: LASTSHARE }, { t: 'gibt', id: MARKE, an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: FURT }, varr('geflohen')]); ankunft(c); heim(c)
  const s = falten(c); assert.equal(s.gold, 300); assert.equal(ergebnis(c).stufe, 'buerge'); assert.equal(s.dinge[MARKE].halter, 'gilde')
})

test('Weg „Auftraggeber benannt“: Varr ergibt sich an der Furt, sein Soldbrief nennt Cairnwall → 330 G', () => {
  const c = start(); uebernehmen(c); spielzug(c, [{ t: 'reise', nach: FURT }])
  assert.equal(falten(c).dinge[SOLDBRIEF].halter, VARR)
  spielzug(c, [{ t: 'ende', id: `${Q}.soeldner1`, wie: 'getoetet', von: 'pc' }, varr('ergeben'), { t: 'gibt', id: SOLDBRIEF, an: 'pc' }])
  ankunft(c); heim(c)
  const s = falten(c); assert.equal(s.gold, 330); assert.equal(ergebnis(c).stufe, 'auftraggeber')
})

test('Teilstufe: Ishke lebt, kommt aber nach dem Neumond an → alle Vollwege verbaut, 130 G / 900 XP ohne Teilwunsch', () => {
  const c = start(); uebernehmen(c); spielzug(c, [{ t: 'zeit', minute: FRIST + 1 }]); ankunft(c)
  const e = eva(c); assert.equal(e.schritte.eid.warum, 'das Zeitfenster hat sich geschlossen'); assert.equal(e.unmoeglich, true)
  assert.equal(karte(c).siegel, 'TEILSTUFE'); heim(c)
  const s = falten(c); assert.equal(s.gold, 130); assert.equal(s.xp, 900); assert.equal(s.wesen[ISHKE].lebt, true)
})

// Kernregel 13 (v2.1): Die Frist schließt alle Vollwege, die Teilstufe („zu spät, aber lebend“) aber nicht; ein Aushang ohne Ablaufdatum bleibt
// darum nach dem Neumond annehmbar (früher: fenster_geschlossen). Am Brett hängt der Planer ihn nur dauer = 3 Tage aus: Er läuft ab, bevor die
// Frist (Tag 4, 18 Uhr) fällt, also hängt nie eine Karte, die nur noch die Teilstufe zahlt.
test('Ohne Fassung: Bürge, Furt und Teilziel erscheinen erst mit dem Gericht; nach der Frist hält nur die Teilstufe den Aushang (Regel 13) mit Hinweis NUR TEILSTUFE (R30), am Brett läuft er vorher ab', () => {
  assert.equal(meta.fassungen, null); assert.deepEqual(vertrag(), vertrag())
  const c = start(); assert.deepEqual(karte(c).schritte.map(x => x.id), ['gericht', 'eid'])
  uebernehmen(c); assert.deepEqual(karte(c).schritte.map(x => x.id), ['gericht', 'buerge', 'furt', 'eid', 'spaet'])
  const c2 = chat({ hier: H, hallen: [H] }); spielzug(c2, [{ t: 'aushang', v: vertrag() }, { t: 'zeit', minute: FRIST + 1 }])
  assert.deepEqual(brett(falten(c2), H).abgenommen, []); assert.equal(brett(falten(c2), H).offen[0].hinweis, 'NUR TEILSTUFE', 'der Aushang sagt es (R30)')
  spielzug(c2, [{ t: 'annahme', id: ID }]); assert.equal(karte(c2).siegel, 'NUR TEILSTUFE', 'schon vor Ishkes Auftritt: Fenster vor Person (R30)')
  uebernehmen(c2); assert.equal(karte(c2).siegel, 'NUR TEILSTUFE')
  ankunft(c2); heim(c2); assert.equal(ergebnis(c2).stufe, 'teil'); assert.equal(falten(c2).gold, 130)
  const c3 = chat({ hier: H, hallen: [H] }); spielzug(c3, [{ t: 'aushang', v: { ...vertrag(), aushang: { tag: 1, bisTag: meta.dauer } } }])
  assert.ok(meta.dauer < Math.floor(FRIST / 1440) + 1, 'der Aushang endet vor dem Tag der Frist')
  spielzug(c3, [{ t: 'zeit', minute: meta.dauer * 1440 }, { t: 'annahme', id: ID }])
  assert.ok(abgelehnt(c3).includes('abgelaufen')); assert.deepEqual(brett(falten(c3), H).abgenommen.map(x => x.warum), ['abgelaufen'])
})

test('Fehler: Tabu – trotz Marke Varr an der Furt erschlagen → „Bürgschaft gelöst“ verbaut, „Auftraggeber“ falscher Ausgang; es bleibt „Eid erneuert“', () => {
  const c = start(); uebernehmen(c); spielzug(c, [{ t: 'reise', nach: LASTSHARE }, { t: 'gibt', id: MARKE, an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: FURT }, varr('getoetet'), { t: 'gibt', id: SOLDBRIEF, an: 'pc' }])
  const e = eva(c); assert.equal(e.verbaut.buerge, true); assert.equal(e.verbaut.auftraggeber, true)
  assert.equal(e.schritte.varr.warum, 'Ausgang „getötet“ erfüllt dieses Ziel nicht')
  ankunft(c); heim(c); assert.equal(falten(c).gold, 260); assert.equal(ergebnis(c).stufe, 'eid')
})

test('Fehler: Ishke fällt an der Furt → nichts zahlbar (UNERFÜLLBAR); Fremde bezwingen Varr → nur „Auftraggeber“ unmöglich', () => {
  const c = start(); uebernehmen(c); spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'stirbt', id: ISHKE }])
  const e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.teil, null); assert.equal(karte(c).siegel, 'UNERFÜLLBAR')
  assert.equal(e.schritte.eid.warum, 'Ishke von Threadwell ist tot')
  const c2 = start(); uebernehmen(c2); spielzug(c2, [{ t: 'reise', nach: FURT }, varr('ergeben', 'fremd')])
  const e2 = eva(c2); assert.equal(e2.verbaut.auftraggeber, true); assert.equal(e2.verbaut.eid, false)
  assert.equal(e2.schritte.varr.warum, 'Hauptmann Varr wurde von anderen bezwungen')
})

test('Fehler: erzählte Ishke und erzählter Eid binden nicht; Swipe und Reload ändern nichts; Edit vor dem Auftritt im Last Share nimmt ihn zurück', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: GERICHT }])
  antwort(c, [{ t: 'wesen', id: 'npc.ishke', name: 'Ishke von Threadwell' }, { t: 'behauptung', text: 'Der Eid ist erneuert.' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.ishke', an: true }, { t: 'reise', nach: STAIRFOOT }])
  assert.equal(eva(c).schritte.eid.erfuellt, false); assert.equal(eva(c).schritte.eid.warum, 'Ishke von Threadwell folgt ihm nicht')
  const i = spielzug(c, [{ t: 'reise', nach: LASTSHARE }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Rusk ist längst über alle Berge.' }], 'B')
  assert.equal(falten(neuLaden(c)).dinge[MARKE].halter, RUSK)
  bearbeite(c, i, [{ t: 'reise', nach: H }]); assert.equal(falten(c).dinge[MARKE], undefined)
  spielzug(c, [{ t: 'reise', nach: LASTSHARE }]); assert.equal(falten(c).dinge[MARKE].halter, RUSK)
})

test('Fehler: Abgabe in Stairfoot abgelehnt (keine Halle); doppelte Abgabe zahlt einmal', () => {
  const c = start(); uebernehmen(c); ankunft(c); spielzug(c, [{ t: 'abgabe', id: ID }]); assert.ok(abgelehnt(c).includes('keine_halle'))
  heim(c); spielzug(c, [{ t: 'abgabe', id: ID }])
  const s = falten(c); assert.equal(s.gold, 260); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})
