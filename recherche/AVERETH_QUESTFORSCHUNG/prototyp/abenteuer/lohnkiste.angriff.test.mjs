// Red Team „Duskreach Nord: Blackgate und Ashbridge“ · Angriffe auf „Die Lohnkiste vom Steinbruchpfad“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Befund außerhalb des Abenteuers.
// Stand Kern v2.1: Der Old Quarry ist ein verdeckter Schritt (Regel 10) und zählt erst nach der Spur in der Hütte; die Späherwege
// gehen deshalb über die Hütte (`spur`). Stand Kern v2.2: Nur Engine-Ankünfte zählen und rufen Auftritte (R18), Handlungen an Wesen und
// Dingen verlangen den Ort (R19, R20), eine Hinrichtung nach der Kapitulation ist ein Wortbruch und zahlt keinen Weg (R22).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, waehleSwipe, neuLaden, falten, auswerten } from '../kern/kern.mjs'
import { fassungFuer } from '../brett/planer.mjs'
import { lageStufe } from '../brett/lagen.mjs'
import { meta, vertrag } from './lohnkiste.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, HUETTE = 'dusk.quarrymens-hut', BRUCH = 'dusk.old-quarry', KISTE = 'q.lohnkiste.kiste', CADE = 'q.lohnkiste.cade'
const start = (fassung = 'spaeher', extra = []) => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, ...extra, { t: 'annahme', id: 'lohnkiste' }]); return c
}
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.lohnkiste) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const spaeher = (a = 'getoetet', b = 'geflohen') => [{ t: 'ende', id: 'q.lohnkiste.spaeher1', wie: a, von: 'pc' }, { t: 'ende', id: 'q.lohnkiste.spaeher2', wie: b, von: 'pc' }]
const cade = (wie, von = 'pc') => ({ t: 'ende', id: CADE, wie, von })
const nimm = { t: 'gibt', id: KISTE, an: 'pc' }
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'lohnkiste', ...x }])
const spur = [{ t: 'reise', nach: HUETTE }, { t: 'reise', nach: BRUCH }]
const goblinjagd = { id: 'goblinjagd', titel: 'Goblins in Mossback Rise', halle: H, art: 'jagd', stufe: 6, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'goblin', gebiet: 'dusk-04d', n: 2, minStufe: 4, text: '2 Goblins erlegen' }],
  wege: [{ id: 'voll', name: 'Goblins erlegt', braucht: ['jagd'], gold: 150, xp: 900 }] }

test('Angriff Doppelter Lohn: Die Späher zählen nicht zugleich für eine Goblinjagd in Mossback Rise (gehalten; Beschreibung korrigiert)', () => {
  const c = start('spaeher', [{ t: 'aushang', v: goblinjagd }, { t: 'annahme', id: 'goblinjagd' }])
  spielzug(c, [...spur, ...spaeher('getoetet', 'getoetet'), nimm])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'goblinjagd' }, { t: 'abgabe', id: 'lohnkiste' }])
  const s = falten(c)
  assert.equal(s.gold, 160, 'nur die Lohnkiste zahlt'); assert.equal(s.auszahlungen, 1)
  assert.equal(auswerten(s, s.vertraege.goblinjagd).schritte.jagd.warum, '0/2', 'Bühnenwesen mit q.-ID gehören zu keiner Population')
  assert.doesNotMatch(readFileSync(new URL('./lohnkiste.md', import.meta.url), 'utf8'), /zählt sie heute mit/, 'die Beschreibung behauptet nichts Falsches über den Kern')
})

