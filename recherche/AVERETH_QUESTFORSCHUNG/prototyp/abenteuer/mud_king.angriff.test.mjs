// Red Team „Thornfell und Long Fen“ · Angriffe auf „Der Schlammkönig vom Broken Stern“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './mud_king.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const atlas = new Map([...welt.siedlungen, ...welt.orte, ...welt.gebiete, ...welt.dungeons, ...welt.landschaften].map(x => [x.id, x]))
const H = meta.halle, STERN = 'dusk.broken-stern', HALF_OAR = 'dusk.half-oar', LOCH = 'dusk.mud-king'
const KOENIG = 'q.mud_king.koenig', MUNA = 'q.mud_king.muna'
const start = (welt0 = {}) => { const c = chat({ hier: H, hallen: [H], ...welt0 }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: meta.id }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[meta.id]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const wahl = option => ({ t: 'wahl', id: meta.id, schritt: 'handel', option })
const rinne = [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }]
const heim = c => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])

test('Angriff Billiger Weg: Munas Preis wurde nie gebucht (Rinne netto 320 > Kampf 300, „zahlen“ ohne einen Heller). Jetzt bucht die Wahl 40 G, ohne Guthaben gibt es sie nicht (behoben; Kern v2.2 WAHL-Preis)', () => {
  const bote = { id: 'bote', titel: 'Botengang nach Reedcross', halle: H, art: 'geleit', stufe: 1, typ: 'minor',
    schritte: [{ id: 'hin', frage: 'ORT', ort: 'town.reedcross' }], wege: [{ id: 'voll', name: 'Erledigt', braucht: ['hin'], gold: 100, xp: 100 }] }
  const c = start(); spielzug(c, [{ t: 'aushang', v: bote }, { t: 'annahme', id: 'bote' }, { t: 'reise', nach: 'town.reedcross' }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'bote' }])
  spielzug(c, rinne); heim(c)
  assert.equal(falten(c).gold, 100 + 320 - 40, 'Munas vierzig Gold sind bezahlt')
  const v = vertrag(), netto = v.wege.find(w => w.id === 'rinne').gold - v.schritte.find(x => x.id === 'handel').preis.zahlen
  assert.ok(netto < v.wege.find(w => w.id === 'vertrieben').gold && netto > v.wege.find(w => w.id === 'erlegt').gold, 'netto 280: zwischen Vertreiben und Erlegen')
  const d = start(); spielzug(d, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen')])
  let s = falten(d); assert.equal(s.vertraege[meta.id].wahlen.handel, undefined, 'ohne Gold kein Handel'); assert.ok(abgelehnt(d).includes('kein_guthaben'))
  assert.equal(s.wesen[MUNA], undefined, 'ohne Handel kein Floß'); assert.equal(s.gold, 0)
  const e = start({ gold: 39 }); spielzug(e, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen'), wahl('kaempfen')])
  s = falten(e); assert.equal(s.vertraege[meta.id].wahlen.handel.option, 'kaempfen', 'ein Heller zu wenig: nur noch Kampf'); assert.equal(s.gold, 39)
})

test('Angriff Preis und Revisionen: Erzählt gezahlt zählt nicht, Swipe nimmt keine Zahlung zurück, ein Edit schon – und kein Preis wird zweimal gebucht (gehalten; Kern v2.2 WAHL-Preis, Revisionen)', () => {
  const c = start({ gold: 40 }); spielzug(c, [{ t: 'reise', nach: HALF_OAR }])
  antwort(c, [wahl('zahlen')], 'Alaric zählt Muna vierzig Gold in die Hand.'); assert.equal(falten(c).gold, 40); assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  const i = spielzug(c, [wahl('zahlen')]); antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Muna gibt das Gold zurück.' }], 'B')
  let s = falten(neuLaden(c)); assert.equal(s.gold, 0); assert.equal(s.ausgaben.length, 1)
  spielzug(c, [wahl('zahlen')]); s = falten(c); assert.equal(s.gold, 0, 'zweite Wahl: schon_entschieden, nichts doppelt gebucht'); assert.ok(abgelehnt(c).includes('schon_entschieden'))
  bearbeite(c, i, [wahl('kaempfen')]); s = falten(c); assert.equal(s.gold, 40); assert.equal(s.ausgaben.length, 0); assert.equal(s.wesen[MUNA], undefined)
})

test('Angriff Unfaire Sackgasse: Muna hat das erste Floß durch die Rinne gebracht, folgt weiter und fällt auf dem Heimweg – die Rinne bleibt erfüllt (gehalten; Leben bei der Ankunft)', () => {
  const c = start({ gold: 40 }); spielzug(c, rinne); assert.equal(eva(c).weg?.id, 'rinne')
  spielzug(c, [{ t: 'reise', nach: 'dusk-12a' }, { t: 'stirbt', id: MUNA }]); heim(c)
  assert.equal(falten(c).gold, 320)
})

test('Angriff Lohn ohne Tat: erzählte Fahrt durch die Rinne, erzähltes Folgen Munas und eine erzählte Wahl zahlen nichts – die erzählte Ankunft auch nicht, solange die Antwort steht (gehalten; v2.2 R18)', () => {
  const c = start({ gold: 40 }); spielzug(c, [{ t: 'reise', nach: HALF_OAR }])
  antwort(c, [wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }, { t: 'behauptung', text: 'Alaric legt Muna vierzig Gold in die Hand.' }])
  assert.equal(falten(c).vertraege[meta.id].wahlen.handel, undefined); assert.deepEqual(abgelehnt(c), ['nur_befehlsphase', 'nur_befehlsphase'])
  spielzug(c, [wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }])
  antwort(c, [{ t: 'reise', nach: LOCH }], 'Muna stakt das erste Floß durch die alte Rinne.')
  assert.equal(eva(c).schritte.rinne.erfuellt, false, 'Geleit nur aus Engine-Reisen: die erzählte Fahrt nimmt Muna nicht mit')
  wische(c, [], 'Muna wartet auf den Morgen.')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(neuLaden(c)); assert.equal(s.gold, 0); assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.rinne.erfuellt, false)
})

