// Stimme der Aushänge · isolierter Prototyp (keine Modellaufrufe, keine Produktabhängigkeit, läuft in Node und im Browser).
//
// Die Engine liefert je Aushang das Gerüst: Mechanik (auftrag.mjs, unverändert), Datenhaken und Rückfalltexte.
// Die Stimme kommt aus einer von drei Quellen; die Mechanik liest hier niemand, um sie zu ändern, und nichts leitet sie
// aus Text ab:
//   N · Erzählerblock: erzaehlerBlock() je Aushang eine Zeile + REGEL_N (3 Sätze) im ohnehin laufenden Erzählzug. Kein Aufruf.
//   K · schlanker Kreativaufruf: kreativPrompt() → Modell → leseKreativ(text, geruest). Total: jede Zeichenkette ergibt ein
//       gültiges Brett, im Zweifel mit Datentext. Kein Reparaturaufruf.
//   O · offline: HAKEN (Pakete je Landschaft oder Anlaufstelle, beim Autorenprozess von einem Modell geschrieben),
//       zur Laufzeit deterministisch gewählt (geruest(..., {pakete})). Kein Aufruf.
// Rückfall für alle drei: Titelvorlage je Baustein, Auftraggeber = Anlaufstelle der Halle, Anlass aus Spur und Ort.
// Sprache der Texte: Englisch wie Erzählkontext und Produktkarte (commands.js:1007-1012 boardCard). Die Atlaszeilen
// (Landschaftszeile, Text der Anlaufstelle) sind im Produkt deutsch und gehen schon heute so in den Erzählkontext
// (local_context.js:56); sie stehen nur als Datenhaken in der Erzählerzeile, nie im Kartentext.
import { hash } from './brett.mjs'

/** Längengrenzen der kreativen Felder (Codepunkte). Grundlage: echte Brettantworten V4 (1.256 Aushänge):
 *  title max 68, client max 76, task p95 287 (gemessen, verein/E2 §1). Der Prompt verlangt weniger (60/60/240). */
export const GRENZE = { titel: 70, auftraggeber: 80, anlass: 300 }
const FELDER = [['titel', 'title'], ['auftraggeber', 'client'], ['anlass', 'hook']]   // Vertrag + englisches Synonym
const MAX_EINGABE = 20000   // Zeichen; eine K-Antwort für 5 Aushänge hat etwa 1.500 (V4-Median der Felder × 5)

// ---------------------------------------------------------------- Gerüst (Engine)
const gross = t => t.charAt(0).toUpperCase() + t.slice(1)
const hallenVon = (welt, v, halle) => welt.hallen.find(h => h.id === (v.halle ?? halle))
const etageVon = (welt, v) => welt.etagen[v.bedingung.etage]

/** Anlaufstelle der Halle als Datenkontakt (ohne die Gilde selbst), fest je Aushang: hash(Saat, Aushang). */
export function kontakt(welt, v, { halle, saat } = {}) {
  const liste = (hallenVon(welt, v, halle)?.anlaufstellen ?? []).filter(a => a.art !== 'guild')
  return liste.length ? liste[hash(saat, v.id ?? v.ziel, 'stelle') % liste.length] : null
}

/** Datenhaken: Spur und Gelände aus der Welt (Population bzw. Dungeon), Weg aus der Hallenumgebung. */
export function datenhaken(welt, v, { halle } = {}) {
  const h = hallenVon(welt, v, halle)
  if (v.art === 'ERLEGEN') {
    const g = welt.gebiete[v.ort.atlas], u = h?.umgebung.find(x => x.gebiet === v.ort.atlas)
    return { spur: v.wesen.spur, land: g.text, landschaft: v.ort.landschaft, landschaft_id: g.landschaft, ring: u?.ring ?? null,
      weg: u?.via ? `${u.via} to ${u.bis} (${u.halte} stop${u.halte === 1 ? '' : 's'})` : null }
  }
  const e = etageVon(welt, v), d = welt.dungeons[e.dungeon], u = h?.etagen.find(x => x.etage === v.bedingung.etage)
  return { spur: d.tor, land: d.thema, landschaft: welt.gebiete[d.gebiet]?.landschaft_name ?? null, landschaft_id: welt.gebiete[d.gebiet]?.landschaft ?? null,
    ring: u?.ring ?? null, weg: u?.strasse ? `${u.strasse} (${u.halte} stop${u.halte === 1 ? '' : 's'})` : null }
}

