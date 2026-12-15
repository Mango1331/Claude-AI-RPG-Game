// Red Team „Valedorn“ · Angriffe auf „Das Jahr der zwei Fluten: Was flussab läutet“ (Einmalstätte, zwei Auftraggeber).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Befund im Kern bzw. im Brett.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { simuliere, ladeWelt } from '../brett/simulation.mjs'
import * as zweiFlutenModul from './zwei_fluten.mjs'
import * as bellwaterModul from './zwei_fluten_bellwater.mjs'
import { meta, vertrag, staette } from './zwei_fluten_bellwater.mjs'
import { vertrag as pegelbote } from './zwei_fluten.mjs'
import { vertrag as glockeVertrag } from './glocke_vigil.mjs'

const H = meta.halle, STEIN = 'ort.vale-09c.laeutstein', KRYPTA = 'vale.bellwater-crypt', UFER = 'ort.vale-09c.bellwater-ufer'
const ST = meta.staette.id, ID = 'zwei_fluten_bellwater', Q = `q.${ID}`
const MERRIT = `${Q}.merrit`, WENDEL = `${Q}.wendel`, ERSATZ = `${Q}.ersatzglocke`, TOTEN = `${Q}.totenglocke`
// Kern v2.1 (Regel 15): Die Einmalstätte entsteht mit dem Aushang (der Planer hängt sie als v.staetten an), nicht ab Tag 1.
const neu = () => chat({ hier: H, hallen: [H] })
const aushang = () => ({ t: 'aushang', v: { ...vertrag(), staetten: staette() } })
const start = (extra = []) => { const c = neu(); spielzug(c, [aushang(), ...extra, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]).siegel }
const wort = option => ({ t: 'wahl', id: ID, schritt: 'wort', option })
const feld = (f, von = 'pc', instanz = 1) => ({ t: 'ebene.feld', ebene: ST, instanz, feld: f, von })
const ertrunkene = (wie = 'geflohen') => [1, 2].map(i => ({ t: 'ende', id: `${Q}.ertrunkener${i}`, wie, von: 'pc' }))
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const lodgeWeg = c => {
  spielzug(c, [wort('lodge'), { t: 'reise', nach: KRYPTA }]); spielzug(c, [feld('ertrunkene'), feld('gloeckner'), { t: 'gibt', id: TOTEN, an: 'pc' }])
}
// Regel 7: Alaric nimmt die Glocke von Merrits Karren und hängt sie selbst am Ufer auf (abgelegt wird nur aus der Hand und vor Ort).
const ersatzGesetzt = c => {
  spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('faehrleute'), { t: 'folgt', id: MERRIT, an: true }, { t: 'reise', nach: UFER }])
  spielzug(c, [{ t: 'gibt', id: ERSATZ, an: 'pc' }, { t: 'gibt', id: ERSATZ, an: UFER }])
}
const skelettjagd = { id: 'skelettjagd', titel: 'Gerippe in Bell Vale', halle: H, art: 'jagd', stufe: 6, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'skeleton', gebiet: 'vale-09c', n: 2, text: '2 Gerippe zerschlagen' }],
  wege: [{ id: 'voll', name: 'Gerippe zerschlagen', braucht: ['jagd'], gold: 150, xp: 900 }] }