test('Angriff Lohn ohne Tat: erzählter Fund und erzählte Übergabe der Kiste binden nicht; erzählte Späher zählen nicht', () => {
  const c = start(); spielzug(c, spur)
  antwort(c, [{ t: 'ding', id: KISTE, name: 'Lohnkiste', halter: 'pc' }, { t: 'gibt', id: KISTE, an: 'pc' },
    { t: 'wesen', id: 'npc.goblin.a', name: 'Goblin', familie: 'goblin', gebiet: 'dusk-04d', stufe: 6 },
    { t: 'behauptung', text: 'Alaric schultert die Kiste, die Späher liegen erschlagen im Kalk.' }])
  spielzug(c, [{ t: 'ende', id: 'npc.goblin.a', wie: 'getoetet', von: 'pc' }]); heim(c)
  const s = falten(c)
  assert.equal(s.gold, 0); assert.equal(s.dinge[KISTE].halter, BRUCH, 'die Kiste liegt weiter im Bruch')
  assert.deepEqual(abgelehnt(c).filter(w => w === 'nur_befehlsphase'), ['nur_befehlsphase', 'nur_befehlsphase'])
  assert.equal(eva(c).schritte.sp1.erfuellt, false); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Angriff Revision: erzählte Ankunft am Bruch ruft keinen Auftritt, weder weggeswipt noch gewählt (R18); erst die Engine-Reise ruft ihn', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HUETTE }])
  antwort(c, [{ t: 'reise', nach: BRUCH }], 'Er folgt den Fußspuren bis in den Bruch.')
  wische(c, [], 'Der Hang ist zu steil, er bleibt an der Hütte.')
  spielzug(c, [], 'Ich sehe mich um.')
  let s = falten(c); assert.equal(s.wesen['q.lohnkiste.spaeher1'], undefined); assert.equal(s.dinge[KISTE], undefined)
  // Früher (Einphasen-Regel) rief die gewählte Variante den Auftritt im nächsten Zug. Kern v2.2 (R18): Eine erzählte Reise wird nur
  // angezeigt; sie zählt für keinen Schritt und ruft niemanden, auch nicht als gewählte Variante.
  const d = start(); spielzug(d, [{ t: 'reise', nach: HUETTE }])
  antwort(d, [{ t: 'reise', nach: BRUCH }], 'A'); wische(d, [], 'B'); waehleSwipe(d, 0)
  spielzug(d, [], 'Ich sehe mich um.')
  s = falten(neuLaden(d)); assert.equal(s.wesen['q.lohnkiste.spaeher1'], undefined); assert.equal(s.dinge[KISTE], undefined); assert.equal(s.hier, HUETTE)
  assert.equal(eva(d).schritte.bruch.erfuellt, false)
  spielzug(d, [{ t: 'reise', nach: BRUCH }])
  s = falten(neuLaden(d)); assert.equal(s.wesen['q.lohnkiste.spaeher1'].quelle, 'engine'); assert.equal(s.dinge[KISTE].halter, BRUCH)
})

test('Angriff Reihenfolge: Hütte und Bruch vor der Annahme besucht zählen nicht und rufen niemanden; erst die Spur nach der Annahme (Regel 10)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag('spaeher') }, { t: 'reise', nach: HUETTE }, { t: 'reise', nach: BRUCH }, { t: 'reise', nach: H }, { t: 'annahme', id: 'lohnkiste' }])
  assert.equal(Object.keys(falten(c).wesen).length, 0); assert.equal(eva(c).schritte.bruch.erfuellt, false)
  spielzug(c, [{ t: 'abgabe', id: 'lohnkiste', teil: true }]); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  spielzug(c, [{ t: 'reise', nach: BRUCH }]); assert.equal(Object.keys(falten(c).wesen).length, 0, 'der Bruch ist ohne die Spur der Hütte noch verdeckt')
  spielzug(c, [...spur, ...spaeher(), nimm]); heim(c)
  assert.equal(falten(c).gold, 160)
})

test('Angriff Söldner: Cade folgt ohne Kapitulation → kein Lohn; ergibt er sich und stirbt unterwegs, bleibt nur „Pfad sicher“', () => {
  const a = start('soeldner'); spielzug(a, [{ t: 'reise', nach: HUETTE }, { t: 'folgt', id: CADE, an: true }, nimm]); heim(a)
  assert.equal(falten(a).gold, 0, 'ohne Kapitulation und ohne Bezwingen zahlt kein Weg'); assert.ok(abgelehnt(a).includes('nicht_bereit'))
  assert.equal(eva(a).bereit, false)
  const b = start('soeldner'); spielzug(b, [{ t: 'reise', nach: HUETTE }, cade('ergeben'), { t: 'folgt', id: CADE, an: true }, nimm, { t: 'stirbt', id: CADE }]); heim(b)
  const s = falten(b); assert.equal(s.gold, 160); assert.equal(s.vertraege.lohnkiste.ergebnis.stufe, 'pfad')
})

