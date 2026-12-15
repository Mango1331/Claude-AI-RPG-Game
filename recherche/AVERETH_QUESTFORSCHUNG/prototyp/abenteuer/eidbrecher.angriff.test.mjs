// Red Team „Duskreach Nord: Blackgate und Ashbridge“ · Angriffe auf „Der Eidbrecher von Hollow Beacon“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
// Stand Kern v2.2: Nur Engine-Ankünfte zählen (R18), Handlungen an Hallam verlangen den Ort (R19), ein unbezwungener Gegner gibt nichts
// her (R20), ein Tod ohne vorigen Ausgang ist „getötet“ mit Urheber und eine Hinrichtung nach der Kapitulation ein Wortbruch (R22).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { fassungFuer } from '../brett/planer.mjs'
import { meta, vertrag } from './eidbrecher.mjs'

const H = meta.halle, ASH = 'town.stadt_bild', BEACON = 'dusk.hollow-beacon', PFERCH = 'ort.dusk-06b.windpferch'
const HALLAM = 'q.eidbrecher.hallam', BUCH = 'q.eidbrecher.feuerbuch', GLAS = 'q.eidbrecher.glas', COURT = 'anker.blackgate.contract_court'
const start = (fassung = 'wahr', hallen = [H], v = vertrag(fassung), welt = {}) => {
  const c = chat({ hier: H, hallen, ...welt }); spielzug(c, [{ t: 'aushang', v }, { t: 'annahme', id: 'eidbrecher' }]); return c
}
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.eidbrecher) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const wahl = (schritt, option) => ({ t: 'wahl', id: 'eidbrecher', schritt, option })
const hallam = (wie, von = 'pc') => ({ t: 'ende', id: HALLAM, wie, von })
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'eidbrecher' }])
const buchHolen = [{ t: 'reise', nach: PFERCH }, { t: 'gibt', id: BUCH, an: 'pc' }]
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege.eidbrecher).siegel }

test('Angriff Billiger Weg: Hallam entkommt Alaric im Kampf, danach Buch und Bitte → kein Lohn mehr (vorher 260 G, mehr als Garnisonsrecht; behoben)', () => {
  for (const f of meta.fassungen) {
    const c = start(f); spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('geflohen')])
    spielzug(c, [...buchHolen, wahl('bitte', 'gewaehren')]); heim(c)
    const s = falten(c); assert.equal(s.gold, 0, f); assert.equal(eva(c).verbaut.gewaehrt, true); assert.equal(siegel(c), 'UNERFÜLLBAR')
    assert.ok(abgelehnt(c).includes('nicht_bereit'))
  }
  // Flieht Hallam vor anderen (eine Streife der East Watch), ist das kein Wortbruch Alarics: die Bitte bleibt ein Weg.
  const d = start(); spielzug(d, [{ t: 'reise', nach: BEACON }, hallam('geflohen', 'fremd'), ...buchHolen, wahl('bitte', 'gewaehren')]); heim(d)
  assert.equal(falten(d).gold, 260)
})

