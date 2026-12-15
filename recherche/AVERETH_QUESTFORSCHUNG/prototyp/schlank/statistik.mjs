// Simulation des schlanken Bretts: 6 Hallen × Saaten × 30 Tage, mit Kompanien, Erneuerung, Siegel, einem einfachen
// Spieler, erzählten Behauptungen, Swipe und Edit. Misst Aushänge, Zusammensetzung, Levelspanne, Räumungen,
// Wiederholungen, Familien-Dopplungen, Laufzeit und prüft Verstöße mit einem vom Kern unabhängigen Orakel aus dem Log
// (Zählung wie das Produkt: Familie + Körper, Landschaft, Fenster, Engine-Kampfende, nach Annahme, Allokation).
// Aufruf: node schlank/statistik.mjs [saaten=20] [rang=F] [wechsel=Datenstandard|tagesbrett|rollierend] [radius=Datenstandard]
import { readFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'
import { falte, brett, gebunden, raeumbar, versiegelt, wische, bearbeite, neuLaden } from './kern.mjs'
import { planeBrett, hash } from './brett.mjs'
import { wahlen } from './auftrag.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt295.json', import.meta.url)))
const SAATEN = Number(process.argv[2] ?? 20), TAGE = 30, RANG = process.argv[3] ?? 'F'
const WECHSEL = process.argv[4] && process.argv[4] !== '-' ? process.argv[4] : welt.regeln.wechsel.wert
const RADIUS = process.argv[5] ? Number(process.argv[5]) : welt.regeln.radius.wert[RANG]
const GROESSE = welt.regeln.brett_groesse.wert
const landVon = g => welt.gebiete[g]?.landschaft
/** Populationen einer Landschaft, deren Tiere für eine Jagd zählen können (gleiche Familie und Körper). */
const beute = (b) => Object.entries(welt.gebiete).filter(([, g]) => g.landschaft === b.landschaft)
  .flatMap(([id, g]) => g.populationen.filter(p => p.familie === b.familie && p.anker === b.koerper).map(p => ({ gebiet: id, ...p })))

