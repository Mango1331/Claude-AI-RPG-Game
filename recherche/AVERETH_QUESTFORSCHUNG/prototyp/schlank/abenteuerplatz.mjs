// Abenteuerplatz (Stufe 1b) · isolierter Prototyp, keine Modellaufrufe, keine Produktänderung.
//
// Grundidee (verein/SYNTHESE.md §3): Einer der etwa fünf Brettplätze kommt aus der Abenteuerbibliothek (proto/abenteuer, Format
// proto/FORMAT.md) oder aus einem Engine-Rahmen. Ein Fähigkeitsfilter nimmt nur Inhalte, deren Bausteine die Engine in der
// gewählten Stufe kann. Passt nichts, bleibt der Platz ein Kampf. Keine Quote, Seltenheit nur als Gewicht im Modul.
//
// Teile:  (1) Bausteine je Schritt und Vollweg, Fähigkeitsfilter je Stufe (Grundlage verein/audit/module_merkmale.mjs, verfeinert)
//         (2) Verankerung der Module in .295 (Halle, Orte, Auftraggeber, Wesen)
//         (3) Engine-Rahmen mit Minimalvertrag {rahmen, ort, ziel}; alles Mechanische abgeleitet, Stimme vom Erzähler
//         (4) Auswahl für den Abenteuerplatz und Abenteuerbuch (Faltung der abenteuer.*-Ereignisse)
// Die Erfüllung der Abenteuer selbst prüft hier niemand: Das tun die Modultests gegen Kern v2.2 (proto/kern/kern.mjs).
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { xp, lohn } from './auftrag.mjs'

// Pfad zum Checkout von Produkt .295 (nur gelesen): Umgebungsvariable A295, sonst der Arbeitspfad. Fehlt der Checkout,
// gibt ladeAtlas null zurück (keine Verankerung, keine Atlasorte für Rahmen); Tests, die ihn brauchen, werden übersprungen.
export const A295 = globalThis.process?.env?.A295 || '<A0-Checkout .295>'
const ABENTEUER_DIR = fileURLToPath(new URL('../abenteuer/', import.meta.url))

// ---------------------------------------------------------------- Zufall (rein aus Saat, Halle, Tag, Platz)
export function hash(...teile) {
  let h = 0x811c9dc5
  for (const ch of teile.join('|')) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16
  return h >>> 0
}
const zufall = (...t) => hash(...t) / 2 ** 32

// ================================================================ (1) Bausteine und Fähigkeitsfilter
export const STUFEN = ['1a', '1b', '2', '3', '4']
/** Stufe je Baustein (SYNTHESE §2/§4). [A] = Zuordnung dieses Prototyps, weil die SYNTHESE den Baustein nicht nennt. */
export const STUFE_VON = {
  ERLEGEN: '1a', RAEUMEN: '1a', STELLEN_ETAGE: '1a',
  ERREICHEN: '1b',            // nur als Auslöser: ein Vollweg aus nur ERREICHEN ist nie erlaubt (NUR_ERREICHEN)
  BRINGEN_SACHE: '1b',        // SACHE ohne `an`: Halter Alaric oder Gilde bei der Abgabe (RECOVER)
  STELLEN_FREI: '1b',         // Ausgang eines Bühnenwesens im Freien
  AUSGANG_E2: '1b',           // geflohen/ergeben zählen (Ausgang e2)
  BUEHNE: '1b',               // einfaches Bühnengesetz
  FOLGE: '1b',                // [A] Folgemodul (meta.voraussetzung.vertrag): Planer liest das Abenteuerbuch, keine Kernregel
  BRINGEN_PERSON: '2',        // ORT mit (Geleit)
  UEBERGABE: '2',             // [A] SACHE an Empfänger (Ort oder Wesen) und ORT traegt; E3: `an` ist Ausbau, traegt = SACHE an Ort
  TABU: '3', WAHL: '3', NACH: '3',
  ORT_FRIST: '4', POSTEN: '4', WAHL_PREIS: '4', EINMALSTAETTE: '4', FELD: '4', AUSSER: '4', UNBERUEHRT: '4',
  WORTBRUCH: '4', LAGE: '4', PAAR: '4', TEIL: '4', FASSUNG: '4'
}
export const stufeIdx = st => STUFEN.indexOf(st)
/** Optionen des Filters. fassung: 'stufe4' = streng nach SYNTHESE §2 (Fassungen erst Stufe 4); 'planer' = die Fassung zieht der
 *  Planer beim Aushang (0 Kernzeilen, E3 §1.2 „AB mit der Modulbibliothek“). personZiel: Personen als Ausgangsziel (ENT-212). */
export const STANDARD = { fassung: 'stufe4', personZiel: false, umhaengen: false }
export function stufeVonBaustein(b, opt = STANDARD) {
  if (opt.override?.[b]) return opt.override[b]                  // nur für Vergleichsrechnungen (z. B. 1b ohne BRINGEN-Sache)
  if (b === 'FASSUNG') return opt.fassung === 'planer' ? '1b' : '4'
  if (b === 'PERSON_ZIEL') return opt.personZiel ? '1b' : null    // null: in keiner Stufe ohne Kanonentscheidung
  if (b === 'NUR_ERREICHEN') return null
  return STUFE_VON[b] ?? null
}
/** Kleinste Stufe, die alle Bausteine kann (null = keine). */
export function stufeVon(bausteine, opt = STANDARD) {
  let max = 0
  for (const b of bausteine) { const s = stufeVonBaustein(b, opt); if (s == null) return null; max = Math.max(max, stufeIdx(s)) }
  return STUFEN[max]
}

/** Bausteine eines Schritts. Verfeinert module_merkmale.mjs baustein(): BRINGEN zerfällt in BRINGEN_SACHE, BRINGEN_PERSON, UEBERGABE,
 *  UNBERUEHRT; STELLEN ist im Modul immer STELLEN_FREI (Ziele tragen q.-IDs); ORT trägt jede Zusatzbedingung einzeln. */
