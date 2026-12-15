// Planer-Wünsche des Auftrags (research/00_USER_BRIEF.md §3, verein/00b): Startauftrag, keine Spielerstufe, nie Geräumtes
// oder Gebundenes, mindestens ein weiterer Kampf, etwa fünf, rollierend, deterministisch. node --test schlank/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { falte, brett } from './kern.mjs'
import { planeBrett } from './brett.mjs'
import { wahlen } from './auftrag.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt295.json', import.meta.url)))
const HALLEN = welt.hallen.map(h => h.id)
const SAATEN = Array.from({ length: 20 }, (_, i) => i + 1)

/** Tage 1..n mit dem Planer; vorTag(tag, s) liefert Engine-/Spielerereignisse vor dem Brett, nachBrett(tag, s) danach (am selben Tag). */
function laufe(halle, saat, n, vorTag = () => [], rang = 'F', { wechsel, nachBrett = () => [] } = {}) {
  const log = [], tage = []
  let msg = 0
  const push = evs => { msg++; evs.forEach(e => log.push({ ...e, msg })) }
  for (let tag = 1; tag <= n; tag++) {
    push([{ t: 'zeit', tag }]); push(vorTag(tag, falte(log, welt)))
    const s = falte(log, welt), plan = planeBrett({ welt, s, saat, halle, tag, rang, wechsel })
    push(plan.ereignisse)
    const s2 = falte(log, welt)
    tage.push({ tag, plan, offen: brett(s2, halle).offen, abgelehnt: s2.abgelehnt.length - s.abgelehnt.length })
    push(nachBrett(tag, s2))
  }
  return { log, tage }
}

test('Startauftrag (E6): Fenster ≤ 4, zuerst schwächster Körper (HP, dann ATK), dann nächster Ring; Anzahl 1', () => {
  for (const halle of HALLEN) {
    const leicht = wahlen(welt, halle, 'F').filter(w => w.art === 'ERLEGEN' && w.fenster[1] <= 4)
    const k = w => [welt.anker[w.koerper].hp, welt.anker[w.koerper].atk, w.ring]
    const min = leicht.map(k).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2])[0]
    for (const saat of SAATEN) {
      const p = planeBrett({ welt, s: falte([], welt), saat, halle, tag: 1 }).neu[0]
      assert.equal(p.art, 'ERLEGEN', halle)
      assert.ok(p.wesen.fenster[1] <= 4 && p.stufe <= 4, `${halle} ${p.wesen.art} ${p.wesen.fenster}`)
      assert.equal(p.anzahl, 1)
      assert.deepEqual([welt.anker[p.wesen.koerper].hp, welt.anker[p.wesen.koerper].atk, p.ort.ring], min, `${halle} ${p.wesen.art}`)
    }
  }
  // Blackgate startete vorher mit grain imp (goblin HP 45/ATK 11, R0), jetzt mit river slime (HP 36/ATK 8, R1)
  assert.equal(planeBrett({ welt, s: falte([], welt), saat: 1, halle: 'loc.blackgate.guild_hall', tag: 1 }).neu[0].wesen.koerper, 'slime')
})

test('Keine Spielerstufe: XP, Gold, Abschlüsse und fremde Felder ändern das Brett nicht', () => {
  for (const halle of HALLEN) {
    const { log } = laufe(halle, 3, 4)
    const s = falte(log, welt), a = planeBrett({ welt, s, saat: 3, halle, tag: 5 })
    const reich = Object.assign(falte(log, welt), { xp: 10 ** 7, gold: 10 ** 6, stufe: 29, spielerstufe: 29 })
    assert.deepEqual(planeBrett({ welt, s: reich, saat: 3, halle, tag: 5, stufe: 29, spielerstufe: 29 }), a)
  }
})

test('Deterministisch: gleiche Saat/Halle/Tag → gleiches Brett; andere Saat → in der Regel anderes', () => {
  let anders = 0
  for (const halle of HALLEN) {
    const a = laufe(halle, 11, 6), b = laufe(halle, 11, 6), c = laufe(halle, 12, 6)
    assert.deepEqual(a.log, b.log)
    if (JSON.stringify(a.log) !== JSON.stringify(c.log)) anders++
  }
  assert.equal(anders, HALLEN.length)
})

