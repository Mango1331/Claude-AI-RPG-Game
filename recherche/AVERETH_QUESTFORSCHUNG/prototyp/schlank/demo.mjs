// Demo-Bausteine für Schlankes-Brett.html (E9) · isolierter Prototyp, keine Modellaufrufe, keine Produktabhängigkeit.
//
// (1) Einbettung des Abenteuerplatzes (Stufe 1b): Was vorbereiten() in Node aus der Bibliothek (proto/abenteuer) und dem
//     .295-Atlas lädt, wird zur Bauzeit zu JSON und in der Seite zurückverwandelt. Die Seite ruft damit dieselben Funktionen
//     auf wie statistik1b.mjs (planeBrett1b, falte1b, waehleAbenteuer). Eingebettet ist nur, was diese Funktionen lesen.
// (2) Ableitung einer Abenteuerkarte: Ort, Ziel, Bausteine je Weg, Stufe ab (Fähigkeitsfilter), Lohn; dazu, was das Modell schreibt.
// (3) Ereignisprobe: Knöpfe erzeugen Engine- oder Erzählerereignisse zu einem Aushang. Es entscheidet der echte Kern
//     (kern.mjs: falte, machbar über brett, zaehltNicht, ansicht) bzw. das Abenteuerbuch (abenteuerplatz.mjs falteBuch).
//     Hier steht keine eigene Regel, nur die Übersetzung von Knopf zu Ereignis und von Zustandsänderung zu Text.
import { falte, brett, ansicht, zaehltNicht, wesen, neuLaden } from './kern.mjs'
import { erlaubteWege, falteBuch, vertragAnalyse, stufeVon, STANDARD } from './abenteuerplatz.mjs'
import { istAbenteuerEreignis } from './brett1b.mjs'

// ================================================================ (1) Einbettung
/** JSON für die Seite. Atlas nur als Auszug [id, name, typ, oben]: Teilgebiete, ihre Kinder, Städte und Dörfer (mehr lesen
 *  rahmenKandidaten und rahmenVertrag nicht). Verträge nur für Module, die in einer der Stufen einen erlaubten Weg haben. */
export function einbettung(vor, welt, { stufen = ['1b'], opt = STANDARD } = {}) {
  const geb = new Set(Object.keys(welt.gebiete))
  const atlas = vor.atlas ? [...vor.atlas.zeilen.values()].filter(z => geb.has(z.id) || geb.has(z.up) || ['city', 'village'].includes(z.type))
    .map(z => [z.id, z.name, z.type, z.up]) : null
  const bib = vor.bib.map(m => {
    const fassungen = m.meta.fassungen?.length ? m.meta.fassungen : [undefined]
    const noetig = stufen.some(st => erlaubteWege(vor.analysen[m.meta.id], st, opt).length)
    return { meta: m.meta, vertraege: noetig ? Object.fromEntries(fassungen.map(fa => [fa ?? '-', m.vertrag(fa)])) : null }
  })
  return { bib, analysen: vor.analysen, verankert: vor.verankert, atlas }
}

/** Gegenstück in der Seite: dieselbe Form wie vorbereiten() ({bib, atlas, analysen, verankert}). */
export function ausEinbettung(d) {
  const bib = d.bib.map(x => ({ meta: x.meta, staette: undefined, paar: undefined,
    vertrag: fa => {
      const v = x.vertraege?.[fa ?? '-']
      if (!v) throw new Error(`Vertrag ${x.meta.id} (${fa ?? '-'}) ist nicht eingebettet`)
      return JSON.parse(JSON.stringify(v))
    } }))
  let atlas = null
  if (d.atlas) {
    const zeilen = new Map(), kinder = new Map()
    for (const [id, name, type, up] of d.atlas) {
      const z = { id, name, type, up }
      zeilen.set(id, z); if (!kinder.has(up)) kinder.set(up, []); kinder.get(up).push(z)
    }
    atlas = { zeilen, kinder, anker: new Set(), vorlagen: new Set(), profile: () => [], quelle: 'Auszug, zur Bauzeit aus .295 gelesen' }
  }
  return { bib, atlas, analysen: d.analysen, verankert: d.verankert }
}

