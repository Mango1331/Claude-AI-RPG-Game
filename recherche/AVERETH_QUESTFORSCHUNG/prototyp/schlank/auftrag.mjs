// Schlanker Auftrag · leitet aus einer minimalen Wahl einen vollständigen Auftrag ab (isolierter Prototyp, keine Modellaufrufe).
// Daten: data/welt295.json (aus Produkt .295 c7958ede, tools/welt295.mjs). Jede Ableitung nennt ihre Quelle.
//
// Bausteine (die Wahl ist alles, was Planer, Modell oder Autor festlegen):
//   ERLEGEN {population: '<teilgebiet>#<art>', anzahl?}   n Tiere der Familie dieser Art in ihrer Landschaft (zählt wie das
//                                                          Produkt: huntWhyNot guild.js:368-397, huntAllocation :428-460)
//   RAEUMEN {etage: '<dungeon>#<n>'}                       eine Etage in einer Instanz räumen
//   STELLEN {etage: '<dungeon>#<n>'}                       den Kopfplatz (benannte Sonderrolle) einer Etage lösen
// Kreativ bleiben Titel, Auftraggeber und Anlass (kreativ: null). Keine Mechanik hängt an diesen Feldern.
// bedingung.text ist Spielertext (ohne Codeverweise); die Quellen stehen hier in den Kommentaren.

const BAND = { F: 'F', E: 'E' }
const rangVon = (welt, L) => Object.entries(welt.regeln.rang_stufen.wert).find(([, [a, b]]) => L >= a && L <= b)?.[0] ?? null
const r5 = x => Math.round(x / 5) * 5

/** Quest-XP wie progression.js:79-82 questXp: roundHalfUp(L × 15 × Typfaktor) × 5 (rules.json:437, :451-457). */
export function xp(welt, L, qtype = 'standard') {
  const x = welt.regeln.xp.wert
  return Math.floor(L * x.je_stufe * (x.typ[qtype] ?? x.typ.standard) + 0.5) * x.faktor
}
/** Lohn aus den Richtwerten (rules.json:545 F, :538 E, Prosa per tools/welt295.mjs als Zahlen): Band des Questlevels,
 *  darin linear nach `anteil` 0…1 („Consider actual quantity, elite/boss risk“, rules.json:545), auf 5 gerundet. */
export function lohn(welt, L, anteil) {
  const b = welt.regeln.lohn.wert[BAND[rangVon(welt, L)]]?.find(x => L >= x.von && L <= x.bis)
  return b ? r5(b.gold[0] + (b.gold[1] - b.gold[0]) * Math.min(1, Math.max(0, anteil))) : null
}
/** „1 Halt“, sonst „n Halte“ (Spielertext). */
export const halte = n => `${n} ${n === 1 ? 'Halt' : 'Halte'}`
/** Lage relativ zur Halle (Ring und Weg aus welt295 hallen[].umgebung/.etagen, Ringe wie verein/probe_welt.mjs; R3+ über eine Vorlandschaft). */
function lage(welt, halle, liste, key, feld) {
  const u = welt.hallen.find(h => h.id === halle)?.[liste].find(x => x[feld] === key)
  return u ? { ring: u.ring, ...(u.via ? { weg: `${u.ueber ? `über ${u.ueber}, ` : ''}${u.via} bis ${u.bis}, ${halte(u.halte)}` } : u.strasse ? { weg: `${u.strasse}, ${halte(u.halte)}` } : {}) } : { ring: null }
}
/** Liegt über dieser Etage eine versiegelte (living.js sealRefusal :847-859)? Dann der Schlüssel der Etage darüber. */
export function siegelVon(welt, key) {
  const e = welt.etagen[key], oben = e && `${e.dungeon}#${e.n - 1}`
  return e && e.n > 1 && welt.etagen[oben]?.versiegelt_nach_unten ? oben : null
}
const siegelText = (welt, oben) => oben ? ` Erst ${welt.etagen[oben].name}: Der Weg nach unten ist versiegelt, bis diese Ebene in derselben Instanz geräumt ist (nach jeder Erneuerung neu).` : ''
/** Arten derselben Familie und desselben Körpers in einer Landschaft (was eine Jagd dort außer der Art selbst zählt). */
export function verwandte(welt, landschaft, familie, koerper, ohne) {
  const out = new Set()
  for (const g of Object.values(welt.gebiete)) if (g.landschaft === landschaft)
    for (const p of g.populationen) if (p.familie === familie && p.anker === koerper && p.art !== ohne) out.add(p.art)
  return [...out].sort()
}

