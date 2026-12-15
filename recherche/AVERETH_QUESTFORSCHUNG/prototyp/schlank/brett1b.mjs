// Brett 1b · schlankes Brett (schlank/brett.mjs, unverändert) plus Abenteuerplatz (schlank/abenteuerplatz.mjs). Isolierter Prototyp.
//
// Ablauf je Halle und Tag:
//   1. planeBrett() aus brett.mjs plant das 1a-Brett (Startauftrag, Räumung, Auffüllen bis etwa 5).
//   2. Hängt in dieser Halle schon ein Abenteuer, weicht ein heute neu geplanter Jagdplatz (der Platz ist belegt).
//      Aushangdauer wie brett.mjs P4 (welt.regeln.wechsel): Tagesbrett 1 Tag, rollierend ein Takt.
//   3. Sonst ersetzt höchstens ein heute neu geplanter Jagdplatz (ERLEGEN, nie der Startauftrag) das gewählte Abenteuer,
//      wenn danach noch mindestens ein weiterer Kampf (ERLEGEN oder STELLEN) am Brett bleibt. Passt kein Inhalt, bleibt der Kampf.
// Keine Quote, keine Frische- oder Seltenheitsregel. Stufe '1a' liefert genau das Brett von brett.mjs.
// Ereignisse: 1a-Aushänge wie brett.mjs ({t:'aushang', v}); das Abenteuer als {t:'abenteuer.aushang', v}. falte1b() trennt beides:
// Der schlanke Kern (kern.mjs) faltet nur seine Ereignisse, das Abenteuerbuch (abenteuerplatz.mjs falteBuch) nur abenteuer.*.
import { planeBrett } from './brett.mjs'
import { falte, brett } from './kern.mjs'
import { falteBuch, haengt, waehleAbenteuer, STANDARD } from './abenteuerplatz.mjs'

export const istAbenteuerEreignis = e => typeof e.t === 'string' && e.t.startsWith('abenteuer.')
/** Ein Log, zwei Faltungen. Swipe, Edit und Reload wirken auf das gemeinsame Log (kern.mjs wische/bearbeite/neuLaden). */
export function falte1b(log, welt) {
  return { s: falte(log.filter(e => !istAbenteuerEreignis(e)), welt), buch: falteBuch(log) }
}

/** Plant das Brett 1b. `vor` = Ergebnis von vorbereiten() (Bibliothek, Atlas, Analysen, Verankerung). */
export function planeBrett1b({ welt, s, buch, saat, halle, tag, rang = 'F', stufe = '1b', vor, opt = STANDARD, wechsel = welt.regeln.wechsel?.wert ?? 'tagesbrett', radius }) {
  const basis = planeBrett({ welt, s, saat, halle, tag, rang, wechsel, radius })
  const ergebnis = (neu, abenteuer, verdraengt, grund) => ({
    neu, abenteuer, verdraengt, grund, basis: basis.neu.map(v => v.id), anlaufstellen: basis.anlaufstellen,
    ereignisse: [...neu.map(v => ({ t: 'aushang', v })), ...(abenteuer ? [{ t: 'abenteuer.aushang', v: abenteuer }] : [])]
  })
  if (stufe === '1a' || !vor) return ergebnis(basis.neu, null, null, 'stufe_1a')
  const start = rang === 'F' && !Object.keys(s.vertraege).length ? basis.neu[0]?.id : null       // P1 bleibt unberührt
  const offen = brett(s, halle).offen
  const jagden = basis.neu.filter(v => v.art === 'ERLEGEN' && v.id !== start)
  const kaempfe = [...offen, ...basis.neu].filter(v => v.art !== 'RAEUMEN').length                // ERLEGEN und STELLEN
  const opfer = jagden.length && kaempfe >= 2 ? jagden.at(-1) : null                                // danach bleibt ≥ 1 weiterer Kampf
  const rest = opfer ? basis.neu.filter(v => v !== opfer) : basis.neu
  // Variante opt.auffuellen (Standard aus): Gibt das 1a-Brett weniger als die Richtgröße her, kommt das Abenteuer als
  // zusätzlicher Platz dazu, statt einen Kampf zu verdrängen (P3 „weniger, wenn die Daten nicht mehr hergeben“).
  const luecke = !!opt.auffuellen && offen.length + basis.neu.length < welt.regeln.brett_groesse.wert
  if (haengt(buch, halle, tag).length) return luecke || !opfer ? ergebnis(basis.neu, null, null, 'platz_belegt_ohne_verdraengung') : ergebnis(rest, null, opfer.id, 'platz_belegt')
  if (!opfer && !luecke) return ergebnis(basis.neu, null, null, jagden.length ? 'sonst_kein_kampf' : 'kein_jagdplatz_neu')
  // Bindung je Art als Anzeigeregel (SYNTHESE §5.3): Ein Kopfgeld nimmt keine Art, die am Brett schon als Jagd hängt.
  const bleibt = luecke ? basis.neu : rest
  const arten = new Set([...offen, ...bleibt].filter(v => v.art === 'ERLEGEN').map(v => v.wesen.art))
  const a = waehleAbenteuer({ welt, atlas: vor.atlas, bib: vor.bib, analysen: vor.analysen, verankert: vor.verankert, halle, tag, rang, stufe, saat, buch, opt, ausschluss: { arten }, wechsel })
  if (!a) return ergebnis(basis.neu, null, null, 'kein_inhalt')
  return luecke ? ergebnis(basis.neu, a, null, 'aufgefuellt') : ergebnis(rest, a, opfer.id, 'ersetzt')
}

/** Offenes Brett einer Halle: 1a-Aushänge des Kerns plus hängende Abenteuer (abgeleitet, nie gespeichert). */
export function brett1b(s, buch, halle, tag) {
  return { offen: brett(s, halle).offen, abenteuer: haengt(buch, halle, tag) }
}