const etagenName = (welt, v) => { const e = etageVon(welt, v); return `${welt.dungeons[e.dungeon].name}, floor ${e.n}` }

/** Rückfalltexte aus Daten (für N, K und O). Titelvorlage je Baustein, Auftraggeber = Anlaufstelle, Anlass = Spur + Ort. */
export function rueckfall(welt, v, haken, stelle) {
  const auftraggeber = stelle?.name ?? 'the Guild desk'
  if (v.art === 'ERLEGEN') return {
    titel: `Hunt: ${v.wesen.art} at ${v.ort.name}`, auftraggeber,
    anlass: `${gross(haken.spur)}, reported at ${v.ort.name} in ${v.ort.landschaft}.` }
  const e = etageVon(welt, v), name = etagenName(welt, v)
  if (v.art === 'RAEUMEN') return { titel: `Clear ${name}`, auftraggeber, anlass: `${gross(haken.spur)}. Below: ${haken.land}.` }
  return { titel: `Wanted: ${gross(e.sonderrolle.name)}`, auftraggeber,
    anlass: `${gross(e.sonderrolle.name)} ${e.sonderrolle.rolle === 'boss' ? 'rules' : 'guards'} ${name}. ${gross(haken.spur)}.` }
}

/** Platzhalter eines Hakens: {ort} Teilgebiet bzw. Dungeon, {wesen} Art bzw. benannte Sonderrolle, {stelle} Anlaufstelle. */
function fuelle(t, welt, v, stelle) {
  if (typeof t !== 'string') return ''
  const wesen = v.art === 'ERLEGEN' ? v.wesen.art : etageVon(welt, v).sonderrolle.name
  const ort = v.art === 'ERLEGEN' ? v.ort.name : welt.dungeons[etageVon(welt, v).dungeon].name
  return t.replace(/\{(ort|wesen|stelle)\}/g, (_, k) => ({ ort, wesen, stelle: stelle?.name ?? 'the Guild desk' })[k])
}

/** O · ein Haken je Aushang: erst ein Paket der Anlaufstelle, sonst der Landschaft des Auftragsorts; Wahl = hash(Saat, Aushang).
 *  Ein Haken gilt ganz oder gar nicht; fehlende Felder des gewählten Hakens kommen aus den Daten. */
export function waehleHaken(welt, v, { saat, pakete, haken, stelle }) {
  for (const key of [stelle && `anlaufstelle:${stelle.atlas}`, haken.landschaft_id && `landschaft:${haken.landschaft_id}`]) {
    const passt = (key && pakete?.pakete?.[key] || []).filter(x => x.fuer?.includes(v.art))
    if (passt.length) { const x = passt[hash(saat, v.id ?? v.ziel, 'haken') % passt.length]; return { id: x.id, titel: fuelle(x.titel, welt, v, stelle), auftraggeber: fuelle(x.auftraggeber, welt, v, stelle), anlass: fuelle(x.anlass, welt, v, stelle) } }
  }
  return null
}

/** Das Gerüst eines Bretts: je Aushang Slot, Mechanik (v, unverändert), Datenhaken, Kontakt und Kartentext ohne Aufruf
 *  (O-Haken, wenn Pakete gegeben, sonst Daten). Reine Funktion von (Welt, Aushänge, Saat, Pakete). */
