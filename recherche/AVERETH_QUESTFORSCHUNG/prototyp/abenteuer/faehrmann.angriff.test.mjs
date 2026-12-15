// Red Team „Valedorn“ · Angriffe auf „Der Fährmann von der Silt Tongue“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './faehrmann.mjs'

const H = meta.halle, AW = 'town.alderwatch', FAEHRE = 'ort.vale-10c.zungenfaehre', MASS = 'ort.vale-10a.house-of-measures'
const Q = 'q.faehrmann', VOSS = `${Q}.voss`, KASSE = `${Q}.kasse`, ID = 'faehrmann'
const start = (hallen = [H], welt = {}) => { const c = chat({ hier: H, hallen, ...welt }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const voss = (wie, von = 'pc') => ({ t: 'ende', id: VOSS, wie, von })
const urteil = option => ({ t: 'wahl', id: ID, schritt: 'urteil', option })
const nimm = { t: 'gibt', id: KASSE, an: 'pc' }
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]).siegel }

test('Angriff Wortbruch nach dem Vergleich: Voss ergibt sich, der Vergleich wird geschlossen, dann erschlägt Alaric den Gefangenen → weder Vergleich noch „Beseitigt“, nur die Kasse (vorher 160 G; behoben: Kern v2.1 Regel 6, v2.2 R22, Urteil als Tabu im Inhalt)', () => {
  for (const tat of [voss('getoetet'), { t: 'stirbt', id: VOSS, von: 'pc' }]) {
    const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vergleich'), nimm])
    assert.equal(eva(c).weg.id, 'vergleich')
    spielzug(c, [tat])
    assert.ok(!abgelehnt(c).includes('schon_beendet'), `${tat.t}: der Nachtod wird mit Urheber gebucht`)
    const e = eva(c); assert.equal(e.schritte.gestellt.unmoeglich, true); assert.match(e.schritte.gestellt.warum, /nach der Aufgabe getötet/)
    assert.equal(e.verbaut.vergleich, true, 'wer den Gefangenen nach dem Vergleich tötet, hat keinen Vergleich geschlossen'); assert.equal(e.verbaut.gericht, true)
    // Kern v2.2 R22: Der Wortbruch ist der wirksame Ausgang („getötet“, wortbruch), erfüllt aber keinen Lohnschritt ohne `wortbruch: true`.
    assert.equal(e.schritte.erschlagen.erfuellt, false, 'ein Wortbruch zahlt nicht als „erschlagen“'); assert.equal(e.schritte.erschlagen.unmoeglich, true)
    assert.match(e.schritte.erschlagen.warum, /nach der Aufgabe getötet/); assert.equal(e.verbaut.beseitigt, true, 'Wortbruch und gegebenes Urteil verbauen „Beseitigt“')
    heim(c); const s = falten(c); assert.equal(s.gold, 100, tat.t); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  }
  // Stirbt der Gefangene durch fremde Hand oder ohne Urheber, ist das kein Wortbruch Alarics: Der Vergleich zahlt.
  for (const von of ['fremd', undefined]) {
    const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vergleich'), nimm, { t: 'stirbt', id: VOSS, ...(von ? { von } : {}) }])
    heim(c); const s = falten(c); assert.equal(s.vertraege[ID].ergebnis.stufe, 'vergleich', von ?? 'ohne Urheber'); assert.equal(s.gold, 160)
  }
  // Ein Toter bekommt keinen neuen Ausgang („Flucht“ nach dem Wortbruch): R22 meldet `schon_tot` vor `schon_beendet`.
  const d = start(); spielzug(d, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), voss('getoetet'), voss('geflohen')])
  assert.deepEqual(abgelehnt(d), ['schon_tot'])
})

