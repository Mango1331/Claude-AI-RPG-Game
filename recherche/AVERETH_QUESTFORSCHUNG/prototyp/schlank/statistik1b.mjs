// Messung Abenteuerplatz (Stufe 1b) · 6 Hallen × Saaten × 30 Tage, Rang F und E, Stufen 1a/1b/2/3. Keine Modellaufrufe.
// Aufruf: node schlank/statistik1b.mjs [--saaten 20] [--tage 30] [--wechsel tagesbrett|rollierend] [--fassung planer] [--person] [--umhaengen] [--auffuellen]
//         [--beispiele] [--nur module|lauf] [--radius-f N] [--radius-e N] [--ohne bergung,einstieg,…] [--baustein BRINGEN_SACHE=4,…]
// Messoptionen (E10; ohne Angabe bleibt alles wie vorher):
//   --radius-f/--radius-e N  Radius je Rang (Ring 0–4) nur für diesen Lauf. Gesetzt wird der Datenwert welt.regeln.radius im Speicher,
//                            also lesen Planer (wahlen), Rahmen, Umhängung und Räumungsprüfung denselben Wert.
//   --ohne a,b               Rahmenarten ausschließen (opt.rahmen = übrige Arten), z. B. --ohne bergung.
//   --baustein B=ST,…        Stufe eines Bausteins verschieben (opt.override), z. B. BRINGEN_SACHE=4: RECOVER bleibt bis Stufe 4 pausiert.
// Gibt Markdown-Tabellen aus (Teil 1 Module je Stufe, Teil 2 Verankerung, Teil 3 Rahmen, Teil 4 Simulation, Teil 5 Beispielbretter).
// Simulation wie schlank/statistik.mjs (Kompanien, Erneuerung, einfacher Spieler, erzählte Behauptungen, Swipe, Edit, Reload),
// dazu ein Spieler für Abenteuer (annehmen, nach 1–3 Tagen über einen erlaubten Weg abgeben, selten aufgeben).
import { readFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'
import { wische, bearbeite, neuLaden, gebunden, raeumbar, versiegelt } from './kern.mjs'
import { wahlen } from './auftrag.mjs'
import { planeBrett1b, falte1b, brett1b } from './brett1b.mjs'
import * as A from './abenteuerplatz.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt295.json', import.meta.url)))
const arg = (k, d) => { const i = process.argv.indexOf(k); return i < 0 ? d : process.argv[i + 1] }
const hat = k => process.argv.includes(k)
const SAATEN = Number(arg('--saaten', 20)), TAGE = Number(arg('--tage', 30)), GROESSE = welt.regeln.brett_groesse.wert
const fehler = text => { console.error(`statistik1b: ${text}`); process.exit(2) }
for (const rang of Object.keys(welt.regeln.radius.wert)) {                 // --radius-f / --radius-e: Datenwert nur für diesen Lauf
  const k = `--radius-${rang.toLowerCase()}`
  if (!hat(k)) continue
  const r = Number(arg(k))
  if (!Number.isInteger(r) || r < 0 || r > 4) fehler(`${k} braucht einen Ring 0–4, nicht ${arg(k)}`)
  welt.regeln.radius.wert[rang] = r
}
const RAHMEN = Object.keys(A.RAHMEN_STUFE)
const OHNE = hat('--ohne') ? String(arg('--ohne')).split(',').filter(Boolean) : []
for (const x of OHNE) if (!RAHMEN.includes(x)) fehler(`--ohne: unbekannte Rahmenart ${x} (bekannt: ${RAHMEN.join(', ')})`)
const BAUSTEIN = hat('--baustein') ? Object.fromEntries(String(arg('--baustein')).split(',').filter(Boolean).map(x => x.split('='))) : null
for (const [b, st] of Object.entries(BAUSTEIN ?? {})) if (!(b in A.STUFE_VON) || !A.STUFEN.includes(st)) fehler(`--baustein: ${b}=${st} ist kein Baustein mit Stufe (${A.STUFEN.join(', ')})`)
const OPT = { ...A.STANDARD, ...(hat('--fassung') ? { fassung: arg('--fassung') } : {}), ...(hat('--person') ? { personZiel: true } : {}), ...(hat('--umhaengen') ? { umhaengen: true } : {}), ...(hat('--auffuellen') ? { auffuellen: true } : {}),
  ...(OHNE.length ? { rahmen: RAHMEN.filter(x => !OHNE.includes(x)) } : {}), ...(BAUSTEIN ? { override: BAUSTEIN } : {}) }