test('Angriff Doppelter Lohn: König vertrieben und Rinne gefahren zahlt einen Weg (TABU); keine Jagd in Eel Tongue zählt den König; ein zweiter Vertrag auf ihn ist gesperrt (gehalten)', () => {
  const jagd = fam => ({ id: `jagd_${fam}`, titel: `${fam} in Eel Tongue`, halle: H, art: 'jagd', stufe: 10, typ: 'standard',
    schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: fam, gebiet: 'dusk-12c', n: 1, wie: ['getoetet', 'geflohen'] }], wege: [{ id: 'voll', name: 'Erlegt', braucht: ['jagd'], gold: 300, xp: 1500 }] })
  const c = start({ gold: 40 })
  spielzug(c, [{ t: 'aushang', v: jagd('armored_beast') }, { t: 'aushang', v: jagd('aquatic') }, { t: 'annahme', id: 'jagd_armored_beast' }, { t: 'annahme', id: 'jagd_aquatic' },
    { t: 'aushang', v: { ...vertrag(), id: 'mud_king_kopie' } }, { t: 'annahme', id: 'mud_king_kopie' },
    { t: 'reise', nach: STERN }, { t: 'ende', id: KOENIG, wie: 'geflohen', von: 'pc' }, ...rinne])
  let s = falten(c); assert.ok(abgelehnt(c).includes(`schon_vergeben:wesen:${KOENIG}`))
  assert.equal(auswerten(s, s.vertraege.jagd_armored_beast).schritte.jagd.warum, '0/1'); assert.equal(auswerten(s, s.vertraege.jagd_aquatic).schritte.jagd.warum, '0/1')
  assert.equal(eva(c).verbaut.rinne, true)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: 'jagd_armored_beast' }])
  s = falten(c); assert.equal(s.gold, 300); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'vertrieben')
})

