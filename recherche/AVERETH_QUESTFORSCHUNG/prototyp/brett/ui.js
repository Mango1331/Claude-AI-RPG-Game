// Oberfläche des Gildenbrett-Prototyps. Läuft im selben Modul wie Kern, Planer, Weltauszug und Bibliothek (gebündelt).
/* global WELT, BIB, chat, spielzug, antwort, wische, waehleSwipe, bearbeite, neuLaden, falten, auswerten, brett, ansicht, machbar,
   planeBrett, ebenenStart, staettenAus, lagenFuer, nachbarschaft, kartenzeile, gefahrwort, fassungFuer */

const HALLEN = WELT.siedlungen.filter(s => s.halle)
const ENGINE_HALLEN = new Set(['town.crownheart', 'town.alderwatch', 'town.asterhall', 'town.glassmere', 'town.blackgate', 'town.stadt_bild'])
const REICH = Object.fromEntries(WELT.reiche.map(r => [r.id, r.name]))
const $ = sel => document.querySelector(sel)
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'on') for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn)
    else if (k === 'class') e.className = v
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v)
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k.nodeType ? k : String(k))
  return e
}

const GRUND = {
  nur_befehlsphase: 'Die Erzählung kann das nicht buchen; nur Engine-Befehle tun das.',
  reservierte_identitaet: 'Reservierte Identität: Nur die Engine bringt diese Figur auf die Bühne.',
  kein_engine_wesen: 'Kein Engine-Wesen: ein erzähltes Wesen hat keine Mechanik.',
  schon_beendet: 'Dieses Wesen ist bereits bezwungen.', id_vergeben: 'Diese ID ist schon vergeben.',
  kein_engine_ding: 'Kein Engine-Ding.', endgueltig_verloren: 'Das Ding ist endgültig verloren.', nicht_da: 'Die Person ist nicht da.',
  keine_ebene: 'Unbekannte Ebene.', alte_instanz: 'Das betrifft eine alte Instanz der Ebene.', schon_geraeumt: 'Die Ebene ist schon geräumt.',
  feld_schon_aufgeloest: 'Dieses Feld ist schon aufgelöst.', nicht_annehmbar: 'Nicht annehmbar.', abgelaufen: 'Der Aushang ist abgelaufen.',
  schon_vergeben: 'Das Ziel ist schon in einem anderen Vertrag gebunden.', lage_entschieden: 'Die andere Seite wurde gewählt und erledigt.', ebene_geraeumt_fremd: 'Andere haben die Ebene in diesem Zyklus geräumt.',
  ebene_geraeumt_pc: 'Die Ebene ist in diesem Zyklus schon geräumt.', ebene_fremd_zu_weit: 'Andere Kompanien sind in dieser Instanz zu weit.',
  ziel_schon_bezwungen: 'Das Ziel wurde schon bezwungen.', fenster_geschlossen: 'Das Zeitfenster hat sich geschlossen.',
  nicht_aktiv: 'Der Vertrag ist nicht aktiv.', auftritt_doppelt: 'Auftritt schon geschehen.', wahl_ungueltig: 'Ungültige Wahl.',
  schon_entschieden: 'Schon entschieden.', wahl_noch_nicht_moeglich: 'Diese Entscheidung ist noch nicht möglich.',
  nicht_bereit: 'Noch nicht bereit: Die Gilde zahlt nur für gebuchte Taten.', keine_halle: 'Das geht nur in einer Gildenhalle.', falsche_halle: 'Abgabe nur in der Halle, die den Auftrag ausgehängt hat.',
  nicht_vor_ort: 'Alaric ist nicht an diesem Ort.', nicht_in_der_hand: 'Alaric hat das Ding nicht in der Hand.', empfaenger_tot: 'Der Empfänger lebt nicht mehr.',
  schon_tot: 'Dieses Wesen ist schon tot.', kein_guthaben: 'Dafür reicht Alarics Gold nicht.', einmalstaette: 'Eine Einmalstätte kommt nicht wieder.',
  zeit_rueckwaerts: 'Die Zeit läuft nicht rückwärts.', unbekanntes_ereignis: 'Unbekanntes Ereignis.',
  schon_dort: 'Alaric ist schon hier; eine Reise an den eigenen Standort ist keine Ankunft.',
  geber_wehrt_sich: 'Ein lebender, unbezwungener Gegner gibt nichts her.',
  schon_ausgehaengt: 'Dieser Vertrag läuft schon oder ist erledigt.', vertrag_ungueltig: 'Die Vertragsdaten sind ungültig.',
  tabu_verletzt: 'Ein Ausschluss des Auftrags ist schon verletzt.'
}
const grund = w => GRUND[String(w).split(':')[0]] ?? w
const SLOT = { E: ['Einstieg', 'Erstes Brett: ein überschaubarer Kampf L1–4'], R: ['Räumung', 'Nur ausgehängt, wenn die Ebene jetzt räumbar ist'],
  K: ['Kampf', 'Garantierter Kampfauftrag'], F: ['Frei', 'Abenteuer oder Alltagsauftrag'], S: ['Selten', 'Aus dem Weltbestand, ohne Mitleidsmechanik'] }