// ================================================================ (2) Abenteuerkarte
const BUEHNE = { ding: 'Gegenstand', wesen: 'Wesen', person: 'Person', ort: 'Ort' }
const name = (welt, gid) => welt.gebiete[gid]?.name ?? gid
/** Was die Engine aus dem Abenteuer ableitet (Zeilen Feld/Wert/Quelle) und je erlaubtem Weg Bausteine, Stufe ab und Lohn. */
export function abenteuerAbleitung(welt, vor, a) {
  const v = a.vertrag, modul = a.herkunft === 'modul'
  const analysiert = modul ? vor.analysen[a.modul].je[a.fassung ?? '-'].haupt : vertragAnalyse(v)
  const wege = analysiert.filter(w => !w.teil && a.wege.some(x => x.id === w.id)).map(w => {
    const x = a.wege.find(y => y.id === w.id)
    return { id: w.id, name: x.name, bausteine: w.bausteine, stufe: stufeVon(w.bausteine), gold: x.gold, xp: x.xp, kampf: w.kampf }
  })
  const stufeAb = wege.map(w => w.stufe).sort()[0] ?? null
  const schritte = v.schritte.map(s => `${s.frage}: ${s.text}${s.sichtbar === false ? ' (verdeckt)' : ''}`)
  const buehne = (v.buehne ?? []).map(b => `nach „${v.schritte.find(s => s.id === b.nach)?.text ?? b.nach}“: ${(b.schafft ?? []).map(x => `${BUEHNE[x.t] ?? x.t} ${x.name ?? x.id}${x.stufe ? ` L${x.stufe}` : ''}`).join(', ')}`)
  const anker = modul ? vor.verankert?.[a.modul] : null
  const zeilen = [
    ['Herkunft', modul ? `Modul ${a.modul}${a.fassung ? `, Fassung ${a.fassung}` : ''} (Abenteuerbibliothek, offline geschrieben und gelintet)` : `Engine-Rahmen ${a.rahmen}`,
      modul ? 'proto/abenteuer, Format proto/FORMAT.md' : 'rahmenKandidaten aus .295-Daten, rahmenVertrag (abenteuerplatz.mjs)'],
    ['Minimalvertrag', JSON.stringify(modul ? (a.fassung ? { modul: a.modul, fassung: a.fassung } : { modul: a.modul }) : v.minimal), modul ? 'alles Weitere steht im Modul' : 'nur diese drei Felder; alles andere leitet die Engine ab'],
    ['Ort', `${a.karte.ort}${a.karte.gebiet ? ` · Teilgebiet ${name(welt, a.karte.gebiet)}` : ''}`,
      modul ? `meta.orte; Verankerung in .295: ${anker ? `${anker.status}${anker.fixes.length ? ` (${anker.fixes.join(', ')})` : ''}` : 'ohne Atlas nicht geprüft'}` : 'Atlaszeile .295 unter dem Teilgebiet (geography_data.js), sonst das Teilgebiet'],
    ['Ziel und Schritte', schritte.join(' · '), 'Schritte des Vertrags; ERREICHEN nur als Auslöser'],
    ['Bühne', buehne.join(' · ') || '–', 'einfaches Bühnengesetz (Stufe 1b): feste IDs, erst nach dem Auslöser'],
    ['Questlevel', `L${a.stufe}`, modul ? 'meta.stufe (Autor)' : a.rahmen === 'kopfgeld' ? 'Fensterobergrenze der Population, gedeckelt auf den Rang' : 'Fensteruntergrenze der Population'],
    ['Lohn', wege.map(w => `${w.name}: ${w.gold} Gold · ${w.xp} XP`).join(' · '), modul ? 'Modul (Autor, FORMAT.md §1)' : 'lohn() und xp() aus auftrag.mjs (Bänder rules.json:545 / :538), Anteil je Weg [A]'],
    ['Stufe ab', stufeAb ? `${stufeAb} (Fähigkeitsfilter)` : '–', 'höchste Stufe der Bausteine eines Wegs (abenteuerplatz.mjs stufeVon)'],
    ['Ausgeblendet', a.ausgeblendet.length ? a.ausgeblendet.join(', ') : '–', 'Wege über der Stufe und die Teilstufe kommen nicht aufs Brett'],
    ['Kampf', a.karte.kampf ? 'ja' : a.karte.nichtKampf ? 'nein, ein Weg ohne Kampf' : '–', 'aus den Wegen abgeleitet'],
    ['Dauer', a.aushang.bisTag === a.aushang.tag ? 'hängt heute' : `hängt bis Tag ${a.aushang.bisTag}`, 'folgt dem Wechselschalter wie P4']
  ].map(([feld, wert, quelle]) => ({ feld, wert, quelle }))
  const modell = modul
    ? ['Aushangtext, Titel und Bühnenfakten hat ein Autor offline geschrieben; ein Lint hat sie geprüft (FORMAT.md).',
      'Im Spiel spricht der Erzähler den Aushang und die Szenen an den Bühnenfakten, gibt Figuren eine Stimme und findet Lösungswege. Er setzt kein Feld der Mechanik.']
    : ['Titel, Auftraggeber und Anlass spricht der Erzähler beim Lesen des Bretts (Stimme N). Auf der Karte steht bis dahin der Datenrückfall.',
      'Im Spiel schreibt er die Szenen an den Bühnenfakten, Figuren und Komplikationen. Ort, Ziel, Stufe, Lohn und Bedingung setzt die Engine.']
  return { zeilen, wege, stufeAb, modell }
}

