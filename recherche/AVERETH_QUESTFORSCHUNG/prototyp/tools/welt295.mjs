// welt295 · liest die Weltdaten von Produkt .295 (A0 c7958ede) NUR LESEND und schreibt proto/data/welt295.json.
// Vorlage: verein/probe_welt.mjs. Kein Kampagnenzustand, keine Datei im Produkt, kein Modellaufruf.
// Aufruf: node tools/welt295.mjs [PFAD_ZU_avereth-engine] [MAX_RING=4]   (ohne Pfad: Umgebungsvariable A295, sonst Arbeitspfad)
// E6: Ringe R3 und R4 aus denselben Quellen (Straßen der UI-Platten, Halte), Familie je Art (familyOf), Radius und
// Angebotswechsel als Datenparameter (keine Produktregeln, Entwurf).
import { readFileSync, writeFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

const P = process.argv[2] || process.env.A295 || '<A0-Checkout .295>'
const ZIEL = new URL('../data/welt295.json', import.meta.url)
const MAX_RING = Number(process.argv[3] ?? 4)
const imp = rel => import(`${P}/${rel}`)
const { loadContentPack } = await imp('src/content.js')
const { atlasPlaces, atlasChildren, parentOf, fixedAddress, riskWords } = await imp('src/v4/geography.js')
const { regionalProfiles } = await imp('src/v4/habitats.js')
const { designs, dungeonAddress } = await imp('src/v4/regional_dungeons.js')
const { spansFor } = await imp('src/v4/living.js')
const { huntGroupSize } = await imp('src/v4/quarry.js')
const { questXp } = await imp('src/progression.js')
const { seedPlaces, familyOf } = await imp('src/v4/domain.js')
const c = await loadContentPack(async n => JSON.parse(readFileSync(`${P}/content/${n}`, 'utf8')))

let commit = 'c7958ede'
try { commit = execSync('git rev-parse HEAD', { cwd: P }).toString().trim() } catch {}
// Herkunft als Datei:Zeile, gesucht statt abgeschrieben (bleibt bei verschobenen Zeilen richtig)
const zeile = (datei, muster) => { const z = readFileSync(`${P}/${datei}`, 'utf8').split('\n').findIndex(l => l.includes(muster)); return `${datei}:${z + 1}` }
const kids = id => atlasChildren.get(id) || []
const wilds = sceneId => kids(sceneId).filter(r => r.type === 'wild')
const sceneOf = row => (row?.type === 'scene' ? row : row?.type === 'wild' ? atlasPlaces.get(row.up) : null)
const R = c.rules

// ---------------------------------------------------------------- Regeln als Zahlen
// Lohnrichtwerte stehen nur als Prosa (V3 L4): „levels 1–3: 30–80 gold; 4–7: …“ bzw. „15–17: 100–200; …“
const lohnAus = text => [...text.matchAll(/(\d+)\s*[–-]\s*(\d+):\s*(\d+)\s*[–-]\s*(\d+)/g)].map(m => ({ von: +m[1], bis: +m[2], gold: [+m[3], +m[4]] }))
const ob = R.guild.outdoor_boards
const regeln = {
  brett_groesse: { wert: R.guild.board.size, quelle: zeile('content/rules.json', '"board": { "_status"') + ' guild.board.size' },
  rang_stufen: { wert: Object.fromEntries(R.ranks.bands.filter(b => ['F', 'E'].includes(b.rank)).map(b => [b.rank, [b.min, b.max]])), quelle: zeile('content/rules.json', '"bands": [') + ' ranks.bands' },
  takt_tage: { wert: { F: R.living.reset_days_by_rank.F, E: R.living.reset_days_by_rank.E }, quelle: zeile('content/rules.json', '"reset_days_by_rank"') + ' living.reset_days_by_rank' },
  xp: { wert: { je_stufe: R.xp.quest_base_per_level, typ: R.xp.quest_type, faktor: R.xp.reward_multiplier },
    quelle: `${zeile('content/rules.json', '"quest_base_per_level"')}, ${zeile('content/rules.json', '"reward_multiplier"')}; Formel src/progression.js:79-82 questXp`,
    probe: { 'L1 standard': questXp(1, 'standard', c), 'L5 standard': questXp(5, 'standard', c), 'L12 standard': questXp(12, 'standard', c), 'L20 standard': questXp(20, 'standard', c) } },
  lohn: { wert: { F: lohnAus(ob.Novice.payout), E: lohnAus(ob.Proven.payout) },
    quelle: `${zeile('content/rules.json', '"payout": "- F hunt')} (F, Prosa) und ${zeile('content/rules.json', '"payout": "- E hunt')} (E, Prosa), per Regex gelesen; maschinenlesbar nur Rangband ${zeile('content/rules.json', '"payout_guide_gold"')}`,
    prosa: { F: ob.Novice.payout, E: ob.Proven.payout }, rangband: R.guild.board.payout_guide_gold },
  rollenfenster: { wert: R.living.role_spans, quelle: zeile('content/rules.json', '"role_spans"') + ' living.role_spans; spansFor src/v4/living.js:91-101' },
  // E6: Datenparameter des Entwurfs (keine Produktregel). Radius = größter Ring, aus dem der Planer je Rang wählt.
  radius: { wert: { F: 2, E: 2 }, quelle: 'Entwurf (SYNTHESE §5 Nr. 4: rangabhängiger Radius ist Nutzerentscheidung); Ringe bis R' + MAX_RING + ' liegen in hallen[].umgebung' },
  // E6: Angebotswechsel. tagesbrett = Nullvariante wie das Produkt (ein neues Brett je Tag, Aushänge früherer Tage fallen),
  // rollierend = Aushang hängt einen Takt (takt_tage). Planer-Schalter, Standard laut SYNTHESE §5 Nr. 2.
  wechsel: { wert: 'tagesbrett', quelle: `${zeile('src/v4/guild.js', 'export function postBoard')} postBoard (expired), ${zeile('src/v4/runtime.js', 'function boardNeed')} boardNeed („a new day's board is a new board“), ${zeile('src/v4/domain.js', 'export const listedToday')} listedToday` }
}
// Gruppengröße: huntGroupSize (src/v4/quarry.js:108-113) mit 20.000 Schlüsseln je Obergrenze gemessen
const gruppe = {}
for (let max = 1; max <= 9; max++) {
  let sum = 0; for (let i = 0; i < 20000; i++) sum += huntGroupSize({ rng: { seed: 7 } }, c, { group: [1, max] }, `welt295|${i}`)
  gruppe[max] = +(sum / 20000).toFixed(2)
}
regeln.gruppe_mittel = { wert: gruppe, quelle: 'src/v4/quarry.js:108-113 huntGroupSize, 20.000 Schlüssel je Obergrenze' }

// ---------------------------------------------------------------- Hallen (domain.js seedPlaces, branch_kinds)
const seed = seedPlaces(c, c.locations.get('loc.ashbridge'), 'probe')
const staat = { places: Object.fromEntries(seed.places.map(p => [p.id, p])) }
const hallen0 = seed.places.filter(p => (p.tags || []).includes('guild_hall'))
const plates = {}
const plate = realm => (plates[realm] ??= (() => { try { return JSON.parse(readFileSync(`${P}/src/ui/stage/world/plates/${realm}.json`, 'utf8')) } catch { return { roads: [] } } })())

const gebiete = {}, anker = {}, familien = {}
function gebiet(row) {
  if (gebiete[row.id]) return
  const sc = atlasPlaces.get(row.up)
  gebiete[row.id] = { name: row.name, landschaft: sc.id, landschaft_name: sc.name, reich: row.realm, gefahr: riskWords[row.risk] ?? null, text: row.description || null,
    populationen: regionalProfiles(row.id).map(p => {
      const a = c.anchors.get(p.anchor); anker[p.anchor] ??= { hp: a?.hp ?? null, atk: a?.atk ?? null }
      familien[p.species] ??= familyOf(c, p.species)
      return { art: p.species, anker: p.anchor, familie: familien[p.species], fenster: p.levels, gruppe: p.group, spur: p.sign }
    }) }
}

// ---------------------------------------------------------------- Dungeonwurzeln: 10 Designs + Lore-Dungeons mit living.floors
const dungeons = {}, etagen = {}
const loreByName = new Map([...c.dungeons.values()].map(d => [d.name, d]))
for (const row of [...atlasPlaces.values()].filter(r => r.type === 'D')) {
  const d = designs[row.id], lore = loreByName.get(row.name)
  const floors = d?.floors ?? lore?.living?.floors
  if (!floors) continue
  const rangVon = n => d ? d.floors[n].rank : lore.levels?.[n]?.min ?? 'F'
  const wurzelRang = d ? dungeonAddress(row.id).dungeon.rank.min : (lore.rank?.min ?? 'F')   // Reset/Kapazität nach Wurzelrang (living.js:223-224)
  dungeons[row.id] = { name: row.name, gebiet: row.up, reich: row.realm, quelle: d ? 'src/v4/regional_dungeons.js designs' : `content/lore.json dungeons ${lore.id}`, lore_id: lore?.id ?? null,
    thema: d?.theme ?? lore.theme ?? null, tor: d?.gate?.text ?? lore.living.gate?.text ?? null,
    reset_tage: lore?.living?.reset_days ?? R.living.reset_days_by_rank[wurzelRang], kapazitaet: lore?.living?.capacity ?? R.living.capacity_by_rank[wurzelRang],
    kompanien: lore?.living?.parties ?? R.living.parties, etagen: Object.keys(floors).map(Number) }
  for (const [n, f] of Object.entries(floors)) {
    const rang = rangVon(n), sp = spansFor(c, { min: rang, max: rang })
    const plaetze = f.slots.map(sl => ({ id: sl.id, rolle: sl.role, name: sl.name ?? null,
      arten: sl.formations ? sl.formations.map(fm => fm.map(m => m.species)) : [[].concat(sl.species)],
      anzahl: sl.formations ? [Math.min(...sl.formations.map(x => x.length)), Math.max(...sl.formations.map(x => x.length))] : sl.role === 'minion' ? sl.count ?? [1, 2] : [1, 1] }))
    const kopf = plaetze.find(p => p.rolle !== 'minion')
    const ref = (sp.boss || sp.guard || sp.minion)[0]                                   // clearReference living.js:1151-1157
    etagen[`${row.id}#${n}`] = { dungeon: row.id, n: +n, name: `${row.name}, Ebene ${n}`, rang, plaetze, kopf: kopf?.id ?? null,
      sonderrolle: kopf ? { platz: kopf.id, rolle: kopf.rolle, name: kopf.name, art: kopf.arten[0][0], level: sp[kopf.rolle][0] } : null,
      fenster: sp, referenz: { level: ref, qtype: 'standard', xp: questXp(ref, 'standard', c) }, versiegelt_nach_unten: f.sealed === true,
      zeichen: f.manifest ?? null }
  }
}

// ---------------------------------------------------------------- je Halle: Ringe, Etagen, Anlaufstellen
const hallen = hallen0.map(h => {
  const town = fixedAddress(staat, h.parent)
  const wild0 = atlasPlaces.get(town.detail), scene = sceneOf(wild0), realm = parentOf(town, 'realm')
  const roads = (plate(realm.id).roads || []).filter(rd => rd.stops.includes(town.name))
  const halte = [...atlasPlaces.values()].filter(r => r.realm === realm.detail && ['city', 'village', 'D', 'R', 'H', 'F', 'site'].includes(r.type))
  const szeneVonHalt = r => (['city', 'village'].includes(r.type) ? sceneOf(atlasPlaces.get(r.detail)) : sceneOf(atlasPlaces.get(r.up)))
  const r2 = new Map()
  for (const rd of roads) for (const name of rd.stops) {
    if (!name || name === town.name) continue
    const t = halte.find(r => r.name === name), sc = t && szeneVonHalt(t)
    if (!sc || sc.id === scene.id) continue
    const hops = Math.abs(rd.stops.indexOf(name) - rd.stops.indexOf(town.name))
    if (!r2.has(sc.id) || hops < r2.get(sc.id).halte) r2.set(sc.id, { via: rd.name, bis: name, halte: hops })
  }
  const umgebung = [{ gebiet: wild0.id, ring: 0 }, ...wilds(scene.id).filter(w => w.id !== wild0.id).map(w => ({ gebiet: w.id, ring: 1 }))]
  for (const [sc, weg] of r2) for (const w of wilds(sc)) if (!umgebung.some(u => u.gebiet === w.id)) umgebung.push({ gebiet: w.id, ring: 2, ...weg })
  // E6: R3, R4 … aus denselben Quellen: von jedem Halt, der in einer Landschaft des Rings k liegt, über jede Straße der
  // Platte zu den Landschaften ihrer übrigen Halte (kürzester Abstand in Halten), soweit sie noch keinen Ring haben.
  const szenen = new Map([[scene.id, 0], ...[...r2.keys()].map(k => [k, 2])])
  let rand = [...r2.keys()]
  for (let ring = 3; ring <= MAX_RING && rand.length; ring++) {
    const neu = new Map()
    for (const rd of plate(realm.id).roads || []) for (const von of rd.stops) {
      const tv = halte.find(r => r.name === von), scv = tv && szeneVonHalt(tv)
      if (!scv || !rand.includes(scv.id)) continue
      for (const name of rd.stops) {
        if (!name || name === von) continue
        const t = halte.find(r => r.name === name), sc = t && szeneVonHalt(t)
        if (!sc || szenen.has(sc.id)) continue
        const hops = Math.abs(rd.stops.indexOf(name) - rd.stops.indexOf(von))
        if (!neu.has(sc.id) || hops < neu.get(sc.id).halte) neu.set(sc.id, { via: rd.name, bis: name, halte: hops, ueber: scv.name })
      }
    }
    for (const [sc, weg] of neu) { szenen.set(sc, ring); for (const w of wilds(sc)) if (!umgebung.some(u => u.gebiet === w.id)) umgebung.push({ gebiet: w.id, ring, ...weg }) }
    rand = [...neu.keys()]
  }
  umgebung.forEach(u => gebiet(atlasPlaces.get(u.gebiet)))
  const ringVon = id => umgebung.find(u => u.gebiet === id)
  const etagenHier = Object.entries(etagen).map(([k, e]) => {
    const u = ringVon(dungeons[e.dungeon].gebiet), rd = roads.find(r => r.stops.includes(dungeons[e.dungeon].name))
    return u ? { etage: k, ring: u.ring, ...(rd ? { strasse: rd.name, halte: Math.abs(rd.stops.indexOf(dungeons[e.dungeon].name) - rd.stops.indexOf(town.name)) } : {}) } : null
  }).filter(Boolean)
  const dienste = kids(town.id).flatMap(w => (w.type === 'ward' ? kids(w.id) : [w])).filter(r => r.type === 'service')
  return { id: h.id, siedlung: h.parent, name: town.name, atlas: town.id, teilgebiet: wild0.id, landschaft: scene.id, reich: realm.name,
    strassen: roads.map(r => ({ name: r.name, halte: r.stops.filter(Boolean) })), umgebung, etagen: etagenHier,
    anlaufstellen: dienste.map(r => ({ atlas: r.id, name: r.name, art: r.detail, text: r.description || null })) }
})

const out = {
  herkunft: {
    produkt: P, commit, werkzeug: 'proto/tools/welt295.mjs (nur lesend)',
    dateien: {
      hallen: 'src/v4/domain.js:998-1029 seedPlaces (branch_kinds ' + zeile('content/rules.json', '"branch_kinds"') + ')',
      atlas: 'src/v4/geography_data.js (Index src/v4/geography.js:5-19, fixedAddress :25-33, riskWords :59)',
      ringe: 'R0 eigenes Teilgebiet, R1 übrige Teilgebiete der Landschaft, R2 Teilgebiete der Landschaften, die ein Halt einer Straße der Halle berührt (src/ui/stage/world/plates/<reich>.json roads[].stops; wie verein/probe_welt.mjs); R3…R' + MAX_RING + ' (E6): Landschaften, die eine Straße der Platte von einem Halt im Ring davor erreicht (ueber = Landschaft des Vorrings)',
      familien: 'familyOf src/v4/domain.js:785-796 (Kopfwort mit kind_words); sameFamily :877-880 verlangt zusätzlich gleichen Körper',
      populationen: 'src/v4/habitats.js:149-163 regionalProfiles (Teilgebiet = örtliche Familie + Landschaftskern)',
      dungeons: 'src/v4/regional_dungeons.js:25-61 designs, :62-69 dungeonAddress; content/lore.json dungeons[].living',
      etagen: 'Referenzlevel wie clearReference src/v4/living.js:1151-1157, Fenster spansFor :91-101, Reset/Kapazität establishEvents :223-224',
      anlaufstellen: 'Atlaszeilen type service unter der Stadt und ihren Vierteln (src/v4/geography_data.js)',
      anker: 'content/monsters.json anchors (hp, atk)'
    },
    hinweis: 'Nur Teilgebiete (wild): ihr regionalProfiles enthält den Landschaftskern schon (habitats.js:161-162); die Landschaft selbst ist als Jagdort mehrdeutig (V3 §5.2).'
  },
  regeln, anker, familien, hallen, gebiete, dungeons, etagen
}
writeFileSync(ZIEL, JSON.stringify(out, null, 1) + '\n')
const pops = Object.values(gebiete).reduce((n, g) => n + g.populationen.length, 0)
const jeRing = hallen.map(h => `${h.name} ${[...Array(MAX_RING + 1).keys()].map(r => h.umgebung.filter(u => u.ring === r).length).join('/')}`).join(' · ')
console.log(`Teilgebiete je Ring R0/…/R${MAX_RING}: ${jeRing}`)
console.log(`welt295.json: ${hallen.length} Hallen, ${Object.keys(gebiete).length} Teilgebiete, ${pops} Populationen, ${Object.keys(dungeons).length} Dungeonwurzeln, ${Object.keys(etagen).length} Etagen, Commit ${commit.slice(0, 8)}`)