function lauf(halle, saat) {
  const log = [], out = { bretter: [], verstoesse: [], neu: [], ms: [], start: null }
  let msg = 0, wesen = 0
  const push = evs => { msg++; evs.forEach(e => log.push({ ...e, msg })); return msg }
  const zz = (...t) => hash('sim', saat, halle, ...t) / 2 ** 32
  const v = (art, text) => out.verstoesse.push({ art, text, halle, saat })
  for (let tag = 1; tag <= TAGE; tag++) {
    // Engine: Tageswechsel, fällige Erneuerungen, Kompanien (ein Platz je Etage und Tag mit p 0,3; Kopf zuletzt wie
    // nextWaiting; nach unten nur durch ein gebrochenes Siegel, living.js:1028)
    let s = falte(log, welt)
    const ev = [{ t: 'zeit', tag }]
    for (const [key, d] of Object.entries(welt.etagen)) {
      const f = s.etagen[key] ?? { instanz: 1, seit: 1 }
      if (tag >= f.seit + welt.dungeons[d.dungeon].reset_tage) ev.push({ t: 'erneuerung', etage: key, instanz: f.instanz + 1 })
    }
    push(ev); s = falte(log, welt)
    const komp = []
    for (const [key, d] of Object.entries(welt.etagen)) {
      const f = s.etagen[key] ?? { instanz: 1, plaetze: {}, geraeumt: null }
      if (f.geraeumt || versiegelt(s, key) || zz('komp', tag, key) > 0.3) continue
      const p = d.plaetze.find(p => p.id !== d.kopf && !f.plaetze[p.id]) ?? (!f.plaetze[d.kopf] ? { id: d.kopf } : null)
      if (p) komp.push({ t: 'platz', etage: key, instanz: f.instanz, platz: p.id, von: 'kompanie' })
    }
    push(komp); s = falte(log, welt)
    // Brett (Laufzeit nur des Planers; der Kernzustand ist schon gefaltet)
    const t0 = performance.now()
    const plan = planeBrett({ welt, s, saat, halle, tag, rang: RANG, wechsel: WECHSEL, radius: RADIUS })
    out.ms.push(performance.now() - t0)
    const vorher = s.abgelehnt.length
    push(plan.ereignisse); s = falte(log, welt)
    if (s.abgelehnt.length > vorher) v('kern_lehnt_aushang_ab', JSON.stringify(s.abgelehnt.slice(vorher).map(x => x.warum)))
    const offen = brett(s, halle).offen
    const wer = x => (x.art === 'ERLEGEN' ? x.wesen.art : x.art === 'STELLEN' ? x.wesen.name : x.ort.name)
    const fenster = x => (x.art === 'RAEUMEN' ? [x.wesen.fenster.minion[0], Math.max(x.wesen.fenster.guard[1], x.wesen.fenster.boss[1])] : x.wesen.fenster)
    out.neu.push(...plan.neu.map(x => ({ tag, ziel: x.ziel, pop: x.wahl.population ?? x.ziel, art: x.art, wesen: wer(x) })))
    const jagd = offen.filter(x => x.art === 'ERLEGEN'), fam = jagd.map(x => `${x.bedingung.familie}|${x.bedingung.koerper}`)
    const famLand = jagd.map(x => `${x.bedingung.familie}|${x.bedingung.koerper}|${x.bedingung.landschaft}`)
    out.bretter.push({ tag, n: offen.length, stufen: offen.map(x => x.stufe), fenster: offen.map(fenster), arten: offen.map(x => x.art), wesen: offen.map(wer), neu: plan.neu.length,
      famDoppelt: new Set(fam).size < fam.length, famLandDoppelt: new Set(famLand).size < famLand.length,
      zus: `${offen.filter(x => x.art === 'RAEUMEN').length}R+${jagd.length}J+${offen.filter(x => x.art === 'STELLEN').length}S` })
    if (tag === 1) out.start = plan.neu[0]
    // Verstöße (Nutzerwünsche und Fehlerklassen)
    if (RANG === 'F' && tag === 1 && !offen.some(x => x.art === 'ERLEGEN' && x.wesen.fenster[1] <= 4)) v('startauftrag_fehlt', halle)
    if (offen.filter(x => x.art === 'RAEUMEN').length > 1) v('zwei_raeumungen', tag)
    if (offen.length > GROESSE + 1) v('zu_viele', offen.length)   // P2 darf die Richtgröße um die eine Räumung überschreiten
    for (const x of offen) {
      if (tag > x.aushang.bisTag) v('abgelaufen_angezeigt', x.id)
      if (gebunden(s, x.ziel, x.id)) v('gebunden_angezeigt', x.id)
      const f = s.etagen[x.bedingung.etage], d = welt.etagen[x.bedingung.etage]
      if (x.art === 'RAEUMEN' && f && (f.geraeumt || !raeumbar(f, d))) v('geraeumt_angezeigt', x.id)
      if (x.art === 'STELLEN' && f?.plaetze[d.kopf]) v('kopf_geloest_angezeigt', x.id)
      if (x.art !== 'ERLEGEN' && versiegelt(s, x.bedingung.etage)) v('versiegelt_angezeigt', x.id)
    }
    const alle = wahlen(welt, halle, RANG, { radius: RADIUS })
    const raeumbarFrei = alle.filter(w => w.art === 'RAEUMEN').some(w => { const f = s.etagen[w.etage] ?? { plaetze: {}, geraeumt: null }; return !gebunden(s, `etage:${w.etage}`) && !f.geraeumt && !versiegelt(s, w.etage) && raeumbar(f, welt.etagen[w.etage]) })
    if (raeumbarFrei && !offen.some(x => x.art === 'RAEUMEN')) v('raeumung_fehlt', tag)
    const kampfFrei = alle.some(w => w.art === 'ERLEGEN' && !gebunden(s, `art:${w.population.split('#')[1]}`))
    if (offen.some(x => x.art === 'RAEUMEN') && !offen.some(x => x.art !== 'RAEUMEN') && kampfFrei) v('kein_weiterer_kampf', tag)
    // Spieler (eine Nachricht je Tag): abgeben, Fortschritt, annehmen, selten aufgeben. Kills tragen die Engine-Felder;
    // 40 % im Nachbarteilgebiet oder an einer Artverwandten derselben Landschaft (zählt wie im Produkt).
    const pe = []
    for (const q of Object.values(s.vertraege).filter(q => q.status === 'aktiv')) {
      if (q.erfuellt) { pe.push({ t: 'abgabe', id: q.id }); continue }
      if (zz('aufgabe', tag, q.id) < 0.04) { pe.push({ t: 'aufgabe', id: q.id }); continue }
      if (q.art === 'ERLEGEN') {
        const k = 1 + Math.floor(zz('k', tag, q.id) * 2), b = q.bedingung, pool = beute(b)
        const tier = i => { const eigen = zz('eigen', tag, i, q.id) < 0.6, p = eigen ? pool.find(x => x.gebiet === b.gebiet && x.art === b.art) : pool[Math.floor(zz('wo', tag, i, q.id) * pool.length)]
          return { art: p.art, koerper: p.anker, gebiet: p.gebiet, level: p.fenster[0] + Math.floor(zz('lv', tag, i, q.id) * (p.fenster[1] - p.fenster[0] + 1)), kampf: true } }
        for (let i = 0; i < k; i++) pe.push({ t: 'kill', wesen: `w${++wesen}`, ...tier(i), von: 'pc', wie: zz('wie', tag, i, q.id) < 0.2 ? 'geflohen' : 'getoetet' })
        if (zz('fremd', tag, q.id) < 0.15) pe.push({ t: 'kill', wesen: `w${++wesen}`, ...tier(9), von: 'andere' })
      } else {
        const f = s.etagen[q.bedingung.etage] ?? { instanz: 1, plaetze: {}, geraeumt: null }, d = welt.etagen[q.bedingung.etage]
        const p = q.art === 'STELLEN' ? (f.plaetze[d.kopf] ? null : { id: d.kopf }) : d.plaetze.find(p => !f.plaetze[p.id])
        const oben = q.bedingung.siegel && s.etagen[q.bedingung.siegel], o = welt.etagen[q.bedingung.siegel]
        if (versiegelt(s, q.bedingung.etage)) {                                            // erst die Ebene darüber (Siegel)
          const po = o.plaetze.find(p => !oben?.plaetze[p.id])
          if (po) pe.push({ t: 'platz', etage: q.bedingung.siegel, instanz: oben?.instanz ?? 1, platz: po.id, von: 'pc' })
        } else if (p && !f.geraeumt) pe.push({ t: 'platz', etage: q.bedingung.etage, instanz: f.instanz, platz: p.id, von: 'pc' })
      }
    }
    if (!Object.values(s.vertraege).some(q => q.status === 'aktiv') && offen.length && zz('nimmt', tag) < 0.7)
      pe.push({ t: 'annahme', id: offen[Math.floor(zz('welcher', tag) * offen.length)].id })
    const spieler = push(pe)
    // Antwort mit erzählten Behauptungen (müssen wirkungslos sein), dann Swipe oder Edit
    const aktivQ = Object.values(s.vertraege).find(q => q.status === 'aktiv')
    const erz = aktivQ?.art === 'ERLEGEN' ? { art: aktivQ.bedingung.art, koerper: aktivQ.bedingung.koerper, gebiet: aktivQ.bedingung.gebiet } : { art: 'x' }
    const antwort = push([{ t: 'kill', wesen: `erz${tag}`, ...erz, level: 30, kampf: true, von: 'pc', quelle: 'erzaehlung' },
      ...(aktivQ ? [{ t: 'abgabe', id: aktivQ.id, quelle: 'erzaehlung' }] : [])])
    if (zz('swipe', tag) < 0.2) log.splice(0, log.length, ...wische(log, antwort))
    if (zz('edit', tag) < 0.1) { log.splice(0, log.length, ...bearbeite(log, spieler)); msg = spieler - 1; push(pe.filter(e => e.t !== 'kill' || e.von !== 'pc').slice(0, 2)) }
  }
  // Ende: Orakel über das Log und Reload
  const s = falte(log, welt)
  if (!isDeepStrictEqual(falte(neuLaden(log), welt), s)) v('reload_abweichung', halle)
  if (s.abgelehnt.some(x => x.quelle !== 'erzaehlung' && ['zeit_rueckwaerts', 'id_vergeben', 'instanz_folge', 'kein_platz', 'versiegelt'].includes(x.warum))) v('engine_ereignis_abgelehnt', halle)
  const gold = s.zahlungen.reduce((a, z) => a + z.gold, 0)
  if (gold !== s.gold || new Set(s.zahlungen.map(z => z.id)).size !== s.zahlungen.length) v('zahlung_inkonsistent', halle)
  const jagd = orakelJagd(log)
  for (const z of s.zahlungen) {
    const q = s.vertraege[z.id], nach = e => log.indexOf(e) > q.angenommen && log.indexOf(e) < z.pos
    const ok = q.art === 'ERLEGEN' ? (jagd.get(q.id) ?? []).filter(p => p < z.pos).length >= q.anzahl : orakelEtage(log, q, nach)
    if (!ok) v('zahlung_ohne_tat', z.id)
  }
  for (const [id, ps] of jagd) { const q = s.vertraege[id]; if (q.status === 'aktiv' && ps.length >= q.anzahl && !q.erfuellt) v('erfuellung_nicht_erkannt', id) }
  out.zahlungen = s.zahlungen.length; out.abgelehntErzaehlt = s.abgelehnt.filter(x => x.warum === 'erzaehlt').length
  return out
}