// ================================================================ (3) Ereignisprobe
export const PROBE = {
  ERLEGEN: ['annahme', 'kill', 'kill_fremd', 'erzaehlt', 'abgabe', 'neu_laden'],
  RAEUMEN: ['annahme', 'raeumen', 'fremdraeumung', 'erzaehlt', 'abgabe', 'neu_laden'],
  STELLEN: ['annahme', 'kopf', 'kopf_fremd', 'erzaehlt', 'abgabe', 'neu_laden'],
  ABENTEUER: ['annahme', 'erzaehlt', 'abgabe', 'neu_laden']
}
/** Ein Satz je Art, wo die Zuordnung zur Produktsemantik eine Annahme ist. */
export const PROBE_HINWEIS = {
  ERLEGEN: 'Annahme: Das Kill-Ereignis steht für ein Tier, dessen Tod die Engine in seinem Kampf bucht (engineEnd, huntWhyNot guild.js:374-378); dass das Zählgebiet die Landschaft ist, ist eine Annahme des Prototyps (E6 §12 Nr. 2).',
  RAEUMEN: 'Annahme: Im Produkt bleibt ein Räumungsaushang nach einer Fremdräumung heute hängen (Zyklusnotiz guild.js:545, ENT-344); dass er abgenommen wird, ist Empfehlung B zu Entscheidung Nr. 12.',
  STELLEN: 'Annahme: STELLEN-Etage ist ein neues Prädikat über den Kopfplatz der Etage; „gelöst“ heißt wie DONE im Produkt tot, geflohen oder ergeben (living.js:317).',
  ABENTEUER: 'Annahme: Die Abgabe im Abenteuerbuch ist ein Platzhalter des Prototyps; die echte Erfüllung prüfen der Kern v2.2 und die Modultests (E7 §9).'
}
export const artVon = v => (v.herkunft ? 'ABENTEUER' : v.art)

