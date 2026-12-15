import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { modulVertrag } from '../brett/planer.mjs'
import * as zoellnerModul from './zoellner.mjs'
import { meta, vertrag, staette } from './zoellner.mjs'
import { vertrag as marlWatch } from './marl_watch.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, TURM = 'dusk.marl-watch', ST = meta.staette.id
// Kern v2.1 (Regel 15): Die Einmalstätte entsteht mit dem Aushang (der Planer hängt sie als v.staetten an), nicht ab Tag 1.
const neu = () => chat({ hier: H, hallen: [H] })
const aushang = () => ({ t: 'aushang', v: { ...vertrag(), staetten: staette() } })
const start = () => { const c = neu(); spielzug(c, [aushang(), { t: 'annahme', id: 'zoellner' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.zoellner) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const feld = (f, von = 'pc') => ({ t: 'ebene.feld', ebene: ST, instanz: 1, feld: f, von })
const mabry = wie => ({ t: 'ende', id: 'q.zoellner.mabry', wie, von: 'pc' })

test('Atlas: Turm, Halle und Eisenweg stimmen mit welt.json; Stufe passt zum Gefahrgrad; XP nach Formel', () => {
  assert.equal(welt.orte.find(x => x.id === TURM).zeile, 'Leerer Turm am Eisenweg')
  assert.deepEqual(welt.wege.find(w => w.name === 'Eisenweg').halte, ['Lantern Ridge', 'Redhurdle', 'Ashbridge'])
  assert.equal(welt.siedlungen.find(x => x.id === 'town.redhurdle').halle, false)
  assert.equal(welt.gebiete.find(x => x.id === meta.gebiet).gefahr, 2); assert.ok(meta.stufe >= 4 && meta.stufe <= 7)
  for (const w of vertrag().wege) assert.equal(w.xp, Math.round(4 * 15 * 2) * 5)
  assert.equal(meta.staette.erneuerung, null)
  // Der Planer hängt die Stätte als Einmalstätte mit dem Aushang an (Regel 15); ihr Kopffeld ist an Mabry gekoppelt.
  const v = modulVertrag(zoellnerModul, { saat: 'atlas' }, 1)
  assert.equal(v.staetten[ST].einmal, true); assert.deepEqual(v.staetten[ST].wesen, { mabry: 'q.zoellner.mabry' }); assert.equal(v.staetten[ST].instanz, 1)
})

test('Hauptweg „Turm geräumt“: Knechte und Mabry im Turm erledigt, Abgabe 120 G / 600 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }])
  spielzug(c, [feld('knechte'), mabry('getoetet')])            // Mabrys Ausgang löst ihr Feld (Kopplung, Regel 15)
  assert.equal(falten(c).ebenen[ST].fortschritt.mabry, 'pc'); assert.equal(falten(c).ebenen[ST].geraeumt.gutschrift, 'pc')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'zoellner' }])
  const s = falten(c); assert.equal(s.gold, 120); assert.equal(s.xp, 600); assert.equal(s.vertraege.zoellner.ergebnis.stufe, 'geraeumt')
})

test('Weg „Mabry vor dem Kronzoll“: Kapitulation, Geleit nach Ashbridge → 140 G, auch wenn ihre Leute bleiben', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }])
  spielzug(c, [mabry('ergeben')])                             // ihr Feld ist damit aufgelöst; die Knechte bleiben, die Stätte ist nicht geräumt
  assert.equal(falten(c).ebenen[ST].fortschritt.mabry, 'pc')
  spielzug(c, [{ t: 'folgt', id: 'q.zoellner.mabry', an: true }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'zoellner' }])
  const s = falten(c); assert.equal(s.gold, 140); assert.equal(s.vertraege.zoellner.ergebnis.stufe, 'abgefuehrt')
  assert.equal(s.ebenen[ST].geraeumt, null)
})

test('Beide Wege zugleich erfüllt: der vorab höhere Weg „Mabry vor dem Kronzoll“ zahlt, nicht beide', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, mabry('ergeben'), feld('knechte')])
  spielzug(c, [{ t: 'folgt', id: 'q.zoellner.mabry', an: true }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'zoellner' }, { t: 'abgabe', id: 'zoellner' }])
  const s = falten(c); assert.equal(s.gold, 140); assert.equal(s.auszahlungen, 1)
})

test('Teilstufe: nur die Zollkiste mitgenommen, ausdrücklich als Teil abgegeben → 60 G / 300 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'gibt', id: 'q.zoellner.kiste', an: 'pc' }, { t: 'reise', nach: H }])
  spielzug(c, [{ t: 'abgabe', id: 'zoellner' }]); assert.ok(abgelehnt(c).includes('nicht_bereit'), 'ohne Teilwunsch keine Zahlung')
  spielzug(c, [{ t: 'abgabe', id: 'zoellner', teil: true }])
  const s = falten(c); assert.equal(s.gold, 60); assert.equal(s.xp, 300); assert.equal(s.dinge['q.zoellner.kiste'].halter, 'gilde')
})

