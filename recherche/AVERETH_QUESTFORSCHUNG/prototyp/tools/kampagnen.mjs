// Kampagnenläufe mit einem einfachen Spieler: Er nimmt jeden Morgen das erste offene Abenteuer seiner Halle an und löst es
// mit dem bestbezahlten Weg, den der Autopilot erreicht. Zeigt, wie Folgeabenteuer, Paare und Lagen sich in echten
// Läufen öffnen und wie verschieden Kampagnen derselben Halle verlaufen.
// Aufruf: node tools/kampagnen.mjs [saaten=200] [tage=14]
import { ladeWelt, ladeBibliothek, simuliere } from '../brett/simulation.mjs'
import { lagenFuer, LAGEN } from '../brett/lagen.mjs'
import { falten, neuLaden } from '../kern/kern.mjs'
import { loese } from './autopilot.mjs'

const [SAATEN = 200, TAGE = 14] = process.argv.slice(2).map(Number)
const welt = ladeWelt(), bib = await ladeBibliothek()
const name = id => welt.siedlungen.find(s => s.id === id)?.name ?? id
const hallenMitModulen = [...new Set(bib.map(m => m.meta.halle))]

/** Der Spieler: ein Abenteuer zur Zeit, bestbezahlter erreichbarer Weg; gelöst wird auf einer Kopie, dann echt. */
function spieler(protokoll) {
  return (tag, plan, s, ansicht, c) => {
    if (Object.values(s.vertraege).some(q => q.status === 'aktiv')) return []
    const q = ansicht.offen.find(v => v.rahmen === 'modul')
    if (!q) return []
    for (const w of [...q.wege].sort((a, b) => b.gold - a.gold)) for (const spaet of [false, true]) {
      const probe = neuLaden(c)
      if (!loese(probe, q.id, w.id, { halle: q.halle, spaet }).ok) continue
      const r = loese(c, q.id, w.id, { halle: q.halle, spaet })
      protokoll.push({ tag, id: q.id, modul: q.modul, titel: q.titel, weg: w.name, gold: r.gold, ok: r.ok })
      return []
    }
    return []
  }
}

const zusammen = {}
const beispiele = {}
for (const halle of hallenMitModulen) {
  const z = zusammen[halle] = { laeufe: 0, gesehen: {}, geloest: {}, fassung: {}, lagen: {}, verschiedene: [] }
  for (let i = 0; i < SAATEN; i++) {
    const protokoll = []
    const saat = `kampagne-${i}`
    const lauf = simuliere({ welt, bib, saat, halle, tage: TAGE, handlungen: spieler(protokoll) })
    z.laeufe++
    const gesehen = new Set(lauf.verlauf.flatMap(v => v.offen.filter(q => q.rahmen === 'modul').map(q => q.id)))
    for (const id of gesehen) z.gesehen[id] = (z.gesehen[id] ?? 0) + 1
    for (const p of protokoll.filter(p => p.ok)) z.geloest[p.id] = (z.geloest[p.id] ?? 0) + 1
    for (const q of Object.values(lauf.s.vertraege).filter(q => q.rahmen === 'modul' && q.id === q.modul)) {
      const m = bib.find(x => x.meta.id === q.modul); const f = m?.meta.fassungen?.length ? (await import('../brett/planer.mjs')).fassungFuer({ saat }, m.meta) : null
      if (f) { const k = `${q.modul}:${f}`; z.fassung[k] = (z.fassung[k] ?? 0) + 1 }
    }
    for (const l of lagenFuer(lauf.s, halle)) { const k = `${l.name}: ${l.stufenname ?? l.stufe}`; z.lagen[k] = (z.lagen[k] ?? 0) + 1 }
    z.verschiedene.push(gesehen.size)
    if (i < 3) (beispiele[halle] ??= []).push({ saat, protokoll, lagen: lagenFuer(lauf.s, halle) })
  }
}

const pct = (a, b) => `${Math.round(100 * a / b)} %`
const aus = [`### Kampagnenläufe (${SAATEN} Saaten je Halle, ${TAGE} Tage, ein Spieler, der jedes Abenteuer annimmt)`, '']
for (const [halle, z] of Object.entries(zusammen)) {
  const mods = bib.filter(m => m.meta.halle === halle)
  aus.push(`#### ${name(halle)}`, '', '| Abenteuer | am Brett gesehen | gelöst | Voraussetzung |', '|---|---|---|---|')
  const ids = [...new Set([...mods.map(m => m.meta.id), ...Object.keys(z.gesehen)])]
  for (const id of ids) {
    const m = bib.find(x => x.meta.id === id) ?? bib.find(x => x.meta.paar?.id === id)
    const t = bib.find(x => x.meta.id === id)?.meta.titel ?? m?.meta.paar?.titel ?? id
    const vor = m?.meta.voraussetzung ? (m.meta.voraussetzung.vertrag ? `nach „${bib.find(x => x.meta.id === m.meta.voraussetzung.vertrag)?.meta.titel}“` : `Lage ${m.meta.voraussetzung.lage}`) :
      bib.some(o => (o.meta.folgt ?? []).some(f => f.oeffnet === id)) ? `nach ${bib.filter(o => (o.meta.folgt ?? []).some(f => f.oeffnet === id)).map(o => `„${o.meta.titel}“`).join(', ')}` :
      m?.meta.paar?.id === id ? `Paarvertrag zu „${m.meta.titel}“` : m?.meta.seltenheit !== 'gewoehnlich' && m ? `${m.meta.seltenheit}` : m?.meta.einstieg || m?.meta.art === 'einstieg' ? 'Startbrett' : '–'
    aus.push(`| ${t} | ${pct(z.gesehen[id] ?? 0, z.laeufe)} | ${pct(z.geloest[id] ?? 0, z.laeufe)} | ${vor} |`)
  }
  const v = z.verschiedene; v.sort((a, b) => a - b)
  aus.push('', `Verschiedene Abenteuer je Kampagne: Median ${v[Math.floor(v.length / 2)]}, Spanne ${v[0]}–${v.at(-1)}.`)
  if (Object.keys(z.fassung).length) aus.push(`Fassungen: ${Object.entries(z.fassung).sort().map(([k, n]) => `${k} ${n}`).join(' · ')}.`)
  if (Object.keys(z.lagen).length) aus.push(`Lagen am Ende: ${Object.entries(z.lagen).sort().map(([k, n]) => `${k} (${pct(n, z.laeufe)})`).join(' · ')}.`)
  aus.push('')
}
aus.push('<!-- BEISPIELE -->', '')
for (const [halle, bs] of Object.entries(beispiele)) for (const b of bs.slice(0, 2)) {
  if (!b.protokoll.length) continue
  aus.push(`- **${name(halle)}, ${b.saat}:** ${b.protokoll.map(p => `Tag ${p.tag} „${p.titel}“ → ${p.weg} (${p.gold} G)`).join('; ')}${b.lagen.length ? `. Lage: ${b.lagen.map(l => `${l.name} – ${l.stufenname}`).join(', ')}` : ''}.`)
}
console.log(aus.join('\n'))