function fremdeArt(welt, v) {
  const hier = welt.gebiete[v.ort.atlas]?.populationen ?? []
  return [...hier, ...Object.values(welt.gebiete).flatMap(g => g.populationen)].find(p => p.familie !== v.wesen.familie) ?? null
}
/** Beschriftung eines Knopfs. */
export function probeName(welt, v, schritt) {
  const art = artVon(v)
  switch (schritt) {
    case 'annahme': return 'Annehmen'
    case 'kill': return `Engine: er tötet im Kampf ein Tier (${v.wesen.art})`
    case 'kill_fremd': return `Engine: er tötet ein Tier fremder Familie (${fremdeArt(welt, v)?.art ?? '–'})`
    case 'erzaehlt': return 'Erzähler: „Auftrag erledigt!“'
    case 'abgabe': return art === 'ABENTEUER' ? `Abgeben über Weg „${v.wege[0]?.name}“` : 'Abgeben am Schalter'
    case 'raeumen': return 'Er räumt die Etage'
    case 'fremdraeumung': return 'Fremde Kompanie räumt die Etage'
    case 'kopf': return `Er stellt den Kopf (${v.wesen.name})`
    case 'kopf_fremd': return 'Fremde Kompanie nimmt den Kopf'
    case 'neu_laden': return 'Neu laden (Log neu falten)'
    default: return schritt
  }
}

/** Ereignisse eines Knopfs im aktuellen Zustand s (für Instanz und offene Plätze). n = laufende Nummer (feste Wesen-ID). */
export function probeEreignisse(welt, s, v, schritt, n) {
  const art = artVon(v)
  if (art === 'ABENTEUER') {
    if (schritt === 'annahme') return [{ t: 'abenteuer.annahme', id: v.id }]
    if (schritt === 'erzaehlt') return [{ t: 'abenteuer.abgabe', id: v.id, weg: v.wege[0]?.id, quelle: 'erzaehlung', text: 'Auftrag erledigt!' }]
    if (schritt === 'abgabe') return [{ t: 'abenteuer.abgabe', id: v.id, weg: v.wege[0]?.id }]
    return []
  }
  if (schritt === 'annahme') return [{ t: 'annahme', id: v.id }]
  if (schritt === 'erzaehlt') return [{ t: 'abgabe', id: v.id, quelle: 'erzaehlung', text: 'Auftrag erledigt!' }]
  if (schritt === 'abgabe') return [{ t: 'abgabe', id: v.id }]
  if (schritt === 'kill') return [{ t: 'kill', wesen: `probe.${n}`, art: v.wesen.art, koerper: v.wesen.koerper, familie: v.wesen.familie, gebiet: v.ort.atlas,
    level: v.stufe, alter: 'adult', kampf: true, von: 'pc', wie: 'getoetet' }]
  if (schritt === 'kill_fremd') {
    const p = fremdeArt(welt, v)
    return p ? [{ t: 'kill', wesen: `probe.${n}`, art: p.art, koerper: p.anker, familie: p.familie, gebiet: v.ort.atlas, level: Math.max(v.stufe, p.fenster[0]),
      alter: 'adult', kampf: true, von: 'pc', wie: 'getoetet' }] : []
  }
  const key = v.bedingung.etage, d = welt.etagen[key], f = s.etagen[key], instanz = f?.instanz ?? 1
  const platz = (id, von) => ({ t: 'platz', etage: key, instanz, platz: id, von })
  if (schritt === 'raeumen' || schritt === 'fremdraeumung') return d.plaetze.filter(p => !f?.plaetze[p.id]).map(p => platz(p.id, schritt === 'raeumen' ? 'pc' : 'kompanie'))
  if (schritt === 'kopf') return [platz(d.kopf, 'pc')]
  if (schritt === 'kopf_fremd') return [platz(d.kopf, 'kompanie')]
  return []
}