const NUR = arg('--nur', null), WECHSEL = arg('--wechsel', welt.regeln.wechsel.wert)
const RADIUS = rang => welt.regeln.radius.wert[rang]
/** Populationen einer Landschaft, deren Tiere für eine Jagd zählen können (wie schlank/statistik.mjs beute). */
const beute = b => Object.entries(welt.gebiete).filter(([, g]) => g.landschaft === b.landschaft)
  .flatMap(([id, g]) => g.populationen.filter(p => p.familie === b.familie && p.anker === b.koerper).map(p => ({ gebiet: id, ...p })))
const vor = await A.vorbereiten({ welt })
const kurz = id => welt.hallen.find(h => h.id === id)?.name ?? id
const pct = (a, b) => (b ? `${(100 * a / b).toFixed(0)} %` : '–')
const log = (...x) => console.log(...x)
log(`# statistik1b · Optionen ${JSON.stringify(OPT)} · Wechsel ${WECHSEL} · Radius F ${RADIUS('F')} / E ${RADIUS('E')} · welt295 ${welt.herkunft.commit.slice(0, 8)} · Atlas ${vor.atlas ? 'geladen' : 'FEHLT'}`)

// ---------------------------------------------------------------- Teil 1: Module je Stufe
if (!NUR || NUR === 'module') {
  const varianten = [['streng (SYNTHESE: Fassung erst 4, keine Person als Ziel)', A.STANDARD], ['Fassung als Planerwahl', { ...A.STANDARD, fassung: 'planer' }],
    ['Fassung als Planerwahl + Person als Ziel (ENT-212)', { ...A.STANDARD, fassung: 'planer', personZiel: true }],
    ['Vergleich: streng, aber BRINGEN-Sache erst ab 2', { ...A.STANDARD, override: { BRINGEN_SACHE: '2' } }],
    ['Vergleich: Planerwahl, aber BRINGEN-Sache erst ab 2', { ...A.STANDARD, fassung: 'planer', override: { BRINGEN_SACHE: '2' } }]]
  log('\n## Teil 1 · Spielbare Module je Stufe (mind. ein Vollweg; Wege über der Stufe ausgeblendet; Teilstufe erst in 4)\n')
  log('| Variante | 1a | 1b | 2 | 3 | 4 |'); log('|---|---|---|---|---|---|')
  for (const [name, o] of varianten) {
    const z = st => { const m = vor.bib.filter(m => A.erlaubteWege(vor.analysen[m.meta.id], st, o).some(w => !w.teil)); const w = vor.bib.reduce((n, m) => n + A.erlaubteWege(vor.analysen[m.meta.id], st, o).filter(w => !w.teil).length, 0); return `${m.length} (${w} Wege)` }
    log(`| ${name} | ${A.STUFEN.map(z).join(' | ')} |`)
  }
  for (const [name, o] of varianten.slice(0, 3)) for (const st of ['1b', '2']) log(`- ${name}, Stufe ${st}: ${vor.bib.filter(m => A.erlaubteWege(vor.analysen[m.meta.id], st, o).some(w => !w.teil)).map(m => m.meta.id).join(', ')}`)
  // Zählweise des Audits (nur Kategorien, wie verein/audit/stufen_module.txt), dazu BRINGEN-Sache ohne Person
  const okOrt = new Set(['ERLEGEN', 'RAEUMEN', 'STELLEN', 'ORT', 'VERDECKT']), okBringen = new Set([...okOrt, 'BRINGEN'])
  const person = w => w.bausteine.some(b => ['BRINGEN_PERSON', 'UEBERGABE', 'PERSON_ZIEL'].includes(b))
  const alleWege = m => Object.values(vor.analysen[m.meta.id].je).flatMap(j => [...j.haupt, ...j.paar]).filter(w => !w.teil)
  const audit = f => vor.bib.filter(m => alleWege(m).some(f)).map(m => m.meta.id)
  for (const [name, f] of [['nur ORT als Auslöser', w => w.audit.every(x => okOrt.has(x))], ['+ BRINGEN-Sache ohne Person', w => w.audit.every(x => okBringen.has(x)) && !person(w)], ['+ BRINGEN mit Person', w => w.audit.every(x => okBringen.has(x))]])
    log(`- Audit-Zählweise, ${name}: ${audit(f).length} · ${audit(f).join(', ')}`)
  log(`- Vollwege mit Bühne (alle Fassungen, mit Paarverträgen): ${vor.bib.reduce((n, m) => n + alleWege(m).filter(w => w.bausteine.includes('BUEHNE')).length, 0)} von ${vor.bib.reduce((n, m) => n + alleWege(m).length, 0)}`)
  const wege1b = vor.bib.flatMap(m => A.erlaubteWege(vor.analysen[m.meta.id], '1b', { ...A.STANDARD, fassung: 'planer' }).filter(w => !w.teil).map(w => ({ m: m.meta.id, ...w })))
  log(`- 1b-Vollwege (Planerwahl) mit einfachem ORT, der nichts auslöst (Reihenfolge nur über Bühne nicht gesichert): ${wege1b.filter(w => w.ortOhneAusloeser.length).map(w => `${w.m}:${w.id}`).join(', ') || 'keiner'}`)
  log('\n| Modul | Halle .295 | Art | L | kleinste Stufe streng / Planer-Fassung / +Person | fehlt für 1b (streng) | Verankerung | Umhängung |')
  log('|---|---|---|---|---|---|---|---|')
  for (const m of vor.bib) {
    const a = vor.analysen[m.meta.id], v = vor.verankert?.[m.meta.id]
    const st = o => A.modulStufe(a, o) ?? 'nie'
    log(`| ${m.meta.id} | ${v ? `${kurz(v.halle.halle)}${v.halle.status === 'umzuhaengen' ? ` (umgehängt, R${v.halle.ring})` : ''}` : '?'} | ${m.meta.art} | ${m.meta.stufe} | ${st(A.STANDARD)} / ${st({ ...A.STANDARD, fassung: 'planer' })} / ${st({ fassung: 'planer', personZiel: true })} | ${A.fehltFuer(a, '1b').join(', ') || '–'} | ${v?.status ?? '?'} | ${v?.fixes.join(', ') || '–'} |`)
  }
  // ---------------------------------------------------------------- Teil 2: Verankerung
  if (vor.verankert) {
    const V = Object.values(vor.verankert), zaehl = (l, k) => l.filter(x => x.status === k).length
    log('\n## Teil 2 · Verankerung in .295\n')
    log(`Module: direkt ${zaehl(V, 'direkt')} · umzuhängen ${zaehl(V, 'umzuhaengen')} (davon nur Atlas-IDs ${V.filter(v => v.status === 'umzuhaengen' && v.fixes.every(f => f === 'id' || f === 'name')).length}) · ohne Gegenstück ${zaehl(V, 'ohne')}`)
    const fix = {}; for (const v of V) for (const f of v.fixes) fix[f] = (fix[f] ?? 0) + 1
    log(`Umhängung je Art (Module): ${Object.entries(fix).map(([k, n]) => `${k} ${n}`).join(' · ')}`)
    const orte = V.flatMap(v => v.orte), auf = V.flatMap(v => v.auftraggeber), ws = V.flatMap(v => v.wesen), hal = V.map(v => v.halle)
    log('\n| Verweis | gesamt | direkt | organisch | umzuhängen | ohne | nur Text |'); log('|---|---|---|---|---|---|---|')
    for (const [n, l] of [['Halle', hal], ['Orte', orte], ['Auftraggeber', auf], ['Wesen', ws]]) log(`| ${n} | ${l.length} | ${zaehl(l, 'direkt')} | ${zaehl(l, 'organisch')} | ${zaehl(l, 'umzuhaengen')} | ${zaehl(l, 'ohne')} | ${zaehl(l, 'nur Text')} |`)
    log('\nNicht direkt verankerte Verweise:')
    for (const v of V) for (const x of [...(v.halle.status !== 'direkt' ? [{ name: `Halle → ${kurz(v.halle.halle)} R${v.halle.ring}`, status: v.halle.status, fix: 'halle' }] : []), ...v.orte, ...v.wesen].filter(x => !['direkt', 'organisch'].includes(x.status)))
      log(`- ${v.id}: ${x.name ?? x.id} · ${x.status}${x.fix ? ` (${x.fix})` : ''}${x.grund ? ` · ${x.grund}` : ''}`)
  }
  // ---------------------------------------------------------------- Teil 3: Rahmen aus den Daten
  log('\n## Teil 3 · Engine-Rahmen je Halle (Minimalverträge {rahmen, ort, ziel} aus .295-Daten; Instanzen · verschiedene Orte)\n')
  log('| Rang | Halle | kopfgeld (1b) | bergung (1b) | einstieg (1b) | geleit (2) |'); log('|---|---|---|---|---|---|')
  for (const rang of ['F', 'E']) for (const h of welt.hallen) {
    const k = A.rahmenKandidaten(welt, vor.atlas, h.id, rang)
    log(`| ${rang} | ${h.name} | ${['kopfgeld', 'bergung', 'einstieg', 'geleit'].map(a => `${k[a].length} · ${new Set(k[a].map(x => x.ort)).size}`).join(' | ')} |`)
  }
}

