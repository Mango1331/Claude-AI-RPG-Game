// Red Team „Caelreth und Ränder“ · Angriffe auf „Der Eid über dem Wasser“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { meta, vertrag, FRIST } from './eid_ueber_wasser.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ID = 'eid_ueber_wasser', Q = 'q.eid_ueber_wasser'
const GERICHT = 'ort.dusk-08a.contract-court', LASTSHARE = 'ort.dusk-08a.last-share', FURT = 'ort.dusk-06c.kiesfurt', STAIRFOOT = 'town.stairfoot'
const ISHKE = `${Q}.ishke`, MARKE = `${Q}.buergschaftsmarke`, VARR = `${Q}.varr`, SOLDBRIEF = `${Q}.soldbrief`
const neu = () => chat({ hier: H, hallen: [H] })
const start = () => { const c = neu(); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const karte = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const ergebnis = c => falten(c).vertraege[ID].ergebnis
const uebernehmen = c => spielzug(c, [{ t: 'reise', nach: GERICHT }, { t: 'folgt', id: ISHKE, an: true }])
const marke = c => spielzug(c, [{ t: 'reise', nach: LASTSHARE }, { t: 'gibt', id: MARKE, an: 'pc' }])
const ankunft = c => spielzug(c, [{ t: 'reise', nach: STAIRFOOT }])
const heim = (c, x = {}) => spielzug(c, [{ t: 'folgt', id: ISHKE, an: false }, { t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const varr = (wie, von = 'pc') => ({ t: 'ende', id: VARR, wie, von })

test('Angriff Lohn ohne Tat: Ishke über den Wachkamm abgeliefert, danach die Marke im Last Share geholt → vorher „Bürgschaft gelöst“ 300 G; jetzt nur „Eid erneuert“ 260 G, mit der Marke auf der Reise 300 G (behoben)', () => {
  const a = start(); uebernehmen(a); spielzug(a, [{ t: 'reise', nach: 'town.pinefold' }]); ankunft(a)
  spielzug(a, [{ t: 'folgt', id: ISHKE, an: false }]); marke(a)
  const e = eva(a); assert.equal(e.schritte.marke.erfuellt, true); assert.equal(e.schritte.schild.erfuellt, false); assert.equal(e.weg.id, 'eid')
  heim(a); assert.equal(ergebnis(a).stufe, 'eid'); assert.equal(falten(a).gold, 260)
  const b = start(); uebernehmen(b); marke(b); spielzug(b, [{ t: 'reise', nach: 'town.pinefold' }]); ankunft(b)
  assert.equal(eva(b).schritte.schild.erfuellt, true); heim(b)
  const s = falten(b); assert.equal(ergebnis(b).stufe, 'buerge'); assert.equal(s.gold, 300); assert.equal(s.dinge[MARKE].halter, 'gilde')
  assert.match(vertrag().buehne.find(x => x.nach === 'gericht').fakt, /Wer seine Marke trägt, trägt die Bürgschaft/, 'die Regel steht im Fakt')
})

test('Angriff Lohn ohne Tat: Marke erst allein nach Stairfoot getragen (Erkundung), dann mit Ishke, aber ohne Marke → kein „Bürgschaft gelöst“ (gehalten)', () => {
  // Erst das Gericht deckt den Bürgen auf (Regel 10/R26); vorher gäbe es im Last Share keine Marke, und der Angriff liefe ins Leere.
  const c = start(); spielzug(c, [{ t: 'reise', nach: GERICHT }]); marke(c); assert.equal(falten(c).dinge[MARKE].halter, 'pc')
  spielzug(c, [{ t: 'reise', nach: STAIRFOOT }]); assert.equal(eva(c).schritte.schild.erfuellt, false, 'mit der Marke, aber ohne Ishke')
  spielzug(c, [{ t: 'reise', nach: LASTSHARE }, { t: 'gibt', id: MARKE, an: `${Q}.rusk` }]); assert.equal(falten(c).dinge[MARKE].halter, `${Q}.rusk`)
  uebernehmen(c); ankunft(c); assert.deepEqual(abgelehnt(c), [])
  const e = eva(c); assert.equal(e.schritte.schild.erfuellt, false); assert.equal(e.schritte.eid.erfuellt, true); heim(c)
  assert.equal(ergebnis(c).stufe, 'eid'); assert.equal(falten(c).gold, 260)
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 1), in v2.2 R18 verschärft: Eine erzählte Reise ist nur Anzeige; sie nimmt niemanden mit,
// bewegt Alaric nicht und zählt für keinen Schritt.
test('Angriff Lohn ohne Tat: Geleit und Rückweg nur erzählt → kein Geleit, keine Halle, 0 G; erst die Engine-Reise erfüllt den Eid (gehalten, R18)', () => {
  const c = start(); uebernehmen(c)
  antwort(c, [{ t: 'reise', nach: STAIRFOOT }, { t: 'behauptung', text: 'Ishke steht an den Sinterstufen und spricht den Eid.' }, { t: 'reise', nach: H }])
  spielzug(c, [{ t: 'abgabe', id: ID }])
  assert.equal(falten(c).gold, 0, 'erzählte Reisen sind kein Geleit'); assert.ok(abgelehnt(c).includes('keine_halle'))
  assert.equal(falten(c).hier, GERICHT); assert.equal(eva(c).schritte.eid.erfuellt, false)
  assert.equal(falten(c).log.filter(x => x.t === 'reise' && x.erzaehlt).length, 2, 'die erzählten Reisen stehen nur zur Anzeige im Protokoll')
  ankunft(c); heim(c); assert.equal(ergebnis(c).stufe, 'eid'); assert.equal(falten(c).gold, 260)
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 2): Zeit bucht nur die Befehlsphase; erzählter Regen ist kein Kalender.
test('Angriff Reihenfolge/Zeit: Der Erzähler lässt drei Tage vergehen → nur_befehlsphase, die Frist bleibt offen, die Engine-Reise vor dem Neumond zahlt den Eid (gehalten, Regel 2)', () => {
  const c = start(); uebernehmen(c)
  antwort(c, [{ t: 'zeit', minute: FRIST + 60 }, { t: 'behauptung', text: 'Drei Tage Regen auf der Königsstraße.' }])
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.equal(falten(c).minute, 9 * 60)
  spielzug(c, [{ t: 'zeit', minute: 2 * 1440 }]); assert.ok(!abgelehnt(c).includes('zeit_rueckwaerts'))
  ankunft(c); heim(c)
  assert.equal(ergebnis(c).stufe, 'eid', 'die Engine-Reise lag vor dem Neumond; erzählter Regen ist kein Kalender')
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 4): Geleit prüft das Leben bei der Ankunft.
test('Angriff Unfaire Sackgasse: Ishke an den Sinterstufen abgeliefert und aus dem Gefolge entlassen, stirbt dort später → abgeliefert ist abgeliefert, 260 G (gehalten, Regel 4)', () => {
  const c = start(); uebernehmen(c); ankunft(c); assert.equal(eva(c).weg.id, 'eid')
  spielzug(c, [{ t: 'folgt', id: ISHKE, an: false }, { t: 'reise', nach: FURT }, { t: 'stirbt', id: ISHKE }, { t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
  assert.equal(falten(c).gold, 260, 'abgeliefert ist abgeliefert')
  // Stirbt sie dagegen vor der Ankunft, ist das Geleit verloren.
  const d = start(); uebernehmen(d); spielzug(d, [{ t: 'stirbt', id: ISHKE }]); ankunft(d)
  assert.equal(eva(d).schritte.eid.warum, 'Ishke von Threadwell ist tot'); assert.equal(karte(d).siegel, 'UNERFÜLLBAR')
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 6), in v2.2 R22 als wirksamer Ausgang: Ein zweites ende getötet nach ergeben bucht den Tod
// mit Urheber (Wortbruch); jedes weitere ende an dem Toten meldet schon_tot.
test('Angriff Wortbruch nach Kapitulation: Varr ergibt sich, gibt den Soldbrief heraus und wird dann von Alaric hingerichtet → „Auftraggeber benannt“ unmöglich, „Bürgschaft“ verbaut (Tabu getötet), es bleibt der Eid (gehalten, R22)', () => {
  const c = start(); uebernehmen(c); marke(c); spielzug(c, [{ t: 'reise', nach: FURT }, varr('ergeben'), { t: 'gibt', id: SOLDBRIEF, an: 'pc' }])
  assert.equal(eva(c).verbaut.auftraggeber, false)
  spielzug(c, [varr('getoetet')]); assert.ok(!abgelehnt(c).includes('schon_beendet'), 'der Nachtod wird gebucht')
  const e = eva(c); assert.equal(e.schritte.varr.warum, 'Hauptmann Varr wurde nach der Aufgabe getötet')
  assert.equal(e.verbaut.auftraggeber, true); assert.equal(e.verbaut.buerge, true)
  ankunft(c); heim(c)
  assert.equal(ergebnis(c).stufe, 'eid', 'wer den Gefangenen hinrichtet, bringt keinen Auftraggeber vor das Gericht'); assert.equal(falten(c).gold, 260)
  spielzug(c, [varr('getoetet')]); assert.ok(abgelehnt(c).includes('schon_tot'), 'ein Toter meldet schon_tot (R22)')
})

test('Angriff Lohn ohne Tat: erzählter Varr mit reservierter ID, erzählte Kapitulation, erzählte Übergabe und eine gekaufte Marke zahlen nichts über „Eid erneuert“ hinaus (gehalten)', () => {
  const c = start(); uebernehmen(c)
  antwort(c, [{ t: 'wesen', id: VARR, name: 'Hauptmann Varr' }, { t: 'wesen', id: 'npc.varr', name: 'Hauptmann Varr' }, varr('ergeben'), { t: 'gibt', id: SOLDBRIEF, an: 'pc' }])
  assert.ok(abgelehnt(c).includes('reservierte_identitaet')); assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  spielzug(c, [{ t: 'ende', id: 'npc.varr', wie: 'ergeben', von: 'pc' }, { t: 'ding', id: 'haendler.blackgate.buergschaftsmarke', name: 'Bürgschaftsmarke der Kompanie Varr', halter: 'pc' }])
  ankunft(c)
  const e = eva(c); assert.equal(e.schritte.varr.erfuellt, false); assert.equal(e.schritte.marke.erfuellt, false); assert.equal(e.schritte.schild.erfuellt, false)
  heim(c); assert.equal(ergebnis(c).stufe, 'eid'); assert.equal(falten(c).gold, 260)
})

test('Angriff Doppelter Lohn: alle drei Vollwege bereit, Teilwunsch, doppelte Abgabe, Swipe und Reload → genau einmal 330 G, Marke und Soldbrief bei der Gilde (gehalten)', () => {
  const c = start(); uebernehmen(c); marke(c); spielzug(c, [{ t: 'reise', nach: FURT }, varr('ergeben'), { t: 'gibt', id: SOLDBRIEF, an: 'pc' }]); ankunft(c)
  const e = eva(c); assert.ok(['auftraggeber', 'buerge', 'eid'].every(w => !e.verbaut[w])); assert.equal(e.weg.id, 'auftraggeber')
  heim(c, { teil: true }); spielzug(c, [{ t: 'abgabe', id: ID }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Richterin Merrow zahlt die Bürgschaft noch einmal aus.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 330); assert.equal(s.xp, 1800); assert.equal(s.auszahlungen, 1)
  assert.equal(s.vertraege[ID].ergebnis.stufe, 'auftraggeber'); assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_aktiv'))
  assert.equal(s.dinge[MARKE].halter, 'gilde'); assert.equal(s.dinge[SOLDBRIEF].halter, 'gilde')
})

// Kernregel 10 (v2.1): Der Bürge (Last Share) ist ein verdeckter Schritt, den erst das Gericht aufdeckt; ein Besuch davor bringt keinen Rusk.
test('Angriff Reihenfolge/Fremde: Stairfoot vor dem Gericht, ein zweites Geleit für Ishke, Edit der Übernahme ins Last Share (noch verdeckt: kein Rusk, Regel 10) (gehalten)', () => {
  const c = start(); ankunft(c); assert.equal(falten(c).wesen[ISHKE], undefined, 'ohne Gericht keine Zeugin')
  const fremd = { id: 'x', titel: 'Zeugin heimholen', halle: H, art: 'geleit', stufe: 8, typ: 'dangerous', exklusiv: [`person:${ISHKE}`],
    schritte: [{ id: 'h', frage: 'ORT', ort: 'town.threadwell', mit: ISHKE }], wege: [{ id: 'voll', name: 'Heim', braucht: ['h'], gold: 100, xp: 500 }] }
  spielzug(c, [{ t: 'aushang', v: fremd }, { t: 'annahme', id: 'x' }]); assert.ok(abgelehnt(c).includes(`schon_vergeben:person:${ISHKE}`))
  const i = spielzug(c, [{ t: 'reise', nach: GERICHT }]); assert.equal(falten(c).wesen[ISHKE].quelle, 'engine')
  bearbeite(c, i, [{ t: 'reise', nach: LASTSHARE }]); let s = falten(c); assert.equal(s.wesen[ISHKE], undefined)
  assert.equal(s.wesen[`${Q}.rusk`], undefined, 'der Bürge ist vor dem Gericht noch nicht aufgedeckt'); assert.equal(eva(c).schritte.buerge.warum, 'noch nicht aufgedeckt')
  uebernehmen(c); assert.equal(eva(c).schritte.buerge.erfuellt, false, 'der Besuch vor der Aufdeckung zählt nicht')
  marke(c); assert.ok(falten(c).wesen[`${Q}.rusk`], 'erst der Besuch nach dem Gericht bringt Rusk')
  spielzug(c, [{ t: 'zeit', minute: FRIST }]); ankunft(c)
  assert.equal(eva(c).schritte.eid.erfuellt, true, 'die erste Ankunft vor dem Gericht sperrt die spätere nicht'); heim(c); assert.equal(falten(c).gold, 300)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.1 (Stapel S4)

test('Angriff Wortbruch per stirbt: Varr ergibt sich; stirbt er durch Alaric (von:pc), ist „Auftraggeber benannt“ verbaut; stirbt er durch andere oder ohne Urheber, zahlt der Weg weiter (gehalten, R22)', () => {
  const lauf = von => {
    const c = start(); uebernehmen(c); spielzug(c, [{ t: 'reise', nach: FURT }, varr('ergeben'), { t: 'gibt', id: SOLDBRIEF, an: 'pc' },
      { t: 'stirbt', id: VARR, ...(von ? { von } : {}) }])
    return c
  }
  const pc = lauf('pc'); let e = eva(pc)
  assert.equal(e.schritte.varr.unmoeglich, true); assert.equal(e.schritte.varr.warum, 'Hauptmann Varr wurde nach der Aufgabe getötet')
  assert.equal(e.verbaut.buerge, true, 'das Tabu „Varr getötet“ greift ab der Tat')
  ankunft(pc); heim(pc); assert.equal(ergebnis(pc).stufe, 'eid'); assert.equal(falten(pc).gold, 260)
  for (const von of ['fremd', undefined]) {
    const c = lauf(von); e = eva(c); assert.equal(e.schritte.varr.erfuellt, true, `stirbt von:${von}`); assert.equal(e.verbaut.buerge, false)
    ankunft(c); heim(c); assert.equal(ergebnis(c).stufe, 'auftraggeber'); assert.equal(falten(c).gold, 330)
  }
  // Ein Toter bekommt keinen neuen Ausgang: Wer Varr nach seinem Tod durch andere noch „hinrichtet“, wird abgelehnt (schon_tot, R22), der Weg zahlt.
  const tot = lauf('fremd'); spielzug(tot, [varr('getoetet')]); assert.ok(abgelehnt(tot).includes('schon_tot'))
  assert.equal(falten(tot).wesen[VARR].tot.von, 'fremd'); assert.equal(eva(tot).schritte.varr.erfuellt, true)
})

// Früherer Kernbefund (S4-K5), mit Kern v2.2 geschlossen (R30): ORT mit+bis prüft das Fenster vor der Person.
test('Angriff Karte nach der Frist: Aushang ohne Ablauf nach dem Neumond angenommen → die Karte zeigt sofort NUR TEILSTUFE, schon bevor Ishke am Gericht auftritt (behoben in v2.2 R30)', () => {
  const c = neu(); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'zeit', minute: FRIST + 1 }])
  assert.deepEqual(brett(falten(c), H).offen.map(x => x.hinweis), ['NUR TEILSTUFE'], 'schon der gelistete Aushang sagt es (R30)')
  spielzug(c, [{ t: 'annahme', id: ID }])
  assert.equal(eva(c).schritte.eid.unmoeglich, true); assert.equal(eva(c).schritte.eid.warum, 'das Zeitfenster hat sich geschlossen'); assert.equal(karte(c).siegel, 'NUR TEILSTUFE')
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.2 (Stapel S4)

test('Angriff Geber (R20): Den Soldbrief aus Varrs Gürtel ziehen, solange Varr noch steht → geber_wehrt_sich; erst nach der Kapitulation gibt er ihn her, dann zahlt „Auftraggeber benannt“ (gehalten)', () => {
  const c = start(); uebernehmen(c); spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'gibt', id: SOLDBRIEF, an: 'pc' }])
  assert.ok(abgelehnt(c).includes('geber_wehrt_sich')); assert.equal(falten(c).dinge[SOLDBRIEF].halter, VARR)
  spielzug(c, [varr('ergeben'), { t: 'gibt', id: SOLDBRIEF, an: 'pc' }]); assert.equal(falten(c).dinge[SOLDBRIEF].halter, 'pc')
  ankunft(c); heim(c); assert.equal(ergebnis(c).stufe, 'auftraggeber'); assert.equal(falten(c).gold, 330)
})

test('Angriff aus der Ferne (R19/R20): Ishke vom Last Share aus „übernommen“, die Marke vom Gericht aus „von Rusk genommen“, Varr von Blackgate aus „zur Aufgabe gebracht“ → nicht_vor_ort, nichts davon zählt (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: GERICHT }, { t: 'reise', nach: LASTSHARE }, { t: 'folgt', id: ISHKE, an: true }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort')); assert.equal(falten(c).wesen[ISHKE].ort, GERICHT); assert.equal(falten(c).gefolge.has(ISHKE), false)
  spielzug(c, [{ t: 'reise', nach: GERICHT }, { t: 'folgt', id: ISHKE, an: true }, { t: 'gibt', id: MARKE, an: 'pc' }])
  assert.equal(abgelehnt(c).filter(x => x === 'nicht_vor_ort').length, 2, 'die Marke hängt an Rusks Gürtel im Last Share'); assert.equal(falten(c).dinge[MARKE].halter, `${Q}.rusk`)
  spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'reise', nach: H }, varr('ergeben')])
  assert.equal(abgelehnt(c).filter(x => x === 'nicht_vor_ort').length, 3); assert.equal(falten(c).wesen[VARR].ende, null)
  assert.equal(falten(c).wesen[ISHKE].ort, H, 'Ishke reist im Gefolge mit')
  ankunft(c); heim(c); assert.equal(ergebnis(c).stufe, 'eid'); assert.equal(falten(c).gold, 260)
})

test('Angriff Waschgang (R29/R31): Varr erschlagen, Auftrag aufgegeben, neu ausgehängt und wieder angenommen → „Bürgschaft gelöst“ bleibt verbaut (Ziel-Tabu im Weltzustand), die Marke kehrt mit dem Auftritt zu Rusk zurück (R27); es zahlt der Eid (gehalten)', () => {
  const c = start(); uebernehmen(c); marke(c); spielzug(c, [{ t: 'reise', nach: FURT }, varr('getoetet')])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'aushang', v: vertrag() }]); assert.ok(abgelehnt(c).includes('schon_ausgehaengt'), 'kein Neuaushang über dem laufenden Vertrag (R31)')
  spielzug(c, [{ t: 'aufgabe', id: ID }, { t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); assert.equal(falten(c).vertraege[ID].status, 'aktiv')
  let e = eva(c); assert.equal(e.verbaut.buerge, true, 'wer Varr erschlagen hat, löst keine Bürgschaft mehr ein, auch nicht im neuen Vertrag')
  spielzug(c, [{ t: 'reise', nach: GERICHT }, { t: 'reise', nach: LASTSHARE }])
  let s = falten(c); assert.equal(s.dinge[MARKE].halter, `${Q}.rusk`, 'der Auftritt setzt die Marke an Rusks Gürtel'); assert.ok(!abgelehnt(c).includes('id_vergeben'), 'Ishke, Rusk und Varr entstehen nicht noch einmal')
  spielzug(c, [{ t: 'gibt', id: MARKE, an: 'pc' }, { t: 'reise', nach: 'town.pinefold' }]); ankunft(c)
  e = eva(c); assert.equal(e.schritte.schild.erfuellt, true); assert.equal(e.verbaut.buerge, true); assert.equal(e.weg.id, 'eid')
  heim(c); assert.equal(ergebnis(c).stufe, 'eid'); assert.equal(falten(c).gold, 260)
})

test('Angriff Kanon: kein Countdown im Aushang, kein Schaden ohne Eingreifen, nur Gold und XP, Personen als Gegner mit ENT-212, Kobold als Person mit ENT-293/301 (gehalten)', () => {
  assert.ok(!/\d/.test(meta.aushang) && !/stunde/i.test(meta.aushang)); assert.match(meta.ohneEingreifen, /Niemand kommt dadurch zu Schaden/)
  assert.equal(vertrag.length, 0, 'der Vertrag kennt keine Eingabe über Alaric')
  const v = vertrag(), ent212 = meta.kanon.filter(k => k.startsWith('ENT-212')).join(' ')
  for (const w of [...v.wege, v.teil]) assert.deepEqual(Object.keys(w).filter(k => !['id', 'name', 'braucht', 'wahl', 'tabu', 'gold', 'xp'].includes(k)), [])
  for (const x of v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen')) {
    assert.ok(['commoner', 'adventurer'].includes(x.vorlage), x.name)
    if (x.rolle === 'gegner') assert.ok(x.name.split(/[\s,]+/).some(w => w.length >= 4 && /^\p{Lu}/u.test(w) && ent212.includes(w)), x.name)
  }
  assert.ok(meta.kanon.some(k => /^ENT-293/.test(k) && /Ishke/.test(k))); assert.ok(meta.kanon.some(k => /Stairfoot/.test(k) && /Blue Cinder/.test(k)))
  assert.equal(welt.siedlungen.find(x => x.id === STAIRFOOT).halle, false, 'Stairfoot hat keine Halle: Abgabe in Blackgate')
  const c = start(); uebernehmen(c); spielzug(c, [{ t: 'zeit', minute: FRIST + 1 }])
  // Kernregel 12 (v2.1): Alle Vollwege sind zu, „zu spät, aber lebend“ geht noch → NUR TEILSTUFE (früher UNERFÜLLBAR).
  assert.equal(Object.values(falten(c).wesen).filter(w => !w.lebt).length, 0, 'die Frist allein tötet niemanden'); assert.equal(karte(c).siegel, 'NUR TEILSTUFE')
})
