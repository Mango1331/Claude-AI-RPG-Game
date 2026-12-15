// Red Team „Thornfell und Long Fen“ · Angriffe auf „Die alte Bärin an der Kiesweide“ (Luchslinie, Folge).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { planeBrett, ebenenStart } from '../brett/planer.mjs'
import { ladeBibliothek } from '../brett/simulation.mjs'
import { meta, vertrag } from './luchslinie_folge.mjs'
import { vertrag as jagdhaus } from './luchslinie_jagdhaus.mjs'
import { vertrag as schaefer } from './luchslinie_schaefer.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const atlas = new Map([...welt.siedlungen, ...welt.orte, ...welt.gebiete, ...welt.dungeons, ...welt.landschaften].map(x => [x.id, x]))
const bib = await ladeBibliothek()
const H = meta.halle, WEIDE = 'ort.dusk-02c.kiesweide', HEIDE = 'dusk.cairn-hollow', TRIEB = 'ort.dusk-02a.neuer-trieb'
const TOBIN = 'q.luchslinie.tobin', BAERIN = 'q.luchslinie_folge.baerin', LUCHSIN = 'q.luchslinie_jagdhaus.luchsin', JH = 'luchslinie_jagdhaus'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[meta.id]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const abgabe = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
// Wie oft hängt der Planer die Folge in Waywain aus (Tage 2–5, mehrere Kampagnen), nachdem `vorher` gespielt wurde?
const folgeAushaenge = vorher => {
  let n = 0
  for (let i = 0; i < 10; i++) {
    const c = chat({ hier: H, hallen: [H], minute: 540, ebenen: ebenenStart() }); vorher(c)
    for (let tag = 2; tag <= 5; tag++) if (planeBrett({ welt, bib, kampagne: { saat: `folge-${i}` }, halle: H, tag, s: falten(c) }).neu.some(q => q.id === meta.id)) { n++; break }
  }
  return n
}

test('Angriff Voraussetzung: Der Planer hängt die Bärin nur nach einem Jagdhaus-Vollweg aus – nie nach der Schäfer-Seite, nie nach „Blut am Kamm“, nie vor der Abgabe (gehalten)', () => {
  const jh = (c, extra = []) => spielzug(c, [{ t: 'aushang', v: jagdhaus() }, { t: 'annahme', id: JH }, { t: 'reise', nach: TRIEB }, ...extra,
    { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE }, { t: 'reise', nach: H }])
  assert.ok(folgeAushaenge(c => { jh(c); spielzug(c, [{ t: 'abgabe', id: JH }]) }) > 0, 'nach „geschont“ erscheint sie')
  assert.ok(folgeAushaenge(c => { jh(c, [{ t: 'ende', id: LUCHSIN, wie: 'geflohen', von: 'pc' }]); spielzug(c, [{ t: 'abgabe', id: JH }]) }) > 0, 'nach „vergrämt“ auch')
  assert.equal(folgeAushaenge(c => jh(c)), 0, 'umgelenkt, aber nicht abgegeben')
  assert.equal(folgeAushaenge(c => { jh(c, [{ t: 'ende', id: LUCHSIN, wie: 'getoetet', von: 'pc' }]); spielzug(c, [{ t: 'abgabe', id: JH }]) }), 0, 'Teilstufe öffnet nichts')
  assert.equal(folgeAushaenge(c => spielzug(c, [{ t: 'aushang', v: schaefer() }, { t: 'annahme', id: 'luchslinie_schaefer' }, { t: 'reise', nach: TRIEB },
    ...['a', 'b'].flatMap(id => [{ t: 'wesen', id, familie: 'feline', gebiet: 'dusk-02a', stufe: 5 }, { t: 'ende', id, wie: 'getoetet', von: 'pc' }]),
    { t: 'reise', nach: H }, { t: 'abgabe', id: 'luchslinie_schaefer' }])), 0, 'nach der Schäfer-Seite gibt es keine Bärin')
})

test('Angriff Doppelter Lohn: Bärin vertrieben und Herde umgestellt zahlt einen Weg; doppelte Abgabe zahlt einmal; eine Bärenjagd im Tumbled Grey zählt die Bühnenbärin nicht (gehalten)', () => {
  const jagd = { id: 'baerenjagd', titel: 'Bär im Tumbled Grey', halle: H, art: 'jagd', stufe: 6, typ: 'standard',
    schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'bear', gebiet: 'dusk-02c', n: 1, wie: ['getoetet', 'geflohen'], text: 'Einen Bären stellen' }],
    wege: [{ id: 'voll', name: 'Gestellt', braucht: ['jagd'], gold: 120, xp: 900 }] }
  const c = start(); spielzug(c, [{ t: 'aushang', v: jagd }, { t: 'annahme', id: 'baerenjagd' }, { t: 'reise', nach: WEIDE }, { t: 'ende', id: BAERIN, wie: 'geflohen', von: 'pc' },
    { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }])
  assert.equal(auswerten(falten(c), falten(c).vertraege.baerenjagd).schritte.jagd.warum, '0/1')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: 'baerenjagd' }])
  const s = falten(c); assert.equal(s.gold, 170); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'vertrieben')
})