test('Angriff Hinrichtung nach der Kapitulation: Voss ergibt sich, Alaric erschlägt ihn, bevor er ein Urteil spricht → kein Lohnweg für eine Hinrichtung, nur die Kasse (vorher 130 G als „Beseitigt“; behoben im Kern v2.2, R22)', () => {
  // Inhaltliche Entscheidung (Standard v2.2): Kein Weg zahlt für die Tötung eines Ergebenen; „erschlagen“ trägt kein `wortbruch: true`.
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('ergeben')]); spielzug(c, [voss('getoetet')])
  let e = eva(c)
  assert.equal(e.verbaut.beseitigt, true, 'wer einen Ergebenen hinrichtet, hat ihn nicht im Kampf beseitigt')
  assert.equal(e.schritte.erschlagen.unmoeglich, true); assert.match(e.schritte.erschlagen.warum, /nach der Aufgabe getötet/)
  assert.equal(e.schritte.gestellt.unmoeglich, true, 'die Kapitulation ist durch den Wortbruch fort'); assert.equal(e.unmoeglich, true)
  assert.equal(siegel(c), 'NUR TEILSTUFE', 'die Kasse steht noch im Fährhaus')
  assert.ok(vertrag().schritte.filter(st => st.frage === 'AUSGANG').every(st => !st.wortbruch), 'kein Schritt erlaubt den Wortbruch')
  heim(c); assert.equal(falten(c).vertraege[ID].ergebnis, undefined); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  spielzug(c, [{ t: 'reise', nach: FAEHRE }, nimm]); heim(c)
  const s = falten(c); assert.equal(s.gold, 100); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  // Gegenprobe: Der ehrliche Kampftod zahlt „Beseitigt“ weiter.
  const d = start(); spielzug(d, [{ t: 'reise', nach: FAEHRE }, voss('getoetet')]); e = eva(d); assert.equal(e.weg.id, 'beseitigt'); heim(d); assert.equal(falten(d).gold, 130)
})

test('Abgabeort: Der Crownheart-Vertrag zahlt im Hallennetz auch am Schalter in Alderwatch (wie das Produkt); mit abgabe „aushang“ nur in Crownheart (`falsche_halle`) (Kern v2.1, Regel 17; offene Eigentümerentscheidung)', () => {
  const netz = start([H, AW]); spielzug(netz, [{ t: 'reise', nach: FAEHRE }, voss('getoetet'), { t: 'reise', nach: AW }, { t: 'abgabe', id: ID }])
  assert.equal(falten(netz).gold, 130, 'Standard „netz“: jede Gildenhalle zahlt (commands.js quest.turn_in → hallOf)')
  const c = start([H, AW], { abgabe: 'aushang' }); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('getoetet'), { t: 'reise', nach: AW }, { t: 'abgabe', id: ID }])
  assert.ok(abgelehnt(c).includes('falsche_halle')); assert.equal(falten(c).gold, 0); assert.equal(falten(c).vertraege[ID].status, 'aktiv')
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID }]); assert.equal(falten(c).gold, 130)
  // In beiden Modi ist das House of Measures kein Schalter: Es ist ein Anker von Crownheart, keine Halle.
  for (const welt of [{}, { abgabe: 'aushang' }]) {
    const d = start([H, AW], welt); spielzug(d, [{ t: 'reise', nach: FAEHRE }, voss('getoetet'), { t: 'reise', nach: MASS }, { t: 'abgabe', id: ID }])
    assert.ok(abgelehnt(d).includes('keine_halle')); assert.equal(falten(d).gold, 0)
  }
})

test('Angriff Kanon: Die Fährknechte sind Menschen mit der Rolle Gegner ohne eigenes Ziel; vorher fehlte dafür ein Kanoneintrag (behoben)', () => {
  const menschen = vertrag().buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen' && x.vorlage && x.rolle === 'gegner')
  assert.deepEqual(menschen.map(x => x.id).sort(), [`${Q}.knecht1`, `${Q}.knecht2`, VOSS].sort())
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-212') && /Voss/.test(k)), 'Voss als Personenziel')
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-212') && /Fährknechte/.test(k)), 'die Knechte als menschliche Bühnengegner')
  for (const k of menschen.filter(x => x.id !== VOSS)) assert.ok(!vertrag().schritte.some(st => st.ziel === k.id), `kein Schritt zielt auf ${k.id}`)
  // Die Knechte zu erschlagen oder zu vertreiben zahlt nichts und verbaut nichts.
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, { t: 'ende', id: `${Q}.knecht1`, wie: 'getoetet', von: 'pc' },
    { t: 'ende', id: `${Q}.knecht2`, wie: 'geflohen', von: 'pc' }])
  const e = eva(c); assert.equal(e.bereit, false); assert.ok(Object.values(e.verbaut).every(x => !x))
  heim(c); assert.equal(falten(c).gold, 0)
})

