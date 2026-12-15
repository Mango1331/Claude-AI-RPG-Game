// Red Team „Caelreth und Ränder“ · Angriffe auf „Der Pegel von Spill House“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten } from '../kern/kern.mjs'
import { meta, vertrag } from './pegel_spill_house.mjs'
import { fassungFuer, modulVertrag } from '../brett/planer.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ID = 'pegel_spill_house', Q = 'q.pegel_spill_house'
const SPILL = 'cael.spill-house', MOON = 'cael.false-moon', LIP = 'cael.singing-lip', AKADEMIE = 'ort.cael-06c.blue-academy'
const WART = `${Q}.pegelwart`, STUDENTIN = `${Q}.studentin`, MUTTER = `${Q}.brutmutter`
const BRIEF = `${Q}.schuerfbrief`, GALLERT = `${Q}.brutgallert`, BUCH = `${Q}.pegelbuch`
const start = (f = 'grabung') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(f) }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
const NPC = ['commoner', 'laborer', 'hunter', 'guard', 'bandit', 'hedge_mage', 'adventurer']

test('Angriff Kanon: „Ursache abgestellt“ bringt in „grabung“ und „pegel“ eine überführte Person vor den Proktor; vorher fehlte der Kanoneintrag (behoben)', () => {
  const ent212 = meta.kanon.filter(k => k.startsWith('ENT-212')).join(' ')
  const ziele = {}
  for (const f of meta.fassungen) {
    const v = vertrag(f), wesen = v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen')
    const abhilfe = v.schritte.find(st => st.id === 'abhilfe'), ziel = wesen.find(x => x.id === (abhilfe.mit ?? abhilfe.ziel))
    ziele[f] = ziel.vorlage ? ziel.name : null
  }
  assert.deepEqual(ziele, { grabung: 'Lio Marsh, Studentin der Blue Academy', brut: null, pegel: 'Odo Fenn, Pegelwart der Blauen Mäntel' })
  assert.ok(/Lio Marsh/.test(ent212) && /Odo Fenn/.test(ent212) && /Proktor/.test(ent212), 'Personen als Ziel brauchen ENT-212')
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 1), in v2.2 R18 verschärft: Eine erzählte Reise ist nur Anzeige; sie zählt für keinen
// Schritt (auch keinen einfachen Ort), nimmt niemanden mit und setzt den Abgabeort nicht.
test('Angriff Lohn ohne Tat: Lio folgt, der Erzähler „bringt sie zum Proktor“ und zurück zur Halle → kein Geleit, keine Halle; erst die Engine-Reise zahlt (gehalten, R18)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: LIP }, { t: 'folgt', id: STUDENTIN, an: true }])
  antwort(c, [{ t: 'reise', nach: AKADEMIE }, { t: 'reise', nach: H }], 'Im Hof der offenen Vorlesung nimmt der Proktor Lio in Empfang; danach geht Alaric zur Halle.')
  spielzug(c, [{ t: 'abgabe', id: ID }])
  assert.equal(falten(c).hier, LIP, 'die erzählte Reise bewegt die Engine nicht'); assert.ok(abgelehnt(c).includes('keine_halle'))
  assert.equal(eva(c).schritte.abhilfe.erfuellt, false, 'die Engine ist nie zur Akademie gereist'); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: AKADEMIE }]); heim(c)
  assert.equal(falten(c).gold, 150); assert.equal(falten(c).vertraege[ID].ergebnis.stufe, 'abhilfe')
})

test('Angriff Reihenfolge: Fundorte vor der Annahme besucht zählen nicht; falsche Orte allein zahlen nichts; erst die Ankunft am wahren Ort nach der Annahme bringt den Befund (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag('brut') }, { t: 'reise', nach: MOON }, { t: 'reise', nach: H }, { t: 'annahme', id: ID }])
  assert.equal(falten(c).wesen[MUTTER], undefined); assert.equal(eva(c).schritte.pfuetzen.erfuellt, false)
  spielzug(c, [{ t: 'reise', nach: SPILL }, { t: 'folgt', id: WART, an: true }, { t: 'reise', nach: LIP }, { t: 'reise', nach: AKADEMIE }])
  assert.equal(falten(c).wesen[WART].ort, AKADEMIE, 'der Pegelwart ist wirklich mitgegangen (R19: folgt nur vor Ort)')
  heim(c); assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: MOON }]); assert.equal(falten(c).wesen[MUTTER].stufe, 6)
  spielzug(c, [{ t: 'ende', id: MUTTER, wie: 'getoetet', von: 'pc' }]); heim(c); assert.equal(falten(c).gold, 150)
})

