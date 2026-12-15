// Red Team „Thornfell und Long Fen“ · Angriffe auf „Luchse am neuen Trieb“ (Luchslinie, Seite A).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Befund außerhalb des Abenteuers.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { lageStufe } from '../brett/lagen.mjs'
import { meta, vertrag } from './luchslinie_schaefer.mjs'
import { vertrag as jagdhaus } from './luchslinie_jagdhaus.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const atlas = new Map([...welt.siedlungen, ...welt.orte, ...welt.gebiete, ...welt.dungeons, ...welt.landschaften].map(x => [x.id, x]))
const H = meta.halle, TRIEB = 'ort.dusk-02a.neuer-trieb', TOBIN = 'q.luchslinie.tobin', LUCHSIN = 'q.luchslinie_jagdhaus.luchsin', JH = 'luchslinie_jagdhaus'
const start = (extra = []) => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, ...extra, { t: 'annahme', id: meta.id }]); return c }
const eva = (c, id = meta.id) => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const luchs = (id, { gebiet = 'dusk-02a', stufe = 5, von = 'pc', wie = 'getoetet' } = {}) =>
  [{ t: 'wesen', id, name: 'Luchs', familie: 'feline', gebiet, stufe }, { t: 'ende', id, wie, von }]
const luchsjagd = { id: 'luchsjagd', titel: 'Luchse in Gorse Crown', halle: H, art: 'jagd', stufe: 5, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'feline', gebiet: 'dusk-02a', n: 2, minStufe: 4, text: '2 Luchse erlegen' }],
  wege: [{ id: 'voll', name: 'Erlegt', braucht: ['jagd'], gold: 120, xp: 750 }] }

test('Angriff Doppelter Lohn: Schäferauftrag und eine parallele Luchsjagd in Gorse Crown teilen sich zwei Luchse nicht; erst vier Luchse zahlen beide (gehalten)', () => {
  const c = start([{ t: 'aushang', v: luchsjagd }, { t: 'annahme', id: 'luchsjagd' }])
  spielzug(c, [{ t: 'reise', nach: TRIEB }, ...luchs('l1'), ...luchs('l2'), { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }, { t: 'abgabe', id: 'luchsjagd' }])
  let s = falten(c); assert.equal(s.gold, 130); assert.equal(s.auszahlungen, 1)
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'die Abgabe der Luchsjagd sieht die verbrauchten Luchse'); assert.equal(s.vertraege.luchsjagd.status, 'aktiv')
  spielzug(c, [{ t: 'reise', nach: TRIEB }, ...luchs('l3'), ...luchs('l4'), { t: 'reise', nach: H }, { t: 'abgabe', id: 'luchsjagd' }])
  s = falten(c); assert.equal(s.gold, 130 + 120); assert.equal(s.auszahlungen, 2)
})

test('Angriff Doppelter Lohn (Anzeige): Nach der Schäfer-Abgabe zeigt die parallele Luchsjagd mit denselben zwei Luchsen kein BEREIT mehr – Karte und Schalter sehen dieselben verbrauchten Luchse (gehalten; verbrauchte Wesen)', () => {
  const c = start([{ t: 'aushang', v: luchsjagd }, { t: 'annahme', id: 'luchsjagd' }])
  spielzug(c, [{ t: 'reise', nach: TRIEB }, ...luchs('l1'), ...luchs('l2')])
  let s = falten(c); assert.equal(ansicht(s, s.vertraege.luchsjagd).siegel, 'BEREIT', 'vor der Schäfer-Abgabe sind die Luchse noch frei')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  s = falten(c)
  assert.equal(ansicht(s, s.vertraege.luchsjagd).siegel, 'OFFEN', 'die Karte verspricht keinen Lohn, den der Schalter verweigert')
  assert.equal(auswerten(s, s.vertraege.luchsjagd).schritte.jagd.warum, '0/2')
})