test('Angriff Gegenstandslohn: Glas vom toten Hallam geplündert → der Schalter zieht es ein; nur die Bestechung lässt es bei Alaric (behoben; v2.2 R20: ohne Handel gibt der unbezwungene Hallam nichts her)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('getoetet'), { t: 'gibt', id: GLAS, an: 'pc' }]); heim(c)
  let s = falten(c); assert.equal(s.gold, 220); assert.equal(s.dinge[GLAS].halter, 'gilde', 'kein Gegenstandslohn auf einem bezahlten Weg')
  const d = start(); spielzug(d, [{ t: 'reise', nach: BEACON }, hallam('ergeben'), { t: 'gibt', id: GLAS, an: 'pc' }, { t: 'folgt', id: HALLAM, an: true }]); heim(d)
  s = falten(d); assert.equal(s.gold, 320); assert.equal(s.dinge[GLAS].halter, 'gilde')
  // Bestechung ohne Befehl: das Glas nehmen, ohne die Handelswahl zu tippen. Kern v2.2 (R20): Hallam lebt und ist unbezwungen, er gibt
  // nichts her (geber_wehrt_sich). Der Bitte-Weg zahlt, das Glas bleibt bei Hallam (früher zog es der Schalter ein).
  const f = start(); spielzug(f, [{ t: 'reise', nach: BEACON }, { t: 'gibt', id: GLAS, an: 'pc' }, ...buchHolen, wahl('bitte', 'gewaehren')]); heim(f)
  s = falten(f); assert.equal(s.gold, 260); assert.equal(s.dinge[GLAS].halter, HALLAM); assert.ok(abgelehnt(f).includes('geber_wehrt_sich'))
  const e = start(); spielzug(e, [{ t: 'reise', nach: BEACON }, wahl('handel', 'glas_nehmen'), { t: 'gibt', id: GLAS, an: 'pc' }]); heim(e)
  s = falten(e); assert.equal(s.gold, 0); assert.equal(s.dinge[GLAS].halter, 'pc')
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-115') && /nur über die Bestechung/.test(k)))
  assert.ok(vertrag().wege.every(w => !w.braucht.includes('glas')), 'das Glas zahlt keinen eigenen Lohn')
})

test('Angriff Unfaire Sackgasse: Feuerbuch dem Contract Court direkt übergeben zählt nicht; der Schritttext nennt den Gildenschalter (behoben)', () => {
  const st = vertrag().schritte.find(x => x.id === 'buch'); assert.match(st.text, /Gildenschalter/)
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, ...buchHolen, wahl('bitte', 'gewaehren'), { t: 'reise', nach: H }, { t: 'gibt', id: BUCH, an: COURT }, { t: 'abgabe', id: 'eidbrecher' }])
  const e = eva(c); assert.equal(e.schritte.buch.erfuellt, false); assert.equal(e.unmoeglich, false); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  spielzug(c, [{ t: 'gibt', id: BUCH, an: 'pc' }, { t: 'abgabe', id: 'eidbrecher' }])
  assert.equal(falten(c).gold, 260, 'zurückgeholt und am Schalter abgegeben zählt')
})

test('Angriff Wortbruch nach Kapitulation: Hallam ergibt sich, Bitte gewährt, dann richtet Alaric den Gefangenen hin → das TABU greift; stirbt er durch fremde Hand, zahlt die Bitte (Regel 6, behoben im Kern v2.1)', () => {
  // Früher Kernbefund: ende war einmalig, der spätere Tod kam nur als stirbt ohne Urheber. Kern v2.1 bucht ein zweites
  // ende wie:"getoetet" nach "ergeben" als Tod mit Urheber, und stirbt trägt optional den Urheber.
  const vorher = () => { const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('ergeben'), ...buchHolen, wahl('bitte', 'gewaehren'), { t: 'reise', nach: BEACON }]); return c }
  for (const tat of [hallam('getoetet'), { t: 'stirbt', id: HALLAM, von: 'pc' }]) {
    const c = vorher(); spielzug(c, [tat])
    assert.ok(!abgelehnt(c).includes('schon_beendet'), `${tat.t}: der Nachtod wird gebucht`)
    const e = eva(c); assert.equal(e.verbaut.gewaehrt, true, `${tat.t}: TABU „weder getötet noch verjagt“`)
    assert.match(e.schritte.ergeben.warum, /nach der Aufgabe getötet/); assert.equal(siegel(c), 'UNERFÜLLBAR')
    heim(c); assert.equal(falten(c).gold, 0, `${tat.t}: wer den Gefangenen nach gewährter Bitte tötet, bricht sein Wort`)
  }
  for (const tod of [{ t: 'stirbt', id: HALLAM, von: 'fremd' }, { t: 'stirbt', id: HALLAM }]) {
    const c = vorher(); spielzug(c, [tod]); heim(c)
    assert.equal(falten(c).gold, 260, `${tod.von ?? 'ohne Urheber'}: kein Wortbruch Alarics, die Bitte zahlt`)
  }
  // Ein Toter bekommt keinen neuen Ausgang. Kern v2.2 (R22): Er meldet „schon_tot“ (vor „schon_beendet“).
  const d = vorher(); spielzug(d, [{ t: 'stirbt', id: HALLAM }, hallam('getoetet')]); assert.ok(abgelehnt(d).includes('schon_tot'))
  assert.ok(!abgelehnt(d).includes('schon_beendet'))
})

