// Deterministischer Brettplaner · isolierter Forschungsprototyp (keine Modellaufrufe, keine Produktabhängigkeit).
//
// Das Brett entsteht in Millisekunden aus vier Quellen:
//   1. Weltbestand (Atlasauszug data/welt.json: Gebiete mit Gefahrgrad, Leitfauna, 3C-Familien, Orte, Wege, Dungeons)
//   2. Engine-Zustand (gefalteter Kernzustand: Ebenen, gelistete/aktive/erledigte Verträge, Ereignislog)
//   3. Bibliothek handgeschriebener Abenteuermodule (abenteuer/*.mjs: meta + vertrag(fassung))
//   4. Baukasten-Rahmen (unten): Jagd, Kopfgeld, Räumung, Einstieg, Geleit, Bergung
// Kein Wert hängt von Alarics Stufe ab (ENT-05). Zufall ist eine reine Funktion aus Kampagnensaat, Halle, Tag und Platz.

import { machbar, raeumbar, brett } from '../kern/kern.mjs'
import { lageStufe, geschont } from './lagen.mjs'

// ---------------------------------------------------------------- deterministischer Zufall
export function fmix32(h) {
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return h >>> 0
}
export function hash(...teile) {
  let h = 0x811c9dc5
  for (const ch of teile.join('|')) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) }
  return fmix32(h >>> 0)
}
const zufall = (...t) => hash(...t) / 2 ** 32
const wahl = (liste, ...t) => liste[hash(...t) % liste.length]
function gewichtet(liste, gewicht, ...t) {
  const summe = liste.reduce((a, x) => a + gewicht(x), 0); if (!summe) return null
  let r = zufall(...t) * summe
  for (const x of liste) { r -= gewicht(x); if (r < 0) return x }
  return liste.at(-1)
}

// ---------------------------------------------------------------- Stufe, Lohn
export const BAENDER = {
  F: [{ von: 1, bis: 3, gew: 20 }, { von: 4, bis: 7, gew: 35 }, { von: 8, bis: 11, gew: 30 }, { von: 12, bis: 14, gew: 15 }],
  E: [{ von: 15, bis: 17, gew: 20 }, { von: 18, bis: 21, gew: 35 }, { von: 22, bis: 25, gew: 30 }, { von: 26, bis: 29, gew: 15 }]
}
// 3C-Gefahrgrad → typische F-Fenster (ökologisch, nie spielerbezogen)
export const FENSTER_JE_GEFAHR = { 1: [[1, 1], [1, 3]], 2: [[1, 3], [4, 7]], 3: [[4, 7], [8, 11]], 4: [[8, 11], [12, 14]] }
// Rang E (L15–29): VORSCHLAG, weder in den Produktdaten noch in 3C belegt. Ältere und stärkere Tiere leben nur in Gebieten mit
// Gefahrgrad ab 2; L26–29 gibt es draußen nicht, nur in Dungeons und Modulen. Zahme Gebiete (Grad 1) haben keine E-Arbeit.
export const FENSTER_E_JE_GEFAHR = { 2: [[15, 17]], 3: [[15, 17], [18, 21]], 4: [[18, 21], [22, 25]] }
export const fensterFuer = (rang, gefahr) => (rang === 'E' ? FENSTER_E_JE_GEFAHR : FENSTER_JE_GEFAHR)[gefahr] ?? []
export const RANG_STUFEN = { F: [1, 14], E: [15, 29] }
const TYP_F = { minor: 1.5, standard: 2, dangerous: 3, major: 5 }
export const xpFuer = (L, typ) => Math.round(L * 15 * TYP_F[typ]) * 5
const GOLD_F = [[1, 3, 30, 80], [4, 7, 90, 180], [8, 11, 200, 350], [12, 14, 350, 600], [15, 29, 600, 1500]]
export function goldFuer(L, anteil = 0.5) {
  const [, , lo, hi] = GOLD_F.find(([a, b]) => L >= a && L <= b) ?? GOLD_F.at(-1)
  return Math.round((lo + (hi - lo) * anteil) / 5) * 5
}
// Gefahrwort relativ zum Rang: dieselben vier Stufen im F-Band (1–3 · 4–7 · 8–11 · 12–14) und im E-Band (15–17 · 18–21 · 22–25 · 26–29)
export const gefahrwort = L => { const x = L > 14 ? L - 14 : L; return x <= 3 ? 'geringe Gefahr' : x <= 7 ? 'ernste Gefahr' : x <= 11 ? 'hohe Gefahr' : 'tödliche Gefahr' }
const skaliert = (m, L) => ({ hp: m.hp * (1 + 0.2 * (L - 1)), atk: m.atk * (1 + 0.22 * (L - 1)) })

