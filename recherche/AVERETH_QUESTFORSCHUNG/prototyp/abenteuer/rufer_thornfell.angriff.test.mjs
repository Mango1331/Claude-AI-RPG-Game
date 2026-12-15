// Red Team „Thornfell und Long Fen“ · Angriffe auf „Der Rufer im Thornfell“ (mit Paarvertrag „Was im Thornfell ruft“).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { fassungFuer } from '../brett/planer.mjs'
import { meta, vertrag, kopfgeld } from './rufer_thornfell.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const atlas = new Map([...welt.siedlungen, ...welt.orte, ...welt.gebiete, ...welt.dungeons, ...welt.landschaften].map(x => [x.id, x]))
const H = meta.halle, SCHREIN = 'dusk.broken-shrine', PINES = 'dusk.hush-pines', ROOKERY = 'dusk.rookery', BAU = 'ort.dusk-02b.moosbau'
const RIESE = 'q.rufer_thornfell.riese', WIM = 'q.rufer_thornfell.wim', HEDDA = 'q.rufer_thornfell.hedda', BAND = 'q.rufer_thornfell.liedband'
const KG = meta.paar.id
const start = (fassung = 'wim', paar = false) => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, ...(paar ? [{ t: 'aushang', v: kopfgeld() }] : []),
               { t: 'annahme', id: 'rufer_thornfell' }, ...(paar ? [{ t: 'annahme', id: KG }] : [])])
  return c
}
const eva = (c, id = 'rufer_thornfell') => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, wer = WIM) => spielzug(c, [{ t: 'folgt', id: wer, an: true }, { t: 'reise', nach: ROOKERY }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }])

test('Angriff Lohn ohne Tat: erzählte Ankunft am Opferstein (weggeswipt), erzähltes Liedband und gekauftes Ersatzband binden nicht; das zurückgekaufte echte Band schon (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: 'dusk-02d' }])
  antwort(c, [{ t: 'reise', nach: SCHREIN }], 'Am Abend erreicht er den gespaltenen Opferstein.')
  wische(c, [], 'Der Hirtensteig ist verschüttet, er kehrt um.')
  spielzug(c, [{ t: 'reise', nach: PINES }])
  let s = falten(c)
  assert.equal(s.dinge[BAND], undefined, 'kein Auftritt aus einer weggeswipten Ankunft')
  assert.equal(s.wesen['q.rufer_thornfell.ailsa'], undefined); assert.equal(eva(c).schritte.leise.erfuellt, false)
  const d = start(); spielzug(d, [{ t: 'reise', nach: 'dusk-02d' }])
  antwort(d, [{ t: 'ding', id: BAND, name: 'Liedband vom Opferstein', halter: 'pc' }, { t: 'behauptung', text: 'Ailsa knotet ihm das Band ums Handgelenk.' }])
  spielzug(d, [{ t: 'reise', nach: PINES }])
  assert.ok(abgelehnt(d).includes('nur_befehlsphase')); assert.equal(falten(d).dinge[BAND], undefined); assert.equal(eva(d).schritte.leise.erfuellt, false)
  const e = start()
  spielzug(e, [{ t: 'reise', nach: SCHREIN }, { t: 'gibt', id: BAND, an: 'haendler.ashbridge' }, { t: 'ding', id: 'kauf.band', name: 'Band vom Markt', halter: 'pc' }, { t: 'reise', nach: PINES }])
  assert.equal(eva(e).schritte.leise.erfuellt, false, 'Ersatzstück bindet nicht')
  spielzug(e, [{ t: 'gibt', id: BAND, an: 'pc' }, { t: 'reise', nach: 'dusk-02b' }, { t: 'reise', nach: PINES }])
  assert.equal(eva(e).schritte.leise.erfuellt, true, 'zurückgekauft: dieselbe ID bindet (ENT-440)')
  heim(e); assert.equal(falten(e).gold, 600)
})

