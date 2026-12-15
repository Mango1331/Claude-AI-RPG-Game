// Kernaudit E3 · Code-Analyse der 25 Modulverträge (nur lesen, nichts in proto/ ändern).
// Aufruf: node verein/audit/module_merkmale.mjs [--json] [--dir=<Ordner der Abenteuermodule>]
// Für jedes Modul: alle Fassungen, Paarfabriken (z. B. rufer_thornfell.kopfgeld) und Einmalstätten.
// E9: Der Modulordner liegt relativ zum Skript: im Arbeitsordner ../../proto/abenteuer (Skript in verein/audit/), in der
// kopierten Fassung ../abenteuer (Skript in prototyp/tools/). --dir geht vor. Die Ausgabe ist dieselbe wie vorher.
import { readdirSync, existsSync } from 'node:fs'
import { pathToFileURL, fileURLToPath } from 'node:url'

const DIR = process.argv.find(a => a.startsWith('--dir='))?.slice(6)
  ?? ['../../proto/abenteuer/', '../abenteuer/'].map(r => fileURLToPath(new URL(r, import.meta.url))).find(d => existsSync(d))
if (!DIR) { console.error('Modulordner nicht gefunden (--dir=<Ordner> angeben)'); process.exit(2) }
const dateien = readdirSync(DIR).filter(f => f.endsWith('.mjs') && !f.includes('.test.')).sort()

// Baustein je Schritt
function baustein(st, staetten) {
  if (st.frage === 'AUSGANG') {
    if (st.familie) return 'ERLEGEN'
    if (st.ebene && st.feld) return 'FELD'
    if (st.ebene) return staetten.has(st.ebene) ? 'RAEUMEN_EINMAL' : 'RAEUMEN'
    if (st.ziel) return 'STELLEN'
  }
  if (st.frage === 'ORT') {
    if (st.halten) return 'POSTEN'
    if (st.mit || st.traegt) return 'BRINGEN'
    if (st.bis != null) return 'ORT_FRIST'
    return 'ORT'
  }
  if (st.frage === 'SACHE') return 'BRINGEN'
  if (st.frage === 'WAHL') return 'WAHL'
  return '?'
}

function merkmaleVertrag(v, staetten) {
  const m = new Set()
  const sts = Object.fromEntries(v.schritte.map(s => [s.id, s]))
  for (const st of v.schritte) {
    if (st.sichtbar === false) m.add('verdeckt')
    if (st.frei) m.add('frei')
    if (st.frage === 'ORT') {
      if (st.halten) { m.add('posten'); if (st.halten.ab != null) m.add('posten.ab'); if (st.halten.schuetzling) m.add('posten.schuetzling') }
      if (st.mit) m.add('ort.mit'); if (st.traegt) m.add('ort.traegt'); if (st.bis != null) m.add('ort.bis')
    }
    if (st.frage === 'AUSGANG') {
      if (st.wortbruch) m.add('wortbruch:true')
      const wie = st.wie ?? ['getoetet']
      if (st.ziel) { if (wie.includes('ergeben')) m.add('ausgang.ergeben'); if (wie.includes('geflohen')) m.add('ausgang.geflohen') }
      if (st.ebene && st.feld) m.add('feld')
    }
    if (st.frage === 'SACHE') { m.add('sache'); if (st.an) m.add('sache.an'); if (st.unberuehrt) m.add('sache.unberuehrt') }
    if (st.frage === 'WAHL') { m.add('wahl'); if (st.preis && Object.keys(st.preis).length) m.add('wahl.preis'); if (st.nach) m.add('wahl.nach') }
  }
  const stufen = [...v.wege, ...(v.teil ? [v.teil] : [])]
  if (v.wege.length > 1) m.add('mehrere_wege')
  if (v.teil) m.add('teil')
  for (const w of stufen) {
    if (w.wahl && Object.keys(w.wahl).length) m.add('weg.wahl')
    for (const t of w.tabu ?? []) {
      m.add('tabu')
      const b = t.frage === 'AUSGANG' ? (t.familie ? 'pop' : t.ebene && t.feld ? 'feld' : t.ebene ? 'ebene' : 'ziel') : t.frage.toLowerCase()
      m.add('tabu.' + b)
      if (t.wortbruch) m.add('tabu.wortbruch')
    }
  }
  if (v.teil?.tabu?.length) m.add('teil.tabu')
  for (const b of v.buehne ?? []) {
    if (b.wahl) m.add('buehne.wahl'); if (b.ausser?.length) m.add('ausser'); if (b.zeigt?.length) m.add('buehne.zeigt')
    for (const x of b.schafft ?? []) { m.add('schafft.' + x.t); if (x.t === 'wesen' && x.vorlage) m.add('person') }
  }
  const nach = (v.buehne ?? []).map(b => b.nach); if (nach.length !== new Set(nach).size) m.add('buehne.mehrfach_je_ausloeser')
  for (const k of v.exklusiv ?? []) m.add('exklusiv.' + k.split(':')[0])
  for (const st of v.schritte) if (st.frage === 'AUSGANG' && st.ebene && staetten.has(st.ebene)) m.add('einmalstaette.genutzt')
  // Bausteine je Vollweg (braucht + Tabu + Wahl)
  const wegB = stufen.map(w => {
    const bs = new Set(w.braucht.map(id => baustein(sts[id], staetten)))
    if (w.tabu?.length) bs.add('TABU')
    if (w.wahl && Object.keys(w.wahl).length) bs.add('WAHL')
    if (w.braucht.some(id => sts[id].sichtbar === false)) bs.add('VERDECKT')
    return { id: w.id, teil: w === v.teil, bs: [...bs].sort() }
  })
  return { m, wegB }
}