export function schrittBausteine(st, ctx) {
  const b = new Set()
  if (st.frage === 'AUSGANG') {
    if (st.wortbruch) b.add('WORTBRUCH')
    if (st.familie) b.add('ERLEGEN')
    else if (st.ebene && st.feld) b.add('FELD')
    else if (st.ebene) b.add(ctx.staetten.has(st.ebene) ? 'EINMALSTAETTE' : 'RAEUMEN')
    else if (st.ziel) {
      b.add('STELLEN_FREI')
      if (ctx.personen.has(st.ziel)) b.add('PERSON_ZIEL')
      if ((st.wie ?? ['getoetet']).some(w => w !== 'getoetet')) b.add('AUSGANG_E2')
    }
  } else if (st.frage === 'ORT') {
    if (st.halten) b.add('POSTEN')
    if (st.bis != null) b.add('ORT_FRIST')
    if (st.mit) b.add('BRINGEN_PERSON')
    if (st.traegt) b.add('UEBERGABE')
    if (!b.size) b.add('ERREICHEN')
  } else if (st.frage === 'SACHE') {
    if (st.unberuehrt) b.add('UNBERUEHRT')
    else b.add(st.an ? 'UEBERGABE' : 'BRINGEN_SACHE')
  } else if (st.frage === 'WAHL') {
    b.add(st.preis && Object.keys(st.preis).length ? 'WAHL_PREIS' : 'WAHL')
    if (st.nach) b.add('NACH')
  }
  return b
}
/** Rückabbildung auf die Kategorien von verein/audit/module_merkmale.mjs (für den Abgleich im Test). */
export function alsAudit(st, b) {
  if (st.frage === 'AUSGANG') return b.has('ERLEGEN') ? 'ERLEGEN' : b.has('FELD') ? 'FELD' : b.has('EINMALSTAETTE') ? 'RAEUMEN_EINMAL' : b.has('RAEUMEN') ? 'RAEUMEN' : 'STELLEN'
  if (st.frage === 'ORT') return b.has('POSTEN') ? 'POSTEN' : (b.has('BRINGEN_PERSON') || b.has('UEBERGABE')) ? 'BRINGEN' : b.has('ORT_FRIST') ? 'ORT_FRIST' : 'ORT'
  if (st.frage === 'SACHE') return 'BRINGEN'
  return 'WAHL'
}

/** Kontext eines Vertrags: Bühnenschöpfer je ID, Personen (Wesen mit NPC-Vorlage), Einmalstätten. */
function kontext(v, staetten) {
  const schaffer = new Map(), personen = new Set()
  ;(v.buehne ?? []).forEach((b, i) => {
    for (const x of b.schafft ?? []) {
      if (!schaffer.has(x.id)) schaffer.set(x.id, [])
      schaffer.get(x.id).push({ i, b })
      if (x.t === 'wesen' && x.vorlage) personen.add(x.id)
    }
  })
  return { schaffer, personen, staetten: new Set([...staetten, ...Object.keys(v.staetten ?? {})]) }
}

/** Ein Vollweg (oder die Teilstufe): genutzte Schritte = braucht + Auslöser der Bühneneinträge, die ihre IDs schaffen (transitiv). */
export function wegAnalyse(v, w, ctx, teil = false) {
  const sts = Object.fromEntries(v.schritte.map(s => [s.id, s]))
  const genutzt = new Set(w.braucht), eintraege = new Map()
  for (let neu = true; neu;) {
    neu = false
    for (const id of [...genutzt]) {
      const st = sts[id]
      for (const ref of [st.ziel, st.sache, st.mit, st.traegt, st.an].filter(Boolean)) {
        const alle = ctx.schaffer.get(ref) ?? []
        const ohneWahl = alle.filter(x => !x.b.wahl)                      // bevorzugt Schöpfer ohne Wahlbedingung
        for (const { i, b } of ohneWahl.length ? ohneWahl : alle) {
          if (eintraege.has(i)) continue
          eintraege.set(i, b); neu = true
          if (b.nach && sts[b.nach] && !genutzt.has(b.nach)) genutzt.add(b.nach)
        }
      }
    }
  }
  const bs = new Set(), audit = new Set()
  for (const id of genutzt) for (const b of schrittBausteine(sts[id], ctx)) bs.add(b)
  for (const id of w.braucht) audit.add(alsAudit(sts[id], schrittBausteine(sts[id], ctx)))
  if (eintraege.size) bs.add('BUEHNE')
  for (const b of eintraege.values()) { if (b.wahl) bs.add('WAHL'); if (b.ausser?.length) bs.add('AUSSER') }
  if ((v.buehne ?? []).some(b => b.ausser?.length)) bs.add('AUSSER')      // vertragsweit: ein Eintrag mit `ausser` würde sonst immer auftreten
  if (w.tabu?.length) { bs.add('TABU'); audit.add('TABU') }
  if (w.wahl && Object.keys(w.wahl).length) { bs.add('WAHL'); audit.add('WAHL') }
  if (w.braucht.some(id => sts[id].sichtbar === false)) audit.add('VERDECKT')   // verdeckt ist nur Anzeige (E3 §3.3), kein Baustein
  if (teil) bs.add('TEIL')
  const zahlend = w.braucht.flatMap(id => [...schrittBausteine(sts[id], ctx)])
  if (zahlend.length && zahlend.every(b => b === 'ERREICHEN')) bs.add('NUR_ERREICHEN')
  // Kampf: verlangt der Weg einen Ausgang (ERLEGEN, RÄUMEN, Bühnenwesen)? Nicht-Kampf-Wege lösen ohne AUSGANG.
  const kampf = [...genutzt].some(id => sts[id].frage === 'AUSGANG') && w.braucht.some(id => sts[id].frage === 'AUSGANG')
  const nichtAusloeser = w.braucht.filter(id => sts[id].frage === 'ORT' && !(v.buehne ?? []).some(b => b.nach === id) && schrittBausteine(sts[id], ctx).has('ERREICHEN'))
  return { id: w.id, teil, braucht: [...w.braucht], genutzt: [...genutzt], bausteine: [...bs].sort(), audit: [...audit].sort(), kampf,
    personen: [...genutzt].some(id => [sts[id].ziel, sts[id].mit, sts[id].an].some(x => ctx.personen.has(x))), ortOhneAusloeser: nichtAusloeser }
}