// ---------------------------------------------------------------- Fauna aus dem Atlas
const LEITFAUNA = [
  [/wölf|wolf/i, 'wolf'], [/keiler|eber|panzerkeiler/i, 'boar'], [/bär/i, 'bear'], [/luchs|katze|schakal/i, 'feline'],
  [/schlange|natter|viper|ottern|scheunenotter|felsotter/i, 'serpent'], [/greif|adler|krähe|geier|weihe/i, 'raptor'],
  [/krebs|krabbe|käfer|spinner|motte/i, 'arthropod'], [/schildkröt|hecht|rochen|aal|robbe/i, 'aquatic'],
  [/schleim/i, 'slime'], [/geist|licht/i, 'spirit'], [/grabhüter/i, 'skeleton'], [/nashorn|panzer/i, 'armored_beast']
]
const FAMILIE = {
  'Frostwürmer': 'serpent', Felsottern: 'serpent', Nadelluchse: 'feline', Kieslinge: 'arthropod', Windgeister: 'spirit',
  Harzschleime: 'slime', Eisgreife: 'raptor', Kammgreife: 'raptor', 'Geröllwächter': 'armored_beast', Rindenwandler: 'armored_beast',
  'Ährenschleime': 'slime', Heckenkobolde: null, Kornwichtel: null, 'Dornläufer': 'arthropod', Schlammgeister: 'spirit',
  Flussschleime: 'slime', Moorlichter: 'spirit', Waldgeister: 'spirit', Schilfschleime: 'slime', Wasserschatten: 'spirit',
  Spiegelaale: 'aquatic', Klippenrochen: 'aquatic', Gischtgeister: 'spirit', Schlackengeister: 'spirit', 'Glutkäfer': 'arthropod',
  Riffnattern: 'serpent', Glasquallen: 'aquatic', Eisrochen: 'aquatic', Frostschatten: 'spirit'
} // Heckenkobolde/Kornwichtel: Personenstatus offen (ENT-293/301) → keine Jagdziele
const ANZAHL = { rat: 4, wolf: 3, boar: 3, feline: 2, serpent: 3, raptor: 2, arthropod: 4, aquatic: 2, bear: 1, ogre: 1, armored_beast: 1, spirit: 2, skeleton: 3, ghoul: 2, slime: 3, goblin: 3 }
const DEUTSCH = { rat: 'Ratten', wolf: 'Wölfe', boar: 'Keiler', feline: 'Luchse', serpent: 'Nattern', raptor: 'Greifvögel', arthropod: 'Panzerkrabbler',
  aquatic: 'Wasserräuber', bear: 'Bär', ogre: 'Oger', armored_beast: 'Panzertier', spirit: 'Geister', skeleton: 'Skelette', ghoul: 'Ghule', slime: 'Schleime', goblin: 'Goblins' }

export function faunaFuer(welt, gebiet) {
  const land = welt.landschaften.find(l => l.id === gebiet.landschaft)
  const out = []
  for (const teil of (land?.leitfauna ?? '').split(/\s+und\s+|,\s*/)) {
    const treffer = LEITFAUNA.find(([re]) => re.test(teil)); if (treffer) out.push({ anker: treffer[1], name: teil.trim(), quelle: 'Leitfauna' })
  }
  const fam = FAMILIE[gebiet.familie]; if (fam) out.push({ anker: fam, name: gebiet.familie, quelle: '3C-Familie' })
  return out.filter((x, i, a) => a.findIndex(y => y.anker === x.anker) === i)
}

// ---------------------------------------------------------------- Nachbarschaft einer Halle
const ENGINE_EBENEN = [
  { ebene: 'mossback.1', dungeon: 'loc.mossback_warrens', name: 'Mossback Warrens, erste Ebene', halle: ['town.stadt_bild'], rang: 'F', felder: ['spaeher', 'kriegsbande', 'haeuptling'], kopf: 'haeuptling', reset: 3 },
  { ebene: 'mossback.2', dungeon: 'loc.mossback_warrens', name: 'Mossback Warrens, zweite Ebene', halle: ['town.stadt_bild'], rang: 'E', felder: ['wachen', 'schamane'], kopf: 'schamane', reset: 3 },
  { ebene: 'glimmerdeep.1', dungeon: 'loc.glimmerdeep_grotto', name: 'Glimmerdeep Grotto, erste Ebene', halle: ['town.glassmere'], rang: 'F', felder: ['kaefer', 'schleime', 'koenigin'], kopf: 'koenigin', reset: 3 },
  { ebene: 'oldcrown.1', dungeon: 'loc.old_crown_catacombs', name: 'Old Crown Catacombs, erste Ebene', halle: ['town.alderwatch'], rang: 'F', felder: ['skelette', 'nachzuegler', 'galeriewaechter'], kopf: 'galeriewaechter', reset: 3, versiegelt: true },
  { ebene: 'oldcrown.2', dungeon: 'loc.old_crown_catacombs', name: 'Old Crown Catacombs, zweite Ebene', halle: ['town.alderwatch'], rang: 'E', felder: ['ghule', 'ossuarfuerst'], kopf: 'ossuarfuerst', reset: 3, versiegelt: true }
]
export const ebenenStart = () => Object.fromEntries(ENGINE_EBENEN.map(e => [e.ebene, { instanz: 1, felder: e.felder, kopf: e.kopf, geraeumt: null, fortschritt: {} }]))

export function nachbarschaft(welt, halleId) {
  const halle = welt.siedlungen.find(s => s.id === halleId)
  const heim = welt.gebiete.find(g => g.id === halle.gebiet)
  const gebiete = welt.gebiete.map(g => {
    const entfernung = g.id === heim.id ? 0 : g.landschaft === heim.landschaft ? 1
      : g.reich === heim.reich && g.wege?.some(w => heim.wege?.includes(w)) ? 2 : null
    return entfernung == null ? null : { ...g, entfernung }
  }).filter(Boolean)
  const ids = new Set(gebiete.map(g => g.id))
  return {
    halle, heim, gebiete,
    orte: welt.orte.filter(o => ids.has(o.gebiet)), dungeons: welt.dungeons.filter(d => ids.has(d.gebiet)),
    ebenen: ENGINE_EBENEN.filter(e => e.halle.includes(halleId)),
    wege: welt.wege.filter(w => w.halte.includes(halle.name))
  }
}

// ---------------------------------------------------------------- Baukasten-Rahmen
// Jeder Rahmen liefert einen vollständigen Vertrag im Kernformat v2 plus Kartendaten. Bühnen-IDs: q.<vertrag>.<rolle>.
function karte(v, extra) { return { ...v, karte: { ...extra } } }

