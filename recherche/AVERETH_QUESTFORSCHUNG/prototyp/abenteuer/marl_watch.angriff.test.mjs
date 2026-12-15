// Red Team „Duskreach Nord: Blackgate und Ashbridge“ · Angriffe auf „Die Krähen von Marl Watch“ (Einstiegsauftrag).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält. Mit todo: Kernbefund.
// Stand Kern v2.2: Nur Engine-Ankünfte zählen und rufen Auftritte (R18); Handlungen an Wesen und Dingen verlangen den Ort (R19, R20).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { meta, vertrag } from './marl_watch.mjs'
import { ebenenStart, modulVertrag } from '../brett/planer.mjs'
import { simuliere, ladeWelt } from '../brett/simulation.mjs'
import * as marlModul from './marl_watch.mjs'
import * as zoellnerModul from './zoellner.mjs'
import { vertrag as zoellner, staette } from './zoellner.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, TURM = 'dusk.marl-watch', HAHN = 'q.marl_watch.hahn', HENNE = 'q.marl_watch.henne', SIEGEL = 'q.marl_watch.siegel'
const start = (extra = []) => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, ...extra, { t: 'annahme', id: 'marl_watch' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.marl_watch) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const beide = (a = 'geflohen', b = 'geflohen', von = 'pc') => [{ t: 'ende', id: HAHN, wie: a, von }, { t: 'ende', id: HENNE, wie: b, von }]
const nimm = { t: 'gibt', id: SIEGEL, an: 'pc' }
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'marl_watch', ...x }])
const raptorjagd = { id: 'raptorjagd', titel: 'Greifvögel am Eisenweg', halle: H, art: 'jagd', stufe: 3, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'raptor', gebiet: 'dusk-04a', n: 2, text: '2 Greifvögel erlegen oder vertreiben', wie: ['getoetet', 'geflohen'] }],
  wege: [{ id: 'voll', name: 'Vertrieben', braucht: ['jagd'], gold: 50, xp: 450 }] }

test('Angriff Doppelter Lohn: Hahn und Henne zählen nicht zugleich für eine Greifvogeljagd in Miller’s Run (gehalten)', () => {
  const c = start([{ t: 'aushang', v: raptorjagd }, { t: 'annahme', id: 'raptorjagd' }])
  spielzug(c, [{ t: 'reise', nach: TURM }, ...beide('getoetet', 'geflohen')])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'raptorjagd' }, { t: 'abgabe', id: 'marl_watch' }])
  const s = falten(c); assert.equal(s.gold, 50); assert.equal(s.auszahlungen, 1)
  assert.equal(auswerten(s, s.vertraege.raptorjagd).schritte.jagd.warum, '0/2')
})

test('Angriff Lohn ohne Tat: erzählter Siegelfund, gekauftes Messingsiegel und erzählte dritte Krähe binden nicht (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }])
  antwort(c, [{ t: 'gibt', id: SIEGEL, an: 'pc' }, { t: 'wesen', id: 'npc.kraehe.alt', name: 'alte Krähe', familie: 'raptor', gebiet: 'dusk-04a', stufe: 3 },
    { t: 'behauptung', text: 'Alaric klaubt das Siegel aus dem Nest.' }])
  spielzug(c, [{ t: 'ding', id: 'kauf.siegel', name: 'ein Messingsiegel vom Bell Market', halter: 'pc' }, { t: 'ende', id: 'npc.kraehe.alt', wie: 'getoetet', von: 'pc' }])
  heim(c, { teil: true })
  const s = falten(c); assert.equal(s.gold, 0); assert.equal(s.dinge[SIEGEL].halter, TURM)
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  assert.equal(eva(c).schritte.siegel.erfuellt, false); assert.equal(eva(c).schritte.hahn.erfuellt, false)
})

test('Angriff Revision: erzählte Ankunft am Turm, weggeswipt → kein Auftritt; Edit nach dem Kampf holt die Krähen mit denselben IDs zurück (gehalten)', () => {
  const c = start(); antwort(c, [{ t: 'reise', nach: TURM }], 'Er steigt die Turmtreppe hinauf.'); wische(c, [], 'Er bleibt in der Halle.')
  spielzug(c, [], 'Ich warte.'); assert.equal(falten(c).wesen[HAHN], undefined)
  // Die weggeswipte Ankunft lässt sich nach dem nächsten Spielerzug nicht zurückholen: Swipe nur auf der letzten Antwort.
  assert.throws(() => wische(c, [{ t: 'reise', nach: TURM }]), /Swipe nur auf der letzten Antwort/)
  assert.equal(falten(c).wesen[HAHN], undefined, 'kein nachträglicher Auftritt aus einer überholten Antwort')
  const d = start(); spielzug(d, [{ t: 'reise', nach: TURM }]); const i = spielzug(d, beide('getoetet', 'getoetet')); antwort(d, [], 'A')
  bearbeite(d, i, [{ t: 'reise', nach: H }])
  const s = falten(neuLaden(d)); assert.equal(s.wesen[HAHN].lebt, true); assert.equal(s.wesen[HENNE].ende, null); assert.equal(s.wesen[HAHN].stufe, 3)
  assert.equal(eva(d).bereit, false)
})

