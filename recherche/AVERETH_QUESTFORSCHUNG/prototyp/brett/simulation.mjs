// Kampagnensimulation für Brettplaner und Kern: Tag für Tag Brett planen, als Engine-Ereignis buchen, Handlungen anwenden.
import { readdirSync, readFileSync } from 'node:fs'
import { chat, spielzug, falten, brett } from '../kern/kern.mjs'
import { planeBrett, ebenenStart, kartenzeile } from './planer.mjs'

export const ladeWelt = () => JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))

export async function ladeBibliothek() {
  const dir = new URL('../abenteuer/', import.meta.url)
  const mods = []
  for (const f of readdirSync(dir).filter(f => f.endsWith('.mjs') && !f.includes('.test.')).sort()) {
    const m = await import(new URL(f, dir))
    if (m.meta && m.vertrag) mods.push({ ...m })
  }
  return mods
}

const RESET = { 'mossback.1': 3, 'mossback.2': 3, 'glimmerdeep.1': 3, 'oldcrown.1': 3, 'oldcrown.2': 3 }

/** Erneuert geräumte Ebenen nach ihrer Frist (das tut im Produkt die Engine beim Zeitfortschritt). */
function erneuerungen(s, tag) {
  const out = []
  for (const [id, f] of Object.entries(s.ebenen)) {
    if (!f.geraeumt || f.einmal) continue                                    // Einmalstätten kehren nie wieder (Red Teams S1/S3)
    const zeit = s.log.filter(x => x.t === 'zeit' && x.pos <= f.geraeumt.pos).at(-1)?.minute ?? 540
    if (Math.floor(zeit / 1440) + 1 + (RESET[id] ?? 3) <= tag) out.push({ t: 'ebene.erneuert', ebene: id, instanz: f.instanz + 1 })
  }
  return out
}

/**
 * handlungen(tag, plan, s) → Liste von Befehlsereignissen für diesen Tag (nach dem Brettblick).
 * Liefert je Tag: { tag, plan, ansicht } (ansicht = offene + abgenommene Aushänge nach der Buchung).
 */
export function simuliere({ welt, bib, saat, halle, tage, handlungen = () => [], rang = 'F', hallen }) {
  hallen ??= welt.siedlungen.filter(s => s.halle).map(s => s.id)
  // Einmalstätten entstehen erst mit ihrem Aushang (modulVertrag → staetten), nicht ab Tag 1. Startbörse für Preise (z. B. eine Floßälteste).
  const c = chat({ hier: halle, hallen, minute: 9 * 60, gold: 50, ebenen: { ...ebenenStart() } })
  const verlauf = []
  for (let tag = 1; tag <= tage; tag++) {
    const morgen = (tag - 1) * 1440 + 9 * 60
    spielzug(c, [{ t: 'zeit', minute: Math.max(morgen, falten(c).minute) }, ...erneuerungen(falten(c), tag)])
    const plan = planeBrett({ welt, bib, kampagne: { saat }, halle, tag, s: falten(c), rang })
    spielzug(c, plan.ereignisse)                                   // das Brett liegt im Datensatz des Brettblicks
    const s = falten(c)
    const ansicht = brett(s, halle)
    verlauf.push({ tag, plan, offen: ansicht.offen, abgenommen: ansicht.abgenommen, notizen: plan.notizen })
    const h = handlungen(tag, plan, s, ansicht, c)
    if (h.length) spielzug(c, h)
  }
  return { c, verlauf, s: falten(c) }
}

export function alsMarkdown(titel, eintrag, welt) {
  const z = [`#### ${titel}`, '', '| Platz | Aushang | Ort | Stufe · Gefahr | Typ | Lohn | XP | hängt bis |', '|---|---|---|---|---|---|---|---|']
  for (const v of eintrag.offen) {
    const k = kartenzeile(v)
    z.push(`| ${k.slot ?? 'F'}${k.seltenheit !== 'gewoehnlich' ? ' ✦' : ''} | **${k.titel}**${k.wege > 1 ? ` (${k.wege} Wege${k.teil ? ', Teilstufe' : ''})` : k.teil ? ' (Teilstufe)' : ''} | ${k.ort ?? '–'} | L${k.stufe} · ${k.gefahr} | ${k.typ} | ${k.gold} G | ${k.xp} | Tag ${k.bisTag} |`)
  }
  if (eintrag.abgenommen.length) z.push('', ...eintrag.abgenommen.map(a => `- *Abgenommen:* ${a.titel} – ${GRUND[a.warum.split(':')[0]] ?? a.warum}`))
  if (eintrag.notizen.length) z.push('', ...eintrag.notizen.map(n => `- *Räumung:* ${n}`))
  return z.join('\n')
}
export const GRUND = {
  ebene_geraeumt_fremd: 'die Ebene wurde in diesem Zyklus von einer anderen Kompanie geräumt',
  ebene_geraeumt_pc: 'die Ebene ist in diesem Zyklus schon geräumt',
  ebene_fremd_zu_weit: 'andere Kompanien sind in dieser Instanz zu weit',
  schon_vergeben: 'Ziel bereits in einem anderen Vertrag gebunden',
  lage_entschieden: 'die andere Seite wurde gewählt und erledigt',
  abgelaufen: 'Aushangdauer abgelaufen',
  fenster_geschlossen: 'das Zeitfenster hat sich geschlossen',
  ziel_schon_bezwungen: 'das Ziel wurde bereits bezwungen',
  keine_ebene: 'Ebene unbekannt',
  tabu_verletzt: 'ein Ausschluss des Auftrags ist schon verletzt (etwa das zu schonende Ziel getötet)',
  schon_ausgehaengt: 'dieser Vertrag läuft schon oder ist erledigt',
  vertrag_ungueltig: 'Vertragsdaten ungültig'
}