test('Angriff Lohn trotz Untat: Bruder Wendel oder Merrit am Läutstein erschlagen, dann der Weg der Lodge → kein Vollweg mehr (vorher 170 G; behoben)', () => {
  for (const opfer of [WENDEL, MERRIT]) {
    const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [{ t: 'ende', id: opfer, wie: 'getoetet', von: 'pc' }])
    lodgeWeg(c)
    const e = eva(c); assert.equal(e.schritte.raeumen.erfuellt, true, opfer); assert.equal(e.verbaut.lodge, true, opfer); assert.equal(e.unmoeglich, true)
    heim(c); const s = falten(c)
    assert.equal(s.gold, 85, `${opfer}: nur die geborgene Totenglocke zahlt`); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  }
  // Auch die Fährleute zahlen keinen, der Bruder Wendel erschlagen hat.
  const d = start(); spielzug(d, [{ t: 'reise', nach: STEIN }, { t: 'ende', id: WENDEL, wie: 'getoetet', von: 'pc' }])
  spielzug(d, [wort('faehrleute'), { t: 'folgt', id: MERRIT, an: true }, { t: 'reise', nach: UFER }, { t: 'gibt', id: ERSATZ, an: 'pc' }, { t: 'gibt', id: ERSATZ, an: UFER }])
  spielzug(d, ertrunkene())
  assert.equal(eva(d).verbaut.faehrleute, true); heim(d); assert.equal(falten(d).gold, 0)
  // Fremde Hand verletzt kein Tabu.
  const f = start(); spielzug(f, [{ t: 'reise', nach: STEIN }, { t: 'ende', id: WENDEL, wie: 'getoetet', von: 'fremd' }]); lodgeWeg(f); heim(f)
  assert.equal(falten(f).gold, 170)
})

test('Angriff Fremde: Eine andere Kompanie räumt das Gewölbe nach der Annahme → „Ruhe für die Toten“ ist verbaut, die Karte zeigt NUR TEILSTUFE, die Totenglocke zahlt von selbst (behoben im Kern v2.1, Regeln 12 und 15)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }, wort('lodge'), { t: 'reise', nach: KRYPTA }, feld('ertrunkene', 'fremd'), feld('gloeckner', 'fremd')])
  let e = eva(c)
  assert.doesNotMatch(e.schritte.raeumen.warum ?? '', /Erneuerung/, 'eine Einmalstätte verspricht keine Erneuerung')
  assert.equal(e.schritte.raeumen.unmoeglich, true); assert.match(e.schritte.raeumen.warum, /kehrt nicht wieder/)
  assert.equal(e.verbaut.lodge, true); assert.equal(siegel(c), 'NUR TEILSTUFE', 'die Totenglocke hängt noch im Gewölbe')
  spielzug(c, [{ t: 'gibt', id: TOTEN, an: 'pc' }]); assert.equal(siegel(c), 'TEILSTUFE')
  heim(c); const s = falten(c); assert.equal(s.gold, 85); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  // Die Stätte kehrt nicht wieder: Eine Erneuerung wird abgelehnt.
  spielzug(c, [{ t: 'ebene.erneuert', ebene: ST, instanz: 2 }]); assert.ok(abgelehnt(c).includes('einmalstaette')); assert.equal(falten(c).ebenen[ST].instanz, 1)
})

test('Angriff Ebene vorab: Fremde räumen die Bellwater Crypt, während der Pegelbote noch läuft → abgelehnt (`keine_ebene`), der Folgeaushang hängt annehmbar aus (behoben im Kern v2.1, Regel 15)', () => {
  const c = neu(); spielzug(c, [{ t: 'aushang', v: pegelbote() }, { t: 'annahme', id: 'zwei_fluten' }, feld('ertrunkene', 'fremd'), feld('gloeckner', 'fremd')])
  assert.ok(abgelehnt(c).includes('keine_ebene'), 'vor dem Aushang steht im Gewölbe niemand, den andere räumen könnten')
  spielzug(c, [aushang()])
  assert.equal(brett(falten(c), H).offen.some(q => q.id === ID), true, 'der Folgeaushang hängt annehmbar aus')
  const s = falten(c); assert.deepEqual(s.ebenen[ST].fortschritt, {}); assert.equal(s.ebenen[ST].einmal, true)
})

