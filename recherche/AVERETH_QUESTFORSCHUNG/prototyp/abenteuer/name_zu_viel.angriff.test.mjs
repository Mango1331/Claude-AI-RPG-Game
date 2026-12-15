// Red Team „Duskreach Nord: Blackgate und Ashbridge“ · Angriffe auf „Ein Name zu viel“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben).
// Stand Kern v2.2: Handlungen an Hob verlangen den Ort (R19), erzählte Figuren tragen keine reservierte ID (R21), ein Tod ohne vorigen
// Ausgang ist „getötet“ mit Urheber und eine Hinrichtung nach der Kapitulation ein Wortbruch (R22).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { fassungFuer } from '../brett/planer.mjs'
import { meta, vertrag } from './name_zu_viel.mjs'

const H = meta.halle, ROOKERY = 'dusk.rookery', OFEN = 'dusk.blue-pitch', HOB = 'q.name_zu_viel.hob', RINDE = 'q.name_zu_viel.rinde'
const PIKE = 'anker.ashbridge.nine_names'
const start = (fassung = 'schuld') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, { t: 'annahme', id: 'name_zu_viel' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.name_zu_viel) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const spur = c => { spielzug(c, [{ t: 'reise', nach: ROOKERY }]); return spielzug(c, [{ t: 'reise', nach: OFEN }]) }
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'name_zu_viel' }])
const folgt = { t: 'folgt', id: HOB, an: true }
const nimm = { t: 'gibt', id: RINDE, an: 'pc' }
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege.name_zu_viel).siegel }

test('Angriff Lohn trotz Untat: Zeuge Hob erschlagen, Rinde genommen → kein Beleglohn in „Schuld“ und „Bruder“; im „Verrat“ bleibt er (behoben)', () => {
  for (const f of ['schuld', 'bruder']) {
    const c = start(f); spur(c); spielzug(c, [{ t: 'ende', id: HOB, wie: 'getoetet', von: 'pc' }, nimm]); heim(c)
    assert.equal(falten(c).gold, 0, f); assert.equal(siegel(c), 'UNERFÜLLBAR'); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  }
  const v = start('verrat'); spur(v); spielzug(v, [{ t: 'ende', id: HOB, wie: 'getoetet', von: 'pc' }, nimm]); heim(v)
  assert.equal(falten(v).gold, 120, 'Garet greift zum Haken; der Beleg bleibt')
  // Erschrecken und Fliehenlassen ist kein Mord: der Beleg zahlt.
  const g = start('bruder'); spur(g); spielzug(g, [{ t: 'ende', id: HOB, wie: 'geflohen', von: 'pc' }, nimm]); heim(g)
  assert.equal(falten(g).gold, 120)
})

test('Angriff Unfaire Sackgasse: Rinde direkt bei den Nine Names abgegeben zählt nicht; der Schritttext nennt den Gildenschalter (behoben)', () => {
  assert.match(vertrag().schritte.find(x => x.id === 'rinde').text, /Gildenschalter/)
  const c = start(); spur(c); spielzug(c, [nimm, { t: 'reise', nach: H }, { t: 'gibt', id: RINDE, an: PIKE }, { t: 'abgabe', id: 'name_zu_viel' }])
  assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(eva(c).unmoeglich, false)
  spielzug(c, [nimm, { t: 'abgabe', id: 'name_zu_viel' }]); assert.equal(falten(c).gold, 120)
})

