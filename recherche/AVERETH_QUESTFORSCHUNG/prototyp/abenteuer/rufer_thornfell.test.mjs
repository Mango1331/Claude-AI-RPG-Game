import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag, kopfgeld } from './rufer_thornfell.mjs'

const H = meta.halle, SCHREIN = 'dusk.broken-shrine', PINES = 'dusk.hush-pines', ROOKERY = 'dusk.rookery', BAU = 'ort.dusk-02b.moosbau'
const RIESE = 'q.rufer_thornfell.riese', WIM = 'q.rufer_thornfell.wim', HEDDA = 'q.rufer_thornfell.hedda', KG = meta.paar.id
const start = (fassung = 'wim', paar = false) => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, ...(paar ? [{ t: 'aushang', v: kopfgeld() }] : []),
               { t: 'annahme', id: 'rufer_thornfell' }, ...(paar ? [{ t: 'annahme', id: KG }] : [])])
  return c
}
const eva = (c, id = 'rufer_thornfell') => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
const heim = (c, wer = WIM) => spielzug(c, [{ t: 'folgt', id: wer, an: true }, { t: 'reise', nach: ROOKERY }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }])
const xpNachFormat = (L, typ) => Math.round(L * 15 * { minor: 1.5, standard: 2, dangerous: 3, major: 5 }[typ]) * 5

test('Lohn nach FORMAT §2: L12 major 4500 XP je Weg, Teil die Hälfte; Gold im Band 350–600; Kopfgeld L12 dangerous', () => {
  for (const f of meta.fassungen) {
    const v = vertrag(f)
    for (const w of v.wege) { assert.equal(w.xp, xpNachFormat(12, 'major')); assert.ok(w.gold >= 350 && w.gold <= 600) }
    assert.equal(v.teil.xp, 2250); assert.equal(v.teil.gold, v.wege.find(w => w.id === 'heim').gold / 2)
  }
  assert.equal(kopfgeld().wege[0].xp, xpNachFormat(12, 'dangerous'))
})

test('Hauptweg (Fassung wim): Hush Pines, Wim zur Rookery, Abgabe in Ashbridge 480/4500; ohne Liedband steht der Lied-Heimweg nie auf der Karte (R26)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: 'dusk-02d' }, { t: 'reise', nach: PINES }])
  const k = falten(c); assert.ok(!ansicht(k, k.vertraege.rufer_thornfell).schritte.some(x => x.id === 'heim_lied'), 'erst die Liedzeile zeigt ihn')
  heim(c)
  const s = falten(c); assert.equal(s.gold, 480); assert.equal(s.xp, 4500); assert.equal(s.vertraege.rufer_thornfell.ergebnis.stufe, 'heim')
})

test('Weg „Lied“: Opferstein, mit dem Liedband in die Pines, Wim heim: 600; der Rufer bleibt unberührt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: SCHREIN }])
  assert.equal(falten(c).dinge['q.rufer_thornfell.liedband'].halter, 'pc')
  const i = spielzug(c, [{ t: 'reise', nach: PINES }])
  const auftritte = c.msgs[i].swipes[0].ereignisse.filter(e => e.t === 'buehne').map(e => e.nach)
  assert.deepEqual(auftritte, ['pines', 'leise'], 'erst Wim und der Rufer, dann die Liedzeile')
  const k = falten(c); assert.ok(ansicht(k, k.vertraege.rufer_thornfell).schritte.some(x => x.id === 'heim_lied'), 'die Liedzeile deckt den Lied-Heimweg auf')
  heim(c); const s = falten(c); assert.equal(s.gold, 600); assert.equal(s.wesen[RIESE].ende, null)
})

test('Weg „Lied“ nach Spähgang: erst ohne Band in die Pines, dann zum Schrein, dann mit Band zurück – zählt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'reise', nach: SCHREIN }, { t: 'reise', nach: PINES }])
  assert.equal(eva(c).schritte.leise.erfuellt, true); heim(c); assert.equal(falten(c).gold, 600)
})

test('Weg „Vertrieben“: Der Rufer flieht aus dem Engine-Kampf, Wim heim: 560', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'geflohen', von: 'pc' }]); heim(c)
  assert.equal(falten(c).gold, 560)
})

test('Teilstufe: Wim fällt im Kampf, Heddas Jagdmarke zahlt 240/2250 (Siegel NUR TEILSTUFE, dann TEILSTUFE; der verdeckte Lied-Heimweg ist „nicht mehr erreichbar“, R26)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'stirbt', id: WIM }])
  let s = falten(c); assert.equal(eva(c).unmoeglich, true, 'auch der Lied-Weg ist verbaut, obwohl Alaric das Lied noch nicht kennt')
  assert.equal(eva(c).schritte.heim_lied.warum, 'nicht mehr erreichbar', 'neutral: der Text des verdeckten Schritts bleibt verborgen')
  assert.equal(ansicht(s, s.vertraege.rufer_thornfell).siegel, 'NUR TEILSTUFE', 'die Marke liegt noch bei Wim')
  spielzug(c, [{ t: 'gibt', id: 'q.rufer_thornfell.marke', an: 'pc' }]); s = falten(c)
  assert.equal(ansicht(s, s.vertraege.rufer_thornfell).siegel, 'TEILSTUFE')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }])
  s = falten(c); assert.equal(s.gold, 240); assert.equal(s.xp, 2250); assert.equal(s.dinge['q.rufer_thornfell.marke'].halter, 'gilde')
})