/** Unabhängiges Orakel ERLEGEN (Produktregel huntWhyNot + huntAllocation, nicht aus kern.mjs): Map(Vertrag → Logpositionen
 *  der ihm zugeteilten zählenden Enden). Verträge: Annahme bis Abgabe/Aufgabe; Enden in Logreihenfolge. */
function orakelJagd(log) {
  const v = {}, enden = new Set(), out = new Map()
  log.forEach((e, pos) => {
    if (e.quelle) return
    if (e.t === 'aushang' && e.v.art === 'ERLEGEN' && !v[e.v.id]) v[e.v.id] = { b: e.v.bedingung, an: null, zu: null, n: 0, anzahl: e.v.anzahl, id: e.v.id }
    if (e.t === 'annahme' && v[e.id] && v[e.id].an == null) v[e.id].an = pos
    if ((e.t === 'abgabe' || e.t === 'aufgabe') && v[e.id]?.an != null && v[e.id].zu == null && (e.t === 'aufgabe' || v[e.id].n >= v[e.id].anzahl)) v[e.id].zu = pos
    if (e.t !== 'kill' || enden.has(e.wesen)) return
    enden.add(e.wesen)
    if (e.von !== 'pc' || (e.wie ?? 'getoetet') !== 'getoetet' || e.kampf === false || e.etage) return
    const fam = welt.familien[e.art], land = landVon(e.gebiet) ?? e.gebiet
    const kand = Object.values(v).filter(q => q.an != null && q.zu == null && fam === q.b.familie && (!e.koerper || e.koerper === q.b.koerper)
      && land === q.b.landschaft && (e.alter ?? 'adult') === 'adult' && Number.isInteger(e.level) && e.level >= q.b.ab)
    if (!kand.length) return
    kand.sort((a, b) => (a.n >= a.anzahl) - (b.n >= b.anzahl) || (e.gebiet !== a.b.gebiet) - (e.gebiet !== b.b.gebiet) || (e.art !== a.b.art) - (e.art !== b.b.art) || a.an - b.an || (a.id < b.id ? -1 : 1))
    const q = kand[0]; q.n++
    if (q.n <= q.anzahl) (out.get(q.id) ?? out.set(q.id, []).get(q.id)).push(pos)
  })
  return out
}
/** Unabhängig vom Kern: gab es nach der Annahme eine Instanz, in der er den Kopf (STELLEN) bzw. die Räumung mit Gutschrift (RAEUMEN) hatte? */
function orakelEtage(log, q, nach) {
  const d = welt.etagen[q.bedingung.etage], je = {}
  let inst = 1
  for (const e of log) {
    if (e.etage !== q.bedingung.etage || e.quelle) continue
    if (e.t === 'erneuerung' && e.instanz === inst + 1) inst++
    if (e.t !== 'platz' || e.instanz !== inst) continue
    const pl = (je[inst] ??= {}); if (pl[e.platz] || Object.keys(pl).length === d.plaetze.length) continue
    pl[e.platz] = e
    if (q.art === 'STELLEN' && e.platz === d.kopf && e.von === 'pc' && nach(e)) return true
    if (q.art === 'RAEUMEN' && Object.keys(pl).length === d.plaetze.length && nach(e)) {
      const pc = Object.values(pl).filter(x => x.von === 'pc').length
      if (pc * 2 >= d.plaetze.length || pl[d.kopf].von === 'pc') return true
    }
  }
  return false
}