test('Angriff Lohn ohne Tat: ein Schürfbrief vom Seven-Colours-Markt, Gallert eines wilden Schleims und ein erzählter Pegelwart mit eigener ID binden nicht (gehalten)', () => {
  const a = start('grabung'); spielzug(a, [{ t: 'reise', nach: LIP }, { t: 'ding', id: 'haendler.glassmere.seven-colours.schuerfbrief', name: 'Schürfbrief mit Siegel des Blue Rod', halter: 'pc' }])
  heim(a); assert.equal(falten(a).gold, 0); assert.equal(eva(a).schritte.beleg.erfuellt, false)
  const b = start('brut'); spielzug(b, [{ t: 'reise', nach: MOON }, { t: 'wesen', id: 'wild.schleim.1', name: 'Schleim', familie: 'slime', gebiet: 'cael-05d', stufe: 4 },
    { t: 'ende', id: 'wild.schleim.1', wie: 'getoetet', von: 'pc' }, { t: 'ding', id: 'beute.schleimgallert.1', name: 'Ballen Brutgallert', halter: 'pc' }])
  heim(b); assert.equal(falten(b).gold, 0); assert.equal(eva(b).schritte.beleg.erfuellt, false)
  const c = start('pegel')
  antwort(c, [{ t: 'wesen', id: 'npc.odo', name: 'Odo Fenn, Pegelwart der Blauen Mäntel' }, { t: 'wesen', id: MUTTER, name: 'Brutmutter' }], 'Odo Fenn kommt Alaric am Ufer entgegen.')
  assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
  spielzug(c, [{ t: 'folgt', id: 'npc.odo', an: true }, { t: 'reise', nach: AKADEMIE }]); heim(c)
  assert.equal(eva(c).schritte.abhilfe.erfuellt, false); assert.equal(falten(c).gold, 0)
})

test('Angriff Doppelter Lohn: Lio vor dem Proktor und der Schürfbrief am Schalter → eine Zahlung („Ursache abgestellt“); doppelte Abgabe, Swipe und Reload danach (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: LIP }, { t: 'gibt', id: BRIEF, an: 'pc' }, { t: 'folgt', id: STUDENTIN, an: true },
    { t: 'reise', nach: AKADEMIE }, { t: 'folgt', id: STUDENTIN, an: false }])
  heim(c); spielzug(c, [{ t: 'abgabe', id: ID }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Der Proktor zahlt eine Belohnung obendrauf.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 150); assert.equal(s.xp, 750); assert.equal(s.auszahlungen, 1)
  assert.equal(s.vertraege[ID].ergebnis.stufe, 'abhilfe'); assert.equal(s.dinge[BRIEF].halter, 'gilde'); assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_aktiv'))
})