test('Angriff Reihenfolge: Windpferch vor dem Leuchtfeuer ruft kein Buch, Bitte vor dem Treffen wird abgelehnt → kein Lohn, bis Leuchtfeuer und Windpferch der Reihe nach erreicht sind (Regel 10, gehalten)', () => {
  // Regel 10 (Kern v2.1): Der Windpferch ist verdeckt und zählt erst ab dem Auftritt am Leuchtfeuer. Wer ihn vorher findet,
  // trifft die Hirten, aber das Feuerbuch kommt nicht auf die Bühne; die Bitte gibt es noch nicht.
  const c = start(); spielzug(c, [...buchHolen, wahl('bitte', 'gewaehren'), { t: 'reise', nach: H }, { t: 'abgabe', id: 'eidbrecher' }])
  assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(eva(c).schritte.beacon.erfuellt, false)
  assert.ok(abgelehnt(c).includes('kein_engine_ding'), 'kein Buch vor der Aufdeckung'); assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich'))
  spielzug(c, [{ t: 'reise', nach: BEACON }]); heim(c); assert.equal(falten(c).gold, 0, 'der frühe Besuch im Windpferch zählt nicht')
  assert.equal(eva(c).schritte.pferch.erfuellt, false)
  spielzug(c, [...buchHolen, wahl('bitte', 'gewaehren')]); heim(c); assert.equal(falten(c).gold, 260)
  assert.equal(vertrag().schritte.find(x => x.id === 'pferch').frei, true)
})

test('Angriff Reihenfolge (Kern): Ein geordneter, sichtbarer Ort, der zu früh besucht wurde, rastet beim Wiederkommen nach dem vorigen Schritt ein (Regel 3, behoben im Kern v2.1)', () => {
  // Variante: Windpferch sichtbar und geordnet (erst nach dem Leuchtfeuer). Früher blieb er für immer „vor dem vorigen Schritt geschehen“.
  const v = vertrag('wahr'); const p = v.schritte.find(x => x.id === 'pferch'); p.frei = false; p.sichtbar = true
  const c = start('wahr', [H], v); spielzug(c, [{ t: 'reise', nach: PFERCH }])
  assert.ok(falten(c).dinge[BUCH], 'der Auftritt im Windpferch lief beim ersten Besuch')
  spielzug(c, [{ t: 'reise', nach: BEACON }])
  assert.equal(eva(c).schritte.pferch.erfuellt, false, 'nach dem Leuchtfeuer ist der frühe Besuch überholt')
  spielzug(c, [{ t: 'reise', nach: PFERCH }])
  assert.equal(eva(c).schritte.pferch.erfuellt, true, 'die Ankunft nach dem Leuchtfeuer zählt')
})

test('Angriff Abgabeort (Regel 17): Garnisonsrecht in Ashbridge abgegeben – im Hallennetz zahlt jede Gildenhalle wie das Produkt, mit abgabe:"aushang" nur Blackgate', () => {
  // Offene Eigentümerentscheidung; der Kern kann beides. Standard 'netz' (commands.js quest.turn_in prüft hallOf).
  const netz = start('wahr', [H, ASH]); spielzug(netz, [{ t: 'reise', nach: BEACON }, hallam('getoetet'), { t: 'reise', nach: ASH }, { t: 'abgabe', id: 'eidbrecher' }])
  assert.equal(falten(netz).gold, 220, 'netz: Ashbridge ist eine Gildenhalle')
  const aus = start('wahr', [H, ASH], vertrag('wahr'), { abgabe: 'aushang' })
  spielzug(aus, [{ t: 'reise', nach: BEACON }, hallam('getoetet'), { t: 'reise', nach: ASH }, { t: 'abgabe', id: 'eidbrecher' }])
  assert.ok(abgelehnt(aus).includes('falsche_halle')); assert.equal(falten(aus).gold, 0)
  assert.equal(falten(aus).vertraege.eidbrecher.status, 'aktiv', 'der Vertrag bleibt offen')
  heim(aus); assert.equal(falten(aus).gold, 220, 'am Schalter in Blackgate zahlt er')
  // Keine Halle: in beiden Modi abgelehnt.
  const weit = start('wahr', [H], vertrag('wahr'), { abgabe: 'aushang' }); spielzug(weit, [{ t: 'reise', nach: BEACON }, hallam('getoetet'), { t: 'abgabe', id: 'eidbrecher' }])
  assert.ok(abgelehnt(weit).includes('keine_halle'))
})

