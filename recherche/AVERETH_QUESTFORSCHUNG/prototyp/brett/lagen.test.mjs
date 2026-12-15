// Lagen bewegen sich nur durch Taten, nie durch Zeit; Edit/Swipe der Tat bewegen sie zurück.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, falten, bearbeite } from '../kern/kern.mjs'
import { lageStufe, lagenFuer, LAGEN } from './lagen.mjs'
import { ladeBibliothek } from './simulation.mjs'
import { loese } from '../tools/autopilot.mjs'

const bib = await ladeBibliothek()
const mod = id => bib.find(m => m.meta.id === id)

test('Jede Lage, auf die ein Modul verweist, ist definiert, und jede Lagenregel nennt ein vorhandenes Modul', () => {
  const verweise = bib.flatMap(m => [m.meta.voraussetzung?.lage, m.meta.lage?.id]).filter(Boolean)
  for (const id of verweise) assert.ok(LAGEN.some(l => l.id === id), `Lage ${id} fehlt`)
  for (const l of LAGEN) for (const b of l.bewegt) if (b.wenn.vertrag) assert.ok(mod(b.wenn.vertrag), `${l.id}: Modul ${b.wenn.vertrag} fehlt`)
})

test('Zeit allein bewegt keine Lage (ENT-65)', () => {
  const c = chat({ hier: 'town.waywain', hallen: ['town.waywain'], minute: 540 })
  spielzug(c, [{ t: 'zeit', minute: 60 * 1440 }])
  for (const l of LAGEN) assert.equal(lageStufe(falten(c), l.id), l.start ?? 1)
})

test('Luchslinie: Jagdhaus-Seite hebt auf Stufe 2; ein Edit der Abgabe nimmt das zurück', () => {
  const m = mod('luchslinie_jagdhaus'); if (!m) return
  const v = m.vertrag()
  const c = chat({ hier: v.halle, hallen: [v.halle], minute: 540 }); spielzug(c, [{ t: 'aushang', v }])
  const r = loese(c, v.id, 'geschont', { halle: v.halle }); assert.ok(r.ok, r.warum)
  assert.equal(lageStufe(falten(c), 'luchslinie'), 2)
  assert.match(lagenFuer(falten(c), 'town.waywain')[0].stufenname, /Tumbled Grey/)
  const letzte = c.msgs.findLastIndex(m => m.rolle === "spieler")   // Spielernachricht der Abgabe
  bearbeite(c, letzte, [])
  assert.equal(lageStufe(falten(c), 'luchslinie'), 1)
})

test('Luchslinie: Schäfer-Seite beendet die Lage mit eigenem Schlusssatz', () => {
  const m = mod('luchslinie_schaefer'); if (!m) return
  const v = m.vertrag()
  const c = chat({ hier: v.halle, hallen: [v.halle], minute: 540 }); spielzug(c, [{ t: 'aushang', v }])
  const r = loese(c, v.id, 'erlegt', { halle: v.halle }); assert.ok(r.ok, r.warum)
  const l = lagenFuer(falten(c), 'town.waywain')[0]
  assert.equal(l.stufe, 0); assert.match(l.text, /gebrochen/)
})

test('Schonung: Nach der Jagdhaus-Seite hängt in Gorse Crown und Tumbled Grey keine Luchsjagd und kein Luchskopfgeld', async () => {
  const { planeBrett, ebenenStart } = await import('./planer.mjs')
  const { ladeWelt } = await import('./simulation.mjs')
  const welt = ladeWelt()
  const m = mod('luchslinie_jagdhaus'); if (!m) return
  const v = m.vertrag()
  let verstoesse = 0, luchseVorher = 0
  for (let i = 0; i < 40; i++) {
    const c = chat({ hier: v.halle, hallen: [v.halle], minute: 540, ebenen: ebenenStart() }); spielzug(c, [{ t: 'aushang', v }])
    for (let tag = 2; tag <= 6; tag++) {
      const p = planeBrett({ welt, bib, kampagne: { saat: `schon-${i}` }, halle: v.halle, tag, s: falten(c) })
      luchseVorher += p.neu.filter(q => /^(jagd|kopfgeld):feline:dusk-02[ac]$/.test(q.karte?.fingerabdruck ?? '')).length
    }
    const c2 = chat({ hier: v.halle, hallen: [v.halle], minute: 540, ebenen: ebenenStart() }); spielzug(c2, [{ t: 'aushang', v }])
    assert.ok(loese(c2, v.id, 'geschont', { halle: v.halle }).ok)
    for (let tag = 2; tag <= 6; tag++) {
      spielzug(c2, [{ t: 'zeit', minute: (tag - 1) * 1440 + 540 }])
      const p = planeBrett({ welt, bib, kampagne: { saat: `schon-${i}` }, halle: v.halle, tag, s: falten(c2) })
      verstoesse += p.neu.filter(q => /^(jagd|kopfgeld):feline:dusk-02[ac]$/.test(q.karte?.fingerabdruck ?? '')).length
      spielzug(c2, p.ereignisse)
    }
  }
  assert.ok(luchseVorher > 0, 'ohne Schonung kommen solche Aushänge vor (sonst prüft der Test nichts)')
  assert.equal(verstoesse, 0)
})

test('Luchslinie: Verfallen beide Seiten ungenommen, endet die Lage mit „Ohne Eingreifen“ statt ewig im Streit zu stehen', () => {
  const s0 = mod('luchslinie_schaefer'), j0 = mod('luchslinie_jagdhaus'); if (!s0 || !j0) return
  const c = chat({ hier: 'town.waywain', hallen: ['town.waywain'], minute: 540 })
  spielzug(c, [{ t: 'aushang', v: { ...s0.vertrag(), aushang: { tag: 1, bisTag: 4 } } }, { t: 'aushang', v: { ...j0.vertrag(), aushang: { tag: 1, bisTag: 4 } } }])
  assert.equal(lageStufe(falten(c), 'luchslinie'), 1)
  spielzug(c, [{ t: 'zeit', minute: 4 * 1440 + 540 }]); assert.equal(lageStufe(falten(c), 'luchslinie'), 0)
  assert.match(lagenFuer(falten(c), 'town.waywain')[0].text, /Keiner hat eine Seite genommen/)
})

test('Goblinzüge: die Teilstufe „Nur die Kiste“ beendet die Lage nicht', () => {
  const m = mod('lohnkiste'); if (!m) return
  for (const f of m.meta.fassungen ?? [undefined]) {
    const v = m.vertrag(f); const c = chat({ hier: v.halle, hallen: [v.halle], minute: 540 }); spielzug(c, [{ t: 'aushang', v }])
    const r = loese(c, v.id, v.wege[0].id, { halle: v.halle }); assert.ok(r.ok, r.warum)
    assert.equal(lageStufe(falten(c), 'goblinzuege_steinbruchpfad'), 0, `${f}: Vollweg beendet`)
  }
})