test('Angriff Fremde: Cades eigene Leute erschlagen ihn → beide Vollwege verbaut, die Kiste zahlt die Teilstufe ohne Extrawunsch', () => {
  const c = start('soeldner'); spielzug(c, [{ t: 'reise', nach: HUETTE }, cade('getoetet', 'fremd'), nimm])
  const e = eva(c); assert.equal(e.verbaut.keep, true); assert.equal(e.verbaut.pfad, true); assert.equal(e.unmoeglich, true)
  heim(c); const s = falten(c); assert.equal(s.gold, 80); assert.equal(s.xp, 450)
})

test('Angriff Doppelter Lohn: Teilstufe, dann Vollweg → keine zweite Zahlung; Teil gewünscht bei bereitem Vollweg → Vollweg; Swipe und Reload danach', () => {
  const a = start(); spielzug(a, [...spur, nimm]); heim(a, { teil: true })
  spielzug(a, [{ t: 'reise', nach: BRUCH }, ...spaeher()]); heim(a)
  assert.equal(falten(a).gold, 80); assert.equal(falten(a).auszahlungen, 1)
  const b = start(); spielzug(b, [...spur, ...spaeher(), nimm]); heim(b, { teil: true })
  antwort(b, [], 'A'); wische(b, [{ t: 'behauptung', text: 'Flint zahlt noch einmal.' }], 'B')
  const s = falten(neuLaden(b)); assert.equal(s.gold, 160); assert.equal(s.vertraege.lohnkiste.ergebnis.stufe, 'pfad'); assert.equal(s.auszahlungen, 1)
})

test('Angriff Lage (Planer): „Nur die Kiste“ beendet die Lage „Goblinzüge“ nicht, solange die Späher im Bruch sitzen; „Pfad sicher“ beendet sie (behoben in brett/lagen.mjs)', () => {
  // Früher Planerbefund: bewegt.wenn { vertrag: 'lohnkiste' } ohne weg. Heute endet die Lage nur mit den Wegen „pfad“ und „keep“.
  const c = start(); spielzug(c, [...spur, nimm]); heim(c, { teil: true })
  let s = falten(c); assert.equal(s.gold, 80); assert.equal(s.wesen['q.lohnkiste.spaeher1'].lebt, true)
  assert.equal(lageStufe(s, 'goblinzuege_steinbruchpfad'), 1, 'die Ursache ist nicht geklärt, die Lage läuft weiter')
  const d = start(); spielzug(d, [...spur, ...spaeher(), nimm]); heim(d)
  s = falten(d); assert.equal(s.vertraege.lohnkiste.ergebnis.stufe, 'pfad'); assert.equal(lageStufe(s, 'goblinzuege_steinbruchpfad'), 0)
})