/** Alle Vollwege (und die Teilstufe) eines Vertrags. */
export function vertragAnalyse(v, staetten = []) {
  const ctx = kontext(v, staetten)
  return [...v.wege.map(w => wegAnalyse(v, w, ctx)), ...(v.teil ? [wegAnalyse(v, v.teil, ctx, true)] : [])]
}

/** Bibliothek laden: meta, vertrag, Paarfabrik, Einmalstätten. */
export async function ladeBibliothek(dir = ABENTEUER_DIR) {
  const out = []
  for (const f of readdirSync(dir).filter(f => f.endsWith('.mjs') && !f.includes('.test.')).sort()) {
    const m = await import(pathToFileURL(`${dir}/${f}`).href)
    out.push({ meta: m.meta, vertrag: m.vertrag, staette: m.staette, paar: Object.entries(m).find(([k, fn]) => typeof fn === 'function' && !['vertrag', 'staette'].includes(k))?.[1] })
  }
  return out
}

/** Analyse eines Moduls: Modulmerkmale und je Fassung die Wege (Hauptvertrag; Paarvertrag gesondert, nur mit PAAR). */
export function modulAnalyse(m) {
  const meta = m.meta, staetten = typeof m.staette === 'function' ? Object.keys(m.staette()) : []
  const merkmale = new Set()
  if (meta.fassungen?.length > 1) merkmale.add('FASSUNG')
  if (meta.voraussetzung?.lage || meta.lage) merkmale.add('LAGE')
  if (meta.voraussetzung?.vertrag) merkmale.add('FOLGE')
  const fassungen = meta.fassungen?.length ? meta.fassungen : [undefined]
  const je = {}
  for (const fa of fassungen) {
    je[fa ?? '-'] = { haupt: vertragAnalyse(m.vertrag(fa), staetten), paar: m.paar ? vertragAnalyse(m.paar(fa), staetten).map(w => ({ ...w, bausteine: [...new Set([...w.bausteine, 'PAAR'])].sort() })) : [] }
  }
  return { id: meta.id, meta, merkmale: [...merkmale].sort(), fassungen, je }
}

/** Erlaubte Vollwege eines Moduls in einer Stufe (für eine Fassung oder alle). Modulmerkmale gelten für jeden Weg. */
export function erlaubteWege(a, stufe, opt = STANDARD, fassung) {
  const grenze = stufeIdx(stufe), mod = stufeVon(a.merkmale, opt)
  if (mod == null || stufeIdx(mod) > grenze) return []
  const fas = fassung !== undefined ? [fassung ?? '-'] : Object.keys(a.je)
  const out = []
  for (const fa of fas) for (const w of [...a.je[fa].haupt, ...a.je[fa].paar]) {
    const s = stufeVon(w.bausteine, opt)
    if (s != null && stufeIdx(s) <= grenze && (!w.teil || stufe === '4')) out.push({ ...w, fassung: fa, stufe: s })
  }
  return out
}
/** Kleinste Stufe, in der das Modul mindestens einen Vollweg hat (null = nie). */
export function modulStufe(a, opt = STANDARD) {
  for (const st of STUFEN) if (erlaubteWege(a, st, opt).some(w => !w.teil)) return st
  return null
}
/** Was fehlt dem Modul für eine Stufe? Je Vollweg die Bausteine über der Stufe; das Modul braucht den billigsten Weg. */
export function fehltFuer(a, stufe, opt = STANDARD) {
  const g = stufeIdx(stufe), modFehl = a.merkmale.filter(b => { const s = stufeVonBaustein(b, opt); return s == null || stufeIdx(s) > g })
  let best = null
  for (const [fa, x] of Object.entries(a.je)) for (const w of x.haupt.filter(w => !w.teil)) {
    const f = w.bausteine.filter(b => { const s = stufeVonBaustein(b, opt); return s == null || stufeIdx(s) > g })
    if (!best || f.length < best.length) best = f
  }
  return [...new Set([...modFehl, ...(best ?? [])])].sort()
}