test('Angriff Teilstufe und Vollweg nacheinander: Teil gewünscht bei bereitem Vollweg zahlt den Vollweg; Teil zuerst, dann Krähen → keine zweite Zahlung (gehalten)', () => {
  const a = start(); spielzug(a, [{ t: 'reise', nach: TURM }, ...beide(), nimm]); heim(a, { teil: true })
  let s = falten(a); assert.equal(s.gold, 60); assert.equal(s.vertraege.marl_watch.ergebnis.stufe, 'siegel')
  const b = start(); spielzug(b, [{ t: 'reise', nach: TURM }, nimm]); heim(b, { teil: true })
  spielzug(b, [{ t: 'reise', nach: TURM }, ...beide()]); heim(b)
  s = falten(b); assert.equal(s.gold, 25); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(b).includes('nicht_aktiv'))
})

test('Angriff Reihenfolge/Zeit: Turm vor der Annahme ruft niemanden; abgelaufener Aushang ist nicht annehmbar; angenommen läuft nichts ab und nichts wird schlimmer (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'reise', nach: TURM }, { t: 'reise', nach: H }, { t: 'annahme', id: 'marl_watch' }])
  assert.equal(falten(c).wesen[HAHN], undefined); assert.equal(eva(c).schritte.turm.erfuellt, false)
  const alt = chat({ hier: H, hallen: [H] })
  spielzug(alt, [{ t: 'aushang', v: { ...vertrag(), aushang: { tag: 1, bisTag: meta.dauer } } }, { t: 'zeit', minute: meta.dauer * 1440 + 60 }, { t: 'annahme', id: 'marl_watch' }])
  assert.ok(abgelehnt(alt).includes('abgelaufen'))
  const lang = start(); spielzug(lang, [{ t: 'reise', nach: TURM }, { t: 'zeit', minute: 30 * 1440 }])
  let s = falten(lang); assert.equal(s.wesen[HAHN].stufe, 3); assert.equal(s.wesen[HENNE].stufe, 2); assert.equal(s.vertraege.marl_watch.status, 'aktiv')
  spielzug(lang, beide()); heim(lang); assert.equal(falten(lang).gold, 50)
})

test('Angriff Fremde: Ein Fuhrmann verscheucht die Henne → Vollwege verbaut; ohne Siegel UNERFÜLLBAR; verlorenes Siegel nach eigenem Sieg lässt „Turm frei“ (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'ende', id: HENNE, wie: 'geflohen', von: 'fremd' }, { t: 'ende', id: HAHN, wie: 'getoetet', von: 'pc' }, { t: 'gibt', id: SIEGEL, an: 'verloren' }])
  let s = falten(c); assert.equal(ansicht(s, s.vertraege.marl_watch).siegel, 'UNERFÜLLBAR'); heim(c); assert.equal(falten(c).gold, 0)
  const d = start(); spielzug(d, [{ t: 'reise', nach: TURM }, ...beide(), { t: 'gibt', id: SIEGEL, an: 'verloren' }]); heim(d)
  s = falten(d); assert.equal(s.gold, 50); assert.equal(s.vertraege.marl_watch.ergebnis.stufe, 'frei')
})

test('Angriff Kanon/Einstieg: Aushang ohne Countdown, keine Kanonfrage nötig, Gegner sind Anker, Folgeaushang nur nach einem Vollweg, Turm exklusiv in beiden Richtungen (gehalten)', () => {
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|tot|getötet/)
  assert.deepEqual(meta.kanon, [])
  const v = vertrag()
  assert.ok(v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen').every(w => welt.monster.some(m => m.id === w.familie) && !w.vorlage), 'keine Personen als Ziel')
  assert.deepEqual(meta.folgt.map(f => f.wenn.weg).sort(), v.wege.map(w => w.id).sort(), 'die Teilstufe öffnet keinen Folgeaushang')
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: { ...zoellner(), staetten: staette() } }, { t: 'annahme', id: 'zoellner' }, { t: 'aushang', v }, { t: 'annahme', id: 'marl_watch' }])
  assert.ok(abgelehnt(c).includes('schon_vergeben:ort:dusk.marl-watch'))
  assert.equal(brett(falten(c), H).abgenommen[0].warum, 'schon_vergeben:ort:dusk.marl-watch')
})