test('Angriff Lohn ohne Tat: erzählter Hob mit reservierter ID vor dem Auftritt wird abgelehnt und blockiert den echten Auftritt nicht (gehalten)', () => {
  const c = start('bruder'); spielzug(c, [{ t: 'reise', nach: ROOKERY }])
  antwort(c, [{ t: 'wesen', id: HOB, name: 'Hob (Garet Lowe)', rolle: 'gegner' }, { t: 'reise', nach: 'dusk.sheep-ford' }], 'Hob wartet schon an der Furt.')
  spielzug(c, [{ t: 'folgt', id: HOB, an: true }, { t: 'reise', nach: H }])
  assert.ok(abgelehnt(c).includes('reservierte_identitaet')); assert.ok(abgelehnt(c).includes('nicht_da')); assert.equal(eva(c).schritte.spricht.erfuellt, false)
  spielzug(c, [{ t: 'reise', nach: OFEN }])
  const s = falten(c); assert.equal(s.wesen[HOB].name, 'Hob (Tobin Lowe)'); assert.equal(s.wesen[HOB].quelle, 'engine')
  assert.ok(!s.abgelehnt.some(x => x.warum === 'id_vergeben'), 'die abgelehnte Erzählung belegt die ID nicht')
})

test('Angriff Reihenfolge (Verrat): Garet ohne Kapitulation mitgeschleppt → die Ankunft zahlt nicht; in Ashbridge erschlagen → nur der Beleg (gehalten)', () => {
  const c = start('verrat'); spur(c); spielzug(c, [folgt, { t: 'reise', nach: H }, { t: 'abgabe', id: 'name_zu_viel' }])
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'ohne Kapitulation zahlt die Ankunft nicht'); assert.equal(falten(c).gold, 0)
  assert.equal(eva(c).schritte.gestellt.erfuellt, false)
  const d = start('verrat'); spur(d); spielzug(d, [nimm, folgt, { t: 'reise', nach: H }, { t: 'ende', id: HOB, wie: 'getoetet', von: 'pc' }, { t: 'abgabe', id: 'name_zu_viel' }])
  const s = falten(d); assert.equal(s.gold, 120); assert.equal(s.vertraege.name_zu_viel.ergebnis.stufe, 'beleg')
})