// ---------------------------------------------------------------- Teil 4: Simulation
function lauf(halle, saat, rang, stufe, opt = OPT, beob = null) {
  const lg = [], out = { bretter: [], posts: [], verstoesse: [], ms: [], gruende: {}, rahmenFrei: {} }
  let msg = 0, wesen = 0
  const push = evs => { msg++; evs.forEach(e => lg.push({ ...e, msg })); return msg }
  const zz = (...t) => A.hash('sim', saat, halle, ...t) / 2 ** 32
  const v = (art, text) => out.verstoesse.push({ art, text, halle, saat, rang, stufe })
  const rk = A.rahmenKandidaten(welt, vor.atlas, halle, rang)
  for (let tag = 1; tag <= TAGE; tag++) {
    let { s, buch } = falte1b(lg, welt)
    const ev = [{ t: 'zeit', tag }]
    for (const [key, d] of Object.entries(welt.etagen)) {
      const f = s.etagen[key] ?? { instanz: 1, seit: 1 }
      if (tag >= f.seit + welt.dungeons[d.dungeon].reset_tage) ev.push({ t: 'erneuerung', etage: key, instanz: f.instanz + 1 })
    }
    push(ev); ({ s, buch } = falte1b(lg, welt))
    const komp = []
    for (const [key, d] of Object.entries(welt.etagen)) {
      const f = s.etagen[key] ?? { instanz: 1, plaetze: {}, geraeumt: null }
      if (f.geraeumt || versiegelt(s, key) || zz('komp', tag, key) > 0.3) continue
      const p = d.plaetze.find(p => p.id !== d.kopf && !f.plaetze[p.id]) ?? (!f.plaetze[d.kopf] ? { id: d.kopf } : null)
      if (p) komp.push({ t: 'platz', etage: key, instanz: f.instanz, platz: p.id, von: 'kompanie' })
    }
    push(komp); ({ s, buch } = falte1b(lg, welt))
    const t0 = performance.now()
    const plan = planeBrett1b({ welt, s, buch, saat, halle, tag, rang, stufe, vor, opt, wechsel: WECHSEL, radius: RADIUS(rang) })
    out.ms.push(performance.now() - t0)
    out.gruende[plan.grund] = (out.gruende[plan.grund] ?? 0) + 1
    const vk = s.abgelehnt.length, vb = buch.abgelehnt.length
    push(plan.ereignisse); ({ s, buch } = falte1b(lg, welt))
    if (s.abgelehnt.length > vk) v('kern_lehnt_aushang_ab', JSON.stringify(s.abgelehnt.slice(vk).map(x => x.warum)))
    if (buch.abgelehnt.length > vb) v('buch_lehnt_aushang_ab', JSON.stringify(buch.abgelehnt.slice(vb).map(x => x.warum)))
    const b = brett1b(s, buch, halle, tag), offen = b.offen, adv = b.abenteuer
    for (const [art, l] of Object.entries(rk)) if (A.stufeIdx(A.RAHMEN_STUFE[art]) <= A.stufeIdx(stufe) && (!opt.rahmen || opt.rahmen.includes(art)))
      out.rahmenFrei[art] = (out.rahmenFrei[art] ?? 0) + (l.some(x => !Object.values(buch.eintraege).some(e => e.karte.fingerabdruck.startsWith(`rahmen:${art}:${x.ort}`) && (e.status === 'aktiv' || (e.status === 'gelistet' && tag <= e.aushang.bisTag)))) ? 1 : 0)
    if (plan.abenteuer) out.posts.push({ tag, fp: plan.abenteuer.karte.fingerabdruck, herkunft: plan.abenteuer.herkunft === 'modul' ? 'Modul' : `Rahmen ${plan.abenteuer.rahmen}`, id: plan.abenteuer.id, nichtKampf: plan.abenteuer.karte.nichtKampf })
    out.bretter.push({ tag, n: offen.length + adv.length, n1a: offen.length, adv: adv.length, nichtKampf: adv.some(a => a.karte.nichtKampf), offen, advListe: adv,
      nkHerkunft: [...new Set(adv.filter(a => a.karte.nichtKampf).map(a => (a.herkunft === 'modul' ? 'Modul' : `Rahmen ${a.rahmen}`)))] })
    if (beob) beob({ tag, s, buch, plan, offen, adv })
    // Verstöße: Brettwünsche und Doppelaushang
    if (adv.length > 1) v('zwei_abenteuer', tag)
    for (const a of adv) if (Object.values(buch.eintraege).some(e => e.id !== a.id && e.karte.fingerabdruck === a.karte.fingerabdruck && e.status === 'aktiv')) v('laeuft_und_haengt', a.id)
    if (rang === 'F' && tag === 1 && !offen.some(x => x.art === 'ERLEGEN' && x.wesen.fenster[1] <= 4)) v('startauftrag_fehlt', halle)
    if (offen.filter(x => x.art === 'RAEUMEN').length > 1) v('zwei_raeumungen', tag)
    if (offen.length > GROESSE + 1) v('zu_viele', offen.length)
    for (const x of offen) { if (tag > x.aushang.bisTag) v('abgelaufen_angezeigt', x.id); if (gebunden(s, x.ziel, x.id)) v('gebunden_angezeigt', x.id) }
    for (const a of adv) if (tag > a.aushang.bisTag) v('abgelaufen_angezeigt', a.id)
    const alle = wahlen(welt, halle, rang, { radius: RADIUS(rang) })              // wie statistik.mjs:75-76 (Radius, Siegel)
    const raeumbarFrei = alle.filter(w => w.art === 'RAEUMEN').some(w => { const f = s.etagen[w.etage] ?? { plaetze: {}, geraeumt: null }; return !gebunden(s, `etage:${w.etage}`) && !f.geraeumt && !versiegelt(s, w.etage) && raeumbar(f, welt.etagen[w.etage]) })
    if (raeumbarFrei && !offen.some(x => x.art === 'RAEUMEN')) v('raeumung_fehlt', tag)
    const kampfFrei = alle.some(w => w.art === 'ERLEGEN' && !gebunden(s, `art:${w.population.split('#')[1]}`))
    if (offen.some(x => x.art === 'RAEUMEN') && !offen.some(x => x.art !== 'RAEUMEN') && kampfFrei) v('kein_weiterer_kampf', tag)
    // Spieler: 1a-Verträge wie statistik.mjs, Abenteuer (annehmen, abgeben über einen erlaubten Weg, selten aufgeben)
    const pe = []
    for (const q of Object.values(s.vertraege).filter(q => q.status === 'aktiv')) {
      if (q.erfuellt) { pe.push({ t: 'abgabe', id: q.id }); continue }
      if (zz('aufgabe', tag, q.id) < 0.04) { pe.push({ t: 'aufgabe', id: q.id }); continue }
      if (q.art === 'ERLEGEN') {                                                     // wie statistik.mjs (Engine-Felder, Artverwandte)
        const k = 1 + Math.floor(zz('k', tag, q.id) * 2), b = q.bedingung, pool = beute(b)
        const tier = i => { const eigen = zz('eigen', tag, i, q.id) < 0.6, p = eigen ? pool.find(x => x.gebiet === b.gebiet && x.art === b.art) : pool[Math.floor(zz('wo', tag, i, q.id) * pool.length)]
          return { art: p.art, koerper: p.anker, gebiet: p.gebiet, level: p.fenster[0] + Math.floor(zz('lv', tag, i, q.id) * (p.fenster[1] - p.fenster[0] + 1)), kampf: true } }
        for (let i = 0; i < k; i++) pe.push({ t: 'kill', wesen: `w${++wesen}`, ...tier(i), von: 'pc', wie: zz('wie', tag, i, q.id) < 0.2 ? 'geflohen' : 'getoetet' })
      } else {
        const f = s.etagen[q.bedingung.etage] ?? { instanz: 1, plaetze: {}, geraeumt: null }, d = welt.etagen[q.bedingung.etage]
        const p = q.art === 'STELLEN' ? (f.plaetze[d.kopf] ? null : { id: d.kopf }) : d.plaetze.find(p => !f.plaetze[p.id])
        const oben = q.bedingung.siegel && s.etagen[q.bedingung.siegel], o = welt.etagen[q.bedingung.siegel]
        if (versiegelt(s, q.bedingung.etage)) {
          const po = o.plaetze.find(p => !oben?.plaetze[p.id])
          if (po) pe.push({ t: 'platz', etage: q.bedingung.siegel, instanz: oben?.instanz ?? 1, platz: po.id, von: 'pc' })
        } else if (p && !f.geraeumt) pe.push({ t: 'platz', etage: q.bedingung.etage, instanz: f.instanz, platz: p.id, von: 'pc' })
      }
    }
    if (!Object.values(s.vertraege).some(q => q.status === 'aktiv') && offen.length && zz('nimmt', tag) < 0.7)
      pe.push({ t: 'annahme', id: offen[Math.floor(zz('welcher', tag) * offen.length)].id })
    const aktivA = Object.values(buch.eintraege).find(a => a.status === 'aktiv')
    if (aktivA) {
      const r = zz('a-fertig', tag, aktivA.id)
      if (r < 0.45) pe.push({ t: 'abenteuer.abgabe', id: aktivA.id, weg: aktivA.wege[A.hash(saat, aktivA.id, 'weg') % aktivA.wege.length].id })
      else if (r < 0.5) pe.push({ t: 'abenteuer.aufgabe', id: aktivA.id })
    } else if (adv.length && zz('a-nimmt', tag) < 0.5) pe.push({ t: 'abenteuer.annahme', id: adv[0].id })
    const spieler = push(pe)
    const aktivQ = Object.values(s.vertraege).find(q => q.status === 'aktiv')
    const erz = aktivQ?.art === 'ERLEGEN' ? { art: aktivQ.bedingung.art, koerper: aktivQ.bedingung.koerper, gebiet: aktivQ.bedingung.gebiet } : { art: 'x' }
    const antwort = push([{ t: 'kill', wesen: `erz${tag}`, ...erz, level: 30, kampf: true, von: 'pc', quelle: 'erzaehlung' },
      ...(aktivQ ? [{ t: 'abgabe', id: aktivQ.id, quelle: 'erzaehlung' }] : []),
      ...(aktivA ? [{ t: 'abenteuer.abgabe', id: aktivA.id, weg: aktivA.wege[0].id, quelle: 'erzaehlung' }] : [])])
    if (zz('swipe', tag) < 0.2) lg.splice(0, lg.length, ...wische(lg, antwort))
    if (zz('edit', tag) < 0.1) { lg.splice(0, lg.length, ...bearbeite(lg, spieler)); msg = spieler - 1; push(pe.filter(e => e.t !== 'kill' || e.von !== 'pc').slice(0, 2)) }
  }
  const end = falte1b(lg, welt)
  if (!isDeepStrictEqual(falte1b(neuLaden(lg), welt), end)) v('reload_abweichung', halle)
  if (end.buch.abgelehnt.some(x => x.warum !== 'erzaehlt' && x.t === 'abenteuer.aushang')) v('doppelaushang_versucht', halle)
  if (end.s.abgelehnt.some(x => x.quelle !== 'erzaehlung' && ['zeit_rueckwaerts', 'id_vergeben', 'instanz_folge', 'kein_platz', 'versiegelt'].includes(x.warum))) v('engine_ereignis_abgelehnt', halle)
  out.zahlungen = end.s.zahlungen.length
  out.erledigt = Object.values(end.buch.eintraege).filter(a => a.status === 'erledigt').length
  out.erzaehltAbgelehnt = end.buch.abgelehnt.filter(x => x.warum === 'erzaehlt').length
  return out
}

