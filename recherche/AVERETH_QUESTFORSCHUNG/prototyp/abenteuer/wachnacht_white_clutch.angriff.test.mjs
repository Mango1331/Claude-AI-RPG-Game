// Red Team „Thornfell und Long Fen“ · Angriffe auf „Wachnacht am White Clutch“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { meta, vertrag, NACHT_START, NACHT_ENDE } from './wachnacht_white_clutch.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const atlas = new Map([...welt.siedlungen, ...welt.orte, ...welt.gebiete, ...welt.dungeons, ...welt.landschaften].map(x => [x.id, x]))
const H = meta.halle, CLUTCH = 'dusk.white-clutch', REEDCROSS = 'town.reedcross'
const CORRAN = 'q.wachnacht_white_clutch.corran', NESS = 'q.wachnacht_white_clutch.ness'
const KNOTEN = 'q.wachnacht_white_clutch.gastknoten', GELEGE = 'q.wachnacht_white_clutch.gelege'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[meta.id]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const ankunft = c => spielzug(c, [{ t: 'reise', nach: REEDCROSS }, { t: 'zeit', minute: NACHT_START - 60 }, { t: 'reise', nach: CLUTCH }])
const wahl = option => ({ t: 'wahl', id: meta.id, schritt: 'entscheid', option })
const morgen = c => spielzug(c, [{ t: 'zeit', minute: NACHT_ENDE }, { t: 'reise', nach: REEDCROSS }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])

test('Angriff Lohn ohne Tat (Wache ohne Wache): Ankunft um fünf Uhr zahlte 160 für null Minuten Wache. Jetzt gilt „vor Einbruch der Nacht“ (behoben)', () => {
  const c = start()
  spielzug(c, [{ t: 'zeit', minute: NACHT_ENDE }, { t: 'reise', nach: CLUTCH }, wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'zeit', minute: NACHT_ENDE + 1 },
    { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  let s = falten(c); assert.equal(s.gold, 0); assert.equal(s.wesen[CORRAN], undefined, 'kein Auftritt nach Einbruch der Nacht')
  assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich')); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  const d = start(); spielzug(d, [{ t: 'zeit', minute: NACHT_START + 300 }, { t: 'reise', nach: CLUTCH }])
  s = falten(d); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'UNERFÜLLBAR', 'mitten in der Nacht ist zu spät')
  const e = start(); spielzug(e, [{ t: 'zeit', minute: NACHT_START }, { t: 'reise', nach: CLUTCH }, wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }]); morgen(e)
  assert.equal(falten(e).gold, 160, 'Ankunft genau bei Einbruch der Nacht zählt')
  const f = chat({ hier: H, hallen: [H] }); spielzug(f, [{ t: 'aushang', v: vertrag() }, { t: 'zeit', minute: NACHT_START + 1 }])
  assert.deepEqual(brett(falten(f), H).abgenommen.map(x => x.warum), ['fenster_geschlossen'])
})

test('Angriff Doppelter Lohn: „Gastrecht“ gewählt, die Diebe dann doch vertrieben und zur Aufgabe gezwungen, Knoten an Corran – zahlte den Gastrecht-Lohn für die Tat der Abwehr. Jetzt bricht das Gastrecht: Teil 70 (behoben)', () => {
  const c = start(); ankunft(c)
  spielzug(c, [wahl('gast'), { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: NESS, wie: 'ergeben', von: 'pc' }, { t: 'gibt', id: KNOTEN, an: CORRAN }])
  assert.deepEqual(eva(c).verbaut, { gastrecht: true, gastrecht_ness: true, abgewehrt: true, gehalten: true })
  morgen(c); const s = falten(c); assert.equal(s.gold, 70); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'teil')
  const d = start(); ankunft(d); spielzug(d, [wahl('abwehr'), { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: NESS, wie: 'ergeben', von: 'pc' }]); morgen(d)
  assert.equal(falten(d).gold, 140, 'wer Abwehr wählt, bekommt den Abwehr-Lohn')
})

test('Angriff Unfaire Sackgasse: früh am Gelege, kurz nach Reedcross und vor der Nacht zurück, die ganze Nacht gehalten – zählt (gehalten; Kern v2.2 R24, halten.ab)', () => {
  const c = start()
  spielzug(c, [{ t: 'zeit', minute: 600 }, { t: 'reise', nach: REEDCROSS }, { t: 'reise', nach: CLUTCH }])
  assert.match(falten(c).vertraege[meta.id].gezeigt.clutch.fakt, /ab Einbruch der Nacht vom Gelege nicht mehr zu weichen/, 'der Auftritt nennt den Wachbeginn')
  spielzug(c, [{ t: 'reise', nach: REEDCROSS }, { t: 'zeit', minute: NACHT_START - 60 }, { t: 'reise', nach: CLUTCH }, wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }])
  morgen(c); assert.equal(falten(c).gold, 160)
})