test('Angriff Reihenfolge/Revision: „kämpfen“ gewählt und Muna trotzdem mitnehmen wollen – sie kommt gar nicht ans Floß, die Rinne bleibt verdeckt; ein Edit der Wahl nach der Rinne nimmt Fahrt und Zahlung zurück (gehalten; v2.2 R26, R27)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('kaempfen'), { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }])
  const e = eva(c); assert.equal(e.schritte.rinne.erfuellt, false); assert.equal(e.schritte.rinne.warum, 'noch nicht aufgedeckt')
  assert.equal(e.verbaut.rinne, true); assert.equal(e.bereit, false); assert.ok(abgelehnt(c).includes('nicht_da'), 'nach „kämpfen“ bleibt Muna am Half Oar')
  heim(c); assert.equal(falten(c).gold, 0)
  const d = start({ gold: 40 }); spielzug(d, [{ t: 'reise', nach: HALF_OAR }]); const i = spielzug(d, [wahl('zahlen')])
  spielzug(d, [{ t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }]); assert.equal(eva(d).weg.id, 'rinne')
  bearbeite(d, i, [wahl('kaempfen')])
  const s = falten(d); assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.rinne.erfuellt, false); assert.equal(auswerten(s, s.vertraege[meta.id]).verbaut.rinne, true)
  assert.equal(s.wesen[MUNA], undefined, 'nach dem Edit hat Alaric nie gezahlt: Muna steht nicht am Floß'); assert.equal(s.gold, 40)
})

test('Angriff Bühne (bedingte Auftritte): Zwei Auftritte auf demselben Auslöseschritt („zahlen“ und „kämpfen“) teilten sich die Aufdeckung – nach „kämpfen“ stand die Rinne auf der Karte. Jetzt merkt der Kern je Eintrag; das Modul führt beide Auftritte (behoben in v2.2 R27)', () => {
  assert.deepEqual(vertrag().buehne.filter(b => b.nach === 'handel').map(b => [b.id, b.zeigt ?? []]), [['gezahlt', ['rinne']], ['abgelehnt', []]])
  const c = start(); const i = spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('kaempfen')])
  let s = falten(c)
  assert.deepEqual(c.msgs[i].swipes[0].ereignisse.filter(e => e.t === 'buehne').map(e => e.eintrag), ['1', 'abgelehnt'])
  assert.match(s.vertraege[meta.id].gezeigt.handel?.fakt, /zuckt die Schultern/); assert.equal(s.vertraege[meta.id].auftritte.gezahlt, undefined)
  assert.ok(!ansicht(s, s.vertraege[meta.id]).schritte.some(x => x.id === 'rinne'), 'die Rinne bleibt verdeckt')
  assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.rinne.warum, 'noch nicht aufgedeckt'); assert.equal(s.wesen[MUNA], undefined)
  // Gegenprobe „zahlen“: nur der eigene Eintrag kommt, er zeigt die Rinne.
  const d = start({ gold: 40 }); const j = spielzug(d, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen')])
  s = falten(d)
  assert.deepEqual(d.msgs[j].swipes[0].ereignisse.filter(e => e.t === 'buehne').map(e => e.eintrag), ['1', 'gezahlt'])
  assert.ok(ansicht(s, s.vertraege[meta.id]).schritte.some(x => x.id === 'rinne')); assert.equal(s.vertraege[meta.id].auftritte.abgelehnt, undefined)
})

test('Angriff Fremde: Fremde vertreiben den König – Kampfwege verbaut, die Rinne bleibt eine eigene Tat und zahlt; kein TABU-Bruch durch Fremde (gehalten)', () => {
  const c = start({ gold: 40 }); spielzug(c, [{ t: 'reise', nach: STERN }, { t: 'ende', id: KOENIG, wie: 'geflohen', von: 'fremd' }])
  const e = eva(c); assert.deepEqual(e.verbaut, { rinne: false, vertrieben: true, erlegt: true }); assert.equal(e.unmoeglich, false)
  spielzug(c, rinne); heim(c); assert.equal(falten(c).gold, 320)
})

