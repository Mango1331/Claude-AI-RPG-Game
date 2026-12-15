// Baut Schlankes-Brett.html: Engine-Gerüst (schlank/auftrag, kern, brett), Stimme N/K/O (schlank/stimme) und .295-Daten
// in einer eigenständigen Seite ohne Netz. Misst dabei die Zahlen für verein/E2_SCHLANK_STIMME.md und gibt sie als JSON aus.
// E9: Schalter Stufe 1a/1b (Abenteuerplatz aus schlank/brett1b und abenteuerplatz; Bibliothek proto/abenteuer und ein Auszug
// des .295-Atlas werden zur Bauzeit gelesen und eingebettet, schlank/demo einbettung) und Ereignisprobe gegen schlank/kern.
// Aufruf: node tools/baue_schlank_html.mjs [ziel.html]   (Standard: proto/Schlankes-Brett.html; .295-Checkout über A295)
import { readFileSync, writeFileSync } from 'node:fs'
import { falte, brett } from '../schlank/kern.mjs'
import { planeBrett } from '../schlank/brett.mjs'
import { geruest, erzaehlerBlock, kreativPrompt, leseKreativ, HAKEN, REGEL_N, SYSTEM_K } from '../schlank/stimme.mjs'
import { vorbereiten, A295 } from '../schlank/abenteuerplatz.mjs'
import { einbettung } from '../schlank/demo.mjs'

const P = new URL('../', import.meta.url)
const lies = p => readFileSync(new URL(p, P), 'utf8')
const welt = JSON.parse(lies('data/welt295.json'))
const ZIEL = process.argv[2] ?? new URL('Schlankes-Brett.html', P).pathname
// Stufe 1b: Bibliothek und Atlas einmal laden (wie statistik1b.mjs), für die Seite als JSON einbetten
const VOR1B = await vorbereiten({ welt })
const EINBETTUNG = einbettung(VOR1B, welt)
if (!VOR1B.atlas) console.error(`Hinweis: kein .295-Checkout unter A295=${A295}. Stufe 1b läuft ohne Atlasorte und ohne Verankerung.`)

// ---------------------------------------------------------------- Vergleichszahlen (Quelle je Wert)
const BESTAND = {
  v1_prompt: { wert: 13403, text: 'Brettprompt Alderwatch Novice: System 11.831 + Nutzer 1.572 Zeichen', quelle: 'V1 §1 (guild.js:1464-1568 boardRequest)' },
  v1_regeln: { wert: 42, text: 'Regelblöcke im Brettprompt', quelle: 'V1 §1 S01–S42' },
  v1_pruef: { wert: 45, text: 'Prüf-, Reparatur- und Ersatzstellen', quelle: 'V1 §3 V01–V45' },
  v1_felder: { wert: 109, text: 'Blattfelder der Brettantwort (User29 Tag 1), 3.818 Zeichen, davon 15 kreativ (32,8 %)', quelle: 'V1 §2' },
  v2_guildrule: { wert: 672, text: 'Gildenregel im Erzählblock, sobald Brett oder Halle im Spiel', quelle: 'V2 §1/N8 (context.js:1211)' },
  v2_jagdblock: { wert: 2017, text: 'Erzähler-Questblock bei einer aktiven Jagd (242 + 29 + 541 + 572 + 490 + 143)', quelle: 'V2 §1 (v2/hunt_narrator.mjs)' },
  reads: { wert: 3570, text: 'READS-Zeile beim Lesen von 5 Aushängen (gemessen 1.909 bei 2: fest 796, je Aushang 539–573; hochgerechnet)', quelle: 'E2 §1 (commands.js:2954-2963, Inline-Probe auf a295)' },
  v4_median_s: { wert: 82, text: 'Brettzeit Nutzerroute ab .276, Median (Mittel 100 s, max 190 s)', quelle: 'V4 §0.5' },
  v4_reparatur: { wert: 46, text: '% der Brettanlässe mit zweitem Aufruf (98/212); 12/212 ohne Brett', quelle: 'V4 §0.1' },
  v4_reparatur_zeit: { wert: 34, text: '% der Brettzeit für Reparaturaufrufe (Nutzerroute; Harness 22 %)', quelle: 'V4 §0.6' },
  v4_tokens: { wert: 1598, text: 'Ausgabetokens je Brettantwort, Median (267 Reasoning)', quelle: 'V4 §0.7' },
  v4_kreativ: { wert: 27, text: '% kreativer Text in der Brettantwort', quelle: 'V4 §0.8' },
  v4_zaun: { wert: 49, text: '% der ersten Brettantworten mit Codezaun (104/211)', quelle: 'E2 §1 (testrun_10b, gelesen)' },
  regression: { fest_s: 26.0, ms_je_token: 36.1, r: 0.44, quelle: 'V4 §7 (Nutzerroute ab .276)' },
  zeichen_je_token: { wert: 3.4, quelle: 'V4 §5.2 (1.256 k Zeichen / 367 k Inhaltstoken)' }
}

// Handgeschriebene K-Antwort für das Standardbrett (Ashbridge, Tag 1, Saat 7). Kein Modellaufruf: zeigt Form und Länge.
const BEISPIEL_K = JSON.stringify([
  { slot: 1, titel: 'Foam on the Mill Race', auftraggeber: 'Wenna, widow of the miller at Miller’s Run', anlass: 'Something pale rides the foam against the current and has fouled the sluice again; Wenna cannot afford another week with the wheel standing still.' },
  { slot: 2, titel: 'The Cord Above the Toll Stair', auftraggeber: 'Sergeant Oduya of the High Keep', anlass: 'Someone in Scarp Hold is signalling again, and the garrison wants the galleries silent before the next convoy climbs the old toll stair.' },
  { slot: 3, titel: 'Dust Strikers at Empty Signal', auftraggeber: 'The Cairnwall quarry gang', anlass: 'The quarrymen have stopped splitting stone at Empty Signal: whatever strikes at the shaken dust has bitten the slowest of them, and the cairn order is late.' },
  { slot: 4, titel: 'Lame Deer at the Crossing', auftraggeber: 'Hollis, drover on the Blackgate road', anlass: 'Hollis loses beasts at the East Watch crossing every dusk and swears the hide wolves wait for the slow ones; he wants the road safe for the autumn drive.' },
  { slot: 5, titel: 'Gravel Where It Should Not Be', auftraggeber: 'The gravel diggers of Tumbled Grey', anlass: 'Clean ridges of gravel appear overnight across the diggers’ pits, and the men refuse to go down until someone has seen what makes them.' }
], null, 1)