test('Angriff Reihenfolge: Die Heide vor der Annahme (Tobin noch aus der Kette im Gefolge) zählt nicht; vor der Kiesweide zählt sie auch nach der Annahme nicht, erst wenn die Kiesweide sie zeigt (gehalten; v2.2 R26)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: jagdhaus() }, { t: 'annahme', id: JH }, { t: 'reise', nach: TRIEB }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE },
    { t: 'reise', nach: H }, { t: 'abgabe', id: JH }, { t: 'reise', nach: HEIDE }, { t: 'reise', nach: H }])
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }])
  assert.equal(eva(c).schritte.heide.erfuellt, false, 'vor der Annahme geschehen')
  spielzug(c, [{ t: 'reise', nach: HEIDE }]); assert.equal(eva(c).schritte.heide.erfuellt, false)
  assert.equal(eva(c).schritte.heide.warum, 'noch nicht aufgedeckt', 'wer die Orts-ID kennt, überspringt die Kiesweide nicht')
  spielzug(c, [{ t: 'reise', nach: WEIDE }]); assert.equal(eva(c).bereit, false, 'die frühe Heide rastet nicht nachträglich ein')
  spielzug(c, [{ t: 'reise', nach: HEIDE }]); assert.equal(eva(c).weg.id, 'umgestellt', 'nach der Kiesweide zählt die Heide (Ordnung: kein Softlock)')
  abgabe(c); const s = falten(c); assert.equal(s.gold, 110 + 140); assert.ok(!s.abgelehnt.some(x => x.t === 'wesen'), 'Tobin wird nicht noch einmal geschaffen')
})

test('Angriff Fremde: Fremde vertreiben die Bärin – Vertreiben und Erlegen verbaut, kein TABU-Bruch am Umstellen, Umstellen zahlt 140 (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'ende', id: BAERIN, wie: 'geflohen', von: 'fremd' }])
  const e = eva(c); assert.deepEqual(e.verbaut, { vertrieben: true, umgestellt: false, erlegt: true }); assert.match(e.schritte.vertrieben.warum, /von anderen/)
  spielzug(c, [{ t: 'ende', id: BAERIN, wie: 'getoetet', von: 'pc' }]); assert.ok(abgelehnt(c).includes('schon_beendet'))
  spielzug(c, [{ t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }]); abgabe(c); assert.equal(falten(c).gold, 140)
})

test('Angriff Lohn ohne Tat: reservierte Bärin aus der Antwort abgelehnt; erzählte Ankunft an der Heide zählt nie (auch nicht vor dem Swipe), Behauptung zahlt nichts (gehalten; v2.2 R18)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'folgt', id: TOBIN, an: true }])
  antwort(c, [{ t: 'wesen', id: 'q.luchslinie_folge.baerin2', name: 'Die alte Bärin', familie: 'bear' }, { t: 'reise', nach: HEIDE }], 'Sie treiben die Herde zur Heide.')
  assert.equal(eva(c).schritte.heide.erfuellt, false, 'eine erzählte Ankunft nimmt Tobin nicht mit')
  wische(c, [{ t: 'behauptung', text: 'Die Bärin zieht für immer in den Wolf Steam.' }], 'Die Bärin trollt sich.')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(neuLaden(c)); assert.equal(s.gold, 0); assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_bereit'))
  assert.equal(s.wesen['q.luchslinie_folge.baerin2'], undefined); assert.equal(s.wesen[BAERIN].ende, null)
})

test('Angriff Unfaire Sackgasse: Herde auf der Heide, Tobin folgt weiter und fällt auf dem Heimweg – der gewaltfreie Weg bleibt erfüllt (gehalten; Leben bei der Ankunft)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }])
  assert.equal(eva(c).weg?.id, 'umgestellt')
  spielzug(c, [{ t: 'reise', nach: 'dusk-02a' }, { t: 'stirbt', id: TOBIN }]); abgabe(c)
  assert.equal(falten(c).gold, 140)
})

test('Angriff Kanon: Atlasorte echt, Bärin ist Anker auf L6 in Gefahr 3, Tobin kein Ziel, kein Countdown, „ohne Eingreifen“ ohne Schaden, Siegel mit Grund, Zeit verschlimmert nichts (gehalten)', () => {
  for (const o of meta.orte) {
    if (o.quelle === 'atlas') { const a = atlas.get(o.id); assert.ok(a, o.id); assert.ok(o.name.startsWith(a.name), `${o.id}: ${o.name}`) }
    else { const m = /^ort\.([a-z]+-\d+[a-z])\.[a-z0-9-]+$/.exec(o.id); assert.ok(m && atlas.get(m[1]), o.id) }
  }
  assert.equal(atlas.get(HEIDE).gebiet, 'dusk-02c'); assert.equal(atlas.get(meta.gebiet).gefahr, 3); assert.ok(meta.stufe >= 4 && meta.stufe <= 11)
  const schafft = vertrag().buehne.flatMap(b => b.schafft)
  assert.ok(welt.monster.some(m => m.id === schafft.find(x => x.id === BAERIN).familie)); assert.equal(schafft.find(x => x.id === TOBIN).rolle, 'schuetzling')
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)|Uhr\b/)
  assert.match(meta.ohneEingreifen, /niemand kommt dadurch zu Schaden/); assert.equal(meta.kanon.length, 0); assert.ok(vertrag.length === 0)
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'zeit', minute: 40 * 1440 }])
  let s = falten(c); assert.equal(s.wesen[BAERIN].stufe, 6); assert.equal(s.wesen[TOBIN].lebt, true); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'OFFEN')
  spielzug(c, [{ t: 'stirbt', id: TOBIN }, { t: 'ende', id: BAERIN, wie: 'getoetet', von: 'fremd' }])
  s = falten(c); const a = ansicht(s, s.vertraege[meta.id])
  assert.equal(a.siegel, 'UNERFÜLLBAR'); assert.ok(a.schritte.filter(x => x.unmoeglich).every(x => x.warum), 'jeder verbaute Schritt nennt seinen Grund')
})