test('Angriff Abgabe außerhalb der Halle: In Ashbridge abgegeben, obwohl Spearbeck aushängt – Netzmodus zahlt wie das Produkt, Aushangmodus lehnt mit falsche_halle ab (gehalten; Abgabeort netz/aushang, Eigentümerentscheidung offen)', () => {
  // Standard 'netz': jede Gildenhalle nimmt die Abgabe an (Produkt: commands.js quest.turn_in → hallOf(s, s.scene.at)).
  const c = start({ hallen: [H, 'town.stadt_bild'], gold: 40 }); spielzug(c, rinne)
  spielzug(c, [{ t: 'reise', nach: 'town.stadt_bild' }, { t: 'abgabe', id: meta.id }])
  let s = falten(c); assert.equal(s.gold, 320); assert.equal(s.vertraege[meta.id].status, 'erledigt')
  // 'aushang': nur die aushängende Halle (Spearbeck); Ashbridge lehnt ab, Spearbeck zahlt.
  const d = start({ hallen: [H, 'town.stadt_bild'], gold: 40, abgabe: 'aushang' }); spielzug(d, rinne)
  spielzug(d, [{ t: 'reise', nach: 'town.stadt_bild' }, { t: 'abgabe', id: meta.id }])
  s = falten(d); assert.equal(s.gold, 0); assert.ok(abgelehnt(d).includes('falsche_halle')); assert.equal(s.vertraege[meta.id].status, 'aktiv')
  spielzug(d, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }]); assert.equal(falten(d).gold, 320)
  // In beiden Modi: am Loch (keine Halle) nie.
  const e = start({ hallen: [H, 'town.stadt_bild'], gold: 40, abgabe: 'aushang' }); spielzug(e, [...rinne, { t: 'abgabe', id: meta.id }]); assert.ok(abgelehnt(e).includes('keine_halle'))
})

test('Angriff Kanon: Tier als Ziel, Muna ist Schützling, kein Gegenstandslohn, Elite nur als Neuerung, kein Countdown, Gefahrgrad trägt L10, Zeit verschlimmert nichts (gehalten)', () => {
  for (const o of meta.orte) { const a = atlas.get(o.id); assert.ok(a && o.quelle === 'atlas', o.id); assert.ok(o.name.startsWith(a.name), `${o.id}: ${o.name}`) }
  assert.ok(atlas.get('town.reedcross').anker.some(a => a.name === 'Mooring House')); assert.equal(atlas.get(meta.gebiet).gefahr, 3); assert.ok(meta.stufe >= 8 && meta.stufe <= 11)
  assert.match(atlas.get('dusk-12').leitfauna, /Schnappschildkröten/)
  const v = vertrag(), schafft = v.buehne.flatMap(b => b.schafft)
  const koenig = schafft.find(x => x.id === KOENIG); assert.ok(welt.monster.some(m => m.id === koenig.familie)); assert.equal(koenig.vorlage, undefined)
  assert.equal(schafft.find(x => x.id === MUNA).rolle, 'schuetzling'); assert.ok(meta.neu.some(n => /Elite/.test(n)))
  for (const w of v.wege) assert.deepEqual(Object.keys(w).filter(k => !['id', 'name', 'braucht', 'wahl', 'tabu', 'gold', 'xp'].includes(k)), [])
  assert.equal(meta.typ, 'dangerous'); assert.ok(v.wege.some(w => w.braucht.some(id => v.schritte.find(x => x.id === id).frage === 'AUSGANG')))
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)|Uhr\b/)
  assert.match(meta.ohneEingreifen, /niemand kommt dadurch zu Schaden/); assert.equal(meta.kanon.length, 0); assert.ok(vertrag.length === 0)
  const c = start({ gold: 40 }); spielzug(c, [{ t: 'reise', nach: STERN }, { t: 'zeit', minute: 40 * 1440 }, { t: 'reise', nach: HALF_OAR }, wahl('zahlen')])
  const s = falten(c); assert.equal(s.wesen[KOENIG].stufe, 10); assert.equal(s.wesen[KOENIG].ende, null); assert.equal(s.wesen[MUNA].lebt, true)
})