test('Angriff Exklusivschlüssel: Nach der Schäfer-Abgabe ist die Lage entschieden – das Jagdhaus fällt vom Brett und ist nicht annehmbar; die Aufgabe einer Seite ist endgültig (gehalten)', () => {
  const c = start([{ t: 'aushang', v: jagdhaus() }])
  spielzug(c, [{ t: 'reise', nach: TRIEB }, ...luchs('l1'), ...luchs('l2'), { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }, { t: 'annahme', id: JH }])
  const s = falten(c)
  assert.deepEqual(brett(s, H).abgenommen.map(x => [x.id, x.warum]), [[JH, 'lage_entschieden:lage:luchslinie:1']])
  assert.ok(abgelehnt(c).includes('lage_entschieden:lage:luchslinie:1')); assert.equal(s.vertraege[JH].status, 'gelistet')
  const d = start([{ t: 'aushang', v: jagdhaus() }]); spielzug(d, [{ t: 'aufgabe', id: meta.id }, { t: 'annahme', id: meta.id }])
  assert.ok(abgelehnt(d).includes('nicht_annehmbar'), 'kein Hin-und-her über Aufgabe und Wiederannahme')
})

test('Angriff Lohn ohne Tat: Die Kammluchsin der Gegenseite (Bühnen-ID) zählt nicht als Luchs der Schäferjagd; erzählte Luchse mit q.-ID werden abgelehnt (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'aushang', v: jagdhaus() }, { t: 'annahme', id: JH }, { t: 'reise', nach: TRIEB }])
  spielzug(c, [{ t: 'aufgabe', id: JH }, { t: 'annahme', id: meta.id }, { t: 'reise', nach: H }, { t: 'reise', nach: TRIEB },
    { t: 'ende', id: LUCHSIN, wie: 'getoetet', von: 'pc' }, ...luchs('l1')])
  assert.equal(eva(c).schritte.jagd.warum, '1/2', 'die Kammluchsin trägt eine reservierte ID und kein Gebiet')
  antwort(c, [{ t: 'wesen', id: 'q.luchslinie_schaefer.luchs2', name: 'Luchs', familie: 'feline', gebiet: 'dusk-02a', stufe: 6 },
    { t: 'behauptung', text: 'Der zweite Luchs liegt tot im Ginster.' }])
  spielzug(c, [{ t: 'ende', id: 'q.luchslinie_schaefer.luchs2', wie: 'getoetet', von: 'pc' }])
  assert.ok(abgelehnt(c).includes('reservierte_identitaet')); assert.ok(abgelehnt(c).includes('kein_engine_wesen'))
  assert.equal(eva(c).schritte.jagd.warum, '1/2')
})

test('Angriff Reihenfolge: Trieb und Luchse vor der Annahme zählen nicht; Luchse nach der Annahme, aber vor dem Trieb zählen (frei); Abgabe ohne Trieb wird abgelehnt (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'reise', nach: TRIEB }, ...luchs('vor1'), ...luchs('vor2'), { t: 'reise', nach: H }, { t: 'annahme', id: meta.id }])
  let e = eva(c); assert.equal(e.schritte.trieb.erfuellt, false); assert.equal(e.schritte.jagd.warum, '0/2'); assert.equal(falten(c).wesen[TOBIN], undefined)
  spielzug(c, [...luchs('l1'), ...luchs('l2'), { t: 'abgabe', id: meta.id }])
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'zwei Luchse ohne Tobin am Trieb reichen nicht')
  spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  assert.equal(falten(c).gold, 130)
})

