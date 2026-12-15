// Red Team „Valedorn“ · Angriffe auf „Die Glocke unter dem Vigil Field“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { fassungFuer } from '../brett/planer.mjs'
import { meta, vertrag } from './glocke_vigil.mjs'
import { vertrag as bellVertrag, staette as bellStaette } from './zwei_fluten_bellwater.mjs'

const H = meta.halle, FELD = 'vale.vigil-field', KREUZ = 'vale.grey-cross', DUSK = 'ort.vale-09c.dusk-bell', ID = 'glocke_vigil'
const Q = 'q.glocke_vigil', GLOCKE = `${Q}.glocke`, WIDO = `${Q}.wido`, RING = `${Q}.ring`, ANSELM = `${Q}.anselm`, CORVIN = `${Q}.corvin`
const BID = 'zwei_fluten_bellwater', BQ = `q.${BID}`
const start = (f = 'glocke', extra = []) => {
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(f) }, ...extra, { t: 'annahme', id: ID }]); return c
}
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const zerschlage = (von = 'pc') => [1, 2, 3].map(i => ({ t: 'ende', id: `${Q}.gerippe${i}`, wie: 'getoetet', von }))
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const glockeZurueck = c => {
  spielzug(c, [{ t: 'reise', nach: FELD }]); spielzug(c, [{ t: 'reise', nach: KREUZ }])
  spielzug(c, [{ t: 'gibt', id: GLOCKE, an: 'pc' }, { t: 'reise', nach: FELD }, { t: 'gibt', id: GLOCKE, an: FELD }])
}
const ringZuDusk = c => spielzug(c, [{ t: 'reise', nach: FELD }, { t: 'gibt', id: RING, an: 'pc' }, { t: 'reise', nach: DUSK }])
const skelettjagd = { id: 'skelettjagd', titel: 'Gerippe in Bell Vale', halle: H, art: 'jagd', stufe: 6, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'skeleton', gebiet: 'vale-09c', n: 3, text: '3 Gerippe zerschlagen' }],
  wege: [{ id: 'voll', name: 'Gerippe zerschlagen', braucht: ['jagd'], gold: 150, xp: 900 }] }

test('Angriff Lohn trotz Untat (Knappe): Bruder Anselm erschlagen und den Ring seiner Leiche „übergeben“ → kein Ursachenlohn mehr (vorher 170 G; behoben, Regel 7 und Tabu)', () => {
  // Kern v2.1 Regel 7: Einem Toten gibt niemand etwas (`empfaenger_tot`); der Ring bleibt in Alarics Hand.
  const c = start('knappe'); ringZuDusk(c)
  spielzug(c, [{ t: 'ende', id: ANSELM, wie: 'getoetet', von: 'pc' }, { t: 'gibt', id: RING, an: ANSELM }])
  assert.ok(abgelehnt(c).includes('empfaenger_tot')); assert.equal(falten(c).dinge[RING].halter, 'pc')
  let e = eva(c); assert.equal(e.schritte.ursache.erfuellt, false); assert.equal(e.verbaut.ursache, true, 'das Tabu verbaut den Weg'); assert.equal(e.bereit, false)
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  // Wie beim erschlagenen Pilger bleibt nur das Symptom: Die Gerippe zahlen die Teilstufe von selbst.
  spielzug(c, [{ t: 'reise', nach: FELD }, ...zerschlage()]); heim(c)
  let s = falten(c); assert.equal(s.gold, 85); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  // Erst übergeben, dann den Bruder erschlagen: Die Übergabe stand, das Tabu greift trotzdem.
  const d = start('knappe'); ringZuDusk(d); spielzug(d, [{ t: 'gibt', id: RING, an: ANSELM }, { t: 'ende', id: ANSELM, wie: 'getoetet', von: 'pc' }])
  e = eva(d); assert.equal(e.schritte.ursache.erfuellt, true); assert.equal(e.verbaut.ursache, true); heim(d); assert.equal(falten(d).gold, 0)
  for (const f of meta.fassungen) assert.equal(vertrag(f).wege[0].tabu.length, 1, `${f}: genau ein Mensch, an dem kein Blut kleben darf`)
})

test('Angriff Empfänger tot: Bruder Anselm stirbt ohne Alarics Zutun, Alaric legt den Ring zum Toten → abgelehnt, der Knappe gilt nicht als bestattet (behoben im Kern v2.1, Regel 7)', () => {
  const c = start('knappe'); ringZuDusk(c)
  spielzug(c, [{ t: 'stirbt', id: ANSELM }, { t: 'gibt', id: RING, an: ANSELM }])
  assert.ok(abgelehnt(c).includes('empfaenger_tot')); assert.equal(falten(c).dinge[RING].halter, 'pc')
  assert.equal(eva(c).schritte.ursache.erfuellt, false, 'ein Toter nimmt nichts mehr an')
  // Kein Tabu (fremder Tod): Die Gerippe zahlen auf Wunsch die Teilstufe.
  spielzug(c, [{ t: 'reise', nach: FELD }, ...zerschlage()]); heim(c, { teil: true }); assert.equal(falten(c).gold, 85)
})