function auswertung(L) {
  const B = L.flatMap(l => l.bretter), P = L.flatMap(l => l.posts), V = L.flatMap(l => l.verstoesse)
  let wdh = 0
  for (const l of L) { const z = {}; for (const p of l.posts) { if (z[p.fp] != null && p.tag - z[p.fp] <= 7) wdh++; z[p.fp] = p.tag } }
  const herkunft = {}; for (const p of P) herkunft[p.herkunft] = (herkunft[p.herkunft] ?? 0) + 1
  const vArt = {}; for (const x of V) vArt[x.art] = (vArt[x.art] ?? 0) + 1
  const gr = {}; for (const l of L) for (const [k, n] of Object.entries(l.gruende)) gr[k] = (gr[k] ?? 0) + n
  const rf = {}; for (const l of L) for (const [k, n] of Object.entries(l.rahmenFrei)) rf[k] = (rf[k] ?? 0) + n
  return { B, P, V, wdh, herkunft, vArt, gr, rf, ms: L.flatMap(l => l.ms), verschieden: L.reduce((a, l) => a + new Set(l.posts.map(p => p.fp)).size, 0) / L.length,
    erledigt: L.reduce((a, l) => a + l.erledigt, 0), erzaehlt: L.reduce((a, l) => a + l.erzaehltAbgelehnt, 0) }
}

