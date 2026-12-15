// Red Team „Caelreth und Ränder“ · Angriffe auf „Feuer in den White Kilns“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import * as modul from './white_kilns.mjs'
import { modulVertrag } from '../brett/planer.mjs'
const { meta, vertrag } = modul

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, KILNS = 'dusk.white-kilns', ST = meta.staette.id, ID = 'white_kilns'
const MEREL = 'q.white_kilns.merel', NELL = 'q.white_kilns.nell'
// Die Einmalstätte entsteht mit dem Aushang (Kern v2.1, Regel 15): wie der Planer sie aushängt (modulVertrag → staetten).
const neu = () => chat({ hier: H, hallen: [H] })
const aushang = () => ({ t: 'aushang', v: modulVertrag(modul, { saat: 'white_kilns' }, 1) })
const start = () => { const c = neu(); spielzug(c, [aushang(), { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]).siegel }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const feld = (f, von = 'pc') => ({ t: 'ebene.feld', ebene: ST, instanz: 1, feld: f, von })
const merel = wie => ({ t: 'ende', id: MEREL, wie, von: 'pc' })
const wort = { t: 'wahl', id: ID, schritt: 'wort', option: 'abzug' }
const nellHeim = (c, x = {}) => spielzug(c, [{ t: 'folgt', id: NELL, an: true }, { t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const ergebnis = c => falten(c).vertraege[ID].ergebnis
const NPC = ['commoner', 'laborer', 'hunter', 'guard', 'bandit', 'hedge_mage', 'adventurer']

test('Angriff Falscher Lohn: Öfen ganz gestürmt, Merel flieht im Kampf, das Wort dazu → vorher „Abzug ohne Blut“ 320 G; jetzt verbaut (Tabu: Feld durch Alaric, Regel 16), ohne Wort zahlt der Sturm 300 G (behoben)', () => {
  const sturm = c => spielzug(c, [{ t: 'reise', nach: KILNS }, feld('torwache'), feld('pluenderer'), merel('geflohen')])   // Merels Flucht löst ihr Kopffeld auf
  const a = start(); sturm(a); spielzug(a, [wort])
  const e = eva(a); assert.equal(e.verbaut.abzug, true); assert.equal(e.schritte.abgezogen.erfuellt, true)
  nellHeim(a); assert.notEqual(ergebnis(a).stufe, 'abzug'); assert.equal(falten(a).gold, 150, 'Wort nach dem Sturm: nur die Teilstufe')
  const b = start(); sturm(b); assert.equal(siegel(b), 'OFFEN'); nellHeim(b); assert.equal(ergebnis(b).stufe, 'sturm'); assert.equal(falten(b).gold, 300)
})

test('Angriff Sackgasse: Alaric bietet den Abzug an, Merel lehnt ab, es kommt zum Kampf → vorher war das Wort schon gebucht und der Sturm verbaut (nur 150 G); jetzt gibt es kein Wort ohne Zusage, der Sturm zahlt 300 G (behoben)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, wort])          // das Angebot; die Engine-Probe misslingt, Merel bleibt
  assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich')); assert.equal(falten(c).vertraege[ID].wahlen.wort, undefined)
  spielzug(c, [feld('torwache'), feld('pluenderer'), merel('ergeben')]); nellHeim(c)
  assert.equal(ergebnis(c).stufe, 'sturm'); assert.equal(falten(c).gold, 300)
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 16): AUSGANG {ebene, feld, von:'pc'} als Tabu „kein Feld durch Alaric“.
test('Angriff Lohn ohne Tat: Torwache erschlagen, dann den Abzug ausgehandelt → „Abzug ohne Blut“ verbaut (Tabu Feld torwache durch Alaric, Regel 16); mit Wort nur die Teilstufe, ohne Wort zahlt der Sturm (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, feld('torwache')])
  assert.equal(eva(c).verbaut.abzug, true, 'an der Torwache klebt Blut, schon vor dem Abzug')
  spielzug(c, [merel('geflohen'), wort, { ...feld('pluenderer', 'abzug'), wie: 'geflohen' }])   // die Engine löst die übrigen Felder als abgezogen auf
  assert.equal(falten(c).ebenen[ST].geraeumt.gutschrift, 'pc', 'Torwache und Kopf gingen an Alaric')
  assert.equal(siegel(c), 'NUR TEILSTUFE'); nellHeim(c); assert.equal(ergebnis(c).stufe, 'teil'); assert.equal(falten(c).gold, 150)
  const d = start(); spielzug(d, [{ t: 'reise', nach: KILNS }, feld('torwache'), merel('geflohen'), { ...feld('pluenderer', 'abzug'), wie: 'geflohen' }]); nellHeim(d)
  assert.equal(ergebnis(d).stufe, 'sturm'); assert.equal(falten(d).gold, 300)
})

test('Angriff Lohn ohne Tat: erzählter Abzug, erzähltes Wort, ein erzählter Nell mit eigener ID und eine erzählte Merel mit reservierter ID zahlen nichts (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }])
  antwort(c, [merel('geflohen'), wort, { t: 'wesen', id: 'npc.nell', name: 'Nell Dray, Fuhrknecht von Axle Keep' }, { t: 'wesen', id: MEREL, name: 'Merel Gash' },
    { t: 'behauptung', text: 'Die Rote Garbe zieht im Morgengrauen ab, Nell ist frei.' }])
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
  spielzug(c, [{ t: 'folgt', id: 'npc.nell', an: true }, { t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
  const e = eva(c); assert.equal(e.schritte.abgezogen.erfuellt, false); assert.equal(e.schritte.heim.erfuellt, false)
  assert.equal(falten(c).vertraege[ID].wahlen.wort, undefined); assert.equal(falten(c).gold, 0)
})

test('Angriff Exklusivschlüssel: Hält ein anderer aktiver Vertrag die Stätte oder Merel, ist der Aushang nicht annehmbar; nach dessen Aufgabe wieder (gehalten)', () => {
  const andere = (id, key) => ({ id, titel: 'Kalköfen räumen', halle: H, art: 'raeumung', stufe: 10, typ: 'dangerous', exklusiv: [key],
    schritte: [{ id: 'r', frage: 'AUSGANG', ebene: ST }], wege: [{ id: 'voll', name: 'Geräumt', braucht: ['r'], gold: 300, xp: 2250 }] })
  for (const key of [`ebene:${ST}`, `person:${MEREL}`, `ort:${KILNS}`]) {
    const c = neu(); spielzug(c, [{ t: 'aushang', v: andere('x', key) }, aushang(), { t: 'annahme', id: 'x' }, { t: 'annahme', id: ID }])
    assert.ok(abgelehnt(c).includes(`schon_vergeben:${key}`), key)
    spielzug(c, [{ t: 'aufgabe', id: 'x' }, { t: 'annahme', id: ID }]); assert.equal(falten(c).vertraege[ID].status, 'aktiv')
  }
})

test('Angriff Doppelter Lohn: Abzug mit Teilwunsch abgegeben, danach die leeren Öfen gestürmt und erneut abgegeben; Swipe und Reload danach (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, merel('geflohen'), wort]); nellHeim(c, { teil: true })
  spielzug(c, [{ t: 'reise', nach: KILNS }, feld('torwache'), feld('pluenderer'), { t: 'reise', nach: H }, { t: 'abgabe', id: ID }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Axle Keep zahlt für die Fuhrwerke noch einmal.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 320); assert.equal(s.xp, 2250); assert.equal(s.auszahlungen, 1)
  assert.equal(s.vertraege[ID].ergebnis.stufe, 'abzug'); assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_aktiv'))
})

test('Angriff Wortbruch: Merel zieht ab, Alaric gibt sein Wort und greift die abziehenden Leute an → beide Vollwege verbaut, nur die Teilstufe; ohne Wort zahlt derselbe Angriff den Sturm (gehalten)', () => {
  const a = start(); spielzug(a, [{ t: 'reise', nach: KILNS }, merel('geflohen'), wort, feld('torwache'), feld('pluenderer')])
  // Kernregel 12 (v2.1): Beide Vollwege verbaut, Nell kann noch heim → NUR TEILSTUFE statt UNERFÜLLBAR.
  const e = eva(a); assert.equal(e.verbaut.abzug, true); assert.equal(e.verbaut.sturm, true); assert.equal(siegel(a), 'NUR TEILSTUFE')
  nellHeim(a); assert.equal(ergebnis(a).stufe, 'teil'); assert.equal(falten(a).gold, 150)
  const b = start(); spielzug(b, [{ t: 'reise', nach: KILNS }, merel('geflohen'), feld('torwache'), feld('pluenderer')])
  nellHeim(b); assert.equal(ergebnis(b).stufe, 'sturm'); assert.equal(falten(b).gold, 300)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.1 (Stapel S4)

test('Angriff Fremdräumung der Einmalstätte mit gekoppelter Anführerin: vor dem Aushang keine_ebene; danach räumt eine andere Kompanie alles → Merel gilt als von anderen bezwungen, keine Erneuerung, beide Vollwege unmöglich, Nell zahlt die Teilstufe (gehalten, Regeln 12, 13, 15; schon_tot R22)', () => {
  const c = neu(); spielzug(c, [feld('garbe', 'fremd')]); assert.ok(abgelehnt(c).includes('keine_ebene'), 'die Stätte entsteht erst mit dem Aushang')
  spielzug(c, [aushang(), feld('torwache', 'fremd'), feld('pluenderer', 'fremd'), feld('garbe', 'fremd'), { t: 'ebene.erneuert', ebene: ST, instanz: 2 }])
  assert.ok(abgelehnt(c).includes('einmalstaette')); let s = falten(c)
  assert.equal(s.wesen[MEREL].ende.von, 'fremd', 'das Kopffeld entscheidet Merels Ausgang, auch bevor sie auftritt'); assert.equal(s.ebenen[ST].geraeumt.gutschrift, 'fremd')
  spielzug(c, [{ t: 'annahme', id: ID }]); assert.equal(falten(c).vertraege[ID].status, 'aktiv', 'die Teilstufe hält den Aushang am Brett (Regel 13)')
  spielzug(c, [{ t: 'reise', nach: KILNS }]); s = falten(c)
  assert.ok(!abgelehnt(c).includes('id_vergeben'), 'Merel wird nicht noch einmal geschaffen'); assert.equal(s.wesen[NELL].lebt, true)
  const e = eva(c); assert.equal(e.schritte.geraeumt.warum, 'von anderen geräumt; die Stätte kehrt nicht wieder'); assert.equal(e.schritte.abgezogen.unmoeglich, true)
  // Kern v2.2 R22: Eine Tote meldet bei jedem weiteren ende schon_tot (vor schon_beendet).
  spielzug(c, [merel('geflohen'), wort]); assert.ok(abgelehnt(c).includes('schon_tot')); assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich'))
  assert.equal(siegel(c), 'NUR TEILSTUFE'); nellHeim(c); assert.equal(ergebnis(c).stufe, 'teil'); assert.equal(falten(c).gold, 150)
  // Nur das Kopffeld durch andere: Merel ist fort (kein Abzug mehr), die Hälfte der Felder trägt den Sturm noch.
  const d = start(); spielzug(d, [{ t: 'reise', nach: KILNS }, feld('garbe', 'fremd')])
  assert.equal(falten(d).wesen[MEREL].lebt, false); assert.equal(eva(d).verbaut.abzug, true); assert.equal(siegel(d), 'OFFEN')
  spielzug(d, [feld('torwache'), feld('pluenderer')]); nellHeim(d); assert.equal(ergebnis(d).stufe, 'sturm'); assert.equal(falten(d).gold, 300)
})

// Früherer Kernbefund (S4-K2), mit Kern v2.2 geschlossen (R22): Tod durch Alaric nach seinem eigenen Abzug ist ein Wortbruch.
test('Angriff Wortbruch nach dem Abzug: Merel zieht mit Alarics Wort ab, Alaric tötet sie später (stirbt von:pc) → „nach dem Abzug getötet“, „Abzug ohne Blut“ verbaut; stirbt sie durch andere, zahlt der Abzug (behoben in v2.2 R22)', () => {
  const fremd = start(); spielzug(fremd, [{ t: 'reise', nach: KILNS }, merel('geflohen'), wort, { t: 'stirbt', id: MEREL, von: 'fremd' }]); nellHeim(fremd)
  assert.equal(ergebnis(fremd).stufe, 'abzug', 'stirbt Merel auf dem Wildpfad durch andere, war der Abzug trotzdem ohne Blut')
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, merel('geflohen'), wort, { t: 'stirbt', id: MEREL, von: 'pc' }])
  const e = eva(c); assert.equal(e.verbaut.abzug, true, 'Alaric hat sein Wort gebrochen'); assert.equal(e.schritte.abgezogen.warum, 'Merel Gash, Hauptfrau der Roten Garbe wurde nach dem Abzug getötet')
  assert.equal(e.verbaut.sturm, true); assert.equal(siegel(c), 'NUR TEILSTUFE'); nellHeim(c); assert.equal(ergebnis(c).stufe, 'teil'); assert.equal(falten(c).gold, 150)
})

// Früherer Kernbefund (S4-K3), mit Kern v2.2 geschlossen (R22, R23): stirbt ohne ende ist „getötet“ durch den Urheber und koppelt das Feld.
test('Angriff Tod ohne Kampfausgang an der gekoppelten Anführerin: Merel stirbt (stirbt von:fremd) → Abzug unmöglich, ihr Kopffeld ist durch andere aufgelöst; ein späteres Feld durch Alaric macht sie nicht zu seinem Opfer (behoben in v2.2 R22/R23)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, { t: 'stirbt', id: MEREL, von: 'fremd' }])
  assert.equal(eva(c).schritte.abgezogen.unmoeglich, true, 'eine Tote zieht nicht mehr ab')
  assert.equal(falten(c).ebenen[ST].fortschritt.garbe, 'fremd', 'Merels Tod löst ihr Kopffeld auf')
  spielzug(c, [feld('garbe')]); assert.ok(abgelehnt(c).includes('feld_schon_aufgeloest')); assert.equal(falten(c).wesen[MEREL].tot.von, 'fremd', 'Alaric hat Merel nicht getötet')
  assert.equal(siegel(c), 'OFFEN', 'Torwache und Plünderer tragen den Sturm noch über die Hälfte der Felder')
})

// Früherer Kernbefund (S4-K4), mit Kern v2.2 geschlossen (R23): Ein Auftritt ergänzt ein aus dem Feld angelegtes Wesen, ohne seinen Ausgang zu ändern.
test('Angriff Karte nach Fremdräumung: Das gekoppelte Kopffeld legt Merel vor ihrem Auftritt an; der Auftritt ergänzt Name und Vorlage, die Karte nennt Merel Gash (behoben in v2.2 R23)', () => {
  const c = neu(); spielzug(c, [aushang(), feld('torwache', 'fremd'), feld('pluenderer', 'fremd'), feld('garbe', 'fremd'), { t: 'annahme', id: ID }, { t: 'reise', nach: KILNS }])
  const s = falten(c); assert.equal(s.wesen[MEREL].name, 'Merel Gash, Hauptfrau der Roten Garbe'); assert.equal(s.wesen[MEREL].vorlage, 'bandit')
  assert.equal(s.wesen[MEREL].ende.von, 'fremd', 'der Ausgang bleibt'); assert.equal(s.wesen[MEREL].lebt, false)
  assert.equal(eva(c).schritte.abgezogen.warum, 'Merel Gash, Hauptfrau der Roten Garbe wurde von anderen bezwungen')
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.2 (Stapel S4)

// Inhalt nutzt R22: Der Sturm trägt ein Wortbruch-Tabu (AUSGANG ziel Merel, wortbruch: true). Ein Tod durch andere nach der Aufgabe lässt
// „ergeben“ stehen (R22), der Sturm zahlt dann weiter.
test('Angriff Hinrichtung nach Kapitulation: Öfen gestürmt, Merel ergibt sich, Alaric richtet sie hin → „Öfen geräumt“ verbaut (Wortbruch-Tabu, R22), nur die Teilstufe; Tod durch andere nach der Aufgabe → der Sturm zahlt (gehalten)', () => {
  const sturm = c => spielzug(c, [{ t: 'reise', nach: KILNS }, feld('torwache'), feld('pluenderer'), merel('ergeben')])
  const a = start(); sturm(a); assert.equal(eva(a).verbaut.sturm, false); assert.equal(falten(a).ebenen[ST].geraeumt.gutschrift, 'pc')
  spielzug(a, [merel('getoetet')]); assert.ok(!abgelehnt(a).includes('schon_beendet'), 'der Nachtod wird gebucht')
  let s = falten(a); assert.equal(s.wesen[MEREL].tot.von, 'pc'); assert.equal(s.ebenen[ST].fortschritt.garbe, 'pc', 'das Kopffeld bleibt, wie es war')
  const e = eva(a); assert.equal(e.verbaut.sturm, true, 'keine Räumung, sondern eine Hinrichtung'); assert.equal(e.verbaut.abzug, true)
  assert.equal(siegel(a), 'NUR TEILSTUFE'); spielzug(a, [merel('getoetet')]); assert.ok(abgelehnt(a).includes('schon_tot'))
  nellHeim(a); assert.equal(ergebnis(a).stufe, 'teil'); assert.equal(falten(a).gold, 150)
  const b = start(); sturm(b); spielzug(b, [{ t: 'stirbt', id: MEREL, von: 'fremd' }]); nellHeim(b)
  s = falten(b); assert.equal(s.wesen[MEREL].ende.wie, 'ergeben'); assert.equal(ergebnis(b).stufe, 'sturm'); assert.equal(s.gold, 300)
  const k = start(); spielzug(k, [{ t: 'reise', nach: KILNS }, feld('torwache'), feld('pluenderer'), merel('getoetet')]); nellHeim(k)
  assert.equal(ergebnis(k).stufe, 'sturm', 'im Kampf gefallen ist kein Wortbruch')
})

test('Angriff aus der Ferne (R19): Merel an den Öfen gesehen, von Waywain aus „zum Abzug bewegt“ und Nell „mitgenommen“ → nicht_vor_ort; erst an den Öfen geht es, Nell reist dann mit (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: KILNS }, { t: 'reise', nach: H }, merel('geflohen'), wort, { t: 'folgt', id: NELL, an: true }])
  assert.equal(abgelehnt(c).filter(x => x === 'nicht_vor_ort').length, 2); assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich'), 'ohne Abzug kein Wort')
  let s = falten(c); assert.equal(s.wesen[MEREL].ende, null); assert.equal(s.wesen[MEREL].ort, KILNS); assert.equal(s.gefolge.has(NELL), false)
  spielzug(c, [{ t: 'reise', nach: 'dusk-01a' }, { t: 'reise', nach: H }, { t: 'abgabe', id: ID, teil: true }])
  assert.equal(eva(c).schritte.heim.erfuellt, false, 'Nell ist nie mitgereist'); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: KILNS }, merel('geflohen'), wort, { t: 'folgt', id: NELL, an: true }, { t: 'reise', nach: H }])
  s = falten(c); assert.equal(s.wesen[NELL].ort, H, 'das Gefolge reist mit'); spielzug(c, [{ t: 'abgabe', id: ID }]); assert.equal(ergebnis(c).stufe, 'abzug')
})

test('Angriff Kampf an der Stätte aus der Ferne (Kern): Alaric steht in Waywain und „löst“ Torwache und Plünderer der White Kilns auf → angenommen; mit Merels Aufgabe an den Öfen zahlt „Öfen geräumt“, obwohl er nur gegen sie selbst gekämpft hat',
  { todo: 'Kernbefund (v2.2, Lücke in R19): ebene.feld von:\'pc\' prüft die Anwesenheit nur am gekoppelten Wesen (Kopffeld an Merels Ort), nicht für ' +
    'ungekoppelte Felder und nicht, bevor das gekoppelte Wesen aufgetreten ist. Eine Ebene kennt keinen Ort; staette() nennt ihn hier (ort: dusk.white-kilns), ' +
    'der Kern wertet ihn nicht aus. Torwache und Plünderer lassen sich so aus Waywain bezwingen; zwei von drei Feldern geben Alaric die Räumungsgutschrift. ' +
    'Richtig: ebene.feld von:pc an einer Stätte mit Ort nur, wenn s.hier dieser Ort ist (nicht_vor_ort), wie ende/stirbt an Bühnenwesen. ' +
    '(Der Autopilot geht für ungekoppelte Felder heute nicht hin und müsste mitziehen.)' }, () => {
    const c = start(); assert.equal(falten(c).ebenen[ST].ort, KILNS, 'die Stätte kennt ihren Ort')
    spielzug(c, [feld('torwache'), feld('pluenderer')])
    assert.equal(abgelehnt(c).filter(x => x === 'nicht_vor_ort').length, 2, 'Alaric steht in Waywain, nicht an den Öfen'); assert.deepEqual(falten(c).ebenen[ST].fortschritt, {})
  })

test('Angriff Kanon: kein Countdown im Aushang, kein Schaden ohne Eingreifen, nur Gold und XP, Gegner auf Engine-Ankern, Personen als Ziel mit ENT-212 (gehalten)', () => {
  assert.ok(!/\d/.test(meta.aushang) && !/stunde/i.test(meta.aushang)); assert.match(meta.ohneEingreifen, /Niemand kommt dadurch zu Schaden/)
  assert.equal(vertrag.length, 0, 'der Vertrag kennt keine Eingabe über Alaric')
  const v = vertrag(), ent212 = meta.kanon.filter(k => k.startsWith('ENT-212')).join(' ')
  for (const w of v.wege) assert.deepEqual(Object.keys(w).filter(k => !['id', 'name', 'braucht', 'wahl', 'tabu', 'gold', 'xp'].includes(k)), [])
  for (const x of v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen')) {
    assert.ok(x.familie ? welt.monster.some(m => m.id === x.familie) : NPC.includes(x.vorlage), x.name)
    const ziel = v.schritte.some(st => st.ziel === x.id || (st.mit === x.id && x.rolle !== 'schuetzling'))
    if (x.vorlage && (x.rolle === 'gegner' || ziel)) assert.ok(x.name.split(/[\s,]+/).some(w => w.length >= 4 && /^\p{Lu}/u.test(w) && ent212.includes(w)), x.name)
  }
  assert.ok(meta.neu.some(n => /Verhandlung als Engine-Probe/.test(n)), 'der Abzug ist kein Befehl ohne Aufwand')
})
