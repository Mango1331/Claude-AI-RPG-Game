// Erfüllungskern v2.2 · isolierter Forschungsprototyp (kein Produktcode, keine Produktabhängigkeit, keine Modellaufrufe).
//
// Modell wie im Produkt (host.js foldChat, revisions.js), stark vereinfacht:
// - Ein Chat besteht aus Nachrichten mit Varianten (Swipes); eine Variante ist ausgewählt.
// - BEFEHLSPHASE (Spielernachricht): Engine-Entscheidungen des Zuges – Reise, Kampfausgang, Nehmen/Geben,
//   Annahme, Wahl, Abgabe, Bühnenauftritte. Swipe/Regenerate der Antwort verwenden sie unverändert weiter.
// - ANTWORTPHASE (Antwortvariante): nur, was die Engine aus der Prosa liest (Extractor): erzählte Reise (nur Anzeige),
//   erzählte Nebenfiguren, Behauptungen. Sie bewegt keine Mechanik und verschwindet mit dem Swipe.
// - Zustand wird bei jedem Lesen vollständig aus dem aktiven Zweig gefaltet. Edit kappt den späteren Verlauf.
// - Auftragsfortschritt wird nie gespeichert, sondern aus Ereignissen gelesen (Einrasten in Ereignisreihenfolge).
//
// Vier Prüffragen sind die einzigen Stellen, an denen ein Auftrag Fortschritt erkennt:
//   ORT      – war Alaric (mit wem / mit was / bis wann / wie lange) an einem Engine-Ort?
//   AUSGANG  – wie endete ein gebundener Gegner (einzeln, n aus einer Population, alle Felder einer Ebene)?
//   SACHE    – wer hält ein Engine-Ding mit fester ID (Alaric, die Gilde, ein Empfänger)?
//   WAHL     – welche vorab benannte Option hat der Spieler als Befehl gewählt?
// Dieselben Fragen dienen als TABU eines Weges (z. B. „kein Luchs getötet“). Dazu das Bühnengesetz: Was zählt, bringt die Engine in der Befehlsphase mit fester ID auf die Bühne.
//
// Leitsatz v2.2: Mechanik kommt nur aus Engine-Zustand; Erzählerbehauptungen umgehen nie geschützte Mechanik.
// Stand v2.2 (Regeln R18–R31, FORMAT §3/§4): Nur Engine-Ankünfte zählen; Bühnenwesen haben einen Engine-Ort, Handlungen an ihnen
// verlangen Anwesenheit; jede Übergabe prüft Geber und Empfänger; ein wirksamer Ausgang (ausgangVon, mit Wortbruch) gilt überall;
// Feld und Wesen sind in beide Richtungen gekoppelt; Posten, Ordnung, Aufdeckung, Bühne je Eintrag, SACHE als ununterbrochene
// Strecke, Ziel-Tabus im Weltzustand; Verträge und Swipe-Wahl werden geprüft.

// ---------------------------------------------------------------- Chat & Revisionen
export const chat = (welt = {}) => ({ welt, msgs: [] })

/** Spielerzug (Befehlsphase): Engine-Ereignisse anwenden, fällige Bühnenauftritte anhängen. */
export function spielzug(c, ereignisse = [], text = '') {
  // Befehle werden der Reihe nach entschieden; ein Auftritt folgt unmittelbar auf das Engine-Ereignis, das ihn auslöst.
  // Die Antwortphase löst nie etwas aus (R18), also gibt es zu Beginn eines Zuges nichts nachzuholen.
  const entwurf = []
  const nachziehen = () => {
    for (let schutz = 0; schutz < 8; schutz++) {
      const faellig = buehnenauftritte(faltenMit(c, entwurf))
      if (!faellig.length) return
      entwurf.push(...faellig)
    }
  }
  for (const e of ereignisse) { entwurf.push(e); nachziehen() }
  c.msgs.push({ rolle: 'spieler', swipes: [{ text, ereignisse: entwurf }], sel: 0 })
  return c.msgs.length - 1
}
/** Antwort des Erzählers (Antwortphase). `ereignisse` sind Extractor-Lesarten. */
export function antwort(c, ereignisse = [], text = '') {
  c.msgs.push({ rolle: 'antwort', swipes: [{ text, ereignisse }], sel: 0 }); return c.msgs.length - 1
}
/** Swipe/Regenerate: nur die letzte Nachricht, nur eine Antwort. */
export function wische(c, ereignisse = [], text = '') {
  const m = c.msgs.at(-1)
  if (m?.rolle !== 'antwort') throw new Error('Swipe nur auf der letzten Antwort')
  m.swipes.push({ text, ereignisse }); m.sel = m.swipes.length - 1
}
/** Swipe-Wahl: nur auf der letzten Antwort und nur ein vorhandener Index (R31), sonst bliebe der Chat unfaltbar. */
export function waehleSwipe(c, sel) {
  const m = c.msgs.at(-1)
  if (m?.rolle !== 'antwort') throw new Error('Swipe-Wahl nur auf der letzten Antwort')
  if (!Number.isInteger(sel) || sel < 0 || sel >= m.swipes.length) throw new Error(`Swipe ${sel} gibt es nicht`)
  m.sel = sel
}
/** Edit einer Spielernachricht: neue Befehle, die Engine entscheidet neu, der spätere Verlauf fällt weg. */
export function bearbeite(c, i, ereignisse, text = '') {
  if (c.msgs[i]?.rolle !== 'spieler') throw new Error('Edit nur auf Spielernachrichten')
  c.msgs.length = i
  return spielzug(c, ereignisse, text)
}
export const neuLaden = c => JSON.parse(JSON.stringify(c))

// ---------------------------------------------------------------- Falten
export const falten = c => faltenMit(c, null)
function faltenMit(c, entwurf) {
  const w = c.welt
  const s = {
    minute: w.minute ?? 9 * 60, hier: w.hier ?? 'halle.ashbridge', hallen: new Set(w.hallen ?? ['halle.ashbridge']),
    wesen: {}, dinge: {}, gefolge: new Set(), ebenen: structuredClone(w.ebenen ?? {}), vertraege: {},
    gold: w.gold ?? 0, xp: 0, log: [], behauptungen: [], perfBezahlt: new Set(), abgelehnt: [], auszahlungen: 0, ausgaben: [],
    // Abgabeort: 'netz' = jede Gildenhalle (wie das Produkt, commands.js quest.turn_in → hallOf) · 'aushang' = nur die aushängende Halle
    abgabeOrt: w.abgabe ?? 'netz'
  }
  s.start = { hier: s.hier, minute: s.minute }
  c.msgs.forEach((m, mi) => {
    const phase = m.rolle === 'spieler' ? 'befehl' : 'antwort'
    m.swipes[m.sel].ereignisse.forEach((e, ei) => anwenden(s, e, mi * 1000 + ei, phase))
  })
  if (entwurf) entwurf.forEach((e, ei) => anwenden(s, e, c.msgs.length * 1000 + ei, 'befehl'))
  return s
}