function stufeAus(n, band, ...t) {
  // Gebiet, dessen ökologisches Fenster das Band schneidet; Nähe zählt dreifach. Das Band bestimmt den Rang.
  const rang = band.von >= 15 ? 'E' : 'F'
  const kand = []
  for (const g of n.gebiete) for (const [a, b] of fensterFuer(rang, g.gefahr)) {
    const lo = Math.max(a, band.von), hi = Math.min(b, band.bis)
    if (lo <= hi) kand.push({ g, lo, hi })
  }
  const k = gewichtet(kand, x => (x.g.entfernung <= 1 ? 3 : 1), ...t, 'gebiet'); if (!k) return null
  return { gebiet: k.g, stufe: k.lo + (hash(...t, 'stufe') % (k.hi - k.lo + 1)) }
}

const FELL = ['Narbenohr', 'die Alte', 'Graumähne', 'Hinkefuß', 'Rotfang', 'die Witwe']
const BEINAMEN = { wolf: FELL, boar: ['Narbenohr', 'Hauer', 'der Alte', 'Krummbein'], bear: ['die Alte', 'Graupelz', 'Brummbart', 'Hinkefuß'], feline: ['Schattenfell', 'die Weiße', 'Narbenohr', 'der Stille'],
  raptor: ['Hakenschnabel', 'Schwarzkamm', 'die Weiße'], spirit: ['der Stille', 'Flackerlicht', 'die Weiße', 'Nebelmund'],
  schuppe: ['Eisenhaut', 'Schwarzkamm', 'Kupferrücken', 'die Alte', 'der Stille'] }
const AUFTRAGGEBER = ['die Hirten', 'die Fuhrleute', 'die Holzfäller', 'der Wegewart', 'die Torfstecher', 'die Fallensteller', 'der Müller', 'die Pächter', 'die Fährleute', 'die Köhler']

