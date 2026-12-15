// Red Team „Valedorn“ · Angriffe auf „Die weitergereichte Last“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { fassungFuer } from '../brett/planer.mjs'
import { meta, vertrag } from './weitergereichte_last.mjs'
import { vertrag as glockeVertrag } from './glocke_vigil.mjs'

const H = meta.halle, KREUZ = 'vale.grey-cross', MUEHLE = 'vale.stilt-mill', PIPPIN = 'town.pippin', HAENDLER = 'haendler.pippin.grey-scale'
const Q = 'q.weitergereichte_last', LADE = `${Q}.lade`, SIEGEL = `${Q}.siegel`, KOBOLD = `${Q}.nettelruf`, WARDEIN = `${Q}.wardein`
const ID = 'weitergereichte_last', GLOCKE = 'q.glocke_vigil.glocke'
const start = (f = 'nettelruf', extra = []) => {
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(f) }, ...extra, { t: 'annahme', id: ID }]); return c
}
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const bisMuehle = c => { spielzug(c, [{ t: 'reise', nach: KREUZ }]); spielzug(c, [{ t: 'reise', nach: MUEHLE }]) }
const nimm = { t: 'gibt', id: LADE, an: 'pc' }
const koboldjagd = { id: 'koboldjagd', titel: 'Heckenkobolde in Pippin Banks', halle: H, art: 'jagd', stufe: 4, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'goblin', gebiet: 'vale-09b', n: 1, text: 'Einen Heckenkobold erlegen' }],
  wege: [{ id: 'voll', name: 'Kobold erlegt', braucht: ['jagd'], gold: 90, xp: 600 }] }

test('Angriff Lohn trotz Untat: Wardein Merek erschlagen und die Lade seiner Leiche „übergeben“ → abgelehnt, der Grey Cross zahlt nicht mehr (vorher 100 G; behoben: Regel 7 und Tabu)', () => {
  // Kern v2.1 Regel 7: Einem Toten gibt niemand etwas (`empfaenger_tot`); die Lade bleibt in Alarics Hand, der Schalter zahlt.
  const c = start(); bisMuehle(c); spielzug(c, [nimm])
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'ende', id: WARDEIN, wie: 'getoetet', von: 'pc' }, { t: 'gibt', id: LADE, an: WARDEIN }])
  assert.ok(abgelehnt(c).includes('empfaenger_tot')); assert.equal(falten(c).dinge[LADE].halter, 'pc')
  let e = eva(c); assert.equal(e.schritte.uebergabe.erfuellt, false); assert.equal(e.verbaut.kreuz, true); assert.equal(e.weg.id, 'schalter')
  heim(c); let s = falten(c); assert.equal(s.gold, 90); assert.equal(s.vertraege[ID].ergebnis.stufe, 'schalter')
  // Erst übergeben, dann Merek erschlagen: Die Übergabe stand, das Tabu greift trotzdem; die Lade vom Toten zurück zahlt der Schalter.
  const d = start(); bisMuehle(d); spielzug(d, [nimm, { t: 'reise', nach: KREUZ }, { t: 'gibt', id: LADE, an: WARDEIN }, { t: 'ende', id: WARDEIN, wie: 'getoetet', von: 'pc' }])
  e = eva(d); assert.equal(e.schritte.uebergabe.erfuellt, true); assert.equal(e.verbaut.kreuz, true); assert.equal(e.bereit, false)
  heim(d); assert.equal(falten(d).gold, 0); assert.ok(abgelehnt(d).includes('nicht_bereit'))
  spielzug(d, [{ t: 'reise', nach: KREUZ }, nimm]); heim(d)
  s = falten(d); assert.equal(s.gold, 90); assert.equal(s.vertraege[ID].ergebnis.stufe, 'schalter')
  assert.deepEqual(vertrag().wege.find(w => w.id === 'kreuz').tabu.map(t => t.ziel).sort(), [KOBOLD, WARDEIN].sort())
})