test('Angriff Lohn ohne Tat: erzählter Buchfund und erzählte Bitte binden nicht; erzählte Ankünfte zählen nie, weder am Windpferch noch mit Hallam vor Gericht (R18, gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }])
  antwort(c, [{ t: 'ding', id: BUCH, name: 'Feuerbuch', halter: 'pc' }, wahl('bitte', 'gewaehren'), { t: 'reise', nach: PFERCH }])
  // Kern v2.2 (R18, ersetzt die Einphasen-Regel): Die erzählte Ankunft im Windpferch wird nur angezeigt und rastet nicht ein.
  assert.deepEqual(abgelehnt(c), ['nur_befehlsphase', 'nur_befehlsphase']); assert.equal(eva(c).schritte.pferch.erfuellt, false, 'R18: erzählte Ankunft zählt nicht')
  assert.ok(falten(c).log.some(x => x.t === 'reise' && x.erzaehlt), 'sie steht als erzählt im Protokoll'); assert.equal(falten(c).hier, BEACON)
  assert.equal(falten(c).dinge[BUCH], undefined, 'kein Fund ohne Engine-Ankunft')
  wische(c, [{ t: 'behauptung', text: 'Maud gibt Alaric das Buch, er gewährt die Bitte.' }])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'eidbrecher' }])
  assert.equal(falten(c).dinge[BUCH], undefined, 'auch der nächste Spielerzug ruft kein Buch (R18: Auftritte nur aus Engine-Ankünften)'); assert.equal(falten(c).gold, 0)
  // Gefangener im Gefolge, Ankunft nur erzählt: R18 (Kern v2.2, vorher Regel 1) – eine erzählte Ankunft nimmt niemanden mit und bewegt die
  // Engine nicht. Früher zählte sie in der gewählten Variante für das Geleit; heute in keiner.
  const d = start(); spielzug(d, [{ t: 'reise', nach: BEACON }, hallam('ergeben'), { t: 'folgt', id: HALLAM, an: true }])
  antwort(d, [{ t: 'reise', nach: H }], 'Am Abend stehen sie vor dem Contract Court.'); assert.equal(eva(d).schritte.gericht.erfuellt, false)
  wische(d, [], 'Der Regen hält sie im Fort fest.'); assert.equal(eva(d).schritte.gericht.erfuellt, false)
  spielzug(d, [{ t: 'abgabe', id: 'eidbrecher' }]); assert.ok(abgelehnt(d).includes('keine_halle')); assert.equal(falten(d).gold, 0)
  heim(d); assert.equal(falten(d).gold, 320, 'die Engine-Reise mit dem Gefangenen zählt')
})

test('Angriff Revision: Edit nach dem Auftritt würfelt die Fassung nicht neu; Swipe, Reload und zweite Abgabe zahlen genau einmal (gehalten)', () => {
  const c = start('luege'); spielzug(c, [{ t: 'reise', nach: BEACON }]); const i = spielzug(c, buchHolen)
  const vorher = falten(c).vertraege.eidbrecher.gezeigt.pferch.fakt
  bearbeite(c, i, [{ t: 'reise', nach: PFERCH }, { t: 'gibt', id: BUCH, an: 'pc' }, wahl('bitte', 'gewaehren')])
  assert.equal(falten(c).vertraege.eidbrecher.gezeigt.pferch.fakt, vorher); assert.match(vorher, /Glashändler/)
  heim(c); spielzug(c, [{ t: 'abgabe', id: 'eidbrecher' }]); antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Der Hof zahlt doppelt.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 260); assert.equal(s.auszahlungen, 1)
  assert.equal(fassungFuer({ saat: 'kampagne-7' }, meta), fassungFuer({ saat: 'kampagne-7' }, meta))
  assert.deepEqual([...new Set(Array.from({ length: 64 }, (_, k) => fassungFuer({ saat: `k${k}` }, meta)))].sort(), [...meta.fassungen].sort())
})