// ================================================================ (2) Verankerung in .295
/** Atlas und Content von .295 nur lesend laden (src/v4/geography_data.js ist reine Datenliste; content/*.json). */
export async function ladeAtlas(pfad = A295) {
  if (!existsSync(`${pfad}/src/v4/geography_data.js`)) return null
  const { geography } = await import(pathToFileURL(`${pfad}/src/v4/geography_data.js`).href)
  const zeilen = new Map(), kinder = new Map()
  for (const [id, name, type, up, detail, description] of geography) {
    const z = { id, name, type, up, detail, description }
    zeilen.set(id, z); if (!kinder.has(up)) kinder.set(up, []); kinder.get(up).push(z)
  }
  const json = rel => { try { return JSON.parse(readFileSync(`${pfad}/${rel}`, 'utf8')) } catch { return null } }
  const ids = x => (Array.isArray(x) ? x.map(y => y.id) : Object.keys(x ?? {}))
  const anker = new Set(ids(json('content/monsters.json')?.anchors))
  const vorlagen = new Set(ids(json('content/npc_templates.json')?.templates))
  let profile = () => []
  try { const h = await import(pathToFileURL(`${pfad}/src/v4/habitats.js`).href); profile = id => h.regionalProfiles(id).map(p => ({ art: p.species, anker: p.anchor, fenster: p.levels })) } catch {}
  return { zeilen, kinder, anker, vorlagen, profile, quelle: `${pfad} (geography_data.js, content/monsters.json anchors, content/npc_templates.json, habitats.js)` }
}
const norm = s => String(s ?? '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[’'`]/g, '').replace(/\s+/g, ' ').trim()
function unter(atlas, wurzel) {                                       // alle Nachfahren einer Atlaszeile
  const out = [], stapel = [...(atlas.kinder.get(wurzel) ?? [])]
  while (stapel.length) { const z = stapel.pop(); out.push(z); stapel.push(...(atlas.kinder.get(z.id) ?? [])) }
  return out
}
/** Halle eines Moduls in .295: direkt (gleiche Stadt), umzuhängen (Gebiet liegt im Umkreis einer .295-Halle) oder ohne. */
export function halleVon(m, welt) {
  const h = welt.hallen.find(x => x.atlas === m.meta.halle)
  if (h) return { status: 'direkt', halle: h.id, ring: 0 }
  const kand = welt.hallen.map(x => ({ x, u: x.umgebung.find(u => u.gebiet === m.meta.gebiet) })).filter(k => k.u).sort((a, b) => a.u.ring - b.u.ring)
  return kand.length ? { status: 'umzuhaengen', halle: kand[0].x.id, ring: kand[0].u.ring } : { status: 'ohne', halle: null, ring: null }
}
function gebietVon(id, atlas) {                                       // Teilgebiet (wild) einer Atlaszeile oder Orts-ID
  if (/^ort\./.test(id)) return id.split('.')[1]
  let z = atlas?.zeilen.get(id)
  for (let n = 0; z && n < 6; n++, z = atlas.zeilen.get(z.up)) if (z.type === 'wild') return z.id
  return null
}
/** Ein Ortsverweis: direkt (Atlas-ID, Name passt), organisch (ort.<gebiet>.<slug> in einem echten Teilgebiet), umzuhängen
 *  (gleicher Name unter anderer ID, z. B. Anlaufstelle town.x.atN statt ort.<gebiet>.<slug>: fix 'id'), ohne. */
export function ortStatus(o, atlas) {
  const z = atlas.zeilen.get(o.id)
  if (z) return norm(o.name).startsWith(norm(z.name)) || norm(z.name).startsWith(norm(o.name)) ? { status: 'direkt', atlas: z.id }
    : { status: 'umzuhaengen', fix: 'name', atlas: z.id, grund: `Name im Atlas: ${z.name}` }
  if (/^ort\./.test(o.id) && o.quelle === 'organisch') {
    const g = atlas.zeilen.get(o.id.split('.')[1])
    return g?.type === 'wild' ? { status: 'organisch', atlas: g.id } : { status: 'ohne', grund: 'Teilgebiet fehlt' }
  }
  const pool = o.anker ? unter(atlas, o.anker) : [...atlas.zeilen.values()]
  const treffer = pool.filter(x => norm(x.name) === norm(o.name))
  return treffer.length ? { status: 'umzuhaengen', fix: 'id', atlas: treffer[0].id, grund: `${o.id} → ${treffer[0].id}` } : { status: 'ohne', grund: 'nicht im Atlas' }
}
/** Wesen eines Moduls (Bühne und ERLEGEN-Schritte) gegen .295.
 *  ERLEGEN braucht eine Population mit diesem Körper im Gebiet (direkt), sonst im Umkreis R≤2 der Halle (umzuhängen, fix 'region'), sonst ohne.
 *  Bühnenwesen brauchen nur einen Körper (content/monsters.json) oder eine NPC-Vorlage. Ist der Körper ein Tierkörper [A] und lebt er in
 *  .295 als Regionalpopulation, aber nicht in diesem Gebiet, ist das ein regionaler Bruch (fix 'region'); liegt die Stufe außerhalb des
 *  .295-Fensters der Population im Gebiet, fix 'stufe'. Andere Körper (Untote, Geister, Oger, Goblins) gelten als Einzelwesen: direkt. */
export const TIERKOERPER = new Set(['wolf', 'boar', 'bear', 'feline', 'raptor', 'serpent', 'arthropod', 'aquatic', 'deer', 'horse', 'rat', 'slime', 'armored_beast'])
function wesenStatus(x, welt, atlas, halle) {
  if (x.vorlage) return atlas.vorlagen.has(x.vorlage) ? { status: 'direkt', grund: `Vorlage ${x.vorlage}` } : { status: 'ohne', grund: `keine Vorlage ${x.vorlage}` }
  const pops = g => welt.gebiete[g]?.populationen ?? atlas.profile(g)
  const regional = new Set(Object.values(welt.gebiete).flatMap(g => g.populationen.map(p => p.anker)))
  const hier = pops(x.gebiet).filter(p => p.anker === x.familie)
  const tier = x.erlegen || TIERKOERPER.has(x.familie)
  if (hier.length && tier) {
    const passt = x.stufe == null || hier.some(p => x.stufe >= p.fenster[0] && x.stufe <= p.fenster[1])
    return passt ? { status: 'direkt', grund: hier.map(p => `${p.art} ${p.fenster.join('–')}`).join(', ') }
      : { status: 'umzuhaengen', fix: 'stufe', grund: `L${x.stufe}, in .295 ${hier.map(p => `${p.art} ${p.fenster.join('–')}`).join(', ')}` }
  }
  const h = welt.hallen.find(y => y.id === halle)
  const nah = h?.umgebung.filter(u => u.ring <= 2).flatMap(u => pops(u.gebiet).filter(p => p.anker === x.familie).map(p => `${p.art} (${u.gebiet}, ${p.fenster.join('–')})`)) ?? []
  if (x.erlegen) return nah.length ? { status: 'umzuhaengen', fix: 'region', grund: `keine ${x.familie}-Population in ${x.gebiet}; im Umkreis: ${nah[0]}` } : { status: 'ohne', grund: `keine ${x.familie}-Population im Umkreis R≤2` }
  if (!atlas.anker.has(x.familie)) return { status: 'ohne', grund: `kein Körper ${x.familie}` }
  if (tier && regional.has(x.familie)) return { status: 'umzuhaengen', fix: 'region', grund: `${x.familie} lebt in .295 nicht in ${x.gebiet}${nah.length ? `; im Umkreis: ${nah[0]}` : ''}` }
  return { status: 'direkt', grund: `Einzelwesen, Körper ${x.familie}` }
}
const SCHLECHTER = { direkt: 0, organisch: 0, 'nur Text': 0, umzuhaengen: 1, ohne: 2 }
const schlechtester = l => l.reduce((a, s) => (SCHLECHTER[s] > SCHLECHTER[a] ? s : a), 'direkt')
/** Verankerung eines Moduls: je Verweis ein Status, insgesamt der schlechteste (direkt < umzuhängen < ohne), dazu die Arten der
 *  Umhängung: id (gleicher Ort, andere Atlas-ID), name, halle (Stadt ohne .295-Gildenhalle), region (Wesen lebt anderswo), stufe. */
export function verankerung(m, { welt, atlas }) {
  const halle = halleVon(m, welt)
  const orte = (m.meta.orte ?? []).map(o => ({ id: o.id, name: o.name, ...ortStatus(o, atlas) }))
  // Auftraggeber: Anlaufstellen der Stadt (orte mit `anker`). In der Halle als Anlaufstelle geführt = direkt; sonst wie der Ort.
  const h = welt.hallen.find(x => x.id === halle.halle)
  const anl = new Set((h?.anlaufstellen ?? []).map(a => norm(a.name)))
  const auftraggeber = (m.meta.orte ?? []).filter(o => o.anker).map(o => {
    const st = ortStatus(o, atlas)
    return { name: o.name, ...(anl.has(norm(o.name)) && halle.status === 'direkt' ? { status: 'direkt' } : st.status === 'ohne' ? { status: 'ohne' } : { status: 'umzuhaengen', fix: 'id' }) }
  })
  const fassungen = m.meta.fassungen?.length ? m.meta.fassungen : [undefined]
  const wesen = new Map()
  for (const fa of fassungen) for (const v of [m.vertrag(fa), ...(m.paar ? [m.paar(fa)] : [])]) {
    for (const b of v.buehne ?? []) for (const x of b.schafft ?? []) if (x.t === 'wesen' && (x.familie || x.vorlage)) wesen.set(x.id, x)
    for (const st of v.schritte) if (st.frage === 'AUSGANG' && st.familie) wesen.set(`${st.familie}@${st.gebiet}`, { id: st.id, familie: st.familie, gebiet: st.gebiet, stufe: st.minStufe, erlegen: true })
  }
  const ws = [...wesen.values()].map(x => ({ id: x.id, name: x.name ?? x.familie, ...wesenStatus({ ...x, gebiet: x.gebiet ?? m.meta.gebiet }, welt, atlas, halle.halle) }))
  const alle = [{ ...halle, ...(halle.status === 'umzuhaengen' ? { fix: 'halle' } : {}) }, ...orte, ...auftraggeber, ...ws]
  const status = schlechtester(alle.map(x => x.status))
  return { id: m.meta.id, status, fixes: [...new Set(alle.filter(x => x.status === 'umzuhaengen').map(x => x.fix))].sort(), halle, orte,
    auftraggeber: auftraggeber.length ? auftraggeber : [{ name: '(nur im Aushangtext)', status: 'nur Text' }], wesen: ws }
}

// ================================================================ (3) Engine-Rahmen: Minimalvertrag {rahmen, ort, ziel}
// Stufe je Rahmen (planer.mjs:115-275): jagd und raeumung sind in 1a schon ERLEGEN/RÄUMEN; kopfgeld, bergung, einstieg = 1b;
// geleit = 2 (BRINGEN-Person). Alles Mechanische folgt aus .295-Daten; Name, Auftraggeber und Anlass spricht der Erzähler (Stimme N).
export const RAHMEN_STUFE = { kopfgeld: '1b', bergung: '1b', einstieg: '1b', geleit: '2' }
const rangVon = (welt, L) => Object.entries(welt.regeln.rang_stufen.wert).find(([, [a, b]]) => L >= a && L <= b)?.[0] ?? null
const radius = (welt, rang) => welt.regeln.radius?.wert?.[rang] ?? 2             // wie schlank/auftrag.mjs wahlen()
const atlasKinder = (atlas, g, typen) => (atlas?.kinder.get(g) ?? []).filter(z => typen.includes(z.type)).sort((a, b) => a.id.localeCompare(b.id))
const skaliert = (a, L) => ({ hp: a.hp * (1 + 0.2 * (L - 1)), atk: a.atk * (1 + 0.22 * (L - 1)) })   // FORMAT.md §1 Satz 9

/** Alle Minimalverträge, die die Daten einer Halle im Rang hergeben. */
export function rahmenKandidaten(welt, atlas, halleId, rang) {
  const h = welt.hallen.find(x => x.id === halleId), r = radius(welt, rang), out = { kopfgeld: [], bergung: [], einstieg: [], geleit: [] }
  const umg = h.umgebung.filter(u => u.ring <= r)
  for (const u of umg) {
    const g = welt.gebiete[u.gebiet], imRang = g.populationen.filter(p => rangVon(welt, p.fenster[0]) === rang)
    // kopfgeld: ein altes Einzeltier einer Population (keine Ratten, Schleime), Fenster reicht bis mindestens L4; Ort = Jagdmarke
    // des Atlas (Typ H) im Teilgebiet, sonst das Teilgebiet selbst
    const marke = atlasKinder(atlas, u.gebiet, ['H'])[0]?.id ?? u.gebiet
    for (const p of imRang) if (!['rat', 'slime'].includes(p.anker) && p.fenster[1] >= 4) out.kopfgeld.push({ rahmen: 'kopfgeld', ort: marke, ziel: `${u.gebiet}#${p.art}` })
    // bergung: ein Ding an einer Ruine, einem Schauplatz oder Hain des Teilgebiets; eine Population des Gebiets im Rang ist die Gefahr
    for (const o of atlasKinder(atlas, u.gebiet, ['R', 'site', 'F'])) for (const p of imRang) out.bergung.push({ rahmen: 'bergung', ort: o.id, ziel: `${u.gebiet}#${p.art}` })
    // einstieg (nur F, R≤1): 1–2 schwache Tiere (Fenster ≤ 4, skaliert HP ≤ 45, ATK ≤ 15) an einem Schauplatz oder Weiler
    if (rang === 'F' && u.ring <= 1) for (const p of imRang) {
      const a = welt.anker[p.anker], w = a && skaliert(a, p.fenster[0])
      if (p.fenster[1] <= 4 && w && w.hp <= 45 && w.atk <= 15) {
        const orte = atlasKinder(atlas, u.gebiet, ['site'])
        for (const o of orte.length ? orte : [{ id: `ort.${u.gebiet}.weiler` }]) out.einstieg.push({ rahmen: 'einstieg', ort: o.id, ziel: `${u.gebiet}#${p.art}` })
      }
    }
  }
  // geleit (Stufe 2): Ziel ist ein Halt einer Straße der Halle (Eskortenroute), dessen Teilgebiet im Umkreis liegt
  const halte = new Map()
  for (const u of umg) if (u.via && u.bis) halte.set(u.bis, [...(halte.get(u.bis) ?? []), u])
  for (const [halt, us] of halte) {
    const z = atlas && [...atlas.zeilen.values()].find(x => ['city', 'village'].includes(x.type) && x.name === halt)
    if (z && us.some(u => welt.gebiete[u.gebiet].populationen.some(p => rangVon(welt, p.fenster[0]) === rang))) out.geleit.push({ rahmen: 'geleit', ort: z.id, ziel: null })
  }
  return out
}