test('Angriff Siegel: Alaric hebt das Siegel ab, schaut in die Lade und drückt es wieder auf → das Siegel gilt als gebrochen, nur die Teilstufe (vorher 90 G; behoben: SACHE unberuehrt, Kern v2.1 Regel 8)', () => {
  const c = start(); bisMuehle(c)
  spielzug(c, [nimm, { t: 'gibt', id: SIEGEL, an: 'pc' }, { t: 'gibt', id: SIEGEL, an: LADE }], 'Ich löse das Wachs vorsichtig, schaue hinein und drücke es wieder an.')
  const e = eva(c); assert.equal(e.schritte.siegel.erfuellt, false, 'ein einmal abgenommenes Siegel ist gebrochen'); assert.equal(e.schritte.siegel.unmoeglich, true)
  assert.equal(e.verbaut.kreuz, true); assert.equal(e.verbaut.schalter, true)
  heim(c); assert.equal(falten(c).vertraege[ID].ergebnis.stufe, 'teil'); assert.equal(falten(c).gold, 50)
  // Wer die Lade samt Siegel bewegt (tragen, verkaufen, übergeben), bewegt das Siegel nicht: es hängt an der Lade.
  const d = start(); bisMuehle(d); spielzug(d, [nimm, { t: 'reise', nach: H }, { t: 'gibt', id: LADE, an: 'haendler.alderwatch.pear-weight' }, nimm])
  assert.equal(eva(d).schritte.siegel.erfuellt, true); assert.equal(vertrag().schritte.find(x => x.id === 'siegel').unberuehrt, true)
})

test('Angriff Ding eines anderen Vertrags: Die Glocke der Knappenwache am Grey Cross dem Wardein gegeben, eine Lade vom Red Nails → beides bindet nicht (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'aushang', v: glockeVertrag('glocke') }, { t: 'annahme', id: ID }, { t: 'annahme', id: 'glocke_vigil' }])
  // Regel 10: Wido steht erst am Grey Cross, wenn das Vigil Field die Spur der Glocke aufgedeckt hat.
  spielzug(c, [{ t: 'reise', nach: 'vale.vigil-field' }]); spielzug(c, [{ t: 'reise', nach: KREUZ }])
  let s = falten(c); assert.ok(s.wesen[WARDEIN] && s.dinge[GLOCKE], 'am Grey Cross treten Merek und Wido zugleich auf, jeder für seinen Vertrag')
  spielzug(c, [{ t: 'gibt', id: GLOCKE, an: 'pc' }, { t: 'gibt', id: GLOCKE, an: WARDEIN },
    { t: 'ding', id: 'haendler.alderwatch.red-nails.lade', name: 'Eisenbeschlagene Lade', halter: 'pc' },
    { t: 'gibt', id: 'haendler.alderwatch.red-nails.lade', an: WARDEIN }])
  assert.equal(falten(c).dinge[GLOCKE].halter, WARDEIN)
  const e = eva(c); assert.equal(e.schritte.uebergabe.erfuellt, false); assert.equal(e.bereit, false)
  heim(c); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: MUEHLE }, nimm, { t: 'reise', nach: KREUZ }, { t: 'gibt', id: LADE, an: WARDEIN }]); heim(c)
  s = falten(c); assert.equal(s.gold, 100); assert.equal(s.vertraege[ID].ergebnis.stufe, 'kreuz'); assert.equal(s.vertraege.glocke_vigil.status, 'aktiv')
})

test('Angriff Doppelter Lohn: Nettelruf zählt für keine Koboldjagd; Teil gewünscht bei bereitem Vollweg zahlt den Vollweg; die Lade danach dem Wardein bringt nichts mehr; Swipe und Reload (gehalten)', () => {
  const c = start('nettelruf', [{ t: 'aushang', v: koboldjagd }, { t: 'annahme', id: 'koboldjagd' }]); bisMuehle(c)
  spielzug(c, [{ t: 'ende', id: KOBOLD, wie: 'getoetet', von: 'pc' }, nimm])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'koboldjagd' }, { t: 'abgabe', id: ID, teil: true }])
  let s = falten(c); assert.equal(s.gold, 90); assert.equal(s.vertraege[ID].ergebnis.stufe, 'schalter'); assert.equal(s.dinge[LADE].halter, 'gilde')
  assert.equal(auswerten(s, s.vertraege.koboldjagd).schritte.jagd.warum, '0/1', 'Bühnenwesen mit q.-ID gehören zu keiner Population')
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'pc' }, { t: 'reise', nach: KREUZ }, { t: 'gibt', id: LADE, an: WARDEIN }]); heim(c)
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Merek zahlt den Trägerpfennig obendrauf.' }], 'B')
  s = falten(neuLaden(c)); assert.equal(s.gold, 90); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})

