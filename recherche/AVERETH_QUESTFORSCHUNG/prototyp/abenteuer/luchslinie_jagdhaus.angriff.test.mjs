// Red Team „Thornfell und Long Fen“ · Angriffe auf „Die Herde umlenken“ (Luchslinie, Seite B).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Befund außerhalb des Abenteuers.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { lageStufe, LAGEN } from '../brett/lagen.mjs'
import { meta, vertrag } from './luchslinie_jagdhaus.mjs'
import { vertrag as schaefer } from './luchslinie_schaefer.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const atlas = new Map([...welt.siedlungen, ...welt.orte, ...welt.gebiete, ...welt.dungeons, ...welt.landschaften].map(x => [x.id, x]))
const H = meta.halle, TRIEB = 'ort.dusk-02a.neuer-trieb', WEIDE = 'ort.dusk-02c.kiesweide'
const TOBIN = 'q.luchslinie.tobin', LUCHSIN = 'q.luchslinie_jagdhaus.luchsin', SCH = 'luchslinie_schaefer'
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = (c, id = meta.id) => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const umlenken = c => spielzug(c, [{ t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: 'dusk-02c' }, { t: 'reise', nach: WEIDE }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
const luchs = (id, { gebiet = 'dusk-02a', von = 'pc', wie = 'getoetet' } = {}) =>
  [{ t: 'wesen', id, name: 'Luchs', familie: 'feline', gebiet, stufe: 5 }, { t: 'ende', id, wie, von }]

test('Angriff Tabu-Lücke: Ein Luchs an der Kiesweide (Tumbled Grey, Weg der Herde) starb durch Alaric, das Jagdhaus zahlte trotzdem voll 110. Jetzt Teil 55 (behoben)', () => {
  const c = start()
  spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE }, ...luchs('grey', { gebiet: 'dusk-02c' })])
  assert.deepEqual(eva(c).verbaut, { vergraemt: true, geschont: true })
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(c); assert.equal(s.gold, 55); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'teil')
  assert.match(meta.aushang, /kein Luchs stirbt/, 'das verspricht der Aushang')
  const tabuGebiete = new Set(vertrag().wege[0].tabu.filter(t => t.familie === 'feline').map(t => t.gebiet))
  const schont = LAGEN.find(l => l.id === 'luchslinie').stufen[1].schont.find(x => x.familie === 'feline').gebiete
  assert.deepEqual([...tabuGebiete].sort(), [...schont].sort(), 'Tabu und Schonung der Lage decken dieselben Gebiete')
})

test('Angriff Unfaire Sackgasse: Tobin an der Kiesweide abgeliefert, folgt weiter und fällt auf dem Rückweg – die Herde steht, „geschont“ zahlt (gehalten; Leben bei der Ankunft)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE }])
  assert.equal(eva(c).weg?.id, 'geschont')
  spielzug(c, [{ t: 'reise', nach: 'dusk-02a' }, { t: 'stirbt', id: TOBIN }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  assert.equal(falten(c).gold, 110)
})

test('Angriff Unfaire Sackgasse (Lage): Nach der Teilstufe steht die Luchslinie nicht mehr auf „Streit um die Kammlinie“; geben beide Seiten auf, endet sie „ohne Eingreifen“ (gehalten; brett/lagen.mjs)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: schaefer() }, { t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }, { t: 'reise', nach: TRIEB },
    { t: 'ende', id: LUCHSIN, wie: 'getoetet', von: 'pc' }])
  umlenken(c)
  let s = falten(c); assert.equal(s.gold, 55)
  assert.deepEqual(brett(s, H).abgenommen.map(x => x.warum), ['lage_entschieden:lage:luchslinie:1'], 'keine Seite hängt mehr')
  assert.equal(lageStufe(s, 'luchslinie'), 2, 'die Herde steht an der Kiesweide, auch nach „Blut am Kamm“')
  const d = chat({ hier: H, hallen: [H] })
  spielzug(d, [{ t: 'aushang', v: schaefer() }, { t: 'aushang', v: vertrag() }, { t: 'annahme', id: SCH }, { t: 'aufgabe', id: SCH }, { t: 'annahme', id: meta.id }, { t: 'aufgabe', id: meta.id }])
  s = falten(d); assert.equal(lageStufe(s, 'luchslinie'), 0, 'beide Seiten aufgegeben: die Lage endet, kein ewiger Streit')
  assert.equal(brett(s, H).offen.length, 0)
})