if (!NUR || NUR === 'lauf') {
  log(`\n## Teil 4 · Simulation (${welt.hallen.length} Hallen × ${SAATEN} Saaten × ${TAGE} Tage je Rang und Stufe)\n`)
  log('| Rang | Stufe | Bretter | mit Abenteuer | davon Nicht-Kampf | Aushänge Abenteuer | Herkunft | Wdh. ≤ 7 T | verschiedene je Kampagne | Größe Ø (min–max) | Größe 5 | 6 | Verstöße | Planer Ø ms |')
  log('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|')
  const jeHalle = [], zeilen = []
  for (const rang of ['F', 'E']) for (const stufe of ['1a', '1b', '2', '3']) {
    const L = welt.hallen.flatMap(h => Array.from({ length: SAATEN }, (_, i) => ({ h: h.id, ...lauf(h.id, i + 1, rang, stufe) })))
    const r = auswertung(L)
    const herk = Object.entries(r.herkunft).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${pct(n, r.P.length)}`).join(', ') || '–'
    log(`| ${rang} | ${stufe} | ${r.B.length} | ${pct(r.B.filter(b => b.adv).length, r.B.length)} | ${pct(r.B.filter(b => b.nichtKampf).length, r.B.length)} | ${r.P.length} | ${herk} | ${pct(r.wdh, r.P.length)} | ${r.verschieden.toFixed(1)} | ${(r.B.reduce((a, b) => a + b.n, 0) / r.B.length).toFixed(2)} (${Math.min(...r.B.map(b => b.n))}–${Math.max(...r.B.map(b => b.n))}) | ${pct(r.B.filter(b => b.n === 5).length, r.B.length)} | ${pct(r.B.filter(b => b.n === 6).length, r.B.length)} | ${r.V.length ? JSON.stringify(r.vArt) : 0} | ${(r.ms.reduce((a, x) => a + x, 0) / r.ms.length).toFixed(3)} |`)
    if (stufe !== '1a') jeHalle.push({ rang, stufe, L, r })
    zeilen.push({ rang, stufe, r })
  }
  log('\nPlatzentscheidungen je Brett (Gründe) und Tage mit freiem Rahmen:')
  for (const { rang, stufe, r } of jeHalle) log(`- ${rang} ${stufe}: ${Object.entries(r.gr).map(([k, n]) => `${k} ${pct(n, r.B.length)}`).join(' · ')} · Rahmen frei: ${Object.entries(r.rf).map(([k, n]) => `${k} ${pct(n, r.B.length)}`).join(' · ')} · Abenteuer erledigt ${r.erledigt}, erzählte Abgaben abgelehnt ${r.erzaehlt}`)
  // E10: Verteilung statt nur Mittel (Größe je Brett, Abenteuer je Brett) und Herkunft der Angebote ohne Kampf, je Anteil der Bretter
  log('\nVerteilung je Brett (Anzahl Bretter, Anteil) und Herkunft der Angebote ohne Kampf:')
  const vert = (B, f) => { const z = {}; for (const b of B) z[f(b)] = (z[f(b)] ?? 0) + 1; return Object.entries(z).sort((a, b) => a[0] - b[0]).map(([k, n]) => `${k}: ${n} (${pct(n, B.length)})`).join(' · ') }
  for (const { rang, stufe, r } of zeilen) {
    const nk = {}; for (const b of r.B) for (const k of b.nkHerkunft) nk[k] = (nk[k] ?? 0) + 1
    log(`- ${rang} ${stufe}: Größe ${vert(r.B, b => b.n)} | Abenteuer je Brett ${vert(r.B, b => b.adv)} | ohne Kampf aus ${Object.entries(nk).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n} (${pct(n, r.B.length)})`).join(', ') || '–'}`)
  }
  for (const [rang, stufe] of [['F', '1b'], ['E', '1b'], ['E', '2']]) {               // E 1b und E 2 seit E10 (Radius je Rang)
    log(`\n### Je Halle (Rang ${rang}, Stufe ${stufe})\n`)
    log('| Halle | mit Abenteuer | Nicht-Kampf | Herkunft | Wdh. ≤ 7 T | verschiedene je Kampagne | Größe Ø |'); log('|---|---|---|---|---|---|---|')
    const x = jeHalle.find(x => x.rang === rang && x.stufe === stufe)
    for (const h of welt.hallen) {
      const r = auswertung(x.L.filter(l => l.h === h.id))
      log(`| ${h.name} | ${pct(r.B.filter(b => b.adv).length, r.B.length)} | ${pct(r.B.filter(b => b.nichtKampf).length, r.B.length)} | ${Object.entries(r.herkunft).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', ') || '–'} | ${pct(r.wdh, r.P.length)} | ${r.verschieden.toFixed(1)} | ${(r.B.reduce((a, b) => a + b.n, 0) / r.B.length).toFixed(2)} |`)
    }
  }
}

