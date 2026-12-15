// Autopilot: löst einen Weg eines Vertrags nur mit Engine-Befehlen (Spielerzügen), Schritt für Schritt.
// Er kennt keine Modulinterna, nur das Vertragsformat. Wofür er dient:
//  - Nachweis, dass jeder Vollweg jedes Moduls in jeder Fassung mit gewöhnlichen Befehlen erreichbar ist (keine toten Wege).
//  - Kampagnenverläufe für den Bericht.
import { spielzug, falten, auswerten } from '../kern/kern.mjs'

/** Ereignisse, die den nächsten offenen Schritt eines Weges voranbringen (oder null, wenn nichts zu tun ist). */
function naechsterZug(s, q, weg, zaehler, ctx = {}) {
  const v = auswerten(s, q)
  const braucht = new Set(weg.braucht)
  // Reihenfolge: wie im Vertrag, Posten halten zuletzt (wer die Nacht hält, hat vorher entschieden und übergeben).
  const offen = q.schritte.filter(x => braucht.has(x.id)).sort((a, b) => !!a.halten - !!b.halten)
  // Wer oder was noch nicht auf der Bühne steht, tritt mit einem Bühneneintrag auf: dessen Auslöseschritt zuerst.
  const ausloeser = id => (q.buehne ?? []).find(b => (b.schafft ?? []).some(x => x.id === id))?.nach
  for (const st0 of offen) {
    if (v.schritte[st0.id]?.erfuellt) continue
    // Voraussetzungen auflösen: Verdeckte Schritte zählen erst nach ihrer Aufdeckung (zuerst der Schritt, dessen Auftritt sie zeigt);
    // wer oder was fehlt, kommt mit dem Auftritt seines Auslöseschritts.
    let st = st0
    for (let tiefe = 0; tiefe < 6; tiefe++) {
      const fehlt = st.ziel && !s.wesen[st.ziel] ? st.ziel : st.sache && !s.dinge[st.sache] ? st.sache : null
      const aufdecker = v.schritte[st.id]?.warum === 'noch nicht aufgedeckt' && (q.buehne ?? []).find(b => b.zeigt?.includes(st.id))?.nach
      const vor = aufdecker && !v.schritte[aufdecker]?.erfuellt ? aufdecker : fehlt && ausloeser(fehlt) && !v.schritte[ausloeser(fehlt)]?.erfuellt ? ausloeser(fehlt) : null
      if (!vor) break
      st = q.schritte.find(x => x.id === vor)
    }
    const ev = []
    // Kern v2.2: Nur Engine-Reisen zählen (R18), Handlungen an Bühnenwesen und Dingen verlangen Anwesenheit (R19/R20).
    // Der Autopilot geht deshalb immer selbst hin; eine Reise an den eigenen Standort lehnt die Engine ab (schon_dort).
    let hier = s.hier
    const geh = ort => { if (ort && hier !== ort) { ev.push({ t: 'reise', nach: ort }); hier = ort } }
    const halle = () => s.hallen.has(hier) ? hier : (ctx.halle ?? [...s.hallen][0])
    // Wo liegt ein Halter? Ort-ID selbst, ein Wesen an seinem Engine-Ort, ein Behälter bei seinem Halter, der Schalter in einer Halle.
    const ortVon = (h, tiefe = 0) => h === 'gilde' ? halle() : h === 'pc' || h === 'verloren' || /^(haendler|anker)\./.test(h) ? null
      : s.wesen[h] ? s.wesen[h].ort ?? null : s.dinge[h] ? (tiefe < 8 ? ortVon(s.dinge[h].halter, tiefe + 1) : null) : h
    if (st.frage === 'ORT') {
      const p = st.mit && s.wesen[st.mit]
      if (p?.lebt && !s.gefolge.has(st.mit)) { geh(p.ort); ev.push({ t: 'folgt', id: st.mit, an: true }) }
      if (st.traegt && s.dinge[st.traegt] && s.dinge[st.traegt].halter !== 'pc') { geh(ortVon(s.dinge[st.traegt].halter)); ev.push({ t: 'gibt', id: st.traegt, an: 'pc' }) }
      if (hier === st.ort && !st.halten) geh(`${st.ort}.umgebung`)   // erneut ankommen, damit die Ankunft nach dem vorigen Schritt liegt
      geh(st.ort)
      if (st.halten) ev.push({ t: 'zeit', minute: Math.max(st.halten.bis, s.minute) })
    } else if (st.frage === 'AUSGANG') {
      if (st.ziel) {
        if (!s.wesen[st.ziel]) return { warum: `Ziel ${st.ziel} ist noch nicht auf der Bühne` }
        geh(s.wesen[st.ziel].ort)
        ev.push({ t: 'ende', id: st.ziel, wie: (st.wie ?? ['getoetet'])[0], von: 'pc' })
      } else if (st.ebene) {
        const f = s.ebenen[st.ebene]
        if (!f) return { warum: `Ebene ${st.ebene} fehlt` }
        const felder = st.feld && st.feld !== '*' ? [st.feld] : f.felder
        for (const feld of felder.filter(x => !f.fortschritt?.[x])) {
          geh(s.wesen[f.wesen?.[feld]]?.ort)                       // gekoppelte Anführerin: dort, wo sie steht
          ev.push({ t: 'ebene.feld', ebene: st.ebene, instanz: f.instanz, feld, von: 'pc', ...(st.wie ? { wie: st.wie[0] } : {}) })
        }
      } else {
        const fehlt = st.n - (Number(String(v.schritte[st.id]?.warum ?? '0/').split('/')[0]) || 0)
        for (let i = 0; i < fehlt; i++) {
          const id = `wild.${st.familie}.${q.id}.${++zaehler.n}`
          ev.push({ t: 'wesen', id, familie: st.familie, gebiet: st.gebiet, stufe: Math.max(st.minStufe ?? 1, q.stufe) }, { t: 'ende', id, wie: (st.wie ?? ['getoetet'])[0], von: 'pc' })
        }
      }
    } else if (st.frage === 'SACHE') {
      const d = s.dinge[st.sache]
      if (!d) return { warum: `Ding ${st.sache} ist noch nicht auf der Bühne` }
      if (st.unberuehrt) return { warum: `${st.sache} wurde bewegt` }
      const an = st.an ?? 'pc'
      // Nehmen nur dort, wo das Ding liegt; Ablegen an einem Ort, bei einem Wesen oder in einem Behälter nur dort und aus der eigenen Hand.
      if (d.halter !== 'pc' && d.halter !== an) {
        geh(ortVon(d.halter))
        // Ein lebender, unbezwungener Gegner gibt nichts her (R20): erst bezwingen – so, dass kein Tabu des Weges fällt.
        const g = s.wesen[d.halter]
        if (g?.lebt && g.rolle === 'gegner' && !g.ende) {
          const verboten = (weg.tabu ?? []).filter(t => t.frage === 'AUSGANG' && t.ziel === g.id).flatMap(t => t.wie ?? ['getoetet'])
          ev.push({ t: 'ende', id: g.id, wie: ['ergeben', 'geflohen', 'getoetet'].find(w => !verboten.includes(w)), von: 'pc' })
        }
        ev.push({ t: 'gibt', id: st.sache, an: 'pc' })
      }
      if (an !== 'pc' && d.halter !== an) { geh(ortVon(an)); ev.push({ t: 'gibt', id: st.sache, an }) }
    } else if (st.frage === 'WAHL') {
      ev.push({ t: 'wahl', id: q.id, schritt: st.id, option: weg.wahl?.[st.id] ?? st.optionen[0] })
    }
    if (!ev.length) return { warum: `nichts zu tun für ${st.id}` }
    return { ev, schritt: st.id }
  }
  return null
}