export function auftrag(welt, wahl, { halle } = {}) {
  const art = wahl?.art
  if (art === 'ERLEGEN') {
    const [gid, artName] = String(wahl.population ?? '').split('#')
    const g = welt.gebiete[gid], p = g?.populationen.find(x => x.art === artName)
    if (!p) return null
    const gmax = p.gruppe[1]
    // Anzahl: gewählt (ganze Zahl ≥ 1, höchstens eine volle Gruppe), sonst eine typische Begegnung = gerundetes Mittel von
    // huntGroupSize (quarry.js:108-113, gemessen in welt295 regeln.gruppe_mittel). Eine Suche findet genau eine Gruppe.
    const anzahl = Number.isInteger(wahl.anzahl) && wahl.anzahl >= 1 ? Math.min(wahl.anzahl, gmax) : Math.max(1, Math.round(welt.regeln.gruppe_mittel.wert[gmax]))
    // Questlevel = Fensteruntergrenze: so wie clearReference (living.js:1151-1157) die Untergrenze nimmt und huntWhyNot
    // (guild.js:386-388) jedes Mitglied ab levels[0] zählt. Nie die Spielerstufe.
    const L = p.fenster[0]
    const auch = verwandte(welt, g.landschaft, p.familie, p.anker, p.art)
    return {
      // Bindung je Art (Anzeigeregel, SYNTHESE §5 Nr. 3): keine Art hängt zweimal. Gezählt wird wie im Produkt (unten);
      // zwei Aushänge derselben Familie bleiben möglich, ein Ende zählt dann für höchstens einen Vertrag (kern.mjs).
      art, ziel: `art:${artName}`, rang: rangVon(welt, L), wahl: { art, population: `${gid}#${artName}`, anzahl },
      ort: { atlas: gid, name: g.name, landschaft: g.landschaft_name, landschaft_id: g.landschaft, ...lage(welt, halle, 'umgebung', gid, 'gebiet') },
      wesen: { art: p.art, koerper: p.anker, familie: p.familie, fenster: p.fenster, gruppe: p.gruppe, spur: p.spur }, gefahr: g.gefahr,   // habitats.js:149-163, Atlas risk
      anzahl, stufe: L, qtype: 'standard', xp: xp(welt, L), lohn: lohn(welt, L, gmax > 1 ? (anzahl - 1) / (gmax - 1) : 0),
      // Dauer: Aushang hängt bis zum Angebotswechsel (brett.mjs); nach der Annahme ohne Frist wie das Produkt (guild.js:2157 schedule null)
      dauer: { aushang: 'bis zum Angebotswechsel', nach_annahme: 'ohne Frist' },
      // Zählung wie huntWhyNot (guild.js:368-397): Familie (sameFamily domain.js:877-880: Kopfwort + gleicher Körper),
      // Region = Landschaft des Teilgebiets (huntRegion :351-353; kein Dungeon), ab der Fensteruntergrenze (:386-388), adult,
      // Engine-Kampfende (:374-378), eigener Kampf (:379, :392), nach der Annahme (:370, :393); Allokation :428-460
      bedingung: { zaehlt: 'kill', familie: p.familie, koerper: p.anker, art: p.art, landschaft: g.landschaft, gebiet: gid, ab: L, alter: 'adult',
        von: 'pc', wie: 'getoetet', anzahl,
        text: `${anzahl} × ${p.art}${auch.length ? ` oder Artverwandte (${auch.join(', ')})` : ''} ab Stufe ${L}, irgendwo in ${g.landschaft_name} außerhalb von Dungeons (gesichtet bei ${g.name}). Es zählt jedes Tier, das er nach der Annahme im Kampf selbst tötet; Geflohene, fremde Beute und Funde zählen nicht, kein Tier zählt für zwei Verträge.` },
      markierung: { atlas: gid },                                                       // ui/stage/world/projection.js:101-102: Ort mit atlas bindet exakt (setzt Ortszeile voraus, Lücke L1)
      kreativ: { titel: null, auftraggeber: null, anlass: null }, vorlage: `${p.art} in ${g.landschaft_name}`
    }
  }
  if (art === 'RAEUMEN' || art === 'STELLEN') {
    const e = welt.etagen[wahl.etage], d = e && welt.dungeons[e.dungeon]
    if (!e || (art === 'STELLEN' && !e.sonderrolle)) return null
    const ort = { atlas: e.dungeon, name: e.name, gebiet: d.gebiet, ...lage(welt, halle, 'etagen', wahl.etage, 'etage') }
    const takt = `erneuert sich alle ${d.reset_tage} Tage`                               // establishEvents living.js:224 (reset_min)
    const dauer = { aushang: 'bis zum Angebotswechsel, höchstens bis zur Erneuerung der Instanz', nach_annahme: 'ohne Frist, jede Instanz zählt' }
    const siegel = siegelVon(welt, wahl.etage)                                          // sealRefusal living.js:847-859, Kompanien :1028
    if (art === 'RAEUMEN') {
      const L = e.referenz.level                                                        // clearReference living.js:1151-1157
      return {
        art, ziel: `etage:${wahl.etage}`, rang: e.rang, ort,
        wesen: { besetzung: e.plaetze.map(p => ({ platz: p.id, rolle: p.rolle, name: p.name, arten: [...new Set(p.arten.flat())], anzahl: p.anzahl })), fenster: e.fenster, spur: d.tor },
        gefahr: `Rang ${e.rang}, ${e.plaetze.length} Begegnungen, ${takt}`,
        anzahl: e.plaetze.length, dauer, stufe: L, qtype: e.referenz.qtype, xp: xp(welt, L, e.referenz.qtype), lohn: lohn(welt, L, 1),   // ganze Etage: Bandende
        // Gutschrift wie clearEvents living.js:1072-1075 (Kopf oder Hälfte), erste Räumung je Instanz (:267, :271), Fremdräumung clearDone :1167-1178
        bedingung: { zaehlt: 'raeumung', etage: wahl.etage, von: 'pc', ...(siegel ? { siegel } : {}),
          text: `${e.name} räumen: alle ${e.plaetze.length} Begegnungen einer Instanz gelöst. Er bekommt die Räumung, wenn er den Kopf (${e.sonderrolle?.name ?? 'Kopf'}) oder mindestens die Hälfte der Begegnungen selbst löst; nur die erste Räumung einer Instanz zählt. Räumt eine Kompanie zuerst, gilt der Vertrag für die nächste Instanz.${siegelText(welt, siegel)}` },
        markierung: { atlas: e.dungeon }, kreativ: { titel: null, auftraggeber: null, anlass: null }, vorlage: e.name, wahl: { art, etage: wahl.etage }
      }
    }
    const k = e.sonderrolle, kp = e.plaetze.find(p => p.id === k.platz)
    // STELLEN: Questlevel = Untergrenze des Rollenfensters (spansFor living.js:91-101, wie clearReference für die Etage)
    return {
      art, ziel: `etage:${wahl.etage}`, rang: e.rang, ort,
      wesen: { name: k.name, rolle: k.rolle, art: k.art, fenster: e.fenster[k.rolle], gruppe: kp.anzahl, begleiter: [...new Set(kp.arten.flat())], spur: d.tor },
      gefahr: `${k.rolle === 'boss' ? 'Boss' : 'Wache'} der Etage, Rang ${e.rang}, ${takt}`,
      anzahl: 1, dauer, stufe: k.level, qtype: 'standard', xp: xp(welt, k.level), lohn: lohn(welt, k.level, 0.5),   // halbes Band: Kopf ohne Etage
      // gelöst = DONE des Produkts (living.js:317: tot, vertrieben, ergeben)
      bedingung: { zaehlt: 'kopf', etage: wahl.etage, platz: k.platz, von: 'pc', ...(siegel ? { siegel } : {}),
        text: `${k.name} (${k.art}) auf ${e.name} gestellt: getötet, vertrieben oder ergeben, von ihm nach der Annahme, in einer Instanz. Nimmt eine Kompanie den Kopf zuerst, gilt der Vertrag für die nächste Instanz.${siegelText(welt, siegel)}` },
      markierung: { atlas: e.dungeon }, kreativ: { titel: null, auftraggeber: null, anlass: null }, vorlage: `${k.name} in ${e.name}`, wahl: { art, etage: wahl.etage }
    }
  }
  return null
}

/** Alle Wahlmöglichkeiten einer Halle im Rang: Populationen und Etagen bis zum Radius des Rangs (Datenparameter
 *  welt.regeln.radius, Standard R≤2; E6: Ringe bis R4 liegen in welt295 hallen[]). Keine Regel, nur Datenumfang. */
export function wahlen(welt, halle, rang, { radius } = {}) {
  const h = welt.hallen.find(x => x.id === halle), out = [], r = radius ?? welt.regeln.radius?.wert?.[rang] ?? 2
  for (const u of h.umgebung) if (u.ring <= r) for (const p of welt.gebiete[u.gebiet].populationen)
    if (rangVon(welt, p.fenster[0]) === rang) out.push({ art: 'ERLEGEN', population: `${u.gebiet}#${p.art}`, ring: u.ring, fenster: p.fenster, koerper: p.anker })
  for (const x of h.etagen) if (x.ring <= r && welt.etagen[x.etage].rang === rang)
    out.push({ art: 'RAEUMEN', etage: x.etage, ring: x.ring }, { art: 'STELLEN', etage: x.etage, ring: x.ring })
  return out
}