const ART = { jagd: 'Jagd', kopfgeld: 'Kopfgeld', raeumung: 'Räumung', einstieg: 'Einstieg', geleit: 'Geleit', bergung: 'Bergung', rettung: 'Rettung',
  wache: 'Wache', untersuchung: 'Untersuchung', ereignis: 'Ereignis', kette: 'Kette' }

// ---------------------------------------------------------------- Ortsnamen
const NAMEN = new Map()
for (const k of ['gebiete', 'siedlungen', 'orte', 'dungeons']) for (const x of WELT[k]) NAMEN.set(x.id, x.name)
const SCHRITTNAMEN = new Map()
function ortName(id, schritt) {
  if (schritt?.name) { SCHRITTNAMEN.set(id, schritt.name); return schritt.name }
  if (NAMEN.has(id)) return NAMEN.get(id)
  if (SCHRITTNAMEN.has(id)) return SCHRITTNAMEN.get(id)
  const m = /^ort\.([a-z]+-\d+[a-z])\.(.+)$/.exec(id ?? '')
  if (m) return `${m[2].replace(/[_-]+/g, ' ')} (${NAMEN.get(m[1]) ?? m[1]})`
  return id
}

// ---------------------------------------------------------------- Zustand
const app = { halle: 'town.stadt_bild', saat: 'kampagne-1', rang: 'F', tag: 1, c: null, wahl: null, notizen: [], meldung: '', zaehler: 0 }
const RESET = 3
function erneuerungen(s, tag) {
  const out = []
  for (const [id, f] of Object.entries(s.ebenen)) {
    if (!f.geraeumt || f.einmal) continue                                    // Einmalstätten kehren nie wieder (wie simulation.mjs)
    const zeit = s.log.filter(x => x.t === 'zeit' && x.pos <= f.geraeumt.pos).at(-1)?.minute ?? 540
    if (Math.floor(zeit / 1440) + 1 + RESET <= tag) out.push({ t: 'ebene.erneuert', ebene: id, instanz: f.instanz + 1 })
  }
  return out
}
function neueKampagne() {
  app.c = chat({ hier: app.halle, hallen: HALLEN.map(h => h.id), minute: 540, ebenen: { ...ebenenStart(), ...staettenAus(BIB) } })
  app.tag = 1; app.wahl = null; app.meldung = ''
  brettLesen()
}
function brettLesen() {
  const s = falten(app.c)
  if (s.hier !== app.halle) { app.meldung = 'Das Brett hängt in der Halle. Erst zurück zur Halle reisen.'; return render() }
  const plan = planeBrett({ welt: WELT, bib: BIB, kampagne: { saat: app.saat }, halle: app.halle, tag: app.tag, s, rang: app.rang })
  befehl(plan.ereignisse, 'Ich lese das Gildenbrett.', 'Der Schreiber schlägt die Aushänge des Tages an.')
  app.notizen = plan.notizen
}
function befehl(ereignisse, text, erzaehlt = 'Der Erzähler beschreibt, was geschieht.') {
  const vorher = falten(app.c).abgelehnt.length
  spielzug(app.c, ereignisse, text)
  antwort(app.c, [], erzaehlt)
  const s = falten(app.c)
  const neu = s.abgelehnt.slice(vorher)
  app.meldung = neu.length ? `Abgelehnt: ${neu.map(x => grund(x.warum)).join(' · ')}` : ''
  render()
}
function erzaehler(ereignisse, text) {
  wische(app.c, ereignisse, text)
  const s = falten(app.c)
  const letzte = s.abgelehnt.filter(x => x.phase === 'antwort').slice(-ereignisse.length)
  app.meldung = `Neue Antwortvariante: „${text}“` + (letzte.length ? ` → ${letzte.map(x => grund(x.warum)).join(' · ')}` : ' → gelesen, aber ohne Mechanik')
  render()
}
function naechsterTag() {
  app.tag++
  const s = falten(app.c)
  befehl([{ t: 'zeit', minute: Math.max((app.tag - 1) * 1440 + 540, s.minute) }, ...erneuerungen(s, app.tag)], 'Ich ruhe bis zum Morgen.', 'Ein neuer Tag beginnt.')
  if (falten(app.c).hier === app.halle) brettLesen()
}
function editLetzterZug() {
  const i = app.c.msgs.map(m => m.rolle).lastIndexOf('spieler')
  if (i < 0) return
  bearbeite(app.c, i, [], '(bearbeitet: Ich tue doch nichts.)')
  antwort(app.c, [], 'Der Erzähler schreibt die Szene neu.')
  app.meldung = 'Letzte Spielernachricht bearbeitet: Ihre Engine-Entscheidungen sind verworfen, der spätere Verlauf ist inaktiv.'
  render()
}

