// Schlanker Erfüllungskern für ERLEGEN, RAEUMEN, STELLEN · isolierter Prototyp (keine Produktabhängigkeit, keine Modellaufrufe).
//
// Zustand = Faltung eines Ereignislogs (kein gespeicherter Fortschritt). Revision entfernt Ereignisse, Reload faltet neu.
// Ereignisse (jedes trägt msg = Nachricht, aus deren Zug es stammt):
//   zeit {tag} · aushang {v} · annahme {id} · aufgabe {id} · abgabe {id}
//   kill {wesen, art, koerper, gebiet, level, alter?, familie?, kampf?, etage?, von: 'pc'|'andere', wie: 'getoetet'|'geflohen'|'ergeben'}
//        Ende eines Wesens, wie die Engine es kennt (Art, Körper, Fundort = Teilgebiet, Level). Kurzform: {pop: '<gebiet>#<art>'}
//        ohne art füllt die Felder aus der Population (Level = Fensteruntergrenze). kampf: false = kein Engine-Kampfende
//        (Fund, Tod außerhalb eines Kampfes). etage gesetzt = Wesen eines Dungeons (zählt nie für eine Jagd).
//   platz {etage, instanz, platz, von: 'pc'|'kompanie'}                         ein Platz (Begegnung) einer Etage gelöst
//   erneuerung {etage, instanz}                                                 neue Instanz (Zyklus) einer Etage
// Die Räumung ist kein eigenes Ereignis: Sie folgt aus den Plätzen (wie living.js:1072-1076 aus resolved()).
// Ereignisse mit quelle 'erzaehlung' (Lesarten der Antwort) zählen nie: Erfüllung kommt nur aus Engine-Ereignissen
// (Produkt: contractReady guild.js:901-922, v2/Jagd/Räumung nie aus quest.ready oder Beweis).
// E6: ERLEGEN zählt wie das Produkt (huntWhyNot guild.js:368-397, huntAllocation :428-460), nicht nach exakter Population.

export function falte(log, welt) {
  const s = { tag: 1, vertraege: {}, etagen: {}, enden: {}, gold: 0, xp: 0, zahlungen: [], abgelehnt: [] }
  Object.defineProperty(s, 'def', { value: welt.etagen })                              // Etagenaufbau (Plätze, Kopf), nicht Zustand
  Object.defineProperty(s, 'welt', { value: welt })                                    // Gebiete, Familien (Zählung), nicht Zustand
  log.forEach((e, pos) => anwenden(s, e, pos))
  return s
}
const etage = (s, key) => (s.etagen[key] ??= { instanz: 1, seit: 1, plaetze: {}, geraeumt: null })
const aktiv = (s, art, etage) => Object.values(s.vertraege).filter(v => v.status === 'aktiv' && v.art === art && v.bedingung.etage === etage)

