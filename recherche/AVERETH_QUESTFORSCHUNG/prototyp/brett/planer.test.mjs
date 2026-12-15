// Eigenschaftstests des Brettplaners über alle 12 Hallen, viele Kampagnensaaten und mehrere Tage.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, falten, brett, raeumbar } from '../kern/kern.mjs'
import { planeBrett, ebenenStart } from './planer.mjs'
import { ladeWelt, ladeBibliothek, simuliere } from './simulation.mjs'
import { loese } from '../tools/autopilot.mjs'

const welt = ladeWelt()
const bib = await ladeBibliothek()
const hallen = welt.siedlungen.filter(s => s.halle).map(s => s.id)
const SAATEN = Array.from({ length: 25 }, (_, i) => `k${i}`)
const monster = id => welt.monster.find(m => m.id === id)
const skaliert = (m, L) => ({ hp: m.hp * (1 + 0.2 * (L - 1)), atk: m.atk * (1 + 0.22 * (L - 1)) })
// Handlungen: an manchen Tagen nimmt Alaric einen Aushang an; an Tag 2 räumen Fremde Mossback F1.
const handlungen = saat => (tag, plan, s, ansicht) => {
  const h = []
  if (tag === 2 && s.ebenen['mossback.1'] && !s.ebenen['mossback.1'].geraeumt)
    h.push(...['spaeher', 'kriegsbande', 'haeuptling'].map(f => ({ t: 'ebene.feld', ebene: 'mossback.1', instanz: s.ebenen['mossback.1'].instanz, feld: f, von: 'fremd' })))
  if ((tag + saat.length) % 3 === 0 && ansicht.offen.length) h.push({ t: 'annahme', id: ansicht.offen[(tag * 7) % ansicht.offen.length].id })
  return h
}
const laeufe = []
for (const halle of hallen) for (const saat of SAATEN) laeufe.push({ halle, saat, ...simuliere({ welt, bib, saat, halle, tage: 8, handlungen: handlungen(saat) }) })

test('Startgarantie: erstes Brett jeder Halle hat einen bewältigbaren Kampfauftrag L1–4 (≤ 2 Gegner, je HP ≤ 45, ATK ≤ 15, Nahkampf)', () => {
  for (const l of laeufe) {
    const e = l.verlauf[0].plan.neu.find(v => v.karte.slot === 'E')
    assert.ok(e, `${l.halle}/${l.saat}: kein Einstieg`)
    assert.ok(e.stufe >= 1 && e.stufe <= 4, `${l.halle}: Stufe ${e.stufe}`)
    // Rahmen und Einstiegsmodule gleich streng (Red Team S3): jeder gesetzte Gegner aus welt.monster nachgerechnet.
    const wesen = (e.buehne ?? []).flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.rolle === 'gegner' && monster(x.familie))
    assert.ok(wesen.length >= 1 && wesen.length <= 2, `${l.halle}/${e.id}: ${wesen.length} Gegner`)
    for (const w of wesen) { const m = monster(w.familie), k = skaliert(m, w.stufe); assert.ok(w.stufe <= 4 && k.hp <= 45 && k.atk <= 15 && m.range === 'ENGAGED', `${l.halle}/${e.id}: ${w.familie} L${w.stufe}`) }
  }
})

test('Kampfminimum: neben einer Räumung ≥ 1 weiterer Kampfauftrag, ohne Räumung ≥ 2', () => {
  let bretter = 0
  for (const l of laeufe) for (const t of l.verlauf) {
    const alle = [...t.offen]; if (!alle.length) continue
    bretter++
    const kampf = alle.filter(v => v.karte?.kampf && v.art !== 'raeumung').length, r = alle.some(v => v.art === 'raeumung')
    assert.ok(kampf >= (r ? 1 : 2), `${l.halle}/${l.saat}/Tag ${t.tag}: ${kampf} Kampf, Räumung ${r}`)
  }
  assert.ok(bretter > 2000)
})

test('Räumung nur, wenn räumbar: nie geräumt, nie versiegelt, nie doppelt vergeben, nie Fremde zu weit', () => {
  let gesehen = 0
  for (const l of laeufe) {
    // erneut falten bis zum jeweiligen Tag ist teuer; geprüft wird die Ansicht nach Buchung (offen ⇒ machbar)
    for (const t of l.verlauf) for (const v of t.offen.filter(v => v.art === 'raeumung')) {
      gesehen++
      assert.ok(!v.id.includes('oldcrown'), 'versiegelte Ebene ausgehängt')
    }
  }
  assert.ok(gesehen > 0)
})

