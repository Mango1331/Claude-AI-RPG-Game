// Kernaudit E3 · Semantik-Proben gegen KOPIEN des Prototyps (proto/ bleibt unverändert).
// Jede Variante: proto/{kern,abenteuer,brett,data,tools} nach audit/var/<name>/ kopieren, kern.mjs per exakter
// Zeichenkettenersetzung patchen, alle Kern- und Modultests je Datei mit TAP laufen lassen, Ergebnis je Test speichern.
// Aufruf: node audit/varianten.mjs [variante …]   (ohne Argument: alle)
// Im Paket (prototyp/tools/varianten.mjs): node tools/varianten.mjs [variante …] im Ordner prototyp/.
import { cpSync, rmSync, readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// Pfade relativ zum Skript (E11). Arbeitsordner: Skript in verein/audit/, Prototyp in proto/. Paket: Skript in prototyp/tools/,
// Prototyp ist prototyp/. wache_alt.txt und wache_neu.txt liegen neben dem Skript. Ausgabe (var/, ergebnis/): im Arbeitsordner
// verein/audit/ wie bisher, im Paket prototyp/varianten_lauf/; die Umgebungsvariable AUSGABE setzt einen anderen Ordner.
const AUDIT = dirname(fileURLToPath(import.meta.url))
const IM_PAKET = !existsSync(resolve(AUDIT, '../../proto/kern/kern.mjs'))
const PROTO = IM_PAKET ? resolve(AUDIT, '..') : resolve(AUDIT, '../../proto')
const AUSGABE = resolve(process.env.AUSGABE ?? (IM_PAKET ? resolve(PROTO, 'varianten_lauf') : AUDIT))

// ---------------------------------------------------------------- Patches (alt → neu, jede Ersetzung muss genau einmal passen)
const AUSGANG_ALT = `const ausgangVon = b => !b.ende ? (b.tot ? { wie: 'getoetet', von: b.tot.von ?? 'fremd', pos: b.tot.pos } : null)
  : b.ende.von === 'pc' && NACH_WORT[b.ende.wie] && b.tot?.von === 'pc' ? { wie: 'getoetet', von: 'pc', pos: b.tot.pos, wortbruch: true, nach: b.ende.wie } : b.ende`
const NACHTOD_ALT = `const nachtod = e.wie === 'getoetet' && (b.ende.wie === 'ergeben' || (b.ende.wie === 'geflohen' && b.ende.von === 'pc' && e.von === 'pc'))`
const ZIEL_ALT = `      const a = ausgangVon(b)
      if (!a) return { erfuellt: false, warum: \`\${b.name} ist noch nicht bezwungen\` }
      if (a.von !== 'pc') return { erfuellt: false, unmoeglich: true, warum: \`\${b.name} wurde von anderen bezwungen\` }
      // R29: Als Tabu sieht ein Ziel den Weltzustand – wer es vor der Annahme tötete, hat den Weg schon verbaut.
      if (tabu) return wie.includes(a.wie) && zaehlt(a) ? { erfuellt: true, at: a.pos } : { erfuellt: false, warum: 'nicht verletzt' }`
const POP_ALT = `.filter(([b, a]) => a && a.von === 'pc' && wie.includes(a.wie) && zaehlt(a) && b.familie === k.familie && b.gebiet === k.gebiet`

const ERSTER = `const ausgangVon = b => b.ende ?? (b.tot ? { wie: 'getoetet', von: b.tot.von ?? 'fremd', pos: b.tot.pos } : null)`

const VARIANTEN = {
  basis: [],
  // (b) Ausgang = Zustand bei Abgabe: tot ist tot, es zählt, wer zuletzt tötete. Kein Wortbruch-Begriff.
  b_zustand: [
    [AUSGANG_ALT, `const ausgangVon = b => b.tot ? { wie: 'getoetet', von: b.tot.von ?? 'fremd', pos: b.tot.pos } : b.ende`],
    [NACHTOD_ALT, `const nachtod = e.wie === 'getoetet'`]
  ],
  // (e) Zustand bei Abgabe, aber nur Alarics eigene Tötung überschreibt einen früheren Ausgang; ein Tod durch andere nach einem
  //     Ausgang ändert nichts (Gefangener in der Halle von Fremden getötet: Gericht bleibt). Kein Wortbruch-Begriff.
  e_zustand_pc: [
    [AUSGANG_ALT, `const ausgangVon = b => b.tot?.von === 'pc' ? { wie: 'getoetet', von: 'pc', pos: b.tot.pos } : b.ende ?? (b.tot ? { wie: 'getoetet', von: b.tot.von ?? 'fremd', pos: b.tot.pos } : null)`],
    [NACHTOD_ALT, `const nachtod = e.wie === 'getoetet'`]
  ],
  // (e2) wie (e), aber der Nachtod bleibt wie in v2.2 eng (nach eigener Flucht/Kapitulation, nicht nach Flucht vor Fremden).
  e2_zustand_pc_eng: [
    [AUSGANG_ALT, `const ausgangVon = b => b.tot?.von === 'pc' ? { wie: 'getoetet', von: 'pc', pos: b.tot.pos } : b.ende ?? (b.tot ? { wie: 'getoetet', von: b.tot.von ?? 'fremd', pos: b.tot.pos } : null)`]
  ],
  // (s) SACHE wie Produkt-RECOVER: erfüllt, solange das Ding bei Auswertung/Abgabe bei einem gültigen Halter liegt; kein Einrastpunkt
  //     aus der Übergabestrecke (R28 entfällt), zählt als ab dem vorigen Schritt (keine Reihenfolge für SACHE).
  s_recover: [
    [`      const seit = d.verlauf.findLast(x => !ziel.includes(x.von) && ziel.includes(x.an))?.pos ?? d.seit ?? 0
      return { erfuellt: true, at: Math.max(seit, ab ?? 0), perf: \`sache:\${d.id}\` }`, `      return { erfuellt: true, at: ab ?? 0, perf: \`sache:\${d.id}\` }`]
  ],
  // (p) Posten als Engine-Pause: neues Befehlsereignis `wache {bis}` am Engine-Ort; der Posten prüft nur noch diese Pausen
  //     (keine Rekonstruktion aus Reisen und Zeitbuchungen mehr). Module/Tests, die Wachen über `zeit` simulieren, scheitern erwartbar.
  p_wachbefehl: [
    [readFileSync(`${AUDIT}/wache_alt.txt`, 'utf8'), readFileSync(`${AUDIT}/wache_neu.txt`, 'utf8')],
    ["    case 'behauptung': s.behauptungen.push(ev); break", `    case 'wache': {                                                      // Posten-Pause: bucht Zeit am Engine-Ort
      if (!Number.isFinite(e.bis) || e.bis <= s.minute) return ablehnen('zeit_ungueltig')
      Object.assign(ev, { ort: s.hier, von: s.minute, mit: [...s.gefolge].filter(id => s.wesen[id]?.lebt),
        traegt: Object.values(s.dinge).filter(d => d.halter === 'pc').map(d => d.id) })
      s.minute = e.bis; break
    }
    case 'behauptung': s.behauptungen.push(ev); break`]
  ],
  // (c) Ausgang = erster Ausgang. Ein späterer Tod ändert nichts, auch nicht für Tabus. Kein Wortbruch-Begriff.
  c_erster: [[AUSGANG_ALT, ERSTER]],
  // (d) erster Ausgang für Lohnschritte; Tabus mit „getötet“ sehen zusätzlich jeden Tod durch Alaric (V17-Vorschlag);
  //     ein Tabu mit wortbruch:true = „nach einem nicht tödlichen Ausgang von Alaric getötet“ (abgeleitet, kein eigener Ausgang).
  d_erster_tabu: [
    [AUSGANG_ALT, ERSTER],
    [ZIEL_ALT, `      const a = ausgangVon(b)
      if (tabu) {
        if (k.wortbruch) return b.ende && b.ende.wie !== 'getoetet' && b.tot?.von === 'pc' ? { erfuellt: true, at: b.tot.pos } : { erfuellt: false, warum: 'nicht verletzt' }
        const hit = a && ((a.von === 'pc' && wie.includes(a.wie)) || (wie.includes('getoetet') && b.tot?.von === 'pc'))
        return hit ? { erfuellt: true, at: a.pos } : { erfuellt: false, warum: 'nicht verletzt' }
      }
      if (!a) return { erfuellt: false, warum: \`\${b.name} ist noch nicht bezwungen\` }
      if (a.von !== 'pc') return { erfuellt: false, unmoeglich: true, warum: \`\${b.name} wurde von anderen bezwungen\` }`],
    [POP_ALT, `.filter(([b, a]) => a && ((a.von === 'pc' && wie.includes(a.wie)) || (tabu && wie.includes('getoetet') && b.tot?.von === 'pc')) && b.familie === k.familie && b.gebiet === k.gebiet`]
  ],
  // (h) verdeckte Schritte nur Anzeige: zählen ab Annahme wie sichtbare, Wahl auch vor der Aufdeckung; Karte zeigt sie weiter erst nach dem Auftritt.
  h_verdeckt_nur_anzeige: [
    ['    const auf = aufgedeckt(q, st)\n', '    const auf = undefined\n'],
    ['if (aufgedeckt(q, st) === null || (st.nach', 'if ((st.nach']
  ],
  // (o) keine Reihenfolge: jeder Schritt zählt ab der Annahme (wie frei); Verdeckung und Bühne bleiben.
  o_ohne_ordnung: [
    ['    let ab = st.frei ? q.angenommenAm ?? null : vorher ', '    let ab = q.angenommenAm ?? null ']
  ],
  // (ho) beides: verdeckt nur Anzeige und keine Reihenfolge – Abfolge entsteht nur noch aus dem Bühnengesetz.
  ho_nur_buehne: [
    ['    const auf = aufgedeckt(q, st)\n', '    const auf = undefined\n'],
    ['if (aufgedeckt(q, st) === null || (st.nach', 'if ((st.nach'],
    ['    let ab = st.frei ? q.angenommenAm ?? null : vorher ', '    let ab = q.angenommenAm ?? null ']
  ]
}

function baue(name) {
  const ziel = `${AUSGABE}/var/${name}`
  rmSync(ziel, { recursive: true, force: true }); mkdirSync(ziel, { recursive: true })
  for (const d of ['kern', 'abenteuer', 'brett', 'data', 'tools']) cpSync(`${PROTO}/${d}`, `${ziel}/${d}`, { recursive: true })
  let src = readFileSync(`${ziel}/kern/kern.mjs`, 'utf8')
  for (const [alt, neu] of VARIANTEN[name]) {
    const n = src.split(alt).length - 1
    if (n !== 1) throw new Error(`${name}: Ersetzung passt ${n}× statt 1×: ${alt.slice(0, 80)}`)
    src = src.replace(alt, () => neu)
  }
  writeFileSync(`${ziel}/kern/kern.mjs`, src)
  return ziel
}

function laufe(ziel) {
  const dateien = [...readdirSync(`${ziel}/kern`).filter(f => f.endsWith('.test.mjs')).map(f => `kern/${f}`),
    ...readdirSync(`${ziel}/abenteuer`).filter(f => f.endsWith('.test.mjs')).map(f => `abenteuer/${f}`)].sort()
  const res = {}
  for (const f of dateien) {
    let out
    try { out = execFileSync('node', ['--test', '--test-reporter=tap', f], { cwd: ziel, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) }
    catch (e) { out = e.stdout ?? '' }
    for (const z of out.split('\n')) {
      const m = /^(not ok|ok) \d+ - (.*?)( # (TODO|SKIP).*)?$/.exec(z)   // nur Tests der obersten Ebene
      if (!m) continue
      const todo = !!m[3] && m[4] === 'TODO'
      res[`${f} :: ${m[2]}`] = todo ? (m[1] === 'ok' ? 'todo_ok' : 'todo_offen') : (m[1] === 'ok' ? 'pass' : 'fail')
    }
  }
  return res
}

const welche = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(VARIANTEN)
mkdirSync(`${AUSGABE}/ergebnis`, { recursive: true })
for (const name of welche) {
  const ziel = baue(name)
  const r = laufe(ziel)
  writeFileSync(`${AUSGABE}/ergebnis/${name}.json`, JSON.stringify(r, null, 1))
  const z = Object.values(r).reduce((a, x) => (a[x] = (a[x] ?? 0) + 1, a), {})
  console.log(name, Object.keys(r).length, JSON.stringify(z))
}