test('Angriff Posten: früh da, vor der Nacht weg, erst nach Einbruch der Nacht zurück – „nicht rechtzeitig auf dem Posten“; nach Einbruch gehen bricht die Wache, auch wenn Alaric zurückkommt (gehalten; Kern v2.2 R24, R18)', () => {
  const c = start(); ankunft(c); spielzug(c, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'reise', nach: REEDCROSS }, { t: 'zeit', minute: NACHT_START + 30 }, { t: 'reise', nach: CLUTCH }])
  let e = eva(c); assert.equal(e.schritte.nacht.unmoeglich, true); assert.equal(e.schritte.nacht.warum, 'nicht rechtzeitig auf dem Posten')
  assert.equal(e.unmoeglich, true); morgen(c); assert.equal(falten(c).gold, 0, 'Gastrecht ohne Kampf: auch die Teilstufe (Diebe gestellt) fehlt')
  const d = start(); ankunft(d); spielzug(d, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'zeit', minute: NACHT_START + 30 }, { t: 'reise', nach: REEDCROSS },
    { t: 'reise', nach: CLUTCH }, { t: 'zeit', minute: NACHT_ENDE }])
  e = eva(d); assert.equal(e.schritte.nacht.warum, 'Posten vor Ablauf verlassen')
  // Ein erzählter Abgang (Antwortphase) bricht keinen Posten: Nur eine Engine-Reise zählt (R18).
  const f = start(); ankunft(f); spielzug(f, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'zeit', minute: NACHT_START + 30 }])
  antwort(f, [{ t: 'reise', nach: REEDCROSS }], 'Alaric rudert nach Reedcross, um Hilfe zu holen.')
  morgen(f); assert.equal(falten(f).gold, 160)
})

test('Angriff Kanon/Blut (Wortbruch): Ness ergibt sich und stirbt danach durch Alaric – v2.1 zahlte „Blut im Ried“ 100. Jetzt zahlt kein Weg und keine Teilstufe einen Wortbruch (UNERFÜLLBAR, „nach der Aufgabe getötet“); stirbt sie durch Fremde oder ohne Urheber, bleibt „Abgewehrt“ 140 (gehalten; v2.2 R22, Standard: Wortbruch zahlt nicht)', () => {
  const lauf = (...nachher) => { const c = start(); ankunft(c)
    spielzug(c, [wahl('abwehr'), { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: NESS, wie: 'ergeben', von: 'pc' }, { t: 'folgt', id: NESS, an: true }, ...nachher])
    const vorher = falten(c); morgen(c); return [falten(c), vorher] }
  let [s, v] = lauf({ t: 'stirbt', id: NESS, von: 'pc' })
  let e = auswerten(v, v.vertraege[meta.id])
  assert.equal(s.gold, 0); assert.equal(s.vertraege[meta.id].status, 'aktiv', 'nichts zahlt die Hinrichtung einer Ergebenen')
  assert.equal(ansicht(v, v.vertraege[meta.id]).siegel, 'UNERFÜLLBAR')
  assert.match(e.schritte.ness_hart.warum, /nach der Aufgabe getötet/, 'auch der harte Weg und die Teilstufe nicht'); assert.match(e.schritte.ness.warum, /nach der Aufgabe getötet/)
  assert.equal(v.wesen[NESS].lebt, false); assert.ok(!v.gefolge.has(NESS))
  ;[s] = lauf({ t: 'ende', id: NESS, wie: 'getoetet', von: 'pc' })
  assert.equal(s.gold, 0, 'ein zweites ende „getötet“ nach der Aufgabe ist derselbe Wortbruch'); assert.ok(!s.abgelehnt.some(x => x.warum === 'schon_beendet'))
  ;[s] = lauf({ t: 'stirbt', id: NESS, von: 'fremd' }); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'abgewehrt'); assert.equal(s.gold, 140)
  ;[s] = lauf({ t: 'stirbt', id: NESS }); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'abgewehrt', 'ohne Urheber ändert ein Tod den Ausgang nicht')
  ;[s] = lauf({ t: 'stirbt', id: NESS, von: 'pc' }, { t: 'ende', id: NESS, wie: 'geflohen', von: 'pc' })
  assert.ok(s.abgelehnt.some(x => x.t === 'ende' && x.warum === 'schon_tot'), 'eine Tote bekommt kein neues ende (R22: schon_tot vor schon_beendet)')
  // Ein Wortbruch an Corran nach seiner Flucht ist dasselbe: „nach dem Abzug getötet“.
  ;[s, v] = lauf({ t: 'ende', id: CORRAN, wie: 'getoetet', von: 'pc' })
  assert.equal(s.gold, 0); assert.match(auswerten(v, v.vertraege[meta.id]).schritte.corran_hart.warum, /nach dem Abzug getötet/)
  // Gastrecht: Wer den Gast nach der Aufgabe tötet, bricht beides – nichts zahlt.
  const g = start(); ankunft(g); spielzug(g, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'ende', id: NESS, wie: 'ergeben', von: 'pc' }, { t: 'stirbt', id: NESS, von: 'pc' }])
  assert.match(auswerten(falten(g), falten(g).vertraege[meta.id]).schritte.ness.warum, /nach der Aufgabe getötet/)
  assert.equal(ansicht(falten(g), falten(g).vertraege[meta.id]).siegel, 'UNERFÜLLBAR')
})