const tagVon = minute => Math.floor(minute / 1440) + 1
export const tag = s => tagVon(s.minute)
// Bühnen-IDs (`q.`) bringt nur die Engine auf die Bühne. Erzählte Figuren tragen auch keine Halter-, Orts-, Hallen-, Händler-
// oder Anker-ID: Sonst ginge ein Ding „an die Gilde“, ohne dass Alaric in einer Halle steht (R21).
const reserviert = id => typeof id === 'string' && id.startsWith('q.')
const RESERVIERT_ERZAEHLT = /^(pc|gilde|verloren)$|^(q|ort|town|halle|haendler|anker)\./
// In der Antwortphase erlaubt: erzählte Reise (nur Anzeige), erzählte Nebenfiguren, Behauptungen. Zeit bucht nur die Engine.
const ANTWORT_ERLAUBT = new Set(['reise', 'wesen', 'behauptung'])

/** Art eines Halters oder Empfängers. Sonderhalter und Orts-IDs gehen der Wesen-Abfrage vor (R21); Unbekanntes gilt als Ort. */
function halterArt(s, id) {
  if (id === 'pc' || id === 'gilde' || id === 'verloren') return id
  if (/^(haendler|anker)\./.test(id)) return 'handel'
  if (/^(ort|town|halle)\./.test(id)) return 'ort'
  return s.wesen[id] ? 'wesen' : s.dinge[id] ? 'ding' : 'ort'
}
/** R19: Bühnenwesen tragen den Ort ihres Auftritts, das Gefolge reist mit. Wesen ohne Ort (Population) bleiben ungeprüft. */
const vorOrt = (s, b) => b.ort == null || b.ort === s.hier
/** Darf Alaric an etwas heran, das bei `halter` liegt (Nehmen, Ablegen in einen Behälter)? null oder Ablehnungsgrund (R19/R20).
 *  Händler und Anker liegen in Siedlungen (die Engine prüft den Laden selbst), Behälter über ihren eigenen Halter. */
function zugriff(s, halter, tiefe = 0) {
  switch (halterArt(s, halter)) {
    case 'gilde': return s.hallen.has(s.hier) ? null : 'keine_halle'
    case 'ort': return s.hier === halter ? null : 'nicht_vor_ort'
    case 'wesen': { const b = s.wesen[halter]; return !vorOrt(s, b) ? 'nicht_vor_ort' : b.lebt && b.rolle === 'gegner' && !ausgangVon(b) ? 'geber_wehrt_sich' : null }
    case 'ding': return tiefe < 8 ? zugriff(s, s.dinge[halter].halter, tiefe + 1) : null
    default: return null
  }
}
/** Engine-Standort und Engine-Zeit an einer Ereignisposition (Anwesenheit bei Aufdeckung und Wachbeginn, R24/R26). */
const standortBei = (s, pos) => s.log.findLast(x => x.t === 'reise' && !x.erzaehlt && x.pos <= pos)?.nach ?? s.start.hier
const minuteBei = (s, pos) => s.log.findLast(x => x.t === 'zeit' && x.pos <= pos)?.minute ?? s.start.minute