test('Der Kern nimmt jeden Planer-Aushang an; etwa fünf offen; neben der Räumung immer mindestens ein Kampf', () => {
  for (const halle of HALLEN) for (const saat of SAATEN.slice(0, 8)) for (const t of laufe(halle, saat, 12).tage) {
    assert.equal(t.abgelehnt, 0, `${halle} ${saat} Tag ${t.tag}`)
    assert.ok(t.offen.length >= 5 && t.offen.length <= 6, `${halle} Tag ${t.tag}: ${t.offen.length}`)
    assert.ok(t.offen.filter(v => v.art !== 'RAEUMEN').length >= 1)
    assert.ok(t.offen.filter(v => v.art === 'RAEUMEN').length <= 1)
  }
})

test('Tagesbrett (Standard, Nullvariante wie das Produkt): jeden Tag ein neues Brett, Aushänge des Vortags sind weg', () => {
  for (const halle of HALLEN) {
    const { tage } = laufe(halle, 5, 4)
    for (let i = 1; i < 4; i++) {
      const gestern = new Set(tage[i - 1].plan.neu.map(v => v.id))
      assert.equal(tage[i].offen.filter(v => gestern.has(v.id)).length, 0, `${halle} Tag ${i + 1}`)
      assert.ok(tage[i].offen.every(v => v.aushang.tag === i + 1 && v.aushang.bisTag === i + 1))
      assert.ok(tage[i].offen.length >= 5)
    }
  }
})

test('Rollierend (Schalter): ein Aushang von Tag 1 hängt bis Tag 3 (Takt F) und ist an Tag 4 weg', () => {
  for (const halle of HALLEN) {
    const { tage } = laufe(halle, 5, 4, () => [], 'F', { wechsel: 'rollierend' })
    const ids = new Set(tage[0].plan.neu.map(v => v.id))
    assert.ok(tage[2].offen.some(v => ids.has(v.id)))
    assert.equal(tage[3].offen.filter(v => ids.has(v.id)).length, 0)
    assert.ok(tage[3].plan.neu.length > 0)
  }
})

test('Nie Geräumtes: von ihm geräumte, von Kompanien geräumte oder zu weit genommene Etagen hängen nicht aus', () => {
  const halle = 'loc.ashbridge.guild_hall', P = (etage, platz, von) => ({ t: 'platz', etage, instanz: 1, platz, von })
  const tag1 = [
    ...['scouts', 'warband', 'chief'].map(p => P('dusk.mossback-warrens#1', p, 'pc')),           // von ihm geräumt
    ...['watch1', 'watch2', 'watch3'].map(p => P('dusk.scarp-hold#1', p, 'kompanie')),           // von Kompanien geräumt
    P('dusk.howling-cleft#1', 'watch1', 'kompanie'), P('dusk.howling-cleft#1', 'watch3', 'kompanie') // Kopf + Mehrheit fremd, offen
  ]
  for (const saat of SAATEN) {
    const { tage } = laufe(halle, saat, 3, tag => (tag === 1 ? tag1 : []))
    for (const t of tage) assert.deepEqual(t.offen.filter(v => v.art !== 'ERLEGEN').map(v => v.ziel), [], `Saat ${saat} Tag ${t.tag}`)
    assert.equal(tage.reduce((n, t) => n + t.abgelehnt, 0), 0)                                    // der Planer versucht es gar nicht
  }
})

test('Räumung nur wenn räumbar: nach der Erneuerung hängt dieselbe Etage wieder aus', () => {
  const halle = 'loc.blackgate.guild_hall', keys = ['dusk.mossback-warrens#1', 'dusk.scarp-hold#1']
  const { tage } = laufe(halle, 2, 4, tag => tag === 1
    ? keys.flatMap(k => welt.etagen[k].plaetze.map(p => ({ t: 'platz', etage: k, instanz: 1, platz: p.id, von: 'kompanie' })))
    : tag === 4 ? keys.map(k => ({ t: 'erneuerung', etage: k, instanz: 2 })) : [])
  assert.equal(tage[2].offen.filter(v => v.art === 'RAEUMEN').length, 0)
  assert.equal(tage[3].offen.filter(v => v.art === 'RAEUMEN').length, 1)
})

