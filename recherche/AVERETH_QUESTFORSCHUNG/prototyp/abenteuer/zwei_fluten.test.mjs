import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, waehleSwipe, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './zwei_fluten.mjs'
import { meta as folgeMeta } from './zwei_fluten_bellwater.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, AMT = 'ort.vale-09c.crown-road-office', FURT = 'ort.vale-09c.erlenfurt', PIPPIN = 'town.pippin', Q = 'q.zwei_fluten', KIP = `${Q}.kip`
const start = (f = 'woelfe') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(f) }, { t: 'annahme', id: 'zwei_fluten' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.zwei_fluten) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'zwei_fluten', ...x }])
const vertreibe = (a, b) => [{ t: 'ende', id: `${Q}.${a}`, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: `${Q}.${b}`, wie: 'getoetet', von: 'pc' }]
const atlasName = o => o.anker ? welt.siedlungen.find(s => s.id === o.anker)?.anker.find(a => a.name === o.name)?.name
  : [...welt.orte, ...welt.gebiete, ...welt.siedlungen, ...welt.dungeons].find(x => x.id === o.id)?.name
const holeKip = c => spielzug(c, [{ t: 'reise', nach: AMT }, { t: 'folgt', id: KIP, an: true }])

test('Atlas: Halle, Crown Road Office, Kronstraße Alderwatch–Pippin und Bell Vale stimmen; Stufe und XP nach Formel; Kette ohne Uhr', () => {
  for (const o of meta.orte.filter(o => o.quelle === 'atlas')) assert.equal(atlasName(o), o.name, o.id)
  assert.match(meta.orte.find(o => o.quelle === 'organisch').id, /^ort\.vale-09c\./)
  const kron = welt.wege.find(w => w.name === 'Kronstraße').halte; assert.equal(kron.indexOf('Alderwatch') - kron.indexOf('Pippin'), 1)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.gefahr, 2); assert.ok(g.wege.includes('Kronstraße'))
  assert.equal(welt.reiche.find(r => r.id === 'vale').motto, 'Die beiden Fluten')
  assert.ok(meta.stufe >= 1 && meta.stufe <= 3)
  for (const f of meta.fassungen) { const v = vertrag(f); for (const w of v.wege) assert.equal(w.xp, Math.round(3 * 15 * 2) * 5); assert.equal(v.teil.gold, 30) }
  assert.deepEqual(folgeMeta.voraussetzung, { vertrag: 'zwei_fluten' }); assert.equal(meta.folgt[0].oeffnet, folgeMeta.id)
  assert.ok(!/\d+\s*(Stunden|Std\.)/.test(meta.aushang), 'kein Stunden-Countdown im Aushang')
})

test('Hauptweg „Kip in Pippin“: abholen, über die Furt, Kip liest die Schlammlinie → 60 G / 450 XP', () => {
  const c = start(); holeKip(c); spielzug(c, [{ t: 'reise', nach: FURT }]); spielzug(c, [{ t: 'reise', nach: PIPPIN }])
  const s0 = falten(c); assert.ok(s0.vertraege.zwei_fluten.gezeigt.pippin, 'Heddas Hinweis auf das Läuten flussab ist ein Auftritt')
  heim(c); const s = falten(c); assert.equal(s.gold, 60); assert.equal(s.xp, 450); assert.equal(s.vertraege.zwei_fluten.ergebnis.stufe, 'geleit')
})

test('Weg „Furt wieder frei“: erst allein die Furt sichern, dann Kip holen → 70 G', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FURT }]); spielzug(c, vertreibe('wolf1', 'wolf2'))
  holeKip(c); spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 70); assert.equal(s.vertraege.zwei_fluten.ergebnis.stufe, 'sicher')
})

test('Teilstufe: Kip bleibt im Amt und gibt Alaric den Brief; Hedda bekommt ihn → auf Wunsch 30 G / 225 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: AMT }, { t: 'gibt', id: `${Q}.pegelbrief`, an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }, { t: 'gibt', id: `${Q}.pegelbrief`, an: `${Q}.hedda` }])
  heim(c); assert.ok(abgelehnt(c).includes('nicht_bereit'), 'Kip könnte noch geholt werden')
  spielzug(c, [{ t: 'abgabe', id: 'zwei_fluten', teil: true }])
  const s = falten(c); assert.equal(s.gold, 30); assert.equal(s.xp, 225)
})

test('Fassungen: Wölfe oder Schleime zeigen sich erst an der Furt; beide sind lösbar und bleiben über Swipe gleich', () => {
  const a = start('woelfe'); spielzug(a, [{ t: 'reise', nach: AMT }])
  assert.equal(Object.values(falten(a).wesen).filter(w => w.rolle === 'gegner').length, 0)
  spielzug(a, [{ t: 'reise', nach: FURT }]); antwort(a, [], 'A'); wische(a, [{ t: 'behauptung', text: 'Der Damm ist leer.' }], 'B')
  assert.equal(falten(neuLaden(a)).wesen[`${Q}.wolf1`].familie, 'wolf')
  const b = start('schleime'); holeKip(b); spielzug(b, [{ t: 'reise', nach: FURT }])
  assert.equal(falten(b).wesen[`${Q}.schleim1`].familie, 'slime')
  spielzug(b, [...vertreibe('schleim1', 'schleim2'), { t: 'reise', nach: PIPPIN }]); heim(b)
  assert.equal(falten(b).gold, 70)
})