// ---------------------------------------------------------------- Rendern
function render() {
  const s = falten(app.c)
  for (const q of Object.values(s.vertraege)) for (const st of q.schritte) if (st.frage === 'ORT' && st.name) SCHRITTNAMEN.set(st.ort, st.name)
  const b = brett(s, app.halle)
  const halle = HALLEN.find(h => h.id === app.halle)
  $('#status').replaceChildren(
    el('span', {}, `Tag ${app.tag}`), el('span', {}, `Ort: ${ortName(s.hier)}`), el('span', {}, `Gold ${s.gold}`), el('span', {}, `XP ${s.xp}`),
    el('span', {}, `Auszahlungen ${s.auszahlungen}`))
  $('#meldung').textContent = app.meldung
  $('#meldung').className = app.meldung.startsWith('Abgelehnt') ? 'warn' : ''
  // Brett
  const kopf = el('div', { class: 'brettkopf' },
    el('h2', {}, `Gildenbrett · ${halle.name}`),
    el('div', { class: 'unter' }, `${REICH[halle.reich] ?? halle.reich} · ${halle.zeile ?? ''}`),
    !ENGINE_HALLEN.has(app.halle) && el('div', { class: 'hinweis' }, 'Atlas-Halle: Im heutigen Engine-Stand gibt es hier keine Gildenhalle (Integrationsfrage).'),
    ...lagenZeilen(s))
  const karten = b.offen.map(v => karteEl(s, v))
  const fuss = el('div', { class: 'fuss' },
    ...app.notizen.map(n => el('div', { class: 'notiz' }, `Räumung: ${n}`)),
    ...b.abgenommen.map(a => el('div', { class: 'ab' }, `Abgenommen: ${a.titel} – ${grund(a.warum)}`)))
  $('#brett').replaceChildren(kopf, el('div', { class: 'karten' }, karten.length ? karten : el('p', { class: 'leer' }, 'Keine offenen Aushänge. „Brett lesen“ in der Halle oder den nächsten Tag abwarten.')), fuss)
  // Questbuch
  const aktiv = Object.values(s.vertraege).filter(q => ['aktiv', 'erledigt', 'aufgegeben'].includes(q.status))
  $('#buch').replaceChildren(el('h3', {}, 'Questbuch'), ...(aktiv.length ? aktiv.map(q => {
    const a = ansicht(s, q)
    return el('button', { class: `eintrag ${app.wahl === q.id ? 'an' : ''}`, on: { click: () => { app.wahl = q.id; render() } } },
      el('span', { class: `siegel s-${a.siegel.toLowerCase().replace(/ /g, '-')}` }, SIEGEL[a.siegel] ?? a.siegel), ' ', q.titel)
  }) : [el('p', { class: 'leer' }, 'Noch kein Vertrag angenommen.')]))
  // Detail und Spielpult
  const q = s.vertraege[app.wahl]
  $('#detail').replaceChildren(...(q ? detailEl(s, q) : [el('p', { class: 'leer' }, 'Einen Aushang oder Vertrag wählen.')]).filter(Boolean))
  $('#pult').replaceChildren(...pultEl(s, q).filter(Boolean))
  $('#protokoll').replaceChildren(...protokollEl(s))
}
const SIEGEL = { OFFEN: 'offen', BEREIT: 'bereit', TEILSTUFE: 'Teilstufe', 'NUR TEILSTUFE': 'nur noch Teilstufe', 'UNERFÜLLBAR': 'unerfüllbar', erledigt: 'erledigt', aufgegeben: 'aufgegeben', gelistet: 'Aushang' }