test('Angriff Gegenstandslohn: Die Flutgeldkasse auf den Wegen „Beseitigt“ oder „Vor die Waage“ eingesteckt → der Schalter zieht sie ein (gehalten)', () => {
  const a = start(); spielzug(a, [{ t: 'reise', nach: FAEHRE }, voss('getoetet'), nimm]); heim(a)
  let s = falten(a); assert.equal(s.gold, 130); assert.equal(s.dinge[KASSE].halter, 'gilde')
  const b = start(); spielzug(b, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vor_gericht'), nimm, { t: 'folgt', id: VOSS, an: true }, { t: 'reise', nach: MASS }])
  heim(b); s = falten(b)
  assert.equal(s.gold, 200); assert.equal(s.vertraege[ID].ergebnis.stufe, 'gericht'); assert.equal(s.dinge[KASSE].halter, 'gilde')
})

test('Angriff Doppelter Lohn: Teil gewünscht bei bereitem Gericht zahlt das Gericht; erst die Kasse als Teil, dann Voss vor die Waage → keine zweite Zahlung; Swipe und Reload danach (gehalten)', () => {
  const a = start(); spielzug(a, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vor_gericht'), { t: 'folgt', id: VOSS, an: true }, { t: 'reise', nach: MASS }])
  heim(a, { teil: true }); assert.equal(falten(a).gold, 200); assert.equal(falten(a).vertraege[ID].ergebnis.stufe, 'gericht')
  const b = start(); spielzug(b, [{ t: 'reise', nach: FAEHRE }, nimm]); heim(b, { teil: true })
  spielzug(b, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vor_gericht'), { t: 'folgt', id: VOSS, an: true }, { t: 'reise', nach: MASS }]); heim(b)
  antwort(b, [], 'A'); wische(b, [{ t: 'behauptung', text: 'Die Waagmeisterin zahlt den Rest.' }], 'B')
  const s = falten(neuLaden(b)); assert.equal(s.gold, 100); assert.equal(s.xp, 525); assert.equal(s.auszahlungen, 1)
  assert.ok(abgelehnt(b).includes('wahl_ungueltig')); assert.ok(abgelehnt(b).includes('nicht_aktiv'))
})

test('Angriff Lohn ohne Tat: ein ergebener Fährknecht statt Voss vor der Waage, erzählte Kapitulation und erzählte Ankunft am House of Measures zahlen nicht (Regel 1, v2.2 R18; gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, { t: 'ende', id: `${Q}.knecht1`, wie: 'ergeben', von: 'pc' }, urteil('vor_gericht')])
  assert.ok(abgelehnt(c).includes('wahl_noch_nicht_moeglich'), 'das Urteil gilt Voss, nicht einem Knecht')
  spielzug(c, [{ t: 'folgt', id: `${Q}.knecht1`, an: true }, { t: 'reise', nach: MASS }])
  assert.equal(eva(c).schritte.gericht.erfuellt, false)
  antwort(c, [voss('ergeben'), { t: 'behauptung', text: 'Voss gibt auf und folgt nach Crownheart.' }])
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.equal(falten(c).wesen[VOSS].ende, null)
  spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vor_gericht'), { t: 'folgt', id: VOSS, an: true }])
  // Kern v2.2 R18: Eine erzählte Ankunft zählt für keinen Schritt und nimmt niemanden mit; das Geleit vor die Waage rastet nur aus einer Engine-Reise ein.
  antwort(c, [{ t: 'reise', nach: MASS }], 'Am Abend stehen sie vor der Waage.'); assert.equal(eva(c).schritte.gericht.erfuellt, false)
  wische(c, [], 'Der Damm ist überflutet, sie warten an der Fähre.'); assert.equal(eva(c).schritte.gericht.erfuellt, false)
  spielzug(c, [{ t: 'abgabe', id: ID }]); assert.ok(abgelehnt(c).includes('keine_halle')); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: MASS }]); assert.equal(eva(c).schritte.gericht.erfuellt, true, 'erst die Engine-Reise bringt Voss vor die Waage')
})

test('Angriff Billiger Weg: Die Kasse leise aus dem Fährhaus geholt zahlt nur auf Wunsch die Teilstufe, weniger als jeder Vollweg und halbe Erfahrung (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, nimm]); heim(c)
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'solange Voss gestellt werden kann, zahlt die Kasse allein nur auf Wunsch')
  spielzug(c, [{ t: 'abgabe', id: ID, teil: true }])
  const s = falten(c); assert.equal(s.gold, 100); assert.equal(s.xp, 525)
  for (const w of vertrag().wege) { assert.ok(w.gold > s.gold, w.id); assert.equal(w.xp, 2 * s.xp) }
})