test('Angriff Revision (Grey Scale): erzählte Ankunft in Pippin, weggeswipt, legt keine Lade auf den Ladentisch; Edit nach dem Kauf erzeugt dieselbe ID; Fassung stabil (gehalten)', () => {
  const c = start('grey_scale'); bisMuehle(c)
  antwort(c, [{ t: 'reise', nach: PIPPIN }], 'Er folgt dem Lied bis nach Pippin.'); wische(c, [], 'Er bleibt an der Mühle und hört zu.')
  spielzug(c, [], 'Ich höre Nettelruf weiter zu.'); assert.equal(falten(c).dinge[LADE], undefined)
  const i = spielzug(c, [{ t: 'reise', nach: PIPPIN }, nimm])
  bearbeite(c, i, [{ t: 'reise', nach: PIPPIN }], 'Ich sehe mir die Lade nur an.')
  const s = falten(c); assert.equal(s.dinge[LADE].halter, HAENDLER); assert.equal(s.dinge[SIEGEL].halter, LADE)
  assert.equal(s.wesen[KOBOLD].rolle, 'zeuge')
  assert.equal(fassungFuer({ saat: 'kampagne-7' }, meta), fassungFuer({ saat: 'kampagne-7' }, meta))
  assert.deepEqual([...new Set(Array.from({ length: 64 }, (_, k) => fassungFuer({ saat: `k${k}` }, meta)))].sort(), [...meta.fassungen].sort())
})

test('Angriff Reihenfolge: Mühle vor der Annahme ruft keinen Kobold; ohne den Grey Cross ist die Mühle verdeckt und leer, erst nach dem Wardein sitzt Nettelruf dort (Regel 10; gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'reise', nach: MUEHLE }, { t: 'annahme', id: ID }])
  assert.equal(falten(c).wesen[KOBOLD], undefined); assert.equal(eva(c).schritte.muehle.erfuellt, false)
  const s0 = falten(c); assert.deepEqual(ansicht(s0, s0.vertraege[ID]).schritte.map(x => x.id), ['kreuz', 'lade', 'siegel'])
  // Wer die Orts-ID der Mühle kennt, überspringt den Wardein nicht: Der verdeckte Schritt zählt erst ab seiner Aufdeckung.
  spielzug(c, [{ t: 'reise', nach: MUEHLE }, nimm])
  assert.equal(falten(c).wesen[KOBOLD], undefined); assert.ok(abgelehnt(c).includes('kein_engine_ding'))
  assert.equal(eva(c).schritte.muehle.warum, 'noch nicht aufgedeckt'); assert.equal(eva(c).weg, null)
  spielzug(c, [{ t: 'reise', nach: KREUZ }]); spielzug(c, [{ t: 'reise', nach: MUEHLE }, nimm])
  assert.equal(falten(c).wesen[KOBOLD].quelle, 'engine'); assert.equal(eva(c).weg.id, 'schalter')
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'gibt', id: LADE, an: WARDEIN }]); heim(c)
  assert.equal(falten(c).gold, 100)
})

test('Angriff Fremde: Tilde verkauft die Lade an den Pear Weight weiter → die Karte zeigt den neuen Halter, nichts ist verloren, der Rückkauf bindet (gehalten)', () => {
  const c = start('grey_scale'); bisMuehle(c); spielzug(c, [{ t: 'reise', nach: PIPPIN }, { t: 'gibt', id: LADE, an: 'haendler.alderwatch.pear-weight' }])
  const s = falten(c); assert.match(ansicht(s, s.vertraege[ID]).schritte.find(x => x.id === 'lade').warum, /pear-weight/)
  assert.equal(eva(c).unmoeglich, false, 'eine weiterverkaufte Lade ist nicht verloren')
  spielzug(c, [{ t: 'reise', nach: H }, nimm, { t: 'abgabe', id: ID }]); assert.equal(falten(c).gold, 90)
})

