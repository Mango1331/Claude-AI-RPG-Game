// Eigenschaftstest: Jeder Vollweg jedes Abenteuermoduls ist in jeder Fassung allein mit Engine-Befehlen erreichbar
// und zahlt genau den ausgeschriebenen Lohn. (Ein toter Weg wäre ein Versprechen am Brett, das niemand halten kann.)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, falten } from '../kern/kern.mjs'
import { ebenenStart, staettenAus } from '../brett/planer.mjs'
import { ladeWelt, ladeBibliothek } from '../brett/simulation.mjs'
import { loese } from './autopilot.mjs'

const welt = ladeWelt(), bib = await ladeBibliothek()
const hallen = welt.siedlungen.filter(s => s.halle).map(s => s.id)
const vertraegeVon = m => {
  const out = []
  for (const f of m.meta.fassungen?.length ? m.meta.fassungen : [undefined]) {
    out.push({ fassung: f, v: m.vertrag(f) })
    for (const [k, fn] of Object.entries(m)) if (typeof fn === 'function' && !['vertrag', 'staette'].includes(k) && m.meta.paar) out.push({ fassung: `${f ?? ''}+${k}`, v: fn(f) })
  }
  return out
}

for (const m of bib) {
  test(`Alle Wege erreichbar · ${m.meta.titel}`, () => {
    const fehler = []
    for (const { fassung, v } of vertraegeVon(m)) for (const w of v.wege) {
      const versuch = spaet => {
        const c = chat({ hier: v.halle, hallen, minute: 9 * 60, gold: 500, ebenen: { ...ebenenStart(), ...staettenAus(bib) } })
        spielzug(c, [{ t: 'aushang', v: structuredClone(v) }])
        return loese(c, v.id, w.id, { halle: v.halle, spaet })
      }
      let r = versuch(false)
      if (!r.ok) { const r2 = versuch(true); if (r2.ok) r = r2 }
      if (!r.ok) fehler.push(`${fassung ?? '–'} / ${w.id}: ${r.warum} [${r.protokoll.join(' | ')}]`)
      else if (r.gold !== w.gold || r.xp !== w.xp) fehler.push(`${fassung ?? '–'} / ${w.id}: zahlt ${r.gold} G/${r.xp} XP statt ${w.gold}/${w.xp}`)
    }
    assert.deepEqual(fehler, [])
  })
}