export const RAHMEN = {
  jagd(ctx) {
    const { n, id, t, band } = ctx
    const s = stufeAus(n, band, ...t); if (!s) return null
    const fauna = faunaFuer(ctx.welt, s.gebiet).filter(f => f.anker !== 'ogre'); if (!fauna.length) return null
    const f = wahl(fauna, ...t, 'fauna')
    const anzahl = Math.max(1, (ANZAHL[f.anker] ?? 2) - (s.stufe >= 8 ? 1 : 0))
    const typ = s.stufe >= 12 ? 'dangerous' : 'standard'
    const wer = wahl(AUFTRAGGEBER, ...t, 'wer')
    const v = {
      id, titel: `${f.name} in ${s.gebiet.name}`, halle: n.halle.id, art: 'jagd', stufe: s.stufe, typ, rahmen: 'jagd',
      schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: f.anker, gebiet: s.gebiet.id, n: anzahl, minStufe: Math.max(1, s.stufe - 1), text: `${anzahl} × ${f.name} in ${s.gebiet.name} erlegen` }],
      wege: [{ id: 'voll', name: 'Bestand ausgedünnt', braucht: ['jagd'], gold: goldFuer(s.stufe, zufall(...t, 'gold')), xp: xpFuer(s.stufe, typ) }]
    }
    return karte(v, { gebiet: s.gebiet.id, ort: s.gebiet.name, kampf: true, fingerabdruck: `jagd:${f.anker}:${s.gebiet.id}`,
      aushang: `${wer[0].toUpperCase() + wer.slice(1)} melden ${f.name} in ${s.gebiet.name} (${s.gebiet.habitat}). Die Gilde zahlt für ${anzahl} erlegte Tiere.`,
      quelle: f.quelle })
  },
  kopfgeld(ctx) {
    const { n, id, t, band } = ctx
    const s = stufeAus(n, band, ...t); if (!s || s.stufe < 4) return null
    const fauna = faunaFuer(ctx.welt, s.gebiet).filter(f => !['rat', 'slime'].includes(f.anker)); if (!fauna.length) return null
    const f = wahl(fauna, ...t, 'fauna')
    const beiname = wahl(BEINAMEN[f.anker] ?? BEINAMEN.schuppe, ...t, 'name')
    const L = Math.min(14, s.stufe + 1), typ = L >= 10 ? 'dangerous' : 'standard'
    const ziel = `q.${id}.ziel`
    const v = {
      id, titel: `${beiname[0].toUpperCase() + beiname.slice(1)} – ${f.name} in ${s.gebiet.name}`, halle: n.halle.id, art: 'kopfgeld', stufe: L, typ, rahmen: 'kopfgeld',
      exklusiv: [`wesen:${ziel}`],
      schritte: [
        { id: 'spur', frage: 'ORT', ort: s.gebiet.id, name: s.gebiet.name, text: `Die Spur in ${s.gebiet.name} aufnehmen` },
        { id: 'getoetet', frage: 'AUSGANG', ziel, wie: ['getoetet'], frei: true, sichtbar: false, text: `${beiname} erlegen` },
        { id: 'vertrieben', frage: 'AUSGANG', ziel, wie: ['geflohen'], frei: true, sichtbar: false, text: `${beiname} endgültig vertreiben` }
      ],
      buehne: [{ nach: 'spur', fakt: `In ${s.gebiet.name} stößt Alaric auf frische Zeichen von ${beiname}; das Tier ist nah.`, zeigt: ['getoetet', 'vertrieben'],
        schafft: [{ t: 'wesen', id: ziel, name: beiname, familie: f.anker, gebiet: s.gebiet.id, stufe: L, elite: true, rolle: 'gegner' }] }],
      wege: [
        { id: 'erlegt', name: 'Erlegt', braucht: ['spur', 'getoetet'], gold: goldFuer(L, 0.8), xp: xpFuer(L, typ) },
        { id: 'vertrieben', name: 'Vertrieben', braucht: ['spur', 'vertrieben'], gold: goldFuer(L, 0.5), xp: xpFuer(L, typ) }
      ]
    }
    return karte(v, { gebiet: s.gebiet.id, ort: s.gebiet.name, kampf: true, fingerabdruck: `kopfgeld:${f.anker}:${s.gebiet.id}`,
      aushang: `${beiname}, ${f.name === DEUTSCH[f.anker] ? 'ein' : ''} ${f.name} von ungewöhnlicher Größe, reißt in ${s.gebiet.name}. Erlegt zahlt mehr, vertrieben zählt auch.` })
  },
  raeumung(ctx) {
    const { n, id, e } = ctx
    const v = {
      id, titel: e.name, halle: n.halle.id, art: 'raeumung', stufe: e.rang === 'F' ? 5 : 20, typ: 'standard', rahmen: 'raeumung',
      exklusiv: [`ebene:${e.ebene}`],
      schritte: [{ id: 'raeumen', frage: 'AUSGANG', ebene: e.ebene, text: `${e.name} räumen` }],
      wege: [{ id: 'voll', name: 'Geräumt', braucht: ['raeumen'], gold: e.rang === 'F' ? 180 : 900, xp: xpFuer(e.rang === 'F' ? 5 : 20, 'standard') }]
    }
    return karte(v, { ort: `nahe ${n.halle.name}`, kampf: true, fingerabdruck: `raeumung:${e.ebene}`, slot: 'R',
      aushang: `Die Gilde schreibt ${e.name} aus. Gutschrift nur für eine eigene Räumung in diesem Zyklus; die Ebene erneuert sich nach ${e.reset} Tagen.` })
  },
  einstieg(ctx) {
    const { n, id, t } = ctx
    const ruhig = n.gebiete.filter(g => g.gefahr === 1).sort((a, b) => a.entfernung - b.entfernung)
    const g = ruhig[0] ?? n.heim
    const kand = []
    for (const f of [...faunaFuer(ctx.welt, g), ...['wolf', 'feline', 'serpent', 'rat', 'raptor'].map(a => ({ anker: a, name: DEUTSCH[a], quelle: 'Grundfauna' }))]) {
      const m = ctx.welt.monster.find(x => x.id === f.anker); if (!m || m.range !== 'ENGAGED') continue
      for (let L = 4; L >= 1; L--) { const w = skaliert(m, L); if (w.hp <= 45 && w.atk <= 15) { kand.push({ ...f, L }); break } }
    }
    const f = wahl(kand.filter((x, i, a) => a.findIndex(y => y.anker === x.anker) === i), ...t, 'fauna')
    const zwei = f.L <= 2 && zufall(...t, 'zwei') < 0.6
    const L = zwei ? Math.min(f.L, 2) : f.L
    const ort = `ort.${g.id}.${wahl(['koppel', 'pferch', 'brunnen', 'wegkreuz'], ...t, 'ort')}`
    const wesen = Array.from({ length: zwei ? 2 : 1 }, (_, i) => ({ t: 'wesen', id: `q.${id}.tier${i + 1}`, name: `${f.name}`, familie: f.anker, gebiet: g.id, stufe: L, rolle: 'gegner' }))
    const ziele = wesen.map((w, i) => ({ id: `tier${i + 1}`, frage: 'AUSGANG', ziel: w.id, wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: `${f.name} erlegen oder verjagen` }))
    const v = {
      id, titel: `Streuner bei ${g.name}`, halle: n.halle.id, art: 'einstieg', stufe: L, typ: 'standard', rahmen: 'einstieg',
      schritte: [{ id: 'ort', frage: 'ORT', ort, name: `den Weiler bei ${g.name}`, text: `Zum Weiler bei ${g.name}` }, ...ziele],
      buehne: [{ nach: 'ort', fakt: `${zwei ? 'Zwei' : 'Ein'} ${f.name} ${zwei ? 'streichen' : 'streicht'} um die Gehege.`, zeigt: ziele.map(z => z.id), schafft: wesen }],
      wege: [{ id: 'voll', name: 'Gehege sicher', braucht: ['ort', ...ziele.map(z => z.id)], gold: goldFuer(L, 0.4), xp: xpFuer(L, 'standard') }]
    }
    return karte(v, { gebiet: g.id, ort: g.name, kampf: true, fingerabdruck: `einstieg:${f.anker}:${g.id}`, slot: 'E',
      aushang: `Am Weiler bei ${g.name} (${g.eindruck}) reißt ${zwei ? 'ein Paar' : 'ein einzelnes Tier'} das Kleinvieh. Ein Auftrag für Neulinge: kurz, nah, überschaubar.`,
      pruefung: wesen.map(w => ({ anker: f.anker, stufe: L, ...skaliert(ctx.welt.monster.find(x => x.id === f.anker), L) })) })
  },
  geleit(ctx) {
    const { n, id, t } = ctx
    const routen = n.wege.flatMap(w => w.halte.filter(h => h && h !== n.halle.name).map(h => ({ weg: w.name, ziel: h })))
      .map(r => ({ ...r, s: ctx.welt.siedlungen.find(x => x.name === r.ziel) })).filter(r => r.s && n.gebiete.some(g => g.id === r.s.gebiet))
    if (!routen.length) return null
    const r = wahl(routen, ...t, 'route')
    const g = n.gebiete.find(x => x.id === r.s.gebiet)
    const fenster = fensterFuer(ctx.rang ?? 'F', g.gefahr)[0]; if (!fenster) return null   // keine E-Arbeit durch zahmes Land
    const L = Math.max(...fenster), typ = 'standard'
    const person = `q.${id}.reisende`, name = wahl(['Merla, eine Salzhändlerin', 'Bruder Cael, ein Wegpriester', 'Joss, ein Kesselflicker', 'Wenna, eine Hebamme'], ...t, 'p')
    const treff = `ort.${n.heim.id}.${n.halle.anker?.find(a => a.art === 'market' || a.art === 'gate')?.name.toLowerCase().replace(/\W+/g, '_') ?? 'tor'}`
    const v = {
      id, titel: `Geleit nach ${r.ziel}`, halle: n.halle.id, art: 'geleit', stufe: L, typ, rahmen: 'geleit',
      exklusiv: [`person:${person}`],
      schritte: [
        { id: 'treffen', frage: 'ORT', ort: treff, name: 'den Treffpunkt in der Stadt', text: 'Die Reisende am Treffpunkt abholen' },
        { id: 'ankunft', frage: 'ORT', ort: r.s.id, mit: person, text: `${name.split(',')[0]} lebend nach ${r.ziel} bringen` }
      ],
      buehne: [{ nach: 'treffen', fakt: `${name} wartet mit gepacktem Maultier.`, schafft: [{ t: 'wesen', id: person, name: name.split(',')[0], rolle: 'schuetzling' }] }],
      wege: [{ id: 'voll', name: 'Angekommen', braucht: ['treffen', 'ankunft'], gold: goldFuer(L, 0.3), xp: xpFuer(L, typ) }]
    }
    return karte(v, { gebiet: g.id, ort: `${n.halle.name} → ${r.ziel} via ${r.weg}`, kampf: false, fingerabdruck: `geleit:${r.s.id}`, route: { weg: r.weg, von: n.halle.name, nach: r.ziel, atlaszeile: `${n.halle.name} → ${r.ziel} via ${r.weg}` },
      aushang: `${name} sucht Geleit über ${r.weg} nach ${r.ziel}. Die Gilde zahlt bei Ankunft.` })
  },
  bergung(ctx) {
    const { n, id, t, band } = ctx
    const s = stufeAus(n, band, ...t); if (!s || s.gebiet.gefahr < 2) return null
    const orte = n.orte.filter(o => o.gebiet === s.gebiet.id)
    const ort = orte.length ? wahl(orte, ...t, 'ort') : { id: `ort.${s.gebiet.id}.unterstand`, name: `ein Unterstand in ${s.gebiet.name}` }
    const ding = [0, 1, 2, 3].map(k => ['der Wegzoll der Fuhrleute', 'das Siegelkästchen des Boten', 'die Kartenrolle der Vermesser', 'der Zehntbeutel des Klosters'][(hash(...t, 'ding') + k) % 4]).find(d => !ctx.titelAmBrett?.has(d[0].toUpperCase() + d.slice(1))); if (!ding) return null   // E11: ist das gezogene Ding schon am Brett oder läuft, das nächste freie
    const waechter = zufall(...t, 'w') < 0.5 ? wahl(faunaFuer(ctx.welt, s.gebiet), ...t, 'fauna') : null
    const did = `q.${id}.ding`, typ = 'standard'
    const v = {
      id, titel: `${ding[0].toUpperCase() + ding.slice(1)}`, halle: n.halle.id, art: 'bergung', stufe: s.stufe, typ, rahmen: 'bergung',
      schritte: [
        { id: 'fundort', frage: 'ORT', ort: ort.id, name: ort.name, text: `Bei ${ort.name} suchen` },
        { id: 'heim', frage: 'SACHE', sache: did, sichtbar: false, text: `${ding[0].toUpperCase() + ding.slice(1)} an die Gilde bringen` }
      ],
      buehne: [{ nach: 'fundort', fakt: `Bei ${ort.name} liegt ${ding}${waechter ? `; ${waechter.name} haben sich dort eingenistet` : ''}.`, zeigt: ['heim'],
        schafft: [{ t: 'ding', id: did, name: ding, halter: ort.id },
          ...(waechter ? [{ t: 'wesen', id: `q.${id}.waechter`, name: waechter.name, familie: waechter.anker, gebiet: s.gebiet.id, stufe: s.stufe, rolle: 'gegner' }] : [])] }],
      wege: [{ id: 'voll', name: 'Geborgen', braucht: ['fundort', 'heim'], gold: goldFuer(s.stufe, 0.4), xp: xpFuer(s.stufe, typ) }]
    }
    return karte(v, { gebiet: s.gebiet.id, ort: ort.name, kampf: false, fingerabdruck: `bergung:${s.gebiet.id}`,
      aushang: `${ding[0].toUpperCase() + ding.slice(1)} ist bei ${ort.name} in ${s.gebiet.name} liegen geblieben. Abzugeben am Schalter.` })
  }
}