function lagenZeilen(s) {
  return lagenFuer(s, app.halle).map(l => el('div', { class: 'lage' },
    el('b', {}, `Lage: ${l.name}`), l.stufenname ? ` · ${l.stufenname}` : '', l.text ? ` – ${l.text}` : '',
    l.ohneEingreifen ? el('div', { class: 'klein' }, `Ohne Eingreifen: ${l.ohneEingreifen}`) : null))
}

function karteEl(s, v) {
  const k = kartenzeile(v)
  const [slot, slotText] = SLOT[k.slot] ?? SLOT.F
  const rest = k.bisTag - app.tag
  return el('button', { class: `karte slot-${k.slot} ${app.wahl === v.id ? 'an' : ''} ${k.seltenheit !== 'gewoehnlich' ? 'rar' : ''}`, on: { click: () => { app.wahl = v.id; render() } }, title: slotText },
    el('div', { class: 'kopfzeile' }, el('span', { class: 'slot' }, slot), el('span', { class: 'art' }, ART[k.art] ?? k.art), k.seltenheit !== 'gewoehnlich' && el('span', { class: 'rarzeichen' }, '✦ selten')),
    el('div', { class: 'titel' }, k.titel),
    el('div', { class: 'ort' }, k.ort ?? ''),
    el('div', { class: 'werte' }, el('span', { class: `stufe g${Math.min(4, Math.ceil(k.stufe / 3.6))}` }, `L${k.stufe}`), ` ${k.gefahr} · ${k.typ}`),
    el('div', { class: 'lohn' }, `${k.gold} G · ${k.xp} XP`, k.wege > 1 ? ` · ${k.wege} Wege` : '', k.teil ? ' · Teilstufe' : ''),
    ...paarZeilen(s, v),
    // Kern v2.2 (R30): Geht am gelisteten Aushang nur noch die Teilstufe, sagt die Karte das, bevor jemand annimmt.
    v.hinweis && el('div', { class: 'klein hinweis' }, `${v.hinweis}: Alle Vollwege sind verbaut, nur die Teilstufe zahlt noch.`),
    el('div', { class: 'dauer' }, rest <= 0 ? 'hängt heute zum letzten Mal' : `hängt noch ${rest + 1} Tage`))
}
/** Entscheidungspaare und Paarverträge sichtbar machen: Die Wahl steht am Brett, nicht in einem Menü. */
function paarZeilen(s, v) {
  const gegen = Object.values(s.vertraege).filter(o => o.id !== v.id && o.status === 'gelistet' && o.halle === v.halle
    && (v.exklusiv ?? []).some(x => x.startsWith('lage:') && o.exklusiv?.includes(x)))
  const zu = v.karte?.paarVon && s.vertraege[v.karte.paarVon]
  const mit = Object.values(s.vertraege).filter(o => o.karte?.paarVon === v.id && o.status === 'gelistet')
  return [...gegen.map(o => el('div', { class: 'klein paar' }, `⇄ schließt „${o.titel}“ aus`)),
    zu ? el('div', { class: 'klein paar' }, `＋ zweiter Auftraggeber zu „${zu.titel}“`) : null,
    ...mit.map(o => el('div', { class: 'klein paar' }, `＋ dazu: „${o.titel}“`))].filter(Boolean)
}