test('Fassung bau: Die Pines zeigen nur den Rufer und die Spur, Hedda erscheint erst im Bau; Lied-Weg 600', () => {
  const c = start('bau'); spielzug(c, [{ t: 'reise', nach: SCHREIN }, { t: 'reise', nach: PINES }])
  let s = falten(c); assert.ok(s.wesen[RIESE]); assert.equal(s.wesen[HEDDA], undefined)
  assert.equal(auswerten(s, s.vertraege.rufer_thornfell).schritte.leise.erfuellt, false, 'in Fassung bau zählt das Band erst am Bau')
  assert.ok(ansicht(s, s.vertraege.rufer_thornfell).schritte.some(x => x.id === 'bau'), 'der Bau ist jetzt auf der Karte')
  spielzug(c, [{ t: 'reise', nach: BAU }]); s = falten(c); assert.equal(s.wesen[HEDDA].name, 'Hedda Crane')
  heim(c, HEDDA); assert.equal(falten(c).gold, 600)
})

test('Fassung bau: ohne Lied, Rufer vertrieben, Hedda heim: 560; jede Fassung ist lösbar', () => {
  const c = start('bau'); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'geflohen', von: 'pc' }, { t: 'reise', nach: BAU }]); heim(c, HEDDA)
  assert.equal(falten(c).gold, 560)
})

test('Paarvertrag: Rettung und Kopfgeld zahlen getrennt (480 + 450), eigene Perf-Schlüssel, der Rufer steht nur einmal auf der Bühne', () => {
  const c = start('wim', true)
  spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'getoetet', von: 'pc' }])
  let s = falten(c)
  // Ein Wesen, beide Verträge lesen es: Zeigen beide den Rufer im selben Zug, entsteht er genau einmal, ohne id_vergeben (Kern v2.2 R27).
  assert.equal(Object.keys(s.wesen).filter(id => id === RIESE).length, 1)
  assert.ok(!s.abgelehnt.some(x => x.t === 'wesen'), 'keine zweite Anlage im Protokoll')
  assert.equal(s.wesen[RIESE].ende.wie, 'getoetet'); assert.equal(eva(c, KG).bereit, true)
  assert.equal(eva(c).verbaut.vertrieben, true, 'getötet ist nicht vertrieben')
  heim(c); spielzug(c, [{ t: 'abgabe', id: KG }, { t: 'abgabe', id: KG }, { t: 'abgabe', id: 'rufer_thornfell' }])
  s = falten(c)
  assert.equal(s.gold, 480 + 450); assert.equal(s.xp, 4500 + 2700); assert.equal(s.auszahlungen, 2)
  assert.deepEqual([...s.perfBezahlt].sort(), [`ausgang:${RIESE}`, `geleit:${WIM}`])
})

test('Paarvertrag: Ein vertriebener Rufer erfüllt die Rettung (560), das Kopfgeld wird unerfüllbar', () => {
  const c = start('wim', true); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'geflohen', von: 'pc' }])
  const s = falten(c); assert.equal(ansicht(s, s.vertraege[KG]).siegel, 'UNERFÜLLBAR')
  heim(c); assert.equal(falten(c).gold, 560)
})

test('Fehler: erzählte Rettung und erzählter zweiter Wim binden nicht; ein erzähltes Liedband ersetzt das echte nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }])
  antwort(c, [{ t: 'wesen', id: 'npc.wim', name: 'Wim Crane' }, { t: 'wesen', id: WIM, name: 'Wim' }, { t: 'behauptung', text: 'Wim ist in Sicherheit.' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.wim', an: true }, { t: 'reise', nach: ROOKERY }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }])
  let s = falten(c); assert.equal(s.gold, 0); assert.ok(s.abgelehnt.some(x => x.warum === 'reservierte_identitaet'))
  const d = start(); spielzug(d, [{ t: 'ding', id: 'kauf.liedband', name: 'ein Band vom Markt', halter: 'pc' }, { t: 'reise', nach: PINES }])
  assert.equal(eva(d).schritte.leise.erfuellt, false, 'Ersatzstück bindet nicht')
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück, erneutes Erreichen erzeugt dieselbe ID', () => {
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: PINES }]); antwort(c, [], 'A')
  wische(c, [{ t: 'behauptung', text: 'Die Fichte ist leer, Wim ist tot.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen[WIM].lebt, true)
  bearbeite(c, i, [{ t: 'reise', nach: 'dusk-02d' }]); assert.equal(falten(c).wesen[WIM], undefined)
  spielzug(c, [{ t: 'reise', nach: PINES }]); assert.equal(falten(c).wesen[WIM].name, 'Wim Crane')
})

test('Fehler: Fremde erschlagen den Rufer – Kopfgeld und „Vertrieben“ sind verbaut, das Heimbringen zahlt weiter', () => {
  const c = start('wim', true); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'ende', id: RIESE, wie: 'getoetet', von: 'fremd' }])
  assert.equal(eva(c, KG).unmoeglich, true); assert.equal(eva(c).verbaut.vertrieben, true)
  heim(c); assert.equal(falten(c).gold, 480)
})

test('Fehler: Abgabe in der Rookery (keine Halle) wird abgelehnt; zurückgelassener Wim zählt nicht; doppelte Abgabe zahlt einmal', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'reise', nach: ROOKERY }])
  assert.equal(eva(c).schritte.heim.erfuellt, false, 'Wim folgt ihm nicht')
  spielzug(c, [{ t: 'reise', nach: PINES }, { t: 'folgt', id: WIM, an: true }, { t: 'reise', nach: ROOKERY }, { t: 'abgabe', id: 'rufer_thornfell' }])
  assert.ok(falten(c).abgelehnt.some(x => x.warum === 'keine_halle'))
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'rufer_thornfell' }, { t: 'abgabe', id: 'rufer_thornfell' }])
  const s = falten(c); assert.equal(s.gold, 480); assert.equal(s.auszahlungen, 1)
})