// ---------------------------------------------------------------- Bibliothek (Abenteuermodule)
export function fassungFuer(kampagne, meta) {
  return meta.fassungen?.length ? meta.fassungen[hash(kampagne.saat, 'fassung', meta.id) % meta.fassungen.length] : undefined
}
function erledigtMit(s, id) { const q = s.vertraege[id]; return q?.status === 'erledigt' ? q.ergebnis.stufe : null }
function bedingungOk(s, vor) {
  if (!vor) return true
  if (vor.vertrag) { const e = erledigtMit(s, vor.vertrag); return !!e && (!vor.weg || [].concat(vor.weg).includes(e)) }
  if (vor.lage) return lageStufe(s, vor.lage) === (vor.stufe ?? 1)
  return true
}
/** Folgeabenteuer: Nennt ein anderes Modul dieses in `folgt`, erscheint es erst, wenn eine dieser Bedingungen erfüllt ist. */
function freigeschaltet(s, m, bib) {
  const oeffner = bib.flatMap(o => (o.meta.folgt ?? []).filter(f => f.oeffnet === m.meta.id).map(f => ({ von: o.meta.id, wenn: f.wenn })))
  return !oeffner.length || oeffner.some(o => bedingungOk(s, { vertrag: o.von, weg: o.wenn?.weg }))
}
const hatOeffner = (m, bib) => bib.some(o => (o.meta.folgt ?? []).some(f => f.oeffnet === m.meta.id))
const istEinstiegsmodul = m => m.meta.art === 'einstieg' || !!m.meta.einstieg
/** Einmalstätten aus Modulen (`export const staette`). Im Brett entstehen sie mit ihrem Aushang (modulVertrag → `staetten`);
 *  staettenAus legt sie für isolierte Prüfungen (Autopilot, Modultests) vorab an – immer als Einmalstätte. */