// ---------------------------------------------------------------- Auswertung
const quant = (a, p) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(p * b.length))] }
const pct = x => `${(100 * x).toFixed(0)} %`
const zeilen = [], alleV = [], ms = [], alleB = []
console.log(`Schlankes Brett · Rang ${RANG} · Wechsel ${WECHSEL} · Radius R≤${RADIUS} · ${welt.hallen.length} Hallen × ${SAATEN} Saaten × ${TAGE} Tage`)
console.log('Halle | Bretter | Aushänge Ø (min–max) | neu/Tag | Spanne Questlevel Ø | >4 | ≥4 | Fensterspanne Ø | mit Räumung | STELLEN-Anteil | gleiche Art am Brett | gleiche Familie am Brett | dto. gleiche Landschaft | Wdh. Art ≤7 T | Wdh. Population ≤7 T | Arten gesehen/verfügbar | Zahlungen | erzählt abgelehnt | Verstöße')
for (const h of welt.hallen) {
  const L = Array.from({ length: SAATEN }, (_, i) => lauf(h.id, i + 1))
  const B = L.flatMap(l => l.bretter), N = L.flatMap(l => l.neu); alleB.push(...B)
  const spannen = B.filter(b => b.n).map(b => Math.max(...b.stufen) - Math.min(...b.stufen))
  const fspannen = B.filter(b => b.n).map(b => Math.max(...b.fenster.map(f => f[1])) - Math.min(...b.fenster.map(f => f[0])))
  const wdhVon = k => { let w = 0; for (const l of L) { const z = {}; for (const x of l.neu) { if (z[x[k]] != null && x.tag - z[x[k]] <= 7) w++; z[x[k]] = x.tag } } return w }
  const doppelt = B.filter(b => new Set(b.wesen).size < b.wesen.length).length
  const verfuegbar = new Set(wahlen(welt, h.id, RANG, { radius: RADIUS }).map(w => w.population?.split('#')[1] ?? (w.art === 'STELLEN' ? welt.etagen[w.etage].sonderrolle.name : welt.etagen[w.etage].name))).size
  const gesehen = Math.round(L.reduce((a, l) => a + new Set(l.neu.map(x => x.wesen)).size, 0) / L.length)
  const V = L.flatMap(l => l.verstoesse); alleV.push(...V); ms.push(...L.flatMap(l => l.ms))
  zeilen.push({ halle: h.name, start: L[0].start })
  const mitt = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN
  console.log([h.name, B.length, `${(B.reduce((a, b) => a + b.n, 0) / B.length).toFixed(2)} (${Math.min(...B.map(b => b.n))}–${Math.max(...B.map(b => b.n))})`,
    (N.length / B.length).toFixed(2), mitt(spannen).toFixed(1),
    pct(spannen.filter(x => x > 4).length / (spannen.length || 1)), pct(spannen.filter(x => x >= 4).length / (spannen.length || 1)),
    mitt(fspannen).toFixed(1), pct(B.filter(b => b.arten.includes('RAEUMEN')).length / B.length),
    pct(N.filter(x => x.art === 'STELLEN').length / (N.length || 1)), pct(doppelt / B.length), pct(B.filter(b => b.famDoppelt).length / B.length), pct(B.filter(b => b.famLandDoppelt).length / B.length),
    pct(wdhVon('wesen') / (N.length || 1)), pct(wdhVon('pop') / (N.length || 1)), `${gesehen}/${verfuegbar}`,
    L.reduce((a, l) => a + l.zahlungen, 0), L.reduce((a, l) => a + l.abgelehntErzaehlt, 0), V.length].join(' | '))
}
const zus = alleB.reduce((a, b) => (a[b.zus] = (a[b.zus] ?? 0) + 1, a), {})
console.log(`Zusammensetzung (alle Bretter, R=Räumung J=Jagd S=Kopfgeld): ${Object.entries(zus).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${pct(n / alleB.length)}`).join(' · ')}`)
console.log(`Laufzeit planeBrett je Brett: Ø ${(ms.reduce((a, x) => a + x, 0) / ms.length).toFixed(3)} ms · p95 ${quant(ms, 0.95).toFixed(3)} ms · max ${Math.max(...ms).toFixed(2)} ms (${ms.length} Bretter)`)
if (RANG === 'F') for (const z of zeilen) console.log(`Start ${z.halle} (Saat 1): ${z.start.wesen.art} L${z.start.wesen.fenster.join('–')} in ${z.start.ort.name}, ${z.start.ort.landschaft} (R${z.start.ort.ring}${z.start.ort.weg ? ', ' + z.start.ort.weg : ''}), Körper ${z.start.wesen.koerper} HP ${welt.anker[z.start.wesen.koerper].hp}/ATK ${welt.anker[z.start.wesen.koerper].atk}, Gruppe ${z.start.wesen.gruppe.join('–')}, Anzahl ${z.start.anzahl}`)
const nachArt = alleV.reduce((a, x) => (a[x.art] = (a[x.art] ?? 0) + 1, a), {})
console.log(`Verstöße gesamt: ${alleV.length} ${JSON.stringify(nachArt)}`)
if (alleV.length) console.log(alleV.slice(0, 5))