test('Angriff Fremde: Bitte gewährt, dann erschlägt ein Getreuer Hallam → die Bitte zahlt weiter, Alaric hat sein Wort gehalten (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, ...buchHolen, wahl('bitte', 'gewaehren'), hallam('getoetet', 'fremd')]); heim(c)
  const s = falten(c); assert.equal(s.gold, 260); assert.equal(s.vertraege.eidbrecher.ergebnis.stufe, 'gewaehrt')
})

test('Angriff Kanon: Person als Ziel mit ENT-212, Aushang ohne Countdown, Stufe aus dem Ort, Zeit verschlimmert nichts (gehalten)', () => {
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-212')))
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt (Hallam|er)|wird getötet/)
  assert.equal(vertrag().stufe, meta.stufe); assert.equal(vertrag.length <= 1, true)
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, { t: 'zeit', minute: 12 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[HALLAM].lebt, true); assert.equal(s.wesen[HALLAM].stufe, 9); assert.equal(siegel(c), 'OFFEN')
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.1

test('Angriff v2.1 Tod ohne Kampf (behoben in v2.2 R22): Bitte gewährt, dann tötet Alaric Hallam außerhalb eines Kampfes (stirbt von:"pc" ohne Kapitulation) → TABU greift, kein Lohn; ohne Bitte zahlt der Tod das Garnisonsrecht', () => {
  // Früher Kernbefund: Ein Tod ohne vorigen Kampfausgang blieb für AUSGANG unsichtbar (TABU griff nicht, Garnisonsrecht ewig offen).
  // R22: tot ohne ende = Ausgang „getötet“ mit dem Urheber aus stirbt (ohne Urheber: fremd).
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, ...buchHolen, wahl('bitte', 'gewaehren'), { t: 'reise', nach: BEACON }, { t: 'stirbt', id: HALLAM, von: 'pc' }])
  assert.equal(eva(c).verbaut.gewaehrt, true, 'wer Hallam nach gewährter Bitte tötet, bricht sein Wort, ob im Kampf oder nicht')
  assert.equal(siegel(c), 'UNERFÜLLBAR'); heim(c); assert.equal(falten(c).gold, 0)
  const d = start(); spielzug(d, [{ t: 'reise', nach: BEACON }, { t: 'stirbt', id: HALLAM, von: 'pc' }])
  assert.equal(eva(d).schritte.getoetet.erfuellt, true, 'getötet durch Alaric'); assert.equal(siegel(d), 'BEREIT'); heim(d); assert.equal(falten(d).gold, 220)
  const f = start(); spielzug(f, [{ t: 'reise', nach: BEACON }, { t: 'stirbt', id: HALLAM }])
  assert.equal(eva(f).verbaut.garnison, true, 'ohne Urheber: fremd, Garnisonsrecht unmöglich'); assert.equal(eva(f).verbaut.gewaehrt, false)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.2

test('Angriff v2.2 Hinrichtung nach Kapitulation ohne Bitte (R22): Hallam ergibt sich, Alaric richtet ihn → auch „Garnisonsrecht“ zahlt nicht (Wortbruch, kein ehrlicher Kampftod)', () => {
  // Inhaltliche Entscheidung (Standard v2.2): Kein Weg zahlt die Tötung eines Ergebenen. „Tot genügt der Garnison“ meint den Kampf.
  for (const tat of [hallam('getoetet'), { t: 'stirbt', id: HALLAM, von: 'pc' }]) {
    const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('ergeben'), tat])
    const e = eva(c); assert.equal(e.schritte.getoetet.unmoeglich, true, tat.t); assert.match(e.schritte.getoetet.warum, /nach der Aufgabe getötet/)
    assert.equal(e.verbaut.garnison, true); assert.equal(e.verbaut.gericht, true); assert.equal(e.verbaut.gewaehrt, true, 'TABU sieht den Wortbruch als „getötet“')
    assert.equal(siegel(c), 'UNERFÜLLBAR'); heim(c); assert.equal(falten(c).gold, 0)
  }
  // Ehrlicher Kampftod bleibt Garnisonsrecht (kein Wortbruch).
  const d = start(); spielzug(d, [{ t: 'reise', nach: BEACON }, hallam('getoetet')]); heim(d); assert.equal(falten(d).gold, 220)
})