test('Angriff Revisionen: Ein erzählter Abgang vom Posten bricht die Wache nicht, ein erzählter Morgen beendet sie nicht (abgelehnt); Swipe und Reload ändern nichts (gehalten; Kern v2.2 R18)', () => {
  const c = start(); ankunft(c); spielzug(c, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'zeit', minute: NACHT_START + 60 }])
  antwort(c, [{ t: 'reise', nach: 'dusk-12d' }], 'Alaric geht ins Ried, um nach dem Kahn zu sehen.')
  let e = eva(c); assert.equal(e.schritte.nacht.unmoeglich, undefined, 'ein erzählter Abgang ist keine Engine-Reise'); assert.equal(e.schritte.nacht.warum, 'die Wache läuft')
  assert.equal(falten(c).hier, CLUTCH)
  wische(c, [{ t: 'zeit', minute: NACHT_ENDE }], 'Er bleibt am Feuer, bis der Morgen graut.')
  e = eva(c); assert.equal(e.schritte.nacht.erfuellt, false, 'Zeit bucht nur die Engine'); assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  wische(c, [], 'Er bleibt am Feuer.')
  e = eva(c); assert.equal(e.schritte.nacht.erfuellt, false); assert.equal(e.schritte.nacht.warum, 'die Wache läuft')
  morgen(c); assert.equal(falten(neuLaden(c)).gold, 160)
})