const BASIS = new Set(['ERLEGEN', 'RAEUMEN', 'STELLEN'])
const BASIS_ORT = new Set([...BASIS, 'ORT'])
const ergebnisse = []
for (const f of dateien) {
  const mod = await import(pathToFileURL(`${DIR}/${f}`).href)
  const meta = mod.meta
  const staettenObj = typeof mod.staette === 'function' ? mod.staette() : {}
  const staetten = new Set(Object.keys(staettenObj))
  const fassungen = meta.fassungen?.length ? meta.fassungen : [undefined]
  const vertraege = fassungen.map(fs => ({ quelle: `vertrag(${fs ?? ''})`, v: mod.vertrag(fs) }))
  for (const [k, fn] of Object.entries(mod)) if (typeof fn === 'function' && !['vertrag', 'staette'].includes(k))
    for (const fs of fassungen) vertraege.push({ quelle: `${k}(${fs ?? ''})`, v: fn(fs) })
  const m = new Set(); const wege = []
  for (const { quelle, v } of vertraege) {
    const r = merkmaleVertrag(v, staetten)
    r.m.forEach(x => m.add(x)); wege.push(...r.wegB.map(w => ({ ...w, quelle })))
  }
  if (staetten.size) m.add('einmalstaette')
  if (Object.values(staettenObj).some(st => st.wesen && Object.keys(st.wesen).length)) m.add('feldkopplung')
  if (meta.fassungen?.length > 1) m.add('fassungen')
  if (meta.voraussetzung?.vertrag) m.add('voraussetzung.vertrag'); if (meta.voraussetzung?.lage) m.add('voraussetzung.lage')
  if (meta.folgt?.length) m.add('folgt'); if (meta.paar) m.add('paar'); if (meta.lage?.gegenstueck) m.add('lage.gegenstueck')
  if (meta.seltenheit && meta.seltenheit !== 'gewoehnlich') m.add('selten')
  // Klassifikation
  const vollwege = wege.filter(w => !w.teil)
  const nurBasis = w => w.bs.every(b => BASIS.has(b))
  const nurBasisOrt = w => w.bs.every(b => BASIS_ORT.has(b))
  const nurBasisOrtVerdeckt = w => w.bs.every(b => BASIS_ORT.has(b) || b === 'VERDECKT')
  ergebnisse.push({
    modul: meta.id, art: meta.art, stufe: meta.stufe, kampfPflicht: meta.kampfPflicht, seltenheit: meta.seltenheit,
    vertraege: vertraege.length, vollwege: vollwege.length, teilstufen: wege.length - vollwege.length,
    merkmale: [...m].sort(),
    wege: wege.map(w => `${w.quelle}:${w.id}${w.teil ? '(teil)' : ''}=${w.bs.join('+')}`),
    alleVollwegeBasis: vollwege.every(nurBasis), einVollwegBasis: vollwege.some(nurBasis),
    alleVollwegeBasisOrt: vollwege.every(nurBasisOrt), einVollwegBasisOrt: vollwege.some(nurBasisOrt),
    alleVollwegeBasisOrtVerdeckt: vollwege.every(nurBasisOrtVerdeckt), einVollwegBasisOrtVerdeckt: vollwege.some(nurBasisOrtVerdeckt),
    bausteine: [...new Set(wege.flatMap(w => w.bs))].sort()
  })
}