function anwenden(s, e, pos, phase) {
  const ev = { ...e, pos, phase }
  const ablehnen = warum => { s.abgelehnt.push({ ...ev, warum }); return false }
  if (phase === 'antwort' && !ANTWORT_ERLAUBT.has(e.t)) return ablehnen('nur_befehlsphase')
  switch (e.t) {
    case 'zeit': if (e.minute < s.minute) return ablehnen('zeit_rueckwaerts'); s.minute = e.minute; break
    case 'reise':
      ev.minute = s.minute
      // Erzählte Reise (Antwortphase): nur für die Anzeige protokolliert. Sie bewegt die Engine nicht und zählt für keinen
      // Schritt (auch keinen einfachen Ort), kein Tabu und keinen Auftritt (R18).
      if (phase === 'antwort') { ev.erzaehlt = true; ev.mit = []; ev.traegt = []; break }
      if (e.nach === s.hier) return ablehnen('schon_dort')                  // R19: keine Ankunft am eigenen Standort
      ev.mit = [...s.gefolge].filter(id => s.wesen[id]?.lebt)              // Engine-Reise bucht die Mitreisenden (lebend bei Ankunft)
      ev.traegt = Object.values(s.dinge).filter(d => d.halter === 'pc').map(d => d.id)
      s.hier = e.nach
      for (const id of s.gefolge) s.wesen[id].ort = e.nach                  // das Gefolge reist mit
      break
    case 'wesen': {
      if (phase === 'antwort' && RESERVIERT_ERZAEHLT.test(e.id)) return ablehnen('reservierte_identitaet')
      const { t, auftritt, lebt, ende, tot, quelle, ausFeld, ergaenzt, ...angaben } = e
      if (phase === 'antwort') delete angaben.ort
      const b = s.wesen[e.id]
      // R23: Ein Auftritt ergänzt Name, Vorlage, Rolle und Ort eines aus einem Feld angelegten Wesens, ohne seinen Ausgang zu ändern.
      if (b?.ausFeld && !b.ergaenzt && phase === 'befehl') { Object.assign(b, angaben, { ergaenzt: true }); break }
      if (b) return ablehnen('id_vergeben')
      s.wesen[e.id] = { ...angaben, lebt: true, ende: null, quelle: phase === 'antwort' ? 'erzaehlt' : 'engine' }; break
    }
    case 'ende': {                                                       // Engine-Kampf/Kapitulation/Flucht
      const b = s.wesen[e.id]
      if (!b) return ablehnen('kein_engine_wesen')
      if (!b.lebt) return ablehnen('schon_tot')                            // R22: ein Toter meldet immer schon_tot
      if (e.von === 'pc' && !vorOrt(s, b)) return ablehnen('nicht_vor_ort')
      if (b.ende) {
        // Nachtod: Ein Tod nach einer Kapitulation (wie v2.1) oder nach Alarics eigenem Abzug durch Alaric bucht keinen zweiten
        // Ausgang, sondern den Tod mit Urheber; durch Alaric nach eigenem Wort ist das ein Wortbruch (ausgangVon, R22).
        // Wer vor anderen geflohen ist, ist fort (schon_beendet).
        const nachtod = e.wie === 'getoetet' && (b.ende.wie === 'ergeben' || (b.ende.wie === 'geflohen' && b.ende.von === 'pc' && e.von === 'pc'))
        if (nachtod) { sterben(s, b, e.von, pos); break }
        return ablehnen('schon_beendet')
      }
      b.ende = { wie: e.wie, von: e.von, pos }; if (e.wie === 'getoetet') sterben(s, b, e.von, pos)
      if (e.wie !== 'ergeben') s.gefolge.delete(e.id)
      koppleFeld(s, b, b.ende, pos, phase)
      break
    }
    case 'stirbt': {                                                     // Tod außerhalb eines Kampfausgangs; `von` nennt den Urheber
      const b = s.wesen[e.id]; if (!b) return ablehnen('kein_engine_wesen'); if (!b.lebt) return ablehnen('schon_tot')
      if (e.von === 'pc' && !vorOrt(s, b)) return ablehnen('nicht_vor_ort')
      sterben(s, b, e.von ?? null, pos)
      if (!b.ende) koppleFeld(s, b, { wie: 'getoetet', von: e.von ?? 'fremd' }, pos, phase)   // R23: stirbt koppelt wie ende
      break
    }
    case 'ding': {
      const d = s.dinge[e.id]
      if (!d) { s.dinge[e.id] = { ...e, seit: pos, verlauf: [] }; break }
      // R27: Ein Auftritt setzt ein vorhandenes Ding an den verlangten Halter (mit Verlaufseintrag); sonst ist die ID vergeben.
      const q = s.vertraege[e.auftritt]
      const vomAuftritt = q?.status === 'aktiv' && (q.buehne ?? []).some(b => (b.schafft ?? []).some(x => x.t === 'ding' && x.id === e.id && x.halter === e.halter))
      if (!vomAuftritt) return ablehnen('id_vergeben')
      if (d.halter === 'verloren') return ablehnen('endgueltig_verloren')
      d.verlauf.push({ von: d.halter, an: e.halter, pos, auftritt: q.id }); d.halter = e.halter; break
    }
    case 'gibt': {                                                       // Nehmen, Geben, Kaufen, Verkaufen, Verlieren
      const d = s.dinge[e.id]; if (!d) return ablehnen('kein_engine_ding')
      if (d.halter === 'verloren') return ablehnen('endgueltig_verloren')
      const an = e.an
      // Empfänger (R7, R20, R21): Schalter nur in einer Halle und aus der Hand; Ablegen nur vor Ort und aus der Hand; Tote nehmen nichts.
      switch (halterArt(s, an)) {
        case 'gilde': if (!s.hallen.has(s.hier)) return ablehnen('keine_halle'); if (d.halter !== 'pc') return ablehnen('nicht_in_der_hand'); break
        case 'ort': if (d.halter !== 'pc') return ablehnen('nicht_in_der_hand'); if (s.hier !== an) return ablehnen('nicht_vor_ort'); break
        case 'wesen': if (!s.wesen[an].lebt) return ablehnen('empfaenger_tot'); if (!vorOrt(s, s.wesen[an])) return ablehnen('nicht_vor_ort'); break
        case 'ding': { const z = zugriff(s, an); if (z) return ablehnen(z); break }
      }
      // Geber (R19, R20): Was an einem Ort, bei einem Wesen oder am Schalter liegt, nimmt nur, wer dort steht; ein lebender,
      // unbezwungener Gegner gibt nichts her. Verlieren ist keine Übergabe.
      const z = an === 'verloren' ? null : zugriff(s, d.halter)
      if (z) return ablehnen(z)
      d.verlauf.push({ von: d.halter, an, pos }); d.halter = an; break
    }
    case 'folgt': {
      const b = s.wesen[e.id]
      if (!b?.lebt) return ablehnen('nicht_da')
      if (!vorOrt(s, b)) return ablehnen('nicht_vor_ort')                  // R19: mitnehmen oder zurücklassen nur am selben Ort
      if (e.an) { s.gefolge.add(e.id); b.ort = s.hier } else s.gefolge.delete(e.id)
      break
    }
    case 'ebene.feld': {                                                 // Ein Feld (Gruppe) einer Ebene wird aufgelöst
      const f = s.ebenen[e.ebene]; if (!f) return ablehnen('keine_ebene')
      if (f.instanz !== e.instanz) return ablehnen('alte_instanz')
      if (f.geraeumt) return ablehnen('schon_geraeumt')
      if (f.fortschritt?.[e.feld]) return ablehnen('feld_schon_aufgeloest')
      const b = s.wesen[f.wesen?.[e.feld]]                                 // gekoppelte Anführerin: Alaric muss bei ihr stehen (R19)
      if (b && e.von === 'pc' && !vorOrt(s, b)) return ablehnen('nicht_vor_ort')
      feldAufloesen(s, e.ebene, f, e.feld, e.von, e.wie ?? 'getoetet', pos, phase)
      break
    }
    case 'ebene.erneuert': {
      const f = s.ebenen[e.ebene]; if (!f) return ablehnen('keine_ebene')
      if (f.einmal) return ablehnen('einmalstaette')                    // Einmalstätten kehren nie wieder
      f.instanz = e.instanz; f.geraeumt = null; f.fortschritt = {}; f.feldPos = {}; f.feldWie = {}; break
    }
    case 'aushang': {
      const fehler = vertragFehler(e.v); if (fehler) return ablehnen(`vertrag_ungueltig: ${fehler}`)
      const alt = s.vertraege[e.v.id]                                     // R31: kein Neuaushang über einem laufenden oder abgegebenen Vertrag
      if (alt?.status === 'aktiv' || alt?.status === 'erledigt') return ablehnen('schon_ausgehaengt')
      s.vertraege[e.v.id] = { ...structuredClone(e.v), status: 'gelistet', gezeigt: {}, auftritte: {}, wahlen: {}, gelistetAm: pos }
      // Einmalstätte entsteht mit ihrem Aushang (nicht ab Tag 1): Felder davor gibt es nicht (keine_ebene). Bestehende bleiben.
      for (const [id, st] of Object.entries(e.v.staetten ?? {})) {
        if (s.ebenen[id]) continue
        const f = s.ebenen[id] = { fortschritt: {}, feldPos: {}, feldWie: {}, geraeumt: null, ...structuredClone(st), einmal: true }
        // R23: Ist ein gekoppeltes Wesen schon beendet, übernimmt sein Feld dessen Ausgang (spätere Feldereignisse: feld_schon_aufgeloest).
        for (const [feld, wid] of Object.entries(f.wesen ?? {})) {
          const a = s.wesen[wid] && ausgangVon(s.wesen[wid])
          if (a && !f.geraeumt && !f.fortschritt[feld]) feldAufloesen(s, id, f, feld, a.von, a.wie, a.pos, phase)
        }
      }
      break
    }
    case 'annahme': {
      const q = s.vertraege[e.id]
      if (q?.status !== 'gelistet') return ablehnen('nicht_annehmbar')
      const warum = machbar(s, q); if (warum) return ablehnen(warum)
      q.status = 'aktiv'; q.angenommenAm = pos; break
    }
    case 'aufgabe': { const q = s.vertraege[e.id]; if (q?.status !== 'aktiv') return ablehnen('nicht_aktiv'); q.status = 'aufgegeben'; break }
    case 'buehne': {                                                     // R27: gemerkt je Bühneneintrag, nicht je Auslöser
      const q = s.vertraege[e.id]; if (!q) return ablehnen('auftritt_doppelt')
      const key = e.eintrag ?? eintraege(q).find(([, b]) => b.nach === e.nach)?.[0]
      if (key == null || q.auftritte[key]) return ablehnen('auftritt_doppelt')
      q.auftritte[key] = { pos, nach: e.nach, fakt: e.fakt }
      q.gezeigt[e.nach] ??= { pos, fakt: e.fakt }                         // Anzeige je Auslöser: der erste gezeigte Eintrag
      break
    }
    case 'wahl': {
      const q = s.vertraege[e.id]; const st = q?.schritte.find(x => x.id === e.schritt)
      if (!q || q.status !== 'aktiv' || st?.frage !== 'WAHL' || !st.optionen.includes(e.option)) return ablehnen('wahl_ungueltig')
      if (q.wahlen[e.schritt]) return ablehnen('schon_entschieden')
      // R26: Eine verdeckte Frage gibt es erst nach ihrer Aufdeckung (kein Preis); `nach` verlangt den erfüllten Vorschritt.
      if (aufgedeckt(q, st) === null || (st.nach && !auswerten(s, q).schritte[st.nach]?.erfuellt)) return ablehnen('wahl_noch_nicht_moeglich')
      // Preis einer Option (z. B. „zahlen“): die Engine bucht ihn mit der Wahl; ohne Guthaben gibt es die Wahl nicht.
      const preis = st.preis?.[e.option] ?? 0
      if (preis > s.gold) return ablehnen('kein_guthaben')
      if (preis) { s.gold -= preis; s.ausgaben.push({ id: q.id, schritt: e.schritt, option: e.option, gold: preis, pos }) }
      q.wahlen[e.schritt] = { option: e.option, pos, preis }; break
    }
    case 'behauptung': s.behauptungen.push(ev); break                    // Erzählte Erfüllung vergibt nie Mechanik
    case 'abgabe': abgabe(s, e.id, pos, e.teil); break
    default: return ablehnen('unbekanntes_ereignis')
  }
  s.log.push(ev)
}