test('Angriff Doppelter Lohn: Mit dem Liedband in die Pines und den Rufer trotzdem erschlagen zahlte Lied-Zuschlag plus Kopfgeld (1050). Jetzt TABU am Lied-Weg: 480 + 450 (behoben)', () => {
  const c = start('wim', true)
  spielzug(c, [{ t: 'reise', nach: SCHREIN }, { t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'getoetet', von: 'pc' }])
  const e = eva(c); assert.equal(e.verbaut.lied, true, 'wer den Rufer angreift, holt nicht „mit dem Lied“ heim'); assert.equal(e.verbaut.vertrieben, true)
  heim(c); spielzug(c, [{ t: 'abgabe', id: KG }])
  let s = falten(c); assert.equal(s.vertraege.rufer_thornfell.ergebnis.stufe, 'heim'); assert.equal(s.gold, 480 + 450)
  const d = start(); spielzug(d, [{ t: 'reise', nach: SCHREIN }, { t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'geflohen', von: 'pc' }]); heim(d)
  s = falten(d); assert.equal(s.gold, 560, 'Band und Kampf: es zahlt der Vertreib-Weg'); assert.equal(s.vertraege.rufer_thornfell.ergebnis.stufe, 'vertrieben')
  const f = start(); spielzug(f, [{ t: 'reise', nach: SCHREIN }, { t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'getoetet', von: 'fremd' }]); heim(f)
  assert.equal(falten(f).gold, 600, 'Fremde brechen das Tabu nicht')
})

test('Angriff Reihenfolge: Wim ohne Lied heimgebracht, danach das Lied gelernt und mit Band in die leeren Pines – zahlte 600. Jetzt „Heimgebracht“ 480 (behoben)', () => {
  const c = start()
  spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'folgt', id: WIM, an: true }, { t: 'reise', nach: ROOKERY }, { t: 'folgt', id: WIM, an: false }])
  spielzug(c, [{ t: 'reise', nach: SCHREIN }, { t: 'reise', nach: PINES }])
  const e = eva(c)
  assert.equal(e.schritte.leise.erfuellt, true); assert.equal(e.schritte.heim_lied.erfuellt, false, 'Wim kam ohne Band an der Rookery an')
  assert.equal(e.weg.id, 'heim')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }])
  assert.equal(falten(c).gold, 480)
})

test('Angriff Reihenfolge (Fassung bau): direkt zum Moosbau ohne die Hush Pines zahlte 480, ohne dem Rufer je zu begegnen. Jetzt führt jeder Weg durch die Pines, und der Bau zählt erst nach ihrer Spur (behoben; v2.2 R26)', () => {
  const c = start('bau')
  spielzug(c, [{ t: 'reise', nach: BAU }, { t: 'folgt', id: HEDDA, an: true }, { t: 'reise', nach: ROOKERY }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }])
  let s = falten(c); assert.equal(s.gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(s.wesen[RIESE], undefined)
  assert.equal(s.wesen[HEDDA], undefined, 'der verdeckte Bau ruft Hedda nicht'); assert.ok(abgelehnt(c).includes('nicht_da'), 'niemand folgt aus dem leeren Bau')
  spielzug(c, [{ t: 'reise', nach: PINES }]); s = falten(c); assert.ok(s.wesen[RIESE], 'in den Pines steht der Rufer')
  assert.equal(auswerten(s, s.vertraege.rufer_thornfell).schritte.bau.erfuellt, false, 'der frühe Besuch im Bau rastet nicht nachträglich ein')
  // Ordnung (FORMAT §3): Wer nach der Spur wiederkommt, findet Hedda – kein stiller Softlock.
  spielzug(c, [{ t: 'reise', nach: BAU }]); heim(c, HEDDA); assert.equal(falten(c).gold, 480)
  for (const f of meta.fassungen) {
    const v = vertrag(f)
    for (const w of [...v.wege, v.teil]) assert.ok(w.braucht.includes('pines'), `${f}/${w.id} führt durch die Pines`)
  }
})