test('Angriff Ablage aus der Ferne: Das geraubte Gelege lässt sich nicht aus Spearbeck oder aus fremder Hand „zurücklegen“ – nur Alaric selbst, am White Clutch (gehalten; Kern v2.2 R19, R20)', () => {
  const c = start(); ankunft(c); spielzug(c, [wahl('abwehr'), { t: 'gibt', id: GELEGE, an: CORRAN }, { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }])
  spielzug(c, [{ t: 'gibt', id: GELEGE, an: CLUTCH }])
  assert.ok(abgelehnt(c).includes('nicht_in_der_hand'), 'aus Corrans Kahn legt niemand das Gelege für Alaric zurück')
  spielzug(c, [{ t: 'gibt', id: GELEGE, an: 'pc' }, { t: 'reise', nach: H }, { t: 'gibt', id: GELEGE, an: CLUTCH }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort')); assert.equal(falten(c).dinge[GELEGE].halter, 'pc')
  assert.equal(eva(c).schritte.gelege.erfuellt, false)
  spielzug(c, [{ t: 'gibt', id: GELEGE, an: 'gilde' }]); assert.equal(eva(c).schritte.gelege.erfuellt, false, 'am Schalter ist es nicht im White Clutch')
  const d = start(); ankunft(d); spielzug(d, [{ t: 'gibt', id: GELEGE, an: 'pc' }, { t: 'gibt', id: GELEGE, an: CLUTCH }])
  assert.equal(eva(d).schritte.gelege.erfuellt, true, 'vor Ort aus der Hand zurückgelegt')
})

test('Angriff Lohn ohne Tat: gekaufter Ersatzknoten an Corran und erzählte Weitergabe binden nicht; der echte Knoten bei Ness macht Ness zur Gästin – sie gibt ihn nicht weiter (geber_wehrt_sich, R20), es zahlt „Gastrecht (über Ness)“ (gehalten; Modul um knoten_ness ergänzt)', () => {
  const c = start(); ankunft(c)
  spielzug(c, [wahl('gast'), { t: 'ding', id: 'kauf.knoten', name: 'Gastknoten (Marktware)', halter: 'pc' }, { t: 'gibt', id: 'kauf.knoten', an: CORRAN }, { t: 'gibt', id: KNOTEN, an: NESS }])
  antwort(c, [{ t: 'gibt', id: KNOTEN, an: CORRAN }], 'Ness reicht den Knoten an Corran weiter.')
  assert.equal(eva(c).schritte.knoten.erfuellt, false); assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  assert.match(eva(c).schritte.knoten.warum, /Ness/, 'die Karte sagt, wo der Knoten liegt'); assert.equal(eva(c).schritte.knoten_ness.erfuellt, true)
  spielzug(c, [{ t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'gibt', id: KNOTEN, an: 'pc' }])
  assert.deepEqual(abgelehnt(c).slice(-2), ['geber_wehrt_sich', 'geber_wehrt_sich'], 'eine unbezwungene Torfstecherin gibt den Knoten nicht her')
  morgen(c); const s = falten(c); assert.equal(s.gold, 160); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'gastrecht_ness')
})

test('Angriff Doppelter Lohn: Teilstufe abgegeben, dann die Nacht doch gehalten – keine zweite Zahlung; Teil gewünscht bei bereitem Vollweg zahlt den Vollweg (gehalten)', () => {
  const c = start(); ankunft(c)
  spielzug(c, [wahl('abwehr'), { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: NESS, wie: 'geflohen', von: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id, teil: true }])
  spielzug(c, [{ t: 'reise', nach: CLUTCH }, { t: 'zeit', minute: NACHT_ENDE }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  let s = falten(c); assert.equal(s.gold, 70); assert.equal(s.auszahlungen, 1)
  const d = start(); ankunft(d); spielzug(d, [wahl('abwehr'), { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: NESS, wie: 'ergeben', von: 'pc' },
    { t: 'zeit', minute: NACHT_ENDE }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id, teil: true }])
  s = falten(d); assert.equal(s.gold, 140); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'abgewehrt')
})

test('Angriff Kanon: Personen als Gegner nur mit ENT-212, Atlasorte echt, keine Uhrzeit im Aushang, Gelege nimmt durch Zeit keinen Schaden, keine Spielerstufe (gehalten)', () => {
  for (const o of meta.orte) { const a = atlas.get(o.id); assert.ok(a && o.quelle === 'atlas', o.id); assert.ok(o.name.startsWith(a.name), `${o.id}: ${o.name}`) }
  assert.equal(atlas.get(CLUTCH).gebiet, 'dusk-12d'); assert.equal(atlas.get(meta.gebiet).gefahr, 2); assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  const personen = vertrag().buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.rolle === 'gegner')
  assert.ok(personen.length === 2 && personen.every(p => p.vorlage === 'laborer')); assert.ok(meta.kanon.some(k => k.startsWith('ENT-212')))
  assert.ok(vertrag().wege.some(w => !w.braucht.some(id => ['corran', 'ness', 'corran_hart', 'ness_hart'].includes(id))), 'ein Weg ohne Ausgang gegen Personen')
  assert.match(meta.aushang, /Neumondnacht/); assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)|Uhr\b|\d/)
  assert.match(meta.ohneEingreifen, /niemand kommt dadurch zu Schaden/); assert.ok(vertrag.length === 0)
  const c = start(); ankunft(c); spielzug(c, [{ t: 'reise', nach: REEDCROSS }, { t: 'zeit', minute: 40 * 1440 }])
  const s = falten(c); assert.equal(s.dinge[GELEGE].halter, CLUTCH, 'das Gelege bleibt, auch wenn die Wache scheitert'); assert.equal(s.wesen[CORRAN].stufe, 5)
})

test('Angriff Ferne (v2.2 R19, R20): den Gastknoten aus Reedcross an Corran „reichen“, Corran aus Reedcross vertreiben, das Gelege aus Reedcross an sich nehmen – nicht_vor_ort; am White Clutch geht es (gehalten)', () => {
  const c = start(); ankunft(c); spielzug(c, [wahl('gast'), { t: 'reise', nach: REEDCROSS }])
  spielzug(c, [{ t: 'gibt', id: KNOTEN, an: CORRAN }, { t: 'ende', id: CORRAN, wie: 'geflohen', von: 'pc' }, { t: 'gibt', id: GELEGE, an: 'pc' }])
  let s = falten(c); assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort'])
  assert.equal(s.dinge[KNOTEN].halter, 'pc'); assert.equal(s.wesen[CORRAN].ende, null); assert.equal(s.dinge[GELEGE].halter, CLUTCH)
  assert.equal(eva(c).verbaut.gastrecht, false, 'nichts ist geschehen, Gastrecht geht noch')
  spielzug(c, [{ t: 'reise', nach: CLUTCH }, { t: 'gibt', id: KNOTEN, an: CORRAN }]); morgen(c)
  s = falten(c); assert.equal(s.gold, 160); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'gastrecht')
})