const GRUND = {
  erzaehlt: 'eine Erzählung zählt nie, nur Engine-Ereignisse', nicht_aktiv: 'der Vertrag ist nicht aktiv', nicht_erfuellt: 'noch nicht erfüllt',
  nicht_annehmbar: 'nicht annehmbar', andere_familie: 'andere Familie', nicht_in_landschaft: 'nicht in der Landschaft', im_dungeon: 'im Dungeon',
  alter: 'falsches Alter', unter_fenster: 'unter dem Fenster', kein_kampfende: 'kein Engine-Kampfende', nicht_sein_kampf: 'nicht sein Kampf',
  nicht_getoetet: 'nicht getötet', schon_geraeumt: 'Etage schon geräumt', platz_schon_geloest: 'Platz schon gelöst', versiegelt: 'versiegelt',
  alte_instanz: 'alte Instanz', geraeumt_kompanie: 'von einer Kompanie geräumt', geraeumt_pc: 'von ihm geräumt', kopf_kompanie: 'Kopf von einer Kompanie genommen',
  kopf_pc: 'Kopf von ihm genommen', kompanien_zu_weit: 'Kompanien zu weit, keine Gutschrift mehr möglich', gebunden: 'gebunden', abgelaufen: 'abgelaufen',
  weg_ausgeblendet: 'Weg ausgeblendet', schon_beendet: 'Wesen schon beendet'
}
const LEER = { raeumen: 'alle Plätze dieser Instanz sind schon gelöst', fremdraeumung: 'alle Plätze dieser Instanz sind schon gelöst',
  kill_fremd: 'keine Population fremder Familie in den Daten' }
export const grund = w => `${w} (${GRUND[w] ?? '–'})`