test('Angriff Revisionen: erzählte Ankunft am Trieb (weggeswipt) ruft Tobin nicht; Edit der Abgabe nimmt Lohn und Lagenende zurück; Swipe nach der Abgabe ändert nichts (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: 'town.gorse' }])
  antwort(c, [{ t: 'reise', nach: TRIEB }], 'Er steigt zum Trieb hinauf.'); wische(c, [], 'Der Nebel hält ihn in Gorse.')
  spielzug(c, []); assert.equal(falten(c).wesen[TOBIN], undefined)
  spielzug(c, [{ t: 'reise', nach: TRIEB }, ...luchs('l1'), ...luchs('l2'), { t: 'reise', nach: H }])
  const i = spielzug(c, [{ t: 'abgabe', id: meta.id }]); antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Tobin legt noch zwanzig dazu.' }], 'B')
  let s = falten(neuLaden(c)); assert.equal(s.gold, 130); assert.equal(lageStufe(s, 'luchslinie'), 0)
  bearbeite(c, i, [])
  s = falten(c); assert.equal(s.gold, 0); assert.equal(s.vertraege[meta.id].status, 'aktiv'); assert.equal(lageStufe(s, 'luchslinie'), 1)
})

test('Angriff Kanon: Atlasorte echt, Gefahrgrad trägt L5, Luchse sind Anker, kein Countdown, keine Person als Ziel, keine Spielerstufe; Zeit bewegt weder Lage noch Vertrag (gehalten)', () => {
  for (const o of meta.orte) {
    if (o.quelle === 'atlas') { const a = atlas.get(o.id); assert.ok(a, o.id); assert.ok(o.name.startsWith(a.name), `${o.id}: ${o.name}`) }
    else { const m = /^ort\.([a-z]+-\d+[a-z])\.[a-z0-9-]+$/.exec(o.id); assert.ok(m && atlas.get(m[1]), o.id) }
  }
  assert.equal(atlas.get(H).halle, true); assert.equal(atlas.get('town.gorse').halle, false, 'Gorse hat keine Halle, deshalb Waywain')
  assert.match(atlas.get('dusk-02').leitfauna, /Luchse/); assert.equal(atlas.get(meta.gebiet).gefahr, 2); assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  const v = vertrag(); assert.ok(welt.monster.some(m => m.id === v.schritte.find(x => x.id === 'jagd').familie))
  assert.ok(v.buehne.flatMap(b => b.schafft).every(x => x.rolle !== 'gegner'), 'Tobin ist Auftraggeber, kein Ziel')
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)|Uhr\b/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|getötet|\btot\b/)
  assert.ok(vertrag.length === 0, 'keine Spielerstufe als Eingang')
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'zeit', minute: 40 * 1440 }])
  const s = falten(c); assert.equal(lageStufe(s, 'luchslinie'), 1); assert.equal(s.wesen[TOBIN].lebt, true); assert.equal(eva(c).unmoeglich, false)
})

test('Angriff Ferne (v2.2 R19): Ein Luchs aus einer Begegnung am Trieb (Engine-Ort gesetzt) lässt sich nicht von Waywain aus erlegen; Populationswesen ohne Ort bleiben ungeprüft (bewusste Grenze, die Engine setzt Begegnungen dort, wo Alaric kämpft) (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'wesen', id: 'l1', name: 'Luchs', familie: 'feline', gebiet: 'dusk-02a', stufe: 5, ort: TRIEB },
    { t: 'wesen', id: 'l2', name: 'Luchs', familie: 'feline', gebiet: 'dusk-02a', stufe: 5, ort: TRIEB }, { t: 'reise', nach: H },
    { t: 'ende', id: 'l1', wie: 'getoetet', von: 'pc' }, { t: 'stirbt', id: 'l2', von: 'pc' }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort']); assert.equal(eva(c).schritte.jagd.warum, '0/2')
  spielzug(c, [{ t: 'reise', nach: TRIEB }, { t: 'ende', id: 'l1', wie: 'getoetet', von: 'pc' }, { t: 'stirbt', id: 'l2', von: 'pc' }])
  assert.equal(eva(c).bereit, true, 'vor Ort zählen beide, auch der Tod per stirbt mit Urheber (R22: getötet durch Alaric)')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }]); assert.equal(falten(c).gold, 130)
})