function detailEl(s, q) {
  const a = ansicht(s, q)
  const k = kartenzeile(q)
  const sperre = q.status === 'gelistet' ? machbar(s, q) : null
  const out = [
    el('div', { class: 'dkopf' }, el('span', { class: `siegel s-${a.siegel.toLowerCase().replace(/ /g, '-')}` }, SIEGEL[a.siegel] ?? a.siegel), el('h3', {}, q.titel)),
    el('div', { class: 'unter' }, `${ART[q.art] ?? q.art} · L${q.stufe} · ${gefahrwort(q.stufe)} · ${q.typ}${k.ort ? ' · ' + k.ort : ''}`),
    k.aushang && el('blockquote', {}, k.aushang),
    el('h4', {}, 'Woran die Gilde misst'),
    el('ul', { class: 'schritte' }, ...a.schritte.map(st => el('li', { class: st.erfuellt ? 'ok' : st.unmoeglich ? 'nein' : '' },
      el('span', { class: 'mark' }, st.erfuellt ? '✓' : st.unmoeglich ? '✗' : '○'), ` ${st.text}`, !st.erfuellt && st.warum ? el('small', {}, ` – ${st.warum}`) : ''))),
    a.schritte.length < q.schritte.length && q.status !== 'erledigt' ? el('p', { class: 'klein' }, `${q.schritte.length - a.schritte.length} weitere Ziele zeigen sich unterwegs.`) : null,
    el('h4', {}, 'Lösungswege und Lohn'),
    el('ul', { class: 'wege' }, ...a.wege.map(w => el('li', { class: w.bereit ? 'ok' : w.verbaut ? 'nein' : '' }, `${w.name}: ${w.gold} G · ${w.xp} XP`, w.bereit ? ' – bereit' : w.verbaut ? ' – verbaut' : '')),
      a.teil ? el('li', { class: a.teil.erreicht ? 'ok' : '' }, `Teilstufe (${a.teil.name}): ${a.teil.gold} G · ${a.teil.xp} XP`) : null),
    k.ohneEingreifen && el('p', { class: 'klein' }, `Ohne Eingreifen: ${k.ohneEingreifen}`),
    q.ergebnis && el('p', { class: 'ergebnis' }, `Abgerechnet: ${q.ergebnis.stufe} · ${q.ergebnis.gold} G · ${q.ergebnis.xp} XP`)
  ]
  if (q.status === 'gelistet') out.push(el('div', { class: 'knoepfe' },
    el('button', { class: 'go', disabled: !!sperre || s.hier !== q.halle, on: { click: () => befehl([{ t: 'annahme', id: q.id }], `Ich nehme „${q.titel}“ an.`) } }, 'Annehmen'),
    sperre && el('small', {}, grund(sperre))))
  return out
}

function knopf(text, fn, klasse = '') { return el('button', { class: klasse, on: { click: fn } }, text) }