/** Spielt die Knöpfe nacheinander auf das Log des Tages und deutet jede Zustandsänderung. Rein; liest nur Log und Welt. */
export function probe(welt, basisLog, v, schritte, { halle } = {}) {
  const art = artVon(v)
  const kern = l => falte(l.filter(e => !istAbenteuerEreignis(e)), welt)
  let log = basisLog.slice(), msg = basisLog.reduce((m, e) => Math.max(m, e.msg ?? 0), 0)
  const zeilen = []
  schritte.forEach((schritt, i) => {
    const vs = kern(log), vb = falteBuch(log)
    let ereignisse = [], ergebnis = []
    if (schritt === 'neu_laden') {
      const neu = neuLaden(log)
      const gleich = JSON.stringify(kern(neu)) === JSON.stringify(vs) && JSON.stringify(falteBuch(neu)) === JSON.stringify(vb)
      ergebnis.push(gleich ? `Faltung aus dem gespeicherten Log ergibt denselben Zustand ✓ (${log.length} Ereignisse)` : 'Faltung weicht ab ✗')
    } else {
      ereignisse = probeEreignisse(welt, vs, v, schritt, i + 1)
      if (!ereignisse.length) ergebnis.push(`kein Ereignis: ${LEER[schritt] ?? 'nichts zu tun'}`)
      msg++; log = [...log, ...ereignisse.map(e => ({ ...e, msg }))]
      const ns = kern(log), nb = falteBuch(log)
      const neuAb = [...ns.abgelehnt.slice(vs.abgelehnt.length), ...nb.abgelehnt.slice(vb.abgelehnt.length)]
      for (const w of [...new Set(neuAb.map(x => x.warum))]) ergebnis.push(`abgelehnt: ${grund(w)}${neuAb.filter(x => x.warum === w).length > 1 ? ` (${neuAb.filter(x => x.warum === w).length}×)` : ''}`)
      if (art === 'ABENTEUER') {
        const a = vb.eintraege[v.id], b = nb.eintraege[v.id]
        if (a?.status !== b?.status) ergebnis.push(`Status: ${b?.status}${b?.weg ? ` (Weg ${b.weg})` : ''}`)
        if (a?.status !== 'erledigt' && b?.status === 'erledigt') {
          const w = b.wege.find(x => x.id === b.weg)
          ergebnis.push(`Lohn laut Weg: ${w.gold} Gold, ${w.xp} XP (das Buch des Prototyps führt keine Kasse)`)
        }
        if (schritt === 'erzaehlt' && a?.status === b?.status) ergebnis.push('keine Wirkung: Status unverändert')
      } else {
        const q0 = vs.vertraege[v.id], q = ns.vertraege[v.id]
        if (q0?.status !== q?.status) ergebnis.push(`Status: ${q?.status}`)
        for (const e of ereignisse.filter(x => x.t === 'kill' && !neuAb.some(y => y.wesen === x.wesen))) {
          const ende = ns.enden[e.wesen]
          if (ende?.fuer === v.id && q.gezaehlt.includes(e.wesen)) ergebnis.push(`zählt: ${q.gezaehlt.length}/${q.anzahl}`)
          else if (ende?.fuer === v.id) ergebnis.push('zugeteilt, zählt aber nicht mehr (Anzahl erreicht)')
          else if (ende?.fuer) ergebnis.push(`zählt für ${ende.fuer}`)
          else ergebnis.push(`zählt nicht: ${q?.status === 'aktiv' ? grund(zaehltNicht(welt, q, wesen(welt, e), e) ?? '–')
            : q?.status === 'gelistet' ? 'kein aktiver Vertrag (erst nach der Annahme)' : `kein aktiver Vertrag (Status ${q?.status ?? '–'})`}`)   // Gegenprüfung E9: nach der Abgabe nicht „erst nach der Annahme“
        }
        if (v.bedingung?.etage) {
          const f0 = vs.etagen[v.bedingung.etage], f = ns.etagen[v.bedingung.etage]
          // Gegenprüfung E9: Ein fremder Kopf nach der Annahme ändert den Stand; das steht auch im Ergebnis (vorher „keine Änderung“)
          const kopf = welt.etagen[v.bedingung.etage]?.kopf, k0 = f0?.plaetze[kopf], k = f?.plaetze[kopf]
          if (art === 'STELLEN' && !k0 && k) ergebnis.push(`Kopf gelöst: ${k.von === 'pc' ? 'er' : 'Kompanie'}`)
          if (!f0?.geraeumt && f?.geraeumt) ergebnis.push(`Etage geräumt, Gutschrift: ${f.geraeumt.von === 'pc' ? 'er' : 'Kompanie'}`)
        }
        if (!q0?.erfuellt && q?.erfuellt) ergebnis.push('erfüllt, bereit zur Abgabe')
        const ab0 = brett(vs, halle ?? v.halle).abgenommen.find(x => x.id === v.id), ab = brett(ns, halle ?? v.halle).abgenommen.find(x => x.id === v.id)
        if (!ab0 && ab) ergebnis.push(`Aushang abgenommen: ${grund(ab.warum)}`)
        const zahl = ns.zahlungen.slice(vs.zahlungen.length)
        for (const z of zahl) ergebnis.push(`gezahlt: ${z.gold} Gold, ${z.xp} XP`)
        if (schritt === 'abgabe' && !zahl.length) ergebnis.push('nichts gezahlt')
        if (schritt === 'erzaehlt' && ns.gold === vs.gold && JSON.stringify(q) === JSON.stringify(q0)) ergebnis.push('keine Wirkung: Gold, Status und Zählung unverändert')
      }
      if (!ergebnis.length) ergebnis.push('keine Änderung')
    }
    const s = kern(log), b = falteBuch(log), q = s.vertraege[v.id]
    zeilen.push({ nr: i + 1, schritt, ereignisse, ergebnis, gold: s.gold, xp: s.xp,
      status: art === 'ABENTEUER' ? (b.eintraege[v.id]?.status ?? '–')
        : q?.status === 'gelistet' && brett(s, halle ?? v.halle).abgenommen.some(x => x.id === v.id) ? 'abgenommen' : (q?.status ?? '–'),
      stand: art === 'ABENTEUER' ? null : q ? ansicht(s, q).stand : null })
  })
  return { log, zeilen, s: kern(log), buch: falteBuch(log) }
}