test('Angriff Stätte (Brett): In der Kampagnensimulation entsteht die Bellwater Crypt erst mit dem Folgeaushang und wird nach einer Fremdräumung nie erneuert; der Aushang bleibt für die Fährleute (behoben in Planer und Simulation)', () => {
  const Z = 'q.zwei_fluten', geleit = [{ t: 'annahme', id: 'zwei_fluten' }, { t: 'reise', nach: 'ort.vale-09c.crown-road-office' }, { t: 'folgt', id: `${Z}.kip`, an: true },
    { t: 'reise', nach: 'ort.vale-09c.erlenfurt' }, { t: 'reise', nach: 'town.pippin' }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'zwei_fluten' }]
  let geraeumtAm = null
  const r = simuliere({ welt: ladeWelt(), bib: [{ ...zweiFlutenModul }, { ...bellwaterModul }], saat: 'rotes-team', halle: H, tage: 10, hallen: [H],
    handlungen: (tag, plan, s) => {
      if (tag === 1) return [feld('ertrunkene', 'fremd'), feld('gloeckner', 'fremd')]           // vor dem Aushang: keine_ebene
      if (s.vertraege.zwei_fluten?.status === 'gelistet') return geleit
      if (s.ebenen[ST] && !s.ebenen[ST].geraeumt) { geraeumtAm = tag; return [feld('ertrunkene', 'fremd'), feld('gloeckner', 'fremd')] }
      return []
    } })
  assert.ok(r.s.abgelehnt.filter(x => x.warum === 'keine_ebene').length >= 2, 'am ersten Tag gibt es die Stätte noch nicht')
  assert.ok(geraeumtAm != null && geraeumtAm <= 7, 'der Folgeaushang hing und die Stätte entstand mit ihm')
  assert.equal(r.s.ebenen[ST].instanz, 1); assert.ok(r.s.ebenen[ST].geraeumt, 'wer sie räumt, räumt sie für immer')
  assert.ok(!r.s.log.some(x => x.t === 'ebene.erneuert' && x.ebene === ST), 'keine Erneuerung, auch drei Tage später nicht')
  const danach = r.verlauf.find(v => v.tag === geraeumtAm + 1)
  assert.ok(danach.offen.some(q => q.id === ID), 'der Weg der Fährleute geht noch, der Aushang bleibt (Regel 13)')
})

test('Angriff Ding eines anderen Vertrags: die Glocke der Knappenwache und eine Glocke vom Red Nails am Ufer gelten nicht als Ersatzglocke; keine Ertrunkenen steigen (gehalten)', () => {
  const c = neu()
  spielzug(c, [aushang(), { t: 'aushang', v: glockeVertrag('glocke') }, { t: 'annahme', id: ID }, { t: 'annahme', id: 'glocke_vigil' }])
  // Regel 10: Wido steht erst am Grey Cross, wenn das Vigil Field die Spur aufgedeckt hat.
  spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('faehrleute'), { t: 'reise', nach: 'vale.vigil-field' }, { t: 'reise', nach: 'vale.grey-cross' },
    { t: 'gibt', id: 'q.glocke_vigil.glocke', an: 'pc' }, { t: 'ding', id: 'haendler.alderwatch.red-nails.glocke', name: 'Neue Bronzeglocke vom Red Nails', halter: 'pc' }])
  assert.equal(falten(c).dinge['q.glocke_vigil.glocke'].halter, 'pc')
  spielzug(c, [{ t: 'reise', nach: STEIN }, { t: 'folgt', id: MERRIT, an: true }, { t: 'reise', nach: UFER },
    { t: 'gibt', id: 'q.glocke_vigil.glocke', an: UFER }, { t: 'gibt', id: 'haendler.alderwatch.red-nails.glocke', an: UFER }])
  let s = falten(c); assert.equal(s.dinge['q.glocke_vigil.glocke'].halter, UFER); assert.equal(s.dinge['haendler.alderwatch.red-nails.glocke'].halter, UFER)
  assert.equal(s.wesen[`${Q}.ertrunkener1`], undefined); assert.equal(eva(c).schritte.gesetzt.erfuellt, false)
  spielzug(c, [{ t: 'gibt', id: ERSATZ, an: 'pc' }, { t: 'gibt', id: ERSATZ, an: UFER }])
  s = falten(c); assert.equal(s.wesen[`${Q}.ertrunkener1`].quelle, 'engine')
  spielzug(c, ertrunkene()); heim(c); assert.equal(falten(c).gold, 160)
})