export function geruest(welt, aushaenge, { halle, saat, pakete } = {}) {
  return aushaenge.map((v, i) => {
    const haken = datenhaken(welt, v, { halle }), stelle = kontakt(welt, v, { halle, saat })
    const daten = rueckfall(welt, v, haken, stelle), o = pakete ? waehleHaken(welt, v, { saat, pakete, haken, stelle }) : null
    const text = {}, herkunft = {}
    for (const [f] of FELDER) {
      const t = o && saeubere(o[f], GRENZE[f])
      text[f] = t || saeubere(daten[f], GRENZE[f]); herkunft[f] = t ? 'haken' : 'daten'
    }
    return { slot: i + 1, v, haken, stelle, rueckfall: text, herkunft, hakenId: o?.id ?? null }
  })
}

// ---------------------------------------------------------------- N · Erzählerblock
/** Vertragsregel für den Erzähler (3 Sätze). Ersetzt beim Lesen die Darstellungsregeln der READS-Zeile (commands.js:2958-2963).
 *  Prototypfassung der Mindesttexte T1 + T3 (Bericht 07 §6.8; in verein/E4_STREICHLISTE.md §7 noch R1/R3), kein dritter Text. */
export const REGEL_N = 'NOTICES: each line is one notice as the engine posted it; kind, target, place, number, level, reward and terms are fixed and on his card, so change, add or drop none of them and invent no other notice. Voice the notices he looks at instead: who posted it, why now and in what tone, from its client, sign and land, briefly and without reciting the card. What you add is colour, not a term: it binds nothing, and nothing is counted or paid by it.'

const KOPF = { ERLEGEN: 'HUNT', RAEUMEN: 'CLEAR', STELLEN: 'WANTED' }
const BEDINGUNG = {   // Kurzform von auftrag.mjs bedingung.text, je Baustein fest; einmal je Block als Legende
  ERLEGEN: 'HUNT counts his own fight kills of that kind (its family and body) anywhere in the named land outside Dungeons, from the notice level up, after accepting; not fled ones, and no kill for two notices',
  RAEUMEN: 'CLEAR counts a floor cleared by him in one instance',
  STELLEN: 'WANTED counts the head killed, driven off or surrendered by him',
  kompanie: 'if a company takes floor or head first, the next instance counts'
}

/** Siegel (E6): eine Etage hinter einer versiegelten Ebene ist erst nach deren Räumung erreichbar (Kartenfakt). */
const siegelZeile = (welt, v) => v.bedingung.siegel ? `, sealed below ${welt.dungeons[welt.etagen[v.bedingung.siegel].dungeon].name}, floor ${welt.etagen[v.bedingung.siegel].n}: that floor first` : ''

/** Kompakte Zeile eines Aushangs: Fakten der Karte + Datenhaken. Mit Kartentext (N) oder ohne (K-Eingabe). */
export function zeile(welt, g, { mitText = true } = {}) {
  const { v, haken: h } = g, t = g.text ?? g.rueckfall, her = g.herkunftText ?? g.herkunft
  const was = v.art === 'ERLEGEN' ? `${v.anzahl} × ${v.wesen.art} (${v.wesen.koerper} body, seen L${v.wesen.fenster.join('–')}) in ${v.ort.landschaft}, sighted at ${v.ort.name}`
    : v.art === 'RAEUMEN' ? `${etagenName(welt, v)}: ${v.anzahl} encounters, head ${etageVon(welt, v).sonderrolle.name}${siegelZeile(welt, v)}`
    : `${v.wesen.name} (${v.wesen.rolle}, ${v.wesen.art}, L${v.wesen.fenster.join('–')}), head of ${etagenName(welt, v)}${siegelZeile(welt, v)}`
  const stelle = g.stelle ? `${g.stelle.name} (${g.stelle.text})` : null
  const teile = [`[${g.slot}] ${KOPF[v.art]}`]
  if (mitText) teile.push(`"${t.titel}"`, `client: ${her.auftraggeber === 'daten' && stelle ? stelle : t.auftraggeber}`)
  teile.push(was, `ring ${h.ring ?? '?'}${h.weg ? ' via ' + h.weg : ''}`, `${v.rang} L${v.stufe}, ${v.lohn} gold`, `sign: ${h.spur}`, `land: ${h.land}`)
  if (!mitText && stelle) teile.push(`contact: ${stelle}`)
  if (mitText && her.anlass !== 'daten') teile.push(`pitch: ${t.anlass}`)
  return teile.join(' · ')
}