const alsEinmal = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, einmal: true }]))
export const staettenAus = (bib = []) => alsEinmal(Object.assign({}, ...bib.filter(m => typeof m.staette === 'function').map(m => m.staette())))

// ---------------------------------------------------------------- Planer
// Kampfaufträge neben einer Räumung: die Räumung selbst zählt nicht mit (Eigentümerwunsch: Räumung plus mindestens ein weiterer Kampf)
const KAMPF = v => v.rahmen !== 'raeumung' && (v.karte?.kampf ?? false)

/**
 * Plant das Brett einer Halle für einen Tag. Liefert die neuen Aushänge (als Kern-Ereignisse) und die Ansicht.
 * `s` ist der gefaltete Kernzustand der Kampagne (alles Bisherige steht im Ereignislog: revisionsfest, kein Zusatzspeicher).
 */
export function planeBrett({ welt, bib = [], kampagne, halle, tag, s, rang = 'F' }) {
  const n = nachbarschaft(welt, halle)
  const t0 = [kampagne.saat, halle, tag]
  const alle = Object.values(s.vertraege)
  const hier = alle.filter(q => q.halle === halle)
  const offen = hier.filter(q => q.status === 'gelistet' && !machbar(s, q))
  const abgenommen = brett(s, halle).abgenommen
  const ziel = [4, 5, 5, 5, 6][hash(...t0, 'n') % 5]
  const neu = []; const notizen = []
  const aktuell = () => [...offen, ...neu]
  const zaehl = f => aktuell().filter(f).length
  // Wiederholungssperre in der Engine (nicht im Prompt): derselbe Fingerabdruck nicht innerhalb von 6 Tagen und nicht, solange er hängt oder läuft
  const frisch = fp => !neu.some(q => q.karte?.fingerabdruck === fp) && !hier.some(q => q.karte?.fingerabdruck === fp
    && ((q.aushang?.tag ?? -99) > tag - 6 || q.status === 'aktiv' || (q.status === 'gelistet' && !machbar(s, q))))
  const band = (...t) => gewichtet(BAENDER[rang], b => b.gew, ...t)
  let platz = 0
  // Kern v2.2 (R31): Eine Vertrags-ID, die läuft oder erledigt ist, wird nie neu ausgehängt (schon_ausgehaengt).
  const vergeben = id => neu.some(q => q.id === id) || ['aktiv', 'erledigt'].includes(s.vertraege[id]?.status)
  const poste = (v, dauer, slot) => {
    if (!v || vergeben(v.id)) return false
    v.aushang = { tag, bisTag: tag + dauer - 1 }; v.karte = { ...(v.karte ?? {}), slot: slot ?? v.karte?.slot ?? 'F' }
    neu.push(v); return true
  }
  const verfuegbar = m => !s.vertraege[m.meta.id] && !neu.some(q => q.id === m.meta.id) && bedingungOk(s, m.meta.voraussetzung) && freigeschaltet(s, m, bib)
  // Ein Modul hängt mit seinem Gegenstück (Entscheidungspaar) oder Paarvertrag zusammen aus: die Wahl ist am Brett sichtbar.
  // Ein Schlüssel (Ort, Person, Ding) hängt nie zweimal zugleich am Brett oder neben einem laufenden Vertrag (Red Team S1).
  // Entscheidungsschlüssel (lage:…) sind ausgenommen: Die beiden Seiten eines Paares hängen absichtlich zusammen aus.
  const belegt = v => (v.exklusiv ?? []).some(k => !k.startsWith('lage:') && [...aktuell(), ...alle.filter(q => q.status === 'aktiv')].some(q => q.id !== v.id && q.exklusiv?.includes(k)))
  const posteModul = (m, slot) => {
    const v0 = modulVertrag(m, kampagne, tag)
    if (belegt(v0)) { notizen.push(`${m.meta.titel}: wartet, ${v0.exklusiv.find(k => !k.startsWith('lage:'))} ist belegt`); return false }
    if (!poste(v0, m.meta.dauer ?? 4, slot)) return false
    const gegen = m.meta.lage?.gegenstueck && bib.find(o => o.meta.id === m.meta.lage.gegenstueck)
    // Das Gegenstück trägt das Kampfsiegel nur, wenn es selbst Kampf verlangt.
    if (gegen && verfuegbar(gegen)) poste(modulVertrag(gegen, kampagne, tag), gegen.meta.dauer ?? m.meta.dauer ?? 4, slot === 'K' && !gegen.meta.kampfPflicht ? 'F' : slot)
    const fabrik = m.meta.paar && Object.entries(m).find(([k, f]) => typeof f === 'function' && !['vertrag', 'staette'].includes(k))?.[1]
    if (fabrik) { const p = verschiebe(fabrik(fassungFuer(kampagne, m.meta)), tag); if (!s.vertraege[p.id] && !neu.some(q => q.id === p.id)) poste(paarVertrag(m, p), m.meta.dauer ?? 4, slot) }
    return true
  }
  const rahmen = (art, slot, extra = {}) => {
    for (let versuch = 0; versuch < (extra.ohneFrische ? 16 : 6); versuch++) {
      const t = [...t0, slot, platz, versuch]
      while (vergeben(`${art}.${halle.replace('town.', '')}.${tag}.${platz}`)) platz++   // freie ID, auch bei zweitem Lauf am selben Tag
      const id = `${art}.${halle.replace('town.', '')}.${tag}.${platz}`
      const v = RAHMEN[art]({ welt, n, id, t, rang, band: extra.band ?? band(...t, 'band'), titelAmBrett: new Set([...aktuell(), ...hier.filter(q => q.status === 'aktiv')].map(q => q.titel)), ...extra })
      if (v && art !== 'raeumung' && (v.stufe < RANG_STUFEN[rang][0] || v.stufe > RANG_STUFEN[rang][1])) continue   // nie außerhalb des Rangs
      const [fa, anker, gebiet] = v?.karte?.fingerabdruck?.split(':') ?? []
      if (v && (fa === 'jagd' || fa === 'kopfgeld') && geschont(s, anker, gebiet)) continue        // Schonung einer Lage
      if (v && (art === 'raeumung' || extra.ohneFrische || frisch(v.karte.fingerabdruck))) { platz++; return v }  // Räumung regelt allein raeumbar()
    }
    return null
  }

  // E · Einstieg: erstes Brett der Kampagne in dieser Halle, zusätzlich (ersetzt nichts, sperrt keine Population)
  if (!hier.length && rang === 'F') {
    const modul = bib.find(m => m.meta.halle === halle && istEinstiegsmodul(m) && verfuegbar(m))
    if (modul) posteModul(modul, 'E')
    else poste(rahmen('einstieg', 'E'), 5, 'E')
  }
  // R · Räumung nur, wenn räumbar: Rang passt, nicht versiegelt, in diesem Zyklus nicht geräumt, nicht vergeben, Fremde nicht zu weit
  const hatR = aktuell().some(q => q.rahmen === 'raeumung') || alle.some(q => q.status === 'aktiv' && q.rahmen === 'raeumung' && q.halle === halle)
  for (const e of n.ebenen.filter(e => e.rang === rang)) {
    const f = s.ebenen[e.ebene]
    const grund = e.versiegelt ? 'versiegelt' : !f ? 'unbekannt' : f.geraeumt ? `geräumt, erneuert sich an Tag ${erneuerungstag(s, e)}` : !raeumbar(f) ? 'andere Kompanien sind in dieser Instanz zu weit' : null
    const vergeben = alle.some(q => q.status === 'aktiv' && q.exklusiv?.includes(`ebene:${e.ebene}`))
    if (grund || vergeben) { notizen.push(`${e.name}: ${grund ?? 'bereits vergeben'}`); continue }
    if (!hatR) { poste(rahmen('raeumung', 'R', { e }), 3, 'R'); break }
  }
  // Folge · Eine Tat hat ein Folgeabenteuer freigeschaltet: Es hängt am nächsten Brett, höchstens eines je Brett (ENT-82).
  // Das ist Ursache und Wirkung, kein Mitleid (ENT-161): Ohne die Tat gibt es die Folge nie.
  const folgen = bib.filter(m => m.meta.halle === halle && m.meta.rang === rang && !istEinstiegsmodul(m) && hatOeffner(m, bib) && verfuegbar(m))
  if (folgen.length) { const m = wahl(folgen, ...t0, 'folge'); posteModul(m, m.meta.seltenheit !== 'gewoehnlich' ? 'S' : m.meta.kampfPflicht ? 'K' : 'F') }
  // S · Selten: nur aus dem Weltbestand, höchstens einer, ohne Mitleidsmechanik
  const rar = bib.filter(m => m.meta.halle === halle && ['selten', 'legende'].includes(m.meta.seltenheit) && m.meta.rang === rang
    && verfuegbar(m))
  if (rar.length && !aktuell().some(q => q.karte?.slot === 'S') && zufall(...t0, 'selten') < 0.2) {
    const m = wahl(rar, ...t0, 'welches'); posteModul(m, 'S')
  }
  // K · Kampf: mindestens einer, ohne Räumung mindestens zwei
  const kampfSoll = aktuell().some(q => q.rahmen === 'raeumung') ? 1 : 2
  const module = bib.filter(m => m.meta.halle === halle && m.meta.rang === rang && m.meta.seltenheit === 'gewoehnlich' && !istEinstiegsmodul(m)
    && verfuegbar(m))
  for (let i = 0; zaehl(KAMPF) < kampfSoll && i < 8; i++) {
    const kampfModul = module.filter(m => m.meta.kampfPflicht && verfuegbar(m))
    const m = kampfModul.length && zufall(...t0, 'kmod', i) < 0.35 ? wahl(kampfModul, ...t0, 'km', i) : null
    // Die Kampfgarantie geht vor Abwechslung: Ab dem fünften Versuch darf ein kürzlich gesehener Fingerabdruck wiederkommen.
    if (m) posteModul(m, 'K')
    else poste(rahmen(zufall(...t0, 'kart', i) < 0.7 ? 'jagd' : 'kopfgeld', 'K', { ohneFrische: i >= 4 }), 2 + (hash(...t0, 'kd', i) % 3), 'K')
  }
  // F · Frei: Module (Folgen dreifach gewichtet) und Rahmen bis zur Richtgröße
  for (let i = 0; aktuell().length < ziel && i < 10; i++) {
    const offenM = module.filter(m => verfuegbar(m))
    const pool = [...offenM.map(m => ({ m, gew: m.meta.voraussetzung ? 3 : 2 })),
      { r: 'jagd', gew: 2 }, { r: 'kopfgeld', gew: 1.2 }, { r: 'bergung', gew: 1 }, { r: 'geleit', gew: 0.7 }]
    const x = gewichtet(pool, p => p.gew, ...t0, 'frei', i)
    if (x.m) posteModul(x.m, 'F')
    else poste(rahmen(x.r, 'F'), 2 + (hash(...t0, 'fd', i) % 3), 'F')
  }
  // Spreizung: liegen alle Aushänge innerhalb von 4 Stufen, wird ein neuer Rahmenaushang aus einem anderen Band gezogen
  const stufen = aktuell().map(q => q.stufe)
  if (stufen.length >= 4 && Math.max(...stufen) - Math.min(...stufen) < 4) {
    const idx = neu.findIndex(q => q.rahmen === 'jagd' || q.rahmen === 'kopfgeld')
    if (idx >= 0) {
      const mitte = (Math.max(...stufen) + Math.min(...stufen)) / 2
      const anderes = BAENDER[rang].filter(b => mitte < b.von - 2 || mitte > b.bis + 2)
      const b = wahl(anderes, ...t0, 'spreiz')
      const ersatz = rahmen(neu[idx].rahmen, neu[idx].karte.slot, { band: b })
      if (ersatz) { ersatz.aushang = neu[idx].aushang; ersatz.karte.slot = neu[idx].karte.slot; neu[idx] = ersatz }
    }
  }
  return { halle: n.halle, tag, neu, offen, abgenommen, notizen, ereignisse: neu.map(v => ({ t: 'aushang', v })) }
}