function anwenden(s, e, pos) {
  const nein = warum => { s.abgelehnt.push({ ...e, pos, warum }) }
  if (e.quelle === 'erzaehlung') return nein('erzaehlt')
  const q = s.vertraege[e.id]
  switch (e.t) {
    case 'zeit': if (!(e.tag >= s.tag)) return nein('zeit_rueckwaerts'); s.tag = e.tag; return
    case 'aushang': {
      if (s.vertraege[e.v.id]) return nein('id_vergeben')
      const w = machbar(s, e.v); if (w) return nein(w)                                   // machbar beim Aushängen
      s.vertraege[e.v.id] = { ...e.v, status: 'gelistet', gezaehlt: [], erfuellt: null }; return
    }
    case 'annahme': {
      if (q?.status !== 'gelistet') return nein('nicht_annehmbar')
      const w = machbar(s, q); if (w) return nein(w)                                     // machbar beim Annehmen
      q.status = 'aktiv'; q.angenommen = pos; return
    }
    case 'aufgabe': if (q?.status !== 'aktiv') return nein('nicht_aktiv'); q.status = 'aufgegeben'; return
    case 'kill': {
      // Jedes Wesen endet einmal (Doppelmeldung). Gezählt wird wie im Produkt (zaehltNicht) und für genau einen Vertrag
      // (huntAllocation guild.js:428-460): erst ein Vertrag mit offener Anzahl, dann der eigene Fundort, dann die eigene
      // Art, dann der zuerst angenommene. Ein Ende, das nur volle Verträge treffen kann, bleibt bei einem davon (zählt nicht doppelt).
      if (s.enden[e.wesen]) return nein('schon_beendet')
      const w = wesen(s.welt, e)
      const ende = s.enden[e.wesen] = { art: w.art, gebiet: w.gebiet, von: e.von, wie: e.wie ?? 'getoetet', pos, fuer: null }
      const kand = Object.values(s.vertraege).filter(v => v.status === 'aktiv' && v.art === 'ERLEGEN' && !zaehltNicht(s.welt, v, w, e))
      if (!kand.length) return
      const rang = v => [v.gezaehlt.length < v.anzahl ? 0 : 1, w.gebiet === v.bedingung.gebiet ? 0 : 1, w.art === v.bedingung.art ? 0 : 1, v.angenommen]
      kand.sort((a, b) => { const x = rang(a), y = rang(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return a.id < b.id ? -1 : 1 })
      const v = kand[0]; ende.fuer = v.id
      if (v.gezaehlt.length < v.anzahl) { v.gezaehlt.push(e.wesen); if (v.gezaehlt.length >= v.anzahl) v.erfuellt ??= { pos } }
      return
    }
    case 'platz': {
      const d = s.def[e.etage]
      if (!d?.plaetze.some(p => p.id === e.platz)) return nein('kein_platz')
      const f = etage(s, e.etage)
      if (e.instanz !== f.instanz) return nein('alte_instanz')                          // living.js:258 current()
      if (versiegelt(s, e.etage)) return nein('versiegelt')                              // sealRefusal living.js:847-859, Kompanien :1028
      if (f.geraeumt) return nein('schon_geraeumt')                                      // nur die erste Räumung, living.js:267, :271
      if (f.plaetze[e.platz]) return nein('platz_schon_geloest')
      f.plaetze[e.platz] = { von: e.von, pos }
      if (e.platz === d.kopf && e.von === 'pc') for (const v of aktiv(s, 'STELLEN', e.etage)) v.erfuellt ??= { pos, instanz: f.instanz }
      const alle = d.plaetze.map(p => f.plaetze[p.id])
      if (!alle.every(Boolean)) return
      // Gutschrift wie clearEvents living.js:1074-1075: er bei Kopf oder mindestens der Hälfte der Plätze, sonst die Kompanie
      const pc = alle.filter(x => x.von === 'pc').length
      f.geraeumt = { von: pc * 2 >= alle.length || f.plaetze[d.kopf]?.von === 'pc' ? 'pc' : 'kompanie', pos }
      // Wie creditContracts living.js:305-313: jeder dann aktive Räumungsvertrag dieser Etage erhält die Gutschrift einmal
      if (f.geraeumt.von === 'pc') for (const v of aktiv(s, 'RAEUMEN', e.etage)) v.erfuellt ??= { pos, instanz: f.instanz }
      return
    }
    case 'erneuerung': {
      const f = etage(s, e.etage)
      if (e.instanz !== f.instanz + 1) return nein('instanz_folge')
      Object.assign(f, { instanz: e.instanz, seit: s.tag, plaetze: {}, geraeumt: null }); return
    }
    case 'abgabe': {                                                                      // der einzige Zahlweg
      if (q?.status !== 'aktiv') return nein('nicht_aktiv')
      if (!q.erfuellt) return nein('nicht_erfuellt')
      q.status = 'erledigt'; s.gold += q.lohn; s.xp += q.xp; s.zahlungen.push({ id: q.id, gold: q.lohn, xp: q.xp, pos }); return
    }
    default: return nein('unbekannt')
  }
}

/** Felder eines Endes: ausdrücklich von der Engine oder (Kurzform pop ohne art) aus der Population. */
export function wesen(welt, e) {
  if (e.art) return { art: e.art, koerper: e.koerper, gebiet: e.gebiet, level: e.level, alter: e.alter ?? 'adult', familie: e.familie ?? welt.familien?.[e.art] ?? null }
  const [gebiet, art] = String(e.pop ?? '').split('#'), p = welt.gebiete[gebiet]?.populationen.find(x => x.art === art)
  return p ? { art, koerper: p.anker, gebiet, level: e.level ?? p.fenster[0], alter: e.alter ?? 'adult', familie: p.familie } : { art: null, familie: null }
}

/** Warum ein Ende nicht für diese Jagd zählt (null = es zählt), wie huntWhyNot guild.js:368-397. Rein, liest keinen Zustand. */
export function zaehltNicht(welt, v, w, e = {}) {
  const b = v.bedingung
  if (!w.familie || w.familie !== b.familie || (w.koerper && w.koerper !== b.koerper)) return 'andere_familie'     // sameFamily domain.js:877-880
  if (e.etage) return 'im_dungeon'                                                                                 // inRegion: kein echter Dungeon
  const land = w.gebiet === b.landschaft ? w.gebiet : welt.gebiete[w.gebiet]?.landschaft
  if (!land || land !== b.landschaft) return 'nicht_in_landschaft'                                                  // huntRegion :351-353
  if ((w.alter ?? 'adult') !== b.alter) return 'alter'                                                              // :384-385
  if (!(Number.isInteger(w.level) && w.level >= b.ab)) return 'unter_fenster'                                       // :386-389
  if (e.kampf === false) return 'kein_kampfende'                                                                    // engineEnd :374-378
  if (e.von !== 'pc') return 'nicht_sein_kampf'                                                                     // party :379, :392
  if ((e.wie ?? 'getoetet') !== 'getoetet') return 'nicht_getoetet'                                                 // count_rule 'killed' guild.js:2222
  return null                                                                                                       // nach der Annahme: nur aktive Verträge (:393)
}

/** Etage hinter einem Siegel, dessen Ebene darüber in ihrer laufenden Instanz noch nicht geräumt ist. */
export function versiegelt(s, key) {
  const d = s.def[key], oben = d && d.n > 1 ? `${d.dungeon}#${d.n - 1}` : null
  return !!oben && !!s.def[oben]?.versiegelt_nach_unten && !s.etagen[oben]?.geraeumt
}

/** Ein Ziel (Population oder Etage) ist gebunden, solange ein anderer Vertrag es aktiv hält oder ungelaufen aushängt. */
export const gebunden = (s, ziel, ohne) => Object.values(s.vertraege).some(o => o.id !== ohne && o.ziel === ziel
  && (o.status === 'aktiv' || (o.status === 'gelistet' && s.tag <= o.aushang.bisTag)))

/** Kann er in dieser Instanz noch Gutschrift bekommen (Kopf frei oder mindestens die Hälfte der Plätze offen oder seine)? */
export function raeumbar(f, d) {
  if (f.geraeumt) return false
  const fremd = Object.values(f.plaetze).filter(x => x.von !== 'pc').length
  return (d.plaetze.length - fremd) * 2 >= d.plaetze.length || f.plaetze[d.kopf]?.von !== 'kompanie'
}

/** null oder der Grund, warum ein Aushang nicht (mehr) machbar ist. Bei Aushang, Anzeige und Annahme. */
export function machbar(s, v) {
  if ((s.vertraege[v.id]?.status ?? 'gelistet') === 'gelistet' && s.tag > v.aushang.bisTag) return 'abgelaufen'
  if (gebunden(s, v.ziel, v.id)) return 'gebunden'
  if (v.art === 'ERLEGEN') return null                                                  // Populationen nehmen nicht ab
  const d = s.def[v.bedingung.etage], f = s.etagen[v.bedingung.etage] ?? { plaetze: {}, geraeumt: null }
  if (versiegelt(s, v.bedingung.etage)) return 'versiegelt'                              // erreichbar erst nach der Ebene darüber
  if (v.art === 'STELLEN') return f.plaetze[d.kopf] ? `kopf_${f.plaetze[d.kopf].von}` : null
  return f.geraeumt ? `geraeumt_${f.geraeumt.von}` : raeumbar(f, d) ? null : 'kompanien_zu_weit'
}

/** Brett einer Halle: offene Aushänge (machbar) und abgenommene mit Grund. Abgeleitet, nie gespeichert. */
export function brett(s, halle) {
  const offen = [], abgenommen = []
  for (const v of Object.values(s.vertraege)) {
    if (v.status !== 'gelistet' || v.halle !== halle) continue
    const w = machbar(s, v)
    if (!w) offen.push(v); else if (w !== 'abgelaufen') abgenommen.push({ id: v.id, warum: w })
  }
  return { offen, abgenommen }
}

/** Fortschrittszeile eines Vertrags aus dem Zustand (nur gelesen). */
export function ansicht(s, v) {
  const f = s.etagen[v.bedingung.etage], d = s.def[v.bedingung.etage]
  const stand = v.art === 'ERLEGEN' ? `${v.gezaehlt.length}/${v.anzahl}`
    : versiegelt(s, v.bedingung.etage) && !Object.keys(f?.plaetze ?? {}).length ? `versiegelt: erst ${s.def[`${d.dungeon}#${d.n - 1}`].name}`
    : !f ? 'unberührt' : f.geraeumt?.von === 'kompanie' || (v.art === 'STELLEN' && f.plaetze[d.kopf]?.von === 'kompanie')
      || (v.art === 'RAEUMEN' && !f.geraeumt && !raeumbar(f, d)) ? `von einer Kompanie genommen, gilt ab Instanz ${f.instanz + 1}`   // E5: auch vor der Räumung (wie machbar)
    : `${Object.values(f.plaetze).filter(x => x.von === 'pc').length}/${d.plaetze.length} Plätze von ihm, Instanz ${f.instanz}`
  return { id: v.id, status: v.status, bereit: !!v.erfuellt && v.status === 'aktiv', stand }
}

// ---------------------------------------------------------------- Revision: Ereignisse entfernen, neu falten
export const wische = (log, msg) => log.filter(e => e.msg !== msg)                  // Swipe/Regenerate: die Antwort msg entfällt
export const bearbeite = (log, msg) => log.filter(e => e.msg < msg)                 // Edit: Nachricht msg und alles danach entfällt
export const neuLaden = log => JSON.parse(JSON.stringify(log))                      // Reload: gespeichertes Log, neu gefaltet