/** Legende der Bedingungen, nur für die Bausteine, die am Brett hängen. */
const legende = gs => { const a = [...new Set(gs.map(g => g.v.art))]; return `TERMS: ${[...a.map(x => BEDINGUNG[x]), ...(a.some(x => x !== 'ERLEGEN') ? [BEDINGUNG.kompanie] : [])].join('; ')}.` }

/** N · Block für den Erzählzug beim Lesen des Bretts: Regel, Kopf, Legende, eine Zeile je Aushang (Kartentext aus texte oder Gerüst). */
export function erzaehlerBlock(welt, gs, { halle, tag, rang = 'F', texte } = {}) {
  const h = welt.hallen.find(x => x.id === halle)
  const kopf = `READS the ${rang} board at ${h?.name ?? halle}${tag ? `, day ${tag}` : ''} — ${gs.length} notice${gs.length === 1 ? '' : 's'}:`
  return [REGEL_N, kopf, legende(gs), ...gs.map((g, i) => zeile(welt, texte ? { ...g, text: texte[i], herkunftText: texte[i].herkunft } : g))].join('\n')
}

// ---------------------------------------------------------------- K · schlanker Kreativaufruf
/** Systemtext der Reserve K; entspricht dem Mindesttext T2 (07 §6.8, in E4 §7 noch R2). */
export const SYSTEM_K = 'You give Guild notices their voice. The engine has fixed every term of each numbered notice (target, place, number, level, reward, completion); they are on the card, so do not restate or change them. For each notice write titel (at most 60 characters), auftraggeber (who posted it: a person, trade or household of this land, at most 60 characters) and anlass (one or two sentences: why now and what is at stake for them, at most 240 characters). No numbers, rewards, levels, conditions or proof. Answer only with JSON: [{"slot":1,"titel":"…","auftraggeber":"…","anlass":"…"}]'

/** K · Eingabe nur aus den Gerüstzeilen (ohne Kartentext). */
export function kreativPrompt(welt, gs, { halle, tag, rang = 'F' } = {}) {
  const h = welt.hallen.find(x => x.id === halle)
  return { system: SYSTEM_K, user: [`HALL: ${h?.name ?? halle} · rank ${rang}${tag ? ` · day ${tag}` : ''}`, ...gs.map(g => zeile(welt, g, { mitText: false }))].join('\n') }
}