test('Angriff Empfänger tot, Anzeige: Nach Anselms Tod kann der Ring niemanden mehr erreichen → der Ursachenweg ist unmöglich, die Karte zeigt NUR TEILSTUFE, die Gerippe zahlen von selbst (vorher OFFEN, Teil nur auf Wunsch; behoben im Kern v2.2, R28)', () => {
  const c = start('knappe'); ringZuDusk(c); spielzug(c, [{ t: 'stirbt', id: ANSELM }])
  const e = eva(c); assert.equal(e.schritte.ursache.unmoeglich, true, 'ein toter Empfänger nimmt nichts mehr an'); assert.match(e.schritte.ursache.warum, /Empfänger tot/)
  assert.equal(e.verbaut.ursache, true); let s = falten(c); assert.equal(ansicht(s, s.vertraege[ID]).siegel, 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'reise', nach: FELD }, ...zerschlage()]); heim(c)
  s = falten(c); assert.equal(s.gold, 85, 'ohne Wunsch: die Ursache ist nicht mehr erreichbar'); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  // Gegenprobe: Hält Anselm den Ring schon, als er stirbt, ist der Knappe bestattet.
  const d = start('knappe'); ringZuDusk(d); spielzug(d, [{ t: 'gibt', id: RING, an: ANSELM }, { t: 'stirbt', id: ANSELM }]); heim(d); assert.equal(falten(d).gold, 170)
})

test('Angriff Fernablage: Alaric „hängt“ die Glocke am Grey Cross ins Joch auf dem Vigil Field → abgelehnt; erst vor Ort zählt sie (behoben im Kern v2.1, Regel 7)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FELD }])
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'gibt', id: GLOCKE, an: FELD }])
  assert.ok(abgelehnt(c).includes('nicht_in_der_hand'), 'aus Widos Hand legt Alaric nichts ab')
  spielzug(c, [{ t: 'gibt', id: GLOCKE, an: 'pc' }, { t: 'gibt', id: GLOCKE, an: FELD }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort')); assert.equal(falten(c).hier, KREUZ); assert.equal(falten(c).dinge[GLOCKE].halter, 'pc')
  assert.equal(eva(c).schritte.ursache.erfuellt, false, 'ablegen kann Alaric nur, wo er steht')
  heim(c); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: FELD }, { t: 'gibt', id: GLOCKE, an: FELD }]); heim(c); assert.equal(falten(c).gold, 170)
})

test('Angriff Ding eines anderen Vertrags: Totenglocke der Bellwater Crypt und Merrits Ersatzglocke im Joch binden nicht; die echte Glocke danach zahlt (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H], ebenen: bellStaette() })
  spielzug(c, [{ t: 'aushang', v: vertrag('glocke') }, { t: 'aushang', v: bellVertrag() }, { t: 'annahme', id: ID }, { t: 'annahme', id: BID }])
  spielzug(c, [{ t: 'reise', nach: FELD }]); spielzug(c, [{ t: 'reise', nach: 'ort.vale-09c.laeutstein' }]); spielzug(c, [{ t: 'reise', nach: 'vale.bellwater-crypt' }])
  spielzug(c, [{ t: 'gibt', id: `${BQ}.totenglocke`, an: 'pc' }, { t: 'gibt', id: `${BQ}.ersatzglocke`, an: 'pc' }, { t: 'reise', nach: FELD },
    { t: 'gibt', id: `${BQ}.totenglocke`, an: FELD }, { t: 'gibt', id: `${BQ}.ersatzglocke`, an: FELD }])
  const e = eva(c); assert.equal(e.schritte.ursache.erfuellt, false); assert.match(e.schritte.ursache.warum, /noch nicht gefunden/)
  heim(c); assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'gibt', id: GLOCKE, an: 'pc' }, { t: 'reise', nach: FELD }, { t: 'gibt', id: GLOCKE, an: FELD }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 170); assert.equal(s.vertraege[BID].status, 'aktiv', 'der andere Vertrag bleibt unberührt')
})