// ---------------------------------------------------------------- Messung (6 Hallen × 5 Saaten × 30 Tage, Rang F)
function lauf(halle, saat, tage = 30) {
  const log = [], out = []
  let msg = 0
  const push = evs => { msg++; evs.forEach(e => log.push({ ...e, msg })) }
  for (let tag = 1; tag <= tage; tag++) {
    push([{ t: 'zeit', tag }])
    push(planeBrett({ welt, s: falte(log, welt), saat, halle, tag }).ereignisse)
    out.push({ tag, offen: brett(falte(log, welt), halle).offen })
  }
  return out
}
const mittel = a => a.reduce((x, y) => x + y, 0) / a.length
const messung = { hallen: {}, bestand: BESTAND, regel_n: REGEL_N.length, system_k: SYSTEM_K.length }
const alleN = [], alleO = [], alleK = []
for (const h of welt.hallen) {
  const n = [], o = [], k = [], abdeckung = [], wdh = []
  for (const saat of [1, 2, 3, 4, 5]) {
    const zuletzt = {}
    for (const { tag, offen } of lauf(h.id, saat)) {
      if (!offen.length) continue
      const gs = geruest(welt, offen, { halle: h.id, saat }), go = geruest(welt, offen, { halle: h.id, saat, pakete: HAKEN })
      n.push(erzaehlerBlock(welt, gs, { halle: h.id, tag }).length); o.push(erzaehlerBlock(welt, go, { halle: h.id, tag }).length)
      const kp = kreativPrompt(welt, gs, { halle: h.id, tag }); k.push(kp.system.length + kp.user.length)
      for (const g of go) {
        abdeckung.push(g.hakenId ? 1 : 0)
        if (g.hakenId && g.v.aushang.tag === tag) { wdh.push(zuletzt[g.hakenId] != null && tag - zuletzt[g.hakenId] <= 7 ? 1 : 0); zuletzt[g.hakenId] = tag }
      }
    }
  }
  alleN.push(...n); alleO.push(...o); alleK.push(...k)
  messung.hallen[h.name] = { bretter: n.length, n_zeichen: Math.round(mittel(n)), o_zeichen: Math.round(mittel(o)), k_eingabe: Math.round(mittel(k)),
    o_abdeckung_pct: Math.round(100 * mittel(abdeckung)), o_wdh_7t_pct: wdh.length ? Math.round(100 * mittel(wdh)) : null }
}
messung.n_zeichen = { mittel: Math.round(mittel(alleN)), min: Math.min(...alleN), max: Math.max(...alleN) }
messung.o_zeichen = { mittel: Math.round(mittel(alleO)), min: Math.min(...alleO), max: Math.max(...alleO) }
messung.k_eingabe = { mittel: Math.round(mittel(alleK)), min: Math.min(...alleK), max: Math.max(...alleK) }
// K-Dauer (Schätzung): Ausgabetokens aus Zeichen; ohne und mit Reasoning (V4-Median 267)
const tok = z => Math.round(z / BESTAND.zeichen_je_token.wert), dauer = t => +(BESTAND.regression.fest_s + BESTAND.regression.ms_je_token * t / 1000).toFixed(1)
const kompakt = JSON.stringify(JSON.parse(BEISPIEL_K)).length
const median = 5 * (33 + 34 + 181 + 50)   // V4-Felder: titel 33, client 34, task 181 Zeichen (Median, E2 §1) + etwa 50 Zeichen JSON je Aushang
messung.k_dauer = {
  beispiel: { zeichen: kompakt, tokens: tok(kompakt), s_ohne_reasoning: dauer(tok(kompakt)), s_mit_reasoning: dauer(tok(kompakt) + 267) },
  v4_median_felder: { zeichen: median, tokens: tok(median), s_ohne_reasoning: dauer(tok(median)), s_mit_reasoning: dauer(tok(median) + 267) },
  hinweis: 'Schätzung mit der Regression aus V4 (r = 0,44, schwach); der feste Anteil von 26 s fällt bei jedem eigenen Aufruf an.'
}
const std = geruest(welt, lauf('loc.ashbridge.guild_hall', 7, 1)[0].offen, { halle: 'loc.ashbridge.guild_hall', saat: 7 })
messung.beispiel_modellfelder = leseKreativ(BEISPIEL_K, std).reduce((a, x) => a + Object.values(x.herkunft).filter(h => h === 'modell').length, 0)

// ---------------------------------------------------------------- Bündeln
const exporte = code => [...code.matchAll(/^export (?:const|function|let|class|async function) (\w+)/gm)].map(m => m[1])
const modul = (name, datei) => {
  const q = lies(datei)
  const code = q.replace(/^import \{([^}]*)\} from '\.\/(\w+)\.mjs'\n/gm, (_, namen, von) => `const {${namen}} = M.${von};\n`)
    .replace(/^import \{([^}]*)\} from 'node:\w+'\n/gm, (_, namen) => `const {${namen}} = NODE;\n`)        // nur Node-Lader (ladeBibliothek, ladeAtlas)
    .replace(/^export const A295 = .*$/m, 'const A295 = null   // in der Seite gibt es keinen Checkout; was 1b braucht, ist eingebettet')
    .replace(/^export (const|function|let|class|async function) /gm, '$1 ')
  return `M.${name} = (() => {\n${code}\nreturn { ${exporte(q).join(', ')} }\n})();`
}
const sicher = x => JSON.stringify(x).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')