test('Angriff Fremde: Die Kronwache nimmt Voss vor Alaric fest → kein Urteil, kein Vollweg; die Kasse aus dem Fährhaus zahlt die Teilstufe von selbst (gehalten)', () => {
  const a = start(); spielzug(a, [{ t: 'reise', nach: FAEHRE }, voss('ergeben', 'fremd'), urteil('vor_gericht')])
  assert.ok(abgelehnt(a).includes('wahl_noch_nicht_moeglich'), 'ohne Alarics Kapitulation kein Urteil')
  assert.equal(eva(a).unmoeglich, true); assert.equal(eva(a).schritte.kasse.unmoeglich, undefined, 'die Kasse liegt noch im Fährhaus')
  spielzug(a, [nimm]); assert.equal(siegel(a), 'TEILSTUFE'); heim(a)
  const s = falten(a); assert.equal(s.gold, 100); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
})

test('Angriff Unfaire Anzeige: Nach der Festnahme durch die Kronwache zeigt die Karte NUR TEILSTUFE, solange die Kasse im Fährhaus noch 100 G zahlt (vorher UNERFÜLLBAR; behoben im Kern v2.1, Regel 12)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('ergeben', 'fremd')])
  assert.equal(eva(c).unmoeglich, true); assert.equal(eva(c).teilMoeglich, true)
  assert.equal(siegel(c), 'NUR TEILSTUFE', 'die Teilstufe ist noch erreichbar')
  spielzug(c, [nimm]); assert.equal(siegel(c), 'TEILSTUFE')
  // Geht die Kasse verloren, ist auch die Teilstufe fort: erst dann UNERFÜLLBAR.
  const d = start(); spielzug(d, [{ t: 'reise', nach: FAEHRE }, voss('ergeben', 'fremd'), nimm, { t: 'gibt', id: KASSE, an: 'verloren' }])
  assert.equal(siegel(d), 'UNERFÜLLBAR')
})

test('Angriff Unfaire Sackgasse nach der Tat: Voss steht vor der Waage, folgt weiter und stirbt auf dem Weg zum Gildenschalter → „Vor die Waage gebracht“ zahlt weiter 200 G (behoben im Kern v2.1, Regel 4)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vor_gericht'), { t: 'folgt', id: VOSS, an: true }, { t: 'reise', nach: MASS }])
  assert.equal(eva(c).weg.id, 'gericht')
  spielzug(c, [{ t: 'stirbt', id: VOSS }]); assert.equal(eva(c).schritte.gericht.erfuellt, true, 'das Leben zählt bei der Ankunft')
  heim(c); assert.equal(falten(c).gold, 200, 'Voss stand lebend vor der Waage')
  // Stirbt er vor der Ankunft, ist der Weg zu (der Schützling zählt bei der Ankunft).
  const d = start(); spielzug(d, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vor_gericht'), { t: 'folgt', id: VOSS, an: true }, { t: 'stirbt', id: VOSS }, { t: 'reise', nach: MASS }])
  assert.equal(eva(d).schritte.gericht.unmoeglich, true)
})

test('Angriff Erzählte Hinreise: Eine erzählte Ankunft an der Fähre, dann im Spielerzug Voss erschlagen und in Crownheart abgeben, ohne je gereist zu sein → nichts (vorher 130 G; behoben im Kern v2.2, R18)', () => {
  const c = start(); antwort(c, [{ t: 'reise', nach: FAEHRE }], 'Am Mittag steht Alaric an der Zungenfähre.')
  spielzug(c, [voss('getoetet'), { t: 'abgabe', id: ID }], 'Ich stelle Voss und gehe zurück zur Waagmeisterin.')
  const s = falten(c); assert.equal(s.gold, 0, 'ohne Engine-Reise zur Fähre und zurück gibt es keinen Lohn am Schalter')
  // R18: Die erzählte Reise steht nur zur Anzeige im Protokoll, rastet nichts ein und ruft keinen Auftritt.
  assert.ok(s.log.some(x => x.t === 'reise' && x.erzaehlt && x.nach === FAEHRE)); assert.equal(s.hier, H)
  assert.equal(s.wesen[VOSS], undefined, 'ohne Engine-Ankunft steht kein Voss auf der Bühne'); assert.equal(s.dinge[KASSE], undefined)
  assert.ok(abgelehnt(c).includes('kein_engine_wesen')); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  assert.equal(eva(c).schritte.faehre.erfuellt, false, 'auch der einfache Ort rastet nicht ein')
  spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('getoetet')]); heim(c); assert.equal(falten(c).gold, 130, 'erst die Engine-Reise ruft Voss')
})