function sterben(s, b, von, pos) { b.lebt = false; b.tot = { von: von ?? null, pos }; s.gefolge.delete(b.id) }

/** Feld einer Ebene auflösen ({von, wie, pos}); letzte Gruppe räumt die Ebene (Gutschrift wie clearEvents: Hälfte ODER Kopf). */
function feldAufloesen(s, ebeneId, f, feld, von, wie, pos, phase) {
  f.fortschritt = { ...f.fortschritt, [feld]: von }; f.feldPos = { ...f.feldPos, [feld]: pos }; f.feldWie = { ...f.feldWie, [feld]: wie }
  // Kopplung Feld → Bühnenwesen (Einmalstätte): Löst jemand das Feld der Anführerin auf, ist auch ihr Ausgang entschieden.
  // Ein Wesen, das schon tot oder beendet ist, ändert das nie (R23).
  const wid = f.wesen?.[feld]
  if (wid) {
    const b = s.wesen[wid]
    if (!b) s.wesen[wid] = { id: wid, name: feld, lebt: wie !== 'getoetet', ende: { wie, von, pos }, quelle: 'engine', ausFeld: ebeneId, ...(wie === 'getoetet' ? { tot: { von, pos } } : {}) }
    else if (b.lebt && !b.ende) { b.ende = { wie, von, pos }; if (wie === 'getoetet') sterben(s, b, von, pos); else if (wie !== 'ergeben') s.gefolge.delete(wid) }
  }
  if (Object.keys(f.fortschritt).length === f.felder.length) {
    const pc = f.felder.filter(x => f.fortschritt[x] === 'pc').length
    const gutschrift = pc * 2 >= f.felder.length || (f.kopf && f.fortschritt[f.kopf] === 'pc') ? 'pc' : 'fremd'
    f.geraeumt = { gutschrift, pos, instanz: f.instanz }
    s.log.push({ t: 'ebene.geraeumt', ebene: ebeneId, instanz: f.instanz, gutschrift, pos: pos + 0.5, phase })
  }
}
/** Kopplung Bühnenwesen → Feld: endet oder stirbt die Anführerin einer Einmalstätte, ist ihr Feld mit diesem Ausgang aufgelöst. */
function koppleFeld(s, b, a, pos, phase) {
  for (const [id, f] of Object.entries(s.ebenen)) for (const [feld, wid] of Object.entries(f.wesen ?? {}))
    if (wid === b.id && !f.geraeumt && !f.fortschritt?.[feld]) feldAufloesen(s, id, f, feld, a.von, a.wie, pos, phase)
}

// ---------------------------------------------------------------- Prüffragen
// Jede Prüfung liefert {erfuellt, at, warum, perf, unmoeglich}; `at` = Ereignisposition des Einrastens.
// Kontext: `ab` = untere Grenze (Annahme, bei geordneten Schritten der vorige Schritt, bei verdeckten ihre Aufdeckung),
// `tabu` = als Ausschluss gefragt, `anwesend` = Position, ab der Anwesenheit am Ort als Ankunft zählt (Aufdeckung, R26).
const WIE = { getoetet: 'getötet', geflohen: 'geflohen', ergeben: 'ergeben' }
const NACH_WORT = { ergeben: 'nach der Aufgabe getötet', geflohen: 'nach dem Abzug getötet' }
/** Wirksamer Ausgang, überall gleich (R22): Tod ohne vorigen Ausgang = getötet durch den Urheber (ohne Urheber: fremd).
 *  Tötet Alaric nach eigenem nicht tödlichem Ausgang (ergeben, geflohen), ist das ein Wortbruch: getötet ab Tatzeit. */
const ausgangVon = b => !b.ende ? (b.tot ? { wie: 'getoetet', von: b.tot.von ?? 'fremd', pos: b.tot.pos } : null)
  : b.ende.von === 'pc' && NACH_WORT[b.ende.wie] && b.tot?.von === 'pc' ? { wie: 'getoetet', von: 'pc', pos: b.tot.pos, wortbruch: true, nach: b.ende.wie } : b.ende
/** Ausgang eines Feldes: bei gekoppeltem Wesen dessen wirksamer Ausgang, sonst {von, wie, pos} des Feldes (R22, R23). */
function feldAusgang(s, f, feld) {
  if (!f.fortschritt?.[feld]) return null
  const b = s.wesen[f.wesen?.[feld]]
  return (b && ausgangVon(b)) || { von: f.fortschritt[feld], wie: f.feldWie?.[feld] ?? 'getoetet', pos: f.feldPos?.[feld] ?? -1 }
}