test('Angriff Doppelter Lohn: Er spricht und Beleg zugleich, zweite Abgabe, Swipe und Reload danach → eine Zahlung, Rinde bei der Gilde (gehalten)', () => {
  const c = start('schuld'); spur(c); spielzug(c, [folgt, nimm]); heim(c); spielzug(c, [{ t: 'abgabe', id: 'name_zu_viel' }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Ansel Pike zahlt für die Rinde noch einmal.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 160); assert.equal(s.xp, 750); assert.equal(s.auszahlungen, 1); assert.equal(s.dinge[RINDE].halter, 'gilde')
})

test('Angriff Revision: Fassung stabil und jede erreichbar; Edit nach dem Auftritt nimmt nur das Mitkommen zurück, nicht Hob (gehalten)', () => {
  assert.equal(fassungFuer({ saat: 'x9' }, meta), fassungFuer({ saat: 'x9' }, meta))
  assert.deepEqual([...new Set(Array.from({ length: 96 }, (_, k) => fassungFuer({ saat: `k${k}` }, meta)))].sort(), [...meta.fassungen].sort())
  const c = start('bruder'); spur(c); const i = spielzug(c, [folgt]); antwort(c, [], 'Tobin legt den Haken ab.')
  bearbeite(c, i, [nimm])
  const s = falten(c); assert.equal(s.gefolge.has(HOB), false); assert.equal(s.wesen[HOB].name, 'Hob (Tobin Lowe)'); assert.equal(s.dinge[RINDE].halter, 'pc')
  heim(c); assert.equal(falten(c).gold, 120)
})

test('Angriff Tod nach der Ankunft (Regel 4): Hob stirbt in Ashbridge durch fremde Hand vor der Abgabe → das Geleit bleibt erfüllt, „Er spricht“ zahlt (gehalten)', () => {
  // Früher verbaut: der spätere Tod machte das erfüllte Geleit unmöglich. Kern v2.1 prüft das Leben bei der Ankunft; Hob stand
  // lebend vor den Namen. Kein Mord Alarics: kein TABU.
  for (const tod of [{ t: 'stirbt', id: HOB }, { t: 'stirbt', id: HOB, von: 'fremd' }]) {
    const c = start('schuld'); spur(c); spielzug(c, [folgt, nimm, { t: 'reise', nach: H }, tod])
    const e = eva(c); assert.equal(e.schritte.spricht.erfuellt, true); assert.equal(e.verbaut.vor_den_namen, false); assert.equal(e.verbaut.beleg, false)
    spielzug(c, [{ t: 'abgabe', id: 'name_zu_viel' }]); assert.equal(falten(c).gold, 160); assert.equal(falten(c).vertraege.name_zu_viel.ergebnis.stufe, 'vor_den_namen')
  }
  // Stirbt er unterwegs, bevor er ankommt, ist das Geleit verbaut; der Beleg zahlt ohne Extrawunsch.
  const d = start('bruder'); spur(d); spielzug(d, [folgt, nimm, { t: 'stirbt', id: HOB, von: 'fremd' }, { t: 'reise', nach: H }])
  assert.equal(eva(d).verbaut.vor_den_namen, true); spielzug(d, [{ t: 'abgabe', id: 'name_zu_viel' }]); assert.equal(falten(d).gold, 120)
})

test('Angriff Kanon: Person als Ziel nur im Verrat (ENT-212), kein Quiz in keiner Fassung, Aushang ohne Countdown, Zeit verschlimmert nichts (gehalten)', () => {
  for (const f of meta.fassungen) {
    const v = vertrag(f)
    assert.ok(v.schritte.every(st => st.frage !== 'WAHL'), `${f}: kein Abgabequiz`)
    const ziel = v.schritte.some(st => st.frage === 'AUSGANG' && st.ziel === HOB && (st.wie ?? []).includes('ergeben'))
    assert.equal(ziel, f === 'verrat', `${f}: Hob ist nur im Verrat ein Ziel`)
  }
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-212') && /Verrat/.test(k)))
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  const c = start('verrat'); spur(c); spielzug(c, [{ t: 'zeit', minute: 15 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[HOB].lebt, true); assert.equal(s.wesen[HOB].stufe, 5); assert.equal(s.dinge[RINDE].halter, OFEN)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.1

test('Angriff v2.1 Mord nach dem Geleit (Regel 4): Hob lebend nach Ashbridge gebracht, dann von Alaric erschlagen → kein Lohn; im Verrat verbaut der Wortbruch das Sprechen und den Beleg (behoben; v2.2 R22)', () => {
  // Regel 4 lässt das erfüllte Geleit stehen. Ohne TABU am Weg „Er spricht selbst“ zahlte der Mord am Zeugen 160 G.
  for (const f of ['schuld', 'bruder']) {
    const c = start(f); spur(c); spielzug(c, [folgt, nimm, { t: 'reise', nach: H }])
    assert.equal(eva(c).bereit, true)
    spielzug(c, [{ t: 'ende', id: HOB, wie: 'getoetet', von: 'pc' }, { t: 'abgabe', id: 'name_zu_viel' }])
    assert.equal(eva(c).schritte.spricht.erfuellt, true, `${f}: das Geleit selbst bleibt erfüllt`)
    assert.equal(falten(c).gold, 0, f); assert.equal(siegel(c), 'UNERFÜLLBAR')
  }
  // Verrat: Garet ergibt sich, kommt mit, wird in Ashbridge hingerichtet → „gestellt“ unmöglich (R22). Früher zahlte der Beleg trotzdem
  // 120 G, weil v2.1 die Hinrichtung nicht vom Kampftod unterscheiden konnte. Heute verbaut das Wortbruch-TABU auch den Beleg.
  const v = start('verrat'); spur(v); spielzug(v, [{ t: 'ende', id: HOB, wie: 'ergeben', von: 'pc' }, folgt, nimm, { t: 'reise', nach: H }, { t: 'ende', id: HOB, wie: 'getoetet', von: 'pc' }])
  const e = eva(v); assert.equal(e.verbaut.vor_den_namen, true); assert.match(e.schritte.gestellt.warum, /nach der Aufgabe getötet/)
  assert.equal(e.verbaut.beleg, true, 'kein Beleglohn für die Hinrichtung eines Ergebenen'); assert.equal(siegel(v), 'UNERFÜLLBAR')
  spielzug(v, [{ t: 'abgabe', id: 'name_zu_viel' }]); assert.equal(falten(v).gold, 0); assert.ok(abgelehnt(v).includes('nicht_bereit'))
  // Kampftod im Verrat (Garet greift zum Haken, kein Wortbruch): der Beleg bleibt.
  const k = start('verrat'); spur(k); spielzug(k, [{ t: 'ende', id: HOB, wie: 'getoetet', von: 'pc' }, nimm]); heim(k); assert.equal(falten(k).gold, 120)
})

test('Angriff v2.1 Zeuge außerhalb des Kampfes getötet (behoben in v2.2 R22): stirbt von:"pc" ohne Kampfausgang → das TABU greift, kein Beleglohn', () => {
  // Früher Kernbefund: Ein Tod ohne vorigen Kampfausgang blieb für AUSGANG unsichtbar; der Beleg zahlte 120 G trotz TABU.
  for (const f of ['schuld', 'bruder']) {
    const c = start(f); spur(c); spielzug(c, [{ t: 'stirbt', id: HOB, von: 'pc' }, nimm]); heim(c)
    assert.equal(falten(c).gold, 0, `${f}: wer den Zeugen tötet, bekommt keinen Beleglohn`); assert.equal(siegel(c), 'UNERFÜLLBAR')
  }
  // Stirbt er ohne Urheber (fremd), ist es kein Mord Alarics: der Beleg zahlt.
  const d = start('schuld'); spur(d); spielzug(d, [{ t: 'stirbt', id: HOB }, nimm]); heim(d); assert.equal(falten(d).gold, 120)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.2

test('Angriff v2.2 Fernzugriff und reservierte Figuren (R19, R21): Hob aus Ashbridge mitnehmen oder erschlagen, erzählter „Ansel Pike“ und erzählte „gilde“ als Empfänger → abgelehnt (gehalten)', () => {
  const c = start('schuld'); spur(c); spielzug(c, [nimm, { t: 'reise', nach: H }, folgt, { t: 'ende', id: HOB, wie: 'getoetet', von: 'pc' }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort']); let s = falten(c)
  assert.equal(s.wesen[HOB].lebt, true); assert.equal(s.wesen[HOB].ort, OFEN); assert.equal(s.gefolge.has(HOB), false)
  assert.equal(eva(c).verbaut.beleg, false, 'die abgelehnte Tat aus der Ferne verbaut nichts')
  // Der Erzähler lässt Ansel Pike und einen Boten „der Gilde“ in der Copper Kettle auftreten; beide IDs sind der Engine vorbehalten.
  antwort(c, [{ t: 'wesen', id: PIKE, name: 'Ansel Pike' }, { t: 'wesen', id: 'gilde', name: 'Gildenbote' }, { t: 'wesen', id: 'town.stadt_bild', name: 'Ashbridge' }])
  assert.deepEqual(abgelehnt(c).slice(2), ['reservierte_identitaet', 'reservierte_identitaet', 'reservierte_identitaet'])
  s = falten(c); assert.equal(s.wesen[PIKE], undefined); assert.equal(s.wesen.gilde, undefined)
  spielzug(c, [{ t: 'abgabe', id: 'name_zu_viel' }]); assert.equal(falten(c).gold, 120, 'der Beleg zahlt am echten Schalter')
  // Im Gefolge reist Hob mit; am Ziel darf Alaric ihn zurücklassen.
  const d = start('bruder'); spur(d); spielzug(d, [folgt, { t: 'reise', nach: H }, { t: 'folgt', id: HOB, an: false }])
  assert.equal(falten(d).wesen[HOB].ort, H); assert.deepEqual(abgelehnt(d), [])
})