test('Angriff Lohn ohne Tat: erzählte Ankunft an der Kiesweide mit Tobin zählt nie, auch nicht solange die Antwort steht; erzählte Flucht der Luchsin und erzähltes Zurückbleiben Tobins werden abgelehnt (gehalten; v2.2 R18)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'folgt', id: TOBIN, an: true }])
  antwort(c, [{ t: 'reise', nach: WEIDE }], 'Über den Wildpfad erreichen sie die Kiesweide.')
  assert.equal(eva(c).schritte.weide.erfuellt, false, 'v2.2 R18: eine erzählte Ankunft zählt nie und nimmt niemanden mit (Geleit nur aus Engine-Reisen)')
  assert.equal(falten(c).hier, TRIEB, 'die erzählte Ankunft bewegt die Engine nicht')
  wische(c, [{ t: 'ende', id: LUCHSIN, wie: 'geflohen', von: 'pc' }, { t: 'folgt', id: TOBIN, an: false }], 'Die Luchsin flieht, Tobin bleibt beim Pferch.')
  const s = falten(neuLaden(c))
  assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.weide.erfuellt, false, 'weggeswipt: die Herde ist nicht angekommen')
  assert.equal(s.wesen[LUCHSIN].ende, null); assert.ok(s.gefolge.has(TOBIN))
  assert.deepEqual(s.abgelehnt.map(x => x.warum), ['nur_befehlsphase', 'nur_befehlsphase'])
  spielzug(c, [{ t: 'reise', nach: WEIDE }]); assert.equal(eva(c).weg?.id, 'geschont', 'die echte Reise danach zählt')
})

test('Angriff Anzeige (NUR TEILSTUFE): Ein toter Luchs verbaut beide Vollwege; die Karte sagt NUR TEILSTUFE, bis die Herde steht, dann TEILSTUFE; fällt auch Tobin, UNERFÜLLBAR (gehalten; Siegel NUR TEILSTUFE)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, ...luchs('l1')])
  let s = falten(c); let a = ansicht(s, s.vertraege[meta.id])
  assert.equal(a.siegel, 'NUR TEILSTUFE'); assert.ok(a.wege.every(w => w.verbaut)); assert.equal(a.teil.erreicht, false)
  spielzug(c, [{ t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE }])
  s = falten(c); a = ansicht(s, s.vertraege[meta.id]); assert.equal(a.siegel, 'TEILSTUFE'); assert.equal(a.teil.erreicht, true)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }]); assert.equal(falten(c).gold, 55)
  const d = start(); spielzug(d, [{ t: 'reise', nach: TRIEB }, ...luchs('l1'), { t: 'stirbt', id: TOBIN }])
  s = falten(d); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'UNERFÜLLBAR')
  spielzug(d, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id, teil: true }]); assert.equal(falten(d).gold, 0)
})

test('Angriff Seitenwechsel: zwei Luchse unter dem Schäferauftrag erlegt, aufgegeben, Jagdhaus angenommen – das Tabu gilt ab Annahme, also zahlt nur das Jagdhaus, einmal (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: schaefer() }, { t: 'aushang', v: vertrag() }, { t: 'annahme', id: SCH }, { t: 'reise', nach: TRIEB }, ...luchs('l1'), ...luchs('l2')])
  spielzug(c, [{ t: 'aufgabe', id: SCH }, { t: 'annahme', id: meta.id }, { t: 'reise', nach: 'town.gorse' }, { t: 'reise', nach: TRIEB }])
  assert.deepEqual(eva(c).verbaut, { vergraemt: false, geschont: false }, 'Taten vor der Annahme verbauen nichts (FORMAT §3)')
  umlenken(c); spielzug(c, [{ t: 'abgabe', id: SCH }, { t: 'annahme', id: SCH }])
  const s = falten(c); assert.equal(s.gold, 110); assert.equal(s.auszahlungen, 1)
  assert.ok(abgelehnt(c).includes('nicht_aktiv')); assert.ok(abgelehnt(c).includes('nicht_annehmbar'))
})