test('Angriff Kanon: Späher ohne Kapitulationsweg, Söldner mit ENT-212, Aushang ohne Countdown, Stufe ohne Spielerbezug, Fassung stabil', () => {
  const sp = vertrag('spaeher'), so = vertrag('soeldner')
  assert.ok(sp.schritte.every(st => !(st.wie ?? []).includes('ergeben')), 'Goblins kennen keine Kapitulation')
  const personen = so.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.vorlage)
  assert.ok(personen.length && meta.kanon.some(k => k.startsWith('ENT-212')))
  for (const w of sp.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen')) assert.ok(welt.monster.some(m => m.id === w.familie))
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|tot|getötet/)
  assert.equal(vertrag.length <= 1, true, 'vertrag(fassung) kennt keine Spielerstufe'); assert.equal(sp.stufe, meta.stufe)
  const gezogen = new Set(Array.from({ length: 64 }, (_, i) => fassungFuer({ saat: `k${i}` }, meta)))
  assert.deepEqual([...gezogen].sort(), [...meta.fassungen].sort(), 'jede Fassung ist erreichbar')
  assert.equal(fassungFuer({ saat: 'x' }, meta), fassungFuer({ saat: 'x' }, meta))
  const c = start(); spielzug(c, [...spur, { t: 'zeit', minute: 20 * 1440 }])
  const s = falten(c); assert.equal(s.wesen['q.lohnkiste.spaeher2'].stufe, 6); assert.equal(s.dinge[KISTE].halter, BRUCH, 'Zeit verschlimmert nichts')
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.1

test('Angriff v2.1/v2.2 Spur per Erzählung (R18, Regel 10): erzählte Ankünfte an Hütte und Bruch öffnen nichts, auch nicht der einfache Ort; erst Engine-Reisen (gehalten)', () => {
  const c = start(); antwort(c, [{ t: 'reise', nach: HUETTE }, { t: 'reise', nach: BRUCH }], 'Er findet die Spur und folgt ihr gleich bis in den Bruch.')
  spielzug(c, [], 'Ich sehe mich um.')
  let s = falten(c)
  // Früher (Einphasen-Regel) öffnete die erzählte Ankunft den einfachen Ort „Hütte“. Kern v2.2 (R18): erzählt zählt für keinen Schritt.
  assert.equal(s.vertraege.lohnkiste.gezeigt.huette, undefined, 'R18: auch der einfache Ort rastet nicht ein, kein Auftritt')
  assert.equal(eva(c).schritte.huette.erfuellt, false)
  assert.equal(s.wesen['q.lohnkiste.spaeher1'], undefined, 'der Bruch bleibt verdeckt')
  assert.equal(eva(c).schritte.bruch.erfuellt, false); assert.equal(s.hier, H, 'erzählte Ankunft bewegt die Engine nicht')
  assert.equal(s.log.filter(x => x.t === 'reise' && x.erzaehlt).length, 2, 'beide Reisen stehen nur als erzählt im Protokoll')
  spielzug(c, [...spur, ...spaeher(), nimm]); heim(c)
  s = falten(c); assert.equal(s.gold, 160)
})

test('Angriff v2.1 Tod des Gefangenen (Regeln 4, 6): Cade stirbt unterwegs durch fremde Hand → kein Wortbruch, „Pfad sicher“ zahlt; tötet Alaric ihn, auch nach der Ankunft, ist „High Keep“ verbaut (gehalten)', () => {
  const tod = von => [{ t: 'reise', nach: HUETTE }, cade('ergeben'), { t: 'folgt', id: CADE, an: true }, nimm, { t: 'stirbt', id: CADE, von }]
  const a = start('soeldner'); spielzug(a, tod('fremd'))
  let e = eva(a); assert.equal(e.schritte.ergeben.erfuellt, true, 'stirbt von:"fremd" ändert den Ausgang nicht'); assert.equal(e.verbaut.keep, true, 'tot vor der Ankunft')
  heim(a); assert.equal(falten(a).gold, 160); assert.equal(falten(a).vertraege.lohnkiste.ergebnis.stufe, 'pfad')
  const b = start('soeldner'); spielzug(b, tod('pc'))
  e = eva(b); assert.equal(e.schritte.ergeben.unmoeglich, true); assert.match(e.schritte.ergeben.warum, /nach der Aufgabe getötet/)
  assert.equal(e.verbaut.keep, true)
  // Nach der Ankunft: das Geleit bleibt erfüllt (Regel 4), aber der Wortbruch macht „zur Aufgabe gebracht“ unmöglich.
  const d = start('soeldner'); spielzug(d, [{ t: 'reise', nach: HUETTE }, cade('ergeben'), { t: 'folgt', id: CADE, an: true }, nimm, { t: 'reise', nach: H }])
  assert.equal(eva(d).bereit, true)
  spielzug(d, [cade('getoetet')])
  e = eva(d); assert.equal(e.schritte.keep.erfuellt, true, 'Regel 4: das Geleit selbst bleibt erfüllt'); assert.equal(e.verbaut.keep, true, 'der Wortbruch verbaut „High Keep“')
  assert.ok(!falten(d).abgelehnt.some(x => x.warum === 'schon_beendet'), 'Regel 6: der Nachtod wird mit Urheber gebucht')
})

test('Angriff v2.1 Wortbruch (behoben in v2.2 R22): Cade ergibt sich, Alaric tötet den Gefangenen → „Pfad sicher“ zahlt nicht; die Kiste zahlt nur die Teilstufe', () => {
  // Früher Kernbefund: Der Wortbruch zählte als „getötet“ und erfüllte „bezwungen“ wie ein ehrlicher Kampf (160 G).
  // R22: Ein Wortbruch erfüllt keinen Lohnschritt („nach der Aufgabe getötet“). Inhaltliche Entscheidung: Kein Weg zahlt die Hinrichtung;
  // die Teilstufe bezahlt die Rückgabe der Kiste, nicht die Tat (80 G statt 160 G).
  for (const tat of [cade('getoetet'), { t: 'stirbt', id: CADE, von: 'pc' }]) {
    const c = start('soeldner'); spielzug(c, [{ t: 'reise', nach: HUETTE }, cade('ergeben'), nimm, tat])
    const e = eva(c); assert.equal(e.verbaut.pfad, true, 'die Gilde zahlt nicht für die Hinrichtung eines Gefangenen'); assert.equal(e.verbaut.keep, true)
    assert.match(e.schritte.bezwungen.warum, /nach der Aufgabe getötet/)
    heim(c); const s = falten(c); assert.equal(s.gold, 80); assert.equal(s.vertraege.lohnkiste.ergebnis.stufe, 'teil')
  }
  // Ehrlicher Kampftod bleibt „Pfad sicher“.
  const d = start('soeldner'); spielzug(d, [{ t: 'reise', nach: HUETTE }, cade('getoetet'), nimm]); heim(d); assert.equal(falten(d).gold, 160)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.2

test('Angriff v2.2 Fernzugriff (R19, R20, R21): Kiste aus Ashbridge nehmen oder „an die Gilde“ geben, ohne sie in der Hand zu haben; Cade aus der Ferne stellen; erzählte „Gilde“ (gehalten)', () => {
  const c = start(); spielzug(c, [...spur, { t: 'reise', nach: H }, nimm, { t: 'gibt', id: KISTE, an: 'gilde' }, { t: 'abgabe', id: 'lohnkiste', teil: true }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_in_der_hand', 'nicht_bereit']); assert.equal(falten(c).dinge[KISTE].halter, BRUCH)
  // Der Erzähler stellt eine Figur „gilde“ in den Bruch, damit die Kiste „an die Gilde“ geht, ohne dass Alaric in einer Halle steht.
  antwort(c, [{ t: 'wesen', id: 'gilde', name: 'ein Gildenbote' }, { t: 'wesen', id: 'anker.ashbridge.flint_bell', name: 'Orrin Flint' }])
  assert.deepEqual(abgelehnt(c).slice(-2), ['reservierte_identitaet', 'reservierte_identitaet'])
  spielzug(c, [{ t: 'reise', nach: BRUCH }, nimm, { t: 'gibt', id: KISTE, an: 'gilde' }])
  assert.equal(abgelehnt(c).at(-1), 'keine_halle'); assert.equal(falten(c).dinge[KISTE].halter, 'pc')
  heim(c, { teil: true }); assert.equal(falten(c).gold, 80)
  // Söldner: Cade sitzt in der Hütte; aus Ashbridge ergibt er sich niemandem und folgt niemandem.
  const d = start('soeldner'); spielzug(d, [{ t: 'reise', nach: HUETTE }, { t: 'reise', nach: H }, cade('ergeben'), { t: 'folgt', id: CADE, an: true }])
  assert.deepEqual(abgelehnt(d), ['nicht_vor_ort', 'nicht_vor_ort']); assert.equal(falten(d).wesen[CADE].ende, null); assert.equal(falten(d).wesen[CADE].ort, HUETTE)
})