test('Angriff Reihenfolge (Fassung bau): Wer die Orts-ID des Moosbaus kennt, findet Hedda nicht vor der Spur in den Pines; die Karte zeigt den Bau erst danach. Mit dem Band zuerst zum Bau rastete „leise“ vor der Spur ein – jetzt deckt die Spur auch „leise“ auf (gehalten/behoben; v2.2 R26)', () => {
  const c = start('bau'); spielzug(c, [{ t: 'reise', nach: BAU }])
  let s = falten(c)
  assert.equal(s.wesen[HEDDA], undefined, 'kein Auftritt an einem Ort, den noch kein Auftritt gezeigt hat')
  const e = auswerten(s, s.vertraege.rufer_thornfell); assert.equal(e.schritte.bau.erfuellt, false); assert.equal(e.schritte.bau.warum, 'noch nicht aufgedeckt')
  assert.ok(!ansicht(s, s.vertraege.rufer_thornfell).schritte.some(x => x.id === 'bau'), 'der Bau steht noch nicht auf der Karte')
  // Lied im Gepäck, erst Bau, dann Pines: auch „leise“ (Band am Bau) zählt erst nach der Spur.
  const d = start('bau'); spielzug(d, [{ t: 'reise', nach: SCHREIN }, { t: 'reise', nach: BAU }, { t: 'reise', nach: PINES }])
  s = falten(d); assert.equal(auswerten(s, s.vertraege.rufer_thornfell).schritte.leise.erfuellt, false)
  assert.equal(s.vertraege.rufer_thornfell.gezeigt.leise, undefined, 'keine Liedzeile über einen Rufer, der noch nicht aufgetreten ist')
  spielzug(d, [{ t: 'reise', nach: BAU }]); s = falten(d)
  assert.equal(auswerten(s, s.vertraege.rufer_thornfell).schritte.leise.erfuellt, true); assert.ok(s.wesen[HEDDA])
  heim(d, HEDDA); assert.equal(falten(d).gold, 600)
})

test('Angriff Unfaire Sackgasse: Kopfgeld zuerst, Rufer erlegt – die Rettung bleibt am Brett, weil „heim“ und „lied“ keinen Rufer brauchen (gehalten; Abnahme erst ohne Weg, v2.2 R29)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag('wim') }, { t: 'aushang', v: kopfgeld() }, { t: 'annahme', id: KG }, { t: 'reise', nach: PINES },
    { t: 'ende', id: RIESE, wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: KG }])
  let s = falten(c); assert.equal(s.gold, 450)
  assert.ok(!brett(s, H).abgenommen.some(x => x.id === 'rufer_thornfell'), 'die Rettung hängt weiter')
  spielzug(c, [{ t: 'annahme', id: 'rufer_thornfell' }]); s = falten(c); assert.equal(s.vertraege.rufer_thornfell.status, 'aktiv')
  spielzug(c, [{ t: 'reise', nach: PINES }]); heim(c)
  s = falten(c); assert.equal(s.gold, 450 + 480)
})

test('Angriff Doppelter Lohn (Reihenfolge der Annahmen): Kopfgeld allein annehmen, Rufer erlegen und abgeben, dann erst die Rettung – der Lied-Weg zahlte 600 trotz totem Rufer (1050 statt 930). Jetzt sieht das Ziel-Tabu den Weltzustand: 450 + 480 (behoben in v2.2 R29)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag('wim') }, { t: 'aushang', v: kopfgeld() }, { t: 'annahme', id: KG }, { t: 'reise', nach: PINES },
    { t: 'ende', id: RIESE, wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: KG }])
  let s = falten(c)
  // Am Brett: Der Lied-Weg ist schon vor der Annahme weg, „Heimgebracht“ trägt den Aushang weiter (kein NUR TEILSTUFE, R29/R30).
  const aushang = brett(s, H).offen.find(x => x.id === 'rufer_thornfell'); assert.ok(aushang); assert.equal(aushang.hinweis, undefined)
  spielzug(c, [{ t: 'annahme', id: 'rufer_thornfell' }])
  s = falten(c); assert.equal(auswerten(s, s.vertraege.rufer_thornfell).verbaut.lied, true, 'der Rufer ist tot: kein Lied-Zuschlag mehr (TABU im Weltzustand)')
  spielzug(c, [{ t: 'reise', nach: SCHREIN }, { t: 'reise', nach: PINES }]); heim(c)
  s = falten(c); assert.equal(s.gold, 450 + 480, 'nie Lied-Zuschlag und Kopfgeld zusammen'); assert.equal(s.vertraege.rufer_thornfell.ergebnis.stufe, 'heim')
  // Gegenprobe: Fremde, die den Rufer vor der Annahme erschlagen, verbauen das Lied nicht (das Tabu meint Alarics Hand).
  const d = chat({ hier: H, hallen: [H] })
  spielzug(d, [{ t: 'aushang', v: vertrag('wim') }, { t: 'aushang', v: kopfgeld() }, { t: 'annahme', id: KG }, { t: 'reise', nach: PINES },
    { t: 'ende', id: RIESE, wie: 'getoetet', von: 'fremd' }, { t: 'reise', nach: H }, { t: 'aufgabe', id: KG }, { t: 'annahme', id: 'rufer_thornfell' },
    { t: 'reise', nach: SCHREIN }, { t: 'reise', nach: PINES }]); heim(d)
  assert.equal(falten(d).gold, 600)
})