test('Angriff Revision: Die Fassung hängt nur an Kampagnensaat und Abenteuer-ID; Aushangtag, Edit nach dem Befund und Reload würfeln nicht neu (gehalten)', () => {
  const gezogen = new Set()
  for (let i = 0; i < 30; i++) {
    const k = { saat: `rt${i}` }, f = fassungFuer(k, meta)
    assert.equal(fassungFuer(k, meta), f); gezogen.add(f)
    assert.deepEqual(modulVertrag({ meta, vertrag }, k, 1).buehne, modulVertrag({ meta, vertrag }, k, 7).buehne, 'gleiche Wahrheit an jedem Aushangtag')
  }
  assert.deepEqual([...gezogen].sort(), [...meta.fassungen].sort(), 'jede Fassung kommt vor')
  const c = start('pegel'); const i = spielzug(c, [{ t: 'reise', nach: SPILL }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Die Latte ist sauber, es müssen die Studenten sein.' }], 'B')
  bearbeite(c, i, [{ t: 'reise', nach: SPILL }, { t: 'gibt', id: BUCH, an: 'pc' }])
  const s = falten(neuLaden(c)); assert.equal(s.dinge[BUCH].halter, 'pc'); assert.equal(s.wesen[STUDENTIN], undefined)
  assert.equal(s.vertraege[ID].buehne[0].fakt, vertrag('pegel').buehne[0].fakt)
  heim(c); assert.equal(falten(c).gold, 110)
})

test('Angriff Fremde: In „brut“ vertreiben Fremde die Brutmutter; der Beleg zahlt noch; die Abhilfe nachträglich „mit erzählt“ zu holen geht nicht (gehalten)', () => {
  const c = start('brut'); spielzug(c, [{ t: 'reise', nach: MOON }, { t: 'ende', id: MUTTER, wie: 'geflohen', von: 'fremd' }])
  antwort(c, [{ t: 'ende', id: MUTTER, wie: 'getoetet', von: 'pc' }, { t: 'behauptung', text: 'Alaric stellt die Brutmutter selbst.' }])
  assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  spielzug(c, [{ t: 'ende', id: MUTTER, wie: 'getoetet', von: 'pc' }]); assert.ok(abgelehnt(c).includes('schon_beendet'))
  spielzug(c, [{ t: 'gibt', id: GALLERT, an: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 110); assert.equal(s.vertraege[ID].ergebnis.stufe, 'beleg')
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.2 (Stapel S4)

test('Angriff aus der Ferne (R19/R20): Lio am Singing Lip gesehen, von der Akademie aus „mitgenommen“, ihr Schürfbrief und der Brutgallert aus der Ferne „genommen“, der erzählte Fundort zählt nicht → nicht_vor_ort; Lio reist im Gefolge mit (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: LIP }, { t: 'reise', nach: AKADEMIE }, { t: 'folgt', id: STUDENTIN, an: true }, { t: 'gibt', id: BRIEF, an: 'pc' }])
  assert.equal(abgelehnt(c).filter(x => x === 'nicht_vor_ort').length, 2); assert.equal(falten(c).wesen[STUDENTIN].ort, LIP)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'reise', nach: AKADEMIE }]); assert.equal(eva(c).schritte.abhilfe.erfuellt, false, 'Lio ist nie mitgereist')
  spielzug(c, [{ t: 'reise', nach: LIP }, { t: 'folgt', id: STUDENTIN, an: true }, { t: 'reise', nach: AKADEMIE }])
  assert.equal(falten(c).wesen[STUDENTIN].ort, AKADEMIE, 'das Gefolge reist mit'); heim(c); assert.equal(falten(c).gold, 150)
  const b = start('brut'); antwort(b, [{ t: 'reise', nach: MOON }], 'Alaric watet durch die Spiegelpfützen.')
  spielzug(b, [{ t: 'gibt', id: GALLERT, an: 'pc' }]); assert.equal(falten(b).dinge[GALLERT], undefined, 'erzählt ist kein Fundort (R18)')
  spielzug(b, [{ t: 'reise', nach: MOON }, { t: 'reise', nach: SPILL }, { t: 'gibt', id: GALLERT, an: 'pc' }, { t: 'ende', id: MUTTER, wie: 'geflohen', von: 'pc' }])
  assert.equal(abgelehnt(b).filter(x => x === 'nicht_vor_ort').length, 2); assert.equal(falten(b).dinge[GALLERT].halter, MOON)
  heim(b); assert.equal(falten(b).gold, 0)
})

test('Angriff Kanon: kein Countdown im Aushang, kein Schaden ohne Eingreifen, nur Gold und XP, Gegner auf Engine-Ankern, Personen als Ziel mit Eintrag (gehalten)', () => {
  assert.ok(!/\d/.test(meta.aushang) && !/stunde/i.test(meta.aushang)); assert.match(meta.ohneEingreifen, /Niemand kommt dadurch zu Schaden/)
  assert.equal(vertrag.length, 0, 'der Vertrag kennt keine Eingabe über Alaric, nur die Fassung als Vorgabe')
  const ent212 = meta.kanon.filter(k => k.startsWith('ENT-212')).join(' ')
  for (const f of meta.fassungen) {
    const v = vertrag(f)
    for (const w of v.wege) assert.deepEqual(Object.keys(w).filter(k => !['id', 'name', 'braucht', 'wahl', 'tabu', 'gold', 'xp'].includes(k)), [])
    for (const x of v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen')) {
      assert.ok(x.familie ? welt.monster.some(m => m.id === x.familie) : NPC.includes(x.vorlage), x.name)
      const ziel = v.schritte.some(st => st.ziel === x.id || (st.mit === x.id && x.rolle !== 'schuetzling'))
      if (x.vorlage && (x.rolle === 'gegner' || ziel)) assert.ok(x.name.split(/[\s,]+/).some(w => w.length >= 3 && /^\p{Lu}/u.test(w) && ent212.includes(w)), `${f}: ${x.name}`)
    }
  }
})