function erneuerungstag(s, e) {
  const g = s.log.filter(x => x.t === 'ebene.geraeumt' && x.ebene === e.ebene).at(-1)
  const minute = g ? s.log.filter(x => x.t === 'zeit' && x.pos <= g.pos).at(-1)?.minute ?? 540 : 540
  return Math.floor(minute / 1440) + 1 + e.reset
}

/**
 * Module schreiben Zeitfenster (`bis`, `halten.bis`) in Minuten ab ihrem Aushangtag 1. Der Planer verschiebt sie auf den
 * tatsächlichen Aushangtag, sonst wäre ein Folgeabenteuer, das an Tag 9 aushängt, schon beim Aushang abgelaufen.
 */
export function verschiebe(v, tag = 1) {
  const d = (tag - 1) * 1440
  if (!d) return v
  return { ...v, schritte: v.schritte.map(st => ({ ...st, ...(st.bis != null ? { bis: st.bis + d } : {}),
    ...(st.halten ? { halten: { ...st.halten, ...(st.halten.bis != null ? { bis: st.halten.bis + d } : {}), ...(st.halten.ab != null ? { ab: st.halten.ab + d } : {}) } } : {}) })) }
}

export function modulVertrag(m, kampagne, tag = 1) {
  const v = verschiebe(m.vertrag(fassungFuer(kampagne, m.meta)), tag)
  // Einmalstätte entsteht mit dem Aushang (Kern: aushang.v.staetten), nicht ab Tag 1 (Red Teams S1/S3).
  const staetten = typeof m.staette === 'function' ? alsEinmal(m.staette()) : undefined
  return { ...v, ...(staetten ? { staetten } : {}), rahmen: 'modul', modul: m.meta.id, karte: { ort: (m.meta.orte?.find(o => o.id !== m.meta.halle) ?? m.meta.orte?.[0])?.name, gebiet: m.meta.gebiet, kampf: !!m.meta.kampfPflicht,
    fingerabdruck: `modul:${m.meta.id}`, aushang: m.meta.aushang, ohneEingreifen: m.meta.ohneEingreifen, seltenheit: m.meta.seltenheit } }
}