test('Angriff Unfaire Sackgasse: Wim an der Rookery abgeliefert, folgt weiter und fällt auf dem Weg nach Ashbridge – abgeliefert bleibt abgeliefert (gehalten; Leben bei der Ankunft)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'folgt', id: WIM, an: true }, { t: 'reise', nach: ROOKERY }])
  assert.equal(eva(c).weg?.id, 'heim', 'abgeliefert: der Weg ist bereit')
  spielzug(c, [{ t: 'reise', nach: 'dusk-04a' }, { t: 'stirbt', id: WIM }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }])
  assert.equal(falten(c).gold, 480, 'abgeliefert ist abgeliefert')
  // Gegenprobe: Fällt Wim vor der Ankunft, zählt die spätere Reise nicht (die Ankunft bucht nur Lebende).
  const d = start(); spielzug(d, [{ t: 'reise', nach: PINES }, { t: 'folgt', id: WIM, an: true }, { t: 'stirbt', id: WIM }, { t: 'reise', nach: ROOKERY }])
  assert.equal(eva(d).schritte.heim.unmoeglich, true); assert.equal(eva(d).unmoeglich, true)
})

test('Angriff Unfaire Sackgasse (Anzeige): Stirbt der Schützling, bevor die Liedzeile den Lied-Heimweg zeigt, blieb der Weg „offen“. Jetzt meldet der verdeckte Schritt „nicht mehr erreichbar“: NUR TEILSTUFE, mit der Marke TEILSTUFE (behoben in v2.2 R26; das Modul deckt heim_lied wieder nur mit der Liedzeile auf)', () => {
  for (const f of meta.fassungen) {
    const v = vertrag(f)
    assert.deepEqual(v.buehne.filter(b => b.zeigt?.includes('heim_lied')).map(b => b.nach), ['leise'], `${f}: nur die Liedzeile zeigt den Lied-Heimweg`)
  }
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'stirbt', id: WIM }])
  let s = falten(c); const e = auswerten(s, s.vertraege.rufer_thornfell)
  assert.equal(e.verbaut.lied, true, 'Wim ist tot: auch der Lied-Weg ist verbaut'); assert.equal(e.schritte.heim_lied.unmoeglich, true)
  assert.equal(e.schritte.heim_lied.warum, 'nicht mehr erreichbar')
  assert.ok(!ansicht(s, s.vertraege.rufer_thornfell).schritte.some(x => x.id === 'heim_lied'), 'die Karte verrät den verdeckten Text nicht')
  assert.equal(ansicht(s, s.vertraege.rufer_thornfell).siegel, 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'pc' }]); s = falten(c)
  assert.equal(ansicht(s, s.vertraege.rufer_thornfell).siegel, 'TEILSTUFE')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }]); assert.equal(falten(c).gold, 240, 'die Abgabe zahlt die Teilstufe ohne teil:true')
})