function pultEl(s, q) {
  const allg = el('div', { class: 'gruppe' }, el('h4', {}, 'Zeit und Ort'),
    knopf('Brett lesen', brettLesen), knopf('Nächster Morgen', naechsterTag),
    knopf('+3 Stunden', () => befehl([{ t: 'zeit', minute: s.minute + 180 }], 'Ich warte drei Stunden.')),
    s.hier !== app.halle && knopf('Zur Halle reisen', () => befehl([{ t: 'reise', nach: app.halle }], 'Ich kehre zur Gildenhalle zurück.')))
  const revision = el('div', { class: 'gruppe' }, el('h4', {}, 'Erzähler und Revisionen'),
    knopf('Erzähler: „Auftrag erledigt!“', () => erzaehler([{ t: 'behauptung', text: 'Alaric hat alles erledigt.' }], 'Alaric hat alles erledigt und wird bejubelt.')),
    knopf('Swipe: andere Antwort', () => erzaehler([], 'Eine andere Fassung derselben Szene.')),
    knopf('Edit: letzten Spielerzug zurücknehmen', editLetzterZug),
    knopf('Neu laden', () => { app.c = neuLaden(app.c); app.meldung = 'Neu geladen: Zustand vollständig aus dem Verlauf gefaltet.'; render() }))
  const ebenen = nachbarschaft(WELT, app.halle).ebenen.filter(e => e.rang === (app.rang ?? 'F') && s.ebenen[e.ebene] && !s.ebenen[e.ebene].geraeumt && !e.versiegelt)
  const welt = ebenen.length ? el('div', { class: 'gruppe' }, el('h4', {}, 'Welt'), ...ebenen.map(e => {
    const f = s.ebenen[e.ebene]
    return knopf(`Fremde Kompanie räumt ${e.name}`, () => befehl(f.felder.filter(x => !f.fortschritt?.[x])
      .map(feld => ({ t: 'ebene.feld', ebene: e.ebene, instanz: f.instanz, feld, von: 'fremd' })), 'In der Halle erzählt man von einer anderen Kompanie.'), 'warn')
  })) : null
  if (!q || q.status !== 'aktiv') return [allg, welt, revision].filter(Boolean)
  const v = auswerten(s, q)
  const g = [el('h4', {}, `Spielpult: ${q.titel}`)]
  const orte = new Set()
  const sichtbar = new Set(ansicht(s, q).schritte.map(x => x.id))
  for (const st of q.schritte) if (st.frage === 'ORT' && sichtbar.has(st.id)) orte.add(JSON.stringify([st.ort, ortName(st.ort, st)]))
  for (const [id, name] of [...orte].map(x => JSON.parse(x))) if (id !== s.hier) {
    g.push(knopf(`Reisen: ${name}`, () => befehl([{ t: 'reise', nach: id }], `Ich mache mich auf den Weg (Ziel: ${name}).`)))
    g.push(knopf(`Erzählt: Ankunft ${name}`, () => erzaehler([{ t: 'reise', nach: id }], `Am Abend erreicht Alaric ${name}.`), 'erz'))
  }
  // gebundene Wesen und Dinge dieses Vertrags. Kern v2.2 (R19/R20): An Bühnenwesen und an Dingen an einem Ort handelt Alaric nur
  // dort, wo sie sind; das Pult bietet dann zuerst die Engine-Reise an (eine erzählte Ankunft bringt ihn nicht hin).
  const gereist = new Set([...orte].map(x => JSON.parse(x)[0]))
  const hin = (ort, t) => { if (!ort || ort === s.hier || gereist.has(ort)) return; gereist.add(ort)
    g.push(knopf(`Reisen zu ${t}: ${ortName(ort)}`, () => befehl([{ t: 'reise', nach: ort }], `Ich gehe dorthin, wo ${t} ist.`))) }
  const wesen = Object.values(s.wesen).filter(w => w.id.startsWith(`q.${q.id}.`))
  for (const w of wesen) if (w.lebt || w.ende) hin(w.ort, w.name ?? w.id)
  for (const d of Object.values(s.dinge).filter(d => d.id.startsWith(`q.${q.id}.`))) {
    const h = d.halter, ort = s.wesen[h] ? s.wesen[h].ort : /^(pc|gilde|verloren)$|^(haendler|anker)\./.test(h) || s.dinge[h] ? null : h
    hin(ort, d.name ?? d.id)
  }
  const gleich = n => wesen.filter(x => x.name === n).length > 1
  for (const w of wesen) {
    const t = (w.name ?? w.id) + (gleich(w.name) ? ` ${w.id.slice(-1)}` : '')
    if (w.lebt && !w.ende) {
      if (w.rolle === 'schuetzling') {
        g.push(knopf(s.gefolge.has(w.id) ? `${t}: bleibt zurück` : `${t}: folgt Alaric`, () => befehl([{ t: 'folgt', id: w.id, an: !s.gefolge.has(w.id) }], s.gefolge.has(w.id) ? `Warte hier, ${t}.` : `${t}, komm mit mir.`)))
        g.push(knopf(`${t} fällt im Kampf`, () => befehl([{ t: 'stirbt', id: w.id }], 'Der Kampf ist hart.'), 'warn'))
      } else {
        g.push(knopf(`${t}: getötet`, () => befehl([{ t: 'ende', id: w.id, wie: 'getoetet', von: 'pc' }], `Ich greife ${t} an.`)))
        g.push(knopf(`${t}: flieht`, () => befehl([{ t: 'ende', id: w.id, wie: 'geflohen', von: 'pc' }], `Ich treibe ${t} in die Flucht.`)))
        g.push(knopf(`${t}: ergibt sich`, () => befehl([{ t: 'ende', id: w.id, wie: 'ergeben', von: 'pc' }], `Ergib dich, ${t}!`)))
        g.push(knopf(`Fremde erledigen ${t}`, () => befehl([{ t: 'ende', id: w.id, wie: 'getoetet', von: 'fremd' }], 'Ich beobachte das Lager.'), 'warn'))
      }
      g.push(knopf(`Erzählt: zweite „${t}“`, () => erzaehler([{ t: 'wesen', id: `npc.erzaehlt.${++app.zaehler}`, name: t }], `Da steht noch jemand, der aussieht wie ${t}.`), 'erz'))
    } else if (w.ende?.wie === 'ergeben') {
      g.push(knopf(s.gefolge.has(w.id) ? `${t}: bleibt zurück` : `${t}: folgt als Gefangene(r)`, () => befehl([{ t: 'folgt', id: w.id, an: !s.gefolge.has(w.id) }], 'Mitkommen.')))
    }
  }
  for (const d of Object.values(s.dinge).filter(d => d.id.startsWith(`q.${q.id}.`))) {
    const t = d.name ?? d.id
    if (d.halter !== 'pc' && d.halter !== 'verloren' && d.halter !== 'gilde') g.push(knopf(`Nehmen: ${t}`, () => befehl([{ t: 'gibt', id: d.id, an: 'pc' }], `Ich nehme ${t}.`)))
    if (d.halter === 'pc') {
      g.push(knopf(`Verkaufen: ${t}`, () => befehl([{ t: 'gibt', id: d.id, an: 'haendler.markt' }], `Ich verkaufe ${t}.`), 'warn'))
      if (s.hier === app.halle) g.push(knopf(`Am Schalter abgeben: ${t}`, () => befehl([{ t: 'gibt', id: d.id, an: 'gilde' }], `Ich lege ${t} auf den Schalter.`)))
      g.push(knopf(`Verlieren: ${t}`, () => befehl([{ t: 'gibt', id: d.id, an: 'verloren' }], 'Der Fluss reißt mir etwas aus der Hand.'), 'warn'))
    }
    if (d.halter === 'haendler.markt') g.push(knopf(`Zurückkaufen: ${t}`, () => befehl([{ t: 'gibt', id: d.id, an: 'pc' }], `Ich kaufe ${t} zurück.`)))
  }
  g.push(knopf('Kaufen: ein ähnliches Ersatzstück', () => befehl([{ t: 'ding', id: `kauf.${++app.zaehler}`, name: 'Ersatzstück', halter: 'pc' }], 'Ich kaufe etwas, das ähnlich aussieht.'), 'warn'))
  for (const st of q.schritte.filter(x => x.frage === 'WAHL' && sichtbar.has(x.id)))
    for (const o of st.optionen) g.push(knopf(`Entscheiden: ${o.replace(/_/g, ' ')}`, () => befehl([{ t: 'wahl', id: q.id, schritt: st.id, option: o }], `Meine Entscheidung: ${o.replace(/_/g, ' ')}.`)))
  for (const st of q.schritte.filter(x => x.frage === 'AUSGANG' && x.familie)) {
    const neu = () => `wild.${st.familie}.${++app.zaehler}`
    g.push(knopf(`Engine-Kampf: 1 Tier erlegt (${st.gebiet})`, () => { const id = neu(); befehl([{ t: 'wesen', id, familie: st.familie, gebiet: st.gebiet, stufe: Math.max(st.minStufe ?? 1, q.stufe) }, { t: 'ende', id, wie: 'getoetet', von: 'pc' }], 'Ich jage.') }))
    g.push(knopf('Fremde erlegen ein Tier', () => { const id = neu(); befehl([{ t: 'wesen', id, familie: st.familie, gebiet: st.gebiet, stufe: q.stufe }, { t: 'ende', id, wie: 'getoetet', von: 'fremd' }], 'Ich sehe anderen Jägern zu.') }, 'warn'))
    g.push(knopf('Erzählt: Tier erlegt', () => erzaehler([{ t: 'wesen', id: neu(), familie: st.familie, gebiet: st.gebiet, stufe: q.stufe }, { t: 'behauptung', text: 'erlegt' }], 'Alaric erlegt ein weiteres Tier.'), 'erz'))
  }
  for (const st of q.schritte.filter(x => x.frage === 'AUSGANG' && x.ebene)) {
    const f = s.ebenen[st.ebene]
    if (f && !f.geraeumt) for (const feld of f.felder.filter(x => !f.fortschritt?.[x])) {
      g.push(knopf(`Ebene: ${feld} (Alaric)`, () => befehl([{ t: 'ebene.feld', ebene: st.ebene, instanz: f.instanz, feld, von: 'pc' }], `Ich kämpfe mich zu ${feld} vor.`)))
      g.push(knopf(`Ebene: ${feld} (Fremde)`, () => befehl([{ t: 'ebene.feld', ebene: st.ebene, instanz: f.instanz, feld, von: 'fremd' }], 'Eine andere Kompanie ist schneller.'), 'warn'))
    }
  }
  g.push(el('div', { class: 'knoepfe' },
    knopf('Abgeben', () => befehl([{ t: 'abgabe', id: q.id }], `Ich gebe „${q.titel}“ ab.`), 'go'),
    q.teil && knopf('Teilstufe abgeben', () => befehl([{ t: 'abgabe', id: q.id, teil: true }], 'Ich gebe ab, was ich habe.')),
    knopf('Aufgeben', () => befehl([{ t: 'aufgabe', id: q.id }], 'Ich gebe den Auftrag zurück.'), 'warn')))
  g.push(el('p', { class: 'klein' }, v.bereit ? `Bereit über „${v.weg.name}“.` : v.unmoeglich ? (v.teil ? 'Vollwege verbaut; die Teilstufe ist erreichbar.' : 'Alle Wege verbaut.') : 'Offen.'))
  return [allg, welt, el('div', { class: 'gruppe' }, ...g), revision].filter(Boolean)
}