function oberflaeche() {
  const { falte, brett } = M.kern, { planeBrett } = M.brett
  const { geruest, erzaehlerBlock, kreativPrompt, leseKreativ, karten, zeile, HAKEN, GRENZE } = M.stimme
  const W = WELT, $ = s => document.querySelector(s)
  const el = (tag, at = {}, ...kinder) => {
    const e = document.createElement(tag)
    for (const [k, v] of Object.entries(at)) if (v != null && v !== false) k === 'on' ? Object.entries(v).forEach(([t, f]) => e.addEventListener(t, f)) : e.setAttribute(k, v === true ? '' : v)
    for (const c of kinder.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : String(c))
    return e
  }
  const { planeBrett1b, falte1b } = M.brett1b, { haengt } = M.abenteuerplatz, D = M.demo
  const VOR = D.ausEinbettung(EINBETTUNG)                                       // dieselbe Form wie vorbereiten() in Node
  const Z = { halle: 'loc.ashbridge.guild_hall', tag: 1, saat: 7, reiter: 'engine', wahl: 0, k: null, wechsel: W.regeln.wechsel.wert, rang: 'F', stufe: '1a',
    probe: { fuer: null, schritte: [] } }
  const laeufe = {}
  const zahl = x => Number(x).toLocaleString('de-DE')
  function bretter(halle, saat) {
    const key = [halle, saat, Z.wechsel, Z.rang, Z.stufe].join('|')
    if (laeufe[key]) return laeufe[key]
    const log = [], out = []
    let msg = 0
    const push = evs => { msg++; evs.forEach(e => log.push({ ...e, msg })) }
    for (let tag = 1; tag <= 30; tag++) {
      push([{ t: 'zeit', tag }])
      if (Z.stufe === '1b') {
        // Stufe 1b: brett1b.mjs ruft planeBrett unverändert auf und ersetzt höchstens einen neuen Jagdplatz durch ein Abenteuer
        const t0 = performance.now(), z0 = falte1b(log, W)
        const plan = planeBrett1b({ welt: W, s: z0.s, buch: z0.buch, saat, halle, tag, rang: Z.rang, stufe: '1b', vor: VOR, wechsel: Z.wechsel }), ms = performance.now() - t0
        push(plan.ereignisse)
        const z = falte1b(log, W)
        out.push({ tag, offen: brett(z.s, halle).offen, abenteuer: haengt(z.buch, halle, tag), neu: plan.neu.length + (plan.abenteuer ? 1 : 0), ms, logLen: log.length,
          grund: plan.grund, verdraengt: plan.verdraengt, heute: plan.abenteuer?.id ?? null })
        continue
      }
      const t0 = performance.now(), plan = planeBrett({ welt: W, s: falte(log, W), saat, halle, tag, rang: Z.rang, wechsel: Z.wechsel }), ms = performance.now() - t0
      push(plan.ereignisse)
      out.push({ tag, offen: brett(falte(log, W), halle).offen, abenteuer: [], neu: plan.neu.length, ms, logLen: log.length })
    }
    return (laeufe[key] = { tage: out, log })
  }
  const BAU = { ERLEGEN: 'Jagd', RAEUMEN: 'Räumung', STELLEN: 'Stellung' }  // STELLEN-Etage: Kopf einer Etage stellen (nicht der 1b-Rahmen „Kopfgeld“)
  const NAME = { modell: 'Modell', daten: 'Daten', haken: 'Haken', autor: 'Autor' }
  const ISTSTD = () => Z.halle === 'loc.ashbridge.guild_hall' && Z.tag === 1 && Z.saat === 7 && Z.rang === 'F' && Z.stufe === '1a'
  const muster = gs => JSON.stringify(gs.map(g => ({ slot: g.slot, titel: `(model title ${g.slot})`, auftraggeber: `(model client ${g.slot})`, anlass: `(model hook ${g.slot})` })), null, 1)

  function stand() {
    const lauf = bretter(Z.halle, Z.saat), b = lauf.tage[Z.tag - 1], offen = b.offen
    const gs = geruest(W, offen, { halle: Z.halle, saat: Z.saat }), go = geruest(W, offen, { halle: Z.halle, saat: Z.saat, pakete: HAKEN })
    if (Z.k == null) Z.k = ISTSTD() ? BEISPIEL_K : muster(gs)
    const texte = Z.reiter === 'K' ? leseKreativ(Z.k, gs) : null
    const quelle = Z.reiter === 'O' ? go : gs
    return { lauf, b, offen, abenteuer: b.abenteuer, gs, go, quelle, texte, karten: karten(quelle, texte) }
  }
  /** Gewählter Aushang: ein 1a-Vertrag (Karte aus stimme.karten) oder ein Abenteuer (Stufe 1b). */
  function auswahl(st) {
    if (Z.wahl < st.karten.length) return { v: st.karten[Z.wahl].v, titel: st.karten[Z.wahl].text.titel }
    const a = st.abenteuer[Z.wahl - st.karten.length]
    return a ? { v: a, titel: a.titel, abenteuer: true } : null
  }
  function karteAbenteuer(a, i) {
    const zeigHer = ['N', 'K', 'O'].includes(Z.reiter), modul = a.herkunft === 'modul', d = D.abenteuerAbleitung(W, VOR, a)
    const her = f => zeigHer ? el('span', { class: 'her her-' + f, title: 'Herkunft: ' + NAME[f] }, NAME[f]) : null
    const gold = a.wege.map(w => w.gold), lo = Math.min(...gold), hi = Math.max(...gold)
    const wer = modul ? (a.karte.aushang?.split(' — ').at(-1) ?? '') : (a.karte.auftraggeber?.[0] ?? '')
    return el('button', { class: 'karte b-ABENTEUER' + (Z.wahl === i ? ' an' : ''), on: { click: () => { Z.wahl = i; zeichne() } } },
      el('div', { class: 'kopfzeile' }, el('span', { class: 'slot' }, String(i + 1)), el('span', { class: 'art' }, modul ? 'Abenteuer · Modul' : `Abenteuer · ${a.rahmen}`), el('span', { class: 'rang' }, 'Rang ' + Z.rang)),
      el('div', { class: 'titel' }, a.titel, her(modul ? 'autor' : 'daten')),
      wer ? el('div', { class: 'wer' }, wer, her(modul ? 'autor' : 'daten')) : null,
      Z.reiter !== 'engine' ? el('div', { class: 'anlass' }, modul ? a.karte.aushang?.split(' — ')[0] : 'Anlass und Ton spricht der Erzähler beim Lesen (N).', her(modul ? 'autor' : 'modell')) : null,
      el('div', { class: 'mech' }, el('div', { class: 'ort' }, a.karte.ort), el('div', {}, 'Wege: ' + a.wege.map(w => w.name).join(' / ')),
        el('div', { class: 'werte' }, el('span', { class: 'stufe' }, 'L' + a.stufe), ` · ${lo === hi ? zahl(lo) : `${zahl(lo)}–${zahl(hi)}`} Gold · ab Stufe ${d.stufeAb}`)),
      el('div', { class: 'dauer' }, a.aushang.bisTag === a.aushang.tag ? 'hängt heute' : `hängt bis Tag ${a.aushang.bisTag}`))
  }
  const GRUND_1B = { ersetzt: 'ersetzt heute einen neuen Jagdplatz', platz_belegt: 'Platz belegt: ein Abenteuer hängt schon, ein neuer Jagdplatz weicht',
    platz_belegt_ohne_verdraengung: 'Platz belegt, nichts verdrängt', kein_inhalt: 'kein passender Inhalt, der Platz bleibt Kampf', sonst_kein_kampf: 'sonst bliebe kein weiterer Kampf, der Platz bleibt Kampf',
    kein_jagdplatz_neu: 'heute kein neuer Jagdplatz zum Ersetzen', aufgefuellt: 'als zusätzlicher Platz aufgefüllt' }
  function panelAbenteuer(a, st) {
    const d = D.abenteuerAbleitung(W, VOR, a), b = st.b
    return [
      el('h3', {}, 'Was die Engine ableitet · Abenteuerplatz (Stufe 1b)'),
      el('p', { class: 'klein' }, a.herkunft === 'modul'
        ? 'Ein Modul der Abenteuerbibliothek. Der Fähigkeitsfilter lässt nur Wege zu, deren Bausteine die Engine in Stufe 1b kann; der Rest ist ausgeblendet.'
        : 'Ein Engine-Rahmen. Der Planer setzt nur {rahmen, ort, ziel}; Stufe, Schritte, Bühne, Wege, Lohn und XP leitet die Engine aus .295-Daten ab.'),
      el('table', {}, el('tbody', {}, d.zeilen.map(z => zeileTab(z.feld, z.wert, z.quelle)))),
      el('h4', {}, 'Fähigkeitsfilter je Weg'),
      el('table', { class: 'filter' }, el('thead', {}, el('tr', {}, el('th', {}, 'Weg'), el('th', {}, 'Bausteine'), el('th', {}, 'ab Stufe'), el('th', {}, 'Lohn'))),
        el('tbody', {}, d.wege.map(w => el('tr', {}, el('th', {}, w.name), el('td', {}, w.bausteine.join(', ')), el('td', {}, w.stufe), el('td', {}, `${zahl(w.gold)} Gold · ${zahl(w.xp)} XP`))))),
      el('h4', {}, 'Was das Modell schreibt'),
      el('ul', { class: 'modell' }, d.modell.map(t => el('li', {}, t))),
      el('p', { class: 'klein' }, b.heute === a.id ? `Planer heute: ${GRUND_1B[b.grund] ?? b.grund}${b.verdraengt ? ` (statt ${b.verdraengt.split(':').slice(3).join(':')})` : ''}.` : `Hängt seit Tag ${a.aushang.tag} (rollierend).`)
    ]
  }

  function karte(k, i, st) {
    const v = k.v, t = k.text, zeigHer = ['N', 'K', 'O'].includes(Z.reiter)
    const her = f => zeigHer ? el('span', { class: 'her her-' + t.herkunft[f], title: 'Herkunft: ' + NAME[t.herkunft[f]] }, NAME[t.herkunft[f]]) : null
    const ort = v.art === 'ERLEGEN' ? `${v.ort.name} · ${v.ort.landschaft} · R${v.ort.ring}` : `${v.ort.name.replace(', Ebene ', ', floor ')} · R${v.ort.ring}`
    const was = v.art === 'ERLEGEN' ? `${v.anzahl} × ${v.wesen.art}` : v.art === 'RAEUMEN' ? `${v.anzahl} Begegnungen, Kopf ${W.etagen[v.bedingung.etage].sonderrolle.name}` : `${v.wesen.name} (${v.wesen.art})`
    return el('button', { class: 'karte b-' + v.art + (Z.wahl === i ? ' an' : ''), on: { click: () => { Z.wahl = i; zeichne() } } },
      el('div', { class: 'kopfzeile' }, el('span', { class: 'slot' }, String(i + 1)), el('span', { class: 'art' }, BAU[v.art]), el('span', { class: 'rang' }, 'Rang ' + v.rang)),
      el('div', { class: 'titel' }, t.titel, her('titel')),
      el('div', { class: 'wer' }, t.auftraggeber, her('auftraggeber')),
      Z.reiter !== 'engine' ? el('div', { class: 'anlass' }, t.anlass, her('anlass')) : null,
      el('div', { class: 'mech' }, el('div', { class: 'ort' }, ort), el('div', {}, was), el('div', { class: 'werte' }, el('span', { class: 'stufe' }, 'L' + v.stufe), ` · ${zahl(v.lohn)} Gold · ${zahl(v.xp)} XP`)),
      v.bedingung.siegel ? el('div', { class: 'siegel' }, `versiegelt: erst ${W.etagen[v.bedingung.siegel].name}`) : null,
      el('div', { class: 'dauer' }, v.aushang.bisTag === v.aushang.tag ? 'hängt heute' : `hängt bis Tag ${v.aushang.bisTag}`))
  }

  const zeileTab = (k, w, q) => el('tr', {}, el('th', {}, k), el('td', {}, w), el('td', { class: 'q' }, q))
  function panelEngine(st) {
    const aw = auswahl(st), v = aw?.v
    if (!v) return [el('p', { class: 'klein' }, 'Kein Aushang an diesem Tag.')]
    if (aw.abenteuer) return panelAbenteuer(v, st)
    const wahl = v.wahl
    const fenster = v.art === 'RAEUMEN' ? Object.entries(v.wesen.fenster).map(([r, f]) => r + ' ' + f.join('–')).join(', ') : v.wesen.fenster.join('–')
    return [
      el('h3', {}, 'Was die Engine ableitet'),
      el('p', { class: 'klein' }, 'Die Wahl ist alles, was Planer oder Autor festlegen. Alle übrigen Felder kommen aus .295-Daten und Engine-Regeln (schlank/auftrag.mjs).'),
      el('pre', {}, JSON.stringify(wahl)),
      el('table', {}, el('tbody', {},
        zeileTab('Ort', v.ort.name + (v.ort.weg ? ' · ' + v.ort.weg : ''), v.art === 'ERLEGEN' ? 'habitats.js:149-163, Ring aus Hallenumgebung' : 'regional_dungeons.js:25-69'),
        v.art === 'ERLEGEN' ? zeileTab('Zählgebiet', `${v.ort.landschaft}, außerhalb von Dungeons`, 'huntRegion guild.js:351-353 (Umland bzw. Landschaft)') : null,
        v.art === 'ERLEGEN' ? zeileTab('Zählschlüssel', `Familie ${v.wesen.familie} · Körper ${v.wesen.koerper} · ab L${v.stufe} · eigenes Kampfende nach Annahme`, 'huntWhyNot guild.js:368-397, sameFamily domain.js:877-880') : null,
        v.bedingung.siegel ? zeileTab('Siegel', `erst ${W.etagen[v.bedingung.siegel].name}`, 'sealRefusal living.js:847-859, :1028') : null,
        zeileTab('Wesen', v.art === 'ERLEGEN' ? `${v.wesen.art} · Körper ${v.wesen.koerper} · Gruppe ${v.wesen.gruppe.join('–')}` : v.art === 'STELLEN' ? `${v.wesen.name} · ${v.wesen.rolle} · ${v.wesen.art}` : v.wesen.besetzung.map(p => p.name ?? p.arten.join('/')).join(' · '), 'Population bzw. Besetzung'),
        zeileTab('Fenster', fenster, v.art === 'ERLEGEN' ? 'habitats.js:149-163' : 'spansFor living.js:91-101'),
        zeileTab('Anzahl', String(v.anzahl), v.art === 'ERLEGEN' ? 'gewählt oder Ø huntGroupSize (quarry.js:108-113)' : v.art === 'RAEUMEN' ? 'Plätze der Etage' : '1'),
        zeileTab('Questlevel', 'L' + v.stufe, v.art === 'ERLEGEN' ? 'Fensteruntergrenze (guild.js:386-388)' : v.art === 'RAEUMEN' ? 'clearReference living.js:1151-1157' : 'Untergrenze Rollenfenster'),
        zeileTab('XP', zahl(v.xp), 'questXp progression.js:79-82'),
        zeileTab('Lohn', zahl(v.lohn) + ' Gold', 'Bänder rules.json:545 / :538'),
        zeileTab('Bedingung', v.bedingung.text, v.art === 'ERLEGEN' ? 'kern.mjs zaehltNicht + Zuteilung (huntAllocation guild.js:428-460), ein Zahlweg' : 'kern.mjs (platz), ein Zahlweg'),
        zeileTab('Dauer', `${v.dauer.aushang}; ${v.dauer.nach_annahme}`, Z.wechsel === 'tagesbrett' ? 'Tagesbrett: postBoard guild.js:2243, boardNeed runtime.js:848-857' : 'rollierend: rules.json:740, guild.js:2157'),
        zeileTab('Kreativ', 'titel, auftraggeber, anlass', 'keine Mechanik hängt daran'))),
      el('h4', {}, 'Diese Zeile sieht der Erzähler (N) bzw. das Modell (K, ohne Kartentext)'),
      el('pre', { class: 'zeile' }, zeile(W, st.quelle[Z.wahl]))
    ]
  }
  const balken = (rows, max) => el('div', { class: 'balken' }, rows.map(([name, wert, cls]) => el('div', { class: 'bz' }, el('span', {}, name), el('span', { class: 'bar ' + (cls || ''), style: `width:${Math.max(1, 100 * wert / max).toFixed(1)}%` }), el('b', {}, zahl(wert) + ' Z.'))))
  function panelN(st) {
    const block = erzaehlerBlock(W, st.gs, { halle: Z.halle, tag: Z.tag })
    return [
      el('h3', {}, 'N · Stimme im Erzählzug'),
      el('p', { class: 'klein' }, 'Kein eigener Aufruf. Die Engine legt beim Lesen des Bretts je Aushang eine Zeile in den ohnehin laufenden Erzählzug. Der Erzähler gibt Auftraggeber, Anlass und Ton eine Stimme; Mechanik steht nur auf der Karte. Kartentext hier: Rückfall aus Daten.'),
      balken([['N-Block dieses Bretts', block.length, 'neu'], ['heute: READS-Zeile (5 Aushänge) + Gildenregel', MESSUNG.bestand.reads.wert + MESSUNG.bestand.v2_guildrule.wert], ['heute: Brettprompt (eigener Aufruf, V1)', MESSUNG.bestand.v1_prompt.wert, 'alt']], MESSUNG.bestand.v1_prompt.wert),
      el('pre', { class: 'block' }, block),
      el('p', { class: 'klein' }, 'Die Regel am Kopf des Blocks ist die Prototypfassung der Mindesttexte T1 und T3 (Bericht 07 §6.8).'),
      st.abenteuer.length ? el('p', { class: 'klein' }, `Stufe 1b: Für ${st.abenteuer.length === 1 ? 'das Abenteuer' : 'die Abenteuer'} auf diesem Brett legt der Prototyp keine eigene N-Zeile an. Der Erzähler liest den Aushangtext des Moduls bzw. den Datenrückfall des Rahmens.`) : null
    ]
  }
  function panelK(st) {
    const kp = kreativPrompt(W, st.gs, { halle: Z.halle, tag: Z.tag })
    const n = st.texte.reduce((a, x) => a + Object.values(x.herkunft).filter(h => h === 'modell').length, 0)
    const vorher = JSON.stringify(st.gs.map(g => g.v)), gleich = JSON.stringify(st.karten.map(k => k.v)) === vorher
    const setze = f => () => { Z.k = f(Z.k ?? ''); zeichne() }
    const stoer = [
      ['abgeschnitten', t => t.slice(0, Math.floor(t.length * 0.6))], ['Codezaun + Prosa', t => 'Here you go [draft]:\n```json\n' + t + '\n```\nAnything else?'],
      ['Zusatzfelder', t => { try { return JSON.stringify(JSON.parse(t).map(x => ({ ...x, lohn: 99999, anzahl: 1, art: 'RAEUMEN', stufe: 30 })), null, 1) } catch { return t + ',"lohn":99999' } }],
      ['falsche Slots', t => t.replace(/"slot": ?(\d)/g, (_, d) => `"slot": ${Number(d) + 3}`)], ['Zahlen statt Text', t => t.replace(/"titel": ?"[^"]*"/g, '"titel": 42')],
      ['Müll', () => '\u0000<script>x</script>{{{' + '`'.repeat(40) + '\u202e"slot":1'], ['leer', () => ''], ['Muster', () => muster(st.gs)]
    ]
    const d = MESSUNG.k_dauer
    return [
      el('h3', {}, 'K · schlanker Kreativaufruf, totaler Parser'),
      el('p', { class: 'klein' }, `Eingabe nur die Gerüstzeilen (${zahl(kp.system.length + kp.user.length)} Z. statt ${zahl(MESSUNG.bestand.v1_prompt.wert)}), Ausgabe nur {slot, titel, auftraggeber, anlass}. leseKreativ nimmt jede Zeichenkette an und wirft nie; was nicht passt, wird Datentext. Kein Reparaturaufruf.`),
      el('details', {}, el('summary', {}, 'Prompt anzeigen'), el('pre', { class: 'block' }, kp.system + '\n\n' + kp.user)),
      el('label', { class: 'klein', for: 'kantwort' }, ISTSTD() ? 'Antwort (handgeschrieben für Ashbridge, Tag 1, Saat 7; kein Modellaufruf). Frei bearbeitbar:' : 'Antwort (Muster ohne Modelltext). Frei bearbeitbar:'),
      el('textarea', { id: 'kantwort', rows: 9, spellcheck: 'false', on: { input: e => { Z.k = e.target.value; zeichneKarten() } } }, Z.k),
      el('div', { class: 'knoepfe' }, stoer.map(([name, f]) => el('button', { on: { click: setze(f) } }, name))),
      el('p', { class: 'ergebnis', id: 'kergebnis' }, `${n} von ${st.texte.length * 3} Textfeldern vom Modell, Rest aus Daten. Mechanik ${gleich ? 'unverändert ✓' : 'VERÄNDERT ✗'}`),
      el('p', { class: 'klein' }, `Wartezeit, Schätzung (26,0 s + 36,1 ms je Ausgabetoken, V4, r = 0,44): diese Antwort ≈ ${d.beispiel.tokens} Tokens → ${zahl(d.beispiel.s_ohne_reasoning)} s, mit 267 Reasoning-Tokens ${zahl(d.beispiel.s_mit_reasoning)} s; mit V4-Feldlängen ${zahl(d.v4_median_felder.s_ohne_reasoning)}–${zahl(d.v4_median_felder.s_mit_reasoning)} s. Heute: Median ${MESSUNG.bestand.v4_median_s.wert} s.`)
    ]
  }
  function panelO(st) {
    const keys = [...new Set(st.go.map(g => 'landschaft:' + g.haken.landschaft_id))]
    const m = MESSUNG.hallen[W.hallen.find(h => h.id === Z.halle).name]
    return [
      el('h3', {}, 'O · Hakenpakete aus dem Autorenprozess'),
      el('p', { class: 'klein' }, `Ein Modell schreibt beim Autorenprozess Haken je Landschaft oder Anlaufstelle; ein Test prüft sie (keine Zahlen, keine Mechanikwörter, Platzhalter, Längen). Zur Laufzeit wählt hash(Saat, Aushang) einen passenden Haken; sonst Daten. Abdeckung in dieser Halle: ${m.o_abdeckung_pct} % der Aushänge (6 Beispielpakete), Wiederholung eines Hakens binnen 7 Tagen: ${m.o_wdh_7t_pct ?? '–'} %.`),
      ...keys.map(k => el('div', { class: 'paket' }, el('h4', {}, k + (HAKEN.pakete[k] ? '' : ' · kein Paket, Datentext')),
        (HAKEN.pakete[k] ?? []).map(h => el('div', { class: 'haken' + (st.go.some(g => g.hakenId === h.id) ? ' aktiv' : '') }, el('b', {}, h.id), ` [${h.fuer.join(', ')}] `, el('i', {}, h.titel ?? ''), ' — ', h.anlass ?? h.auftraggeber))))
    ]
  }
  function panelEntfaellt() {
    const B = MESSUNG.bestand, d = MESSUNG.k_dauer
    const r = (was, heute, q, schlank) => el('tr', {}, el('th', {}, was), el('td', {}, heute), el('td', { class: 'q' }, q), el('td', { class: 'neu' }, schlank))
    return [
      el('h3', {}, 'Was entfällt'),
      el('table', { class: 'vergleich' }, el('thead', {}, el('tr', {}, el('th', {}, ''), el('th', {}, 'heute (.295)'), el('th', {}, 'Quelle'), el('th', {}, 'schlank'))), el('tbody', {},
        r('Brettprompt', zahl(B.v1_prompt.wert) + ' Z.', B.v1_prompt.quelle, `N/O: 0 · K: Ø ${zahl(MESSUNG.k_eingabe.mittel)} Z.`),
        r('Regelblöcke im Prompt', B.v1_regeln.wert, B.v1_regeln.quelle, 'N: 1 Regel, 3 Sätze · K: 1 Systemtext'),
        r('Prüf-, Reparatur-, Ersatzstellen', B.v1_pruef.wert, B.v1_pruef.quelle, '0 · K: ein totaler Parser'),
        r('Antwortfelder je Brett', `${B.v1_felder.wert} (15 kreativ)`, B.v1_felder.quelle, 'N/O: 0 · K: 3 Textfelder je Aushang'),
        r('Zweiter Aufruf (Reparatur)', B.v4_reparatur.wert + ' % der Anlässe', B.v4_reparatur.quelle, '0'),
        r('Brett ohne Ergebnis', '12 von 212', B.v4_reparatur.quelle, '0 (Engine-Gerüst)'),
        r('Wartezeit Brett', `Median ${B.v4_median_s.wert} s, Mittel 100 s`, B.v4_median_s.quelle, `N/O: Engine-ms · K: ≈ ${zahl(d.beispiel.s_ohne_reasoning)}–${zahl(d.v4_median_felder.s_mit_reasoning)} s (Schätzung)`),
        r('Erzählerblock beim Lesen', `≈ ${zahl(B.reads.wert + B.v2_guildrule.wert)} Z.`, B.reads.quelle, `N: Ø ${zahl(MESSUNG.n_zeichen.mittel)} Z. · mit Haken Ø ${zahl(MESSUNG.o_zeichen.mittel)} Z.`),
        r('Kreativer Anteil der Antwort', B.v4_kreativ.wert + ' %', B.v4_kreativ.quelle, 'K: 100 % (nur Textfelder)'),
        r('Einstiegsreparatur, Intro-Ersatz, Quote, Ersatzjagd', 'V16, V30, V31, V32, V36', 'V1 §3', 'entfällt (Planerregeln P1–P4)'))),
      el('p', { class: 'klein' }, 'Gemessen: Zeichen und Anteile. Geschätzt: Wartezeit K (Regression V4). Nicht gemessen: Wirkung auf die Erzählzeit bei N und O.')
    ]
  }

  function zeichneKarten() {
    const st = stand()
    const alle = [...st.karten.map((k, i) => karte(k, i, st)), ...st.abenteuer.map((a, j) => karteAbenteuer(a, st.karten.length + j))]
    $('#karten').replaceChildren(...(alle.length ? alle : [el('p', { class: 'leer' }, 'Heute hängt kein Aushang.')]))
    const e = $('#kergebnis')
    if (e && st.texte) {
      const n = st.texte.reduce((a, x) => a + Object.values(x.herkunft).filter(h => h === 'modell').length, 0)
      e.textContent = `${n} von ${st.texte.length * 3} Textfeldern vom Modell, Rest aus Daten. Mechanik ${JSON.stringify(st.karten.map(k => k.v)) === JSON.stringify(st.gs.map(g => g.v)) ? 'unverändert ✓' : 'VERÄNDERT ✗'}`
    }
    return st
  }
  function zeichne() {
    const st = zeichneKarten(), h = W.hallen.find(x => x.id === Z.halle)
    const ab = st.abenteuer.length ? ` und ${st.abenteuer.length} Abenteuer` : ''
    $('#kopf').replaceChildren(el('h2', {}, `${h.name} · Tag ${Z.tag} · Stufe ${Z.stufe}`), el('span', { class: 'unter' }, `${st.offen.length} Aushänge${ab}, davon ${st.b.neu} neu · Rang ${Z.rang} bis Ring R${W.regeln.radius?.wert?.[Z.rang] ?? 2} · ${Z.stufe === '1b' ? 'planeBrett1b' : 'planeBrett'} ${st.b.ms.toFixed(2)} ms · 0 Modellaufrufe für das Gerüst`))
    for (const b of document.querySelectorAll('#reiter button')) b.classList.toggle('an', b.dataset.r === Z.reiter)
    $('#panel').replaceChildren(...({ engine: panelEngine, N: panelN, K: panelK, O: panelO, entfaellt: panelEntfaellt })[Z.reiter](st).filter(x => x != null))
    $('#probe').replaceChildren(...probeFeld(st))
  }
  // ---------------------------------------------------------------- Ereignisprobe (echter Kern, kein eigener Regeltext)
  function probeFeld(st) {
    const aw = auswahl(st)
    if (!aw) return []
    const v = aw.v, art = D.artVon(v)
    if (Z.probe.fuer !== v.id) Z.probe = { fuer: v.id, schritte: [] }
    const r = D.probe(W, st.lauf.log.slice(0, st.b.logLen), v, Z.probe.schritte, { halle: Z.halle })
    const knopf = s => el('button', { 'data-probe': s, on: { click: () => { Z.probe.schritte.push(s); $('#probe').replaceChildren(...probeFeld(stand())) } } }, D.probeName(W, v, s))
    const kurz = e => e.t === 'kill' ? `kill ${e.art} L${e.level}${e.quelle ? '' : ' · Kampfende Engine'}` : e.t === 'platz' ? `platz ${e.platz} · ${e.von}` : e.t + (e.quelle ? ` · quelle ${e.quelle}` : '')
    return [
      el('h3', {}, `Ereignisprobe · ${aw.titel}`),
      el('p', { class: 'klein' }, 'Jeder Knopf hängt ein Ereignis an das Log dieses Tages. Was zählt, zahlt oder abgelehnt wird, entscheidet der Kern des Prototyps (schlank/kern.mjs, bei Abenteuern das Abenteuerbuch). Die Probe ändert das Brett oben nicht.'),
      el('div', { class: 'knoepfe' }, D.PROBE[art].map(knopf), el('button', { class: 'zurueck', on: { click: () => { Z.probe.schritte = []; $('#probe').replaceChildren(...probeFeld(stand())) } } }, 'Zurücksetzen')),
      r.zeilen.length ? el('table', { class: 'probe' }, el('thead', {}, el('tr', {}, ['Nr', 'Knopf', 'Ereignis im Log', 'Ergebnis der Engine', 'Status', 'Gold'].map(t => el('th', {}, t)))),
        el('tbody', {}, r.zeilen.map(z => el('tr', { class: z.ergebnis.some(x => x.startsWith('abgelehnt')) ? 'nein' : '' },
          el('td', {}, String(z.nr)), el('td', {}, D.probeName(W, v, z.schritt)), el('td', { class: 'q' }, z.ereignisse.map(kurz).join(' · ') || '–'),
          el('td', {}, z.ergebnis.join('; ')), el('td', {}, z.status + (z.stand ? ` · ${z.stand}` : '')), el('td', {}, zahl(z.gold))))))
        : el('p', { class: 'leer' }, 'Noch kein Knopf gedrückt.'),
      el('p', { class: 'hinweis' }, D.PROBE_HINWEIS[art])
    ]
  }
  const sel = (id, opts, wert, f) => el('label', {}, id + ' ', el('select', { id: id.toLowerCase(), on: { change: e => { f(e.target.value); zeichne() } } }, opts.map(([v, t]) => el('option', { value: v, selected: String(v) === String(wert) }, t))))
  $('#steuer').replaceChildren(
    sel('Halle', W.hallen.map(h => [h.id, h.name]), Z.halle, v => { Z.halle = v; Z.wahl = 0; Z.k = null }),
    sel('Tag', Array.from({ length: 30 }, (_, i) => [i + 1, String(i + 1)]), Z.tag, v => { Z.tag = Number(v); Z.wahl = 0; Z.k = null }),
    sel('Saat', [1, 2, 3, 7, 11, 42].map(s => [s, String(s)]), Z.saat, v => { Z.saat = Number(v); Z.wahl = 0; Z.k = null }),
    sel('Rang', [['F', 'F'], ['E', 'E']], Z.rang, v => { Z.rang = v; Z.wahl = 0; Z.k = null }),
    sel('Wechsel', [['tagesbrett', 'Tagesbrett wie Produkt'], ['rollierend', 'rollierend']], Z.wechsel, v => { Z.wechsel = v; Z.wahl = 0; Z.k = null }),
    sel('Stufe', [['1a', '1a · Engine-Brett'], ['1b', '1b · mit Abenteuerplatz']], Z.stufe, v => { Z.stufe = v; Z.wahl = 0; Z.k = null }))
  $('#reiter').replaceChildren(...[['engine', 'Was die Engine ableitet'], ['N', 'Modell schreibt · N Erzähler'], ['K', 'K Kreativaufruf'], ['O', 'O Haken'], ['entfaellt', 'Was entfällt']]
    .map(([r, t]) => el('button', { 'data-r': r, on: { click: () => { Z.reiter = r; zeichne() } } }, t)))
  zeichne()
}

const code = [
  `const WELT = ${sicher(welt)};`, `const MESSUNG = ${sicher(messung)};`, `const BEISPIEL_K = ${sicher(BEISPIEL_K)};`, 'const M = {};',
  // Node-Lader der Bibliothek und des Atlas gibt es in der Seite nicht: Stummel, die nie gerufen werden (ausEinbettung ersetzt sie)
  "const NODE = { readdirSync: () => { throw new Error('kein Dateisystem') }, readFileSync: () => { throw new Error('kein Dateisystem') }, existsSync: () => false, pathToFileURL: x => x, fileURLToPath: x => String(x) };",
  `const EINBETTUNG = ${sicher(EINBETTUNG)};`,
  modul('kern', 'schlank/kern.mjs'), modul('auftrag', 'schlank/auftrag.mjs'), modul('brett', 'schlank/brett.mjs'), modul('stimme', 'schlank/stimme.mjs'),
  modul('abenteuerplatz', 'schlank/abenteuerplatz.mjs'), modul('brett1b', 'schlank/brett1b.mjs'), modul('demo', 'schlank/demo.mjs'),
  `(${oberflaeche.toString()})();`
].join('\n').replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--')   // HTML-Parser: kein vorzeitiges Skriptende

const html = `<!doctype html><html lang="de"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'">
<title>Avereth · Schlankes Brett (Forschungsprototyp)</title>
<style>
:root{color-scheme:dark;--panel:#172020;--gold:#ecc382;--ink:#f6efdb;--dim:#babfb6;--edge:rgba(209,171,106,.28);--jade:#9adebb;--warn:#ffba97;--erz:#b9c8ff}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 60% 0,#22312f,#090f11 95%);color:var(--ink);font:15px/1.45 system-ui;min-height:100dvh}
header{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 18px;border-bottom:1px solid #4d3e28}header b{font:normal 21px Georgia;color:#f5d399;letter-spacing:.14em;margin-right:auto}
label{color:var(--dim);font-size:13px}button,select,textarea{font:inherit;background:#182120;border:1px solid #836846;color:#ffdd9e;border-radius:5px;padding:5px 9px}button{cursor:pointer}
#steuer{display:flex;gap:10px;flex-wrap:wrap}#reiter{display:flex;gap:6px;flex-wrap:wrap;padding:10px 18px 0}#reiter button.an{background:#2c3a26;border-color:#9fbf7c;color:#e8ffd0}
main{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(340px,1fr);gap:16px;padding:10px 18px 18px}@media(max-width:980px){main{grid-template-columns:1fr}}
section{background:var(--panel);border:1px solid var(--edge);border-radius:10px;padding:14px;box-shadow:0 10px 30px #0a0a0a6b;min-width:0}
#kopf h2{margin:0;font:normal 22px Georgia;color:#f5d399}.unter,.klein{color:var(--dim);font-size:13px}
#karten{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:12px;margin-top:12px}
.karte{text-align:left;display:flex;flex-direction:column;gap:3px;background:linear-gradient(180deg,#f3e6c7,#e4d2a8);color:#2b2216;border:0;border-radius:3px;padding:10px 11px 9px;box-shadow:0 6px 14px #00000066;transform:rotate(-.4deg);min-height:190px}
.karte:nth-child(2n){transform:rotate(.5deg)}.karte:hover,.karte.an{outline:3px solid var(--gold);transform:none}
.kopfzeile{display:flex;gap:6px;align-items:center;font-size:11px;text-transform:uppercase;letter-spacing:.06em}.slot{background:#5b3d1e;color:#ffe9c4;border-radius:3px;padding:1px 6px}
.b-RAEUMEN .slot{background:#6b2a22}.b-STELLEN .slot{background:#5a3a7a}.b-ERLEGEN .slot{background:#2f5a3a}.art{color:#6b5536}.rang{margin-left:auto;color:#7a6446}
.titel{font:600 16px Georgia;line-height:1.2}.wer{font-size:13px;color:#5c4a32}.anlass{font-size:12.5px;font-style:italic;color:#3e3122}
.mech{margin-top:4px;padding-top:4px;border-top:1px dashed #b89e6e;font-size:12.5px}.ort{color:#5c4a32}.stufe{font-weight:700;padding:0 5px;border-radius:3px;background:#d9c49a}
.siegel{font-size:12px;color:#7a2a22;font-weight:600}.dauer{margin-top:auto;font-size:12px;color:#7a6446;font-style:italic}
.her{font:600 9.5px system-ui;text-transform:uppercase;letter-spacing:.05em;border-radius:3px;padding:0 4px;margin-left:5px;vertical-align:2px;font-style:normal}
.her-modell{background:#2c4a7a;color:#e6efff}.her-daten{background:#8a7a5a;color:#fff7e6}.her-haken{background:#2f6a4a;color:#e6fff0}
h3{margin:0 0 6px;font:normal 19px Georgia;color:#f5d399}h4{margin:12px 0 5px;color:var(--gold);font-weight:600;font-size:14px}
pre{white-space:pre-wrap;word-break:break-word;font:12px/1.4 ui-monospace,monospace;background:#0f1616;border:1px solid #2c3a36;border-radius:6px;padding:8px;margin:6px 0;max-height:360px;overflow:auto}
table{border-collapse:collapse;width:100%;font-size:13px}th,td{text-align:left;vertical-align:top;padding:4px 6px;border-bottom:1px solid #ffffff12}th{color:var(--gold);font-weight:600;white-space:nowrap}td.q{color:var(--dim);font-size:12px}td.neu{color:var(--jade)}
.vergleich th{white-space:normal}textarea{width:100%;font:12px/1.4 ui-monospace,monospace;color:#e8e1cf}.knoepfe{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.knoepfe button{font-size:12.5px;padding:3px 8px}
.ergebnis{color:var(--jade)}.balken{display:grid;gap:4px;margin:8px 0}.bz{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:8px;align-items:center;font-size:12.5px;color:var(--dim)}
.bar{display:block;height:10px;border-radius:3px;background:#836846}.bar.neu{background:var(--jade)}.bar.alt{background:#a0584a}.bz b{color:var(--ink);font-weight:500}
.paket{margin-top:6px}.haken{font-size:12.5px;color:var(--dim);padding:2px 0}.haken.aktiv{color:var(--ink)}.haken b{color:var(--gold);font-weight:600}
details summary{cursor:pointer;color:var(--gold);font-size:13px}.leer{color:var(--dim)}
.b-ABENTEUER{background:linear-gradient(180deg,#e9e3cf,#d6cdb0)}.b-ABENTEUER .slot{background:#24506a}.her-autor{background:#6a4a8a;color:#f3e9ff}
#probe{margin-top:16px;border-top:1px solid var(--edge);padding-top:10px}#probe:empty{display:none}table.probe td{font-size:12.5px}table.probe tr.nein td{color:var(--warn)}
.hinweis{color:var(--dim);font-size:12.5px;font-style:italic;border-left:3px solid #836846;padding-left:8px}button.zurueck{border-color:#5a6a66;color:var(--dim)}ul.modell{margin:4px 0;padding-left:18px;font-size:13px}
footer{padding:0 18px 18px;color:var(--dim);font-size:12.5px}@media(prefers-reduced-motion:reduce){.karte{transform:none}}
</style>
<header><b>AVERETH · SCHLANKES BRETT</b><span id="steuer"></span></header>
<nav id="reiter"></nav>
<main><section id="brett"><div id="kopf"></div><div id="karten"></div><div id="probe"></div></section><section id="panel"></section></main>
<footer>Forschungsprototyp, kein Produktcode. Gerüst aus Produktdaten .295 (c7958ede, tools/welt295.mjs) mit schlank/auftrag, brett und kern; Stimme aus schlank/stimme (N, K, O). Stufe 1b: schlank/brett1b und abenteuerplatz mit der Abenteuerbibliothek und einem Atlasauszug, beide zur Bauzeit eingebettet. Ereignisprobe: schlank/demo gegen den Kern. Keine Modellaufrufe, keine Netzwerkzugriffe. Zahlen: verein/V1, V2, V4, E2 und E9.</footer>
<script type="module">
${code}
</script>
</html>
`
writeFileSync(ZIEL, html)
console.log(JSON.stringify({ ziel: ZIEL, bytes: Buffer.byteLength(html), messung: { ...messung, bestand: undefined } }, null, 1))