test('Ohne Fassung; gleicher Turm wie „Die Krähen von Marl Watch“: nie zwei Verträge zugleich', () => {
  assert.equal(meta.fassungen, null)
  const c = neu(); spielzug(c, [{ t: 'aushang', v: marlWatch() }, { t: 'annahme', id: 'marl_watch' }, aushang(), { t: 'annahme', id: 'zoellner' }])
  assert.ok(abgelehnt(c).includes('schon_vergeben:ort:dusk.marl-watch'))
})

test('Fehler: erzählte Flucht durch die Hintertür ändert nichts; Mabry kann weiter gestellt werden', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }])
  antwort(c, [{ t: 'behauptung', text: 'Mabry entkommt durch die Hintertür.' }, { t: 'ende', id: 'q.zoellner.mabry', wie: 'geflohen', von: 'pc' }])
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.equal(falten(c).wesen['q.zoellner.mabry'].ende, null)
  spielzug(c, [mabry('ergeben')]); assert.equal(eva(c).schritte.gestellt.erfuellt, true)
})

test('Fehler: getötet statt ergeben verbaut den Geleitweg; der Räumungsweg bleibt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, mabry('getoetet')])
  const e = eva(c); assert.equal(e.verbaut.abgefuehrt, true); assert.equal(e.verbaut.geraeumt, false)
  assert.match(e.schritte.gestellt.warum, /getötet/)
  spielzug(c, [feld('knechte'), { t: 'reise', nach: H }, { t: 'abgabe', id: 'zoellner' }])
  assert.equal(falten(c).gold, 120)
})

test('Fehler: Mabry zurückgelassen zählt nicht; Swipe nach der Kapitulation und Reload ändern nichts', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, mabry('ergeben')])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Mabry zieht das Messer und kämpft weiter.' }], 'B')
  assert.equal(falten(neuLaden(c)).wesen['q.zoellner.mabry'].ende.wie, 'ergeben')
  spielzug(c, [{ t: 'reise', nach: H }])
  assert.match(eva(c).schritte.abgefuehrt.warum, /folgt ihm nicht/)
})

test('Fehler: Abgabe in Redhurdle (keine Gildenhalle) wird abgelehnt', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, feld('knechte'), mabry('geflohen'), { t: 'reise', nach: 'town.redhurdle' }, { t: 'abgabe', id: 'zoellner' }])
  assert.ok(abgelehnt(c).includes('keine_halle')); assert.equal(falten(c).gold, 0)
})

test('Fehler: Fremde räumen den Turm vor der Annahme → beide Vollwege im selben Datensatz gesperrt; der Aushang bleibt nur für die Zollkiste (Regel 13), NUR TEILSTUFE schon am Brett (R30) und nach der Annahme (R26)', () => {
  // Früher: Aushang abgenommen. Kern v2.1 nimmt erst ab, wenn auch die Teilstufe nicht mehr geht; die Zollkiste steht noch im Turm.
  const c = neu(); spielzug(c, [aushang(), feld('knechte', 'fremd'), { ...feld('mabry', 'fremd'), wie: 'ergeben' }])
  let s = falten(c); assert.equal(s.wesen['q.zoellner.mabry'].ende.von, 'fremd', 'Kopplung: die Streife hat Mabry abgeführt')
  const b = brett(s, H); assert.deepEqual(b.offen.map(q => q.id), ['zoellner']); assert.equal(b.abgenommen.length, 0)
  assert.equal(b.offen[0].hinweis, 'NUR TEILSTUFE', 'R30: der gelistete Aushang sagt, dass nur noch die Zollkiste zahlt')
  spielzug(c, [{ t: 'annahme', id: 'zoellner' }]); s = falten(c)
  assert.equal(s.vertraege.zoellner.status, 'aktiv'); assert.equal(eva(c).verbaut.geraeumt, true, 'Einmalstätte von anderen geräumt')
  // Früher blieb das Siegel OFFEN, bis die verdeckten Mabry-Schritte am Turm aufgedeckt waren. Kern v2.2 (R26): Ein verdeckter Schritt, der
  // schon vorher unmöglich ist, meldet neutral „nicht mehr erreichbar“; Siegel und Abnahme stimmen, sein Text bleibt verdeckt.
  assert.equal(ansicht(s, s.vertraege.zoellner).siegel, 'NUR TEILSTUFE')
  assert.equal(eva(c).schritte.gestellt.warum, 'nicht mehr erreichbar'); assert.equal(eva(c).verbaut.abgefuehrt, true)
  assert.ok(!ansicht(s, s.vertraege.zoellner).schritte.some(x => x.id === 'gestellt'), 'der verdeckte Schritt erscheint noch nicht auf der Karte')
  spielzug(c, [{ t: 'reise', nach: TURM }]); s = falten(c)
  assert.equal(ansicht(s, s.vertraege.zoellner).siegel, 'NUR TEILSTUFE'); assert.equal(eva(c).verbaut.abgefuehrt, true)
  assert.ok(!s.abgelehnt.some(x => x.warum === 'id_vergeben'), 'der Auftritt schafft die abgeführte Mabry nicht neu (Regel 11)')
  spielzug(c, [{ t: 'gibt', id: 'q.zoellner.kiste', an: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'zoellner' }])
  s = falten(c); assert.equal(s.gold, 60, 'die Kiste zahlt die Teilstufe ohne Extrawunsch'); assert.equal(s.vertraege.zoellner.ergebnis.stufe, 'teil')
})