test('Angriff Unfaire Sackgasse (Gastknoten am falschen Gast, v2.2 R20): Mit nur „Corran den Gastknoten reichen“ stand Gastrecht nach einem Knoten an Ness still OFFEN, erreichbar nur über einen Kampf, der es bricht. Jetzt zählt Ness als Gästin (behoben im Modul)', () => {
  const alt = vertrag(); alt.schritte = alt.schritte.filter(x => x.id !== 'knoten_ness'); alt.wege = alt.wege.filter(w => w.id !== 'gastrecht_ness')
  alt.buehne = alt.buehne.map(b => ({ ...b, zeigt: b.zeigt.filter(x => x !== 'knoten_ness') }))
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: alt }, { t: 'annahme', id: alt.id }]); ankunft(c)
  spielzug(c, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: NESS }, { t: 'gibt', id: KNOTEN, an: 'pc' }])
  let s = falten(c); assert.equal(ansicht(s, s.vertraege[alt.id]).siegel, 'OFFEN', 'die alte Fassung verspräche Gastrecht weiter')
  assert.ok(abgelehnt(c).includes('geber_wehrt_sich'))
  spielzug(c, [{ t: 'ende', id: NESS, wie: 'ergeben', von: 'pc' }, { t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'gibt', id: KNOTEN, an: CORRAN }])
  s = falten(c); assert.equal(auswerten(s, s.vertraege[alt.id]).verbaut.gastrecht, true, 'der einzige Weg zum Knoten bricht das Gastrecht')
  const d = start(); ankunft(d); spielzug(d, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: NESS }])
  assert.equal(eva(d).weg, null); assert.equal(eva(d).schritte.knoten_ness.erfuellt, true); morgen(d)
  assert.equal(falten(d).gold, 160, 'mit dem Modul: Gastrecht über Ness, kein Kampf nötig')
})

test('Angriff Raub in Abwesenheit: Alaric verlässt nach Einbruch der Nacht den Posten, Corran (am White Clutch) nimmt das Gelege – die Engine kann den Raub nicht buchen',
  { todo: 'Kernbefund S2-K6 (Kern v2.2 R19/R20): gibt kennt keinen Handelnden; jede Übergabe wird an Alarics Standort und Hand gemessen. Nimmt ein Bühnenwesen etwas, während Alaric fort ist (Corran stiehlt das Gelege, Alaric ist in Reedcross), lehnt der Kern mit nicht_vor_ort ab; reicht Ness den Gastknoten an Corran weiter, lehnt er mit geber_wehrt_sich ab, obwohl sich niemand wehrt. R20 nennt die Geberprüfung nur für gibt an pc. Folge hier: Der Raub in der verlassenen Nacht bleibt Erzählung, das Gelege steht in der Engine unberührt (kein Geldfehler, die Wache ist ohnehin gebrochen). Richtig: gibt mit Handelndem (z. B. durch: <wesen-id>); Ort und Geber werden dann am Handelnden geprüft, ohne Handelnden wie bisher an Alaric.' }, () => {
    const c = start(); ankunft(c)
    spielzug(c, [wahl('abwehr'), { t: 'zeit', minute: NACHT_START + 60 }, { t: 'reise', nach: REEDCROSS }, { t: 'gibt', id: GELEGE, an: CORRAN, durch: CORRAN }])
    let s = falten(c); assert.equal(s.dinge[GELEGE].halter, CORRAN, 'der Raub ist gebucht'); assert.match(eva(c).schritte.gelege.warum, /Corran/)
    const d = start(); ankunft(d)
    spielzug(d, [wahl('gast'), { t: 'gibt', id: KNOTEN, an: NESS }, { t: 'gibt', id: KNOTEN, an: CORRAN, durch: NESS }])
    s = falten(d); assert.equal(s.dinge[KNOTEN].halter, CORRAN, 'Ness reicht den Knoten freiwillig weiter')
  })
