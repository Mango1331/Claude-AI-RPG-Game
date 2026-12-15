import { readFileSync } from 'node:fs'
import { chat, spielzug, falten } from '../kern/kern.mjs'
import { planeBrett, ebenenStart, kartenzeile } from './planer.mjs'
import * as laternen from '../abenteuer/laternen.mjs'
const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const hallen = welt.siedlungen.filter(s => s.halle).map(s => s.id)
for (const halle of hallen) {
  const c = chat({ hier: halle, hallen, minute: 540, ebenen: ebenenStart() })
  const b = planeBrett({ welt, bib: [laternen], kampagne: { saat: 'k1' }, halle, tag: 1, s: falten(c) })
  spielzug(c, b.ereignisse)
  console.log(`\n## ${b.halle.name} (${halle}) · ${b.neu.length} Aushänge ${b.notizen.length ? '· ' + b.notizen.join('; ') : ''}`)
  for (const k of b.neu.map(kartenzeile)) console.log(`  [${k.slot}] L${k.stufe} ${k.typ} ${k.art}: ${k.titel} · ${k.gold} G · ${k.xp} XP · bis Tag ${k.bisTag}`)
}