function protokollEl(s) {
  const z = []
  app.c.msgs.slice(-12).forEach(m => {
    const sw = m.swipes[m.sel]
    const ev = sw.ereignisse.filter(e => e.t !== 'aushang').map(e => e.t === 'buehne' ? `Bühne: ${e.fakt}` : e.t).join(', ')
    z.push(el('div', { class: `msg ${m.rolle}` }, el('b', {}, m.rolle === 'spieler' ? 'Spieler' : `Erzähler${m.swipes.length > 1 ? ` (Variante ${m.sel + 1}/${m.swipes.length})` : ''}`), ` ${sw.text}`,
      ev ? el('small', {}, ` [${ev}]`) : ''))
  })
  const ab = s.abgelehnt.slice(-6).map(x => el('div', { class: 'msg nein' }, el('b', {}, 'Engine lehnt ab:'), ` ${x.t} – ${grund(x.warum)}`))
  return [el('h4', {}, 'Verlauf (aktiver Zweig)'), ...z, ...(ab.length ? [el('h4', {}, 'Abgelehnt'), ...ab] : [])]
}

// ---------------------------------------------------------------- Start
function steuerung() {
  const halleSel = el('select', { id: 'halle', on: { change: e => { app.halle = e.target.value; neueKampagne() } } },
    ...HALLEN.map(h => el('option', { value: h.id, selected: h.id === app.halle }, `${h.name} · ${REICH[h.reich]}${ENGINE_HALLEN.has(h.id) ? '' : ' (Atlas)'}`)))
  const saat = el('input', { id: 'saat', value: app.saat, size: 12, on: { change: e => { app.saat = e.target.value || 'kampagne-1'; neueKampagne() } } })
  const rang = el('select', { id: 'rang', on: { change: e => { app.rang = e.target.value; neueKampagne() } } }, el('option', { value: 'F' }, 'Rang F'), el('option', { value: 'E' }, 'Rang E'))
  $('#steuer').replaceChildren(el('label', {}, 'Halle ', halleSel), el('label', {}, 'Kampagnensaat ', saat), rang, knopf('Neue Kampagne', neueKampagne))
}
steuerung()
neueKampagne()
globalThis.__avereth = { app, falten, render }