test('Angriff Fremde / Doppelter Lohn: Fremde töten die Kammluchsin – „vergrämt“ verbaut, kein Tabubruch, „geschont“ zahlt; Teil gewünscht bei bereitem Vollweg zahlt den Vollweg, einmal (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'ende', id: LUCHSIN, wie: 'getoetet', von: 'fremd' }])
  assert.deepEqual(eva(c).verbaut, { vergraemt: true, geschont: false })
  spielzug(c, [{ t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id, teil: true }, { t: 'abgabe', id: meta.id, teil: true }])
  const s = falten(c); assert.equal(s.gold, 110); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'geschont'); assert.equal(s.auszahlungen, 1)
})

test('Angriff Kanon: Atlasorte echt, Gefahrgrad trägt L5, Luchsin ist Anker ohne Gebiet, Tobin ist Schützling und kein Ziel, kein Countdown, Teil = Hälfte, Zeit verschlimmert nichts (gehalten)', () => {
  for (const o of meta.orte) {
    if (o.quelle === 'atlas') { const a = atlas.get(o.id); assert.ok(a, o.id); assert.ok(o.name.startsWith(a.name), `${o.id}: ${o.name}`) }
    else { const m = /^ort\.([a-z]+-\d+[a-z])\.[a-z0-9-]+$/.exec(o.id); assert.ok(m && atlas.get(m[1]), o.id) }
  }
  assert.ok(atlas.get('town.gorse').anker.some(a => a.name === 'Quiet Shoulder')); assert.ok(welt.wege.find(w => w.name === 'Wildpfad').halte.includes('Gorse'))
  assert.equal(atlas.get(meta.gebiet).gefahr, 2); assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  const v = vertrag(), schafft = v.buehne.flatMap(b => b.schafft)
  const luchsin = schafft.find(x => x.id === LUCHSIN); assert.equal(luchsin.gebiet, undefined); assert.ok(welt.monster.some(m => m.id === luchsin.familie))
  assert.equal(schafft.find(x => x.id === TOBIN).rolle, 'schuetzling'); assert.ok(schafft.every(x => !x.vorlage))
  assert.equal(v.teil.gold, v.wege.find(w => w.id === 'geschont').gold / 2); assert.match(meta.aushang, /die Hälfte/)
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)|Uhr\b/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|getötet|\btot\b/); assert.equal(meta.kanon.length, 0); assert.ok(vertrag.length === 0)
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'zeit', minute: 40 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[TOBIN].lebt, true); assert.equal(s.wesen[LUCHSIN].stufe, 5); assert.equal(eva(c).unmoeglich, false)
})

test('Angriff Ferne / Gefolge aus der Ferne (v2.2 R19): Tobin von Gorse aus mitnehmen und die Kammluchsin von der Kiesweide aus vergrämen – nicht_vor_ort; die Herde kommt ohne Tobin nicht an (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'reise', nach: 'town.gorse' }, { t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE },
    { t: 'ende', id: LUCHSIN, wie: 'geflohen', von: 'pc' }])
  let s = falten(c); assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort'])
  assert.ok(!s.gefolge.has(TOBIN)); assert.equal(s.wesen[TOBIN].ort, TRIEB, 'Tobin wartet bei den Pferchen'); assert.equal(s.wesen[LUCHSIN].ende, null)
  assert.match(eva(c).schritte.weide.warum, /folgt ihm nicht/)
  spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'ende', id: LUCHSIN, wie: 'geflohen', von: 'pc' }]); umlenken(c)
  s = falten(c); assert.equal(s.gold, 140); assert.equal(s.wesen[TOBIN].ort, H, 'das Gefolge reist mit')
})

test('Angriff Wortbruch (v2.2 R22): Die Kammluchsin flieht vor Alaric, dann erschlägt er sie doch – „vergrämt“ ist „nach dem Abzug getötet“, das Tabu an ihrer ID trifft beide Vollwege; es bleibt „Blut am Kamm“ 55 (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'ende', id: LUCHSIN, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: LUCHSIN, wie: 'getoetet', von: 'pc' }])
  const e = eva(c); assert.deepEqual(e.verbaut, { vergraemt: true, geschont: true }); assert.match(e.schritte.vergraemt.warum, /nach dem Abzug getötet/)
  assert.ok(!abgelehnt(c).includes('schon_beendet'), 'v2.1 lehnte das zweite ende ab; v2.2 bucht den Wortbruch')
  let s = falten(c); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'NUR TEILSTUFE')
  umlenken(c); s = falten(c); assert.equal(s.gold, 55); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'teil')
})