test('Angriff Doppelter Lohn: Ertrunkene zählen für keine Skelettjagd; die Totenglocke zusätzlich aus dem Gewölbe geholt zahlt nur das gegebene Wort; Teil gewünscht zahlt den Vollweg; zweite Abgabe, Swipe, Reload (gehalten)', () => {
  const c = start([{ t: 'aushang', v: skelettjagd }, { t: 'annahme', id: 'skelettjagd' }]); ersatzGesetzt(c); spielzug(c, ertrunkene('getoetet'))
  spielzug(c, [{ t: 'reise', nach: KRYPTA }, { t: 'gibt', id: TOTEN, an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'skelettjagd' }, { t: 'abgabe', id: ID, teil: true }, { t: 'abgabe', id: ID }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Auch die Lodge legt noch etwas drauf.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 160); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege[ID].ergebnis.stufe, 'faehrleute')
  assert.equal(s.dinge[TOTEN].halter, 'gilde', 'kein Gegenstandslohn: die Totenglocke geht an den Schalter')
  assert.equal(auswerten(s, s.vertraege.skelettjagd).schritte.jagd.warum, '0/2', 'Bühnenwesen mit q.-ID gehören zu keiner Population')
})

test('Angriff Beide Wege (Wortbruch an den Fährleuten): Ersatzglocke gesetzt, Ertrunkene gebannt, dann das Gewölbe gestürmt → der Weg der Fährleute ist verbaut, nur die Totenglocke zahlt (vorher 160 G; behoben im Inhalt: Kern v2.1 Regel 16, Feld als Tabu)', () => {
  const c = start(); ersatzGesetzt(c); spielzug(c, ertrunkene()); assert.equal(eva(c).weg.id, 'faehrleute')
  spielzug(c, [{ t: 'reise', nach: KRYPTA }, feld('ertrunkene')])
  let e = eva(c); assert.equal(e.verbaut.faehrleute, true, 'das Wort hieß: die alte Glocke unten darf schweigen'); assert.equal(e.verbaut.lodge, true)
  spielzug(c, [feld('gloeckner'), { t: 'gibt', id: TOTEN, an: 'pc' }]); heim(c)
  let s = falten(c); assert.equal(s.gold, 85); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  // Räumen Fremde das Gewölbe, ist das kein Wortbruch Alarics.
  const d = start(); ersatzGesetzt(d); spielzug(d, [...ertrunkene(), feld('ertrunkene', 'fremd'), feld('gloeckner', 'fremd')]); heim(d)
  s = falten(d); assert.equal(s.gold, 160); assert.equal(s.vertraege[ID].ergebnis.stufe, 'faehrleute')
  assert.deepEqual(vertrag().wege.find(w => w.id === 'faehrleute').tabu.at(-1), { frage: 'AUSGANG', ebene: ST, feld: '*', von: 'pc' })
})

