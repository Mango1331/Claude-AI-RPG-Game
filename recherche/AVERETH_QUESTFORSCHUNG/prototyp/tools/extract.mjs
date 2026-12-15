// Liest Atlasplatten (A0, Produkt), 3C-Gebietsdaten (main) und Engine-Inhalte (A0)
// und schreibt einen kompakten, nachvollziehbaren Weltauszug für die Questprototypen.
// Aufruf: node extract.mjs <A0-avereth-engine> <main-Repo> <Ausgabedatei>
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [A0, MAIN, OUT] = process.argv.slice(2)
if (!A0 || !MAIN || !OUT) throw new Error('usage: extract.mjs <A0 avereth-engine> <main repo> <out.json>')
const json = p => JSON.parse(readFileSync(p, 'utf8'))
const REALMS = ['vale', 'cael', 'dusk', 'ash', 'fang', 'nord', 'sued']

const world = json(join(A0, 'src/ui/stage/world/plates/world.json'))
const lore = json(join(A0, 'content/lore.json'))
const monsters = json(join(A0, 'content/monsters.json'))
const rules = json(join(A0, 'content/rules.json'))
const orte = json(join(MAIN, 'recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/orte/orte.json'))

const out = {
  _quelle: {
    produkt: 'A0 experiment/211-openrouter-helper-single-runner 2d6d393d (.292): src/ui/stage/world/plates/*.json, content/{lore,monsters,rules}.json',
    forschung: 'main 63d75bc7: recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/{gebiete/*.json,orte/orte.json}',
    hinweis: 'Gefahr, Tiere und Fantasiefamilie stammen aus den 3C-Forschungsdaten und sind nicht Teil der Produktplatten (stage_world.test.js). Nur Lesezugriff, keine Produktänderung.'
  },
  reiche: [], landschaften: [], gebiete: [], siedlungen: [], dungeons: [], orte: [], wege: [],
  monster: [], gruppen: monsters.hunt_groups, fenster: monsters.outdoor, raenge: rules.ranks.bands,
  engineDungeons: []
}

for (const w of world) {
  if (!w || !REALMS.includes(w.id)) continue
  out.reiche.push({ id: w.id, name: w.n || w.name, motto: w.sub || '', realm: w.realm || null })
}

const engineDungeonNames = new Set(lore.dungeons.map(d => d.name))
for (const r of REALMS) {
  const plate = json(join(A0, `src/ui/stage/world/plates/${r}.json`))
  const geb = json(join(MAIN, `recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/gebiete/${r}.json`))
  const teile = new Map()
  for (const l of geb) for (const t of l.teile) teile.set(`${r}-${t.zeichen}`, { ...t, landschaft: l.landschaft, leitfauna: l.leitfauna })
  const byId = new Map(plate.items.map(i => [i.id, i]))
  for (const it of plate.items) {
    if (it.t === 'scene') {
      const l = geb.find(x => x.landschaft === it.n)
      out.landschaften.push({ id: it.id, name: it.n, reich: r, bio: it.bio, raum: it.rule, zeile: it.sub, leitfauna: l?.leitfauna || '' })
    } else if (it.t === 'wild') {
      const t = teile.get(it.id) || {}
      out.gebiete.push({ id: it.id, name: it.n, reich: r, landschaft: it.up, habitat: t.habitat || it.sub, gefahr: t.gefahr ?? null,
        eindruck: t.eindruck || '', tiere: t.tiere || '', familie: t.familie || '', wege: it.roads || [], bezug: t.bezug || [], km2: t.km2 || null })
    } else if (it.t === 'city' || it.t === 'village') {
      const o = orte[it.n] || {}
      const anker = (o.anker || []).map(a => ({ name: a[1], zeile: a[2], art: a[3] }))
      out.siedlungen.push({ id: it.id, name: it.n, reich: r, art: it.art || it.t, typ: it.t, gebiet: it.landscape, zeile: it.sub,
        umfeld: o.umfeld || '', halle: anker.some(a => a.art === 'guild'), anker, wege: (o.wege || []).map(w => ({ ziel: w.ziel, weg: w.weg })) })
    } else if (['D', 'R', 'F', 'H', 'site'].includes(it.t)) {
      const sub = byId.get(it.up)
      const rec = { id: it.id, name: it.n, art: it.t, reich: r, gebiet: it.up, landschaft: sub?.up || null, zeile: it.sub || '', sym: it.sym || null }
      if (it.t === 'D') out.dungeons.push({ ...rec, inEngine: engineDungeonNames.has(it.n) })
      else out.orte.push(rec)
    }
  }
  for (const road of plate.roads || []) out.wege.push({ name: road.name, reich: r, halte: road.stops })
}

for (const d of lore.dungeons) {
  out.engineDungeons.push({ id: d.id, name: d.name, near: d.near, theme: d.theme, reset: d.living?.reset_days,
    floors: Object.fromEntries(Object.entries(d.living?.floors || {}).map(([k, f]) => [k, (f.slots || []).map(s => ({ id: s.id, role: s.role, name: s.name || null, anchor: s.anchor, count: s.count || 1 }))])),
    rank: d.levels })
}
for (const a of monsters.anchors) out.monster.push({ id: a.id, name: a.name, hp: a.hp, atk: a.atk, def: a.def, range: a.range, temperament: a.temperament || null })

writeFileSync(OUT, JSON.stringify(out))
const n = k => out[k].length
console.log(`Reiche ${n('reiche')} · Landschaften ${n('landschaften')} · Gebiete ${n('gebiete')} · Siedlungen ${n('siedlungen')} (Hallen ${out.siedlungen.filter(s => s.halle).length}) · Dungeons ${n('dungeons')} (Engine ${out.dungeons.filter(d => d.inEngine).length}) · Orte ${n('orte')} · Wege ${n('wege')} · Monster ${n('monster')}`)