export const PRUEFUNG = {
  /** ORT: erste Engine-Ankunft am Ort nach `ab` – optional mit Person, mit Ding, bis zu einer Zeit, oder als Posten
   *  (`halten: {bis, ab?, schuetzling?}`). Erzählte Reisen zählen nie (R18). Bloße Ankunft zahlt nie allein. */
  ORT(s, q, k, { ab = q.angenommenAm, anwesend = null } = {}) {
    const reisen = s.log.filter(x => x.t === 'reise' && !x.erzaehlt)
    if (k.halten) return wache(s, q, k, reisen, ab)
    const person = k.mit && s.wesen[k.mit]
    const passt = x => x.nach === k.ort && ab != null && x.pos >= ab && (!k.mit || x.mit.includes(k.mit))
      && (!k.traegt || x.traegt.includes(k.traegt)) && (k.bis == null || x.minute <= k.bis)
    // R26: Steht Alaric bei der Aufdeckung schon am Ort, zählt seine Anwesenheit ab da als Ankunft (Geleit und Tragen verlangen eine Reise).
    const da = anwesend != null && !k.mit && !k.traegt && standortBei(s, anwesend) === k.ort && (k.bis == null || minuteBei(s, anwesend) <= k.bis)
    const ankunft = da ? { pos: anwesend } : reisen.find(passt)
    if (ankunft) return { erfuellt: true, at: ankunft.pos, perf: k.mit ? `geleit:${k.mit}` : undefined }
    if (k.bis != null && s.minute > k.bis) return { erfuellt: false, unmoeglich: true, warum: 'das Zeitfenster hat sich geschlossen' }   // R30: vor der Person
    if (k.mit && !person) return { erfuellt: false, warum: 'Person noch nicht gefunden' }
    if (person && !person.lebt) return { erfuellt: false, unmoeglich: true, warum: `${person.name} ist tot` }
    if (person) return { erfuellt: false, warum: s.gefolge.has(k.mit) ? `${person.name} reist mit` : `${person.name} folgt ihm nicht` }
    return { erfuellt: false, warum: `noch nicht erreicht: ${k.name ?? k.ort}` }
  },
  /** AUSGANG: einzeln (`ziel`), Population (`familie`,`gebiet`,`n`), Ebene (`ebene`) oder ein Feld einer Ebene
   *  (`ebene`,`feld` = Name oder '*', `von` = 'pc'|'fremd', `wie`). Nur Engine-Ausgänge zählen, immer der wirksame Ausgang.
   *  Ein Wortbruch erfüllt jedes Tabu mit 'getoetet', als Lohnschritt nur mit `wortbruch: true` (R22). */
  AUSGANG(s, q, k, { benutzt = new Set(), ab = q.angenommenAm, tabu = false } = {}) {
    const wie = k.wie ?? ['getoetet']
    const nach = pos => ab != null && pos >= ab           // gleiche Position: dasselbe Ereignis darf zwei Schritte tragen
    const zaehlt = a => k.wortbruch ? !!a.wortbruch : tabu || !a.wortbruch
    if (k.ziel) {
      const b = s.wesen[k.ziel]; if (!b) return { erfuellt: false, warum: 'Ziel noch nicht aufgetreten' }
      const a = ausgangVon(b)
      if (!a) return { erfuellt: false, warum: `${b.name} ist noch nicht bezwungen` }
      if (a.von !== 'pc') return { erfuellt: false, unmoeglich: true, warum: `${b.name} wurde von anderen bezwungen` }
      // R29: Als Tabu sieht ein Ziel den Weltzustand – wer es vor der Annahme tötete, hat den Weg schon verbaut.
      if (tabu) return wie.includes(a.wie) && zaehlt(a) ? { erfuellt: true, at: a.pos } : { erfuellt: false, warum: 'nicht verletzt' }
      if (q.angenommenAm == null || a.pos <= q.angenommenAm) return { erfuellt: false, unmoeglich: true, warum: 'vor der Annahme geschehen' }
      if (!wie.includes(a.wie) || !zaehlt(a)) return { erfuellt: false, unmoeglich: true,
        warum: a.wortbruch && !k.wortbruch ? `${b.name} wurde ${NACH_WORT[a.nach]}` : k.wortbruch ? 'kein Wortbruch' : `Ausgang „${WIE[a.wie]}“ erfüllt dieses Ziel nicht` }
      if (!nach(a.pos)) return { erfuellt: false, warum: 'vor dem vorigen Schritt geschehen' }
      return { erfuellt: true, at: a.pos, perf: `ausgang:${b.id}` }
    }
    if (k.ebene && k.feld) {
      const f = s.ebenen[k.ebene]; if (!f) return { erfuellt: false, warum: 'die Stätte gibt es noch nicht' }
      const von = k.von ?? 'pc'
      const trifft = a => a && (von === 'pc') === (a.von === 'pc') && (!k.wie || k.wie.includes(a.wie)) && zaehlt(a) && nach(a.pos)
      const treffer = (k.feld === '*' ? f.felder : [k.feld]).map(x => feldAusgang(s, f, x)).filter(trifft)
      if (treffer.length) return { erfuellt: true, at: Math.min(...treffer.map(a => a.pos)) }
      if (k.feld !== '*' && f.fortschritt?.[k.feld]) return { erfuellt: false, unmoeglich: true, warum: 'dieses Feld ist anders entschieden' }
      return { erfuellt: false, warum: 'noch offen' }
    }
    if (k.ebene) {
      const e = s.log.find(x => x.t === 'ebene.geraeumt' && x.ebene === k.ebene && x.gutschrift === 'pc' && nach(x.pos))
      if (e) return { erfuellt: true, at: e.pos, perf: `raeumung:${k.ebene}:${e.instanz}` }
      const f = s.ebenen[k.ebene]
      if (!f) return { erfuellt: false, warum: 'die Stätte gibt es noch nicht' }
      // Einmalstätte: Was geräumt ist, kehrt nie wieder – der Weg ist verbaut. Hat Alaric selbst zu früh geräumt, sagt der Grund das (R30).
      if (f.einmal && f.geraeumt?.gutschrift === 'pc') return { erfuellt: false, unmoeglich: true,
        warum: `von Alaric ${f.geraeumt.pos < (q.angenommenAm ?? Infinity) ? 'vor der Annahme' : 'vor dem vorigen Schritt'} geräumt; die Stätte kehrt nicht wieder` }
      if (f.einmal && (f.geraeumt || !raeumbar(f))) return { erfuellt: false, unmoeglich: true, warum: 'von anderen geräumt; die Stätte kehrt nicht wieder' }
      if (f.geraeumt) return { erfuellt: false, warum: 'in diesem Zyklus geräumt; nach der Erneuerung selbst räumen' }
      if (!raeumbar(f)) return { erfuellt: false, warum: 'andere sind in dieser Instanz zu weit; nach der Erneuerung selbst räumen' }
      return { erfuellt: false, warum: 'die Ebene steht noch' }
    }
    const treffer = Object.values(s.wesen).map(b => [b, ausgangVon(b)])
      .filter(([b, a]) => a && a.von === 'pc' && wie.includes(a.wie) && zaehlt(a) && b.familie === k.familie && b.gebiet === k.gebiet
        && b.quelle === 'engine' && !reserviert(b.id) && (b.stufe ?? 1) >= (k.minStufe ?? 1) && nach(a.pos) && !benutzt.has(b.id))
      .sort((x, y) => x[1].pos - y[1].pos).slice(0, k.n)
    treffer.forEach(([b]) => benutzt.add(b.id))
    return treffer.length >= k.n
      ? { erfuellt: true, at: treffer.at(-1)[1].pos, perf: treffer.map(([b]) => `ausgang:${b.id}`).join('+') }
      : { erfuellt: false, warum: `${treffer.length}/${k.n}` }
  },
  /** SACHE: Halter eines Engine-Dings mit fester ID (ein Zustand, kein Ereignis). Standard: Alaric oder die Gilde (Übergabe am
   *  Schalter, ENT-436). `an`: bestimmter Empfänger. `unberuehrt`: das Ding wurde nie bewegt (Siegel). Rückkauf bindet (ENT-440). */
  SACHE(s, q, k, { ab = q.angenommenAm } = {}) {
    const d = s.dinge[k.sache]; if (!d) return { erfuellt: false, warum: 'noch nicht gefunden' }
    if (k.unberuehrt) return d.verlauf.length ? { erfuellt: false, unmoeglich: true, warum: `${d.name} wurde bewegt` } : { erfuellt: true, at: Math.max(ab ?? 0, 0) }
    const ziel = k.an ? [k.an] : ['pc', 'gilde']
    if (ziel.includes(d.halter)) {
      // R28: Einrastpunkt = Beginn der ununterbrochenen Strecke bei gültigen Haltern; pc → gilde verschiebt ihn nicht.
      const seit = d.verlauf.findLast(x => !ziel.includes(x.von) && ziel.includes(x.an))?.pos ?? d.seit ?? 0
      return { erfuellt: true, at: Math.max(seit, ab ?? 0), perf: `sache:${d.id}` }
    }
    if (d.halter === 'verloren') return { erfuellt: false, unmoeglich: true, warum: `${d.name} ist endgültig verloren` }
    if (k.an && s.wesen[k.an] && !s.wesen[k.an].lebt) return { erfuellt: false, unmoeglich: true, warum: 'Empfänger tot' }   // R28
    return { erfuellt: false, warum: `${d.name} liegt bei ${s.wesen[d.halter]?.name ?? d.halter}` }
  },
  /** WAHL: getippter Spielerbefehl über vorab benannte Optionen; nie aus der Erzählung gelesen. Als TABU optional mit `option`. */
  WAHL(s, q, k, { ab = q.angenommenAm } = {}) {
    const w = q.wahlen[k.id]; if (!w) return { erfuellt: false, warum: 'Entscheidung steht aus' }
    if (k.option && w.option !== k.option) return { erfuellt: false, warum: 'anders entschieden' }
    // R25: Eine Wahl gilt erst ab dem vorigen Schritt. Sie fällt nur einmal (schon_entschieden), zu früh entschieden ist sie verbaut.
    if (ab != null && w.pos < ab) return { erfuellt: false, unmoeglich: true, warum: 'vor dem vorigen Schritt entschieden' }
    return { erfuellt: true, at: w.pos, option: w.option }
  }
}