test('Angriff Ablage aus der Ferne: Alaric hängt die Ersatzglocke vom Läutstein aus „ans Ufer“ oder direkt von Merrits Karren → abgelehnt; keine Ertrunkenen, nichts gesetzt (Regel 7; gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('faehrleute'), { t: 'folgt', id: MERRIT, an: true }])
  spielzug(c, [{ t: 'gibt', id: ERSATZ, an: UFER }]); assert.ok(abgelehnt(c).includes('nicht_in_der_hand'), 'aus Merrits Hand legt Alaric nichts ab')
  spielzug(c, [{ t: 'gibt', id: ERSATZ, an: 'pc' }, { t: 'gibt', id: ERSATZ, an: UFER }]); assert.ok(abgelehnt(c).includes('nicht_vor_ort'))
  let s = falten(c); assert.equal(s.dinge[ERSATZ].halter, 'pc'); assert.equal(s.wesen[`${Q}.ertrunkener1`], undefined); assert.equal(eva(c).schritte.gesetzt.erfuellt, false)
  // Eine erzählte Ankunft am Ufer bewegt die Engine nicht: auch danach ist die Uferbank nicht „vor Ort“ (Regel 1, v2.2 R18).
  antwort(c, [{ t: 'reise', nach: UFER }], 'Sie schieben den Karren ans Ufer.'); spielzug(c, [{ t: 'gibt', id: ERSATZ, an: UFER }])
  assert.equal(abgelehnt(c).filter(w => w === 'nicht_vor_ort').length, 2); assert.equal(falten(c).dinge[ERSATZ].halter, 'pc')
  spielzug(c, [{ t: 'reise', nach: UFER }, { t: 'gibt', id: ERSATZ, an: UFER }]); s = falten(c)
  assert.equal(s.dinge[ERSATZ].halter, UFER); assert.equal(s.wesen[`${Q}.ertrunkener1`].quelle, 'engine')
  spielzug(c, ertrunkene()); heim(c); assert.equal(falten(c).gold, 160)
})

test('Angriff Revision: Edit des Worts nach dem Auftritt gilt neu, ohne Auftraggeber neu zu würfeln; erzählte Ankunft am Ufer rastet nicht ein, auch nicht vor dem Swipe (Regel 1; gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }]); const i = spielzug(c, [wort('lodge')])
  bearbeite(c, i, [wort('faehrleute'), { t: 'folgt', id: MERRIT, an: true }], 'Ich gebe mein Wort den Fährleuten.')
  let s = falten(c); assert.equal(s.vertraege[ID].wahlen.wort.option, 'faehrleute'); assert.equal(eva(c).verbaut.lodge, true)
  assert.equal(s.wesen[MERRIT].quelle, 'engine'); assert.equal(s.dinge[ERSATZ].halter, MERRIT)
  // Regel 1: Eine erzählte Ankunft nimmt niemanden mit; das Geleit ans Ufer rastet nur aus einer Engine-Reise ein.
  antwort(c, [{ t: 'reise', nach: UFER }], 'Sie schieben den Karren ans Ufer.'); assert.equal(eva(c).schritte.ufer.erfuellt, false)
  wische(c, [], 'Der Karren steckt im Schlamm fest.'); assert.equal(eva(c).schritte.ufer.erfuellt, false)
  spielzug(c, [], 'Wir ziehen am Karren.'); s = falten(neuLaden(c)); assert.equal(s.wesen[`${Q}.ertrunkener1`], undefined)
})

test('Angriff Unfaire Sackgasse: Merrit fällt auf dem Weg ans Ufer → Fährleuteweg verbaut (Schützling), die Totenglocke zahlt die Teilstufe; fällt sie erst nach der Ankunft gegen die Ertrunkenen, bleibt das Geleit erfüllt (Regel 4); verlorene Totenglocke bei Lodgewort → UNERFÜLLBAR (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('faehrleute'), { t: 'folgt', id: MERRIT, an: true }, { t: 'stirbt', id: MERRIT }, { t: 'reise', nach: UFER }])
  let e = eva(c); assert.equal(e.schritte.ufer.unmoeglich, true); assert.equal(e.unmoeglich, true); assert.equal(siegel(c), 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'reise', nach: KRYPTA }, { t: 'gibt', id: TOTEN, an: 'pc' }]); heim(c)
  let s = falten(c); assert.equal(s.gold, 85); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  // Nach der Ankunft: Merrit stand lebend am Ufer, als die Glocke hing; ihr Tod in der Abwehr nimmt den Weg nicht nachträglich.
  const f = start(); ersatzGesetzt(f); spielzug(f, [{ t: 'stirbt', id: MERRIT }, ...ertrunkene()])
  e = eva(f); assert.equal(e.schritte.ufer.erfuellt, true); assert.equal(e.weg.id, 'faehrleute'); heim(f); assert.equal(falten(f).gold, 160)
  const d = start(); spielzug(d, [{ t: 'reise', nach: STEIN }]); lodgeWeg(d); spielzug(d, [{ t: 'gibt', id: TOTEN, an: 'verloren' }])
  e = eva(d); assert.equal(e.unmoeglich, true); assert.equal(e.teil, null); assert.equal(siegel(d), 'UNERFÜLLBAR')
  heim(d); assert.equal(falten(d).gold, 0)
})