test('Angriff Doppelter Lohn / Fremde: Rettung und Kopfgeld lesen denselben Rufer, jede Tat zahlt einmal; vertrieben und dann nachgesetzt ist ein Wortbruch und zahlt weder Vertreiben noch Kopfgeld; eine Ogerjagd zählt ihn nicht; ein zweites Kopfgeld auf ihn ist gesperrt (gehalten; v2.2 R22)', () => {
  const jagd = { id: 'ogerjagd', titel: 'Oger in den Quiet Teeth', halle: H, art: 'jagd', stufe: 12, typ: 'dangerous',
    schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'ogre', gebiet: 'dusk-02b', n: 1, text: 'Einen Oger erlegen' }],
    wege: [{ id: 'voll', name: 'Erlegt', braucht: ['jagd'], gold: 400, xp: 2700 }] }
  const c = start('wim', true)
  spielzug(c, [{ t: 'aushang', v: jagd }, { t: 'annahme', id: 'ogerjagd' }, { t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'geflohen', von: 'pc' }])
  assert.equal(eva(c).verbaut.vertrieben, false, 'vertrieben: der Zuschlag liegt bereit')
  // v2.1 lehnte das zweite ende ab (schon_beendet). v2.2 R22: Alaric erschlägt den Rufer nach dessen Abzug – Wortbruch, getötet ab Tatzeit.
  spielzug(c, [{ t: 'ende', id: RIESE, wie: 'getoetet', von: 'pc' }])
  let s = falten(c); assert.equal(s.wesen[RIESE].lebt, false); assert.ok(!abgelehnt(c).includes('schon_beendet'))
  let e = eva(c); assert.equal(e.verbaut.vertrieben, true); assert.equal(e.schritte.vertrieben.warum, 'Der Rufer (Moosriese) wurde nach dem Abzug getötet')
  assert.equal(e.verbaut.lied, true, 'als Tabu zählt der Wortbruch als „getötet“')
  assert.equal(eva(c, KG).unmoeglich, true, 'das Kopfgeld zahlt keinen Wortbruch (kein wortbruch:true)')
  assert.match(eva(c, KG).schritte.erlegt.warum, /nach dem Abzug getötet/)
  assert.equal(eva(c, 'ogerjagd').schritte.jagd.warum, '0/1', 'Bühnenwesen gehören zu keiner Population')
  heim(c); spielzug(c, [{ t: 'abgabe', id: KG }, { t: 'abgabe', id: 'ogerjagd' }])
  s = falten(c); assert.equal(s.gold, 480, 'es bleibt „Heimgebracht“'); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege.rufer_thornfell.ergebnis.stufe, 'heim')
  // Ein Wesen hat genau einen Ausgang: Wer vor Alaric floh, stirbt danach nicht noch „durch Fremde“, und ein Toter meldet schon_tot.
  const f = start('wim', true)
  spielzug(f, [{ t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: RIESE, wie: 'getoetet', von: 'fremd' }])
  assert.ok(abgelehnt(f).includes('schon_beendet')); heim(f); assert.equal(falten(f).gold, 560)
  spielzug(f, [{ t: 'reise', nach: PINES }, { t: 'stirbt', id: RIESE, von: 'pc' }, { t: 'ende', id: RIESE, wie: 'ergeben', von: 'pc' }])
  assert.ok(abgelehnt(f).includes('schon_tot'), 'der nach dem Abzug erschlagene Rufer bekommt keinen weiteren Ausgang')
  const d = start('wim', true); spielzug(d, [{ t: 'aushang', v: { ...kopfgeld(), id: 'rufer_kopfgeld_2' } }, { t: 'annahme', id: 'rufer_kopfgeld_2' }])
  assert.ok(abgelehnt(d).includes(`schon_vergeben:wesen:${RIESE}`))
})