function paarVertrag(m, v) {
  return { ...v, rahmen: 'modul', modul: m.meta.id, karte: { ort: (m.meta.orte?.find(o => o.id !== m.meta.halle) ?? m.meta.orte?.[0])?.name, gebiet: m.meta.gebiet, kampf: true,
    fingerabdruck: `modul:${v.id}`, aushang: m.meta.paar.aushang ?? `${m.meta.paar.auftraggeber ?? 'Die Gilde'} zahlt für ${v.titel}.`, seltenheit: m.meta.seltenheit, paarVon: m.meta.id } }
}

/** Kartenansicht eines Aushangs für Brett und Bericht. */
export function kartenzeile(v) {
  const golds = v.wege.map(w => w.gold)
  return {
    id: v.id, titel: v.titel, art: v.art, slot: v.karte?.slot, stufe: v.stufe, gefahr: gefahrwort(v.stufe), typ: v.typ,
    xp: v.wege[0]?.xp, gold: golds.length > 1 ? `${Math.min(...golds)}–${Math.max(...golds)}` : `${golds[0]}`,
    wege: v.wege.length, teil: !!v.teil, ort: v.karte?.ort, bisTag: v.aushang?.bisTag, seltenheit: v.karte?.seltenheit ?? 'gewoehnlich',
    aushang: v.karte?.aushang, ohneEingreifen: v.karte?.ohneEingreifen
  }
}