test('Fehler: Kip nicht im Gefolge → Pippin rastet nicht ein; ein erzählter Kip zählt nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: AMT }])
  antwort(c, [{ t: 'wesen', id: 'npc.kip', name: 'Kip' }, { t: 'behauptung', text: 'Kip läuft hinter ihm her.' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.kip', an: true }, { t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }])
  const e = eva(c); assert.equal(e.schritte.pippin.erfuellt, false); assert.match(e.schritte.pippin.warum, /folgt ihm nicht/)
  heim(c); assert.equal(falten(c).gold, 0)
})

test('Fehler: erzählte Ankunft in Pippin zählt weder fürs Geleit noch für den Brief; auch eine erzählte Ankunft an der Furt rastet nicht ein und ruft keine Wölfe, weder sofort noch nach einem Swipe (R18, vorher Einphasen-Regel)', () => {
  const c = start(); holeKip(c); spielzug(c, [{ t: 'reise', nach: FURT }])
  antwort(c, [{ t: 'reise', nach: PIPPIN }], 'Gegen Abend erreichen sie Pippin.')
  let s = falten(c), e = auswerten(s, s.vertraege.zwei_fluten)
  assert.equal(e.schritte.pippin.erfuellt, false, 'Geleit nur aus einer Engine-Reise'); assert.equal(e.schritte.steg.erfuellt, false)
  spielzug(c, [], 'Ich suche die Fährmeisterin.'); assert.equal(falten(c).wesen[`${Q}.hedda`], undefined); assert.equal(falten(c).hier, FURT)
  // R18: Nur Engine-Ankünfte zählen, auch für einfache Orte. Die erzählte Furt steht nur zur Anzeige im Protokoll.
  const d = start(); holeKip(d)
  antwort(d, [{ t: 'reise', nach: FURT }], 'Am Mittag stehen sie an der Erlenfurt.')
  s = falten(d); assert.equal(auswerten(s, s.vertraege.zwei_fluten).schritte.furt.erfuellt, false); assert.equal(s.wesen[`${Q}.wolf1`], undefined)
  assert.ok(s.log.some(x => x.t === 'reise' && x.erzaehlt && x.nach === FURT)); assert.equal(s.hier, AMT)
  wische(d, [], 'Das Wasser zwingt sie zurück.'); waehleSwipe(d, 0)
  assert.throws(() => waehleSwipe(d, 2), /gibt es nicht/, 'R31: nur ein vorhandener Swipe')
  spielzug(d, [], 'Ich sehe mir den Damm an.')
  s = falten(d); assert.equal(s.wesen[`${Q}.wolf1`], undefined, 'auch im nächsten Spielerzug kein Auftritt'); assert.equal(auswerten(s, s.vertraege.zwei_fluten).schritte.furt.erfuellt, false)
  spielzug(d, [{ t: 'reise', nach: FURT }]); assert.equal(falten(d).wesen[`${Q}.wolf1`].quelle, 'engine', 'erst die Engine-Reise ruft die Wölfe')
})

test('Fehler: Edit vor dem Auftritt an der Furt nimmt die Wölfe zurück; Fremde vertreiben einen Wolf → „Furt frei“ unmöglich, „Kip in Pippin“ bleibt', () => {
  const c = start(); holeKip(c); const i = spielzug(c, [{ t: 'reise', nach: FURT }])
  bearbeite(c, i, [{ t: 'reise', nach: 'vale.wolf-pear' }]); assert.equal(falten(c).wesen[`${Q}.wolf1`], undefined)
  spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'ende', id: `${Q}.wolf1`, wie: 'geflohen', von: 'fremd' }, { t: 'reise', nach: PIPPIN }])
  const e = eva(c); assert.equal(e.verbaut.sicher, true); assert.equal(e.weg.id, 'geleit')
})

test('Fehler: Pegelbrief in die Flut verloren → Teilstufe unmöglich; Abgabe in Pippin abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); holeKip(c); spielzug(c, [{ t: 'gibt', id: `${Q}.pegelbrief`, an: 'verloren' }, { t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }])
  assert.equal(eva(c).schritte.brief.unmoeglich, true)
  spielzug(c, [{ t: 'abgabe', id: 'zwei_fluten' }]); assert.ok(abgelehnt(c).includes('keine_halle'))
  heim(c); spielzug(c, [{ t: 'abgabe', id: 'zwei_fluten' }])
  const s = falten(c); assert.equal(s.gold, 60); assert.equal(s.auszahlungen, 1)
})