test('Überfällige Erneuerung (im Produkt z. B. zurückgestellt): die laufende, räumbare Instanz hängt weiter aus (E5)', () => {
  for (const halle of HALLEN.filter(h => h !== 'loc.asterhall.guild_hall')) {                    // Asterhall: keine F-Etage in R≤2
    const { tage } = laufe(halle, 4, 6)                                                           // keine erneuerung-Ereignisse
    for (const t of tage.slice(3)) assert.equal(t.offen.filter(v => v.art === 'RAEUMEN').length, 1, `${halle} Tag ${t.tag}`)
  }
})

test('Nie Gebundenes: angenommene Art oder Etage kommt nicht noch einmal ans Brett, solange der Vertrag läuft (beide Wechsel)', () => {
  const nimm = (tag, s, halle) => tag % 2 ? [] : brett(s, halle).offen.map(v => ({ t: 'annahme', id: v.id }))
  for (const wechsel of ['rollierend', 'tagesbrett']) for (const halle of HALLEN) for (const saat of SAATEN.slice(0, 5)) {
    const { log, tage } = wechsel === 'rollierend' ? laufe(halle, saat, 9, (tag, s) => nimm(tag, s, halle), 'F', { wechsel })
      : laufe(halle, saat, 9, () => [], 'F', { wechsel, nachBrett: (tag, s) => nimm(tag, s, halle) })   // Tagesbrett: am selben Tag annehmen
    for (const t of tage) assert.equal(new Set(t.offen.map(v => v.ziel)).size, t.offen.length)
    const s = falte(log, welt), ziele = Object.values(s.vertraege).filter(v => v.status === 'aktiv').map(v => v.ziel)
    assert.ok(ziele.length >= 5)
    assert.equal(new Set(ziele).size, ziele.length, `${halle} ${saat}: zwei aktive Verträge auf demselben Ziel`)
    for (const v of brett(s, halle).offen) assert.ok(!ziele.includes(v.ziel), `${halle} ${saat}: ${v.ziel} hängt trotz laufendem Vertrag`)
  }
})

test('E6: Räumung hinter dem Siegel (Old Crown 2, Rang E) hängt nur, wenn Ebene 1 in dieser Instanz geräumt ist', () => {
  const OC1 = 'vale.old-crown-catacombs#1', OC2 = 'vale.old-crown-catacombs#2'
  for (const halle of ['loc.alderwatch.guild_hall', 'loc.crownheart.guild_hall']) for (const saat of SAATEN.slice(0, 6)) {
    const { tage } = laufe(halle, saat, 6, tag => (tag === 3 ? welt.etagen[OC1].plaetze.map(p => ({ t: 'platz', etage: OC1, instanz: 1, platz: p.id, von: 'kompanie' })) : []), 'E')
    for (const t of tage) {
      const oc2 = t.offen.filter(v => v.bedingung.etage === OC2)
      if (t.tag < 3) assert.equal(oc2.length, 0, `${halle} ${saat} Tag ${t.tag}: Old Crown 2 trotz Siegel`)
      assert.ok(oc2.every(v => v.bedingung.text.includes('Erst Old Crown Catacombs, Ebene 1')))
      assert.equal(t.abgelehnt, 0)
    }
    assert.ok(tage.slice(2).some(t => t.offen.some(v => v.bedingung.etage === OC2 && v.art === 'RAEUMEN')), `${halle} ${saat}: nach dem Siegel nie Räumung`)
  }
})

test('E6: Radius als Datenparameter: R≤3 und R≤4 vergrößern das E-Angebot ohne neue Planerregel', () => {
  const mittel = (halle, radius) => { let n = 0; for (const saat of SAATEN.slice(0, 4)) for (let tag = 1; tag <= 3; tag++) n += planeBrett({ welt, s: falte([], welt), saat, halle, tag, rang: 'E', radius }).neu.length; return n / 12 }
  for (const halle of HALLEN) assert.ok(mittel(halle, 2) <= mittel(halle, 4), halle)
  assert.ok(HALLEN.filter(h => mittel(h, 4) >= 4).length >= 4)
})