// ---------------------------------------------------------------- Teil 5: Beispielbretter
if (hat('--beispiele')) {
  log('\n## Teil 5 · Beispielbretter (Saat 1, Rang F; Tag 1 und Tag 5; 1a gegen 1b)\n')
  const zeile1a = v => {
    const inhalt = v.art === 'ERLEGEN' ? `${v.anzahl} × ${v.wesen.art}` : v.art === 'RAEUMEN' ? `${v.ort.name} räumen` : `${v.wesen.name} stellen (${v.ort.name})`
    const stufe = v.art === 'ERLEGEN' ? `${v.stufe} (Fenster ${v.wesen.fenster.join('–')})` : `${v.stufe}`
    return `| ${v.art} | ${inhalt} | ${v.art === 'ERLEGEN' ? `${v.ort.name}, R${v.ort.ring}` : v.ort.name} | ${stufe} | ${v.lohn} G · ${v.xp} XP | 1a-Planer |`
  }
  const zeileA = a => {
    const g = a.wege.map(w => w.gold), lohnT = g.length > 1 ? `${Math.min(...g)}–${Math.max(...g)} G` : `${g[0]} G`
    const wege = a.wege.map(w => w.name ?? w.id).join(' / ') + (a.ausgeblendet.length ? `; ausgeblendet: ${a.ausgeblendet.join(', ')}` : '')
    return `| ABENTEUER | ${a.herkunft === 'modul' ? `„${a.titel}“` : a.titel} · Wege: ${wege} | ${a.karte.ort} | ${a.stufe} | ${lohnT} · ${a.wege[0].xp} XP | ${a.herkunft === 'modul' ? `Modul ${a.modul}` : `Rahmen ${a.rahmen} ${JSON.stringify(a.vertrag.minimal)}`} |`
  }
  log('Erster Modulplatz je Halle mit Modulen (Saat 1, F, 1b):\n')
  for (const name of ['Glassmere', 'Ashbridge', 'Alderwatch']) {
    const h = welt.hallen.find(x => x.name === name)
    let erst = null
    lauf(h.id, 1, 'F', '1b', OPT, ({ tag, plan, offen }) => { if (!erst && plan.abenteuer?.herkunft === 'modul') erst = { tag, a: plan.abenteuer, offen } })
    if (erst) log(`- ${name} · Tag ${erst.tag}: Modul ${erst.a.modul} „${erst.a.titel}“, L${erst.a.stufe}, Wege ${erst.a.wege.map(w => `„${w.name}“ ${w.gold} G · ${w.xp} XP`).join(', ')}; ausgeblendet: ${erst.a.ausgeblendet.join(', ') || '–'}; daneben ${erst.offen.map(v => v.art).join(', ')}`)
  }
  for (const name of ['Ashbridge', 'Alderwatch', 'Blackgate']) {
    const h = welt.hallen.find(x => x.name === name)
    for (const stufe of ['1a', '1b']) {
      const tage = {}
      lauf(h.id, 1, 'F', stufe, OPT, ({ tag, offen, adv }) => { if (tag === 1 || tag === 5) tage[tag] = { offen, adv } })
      for (const t of [1, 5]) {
        log(`\n**${name} · Tag ${t} · Stufe ${stufe}** (${tage[t].offen.length + tage[t].adv.length} Aushänge)\n`)
        log('| Art | Inhalt | Ort | Stufe | Lohn | Herkunft |'); log('|---|---|---|---|---|---|')
        for (const v of tage[t].offen) log(zeile1a(v))
        for (const a of tage[t].adv) log(zeileA(a))
      }
    }
  }
}