test('Angriff Bühne (Paarvertrag): Zeigen Rettung und Kopfgeld den Rufer im selben Zug, stand seine zweite Anlage als id_vergeben im Protokoll. Jetzt entsteht er genau einmal, am Ort des Auftritts (behoben in v2.2 R27, R19)', () => {
  const c = start('wim', true); const i = spielzug(c, [{ t: 'reise', nach: PINES }])
  const s = falten(c)
  assert.equal(Object.keys(s.wesen).filter(id => id === RIESE).length, 1)
  assert.deepEqual(s.abgelehnt.filter(x => x.t === 'wesen').map(x => x.id), [], 'kein id_vergeben-Rauschen')
  assert.equal(c.msgs[i].swipes[0].ereignisse.filter(e => e.t === 'wesen' && e.id === RIESE).length, 1, 'der Zug legt ihn genau einmal an')
  assert.ok(s.vertraege.rufer_thornfell.auftritte && s.vertraege[KG].auftritte, 'beide Verträge merken ihren Auftritt je Eintrag')
  assert.equal(Object.keys(s.vertraege[KG].auftritte).length, 1); assert.equal(s.wesen[RIESE].ort, PINES)
})

test('Angriff Revisionen: Edit des Kampfzugs (erschlagen → vertrieben) wechselt Weg und Kopfgeld sauber; Swipe und Reload nach den Abgaben zahlen nicht nach (gehalten)', () => {
  const c = start('wim', true); spielzug(c, [{ t: 'reise', nach: PINES }])
  const i = spielzug(c, [{ t: 'ende', id: RIESE, wie: 'getoetet', von: 'pc' }]); antwort(c, [], 'A')
  assert.equal(eva(c, KG).bereit, true)
  bearbeite(c, i, [{ t: 'ende', id: RIESE, wie: 'geflohen', von: 'pc' }])
  assert.equal(eva(c, KG).unmoeglich, true); assert.equal(falten(c).wesen[WIM].lebt, true, 'der Auftritt aus dem früheren Zug bleibt')
  heim(c); spielzug(c, [{ t: 'abgabe', id: KG }]); antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Der Bund zahlt trotzdem.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 560); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege[KG].status, 'aktiv')
})

test('Angriff Kanon: kein Countdown, kein Tod durch Zeit, Atlasorte echt, Gegner sind Anker, keine Person als Ziel, kein Gegenstandslohn, keine Spielerstufe, Fassung stabil (gehalten)', () => {
  for (const o of meta.orte) {
    if (o.quelle === 'atlas') { const a = atlas.get(o.id); assert.ok(a, o.id); assert.ok(o.name.startsWith(a.name), `${o.id}: ${o.name}`) }
    else { const m = /^ort\.([a-z]+-\d+[a-z])\.[a-z0-9-]+$/.exec(o.id); assert.ok(m && atlas.get(m[1]), o.id) }
  }
  assert.equal(atlas.get(H).halle, true); assert.equal(atlas.get(ROOKERY).gebiet, 'dusk-04b', 'die Rookery liegt in den Scarp Steps')
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)|Uhr\b/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|getötet|\btot\b/)
  assert.equal(meta.kanon.length, 0)
  for (const f of meta.fassungen) for (const v of [vertrag(f), kopfgeld(f)]) {
    for (const w of v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.rolle === 'gegner')) {
      assert.ok(welt.monster.some(m => m.id === w.familie), w.id); assert.equal(w.vorlage, undefined, 'kein Personengegner')
    }
    for (const w of [...v.wege, ...(v.teil ? [v.teil] : [])]) assert.deepEqual(Object.keys(w).filter(k => !['id', 'name', 'braucht', 'wahl', 'tabu', 'gold', 'xp'].includes(k)), [])
  }
  const gefahr = atlas.get(meta.gebiet).gefahr; assert.equal(gefahr, 4); assert.ok(meta.stufe >= 12 && meta.stufe <= 14)
  assert.equal(meta.typ, 'major'); assert.equal(meta.seltenheit, 'selten', 'major nur bei selten')
  assert.ok(vertrag.length <= 1 && kopfgeld.length === 0, 'keine Spielerstufe als Eingang')
  const gezogen = new Set(Array.from({ length: 64 }, (_, i) => fassungFuer({ saat: `k${i}` }, meta)))
  assert.deepEqual([...gezogen].sort(), [...meta.fassungen].sort()); assert.equal(fassungFuer({ saat: 'x' }, meta), fassungFuer({ saat: 'x' }, meta))
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'zeit', minute: 30 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[WIM].lebt, true, 'Zeit tötet niemanden'); assert.equal(s.wesen[RIESE].stufe, 12, 'Zeit macht nichts stärker')
  assert.equal(eva(c).unmoeglich, false)
})