/** Posten (`halten: {bis, ab?, schuetzling?}`): Alaric bleibt am Ort, vom Wachbeginn bis zur ersten Engine-Zeit ≥ bis.
 *  Wachbeginn ist `halten.ab` (Minute; Abgänge davor brechen nichts) oder die Ankunft. Die Wache beginnt frühestens mit dem
 *  vorigen Schritt (`ab`); wer dort schon steht, ist angekommen (R24). Ankunft nach Wachbeginn bzw. ab `bis` ist zu spät. */
function wache(s, q, k, reisen, ab) {
  const h = k.halten, schutz = h.schuetzling && s.wesen[h.schuetzling]
  const ankuenfte = ab == null ? [] : [...(standortBei(s, ab) === k.ort ? [{ pos: ab, minute: minuteBei(s, ab) }] : []),
    ...reisen.filter(x => x.nach === k.ort && x.pos > ab)]
  for (const a of ankuenfte) {
    if (h.ab != null ? a.minute > h.ab : a.minute >= h.bis) break       // zu spät auf den Posten gekommen
    const weg = reisen.find(x => x.pos > a.pos)                          // jede spätere Engine-Reise verlässt den Posten
    const frist = s.log.find(x => x.t === 'zeit' && x.minute >= h.bis && x.pos > a.pos)
    if (weg && (!frist || weg.pos < frist.pos)) {
      if (h.ab != null && weg.minute < h.ab) continue                    // vor Wachbeginn gegangen: kein Bruch
      return { erfuellt: false, unmoeglich: true, warum: 'Posten vor Ablauf verlassen' }
    }
    const fiel = schutz?.tot?.pos
    if (fiel != null && (!frist || fiel < frist.pos)) return { erfuellt: false, unmoeglich: true, warum: `${schutz.name} ist gefallen` }
    return frist ? { erfuellt: true, at: frist.pos, perf: `wache:${q.id}` } : { erfuellt: false, warum: 'die Wache läuft' }
  }
  if (h.ab != null && s.minute > h.ab) return { erfuellt: false, unmoeglich: true, warum: 'nicht rechtzeitig auf dem Posten' }
  if (s.minute >= h.bis) return { erfuellt: false, unmoeglich: true, warum: 'das Zeitfenster hat sich geschlossen' }
  if (schutz && !schutz.lebt) return { erfuellt: false, unmoeglich: true, warum: `${schutz.name} ist gefallen` }
  return { erfuellt: false, warum: `noch nicht erreicht: ${k.name ?? k.ort}` }
}

// ---------------------------------------------------------------- Auswertung
/** Von erledigten Verträgen verbrauchte Wesen: zählen für keinen anderen Vertrag (Karte, Bühne und Schalter gleich). */
const verbraucht = (s, ohne) => new Set(Object.values(s.vertraege).filter(o => o.status === 'erledigt' && o.id !== ohne).flatMap(o => o.benutzteWesen ?? []))
/** Bühneneinträge mit stabilem Schlüssel (eigene `id` oder Index im Vertrag). */
const eintraege = q => (q.buehne ?? []).map((b, i) => [b.id ?? String(i), b])
/** Aufdeckung eines verdeckten Schritts: Position des Auftritts, der ihn zeigt (null = noch verdeckt, undefined = nie verdeckt).
 *  Nur tatsächlich gezeigte Einträge decken auf (R27). */
function aufgedeckt(q, st) {
  if (st.sichtbar !== false) return undefined
  const zeigend = eintraege(q).filter(([, b]) => b.zeigt?.includes(st.id))
  if (!zeigend.length) return undefined
  const pos = zeigend.map(([key]) => q.auftritte?.[key]?.pos).filter(p => p != null)
  return pos.length ? Math.min(...pos) : null
}
/** TABU: dieselbe Prüffrage als Ausschluss. Ziel-Tabus sehen den Weltzustand (R29), alle anderen zählen ab der Annahme. */
const tabuErfuellt = (s, q, t) => PRUEFUNG[t.frage](s, q, t, { ab: q.angenommenAm ?? null, tabu: true }).erfuellt

/** Schritte gelten der Reihe nach (`frei` = ungeordnet). `wege` sind alternative Vollziele mit eigenem Lohn.
 *  `teil` ist die vorab fixierte Teilstufe (optional mit `tabu`). Ein Weg ist verbaut, wenn einer seiner Schritte unmöglich ist,
 *  eine geforderte Wahl anders ausfiel oder ein Tabu erfüllt ist. Fortschritt wird nie gespeichert. */