test('Angriff Doppelter Lohn: Zerschlagene Knappengerippe zählen für keine Skelettjagd; Teil gewünscht bei bereitem Ursachenweg zahlt den Ursachenweg; zweite Abgabe, Swipe und Reload (gehalten)', () => {
  const c = start('glocke', [{ t: 'aushang', v: skelettjagd }, { t: 'annahme', id: 'skelettjagd' }])
  glockeZurueck(c); spielzug(c, zerschlage())
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'skelettjagd' }, { t: 'abgabe', id: ID, teil: true }, { t: 'abgabe', id: ID }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Brede zahlt für die Gerippe noch einmal.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 170); assert.equal(s.xp, 900); assert.equal(s.auszahlungen, 1)
  assert.equal(s.vertraege[ID].ergebnis.stufe, 'ursache')
  assert.equal(auswerten(s, s.vertraege.skelettjagd).schritte.jagd.warum, '0/3', 'Bühnenwesen mit q.-ID gehören zu keiner Population')
})

test('Angriff Revision: erzählte Ankunft am Grey Cross ruft keinen Pilger, weder vor noch nach dem Swipe (R18); Edit nach dem Feldauftritt würfelt die Fassung nicht neu; jede Fassung ist erreichbar (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FELD }])
  antwort(c, [{ t: 'reise', nach: KREUZ }], 'Er folgt den Fußspuren bis zum Grey Cross.')
  // R18: Schon vor dem Swipe ruft die erzählte Ankunft niemanden, auch nicht im nächsten Spielerzug.
  spielzug(c, [], 'Ich spreche den Pilger an.'); assert.equal(falten(c).wesen[WIDO], undefined); assert.equal(eva(c).schritte.kreuz.erfuellt, false)
  antwort(c, [{ t: 'reise', nach: KREUZ }], 'Er folgt den Fußspuren bis zum Grey Cross.')
  wische(c, [], 'Der Nebel hält ihn auf dem Feld fest.'); spielzug(c, [], 'Ich sehe mich um.')
  assert.equal(falten(c).wesen[WIDO], undefined); assert.equal(falten(c).dinge[GLOCKE], undefined)
  const d = start('magier'); const i = spielzug(d, [{ t: 'reise', nach: FELD }])
  const vorher = falten(d).vertraege[ID].gezeigt.feld.fakt
  bearbeite(d, i, [{ t: 'reise', nach: FELD }, { t: 'ende', id: CORVIN, wie: 'ergeben', von: 'pc' }])
  const s = falten(d); assert.equal(s.vertraege[ID].gezeigt.feld.fakt, vorher); assert.match(vorher, /Corvin Lisk/); assert.equal(s.wesen[CORVIN].ende.wie, 'ergeben')
  assert.equal(fassungFuer({ saat: 'kampagne-7' }, meta), fassungFuer({ saat: 'kampagne-7' }, meta))
  assert.deepEqual([...new Set(Array.from({ length: 96 }, (_, k) => fassungFuer({ saat: `k${k}` }, meta)))].sort(), [...meta.fassungen].sort())
})

test('Angriff Reihenfolge: Vigil Field vor der Annahme ruft niemanden; der Grey Cross vor dem Feld ruft keinen Pilger, erst nach dem Feld (Regel 10: verdeckte Schritte zählen ab ihrer Aufdeckung; gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'reise', nach: FELD }, { t: 'annahme', id: ID }])
  assert.equal(Object.keys(falten(c).wesen).length, 0); assert.equal(eva(c).schritte.feld.erfuellt, false)
  // Wer die Orts-ID des Grey Cross kennt, überspringt die Spur nicht: Ohne das Feld steht dort niemand.
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'gibt', id: GLOCKE, an: 'pc' }])
  assert.equal(falten(c).wesen[WIDO], undefined); assert.ok(abgelehnt(c).includes('kein_engine_ding'))
  assert.equal(eva(c).schritte.kreuz.warum, 'noch nicht aufgedeckt'); heim(c)
  assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: FELD }]); assert.equal(falten(c).wesen[WIDO], undefined, 'das Feld deckt den Grey Cross auf, ruft Wido aber noch nicht')
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'gibt', id: GLOCKE, an: 'pc' }, { t: 'reise', nach: FELD }, { t: 'gibt', id: GLOCKE, an: FELD }]); heim(c)
  assert.equal(falten(c).gold, 170)
})

test('Angriff Fremde: Andere erschlagen Wido → kein Tabu, die Glocke vom Toten zurück ins Joch zahlt; Fremde zerschlagen die Gerippe → nur die Teilstufe ist fort (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FELD }, ...zerschlage('fremd')])
  assert.equal(eva(c).schritte.g1.unmoeglich, true); assert.equal(eva(c).verbaut.ursache, false)
  spielzug(c, [{ t: 'reise', nach: KREUZ }, { t: 'ende', id: WIDO, wie: 'getoetet', von: 'fremd' }, { t: 'gibt', id: GLOCKE, an: 'pc' },
    { t: 'reise', nach: FELD }, { t: 'gibt', id: GLOCKE, an: FELD }])
  assert.equal(eva(c).bereit, true, 'nur Alarics eigene Hand verletzt das Tabu'); heim(c); assert.equal(falten(c).gold, 170)
})