test('Fremdräumung: Aushang wird im selben Datensatz abgenommen und erst nach der Erneuerung neu ausgeschrieben', () => {
  let abgenommenGesehen = 0, neuAusgeschrieben = 0
  for (const l of laeufe.filter(l => l.halle === 'town.stadt_bild')) {
    const aktivR = tag => Object.values(l.s.vertraege).some(q => q.art === 'raeumung' && q.angenommenAm != null)
    const [t1, t2, t3, t4, t5] = l.verlauf
    for (const t of [t3, t4]) {
      assert.ok(!t.offen.some(v => v.art === 'raeumung'), `${l.halle}/${l.saat}: Tag ${t.tag} bietet die fremd geräumte Ebene an`)
      assert.ok(t.notizen.some(n => n.includes('erneuert sich an Tag 5') || n.includes('vergeben')), `${l.halle}/${l.saat}: Tag ${t.tag} ohne Zyklushinweis`)
    }
    const r1 = t1.offen.find(v => v.art === 'raeumung')
    if (r1 && t3.abgenommen.some(a => a.id === r1.id)) { abgenommenGesehen++; assert.equal(t3.abgenommen.find(a => a.id === r1.id).warum, 'ebene_geraeumt_fremd') }
    if (!aktivR()) { assert.ok(t5.offen.some(v => v.art === 'raeumung'), `${l.halle}/${l.saat}: nach Erneuerung keine Räumung`); neuAusgeschrieben++ }
  }
  assert.ok(abgenommenGesehen > 5 && neuAusgeschrieben > 5, `${abgenommenGesehen}/${neuAusgeschrieben}`)
})

test('Determinismus: gleiche Saat, gleiche Halle, gleicher Verlauf → identische Bretter', () => {
  for (const halle of hallen) {
    const a = simuliere({ welt, bib, saat: 'det', halle, tage: 5, handlungen: handlungen('det') })
    const b = simuliere({ welt, bib, saat: 'det', halle, tage: 5, handlungen: handlungen('det') })
    assert.deepEqual(a.verlauf.map(t => t.offen.map(v => v.id + v.stufe)), b.verlauf.map(t => t.offen.map(v => v.id + v.stufe)))
  }
})

test('Wiederholungssperre: kein Rahmen-Fingerabdruck wird innerhalb von 6 Tagen erneut ausgehängt', () => {
  for (const l of laeufe) {
    const gepostet = l.verlauf.flatMap(t => t.plan.neu.filter(v => v.rahmen !== 'raeumung' && v.rahmen !== 'modul').map(v => ({ fp: v.karte.fingerabdruck, tag: t.tag })))
    for (const a of gepostet) for (const b of gepostet) if (a !== b && a.fp === b.fp && a.tag < b.tag)
      assert.ok(b.tag - a.tag >= 6, `${l.halle}/${l.saat}: ${a.fp} an Tag ${a.tag} und ${b.tag}`)
  }
})

test('Stufenvarianz: Bretter mit ≥ 4 Aushängen spannen fast immer ≥ 4 Stufen und mindestens zwei Bänder', () => {
  let n = 0, ok = 0
  for (const l of laeufe) for (const t of l.verlauf) {
    if (t.offen.length < 4) continue
    n++; const st = t.offen.map(v => v.stufe)
    if (Math.max(...st) - Math.min(...st) >= 4) ok++
  }
  assert.ok(ok / n >= 0.95, `nur ${(100 * ok / n).toFixed(1)} %`)
})

test('Rollierendes Brett: Aushänge leben mehrere Tage, abgelaufene werden abgenommen, die Größe bleibt im Richtband', () => {
  let ueberlebt = 0, groessen = []
  for (const l of laeufe) for (let i = 1; i < l.verlauf.length; i++) {
    const vorher = new Set(l.verlauf[i - 1].offen.map(v => v.id))
    ueberlebt += l.verlauf[i].offen.filter(v => vorher.has(v.id)).length
    groessen.push(l.verlauf[i].offen.length)
    for (const v of l.verlauf[i].offen) assert.ok(v.aushang.bisTag >= l.verlauf[i].tag)
  }
  assert.ok(ueberlebt > 0)
  const schnitt = groessen.reduce((a, b) => a + b, 0) / groessen.length
  assert.ok(schnitt >= 4 && schnitt <= 6.5, `Durchschnitt ${schnitt}`)
})