test('Angriff Wortbruch (v2.2 R22): Die Bärin flieht in den Wolf Steam (BEREIT, 170), Alaric setzt nach und erlegt sie doch – „nach dem Abzug getötet“: weder Vertreiben noch Erlegen zahlt, das Umstellen verbietet das Tabu (gehalten; Standard: Wortbruch zahlt nicht)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'ende', id: BAERIN, wie: 'geflohen', von: 'pc' }])
  assert.equal(eva(c).weg.id, 'vertrieben')
  spielzug(c, [{ t: 'ende', id: BAERIN, wie: 'getoetet', von: 'pc' }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }])
  const e = eva(c); assert.deepEqual(e.verbaut, { vertrieben: true, umgestellt: true, erlegt: true })
  assert.match(e.schritte.vertrieben.warum, /nach dem Abzug getötet/); assert.match(e.schritte.erlegt.warum, /nach dem Abzug getötet/)
  assert.equal(e.schritte.heide.erfuellt, true, 'die Herde steht trotzdem auf der Heide')
  const s = falten(c); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'UNERFÜLLBAR')
  abgabe(c); assert.equal(falten(c).gold, 0)
})

test('Angriff Ferne (v2.2 R19): die Bärin von der Heide aus vertreiben, Tobin aus Waywain rufen – nicht_vor_ort; an der Kiesweide geht beides (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'reise', nach: HEIDE }, { t: 'ende', id: BAERIN, wie: 'geflohen', von: 'pc' },
    { t: 'reise', nach: H }, { t: 'folgt', id: TOBIN, an: true }])
  let s = falten(c); assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort'])
  assert.equal(s.wesen[BAERIN].ende, null); assert.equal(s.wesen[BAERIN].ort, WEIDE); assert.equal(s.wesen[TOBIN].ort, WEIDE)
  spielzug(c, [{ t: 'reise', nach: WEIDE }, { t: 'ende', id: BAERIN, wie: 'geflohen', von: 'pc' }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: HEIDE }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort']); abgabe(c); assert.equal(falten(c).gold, 170)
})

test('Angriff Gemeinsame Identität über die Kette (v2.2 R19 × R27): Tobin bleibt nach dem Jagdhaus in Waywain zurück; der Folge-Auftritt erzählt ihn an der Kiesweide, die Engine führt ihn weiter in Waywain – „folgt“ an der Kiesweide ist nicht_vor_ort',
  { todo: 'Kernbefund S2-K7 (Kern v2.2 R19/R27): Ein Auftritt setzt ein vorhandenes Ding an den verlangten Halter (R27), ein vorhandenes Bühnenwesen aber nicht an seinen Ort: b.ort bleibt, wo die Vorgeschichte es ließ. Bei gemeinsamen Bühnen-IDs einer Lage (q.luchslinie.tobin) laufen Erzählung („Auf der Kiesweide … Tobin sagt …“) und Engine-Ort auseinander; folgt an der Kiesweide wird abgelehnt, Alaric muss Tobin in Waywain holen. Kein Geldfehler, kein Softlock, aber ein stiller Umweg und ein Widerspruch zum Bühnenfakt. Richtig: Ein Auftritt, der ein lebendes, nicht im Gefolge reisendes Bühnenwesen erneut nennt, setzt es an den Auftrittsort (mit Verlaufseintrag, wie bei Dingen); Wesen im Gefolge bleiben bei Alaric.' }, () => {
    const c = chat({ hier: H, hallen: [H] })
    spielzug(c, [{ t: 'aushang', v: jagdhaus() }, { t: 'annahme', id: JH }, { t: 'reise', nach: TRIEB }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE },
      { t: 'reise', nach: H }, { t: 'abgabe', id: JH }, { t: 'folgt', id: TOBIN, an: false }])
    spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }, { t: 'reise', nach: WEIDE }, { t: 'folgt', id: TOBIN, an: true }])
    const s = falten(c)
    assert.equal(s.wesen[TOBIN].ort, WEIDE, 'Tobin steht dort, wo der Auftritt ihn nennt')
    assert.ok(!s.abgelehnt.some(x => x.warum === 'nicht_vor_ort'))
  })
