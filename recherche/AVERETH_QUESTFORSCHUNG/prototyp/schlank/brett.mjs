// Schlanker Brettplaner · isolierter Prototyp (keine Modellaufrufe). Eingang: Welt (.295-Daten), gefalteter Kernzustand,
// Kampagnensaat, Halle, Tag, Gildenrang. Keine Spielerstufe. Zufall = reine Funktion von Saat, Halle, Tag und Platz.
//
// Planerregeln P1–P4, jede ein Nutzerwunsch (research/00_USER_BRIEF.md §3, verein/SYNTHESE.md §3; in älteren Notizen R1–R4,
// R0–R4 sind dagegen Ringe = Abstand zur Halle):
//   P1 Erstes Brett der Kampagne: ein überschaubarer Kampf, Fenster ≤ 4, zuerst der schwächste Körper (HP, dann ATK),
//      dann der nächste Ring; Anzahl 1.
//   P2 Eine Räumung, wenn eine Etage in diesem Zyklus räumbar, erreichbar (Siegel) und nicht gebunden ist (machbar() des Kerns).
//   P3 Etwa fünf Aushänge (rules.json:559 board.size als Richtgröße; weniger, wenn die Daten nicht mehr hergeben).
//   P4 Angebotswechsel, Schalter (welt.regeln.wechsel, SYNTHESE §5 Nr. 2):
//      'tagesbrett' (Standard, Nullvariante wie das Produkt: jeden Tag ein neues Brett, Aushänge früherer Tage fallen,
//        postBoard guild.js:2243-2246 mit listedToday domain.js:920, boardNeed runtime.js:848-857) oder
//      'rollierend' (Aushang hängt einen Takt = reset_days_by_rank, Räumen/Stellen höchstens bis zur Erneuerung der Instanz).
//   „Mindestens ein weiterer Kampf“ folgt aus P3: Außer der einen Räumung füllen nur ERLEGEN und STELLEN das Brett.
//   „Nie Geräumtes oder Gebundenes“ prüft der Kern (machbar beim Aushängen, Anzeigen, Annehmen); der Planer fragt ihn nur.
// Keine Spreizungs-, Seltenheits-, Quoten- oder Wiederholungsregel: Levelvarianz und Abwechslung kommen aus den Daten
// (gemessen in statistik.mjs). Der Radius je Rang ist ein Datenparameter (welt.regeln.radius), keine Regel.
import { auftrag, wahlen } from './auftrag.mjs'
import { brett, machbar } from './kern.mjs'

export function hash(...teile) {
  let h = 0x811c9dc5
  for (const ch of teile.join('|')) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16
  return h >>> 0
}

export function planeBrett({ welt, s, saat, halle, tag, rang = 'F', wechsel = welt.regeln.wechsel?.wert ?? 'tagesbrett', radius }) {
  const takt = wechsel === 'rollierend' ? welt.regeln.takt_tage.wert[rang] : 1
  const offen = brett(s, halle).offen
  const z = (...t) => hash(saat, halle, tag, ...t)
  const neu = []
  const poste = wahl => {
    const v = auftrag(welt, wahl, { halle })
    if (!v || neu.some(x => x.ziel === v.ziel)) return false
    // E5: Ist die vorhergesagte Erneuerung überfällig, gilt der Zustand (Instanz läuft noch): hängt mindestens heute aus.
    // Tagesbrett: takt 1, jeder Aushang hängt nur heute (bisTag = tag).
    const f = s.etagen[wahl.etage], ende = wahl.etage ? Math.max(tag, (f?.seit ?? 1) + welt.dungeons[welt.etagen[wahl.etage].dungeon].reset_tage - 1) : Infinity
    Object.assign(v, { id: `${halle}:${tag}:${v.ziel}`, halle, aushang: { tag, bisTag: Math.min(tag + takt - 1, ende) } })
    if (machbar(s, v)) return false
    neu.push(v); return true
  }
  const alle = wahlen(welt, halle, rang, { radius })
  // P1
  if (rang === 'F' && !Object.keys(s.vertraege).length) {
    const leicht = alle.filter(w => w.art === 'ERLEGEN' && w.fenster[1] <= 4)
    const schluessel = w => [welt.anker[w.koerper]?.hp ?? Infinity, welt.anker[w.koerper]?.atk ?? Infinity, w.ring]
    const kleiner = (a, b) => { const x = schluessel(a), y = schluessel(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i]; return false }
    const best = leicht.reduce((m, w) => (!m || kleiner(w, m) ? w : m), null)
    const erste = leicht.filter(w => best && !kleiner(best, w))                       // gleicher Körperwert und Ring wie der beste
    if (erste.length) poste({ ...erste[z('start') % erste.length], anzahl: 1 })
  }
  // P2
  if (!offen.some(v => v.art === 'RAEUMEN')) {
    const r = alle.filter(w => w.art === 'RAEUMEN'), h = z('raeumung')
    for (let i = 0; i < r.length && !poste(r[(h + i) % r.length]); i++);
  }
  // P3
  const rest = alle.filter(w => w.art !== 'RAEUMEN')
  for (let platz = 0; offen.length + neu.length < welt.regeln.brett_groesse.wert && rest.length; platz++)
    poste(rest.splice(z('platz', platz) % rest.length, 1)[0])
  return { neu, ereignisse: neu.map(v => ({ t: 'aushang', v })), anlaufstellen: welt.hallen.find(h => h.id === halle).anlaufstellen }
}