test('Angriff Kanon: Corvin mit ENT-212-Eintrag, kein Mensch als Vertragsziel, Aushang ohne Countdown, Zeit verschlimmert nichts, keine Spielerskalierung (gehalten)', () => {
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-212') && /Corvin/.test(k)))
  for (const f of meta.fassungen) {
    const v = vertrag(f), menschen = v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.vorlage).map(x => x.id)
    assert.ok(!v.schritte.some(st => menschen.includes(st.ziel)), `${f}: kein Schritt verlangt den Ausgang eines Menschen`)
    assert.equal(v.stufe, meta.stufe)
  }
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|getötet|greifen an/)
  assert.ok(vertrag.length <= 1)
  const c = start('magier'); spielzug(c, [{ t: 'reise', nach: FELD }, { t: 'zeit', minute: 12 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[`${Q}.gerippe3`].stufe, 6); assert.equal(s.wesen[CORVIN].lebt, true)
  assert.equal(ansicht(s, s.vertraege[ID]).siegel, 'OFFEN')
})

test('Angriff Corvin (v2.2): Pfeife aus der Hand des Heckenmagiers, Kapitulation aus der Ferne, Ring aus der Mulde vom Schalter aus, Hinrichtung nach der Kapitulation → kein Ursachenlohn (R19, R20, R22; gehalten)', () => {
  const c = start('magier'); spielzug(c, [{ t: 'reise', nach: FELD }])
  // R20: Ein lebender Gegner ohne Ausgang gibt nichts her, weder gestohlen noch gekauft.
  spielzug(c, [{ t: 'gibt', id: `${Q}.pfeife`, an: 'pc' }]); assert.ok(abgelehnt(c).includes('geber_wehrt_sich')); assert.equal(falten(c).dinge[`${Q}.pfeife`].halter, CORVIN)
  // R19: Die Kapitulation entscheidet sich, wo Corvin steht, nicht am Schalter.
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'ende', id: CORVIN, wie: 'ergeben', von: 'pc' }]); assert.ok(abgelehnt(c).includes('nicht_vor_ort'))
  assert.equal(falten(c).wesen[CORVIN].ende, null); assert.equal(falten(c).wesen[CORVIN].ort, FELD)
  spielzug(c, [{ t: 'reise', nach: FELD }, { t: 'ende', id: CORVIN, wie: 'ergeben', von: 'pc' }, { t: 'gibt', id: `${Q}.pfeife`, an: 'pc' }])
  assert.equal(eva(c).bereit, true)
  // R22: Erschlägt Alaric den Ergebenen danach, ist das ein Wortbruch; er erfüllt das Tabu „Corvin getötet“.
  spielzug(c, [{ t: 'ende', id: CORVIN, wie: 'getoetet', von: 'pc' }])
  let e = eva(c); assert.equal(e.schritte.ursache.erfuellt, true); assert.equal(e.verbaut.ursache, true); assert.equal(e.bereit, false)
  let s = falten(c); assert.equal(ansicht(s, s.vertraege[ID]).siegel, 'NUR TEILSTUFE')
  spielzug(c, zerschlage()); heim(c); s = falten(c); assert.equal(s.gold, 85); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  // Stirbt der Gefangene durch fremde Hand, bleibt „ergeben“ sein Ausgang: kein Tabu, die Pfeife zahlt.
  const f = start('magier'); spielzug(f, [{ t: 'reise', nach: FELD }, { t: 'ende', id: CORVIN, wie: 'ergeben', von: 'pc' }, { t: 'gibt', id: `${Q}.pfeife`, an: 'pc' },
    { t: 'stirbt', id: CORVIN, von: 'fremd' }]); heim(f); assert.equal(falten(f).gold, 170)
  // R20: Was an einem Ort liegt, nimmt nur, wer dort steht (Ring in der Mulde).
  const k = start('knappe'); spielzug(k, [{ t: 'reise', nach: FELD }]); spielzug(k, [{ t: 'reise', nach: H }, { t: 'gibt', id: RING, an: 'pc' }])
  assert.ok(abgelehnt(k).includes('nicht_vor_ort')); assert.equal(falten(k).dinge[RING].halter, FELD)
  // R22 auch bei den Gerippen: zurückgetrieben und dann doch zerschlagen zählt nicht für die Teilstufe (Standard v2.2, kein Schritt mit wortbruch).
  const g = start(); spielzug(g, [{ t: 'reise', nach: FELD }, { t: 'ende', id: `${Q}.gerippe1`, wie: 'geflohen', von: 'pc' }, ...zerschlage()])
  const eg = eva(g); assert.equal(eg.schritte.g1.unmoeglich, true); assert.match(eg.schritte.g1.warum, /nach dem Abzug getötet/); assert.equal(eg.teilMoeglich, false)
})