/**
 * Spielt einen Weg vom Annehmen bis zur Abgabe. `halle` ist die Abgabehalle.
 * Liefert { ok, gold, xp, zuege, warum, protokoll }.
 */
export function loese(c, id, wegId, { halle, maxZuege = 30, zaehler = { n: 0 }, spaet = false } = {}) {
  const protokoll = []
  let s = falten(c); const q0 = s.vertraege[id]
  const weg = q0.wege.find(w => w.id === wegId)
  if (q0.status === 'gelistet') { spielzug(c, [{ t: 'annahme', id }], `Ich nehme „${q0.titel}“ an.`); protokoll.push(`Annahme`) }
  if (spaet) {
    // Absichtlich spät: Fenster der Schritte, die dieser Weg nicht braucht, verstreichen lassen (z. B. „heim“ statt „leise“).
    const fenster = q0.schritte.filter(x => !weg.braucht.includes(x.id) && x.bis != null).map(x => x.bis)
    if (fenster.length) { spielzug(c, [{ t: 'zeit', minute: Math.max(...fenster) + 1 }], 'Ich lasse mir Zeit.'); protokoll.push('spät') }
  }
  for (let i = 0; i < maxZuege; i++) {
    s = falten(c); const q = s.vertraege[id]
    if (q.status !== 'aktiv') return { ok: false, warum: `Status ${q.status}`, protokoll }
    const v = auswerten(s, q)
    if (v.weg?.id === wegId) break
    if (v.verbaut[wegId]) return { ok: false, warum: 'Weg verbaut', protokoll }
    const z = naechsterZug(s, q, weg, zaehler, { halle })
    if (!z) return { ok: false, warum: 'kein Fortschritt möglich', protokoll }
    if (!z.ev) return { ok: false, warum: z.warum, protokoll }
    const vorher = falten(c).abgelehnt.length
    spielzug(c, z.ev, `Schritt ${z.schritt}`)
    const neuAbgelehnt = falten(c).abgelehnt.slice(vorher)
    protokoll.push(`${z.schritt}: ${z.ev.map(e => e.t).join(', ')}${neuAbgelehnt.length ? ` (abgelehnt: ${neuAbgelehnt.map(a => a.warum).join(', ')})` : ''}`)
  }
  s = falten(c)
  if (auswerten(s, s.vertraege[id]).weg?.id !== wegId) return { ok: false, warum: 'Zuglimit', protokoll }
  const goldVor = s.gold, xpVor = s.xp
  spielzug(c, [...(s.hier !== halle ? [{ t: 'reise', nach: halle }] : []), { t: 'abgabe', id }], 'Abgabe')
  s = falten(c)
  const q = s.vertraege[id]
  return { ok: q.status === 'erledigt' && q.ergebnis.stufe === wegId, gold: s.gold - goldVor, xp: s.xp - xpVor, zuege: protokoll.length, protokoll,
    warum: q.status === 'erledigt' ? null : s.abgelehnt.at(-1)?.warum }
}