test('Angriff Ferne (v2.2 R19, R20): den Rufer aus der Rookery „vertreiben“, Wim aus Ashbridge folgen lassen, die Marke vom toten Wim aus der Ferne nehmen – alles nicht_vor_ort; vor Ort geht es (gehalten)', () => {
  const c = start('wim', true); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'reise', nach: ROOKERY }])
  spielzug(c, [{ t: 'ende', id: RIESE, wie: 'geflohen', von: 'pc' }, { t: 'stirbt', id: RIESE, von: 'pc' }, { t: 'folgt', id: WIM, an: true }, { t: 'reise', nach: H }])
  let s = falten(c)
  assert.deepEqual(s.abgelehnt.filter(x => ['ende', 'stirbt', 'folgt'].includes(x.t)).map(x => x.warum), ['nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort'])
  assert.equal(s.wesen[RIESE].ende, null); assert.equal(s.wesen[WIM].ort, PINES, 'Wim bleibt in seiner Fichte')
  assert.equal(eva(c).schritte.heim.erfuellt, false); assert.equal(eva(c, KG).bereit, false)
  // Wim fällt in den Pines; seine Marke nimmt nur, wer dort steht.
  spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'stirbt', id: WIM }, { t: 'reise', nach: H }, { t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'pc' }])
  assert.ok(abgelehnt(c).filter(x => x === 'nicht_vor_ort').length === 4); assert.equal(falten(c).dinge['q.rufer_thornfell.marke'].halter, WIM)
  spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'pc' }, { t: 'ende', id: RIESE, wie: 'getoetet', von: 'pc' },
    { t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }, { t: 'abgabe', id: KG }])
  s = falten(c); assert.equal(s.gold, 240 + 450, 'vor Ort: Marke (Teilstufe) und Kopfgeld')
})

test('Angriff Gilde und reservierte IDs (v2.2 R20, R21, R28): eine erzählte „Gilde“ oder Halle nimmt nichts an; die Marke direkt aus Wims Hand an den Schalter oder aus der Hand fern jeder Halle wird abgelehnt; nur Hand → Schalter in der Halle zählt, und das verschiebt den Einrastpunkt nicht (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'stirbt', id: WIM }])
  antwort(c, [{ t: 'wesen', id: 'gilde', name: 'Gildenbote' }, { t: 'wesen', id: 'town.stadt_bild', name: 'Ashbridge' }, { t: 'wesen', id: 'anker.rookery', name: 'Rhona Birch' }],
    'Ein Bote der Gilde nimmt die Marke gleich im Wald entgegen.')
  assert.deepEqual(abgelehnt(c), ['reservierte_identitaet', 'reservierte_identitaet', 'reservierte_identitaet'])
  spielzug(c, [{ t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'gilde' }, { t: 'reise', nach: H }, { t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'gilde' }])
  assert.deepEqual(abgelehnt(c).slice(3), ['keine_halle', 'nicht_in_der_hand']); assert.equal(eva(c).schritte.zeichen.erfuellt, false)
  const i = spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'pc' }, { t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'gilde' }])
  assert.ok(abgelehnt(c).at(-1) === 'keine_halle', 'aus der Hand, aber in den Pines: keine Halle')
  const at = eva(c).schritte.zeichen.at; assert.ok(at >= i * 1000)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'gilde' }])
  let s = falten(c); assert.equal(s.dinge['q.rufer_thornfell.marke'].halter, 'gilde'); assert.equal(eva(c).schritte.zeichen.at, at, 'pc → gilde verschiebt den Einrastpunkt nicht (R28)')
  spielzug(c, [{ t: 'abgabe', id: 'rufer_thornfell' }]); s = falten(c); assert.equal(s.gold, 240)
})