test('Angriff Unfaire Sackgasse nach der Tat: Die Ersatzglocke hängt, die Ertrunkenen sind gebannt; Merrit reist mit zurück und fällt unterwegs → die Fährleute zahlen weiter 160 G (behoben im Kern v2.1, Regel 4)', () => {
  const c = start(); ersatzGesetzt(c); spielzug(c, ertrunkene()); assert.equal(eva(c).weg.id, 'faehrleute')
  spielzug(c, [{ t: 'reise', nach: STEIN }, { t: 'stirbt', id: MERRIT }]); heim(c)
  assert.equal(falten(c).gold, 160, 'die Glocke hing, die Toten waren gebannt, als Merrit noch lebte')
})

test('Angriff Kanon: Aushang ohne Countdown, kein Mensch als Vertragsziel, Folge ohne Datum, Stätte ohne Erneuerung, Zeit verschlimmert nichts (gehalten)', () => {
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|getötet|ertrinkt/)
  const v = vertrag(), menschen = v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.vorlage).map(x => x.id)
  assert.deepEqual(menschen.sort(), [MERRIT, WENDEL].sort()); assert.ok(!v.schritte.some(st => menschen.includes(st.ziel)))
  assert.deepEqual(meta.kanon, []); assert.deepEqual(meta.voraussetzung, { vertrag: 'zwei_fluten' }); assert.equal(meta.staette.erneuerung, null)
  assert.ok(vertrag.length === 0); assert.equal(v.stufe, meta.stufe); assert.equal(v.teil.gold * 2, v.wege[0].gold)
  const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }, wort('lodge'), { t: 'reise', nach: KRYPTA }, { t: 'zeit', minute: 12 * 1440 }])
  const s = falten(c); assert.equal(s.ebenen[ST].instanz, 1); assert.deepEqual(s.ebenen[ST].fortschritt, {}); assert.equal(s.dinge[TOTEN].halter, KRYPTA)
  assert.equal(s.wesen[MERRIT].lebt, true); assert.equal(siegel(c), 'OFFEN')
})