test('Angriff Startgarantie: Am Einstiegsturm steht nur das Krähenpaar; die Besatzung des Folgeabenteuers kommt erst mit dessen Aushang (Regel 15, behoben im Kern v2.1 und im Planer)', () => {
  // Früher Kernbefund: Planer und Simulation setzten „marl-watch.turm“ (Knechte und Mabry) ab Tag 1 in die Welt (staettenAus).
  const ST = zoellnerModul.meta.staette.id
  const c = chat({ hier: H, hallen: [H], ebenen: ebenenStart() })                         // Weltbestand wie brett/simulation.mjs
  spielzug(c, [{ t: 'aushang', v: modulVertrag(marlModul, { saat: 'einstieg' }, 1) }, { t: 'annahme', id: 'marl_watch' }, { t: 'reise', nach: TURM }])
  let s = falten(c)
  assert.equal(s.ebenen[ST], undefined, 'solange „Zöllner“ nicht aushängt, ist der Turm nur von den Krähen besetzt')
  assert.equal(Object.values(s.wesen).filter(w => w.rolle === 'gegner' && w.lebt).length, meta.einstieg.maxGegner)
  // Im Kampagnenlauf: Tag 1 hängt der Einstieg ohne Stätte aus; nach „Turm frei“ bringt der Folgeaushang die Stätte mit.
  let tag1 = null
  const r = simuliere({ welt: ladeWelt(), bib: [{ ...marlModul }, { ...zoellnerModul }], saat: 'einstieg', halle: H, tage: 3, hallen: [H],
    handlungen: (tag, plan, st, ansicht) => {
      if (tag !== 1 || !ansicht.offen.some(q => q.id === 'marl_watch')) return []
      tag1 = st.ebenen[ST] ?? null
      return [{ t: 'annahme', id: 'marl_watch' }, { t: 'reise', nach: TURM }, ...beide(), { t: 'reise', nach: H }, { t: 'abgabe', id: 'marl_watch' }]
    } })
  assert.equal(tag1, null); assert.equal(r.s.vertraege.marl_watch.ergebnis.stufe, 'frei')
  assert.ok(r.s.vertraege.zoellner, 'der Folgeaushang hängt aus'); assert.equal(r.s.ebenen[ST].einmal, true); assert.deepEqual(r.s.ebenen[ST].fortschritt, {})
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.2

test('Angriff v2.2 Erzählung und Ferne (R18, R19, R20): gewählte erzählte Ankunft am Turm ruft keine Krähen; Krähen und Siegel aus Ashbridge → nicht_vor_ort (gehalten)', () => {
  const c = start(); antwort(c, [{ t: 'reise', nach: TURM }], 'Er steigt die Turmtreppe hinauf.'); spielzug(c, [], 'Ich sehe mich um.')
  assert.equal(falten(c).wesen[HAHN], undefined, 'R18: auch die gewählte Variante ruft niemanden'); assert.equal(falten(c).hier, H)
  spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'reise', nach: H }, ...beide(), nimm, { t: 'gibt', id: SIEGEL, an: 'gilde' }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort', 'nicht_in_der_hand'])
  const s = falten(c); assert.equal(s.wesen[HAHN].ende, null); assert.equal(s.dinge[SIEGEL].halter, TURM)
  spielzug(c, [{ t: 'reise', nach: TURM }, ...beide(), nimm]); heim(c); assert.equal(falten(c).gold, 60)
})

test('Angriff v2.2 Wortbruch an Tieren (Kern): Der Hahn wird vertrieben und kehrt zurück, Alaric erlegt ihn → „Turm frei“ wird unmöglich („nach dem Abzug getötet“)',
  { todo: 'Kernbefund: R22 bucht jede Tötung durch Alaric nach einem eigenen Ausgang „geflohen“ als Wortbruch (ausgangVon: ende.von pc, NACH_WORT.geflohen, tot.von pc). Ein Tier gibt kein Wort: Ein vertriebener Krähenhahn, der zurückkehrt und erlegt wird, gilt als „nach dem Abzug getötet“, und jeder Schritt mit wie [getötet, geflohen] wird unmöglich. Hier verbaut das beide Vollwege des Einstiegsauftrags (Siegel NUR TEILSTUFE), obwohl der Turm frei ist. Gleiches trifft die Späher in „Die Lohnkiste“ (Goblins ohne Kapitulation) und die Keiler bzw. den Schlammgeist in „Die Laternenfünf“. Erwartet: Wortbruch nur für Wesen, die ein Wort geben können (Personen mit vorlage, bzw. nach „ergeben“); bei Kreaturen gilt der spätere Tod als gewöhnliches „getötet“ (oder die Flucht bleibt stehen). Ort: kern.mjs ausgangVon / anwenden (ende, Nachtod nach geflohen).' }, () => {
    const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, ...beide(), { t: 'ende', id: HAHN, wie: 'getoetet', von: 'pc' }])
    const e = eva(c); assert.equal(e.schritte.hahn.erfuellt, true, 'der Hahn ist vertrieben bzw. erlegt'); assert.equal(e.verbaut.frei, false)
    heim(c); assert.equal(falten(c).gold, 50)
  })