/** Abgeleiteter Vertrag (Kernformat v2.2) aus einem Minimalvertrag. Datenrückfall für Titel und Ding; der Erzähler spricht beides neu. */
export function rahmenVertrag(welt, atlas, mini, { id, halle, rang = 'F' }) {
  const h = welt.hallen.find(x => x.id === halle), q = `q.${id}`
  const [gid, artName] = String(mini.ziel ?? '').split('#')
  const g = welt.gebiete[gid], p = g?.populationen.find(x => x.art === artName)
  const ortName = atlas?.zeilen.get(mini.ort)?.name ?? (mini.ort.startsWith('ort.') ? `ein Weiler in ${welt.gebiete[mini.ort.split('.')[1]]?.name}` : mini.ort)
  const max = welt.regeln.rang_stufen.wert[rang][1]
  const anl = art => (h.anlaufstellen ?? []).filter(a => art.includes(a.art)).slice(0, 3).map(a => a.name)
  const kopf = { id, halle, rahmen: mini.rahmen, minimal: mini, typ: 'standard' }
  if (mini.rahmen === 'kopfgeld') {
    const L = Math.min(p.fenster[1], max)                               // das alte, große Tier: Fensterobergrenze
    const ziel = `${q}.ziel`
    return { ...kopf, art: 'kopfgeld', stufe: L, titel: `Kopfgeld: ${p.art} bei ${ortName}`,
      schritte: [{ id: 'spur', frage: 'ORT', ort: mini.ort, name: ortName, text: `Die Spur bei ${ortName} aufnehmen` },
        { id: 'erlegt', frage: 'AUSGANG', ziel, wie: ['getoetet'], frei: true, text: `Das Tier erlegen` },
        { id: 'vertrieben', frage: 'AUSGANG', ziel, wie: ['geflohen'], frei: true, text: `Das Tier endgültig vertreiben` }],
      buehne: [{ nach: 'spur', fakt: `Bei ${ortName}: frische Zeichen (${p.spur}).`, schafft: [{ t: 'wesen', id: ziel, name: p.art, familie: p.anker, gebiet: gid, stufe: L, elite: true, rolle: 'gegner' }] }],
      wege: [{ id: 'erlegt', name: 'Erlegt', braucht: ['spur', 'erlegt'], gold: lohn(welt, L, 0.8), xp: xp(welt, L) },
        { id: 'vertrieben', name: 'Vertrieben', braucht: ['spur', 'vertrieben'], gold: lohn(welt, L, 0.5), xp: xp(welt, L) }],
      karte: { ort: ortName, gebiet: gid, kampf: true, nichtKampf: false, auftraggeber: anl(['keep', 'ward', 'toll', 'guild', 'hall']), fingerabdruck: `rahmen:kopfgeld:${mini.ort}:${mini.ziel}`, wesen: p.art } }
  }
  if (mini.rahmen === 'bergung') {
    const L = p.fenster[0], ding = `${q}.fund`
    return { ...kopf, art: 'bergung', stufe: L, titel: `Bergung bei ${ortName}`,
      schritte: [{ id: 'fundort', frage: 'ORT', ort: mini.ort, name: ortName, text: `Bei ${ortName} suchen` },
        { id: 'heim', frage: 'SACHE', sache: ding, text: 'Das Fundstück am Gildenschalter abgeben' }],
      buehne: [{ nach: 'fundort', fakt: `Bei ${ortName} liegt das Gesuchte; ${p.art} streifen in der Nähe.`,
        schafft: [{ t: 'ding', id: ding, name: 'Fundstück', halter: mini.ort },
          { t: 'wesen', id: `${q}.waechter`, name: p.art, familie: p.anker, gebiet: gid, stufe: L, rolle: 'gegner' }] }],
      wege: [{ id: 'geborgen', name: 'Geborgen', braucht: ['fundort', 'heim'], gold: lohn(welt, L, 0.4), xp: xp(welt, L) }],
      karte: { ort: ortName, gebiet: gid, kampf: false, nichtKampf: true, auftraggeber: anl(['toll', 'market', 'chapel', 'hall', 'vats']), fingerabdruck: `rahmen:bergung:${mini.ort}:${mini.ziel}`, wesen: p.art } }
  }
  if (mini.rahmen === 'einstieg') {
    const L = p.fenster[0], n = p.gruppe[1] >= 2 && hash(id, 'zwei') % 2 ? 2 : 1
    const tiere = Array.from({ length: n }, (_, i) => ({ t: 'wesen', id: `${q}.tier${i + 1}`, name: p.art, familie: p.anker, gebiet: gid, stufe: L, rolle: 'gegner' }))
    const ziele = tiere.map((w, i) => ({ id: `tier${i + 1}`, frage: 'AUSGANG', ziel: w.id, wie: ['getoetet', 'geflohen'], frei: true, text: `${p.art} erlegen oder verjagen` }))
    return { ...kopf, art: 'einstieg', stufe: L, titel: `Ärger bei ${ortName}`,
      schritte: [{ id: 'ort', frage: 'ORT', ort: mini.ort, name: ortName, text: `Nach ${ortName}` }, ...ziele],
      buehne: [{ nach: 'ort', fakt: `${n === 2 ? 'Zwei' : 'Ein'} ${p.art} bei ${ortName}.`, schafft: tiere }],
      wege: [{ id: 'sicher', name: 'Wieder sicher', braucht: ['ort', ...ziele.map(z => z.id)], gold: lohn(welt, L, 0.4), xp: xp(welt, L) }],
      karte: { ort: ortName, gebiet: gid, kampf: true, nichtKampf: false, auftraggeber: anl(['market', 'tower', 'inn', 'homes']), fingerabdruck: `rahmen:einstieg:${mini.ort}:${mini.ziel}`, wesen: p.art } }
  }
  if (mini.rahmen === 'geleit') {
    const z = atlas.zeilen.get(mini.ort), us = h.umgebung.filter(u => u.bis === z.name)
    const L = Math.min(...us.flatMap(u => welt.gebiete[u.gebiet].populationen.filter(x => rangVon(welt, x.fenster[0]) === rang).map(x => x.fenster[0])))
    const treff = (h.anlaufstellen ?? []).find(a => ['market', 'gate', 'tower', 'inn'].includes(a.art))?.atlas ?? h.atlas
    const person = `${q}.reisende`
    return { ...kopf, art: 'geleit', stufe: L, titel: `Geleit nach ${z.name}`,
      schritte: [{ id: 'treffen', frage: 'ORT', ort: treff, name: 'den Treffpunkt', text: 'Die Reisende am Treffpunkt abholen' },
        { id: 'ankunft', frage: 'ORT', ort: z.id, mit: person, text: `Die Reisende lebend nach ${z.name} bringen` }],
      buehne: [{ nach: 'treffen', fakt: 'Eine Reisende wartet mit gepacktem Maultier.', schafft: [{ t: 'wesen', id: person, name: 'Reisende', vorlage: 'commoner', rolle: 'schuetzling' }] }],
      wege: [{ id: 'angekommen', name: 'Angekommen', braucht: ['treffen', 'ankunft'], gold: lohn(welt, L, 0.3), xp: xp(welt, L) }],
      karte: { ort: `${h.name} → ${z.name} (${us[0].via})`, gebiet: us[0].gebiet, kampf: false, nichtKampf: true, auftraggeber: anl(['market', 'inn', 'toll']), fingerabdruck: `rahmen:geleit:${mini.ort}`, route: us[0].via } }
  }
  return null
}