export function auswerten(s, q, benutzt = verbraucht(s, q.id)) {
  const res = {}; let vorher = q.angenommenAm ?? null
  for (const st of q.schritte) {
    let ab = st.frei ? q.angenommenAm ?? null : vorher                   // Posten wie alle: ab dem vorigen Schritt (R24)
    const auf = aufgedeckt(q, st)
    if (auf === null) {
      // R26: Verdeckt zählt nichts. Ist der Schritt schon jetzt unmöglich, heißt es neutral „nicht mehr erreichbar“ (Text bleibt verdeckt).
      // Geprüft wird, als würde er erst nach allem Bisherigen aufgedeckt (ab = ∞): Ein Abgang vor der Aufdeckung bricht keinen Posten.
      const r = PRUEFUNG[st.frage](s, q, st, { benutzt: new Set(benutzt), ab: Infinity })
      res[st.id] = r.unmoeglich ? { erfuellt: false, unmoeglich: true, warum: 'nicht mehr erreichbar' } : { erfuellt: false, warum: 'noch nicht aufgedeckt' }
      continue
    }
    if (auf != null && ab != null) ab = Math.max(ab, auf)
    let r = PRUEFUNG[st.frage](s, q, st, { benutzt, ab, anwesend: auf != null && ab === auf ? auf : null })
    if (r.erfuellt && ab != null && r.at < ab) r = { erfuellt: false, warum: 'vor dem vorigen Schritt geschehen' }   // R25: Ordnung für alle
    res[st.id] = r
    if (r.erfuellt && !st.frei) vorher = r.at
  }
  const gewaehlt = w => Object.entries(w.wahl ?? {}).every(([st, opt]) => q.wahlen[st]?.option === opt)
  // TABU: dieselben Prüffragen als Ausschluss („kein Luchs getötet“, „nicht in die Krypta“). Verletzt = Weg verbaut.
  const tabuVerletzt = w => (w.tabu ?? []).some(t => tabuErfuellt(s, q, t))
  const verbaut = w => Object.entries(w.wahl ?? {}).some(([st, opt]) => q.wahlen[st] && q.wahlen[st].option !== opt)
    || w.braucht.some(id => res[id]?.unmoeglich) || tabuVerletzt(w)
  const weg = q.wege.find(w => w.braucht.every(id => res[id]?.erfuellt) && gewaehlt(w) && !tabuVerletzt(w)) ?? null
  const teil = !weg && q.teil && q.teil.braucht.every(id => res[id]?.erfuellt) && !tabuVerletzt(q.teil) ? q.teil : null
  const unmoeglich = !weg && q.wege.every(verbaut)
  const teilMoeglich = !!q.teil && !verbaut(q.teil)
  return { schritte: res, weg, teil, bereit: !!weg, unmoeglich, teilMoeglich, verbaut: Object.fromEntries(q.wege.map(w => [w.id, verbaut(w)])) }
}

// ---------------------------------------------------------------- Erfüllbarkeit
/** Kann die Gilde in dieser Instanz noch Räumungsgutschrift für Alaric vergeben? (wie clearEvents: Hälfte ODER Kopf) */
export function raeumbar(f) {
  if (f.geraeumt) return false
  const fremd = f.felder.filter(x => f.fortschritt?.[x] && f.fortschritt[x] !== 'pc').length
  const pcMoeglich = f.felder.length - fremd
  const kopfMoeglich = !!f.kopf && (!f.fortschritt?.[f.kopf] || f.fortschritt[f.kopf] === 'pc')
  return pcMoeglich * 2 >= f.felder.length || kopfMoeglich
}

/** Warum ein einzelner Schritt vor der Annahme schon nicht mehr gehen kann (null = geht noch). */
function gesperrt(s, st) {
  if (st.frage === 'AUSGANG' && st.ebene && !st.feld) {
    const f = s.ebenen[st.ebene]
    if (!f) return 'keine_ebene'
    if (f.geraeumt) return `ebene_geraeumt_${f.geraeumt.gutschrift}`
    if (!raeumbar(f)) return 'ebene_fremd_zu_weit'
  }
  if (st.frage === 'AUSGANG' && st.ziel && s.wesen[st.ziel] && ausgangVon(s.wesen[st.ziel])) return 'ziel_schon_bezwungen'
  if (st.frage === 'ORT' && st.bis != null && s.minute > st.bis) return 'fenster_geschlossen'
  if (st.frage === 'ORT' && st.halten && (st.halten.ab != null ? s.minute > st.halten.ab : s.minute >= st.halten.bis)) return 'fenster_geschlossen'
  return null
}
/** Welche Stufen gehen vor der Annahme noch? Schritte über gesperrt(), Ziel-Tabus im Weltzustand (R29). */
function stufenLage(s, q) {
  const grund = Object.fromEntries(q.schritte.map(st => [st.id, gesperrt(s, st)]))
  const geht = w => w.braucht.every(id => !grund[id]) && !(w.tabu ?? []).some(t => t.frage === 'AUSGANG' && t.ziel && tabuErfuellt(s, q, t))
  return { voll: q.wege.some(geht), teil: !!q.teil && geht(q.teil), grund: q.schritte.map(st => grund[st.id]).find(Boolean) ?? 'tabu_verletzt' }
}

/** Erfüllbarkeitsnachweis bei Aushang, Lesen und Annahme. Liefert null oder den Abnahmegrund.
 *  Abgenommen wird erst, wenn KEIN Vollweg und keine Teilstufe mehr gehen kann: Ein Fenster, das nur einen Weg schließt,
 *  oder ein Ziel, das nur einen Weg trägt, nimmt den Aushang nicht vom Brett. */
export function machbar(s, q) {
  if (q.aushang?.bisTag != null && tag(s) > q.aushang.bisTag) return 'abgelaufen'
  for (const key of q.exklusiv ?? []) {
    const andere = Object.values(s.vertraege).filter(o => o.id !== q.id && o.exklusiv?.includes(key))
    if (andere.some(o => o.status === 'aktiv')) return `schon_vergeben:${key}`
    // Entscheidungsschlüssel (lage:…) verbrauchen sich mit der Erledigung einer Seite; Aufgabe gibt sie frei.
    if (key.startsWith('lage:') && andere.some(o => o.status === 'erledigt')) return `lage_entschieden:${key}`
  }
  const l = stufenLage(s, q)
  return l.voll || l.teil ? null : l.grund
}

/** Brettansicht: gelistete Aushänge einer Halle, getrennt in offen und abgenommen (mit Grund). Abgeleitet, nie gespeichert –
 *  daher im selben Datensatz wie die Ursache (z. B. Fremdräumung) und swipe-/editfest. Geht nur noch die Teilstufe, trägt der
 *  offene Aushang den Hinweis 'NUR TEILSTUFE' (R30). */
export function brett(s, halle) {
  const offen = [], abgenommen = []
  for (const q of Object.values(s.vertraege)) {
    if (q.status !== 'gelistet' || (halle && q.halle !== halle)) continue
    const warum = machbar(s, q)
    // Abgenommenes erscheint nur, solange der Aushang sonst noch hinge (Ablauf: am Tag danach), danach ist es Geschichte.
    if (!warum) offen.push(stufenLage(s, q).voll ? q : { ...q, hinweis: 'NUR TEILSTUFE' })
    else if (q.aushang?.bisTag == null || q.aushang.bisTag >= tag(s) - 1) abgenommen.push({ id: q.id, titel: q.titel, warum })
  }
  return { offen, abgenommen }
}

/** Bühnengesetz: Die Engine bringt reservierte Ziele selbst auf die Bühne, sobald der auslösende Schritt eingerastet ist –
 *  nur in der Befehlsphase, am Engine-Standort (R19). IDs stammen aus dem Vertrag, nicht aus dem Zug: Swipe, Edit und Reload
 *  erzeugen dieselben. Bedingte Auftritte: `wahl: {schritt: option}` (nur nach dieser Wahl), `ausser: [schritt-ids]` (entfällt,
 *  wenn einer erfüllt ist; AUSGANG-Schritte im Weltzustand, auch vor der Annahme). Gemerkt wird je Eintrag (R27).
 *  Ein vorhandenes Wesen wird nicht noch einmal geschaffen (nur ein Feld-Wesen ergänzt), ein vorhandenes Ding an den verlangten
 *  Halter gesetzt; im selben Durchlauf entsteht keine ID doppelt. */