test('Angriff v2.2 Fernzugriff (R19): Hallam aus dem Windpferch stellen, töten oder mitnehmen → nicht_vor_ort; der Gefangene reist mit (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, ...buchHolen, hallam('ergeben'), { t: 'folgt', id: HALLAM, an: true }, { t: 'stirbt', id: HALLAM, von: 'pc' }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort']); assert.equal(falten(c).wesen[HALLAM].ende, null)
  heim(c); assert.equal(falten(c).gold, 0, 'ohne Engine-Tat am Leuchtfeuer kein Gericht')
  spielzug(c, [{ t: 'reise', nach: BEACON }, hallam('ergeben'), { t: 'folgt', id: HALLAM, an: true }, { t: 'reise', nach: PFERCH }])
  assert.equal(falten(c).wesen[HALLAM].ort, PFERCH, 'das Gefolge reist mit (R19)')
  heim(c); assert.equal(falten(c).gold, 320)
})

test('Angriff v2.2 Bestechung aus der Ferne und Plündern (R19, R20, R27): Die Wahl legt das Glas ans Leuchtfeuer, nicht in Alarics Hand; wer es schon hält, behält es (gehalten)', () => {
  // Wahl in Blackgate getippt (nach dem Leuchtfeuer erlaubt): Die Engine schiebt die Kiste am Leuchtfeuer vor, nicht nach Blackgate.
  const c = start(); spielzug(c, [{ t: 'reise', nach: BEACON }, { t: 'reise', nach: H }, wahl('handel', 'glas_nehmen'), { t: 'gibt', id: GLAS, an: 'pc' }])
  let s = falten(c); assert.equal(s.dinge[GLAS].halter, BEACON); assert.ok(abgelehnt(c).includes('nicht_vor_ort'))
  assert.equal(siegel(c), 'UNERFÜLLBAR', 'die Bestechung verbaut jeden Weg, auch aus der Ferne')
  spielzug(c, [{ t: 'reise', nach: BEACON }, { t: 'gibt', id: GLAS, an: 'pc' }]); assert.equal(falten(c).dinge[GLAS].halter, 'pc')
  // Vor der Wahl: vom lebenden, unbezwungenen Hallam nimmt Alaric nichts (geber_wehrt_sich), auch nicht über die Erzählung.
  const d = start(); spielzug(d, [{ t: 'reise', nach: BEACON }, { t: 'gibt', id: GLAS, an: 'pc' }])
  antwort(d, [{ t: 'gibt', id: GLAS, an: 'pc' }, { t: 'behauptung', text: 'Hallam drückt Alaric die Kiste in die Arme.' }])
  assert.deepEqual(abgelehnt(d), ['geber_wehrt_sich', 'nur_befehlsphase']); assert.equal(falten(d).dinge[GLAS].halter, HALLAM)
  // Hält Alaric das Glas schon (vom toten Hallam), springt es durch die späte Wahl nicht zurück auf den Boden.
  const e = start(); spielzug(e, [{ t: 'reise', nach: BEACON }, hallam('getoetet'), { t: 'gibt', id: GLAS, an: 'pc' }, wahl('handel', 'glas_nehmen')])
  s = falten(e); assert.equal(s.dinge[GLAS].halter, 'pc'); assert.equal(s.vertraege.eidbrecher.auftritte.bestechung, undefined)
  heim(e); assert.equal(falten(e).gold, 0, 'die getippte Bestechung verbaut auch das Garnisonsrecht'); assert.equal(falten(e).dinge[GLAS].halter, 'pc')
})