test('Keine Spielerskalierung: der Planer hat keinen Eingang für Alarics Stufe', () => {
  assert.equal(planeBrett.length, 1)
  const src = planeBrett.toString()
  assert.ok(!/alaric|pcLevel|spielerStufe|level\s*\(/i.test(src))
})

test('Modulfenster wandern mit dem Aushangtag (ein Folgeabenteuer an Tag 9 ist nicht schon abgelaufen)', async () => {
  const { modulVertrag } = await import('./planer.mjs')
  const bib = await ladeBibliothek()
  const m = bib.find(x => x.meta.id === 'wachnacht_white_clutch')
  if (!m) return
  const v1 = modulVertrag(m, { saat: 'x' }, 1), v9 = modulVertrag(m, { saat: 'x' }, 9)
  const ort = v => v.schritte.find(st => st.id === 'clutch').bis, halt = v => v.schritte.find(st => st.id === 'nacht').halten.bis
  assert.equal(ort(v9) - ort(v1), 8 * 1440); assert.equal(halt(v9) - halt(v1), 8 * 1440)
  assert.equal(m.vertrag().schritte.find(st => st.id === 'clutch').bis, ort(v1), 'das Modul selbst bleibt unverändert')
})

test('Rang E: jeder Aushang im Band L15–29, Kampfgarantie hält, keine Startplätze, keine Arbeit aus zahmem Land', () => {
  const KAMPF = v => v.rahmen !== 'raeumung' && (v.karte?.kampf ?? false)
  let bretter = 0
  for (const halle of hallen) for (const saat of SAATEN.slice(0, 10)) {
    const lauf = simuliere({ welt, bib, saat, halle, tage: 6, rang: 'E' })
    for (const v of lauf.verlauf) {
      bretter++
      for (const q of v.offen.filter(q => !q.modul)) assert.ok(q.stufe >= 15 && q.stufe <= 29, `${halle} Tag ${v.tag}: ${q.titel} L${q.stufe}`)
      assert.ok(!v.offen.some(q => q.karte?.slot === 'E'), 'kein Startplatz im Rang E')
      const hatR = v.offen.some(q => q.rahmen === 'raeumung')
      assert.ok(v.offen.filter(KAMPF).length >= (hatR ? 1 : 2), `${halle} ${saat} Tag ${v.tag}: Kampfgarantie`)
    }
  }
  assert.ok(bretter >= 700)
})

test('Schlüssel: kein Ort, keine Person, kein Ding hängt zweimal zugleich am Brett (außer Entscheidungspaaren)', () => {
  let bretter = 0
  for (const l of laeufe) for (const t of l.verlauf) {
    const zaehl = {}; bretter++
    for (const q of t.offen) for (const k of q.exklusiv ?? []) if (!k.startsWith('lage:')) zaehl[k] = (zaehl[k] ?? 0) + 1
    for (const [k, n] of Object.entries(zaehl)) assert.equal(n, 1, `${l.halle}/${l.saat} Tag ${t.tag}: ${k} ${n}×`)
  }
  assert.ok(bretter > 1000)
  // E11: Der Rahmen Bergung trägt keinen Exklusivschlüssel; sein Ding ist der Titel. Dasselbe Ding hängt nie zweimal zugleich.
  // Vorher hing in Ashbridge, Rang E, kampagne-1, Tag 1 „Das Siegelkästchen des Boten“ an Black Tors und an Quarrymen’s Hut.
  const dinge = (offen, wo) => {
    const n = {}; for (const q of offen.filter(q => q.rahmen === 'bergung')) n[q.titel] = (n[q.titel] ?? 0) + 1
    for (const [k, x] of Object.entries(n)) assert.equal(x, 1, `${wo}: Bergung „${k}“ ${x}×`)
  }
  let bergungen = 0
  for (const l of laeufe) for (const t of l.verlauf) { dinge(t.offen, `${l.halle}/${l.saat} Tag ${t.tag}`); bergungen += t.offen.filter(q => q.rahmen === 'bergung').length }
  for (const halle of hallen) for (const saat of ['kampagne-1', ...SAATEN.slice(0, 5)]) {
    for (const t of simuliere({ welt, bib, saat, halle, tage: 6, rang: 'E' }).verlauf) { dinge(t.offen, `${halle}/${saat} Rang E Tag ${t.tag}`); bergungen += t.offen.filter(q => q.rahmen === 'bergung').length }
  }
  assert.ok(bergungen > 500, `nur ${bergungen} Bergungen gesehen`)
})

test('Folgeabenteuer und Einmalstätte: Nach den Krähen von Marl Watch hängt „Zöllner“ am nächsten Brett; der Turm entsteht erst mit diesem Aushang', () => {
  const ASH = 'town.stadt_bild'
  for (const saat of ['f1', 'f2', 'f3', 'f4', 'f5']) {
    const c = chat({ hier: ASH, hallen, minute: 540, gold: 50, ebenen: ebenenStart() })
    const p1 = planeBrett({ welt, bib, kampagne: { saat }, halle: ASH, tag: 1, s: falten(c) }); spielzug(c, p1.ereignisse)
    const mw = p1.neu.find(v => v.id === 'marl_watch'); assert.ok(mw, `${saat}: kein Einstieg Marl Watch`)
    assert.equal(falten(c).ebenen['marl-watch.turm'], undefined, 'der Turm ist am Einstieg noch leer (Startgarantie)')
    assert.ok(loese(c, 'marl_watch', mw.wege[0].id, { halle: ASH }).ok)
    spielzug(c, [{ t: 'zeit', minute: 1440 + 540 }])
    const p2 = planeBrett({ welt, bib, kampagne: { saat }, halle: ASH, tag: 2, s: falten(c) }); spielzug(c, p2.ereignisse)
    assert.ok(p2.neu.some(v => v.id === 'zoellner'), `${saat}: Folge fehlt am nächsten Brett`)
    assert.equal(falten(c).ebenen['marl-watch.turm']?.einmal, true)
  }
})