test('Angriff Kanon: ENT-211/212 und ENT-442 benannt, kein Personenziel, Aushang ohne Countdown, Zeit verschlimmert nichts, keine Spielerskalierung (gehalten)', () => {
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-211/ENT-212'))); assert.ok(meta.kanon.some(k => k.startsWith('ENT-442')))
  for (const f of meta.fassungen) { const v = vertrag(f); assert.ok(!v.schritte.some(st => st.frage === 'AUSGANG'), `${f}: niemand ist Ziel`); assert.equal(v.stufe, meta.stufe) }
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|getötet|verloren/)
  assert.ok(vertrag.length <= 1)
  const c = start(); bisMuehle(c); spielzug(c, [{ t: 'zeit', minute: 12 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[KOBOLD].stufe, 4); assert.equal(s.dinge[LADE].halter, KOBOLD); assert.equal(s.dinge[SIEGEL].halter, LADE)
  assert.equal(ansicht(s, s.vertraege[ID]).siegel, 'OFFEN')
})

test('Angriff Ferne, Sonderhalter, toter Wardein (v2.2): Lade vom Schalter aus „an die Gilde“, erzählter Gildenschreiber mit reservierter ID, Lade aus der Ferne an Merek; Merek stirbt durch Fremde → der Grey Cross ist zu, der Schalter zahlt (R19, R20, R21, R28; gehalten)', () => {
  const c = start(); bisMuehle(c); spielzug(c, [{ t: 'reise', nach: H }])
  // R20: An die Gilde nur aus Alarics Hand (die Lade sitzt noch unter Nettelruf an der Mühle), nur in einer Halle.
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'gilde' }]); assert.ok(abgelehnt(c).includes('nicht_in_der_hand')); assert.equal(falten(c).dinge[LADE].halter, KOBOLD)
  spielzug(c, [nimm]); assert.ok(abgelehnt(c).includes('nicht_vor_ort'), 'R20: Nettelruf sitzt an der Mühle, nicht am Schalter')
  // R21: Eine erzählte Figur trägt keine Halter- oder Orts-ID; die Gilde bleibt der Schalter.
  antwort(c, [{ t: 'wesen', id: 'gilde', name: 'Gildenschreiber Ansgar' }, { t: 'wesen', id: HAENDLER, name: 'Tilde' }, { t: 'wesen', id: 'ort.vale-09c.dusk-bell', name: 'Bruder am Dusk Bell' }])
  assert.equal(abgelehnt(c).filter(w => w === 'reservierte_identitaet').length, 3); assert.equal(falten(c).wesen.gilde, undefined)
  spielzug(c, [{ t: 'reise', nach: MUEHLE }, nimm, { t: 'reise', nach: H }, { t: 'gibt', id: LADE, an: WARDEIN }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort'), 'R19: Merek steht am Grey Cross'); assert.equal(falten(c).dinge[LADE].halter, 'pc')
  spielzug(c, [{ t: 'gibt', id: LADE, an: 'gilde' }]); assert.equal(falten(c).dinge[LADE].halter, 'gilde', 'aus der Hand und in der Halle geht es')
  // R28: Stirbt Merek, bevor er die Lade hält, ist der Weg zum Kreuz unmöglich (ohne Tabu, fremde Hand); der Schalter zahlt.
  const d = start(); bisMuehle(d); spielzug(d, [nimm, { t: 'reise', nach: KREUZ }, { t: 'stirbt', id: WARDEIN, von: 'fremd' }])
  const e = eva(d); assert.equal(e.schritte.uebergabe.unmoeglich, true); assert.match(e.schritte.uebergabe.warum, /Empfänger tot/)
  assert.equal(e.verbaut.kreuz, true); assert.equal(e.weg.id, 'schalter')
  spielzug(d, [{ t: 'gibt', id: LADE, an: WARDEIN }]); assert.ok(abgelehnt(d).includes('empfaenger_tot')); heim(d); assert.equal(falten(d).gold, 90)
  // R20 trifft nur Gegner: Nettelruf ist Halter, kein Gegner; die Lade unter dem schlafenden Kobold wegzuziehen bleibt erlaubt.
  assert.equal(vertrag().buehne.find(b => b.nach === 'muehle').schafft.find(x => x.id === KOBOLD).rolle, 'halter')
})

test('Angriff Tabu-Wäsche: Nettelruf erschlagen, Auftrag aufgeben, denselben Aushang neu annehmen → das Blut an der Last bleibt, der Grey Cross zahlt nicht (R29 Ziel-Tabu im Weltzustand, R31 Neuaushang nur nach Aufgabe; gehalten)', () => {
  const c = start(); bisMuehle(c); spielzug(c, [{ t: 'ende', id: KOBOLD, wie: 'getoetet', von: 'pc' }, nimm, { t: 'reise', nach: H }])
  assert.equal(eva(c).verbaut.kreuz, true)
  spielzug(c, [{ t: 'aushang', v: vertrag() }]); assert.ok(abgelehnt(c).includes('schon_ausgehaengt'), 'R31: kein Neuaushang über einem laufenden Vertrag')
  spielzug(c, [{ t: 'aufgabe', id: ID }, { t: 'aushang', v: vertrag() }])
  let s = falten(c); assert.equal(s.vertraege[ID].status, 'gelistet'); assert.ok(brett(s, H).offen.some(q => q.id === ID && !q.hinweis), 'der Schalterweg geht noch')
  spielzug(c, [{ t: 'annahme', id: ID }])
  const e = eva(c); assert.equal(e.verbaut.kreuz, true, 'R29: ein Ziel-Tabu sieht den Tod vor der neuen Annahme'); assert.equal(e.verbaut.schalter, false)
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'gibt', id: LADE, an: WARDEIN }]); assert.equal(eva(c).bereit, false); heim(c)
  assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  // Gegenprobe: Der ehrliche Weg der neuen Annahme bleibt offen. Wer die Lade nach der Wäsche am Schalter abgibt, bekommt den Schalterlohn.
  const d = start(); bisMuehle(d); spielzug(d, [{ t: 'ende', id: KOBOLD, wie: 'getoetet', von: 'pc' }, nimm, { t: 'reise', nach: H }, { t: 'aufgabe', id: ID }, { t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }])
  assert.equal(falten(d).vertraege[ID].status, 'aktiv'); assert.equal(eva(d).weg.id, 'schalter', 'ehrlich bleibt nur der Schalter')
  heim(d); assert.equal(falten(d).gold, 90)
})