if (process.argv.includes('--json')) { console.log(JSON.stringify(ergebnisse, null, 1)); process.exit(0) }
for (const e of ergebnisse) {
  console.log(`\n## ${e.modul} (${e.art}, L${e.stufe}, kampfPflicht=${e.kampfPflicht}, ${e.seltenheit}) · ${e.vertraege} Vertrag/Verträge, ${e.vollwege} Vollwege, ${e.teilstufen} Teil`)
  console.log('  Bausteine:', e.bausteine.join(', '))
  console.log('  Merkmale :', e.merkmale.join(', '))
  for (const w of e.wege) console.log('   ', w)
}
const z = (f) => ergebnisse.filter(f).map(e => e.modul)
const zeig = (t, l) => console.log(`${t}: ${l.length} · ${l.join(', ')}`)
console.log('\n# Zählung (25 Module)')
zeig('alle Vollwege nur ERLEGEN/RAEUMEN/STELLEN (streng, ohne ORT, ohne verdeckt)', z(e => e.alleVollwegeBasis))
zeig('mind. ein Vollweg nur ERLEGEN/RAEUMEN/STELLEN (streng)', z(e => e.einVollwegBasis))
zeig('alle Vollwege nur Basis + einfacher ORT (ohne verdeckt, Tabu, Wahl)', z(e => e.alleVollwegeBasisOrt))
zeig('mind. ein Vollweg nur Basis + einfacher ORT', z(e => e.einVollwegBasisOrt))
zeig('alle Vollwege nur Basis + einfacher ORT + verdeckt', z(e => e.alleVollwegeBasisOrtVerdeckt))
zeig('mind. ein Vollweg Basis + einfacher ORT + verdeckt', z(e => e.einVollwegBasisOrtVerdeckt))
const hat = k => z(e => e.merkmale.includes(k))
const bau = k => z(e => e.bausteine.includes(k))
for (const k of ['ERLEGEN', 'RAEUMEN', 'RAEUMEN_EINMAL', 'STELLEN', 'FELD', 'ORT', 'ORT_FRIST', 'BRINGEN', 'POSTEN', 'WAHL', 'TABU', 'VERDECKT']) zeig(`Baustein ${k} (in einem Weg/Teil)`, bau(k))
for (const k of ['sache', 'ort.mit', 'ort.traegt', 'ort.bis', 'posten', 'posten.ab', 'posten.schuetzling', 'tabu', 'tabu.ziel', 'tabu.pop', 'tabu.feld', 'tabu.ort', 'tabu.wahl', 'tabu.sache', 'teil.tabu',
  'verdeckt', 'frei', 'wahl', 'wahl.preis', 'wahl.nach', 'weg.wahl', 'buehne.wahl', 'ausser', 'buehne.mehrfach_je_ausloeser', 'einmalstaette', 'einmalstaette.genutzt', 'feldkopplung', 'feld',
  'fassungen', 'wortbruch:true', 'tabu.wortbruch', 'ausgang.ergeben', 'ausgang.geflohen', 'person', 'schafft.wesen', 'schafft.ding', 'mehrere_wege', 'teil', 'sache.an', 'sache.unberuehrt',
  'voraussetzung.vertrag', 'voraussetzung.lage', 'folgt', 'paar', 'lage.gegenstueck', 'exklusiv.person', 'exklusiv.ding', 'exklusiv.ort', 'exklusiv.ebene', 'exklusiv.lage', 'exklusiv.wesen', 'selten'])
  zeig(`Merkmal ${k}`, hat(k))