// ================================================================ (4) Auswahl und Abenteuerbuch
/** Abenteuerbuch: Faltung der abenteuer.*-Ereignisse. Status je ID: gelistet · aktiv · aufgegeben · erledigt (mit Weg).
 *  Nie neu aushängen über aktiv/erledigt (wie Kern R31 schon_ausgehaengt) und nie über einen noch hängenden Aushang. */
export function falteBuch(log) {
  const b = { tag: 1, eintraege: {}, abgelehnt: [] }
  log.forEach((e, pos) => {
    if (!e.t?.startsWith('abenteuer.') && e.t !== 'zeit') return
    const nein = warum => b.abgelehnt.push({ t: e.t, id: e.id ?? e.v?.id, pos, warum })
    if (e.quelle === 'erzaehlung') return nein('erzaehlt')
    if (e.t === 'zeit') { if (e.tag >= b.tag) b.tag = e.tag; return }
    const q = b.eintraege[e.id]
    switch (e.t) {
      case 'abenteuer.aushang': {
        const alt = b.eintraege[e.v.id]
        if (alt && ['aktiv', 'erledigt'].includes(alt.status)) return nein('schon_ausgehaengt')
        if (alt?.status === 'gelistet' && b.tag <= alt.aushang.bisTag) return nein('haengt_schon')
        b.eintraege[e.v.id] = { ...e.v, status: 'gelistet', seit: pos, aushaenge: [...(alt?.aushaenge ?? []), e.v.aushang.tag] }
        return
      }
      case 'abenteuer.annahme':
        if (q?.status !== 'gelistet' || b.tag > q.aushang.bisTag) return nein('nicht_annehmbar')
        q.status = 'aktiv'; q.angenommen = b.tag; return
      case 'abenteuer.aufgabe': if (q?.status !== 'aktiv') return nein('nicht_aktiv'); q.status = 'aufgegeben'; return
      case 'abenteuer.abgabe':                                           // Platzhalter der Erfüllung: nur ein erlaubter (sichtbarer) Weg
        if (q?.status !== 'aktiv') return nein('nicht_aktiv')
        if (!q.wege.some(w => w.id === e.weg)) return nein('weg_ausgeblendet')
        q.status = 'erledigt'; q.weg = e.weg; q.erledigt = b.tag; return
      default: return nein('unbekannt')
    }
  })
  return b
}
export const haengt = (buch, halle, tag) => Object.values(buch.eintraege).filter(a => a.halle === halle && a.status === 'gelistet' && tag <= a.aushang.bisTag)
const belegt = (buch, fp, tag) => Object.values(buch.eintraege).some(a => a.karte.fingerabdruck === fp && (a.status === 'aktiv' || (a.status === 'gelistet' && tag <= a.aushang.bisTag)))
export const GEWICHT = { gewoehnlich: 1, selten: 0.25, legende: 0.1 }   // Datenvorschlag: meta.gewicht überschreibt; keine Quote