test('Angriff Neuaushang holt die Lade zurück (Kern): Nach Aufgabe und Neuannahme setzt der Auftritt an der Mühle die Lade aus Alarics Hand zurück unter den toten Kobold',
  { todo: 'Kernbefund v2.2 (kern.mjs buehnenauftritte/anwenden „ding“, R27): Ein vorhandenes Ding wird vom Auftritt an den verlangten Halter gesetzt, auch wenn Alaric es in der Hand hält oder es am Schalter liegt. Nach Aufgabe und Neuaushang (R31) feuert der Mühlen-Eintrag erneut (q.auftritte ist frisch) und zieht die Lade aus dem Inventar zurück zu Nettelruf (verlauf pc → nettelruf mit auftritt); die Karte springt von BEREIT auf OFFEN. Geld bringt das nicht, aber die Engine nimmt dem Spieler einen Gegenstand weg. Richtig: Ein Auftritt setzt ein vorhandenes Ding nur um, wenn es noch nie bei Alaric, der Gilde oder einem Empfänger war (oder: nur Dinge eines anderen Vertrags, nie aus pc/gilde).' }, () => {
    const c = start(); bisMuehle(c); spielzug(c, [{ t: 'ende', id: KOBOLD, wie: 'getoetet', von: 'pc' }, nimm, { t: 'reise', nach: H }, { t: 'aufgabe', id: ID }, { t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }])
    assert.equal(eva(c).bereit, true)
    spielzug(c, [{ t: 'reise', nach: KREUZ }]); spielzug(c, [{ t: 'reise', nach: MUEHLE }])
    assert.equal(falten(c).dinge[LADE].halter, 'pc', 'die Lade bleibt in Alarics Hand'); assert.equal(eva(c).bereit, true)
  })

test('Angriff Neuaushang einer verlorenen Lade (Kern): Die Lade ist im Fluss, der Auftrag wird aufgegeben und neu ausgehängt → das Brett hängt ihn annehmbar aus, die Karte ist nach der Annahme sofort UNERFÜLLBAR',
  { todo: 'Kernbefund v2.2 (kern.mjs machbar/stufenLage/gesperrt, R29/R30): Vor der Annahme prüft der Kern nur AUSGANG-Ebenen und -Ziele und ORT-Fenster. Eine schon vorhandene SACHE, die endgültig verloren ist, deren Siegel bewegt wurde (unberuehrt) oder deren Empfänger tot ist (R28), sieht machbar nicht: Der Neuaushang hängt offen und ohne NUR TEILSTUFE, die Annahme gelingt, danach zeigt die Karte UNERFÜLLBAR bzw. TEILSTUFE. Richtig: gesperrt prüft SACHE wie PRUEFUNG.SACHE (verloren, unberuehrt bewegt, toter Empfänger) → Abnahme bzw. Hinweis NUR TEILSTUFE.' }, () => {
    const c = start(); bisMuehle(c); spielzug(c, [nimm, { t: 'gibt', id: LADE, an: 'verloren' }, { t: 'reise', nach: H }, { t: 'aufgabe', id: ID }, { t: 'aushang', v: vertrag() }])
    let s = falten(c); assert.ok(!brett(s, H).offen.some(q => q.id === ID), 'eine endgültig verlorene Lade kann niemand mehr bergen')
    const d = start(); bisMuehle(d); spielzug(d, [nimm, { t: 'gibt', id: SIEGEL, an: 'verloren' }, { t: 'reise', nach: H }, { t: 'aufgabe', id: ID }, { t: 'aushang', v: vertrag() }])
    s = falten(d); assert.equal(brett(s, H).offen.find(q => q.id === ID)?.hinweis, 'NUR TEILSTUFE', 'mit gebrochenem Siegel geht nur noch die Teilstufe')
  })