// Zeichen, die nie in einen Kartentext gehören: Steuerzeichen, unsichtbare und Richtungszeichen, einsame Surrogate,
// Markup/Template-Zeichen (wie passive_growth.js:214 im Produkt), Rahmenzeichen am Rand.
const STEUER = /[\u0000-\u001F\u007F-\u009F]/g
const UNSICHTBAR = /[\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180E\u200B-\u200F\u2028-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFFB]/g
const EINSAM = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g
const MARKUP = /[<>{}[\]`$\\|]/g
const RAND = /^[\s*_"'“”„«»#~=-]+|[\s*_"'“”„«»#~=-]+$/g

/** Text säubern und auf max Codepunkte kappen (an einer Wortgrenze, mit …). Nicht-Text → ''. */
export function saeubere(x, max) {
  if (typeof x !== 'string') return ''
  const t = x.slice(0, max * 4).replace(STEUER, ' ').replace(UNSICHTBAR, '').replace(EINSAM, '').replace(MARKUP, '')
    .replace(/\s+/g, ' ').replace(RAND, '')
  const cp = Array.from(t)
  if (cp.length <= max) return t
  let k = cp.slice(0, max - 1).join('')
  const sp = k.lastIndexOf(' ')
  if (sp >= max / 2) k = k.slice(0, sp)
  return k.replace(/[\s,;:.–-]+$/, '') + '…'
}

const istObjekt = o => o !== null && typeof o === 'object' && !Array.isArray(o)
const json = t => { try { return JSON.parse(t) } catch { return undefined } }
const hat = (o, k) => Object.prototype.hasOwnProperty.call(o, k)

/** Einträge {slot, o} aus einem gelesenen Wert: Liste, ein Eintrag oder Slot-Schlüssel ({"1":{…}}). Eine Hülle
 *  ({notices:[…]}) braucht keine eigene Regel: Der Ausschnitt [ … ] in eintraege() liest ihre Liste. */
function eintraegeAus(w) {
  if (Array.isArray(w)) return w.filter(istObjekt).map(o => ({ slot: o.slot ?? o.n, o }))
  if (!istObjekt(w)) return []
  if (hat(w, 'slot') || hat(w, 'n')) return [{ slot: w.slot ?? w.n, o: w }]
  return Object.keys(w).filter(k => /^\d{1,3}$/.test(k) && istObjekt(w[k])).map(k => ({ slot: k, o: w[k] }))
}

/** Innerste vollständige {…} eines Texts (zeichenkettenbewusst, linear): trägt abgeschnittene Listen, fehlende Kommas, Prosa. */
function blattObjekte(s) {
  const out = [], stapel = []
  let str = false
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (str) { if (c === '\\') i++; else if (c === '"') str = false; continue }
    if (c === '"') str = true
    else if (c === '{') { if (stapel.length) stapel[stapel.length - 1].blatt = false; stapel.push({ a: i, blatt: true }) }
    else if (c === '}' && stapel.length) { const o = stapel.pop(); if (o.blatt) out.push(s.slice(o.a, i + 1)) }
  }
  return out
}

/** Alle Einträge einer Antwort, total: nie ein Wurf, im schlimmsten Fall []. */
function eintraege(text) {
  let s = typeof text === 'string' ? text : ''
  const denk = s.lastIndexOf('</think>'); if (denk >= 0) s = s.slice(denk + 8)
  if (s.length > MAX_EINGABE) s = s.slice(0, MAX_EINGABE)
  const kand = [s.trim()]
  const z = s.indexOf('```')
  if (z >= 0) { const a = z + 3 + (/^[A-Za-z]{0,12}/.exec(s.slice(z + 3, z + 15))?.[0].length ?? 0), b = s.indexOf('```', a); kand.push(s.slice(a, b < 0 ? undefined : b).trim()) }
  for (const [auf, zu] of [['[', ']'], ['{', '}']]) { const a = s.indexOf(auf), b = s.lastIndexOf(zu); if (a >= 0 && b > a) kand.push(s.slice(a, b + 1)) }
  for (const k of kand) { const e = eintraegeAus(json(k)); if (e.length) return e }
  return blattObjekte(s).map(json).filter(istObjekt).map(o => ({ slot: o.slot ?? o.n, o }))
}

// Slot als Zahl oder Ziffern in einem kurzen Text ("2", "slot 2", "#2"). Kein Bereichstest: gelesen wird nur über die Slots
// des Gerüsts, ein Slot 0 oder 99 wird nie abgefragt.
const slotVon = x => {
  const z = typeof x === 'number' ? x : typeof x === 'string' ? Number(x.slice(0, 24).replace(/^\D{0,12}/, '').replace(/\D{0,12}$/, '') || NaN) : NaN
  return Number.isInteger(z) ? z : null
}

/** K · totaler Parser. Nimmt jede Zeichenkette (kaputtes JSON, Codezaun, Zusatzfelder, falsche Slots, Zahlen, leer), wirft nie.
 *  Übernimmt je Slot des Gerüsts nur titel/auftraggeber/anlass (oder title/client/hook) als Text mit Längengrenze; alles
 *  andere fällt auf den Text des Gerüsts (O-Haken oder Daten) zurück. Die Mechanik (g.v) wird nicht gelesen und nicht berührt. */