/** Kann ein Modul in dieser Halle, diesem Rang, dieser Stufe heute aushängen? null oder der Vertrag mit nur den erlaubten Wegen. */
export function modulAushang(m, a, { welt, halle, rang, stufe, saat, buch, tag, opt = STANDARD, anker = null }) {
  const meta = m.meta
  if (meta.rang !== rang) return null
  const ha = anker?.halle ?? halleVon(m, welt)
  if (ha.halle !== halle || (ha.status !== 'direkt' && !(opt.umhaengen && ha.ring <= radius(welt, rang)))) return null
  if (anker && anker.status === 'ohne') return null                                         // ohne Gegenstück in .295
  const alt = buch.eintraege[meta.id]
  if (alt && (['aktiv', 'erledigt'].includes(alt.status) || (alt.status === 'gelistet' && tag <= alt.aushang.bisTag))) return null
  const vor = meta.voraussetzung?.vertrag
  if (vor) { const e = buch.eintraege[vor]; if (e?.status !== 'erledigt' || (meta.voraussetzung.weg && ![].concat(meta.voraussetzung.weg).includes(e.weg))) return null }
  // Folgemodul eines anderen (meta.folgt): erst nach der öffnenden Tat
  const oeffner = (opt.bib ?? []).flatMap(o => (o.meta.folgt ?? []).filter(f => f.oeffnet === meta.id).map(f => ({ von: o.meta.id, weg: f.wenn?.weg })))
  if (oeffner.length && !oeffner.some(o => { const e = buch.eintraege[o.von]; return e?.status === 'erledigt' && (!o.weg || [].concat(o.weg).includes(e.weg)) })) return null
  const fa = meta.fassungen?.length ? meta.fassungen[hash(saat, 'fassung', meta.id) % meta.fassungen.length] : undefined
  const wege = erlaubteWege(a, stufe, opt, fa ?? null).filter(w => !w.teil && !w.bausteine.includes('PAAR'))
  if (!wege.length) return null
  const v = m.vertrag(fa)
  const erlaubt = new Set(wege.map(w => w.id))
  return { id: meta.id, halle, herkunft: 'modul', modul: meta.id, fassung: fa ?? null, titel: meta.titel, art: meta.art, stufe: meta.stufe,
    wege: v.wege.filter(w => erlaubt.has(w.id)).map(w => ({ id: w.id, name: w.name, gold: w.gold, xp: w.xp })),
    ausgeblendet: [...v.wege.filter(w => !erlaubt.has(w.id)).map(w => w.id), ...(v.teil && stufe !== '4' ? ['teil'] : [])],
    vertrag: { ...v, wege: v.wege.filter(w => erlaubt.has(w.id)), teil: stufe === '4' ? v.teil : null },
    karte: { ort: (meta.orte?.find(o => o.id !== meta.halle) ?? meta.orte?.[0])?.name, gebiet: meta.gebiet, kampf: wege.every(w => w.kampf), nichtKampf: wege.some(w => !w.kampf),
      fingerabdruck: `modul:${meta.id}`, aushang: meta.aushang, seltenheit: meta.seltenheit }, dauer: meta.dauer ?? welt.regeln.takt_tage.wert[rang] }
}