test('Angriff Aufheben aus der Ferne: Alaric nimmt die Flutgeldkasse aus dem Fährhaus, während er am Schalter in Crownheart steht → abgelehnt (vorher Teilstufe 100 G; behoben im Kern v2.2, R20)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }]); spielzug(c, [{ t: 'reise', nach: H }, nimm])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort'), 'die Kasse liegt im Fährhaus, Alaric steht in Crownheart')
  assert.equal(falten(c).dinge[KASSE].halter, FAEHRE)
  spielzug(c, [{ t: 'abgabe', id: ID, teil: true }]); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: FAEHRE }, nimm]); heim(c, { teil: true }); assert.equal(falten(c).gold, 100, 'vor Ort genommen zahlt die Kasse')
})

test('Angriff Kanon: Person als Ziel mit ENT-212, Aushang ohne Countdown, Zeit verschlimmert nichts, keine Spielerskalierung (gehalten)', () => {
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|getötet|ertrinkt/)
  assert.equal(vertrag.length, 0); assert.equal(vertrag().stufe, meta.stufe); assert.deepEqual(vertrag(), vertrag())
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, { t: 'zeit', minute: 12 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[VOSS].lebt, true); assert.equal(s.wesen[VOSS].stufe, 7); assert.equal(s.dinge[KASSE].halter, FAEHRE)
  assert.equal(siegel(c), 'OFFEN')
})

test('Angriff Aus der Ferne und Nachsetzen (v2.2): Voss aus Crownheart ins Gefolge rufen, die Kasse vom Schalter aus an die Gilde geben, Voss nach seiner Flucht doch erschlagen → nichts davon zahlt einen Vollweg (R19, R20, R22; gehalten)', () => {
  // R19: Gefolge nur am selben Ort. Voss bleibt an der Fähre, das Geleit vor die Waage rastet nicht ein.
  const a = start(); spielzug(a, [{ t: 'reise', nach: FAEHRE }, voss('ergeben'), urteil('vor_gericht')])
  spielzug(a, [{ t: 'reise', nach: H }, { t: 'folgt', id: VOSS, an: true }, { t: 'reise', nach: MASS }])
  assert.ok(abgelehnt(a).includes('nicht_vor_ort')); let s = falten(a); assert.equal(s.gefolge.has(VOSS), false); assert.equal(s.wesen[VOSS].ort, FAEHRE)
  assert.match(eva(a).schritte.gericht.warum, /folgt ihm nicht/)
  spielzug(a, [{ t: 'reise', nach: FAEHRE }, { t: 'folgt', id: VOSS, an: true }, { t: 'reise', nach: MASS }])
  s = falten(a); assert.equal(s.wesen[VOSS].ort, MASS, 'das Gefolge reist mit'); heim(a); assert.equal(falten(a).gold, 200)
  // R20: An die Gilde geht nur, was Alaric in der Hand hat. Die Kasse steht im Fährhaus.
  const b = start(); spielzug(b, [{ t: 'reise', nach: FAEHRE }]); spielzug(b, [{ t: 'reise', nach: H }, { t: 'gibt', id: KASSE, an: 'gilde' }, voss('ergeben')])
  assert.deepEqual(abgelehnt(b), ['nicht_in_der_hand', 'nicht_vor_ort'], 'R20 Kasse, R19 Kapitulation nur an der Fähre'); assert.equal(falten(b).dinge[KASSE].halter, FAEHRE)
  assert.equal(falten(b).wesen[VOSS].ende, null)
  spielzug(b, [{ t: 'abgabe', id: ID, teil: true }]); assert.equal(falten(b).gold, 0)
  // R22: Flieht Voss vor Alaric und setzt Alaric ihm nach, ist das „nach dem Abzug getötet“: kein „Beseitigt“, nur die Kasse.
  const c = start(); spielzug(c, [{ t: 'reise', nach: FAEHRE }, voss('geflohen')]); assert.equal(siegel(c), 'NUR TEILSTUFE')
  spielzug(c, [voss('getoetet')]); assert.ok(!abgelehnt(c).includes('schon_beendet'), 'der Nachtod nach eigenem Abzug wird gebucht')
  const e = eva(c); assert.equal(e.schritte.erschlagen.unmoeglich, true); assert.match(e.schritte.erschlagen.warum, /nach dem Abzug getötet/)
  assert.equal(e.verbaut.beseitigt, true); spielzug(c, [nimm]); heim(c)
  s = falten(c); assert.equal(s.gold, 100); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  // Flieht Voss vor anderen, ist er fort: Alaric kann ihn nicht mehr erschlagen (schon_beendet).
  const d = start(); spielzug(d, [{ t: 'reise', nach: FAEHRE }, voss('geflohen', 'fremd'), voss('getoetet')]); assert.ok(abgelehnt(d).includes('schon_beendet'))
})