export function buehnenauftritte(s) {
  const out = [], neu = new Set()
  for (const q of Object.values(s.vertraege)) {
    if (q.status !== 'aktiv') continue
    const v = auswerten(s, q)
    const ausser = id => { const st = q.schritte.find(x => x.id === id)
      return st?.frage === 'AUSGANG' ? PRUEFUNG.AUSGANG(s, q, st, { ab: -Infinity, tabu: true }).erfuellt : !!v.schritte[id]?.erfuellt }
    for (const [key, b] of eintraege(q)) {
      if (q.auftritte[key] || !v.schritte[b.nach]?.erfuellt) continue
      if (b.wahl && !Object.entries(b.wahl).every(([st, opt]) => q.wahlen[st]?.option === opt)) continue
      if (b.ausser?.some(ausser)) continue
      const schafft = []
      for (const x of b.schafft ?? []) {
        if (neu.has(`${x.t}:${x.id}`)) continue
        if (x.t === 'wesen' && s.wesen[x.id] && !(s.wesen[x.id].ausFeld && !s.wesen[x.id].ergaenzt)) continue
        if (x.t === 'ding' && s.dinge[x.id] && [x.halter, 'verloren'].includes(s.dinge[x.id].halter)) continue
        neu.add(`${x.t}:${x.id}`)
        schafft.push(x.t === 'wesen' ? { ...x, ort: x.ort ?? s.hier, auftritt: q.id } : { ...x, auftritt: q.id })
      }
      out.push({ t: 'buehne', id: q.id, nach: b.nach, eintrag: key, fakt: b.fakt }, ...schafft)
    }
  }
  return out
}

/** Spieleransicht eines Vertrags: sichtbare Schritte, Wegstatus, Siegel.
 *  Siegel: BEREIT · OFFEN · TEILSTUFE (abgabebereit) · NUR TEILSTUFE (alle Vollwege verbaut, die Teilstufe geht noch; auch am
 *  gelisteten Aushang, R30) · UNERFÜLLBAR. */
export function ansicht(s, q) {
  const v = auswerten(s, q)
  const sichtbar = st => st.sichtbar !== false || aufgedeckt(q, st) != null
  const lage = q.status === 'gelistet' ? stufenLage(s, q) : null
  const nurTeil = lage && !lage.voll && lage.teil
  return {
    id: q.id, titel: q.titel, status: q.status,
    siegel: nurTeil ? 'NUR TEILSTUFE' : q.status !== 'aktiv' ? q.status : v.bereit ? 'BEREIT' : v.unmoeglich ? (v.teil ? 'TEILSTUFE' : v.teilMoeglich ? 'NUR TEILSTUFE' : 'UNERFÜLLBAR') : 'OFFEN',
    schritte: q.schritte.filter(sichtbar).map(st => ({ id: st.id, text: st.text ?? st.id, ...v.schritte[st.id] })),
    wege: q.wege.map(w => ({ id: w.id, name: w.name, gold: w.gold, xp: w.xp, verbaut: v.verbaut[w.id], bereit: v.weg?.id === w.id })),
    teil: q.teil ? { ...q.teil, erreicht: !!v.teil } : null
  }
}

/** R31: Vertragsdaten prüfen (endliche Zahlen, Preise ≥ 0, Verweise auf vorhandene Schritte). Liefert null oder den Grund. */
function vertragFehler(v) {
  if (!v?.id || !Array.isArray(v.schritte) || !Array.isArray(v.wege)) return 'form'
  const ids = new Set(v.schritte.map(st => st.id)), zahl = x => x == null || (Number.isFinite(x) && x >= 0)
  const fremd = liste => (liste ?? []).some(id => !ids.has(id))
  if (ids.size !== v.schritte.length) return 'schritt_doppelt'
  for (const st of v.schritte) {
    if (!PRUEFUNG[st.frage]) return `frage:${st.id}`
    if (!zahl(st.bis) || (st.halten && (st.halten.bis == null || !zahl(st.halten.bis) || !zahl(st.halten.ab)))) return `zeit:${st.id}`
    if (Object.values(st.preis ?? {}).some(p => p == null || !zahl(p))) return `preis:${st.id}`
    if (st.frage === 'WAHL' && (!st.optionen?.length || (st.nach && !ids.has(st.nach)))) return `wahl:${st.id}`
  }
  for (const w of [...v.wege, ...(v.teil ? [v.teil] : [])]) {
    if (!Array.isArray(w.braucht) || fremd(w.braucht) || fremd(Object.keys(w.wahl ?? {}))) return `braucht:${w.id}`
    if ((w.tabu ?? []).some(t => !PRUEFUNG[t.frage] || (t.frage === 'WAHL' && !ids.has(t.id)))) return `tabu:${w.id}`
    if (!zahl(w.gold) || !zahl(w.xp)) return `lohn:${w.id}`
  }
  for (const b of v.buehne ?? []) if (!ids.has(b.nach) || fremd(b.zeigt) || fremd(b.ausser) || fremd(Object.keys(b.wahl ?? {}))) return `buehne:${b.nach}`
  return null
}

// ---------------------------------------------------------------- Abgabe: der einzige Zahlweg
function abgabe(s, id, pos, teilGewuenscht) {
  const q = s.vertraege[id]
  const ablehnen = warum => s.abgelehnt.push({ t: 'abgabe', id, pos, warum })
  if (!q || q.status !== 'aktiv') return ablehnen('nicht_aktiv')
  if (!s.hallen.has(s.hier)) return ablehnen('keine_halle')
  if (s.abgabeOrt === 'aushang' && q.halle && s.hier !== q.halle) return ablehnen('falsche_halle')
  const v = auswerten(s, q, verbraucht(s, q.id))
  const stufe = v.weg ?? ((teilGewuenscht || v.unmoeglich) ? v.teil : null)
  if (!stufe) return ablehnen('nicht_bereit')
  const perf = Object.values(v.schritte).filter(r => r.erfuellt && r.perf).flatMap(r => r.perf.split('+'))
  const frisch = perf.filter(p => !s.perfBezahlt.has(p)); perf.forEach(p => s.perfBezahlt.add(p))
  for (const st of q.schritte) if (st.frage === 'SACHE' && !st.an && s.dinge[st.sache]?.halter === 'pc') s.dinge[st.sache].halter = 'gilde'
  const xp = !perf.length || frisch.length ? stufe.xp : 0                // dieselbe Tat zahlt XP nur einmal
  s.gold += stufe.gold; s.xp += xp; s.auszahlungen++
  q.status = 'erledigt'; q.ergebnis = { stufe: stufe.id ?? 'teil', gold: stufe.gold, xp, pos }
  q.benutzteWesen = perf.filter(p => p.startsWith('ausgang:')).map(p => p.slice(8))
}