/** Wählt den Inhalt des Abenteuerplatzes (oder null: der Platz bleibt Kampf). Gewicht je Modul aus der Seltenheit, je Rahmenart 1. */
export function waehleAbenteuer({ welt, atlas, bib, analysen, verankert, halle, tag, rang, stufe, saat, buch, opt = STANDARD, ausschluss = {}, wechsel = welt.regeln.wechsel?.wert ?? 'tagesbrett' }) {
  if (stufeIdx(stufe) < 1) return null
  // Aushangdauer folgt dem Wechselschalter wie brett.mjs P4: Tagesbrett 1 Tag; rollierend ein Takt (Modul: meta.dauer, sonst Takt)
  const rollierend = wechsel === 'rollierend', takt = rollierend ? welt.regeln.takt_tage.wert[rang] : 1
  const kand = []
  for (const m of bib) {
    const v = modulAushang(m, analysen[m.meta.id], { welt, halle, rang, stufe, saat, buch, tag, opt: { ...opt, bib }, anker: verankert?.[m.meta.id] })
    if (v) kand.push({ gew: m.meta.gewicht ?? GEWICHT[m.meta.seltenheit] ?? 1, v })
  }
  const rk = rahmenKandidaten(welt, atlas, halle, rang)
  for (const [art, liste] of Object.entries(rk)) {
    if (stufeIdx(RAHMEN_STUFE[art]) > stufeIdx(stufe) || (opt.rahmen && !opt.rahmen.includes(art))) continue   // opt.rahmen: angebotene Arten
    const frei = liste.filter(x => !belegt(buch, `rahmen:${art}:${x.ort}${art === 'geleit' ? '' : `:${x.ziel}`}`, tag)
      && !(art === 'kopfgeld' && ausschluss.arten?.has(x.ziel.split('#')[1])))
    if (frei.length) kand.push({ gew: 1, rahmen: art, frei })
  }
  const summe = kand.reduce((s, k) => s + k.gew, 0)
  if (!summe) return null
  let r = zufall(saat, halle, tag, 'abenteuer') * summe, k = kand.at(-1)
  for (const x of kand) { r -= x.gew; if (r < 0) { k = x; break } }
  if (k.v) { const dauer = rollierend ? k.v.dauer : 1; return { ...k.v, dauer, aushang: { tag, bisTag: tag + dauer - 1 } } }
  const mini = k.frei[hash(saat, halle, tag, 'instanz') % k.frei.length]
  const id = `${k.rahmen}.${halle.replace(/^loc\.|\.guild_hall$/g, '')}.${tag}`
  const v = rahmenVertrag(welt, atlas, mini, { id, halle, rang })
  return { id, halle, herkunft: 'rahmen', rahmen: k.rahmen, titel: v.titel, art: v.art, stufe: v.stufe,
    wege: v.wege.map(w => ({ id: w.id, name: w.name, gold: w.gold, xp: w.xp })), ausgeblendet: [], vertrag: v, karte: v.karte, dauer: takt,
    aushang: { tag, bisTag: tag + takt - 1 } }
}

/** Alles, was der Planer je Lauf einmal vorbereitet (Analysen und Verankerung der Bibliothek). */
export async function vorbereiten({ welt, atlasPfad = A295 } = {}) {
  const bib = await ladeBibliothek(), atlas = await ladeAtlas(atlasPfad)
  const analysen = Object.fromEntries(bib.map(m => [m.meta.id, modulAnalyse(m)]))
  const verankert = atlas ? Object.fromEntries(bib.map(m => [m.meta.id, verankerung(m, { welt, atlas })])) : null
  return { bib, atlas, analysen, verankert }
}