export function leseKreativ(text, gs) {
  const je = new Map()
  for (const { slot, o } of eintraege(text)) { const k = slotVon(slot); if (k !== null && !je.has(k)) je.set(k, o) }
  return gs.map(g => {
    const o = je.get(g.slot), out = { slot: g.slot }, herkunft = {}
    for (const [f, syn] of FELDER) {
      const t = o ? saeubere(typeof o[f] === 'string' && hat(o, f) ? o[f] : hat(o, syn) ? o[syn] : '', GRENZE[f]) : ''
      out[f] = t || g.rueckfall[f]; herkunft[f] = t ? 'modell' : g.herkunft[f]
    }
    out.herkunft = herkunft
    return out
  })
}

/** Karte = Mechanik aus dem Gerüst + Text (aus Gerüst, leseKreativ oder Haken). Die Mechanik ist dasselbe Objekt v. */
export const karten = (gs, texte) => gs.map((g, i) => ({ v: g.v, text: texte?.[i] ?? { slot: g.slot, ...g.rueckfall, herkunft: g.herkunft } }))

// ---------------------------------------------------------------- O · Hakenpakete (Beispiel, von Hand geschrieben)
// Format avereth.haken/1: pakete[<schlüssel>] = Liste von Haken. Schlüssel: 'landschaft:<atlas-id>' (Ort des Auftrags) oder
// 'anlaufstelle:<atlas-id>' (Kontakt des Aushangs, hat Vorrang). Haken: {id, fuer: Bausteine, titel?, auftraggeber?, anlass?}.
// Platzhalter nur {ort}, {wesen}, {stelle}. Keine Zahlen, keine Mechanikwörter (Lohn, Stufe, Zählung, Beweis, Frist): Das
// prüft der Test beim Autorenprozess, nicht die Laufzeit. Texte zählneutral ("{wesen} sign", "there is {wesen} about"),
// damit sie zu jeder Anzahl passen. Englisch: Erzählkontext und Karte sind englisch (s. Kopf).
export const HAKEN = {
  format: 'avereth.haken/1', sprache: 'en',
  pakete: {
    'landschaft:vale-09': [   // Alder Vale (Alderwatch): Obstwiesen, Mostpressen, Tempelwache, Kapelle
      { id: 'vale-09.windfall', fuer: ['ERLEGEN'], titel: 'Windfalls at {ort}', auftraggeber: 'the cider wives of the Apple Ring',
        anlass: 'Nobody gathers the windfalls at {ort} while there is {wesen} sign along the orchard hedges, and the presses stand idle before pressing week.' },
      { id: 'vale-09.nightbook', fuer: ['ERLEGEN'], titel: 'A Line in the Night Book', auftraggeber: 'a temple warden of the Grey Lodge',
        anlass: 'The Grey Lodge night book has a fresh line for {ort}: {wesen}, close to the path the wardens walk to the old chapel.' },
      { id: 'vale-09.vigil', fuer: ['RAEUMEN', 'STELLEN'], titel: 'No Vigil Below', auftraggeber: 'the grey brothers of the Dusk Bell',
        anlass: 'The brothers keep no vigil in {ort} while {wesen} holds the dark there, and the families of the buried have begun to ask why.' }
    ],
    'landschaft:cael-06': [   // Glassmere Lakelands: Schleiferhallen, Boote, Akademie
      { id: 'cael-06.wheels', fuer: ['ERLEGEN'], titel: 'Grit in the Wheels', auftraggeber: 'a foreman of the East Light grinding halls',
        anlass: 'Since {wesen} sign turned up at {ort}, the rough-stone heaps are scattered every morning and nobody will stay late at the wheels.' },
      { id: 'cael-06.longway', fuer: ['ERLEGEN'], titel: 'The Long Way Round', auftraggeber: 'the boatmen of Lantern Steps',
        anlass: 'The boatmen take no fares past {ort} after dusk; they say there is {wesen} about and they would rather row the long way.' },
      { id: 'cael-06.fieldnote', fuer: ['ERLEGEN'], titel: 'A Field Note for the Academy', auftraggeber: 'a lecturer of the Blue Academy',
        anlass: 'A lecturer wants {ort} safe before her students go out to sample the shore, and she wants to hear what the {wesen} was like.' }
    ],
    'landschaft:dusk-04': [   // Ashbridge March: Gerber, Garnison, Brückenzoll, Kobolde in den Hügeln
      { id: 'dusk-04.tanners', fuer: ['ERLEGEN'], titel: 'Trouble Below the Tanneries', auftraggeber: 'the tanners of the Hide Yards',
        anlass: 'The run-off ditches at {ort} are churned every night, and the tanners want the {wesen} trouble gone before the toll men blame them for the mess.' },
      { id: 'dusk-04.patrol', fuer: ['ERLEGEN'], titel: 'Patrol Report from {ort}', auftraggeber: 'the duty sergeant of the High Keep',
        anlass: 'The patrol came back from {ort} short of breath and long on stories about {wesen}; the sergeant would rather hire a hunter than lose another patrol.' },
      { id: 'dusk-04.drums', fuer: ['RAEUMEN', 'STELLEN'], titel: 'Drums in the Hill', auftraggeber: 'the toll master of the Crown Toll',
        anlass: 'Carters on the toll stair hear drums from {ort} at night and settle their tolls late or not at all; the toll master wants {wesen} answered for.' }
    ],
    'landschaft:vale-10': [   // Crownmeet (Crownheart): Bittsteller, Flößer, Hof
      { id: 'vale-10.petition', fuer: ['ERLEGEN'], titel: 'A Petition from {ort}', auftraggeber: 'a petitioner at the Petition Steps',
        anlass: 'Read out at the Petition Steps and passed on to the Guild: the people of {ort} ask for help with {wesen}, and the court has weightier matters.' },
      { id: 'vale-10.rafts', fuer: ['ERLEGEN'], titel: 'Clear Landing for the Rafts', auftraggeber: 'the rafting yard of River Scale',
        anlass: 'The rafters lose time at {ort} on every trip; there is {wesen} about the landing, and the yard would rather the Guild saw to it.' }
    ],
    'landschaft:cael-09': [   // Star Basin (Asterhall): Eichung, Siegelrat, Kopisten
      { id: 'cael-09.readings', fuer: ['ERLEGEN'], titel: 'Spoiled Readings', auftraggeber: 'a calibrator of the Noon Needle',
        anlass: 'The readings from {ort} have been wrong all week and the calibrators blame {wesen}; the Council of Seals accepts no ledger with a gap in it.' },
      { id: 'cael-09.fieldwork', fuer: ['ERLEGEN'], titel: 'Ink and Field Work', auftraggeber: 'a copyist of the Paper Fold',
        anlass: 'A copyist needs the field notes from {ort} finished for the Great Archives, and the last note taker came back early, talking about {wesen}.' }
    ],
    'landschaft:dusk-08': [   // Gate Vale (Blackgate): Musterung, Hundeführer, Garnisonsstadt
      { id: 'dusk-08.muster', fuer: ['ERLEGEN'], titel: 'Before the Muster', auftraggeber: 'a clerk of the War Council',
        anlass: 'The War Council wants the ground at {ort} quiet before recruits drill there; recruits who hear talk of {wesen} on their first day tend not to stay.' },
      { id: 'dusk-08.hounds', fuer: ['ERLEGEN'], titel: 'The Hounds Will Not Go', auftraggeber: 'the kennel master of The Measure',
        anlass: 'His best hounds refuse the trail at {ort}; whatever the {wesen} did there, the kennel master wants a hunter to look before his name suffers.' }
    ],
    'anlaufstelle:town.alderwatch.at4': [   // Formatbeispiel Anlaufstelle (Apple Ring): nur der Auftraggeber
      { id: 'apple-ring.hedda', fuer: ['ERLEGEN', 'RAEUMEN', 'STELLEN'], auftraggeber: 'Old Hedda of the Apple Ring cider stalls' }
    ]
  }
}