test('Angriff Aufdeckung (v2.2 R26): Ohne „nach: oar“ wäre die verdeckte Wahl in v2.1 schon vor dem Half Oar möglich gewesen (Preis gebucht, Muna am Floß). Jetzt ist eine verdeckte Wahl vor ihrer Aufdeckung nicht wählbar, kein Gold wird gebucht (gehalten)', () => {
  const v = vertrag(); delete v.schritte.find(x => x.id === 'handel').nach
  const c = chat({ hier: H, hallen: [H], gold: 40 }); spielzug(c, [{ t: 'aushang', v }, { t: 'annahme', id: v.id }, { t: 'reise', nach: STERN }, wahl('zahlen')])
  let s = falten(c); assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich')); assert.equal(s.gold, 40); assert.equal(s.ausgaben.length, 0)
  assert.equal(s.wesen[MUNA], undefined); assert.equal(s.vertraege[v.id].wahlen.handel, undefined)
  spielzug(c, [{ t: 'reise', nach: HALF_OAR }, wahl('zahlen'), { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }]); heim(c)
  s = falten(c); assert.equal(s.gold, 320, 'nach der Aufdeckung: 40 − 40 + 320')
})

test('Angriff Ferne (v2.2 R19): den König vom Half Oar aus vertreiben, Muna vom Broken Stern aus aufs Floß holen – nicht_vor_ort; die Rinne ohne Muna im Gefolge zählt nicht (gehalten)', () => {
  const c = start({ gold: 40 }); spielzug(c, [{ t: 'reise', nach: STERN }, { t: 'reise', nach: HALF_OAR }, { t: 'ende', id: KOENIG, wie: 'geflohen', von: 'pc' }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort']); assert.equal(falten(c).wesen[KOENIG].ende, null)
  spielzug(c, [wahl('zahlen'), { t: 'reise', nach: STERN }, { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort']); assert.equal(falten(c).wesen[MUNA].ort, HALF_OAR, 'Muna wartet am Floß beim Half Oar')
  assert.match(eva(c).schritte.rinne.warum, /folgt ihm nicht/)
  spielzug(c, [{ t: 'reise', nach: HALF_OAR }, { t: 'folgt', id: MUNA, an: true }, { t: 'reise', nach: LOCH }]); heim(c)
  assert.equal(falten(c).gold, 320)
})

test('Angriff Wortbruch (v2.2 R22): Der König flieht aus der Enge (BEREIT, 300), Alaric setzt nach und erschlägt ihn – „nach dem Abzug getötet“: weder „vertrieben“ noch „erlegt“ zahlt, die Rinne verbietet das Tabu, UNERFÜLLBAR (gehalten; Standard: Wortbruch zahlt nicht)', () => {
  const c = start({ gold: 40 }); spielzug(c, [{ t: 'reise', nach: STERN }, { t: 'ende', id: KOENIG, wie: 'geflohen', von: 'pc' }])
  assert.equal(eva(c).weg.id, 'vertrieben')
  spielzug(c, [{ t: 'ende', id: KOENIG, wie: 'getoetet', von: 'pc' }])
  const e = eva(c); assert.deepEqual(e.verbaut, { rinne: true, vertrieben: true, erlegt: true })
  assert.match(e.schritte.vertrieben.warum, /nach dem Abzug getötet/); assert.match(e.schritte.erlegt.warum, /nach dem Abzug getötet/)
  const s = falten(c); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'UNERFÜLLBAR')
  heim(c); assert.equal(falten(c).gold, 40, 'nichts gezahlt')
  // Gegenprobe: Ergibt er sich anderen und Alaric erschlägt ihn, bleibt „ergeben“ der Ausgang – kein Wortbruch Alarics, aber auch kein Lohn.
  const d = start(); spielzug(d, [{ t: 'reise', nach: STERN }, { t: 'ende', id: KOENIG, wie: 'ergeben', von: 'fremd' }, { t: 'ende', id: KOENIG, wie: 'getoetet', von: 'pc' }])
  const t = falten(d); assert.equal(t.wesen[KOENIG].lebt, false); assert.equal(eva(d).weg, null); assert.match(eva(d).schritte.erlegt.warum, /von anderen bezwungen/)
})