test('Angriff Vorgriff und Ferne (v2.2): Alaric räumt die Krypta selbst vor der Annahme, ruft Merrit vom Schalter aus ins Gefolge und erschlägt einen zurückgetriebenen Ertrunkenen → Lodge verbaut mit ehrlichem Grund, Fährleute ohne Wortbruch, Ferne und Nachsetzen zahlen nicht (R19, R22, R26, R29, R30; gehalten)', () => {
  // Vor der Annahme gab es kein Wort: Die eigene Räumung verbaut die Lodge (Einmalstätte), bricht aber nicht das Wort an die Fährleute (R29).
  const c = neu(); spielzug(c, [aushang(), { t: 'reise', nach: KRYPTA }, feld('ertrunkene'), feld('gloeckner')])
  assert.equal(falten(c).ebenen[ST].geraeumt.gutschrift, 'pc'); assert.ok(brett(falten(c), H).offen.some(q => q.id === ID && !q.hinweis))
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'annahme', id: ID }])
  let e = eva(c); assert.equal(e.schritte.raeumen.warum, 'nicht mehr erreichbar', 'R26: verdeckt und schon unmöglich'); assert.equal(e.verbaut.lodge, true)
  spielzug(c, [{ t: 'reise', nach: STEIN }]); e = eva(c)
  assert.match(e.schritte.raeumen.warum, /von Alaric vor der Annahme geräumt/, 'R30: der Grund nennt Alaric'); assert.equal(e.verbaut.faehrleute, false)
  // R19: Merrit kommt nur mit, wenn Alaric bei ihr steht.
  spielzug(c, [wort('faehrleute'), { t: 'reise', nach: H }, { t: 'folgt', id: MERRIT, an: true }, { t: 'reise', nach: UFER }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort')); assert.match(eva(c).schritte.ufer.warum, /folgt ihm nicht/)
  spielzug(c, [{ t: 'reise', nach: STEIN }, { t: 'folgt', id: MERRIT, an: true }, { t: 'reise', nach: UFER }, { t: 'gibt', id: ERSATZ, an: 'pc' }, { t: 'gibt', id: ERSATZ, an: UFER }, ...ertrunkene()])
  heim(c); let s = falten(c); assert.equal(s.gold, 160); assert.equal(s.vertraege[ID].ergebnis.stufe, 'faehrleute')
  // R22: Ein Ertrunkener, den Alaric zurückgetrieben hat und dann doch erschlägt („nach dem Abzug getötet“), zählt nicht: der Weg ist verbaut.
  const d = start(); ersatzGesetzt(d); spielzug(d, [...ertrunkene(), { t: 'ende', id: `${Q}.ertrunkener1`, wie: 'getoetet', von: 'pc' }])
  e = eva(d); assert.equal(e.schritte.ertrunken1.unmoeglich, true); assert.match(e.schritte.ertrunken1.warum, /nach dem Abzug getötet/)
  assert.equal(e.verbaut.faehrleute, true); assert.equal(siegel(d), 'NUR TEILSTUFE')
  // Gegenprobe: Sofort zerschlagen (ohne vorigen Abzug) ist ehrlich und zahlt.
  const f = start(); ersatzGesetzt(f); spielzug(f, ertrunkene('getoetet')); heim(f); assert.equal(falten(f).gold, 160)
})

test('Angriff Gewölbe aus der Ferne (Kern): Alaric „räumt“ die Bellwater Crypt vom Läutstein aus, ohne je dort zu stehen → die Räumung zählt für die Lodge',
  { todo: 'Kernbefund v2.2 (kern.mjs anwenden „ebene.feld“): R19 bindet Alarics Handlungen nur an Wesen mit Ort; ein Feld einer Stätte prüft die Anwesenheit nur bei gekoppeltem Wesen (f.wesen). Die Einmalstätte trägt ihren Ort (staette().ort = vale.bellwater-crypt), der Kern wertet ihn nicht aus: `ebene.feld` mit von:\'pc\' wird überall angenommen. Geld bringt das hier nicht (die Totenglocke liegt in der Krypta und verlangt Anwesenheit, R20), aber Räumungsgutschrift und Feld-Tabus entstehen ohne Anwesenheit. Richtig: Hat die Stätte einen Ort, verlangt `ebene.feld` von pc s.hier === f.ort (`nicht_vor_ort`).' }, () => {
    const c = start(); spielzug(c, [{ t: 'reise', nach: STEIN }]); spielzug(c, [wort('lodge'), feld('ertrunkene'), feld('gloeckner')])
    assert.equal(staette()[ST].ort, KRYPTA)
    assert.ok(abgelehnt(c).includes('nicht_vor_ort'), 'Alaric steht am Läutstein, nicht im Gewölbe'); assert.equal(falten(c).ebenen[ST].geraeumt, null)
  })
