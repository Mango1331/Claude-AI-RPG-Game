// Kerntests v2.2: jede Gruppe benennt die historische Fehlerklasse (R4: C1–C13) bzw. die Regel (v2.1 R1–R17, v2.2 R18–R31), die sie absichert.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, waehleSwipe, bearbeite, neuLaden, falten, auswerten, brett, ansicht } from './kern.mjs'
import { HALLE, laternen, woelfe, raeumung, faehrmann, wache, zaehlbuch, floesser, luchsSchaefer, luchsJagdhaus } from './beispiele.mjs'

const welt = (extra = {}) => ({ hier: HALLE, hallen: [HALLE], ...extra })
const ebene = () => ({ 'mossback.1': { instanz: 1, felder: ['spaeher', 'kriegsbande', 'haeuptling'], kopf: 'haeuptling', geraeumt: null, fortschritt: {} } })
const v = (c, id) => falten(c).vertraege[id]
const eva = (c, id) => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const annehmen = (c, ...vs) => spielzug(c, [...vs.map(x => ({ t: 'aushang', v: x })), ...vs.map(x => ({ t: 'annahme', id: x.id }))])

// ------------------------------------------------------------------ C1: Erzählung behauptet Erfüllung
test('C1 · erzählte Erfüllung vergibt nichts, auch nicht bei Abgabe', () => {
  const c = chat(welt()); annehmen(c, woelfe())
  antwort(c, [{ t: 'behauptung', text: 'Alaric erschlägt drei Wölfe.' }])
  spielzug(c, [{ t: 'abgabe', id: 'woelfe' }])
  const s = falten(c)
  assert.equal(s.gold, 0); assert.equal(s.vertraege.woelfe.status, 'aktiv'); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('C1 · Antwortphase kann keine Mechanik buchen (Tod, Übergabe, Kampfausgang, Annahme)', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }])
  antwort(c, [{ t: 'stirbt', id: 'q.laternen.tamsin' }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' }, { t: 'ende', id: 'q.laternen.tamsin', wie: 'getoetet', von: 'pc' }])
  const s = falten(c)
  assert.equal(s.wesen['q.laternen.tamsin'].lebt, true)
  assert.equal(s.dinge['q.laternen.abzeichen'].halter, 'q.laternen.tamsin')
  assert.deepEqual(abgelehnt(c), ['nur_befehlsphase', 'nur_befehlsphase', 'nur_befehlsphase'])
})

// ------------------------------------------------------------------ C2/C4: Bindung an erzählte Identitäten
test('C2/C4 · Bühne: Die Engine setzt Tamsin in der Befehlsphase; ein erzähltes Duplikat bindet nicht', () => {
  const c = chat(welt()); annehmen(c, laternen())
  const i = spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }])
  assert.ok(c.msgs[i].swipes[0].ereignisse.some(e => e.t === 'wesen' && e.id === 'q.laternen.tamsin'), 'Auftritt liegt in der Spielernachricht')
  antwort(c, [{ t: 'wesen', id: 'q.laternen.tamsin', name: 'Tamsin' }, { t: 'wesen', id: 'npc.tamsin_reed', name: 'Tamsin Reed' }])
  spielzug(c, [{ t: 'folgt', id: 'npc.tamsin_reed', an: true }, { t: 'reise', nach: HALLE }])
  assert.ok(abgelehnt(c).includes('reservierte_identitaet'))
  assert.equal(eva(c, 'laternen').schritte.heim.erfuellt, false, 'die erzählte Tamsin zählt nicht')
})

test('v2.2 R18 · (ersetzt die Einphasen-Regel) erzählte Ankunft rastet nicht ein und zieht nie einen Auftritt nach; erst die Engine-Reise zählt', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.east_watch' }])
  antwort(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }], 'Am Abend erreicht er die Hütte.')
  let s = falten(c)
  assert.equal(auswerten(s, s.vertraege.laternen).schritte.huette.erfuellt, false, 'die erzählte Ankunft zählt für keinen Schritt')
  assert.equal(s.hier, 'ort.east_watch'); assert.ok(s.log.some(x => x.t === 'reise' && x.erzaehlt), 'sie steht nur zur Anzeige im Protokoll')
  // Swipe und Swipe-Wahl ändern daran nichts; der nächste Spielerzug zieht keinen Auftritt nach.
  wische(c, [], 'Der Regen hält ihn in der Senke fest.'); waehleSwipe(c, 0)
  spielzug(c, [], 'Ich sehe mich in der Hütte um.')
  s = falten(c); assert.equal(s.wesen['q.laternen.tamsin'], undefined, 'kein Auftritt aus einer erzählten Ankunft')
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }])
  s = falten(c); assert.equal(auswerten(s, s.vertraege.laternen).schritte.huette.erfuellt, true); assert.equal(s.wesen['q.laternen.tamsin'].quelle, 'engine')
})

// ------------------------------------------------------------------ C7: Swipe / Regenerate / Reload / Edit
test('C7 · Swipe, Regenerate und Reload verändern weder Identitäten noch Fortschritt', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }]); antwort(c, [], 'Variante A')
  const a = falten(c)
  wische(c, [], 'Variante B'); wische(c, [{ t: 'behauptung', text: 'Tamsin ist tot.' }], 'Variante C')
  const b = falten(neuLaden(c))
  assert.deepEqual(Object.keys(b.wesen), Object.keys(a.wesen))
  assert.equal(b.wesen['q.laternen.tamsin'].lebt, true)
})

test('C7 · Edit vor dem Auftritt nimmt ihn zurück; erneutes Erreichen erzeugt dieselbe ID', () => {
  const c = chat(welt()); annehmen(c, laternen())
  const i = spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }]); antwort(c, [])
  bearbeite(c, i, [{ t: 'reise', nach: 'ort.east_watch' }])
  assert.equal(falten(c).wesen['q.laternen.tamsin'], undefined)
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }])
  assert.equal(falten(c).wesen['q.laternen.tamsin'].name, 'Tamsin Reed')
})

// ------------------------------------------------------------------ Geleit, Teilstufe
test('Geleit · zurückgelassen zählt nicht, mitgenommen zählt; Lohn des Weges', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }])
  spielzug(c, [{ t: 'reise', nach: HALLE }])
  assert.equal(eva(c, 'laternen').schritte.heim.erfuellt, false)
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen' }])
  const s = falten(c); assert.equal(s.gold, 180); assert.equal(s.vertraege.laternen.ergebnis.stufe, 'gerettet')
})

test('Teilstufe · Tamsin stirbt im Engine-Kampf, das Abzeichen zahlt die fixierte Hälfte', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'stirbt', id: 'q.laternen.tamsin' }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' }])
  assert.equal(eva(c, 'laternen').unmoeglich, true)
  spielzug(c, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen' }])
  const s = falten(c); assert.equal(s.gold, 90); assert.equal(s.dinge['q.laternen.abzeichen'].halter, 'gilde')
})

// ------------------------------------------------------------------ C2/C5: Jagd
test('C2 · Jagd: vor der Annahme, durch Fremde, unter Mindeststufe und erzählte Wölfe zählen nicht', () => {
  const c = chat(welt())
  spielzug(c, [{ t: 'wesen', id: 'w0', familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'ende', id: 'w0', wie: 'getoetet', von: 'pc' }])
  annehmen(c, woelfe())
  spielzug(c, [
    { t: 'wesen', id: 'w1', familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'ende', id: 'w1', wie: 'getoetet', von: 'fremd' },
    { t: 'wesen', id: 'w2', familie: 'wolf', gebiet: 'dusk-02c', stufe: 2 }, { t: 'ende', id: 'w2', wie: 'getoetet', von: 'pc' }])
  antwort(c, [{ t: 'wesen', id: 'w3', familie: 'wolf', gebiet: 'dusk-02c', stufe: 6 }])
  spielzug(c, [{ t: 'ende', id: 'w3', wie: 'getoetet', von: 'pc' }])
  assert.equal(eva(c, 'woelfe').schritte.jagd.warum, '0/3')
})

test('C5 · Überlappende Jagden: jeder Wolf zählt für genau einen Vertrag, Lohn einmal', () => {
  const c = chat(welt()); annehmen(c, woelfe('a', 2), woelfe('b', 2))
  const kills = [1, 2, 3].flatMap(i => [{ t: 'wesen', id: `w${i}`, familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'ende', id: `w${i}`, wie: 'getoetet', von: 'pc' }])
  spielzug(c, [...kills, { t: 'abgabe', id: 'a' }, { t: 'abgabe', id: 'b' }])
  const s = falten(c)
  assert.equal(s.vertraege.a.status, 'erledigt'); assert.equal(s.vertraege.b.status, 'aktiv'); assert.equal(s.gold, 120)
})

// ------------------------------------------------------------------ C6/U24: Räumung und Zyklen
test('C6 · Fremdräumung nimmt den Aushang im selben Datensatz ab (mit Grund), Annahme scheitert', () => {
  const c = chat(welt({ ebenen: ebene() }))
  spielzug(c, [{ t: 'aushang', v: raeumung() }])
  spielzug(c, ['spaeher', 'kriegsbande', 'haeuptling'].map(f => ({ t: 'ebene.feld', ebene: 'mossback.1', instanz: 1, feld: f, von: 'fremd' })))
  const b = brett(falten(c), HALLE)
  assert.equal(b.offen.length, 0); assert.equal(b.abgenommen[0].warum, 'ebene_geraeumt_fremd')
  spielzug(c, [{ t: 'annahme', id: 'moos1' }]); assert.ok(abgelehnt(c).includes('ebene_geraeumt_fremd'))
})

test('C6 · Fremdfortschritt: Hälfte allein sperrt nicht; mehr als die Hälfte UND Kopf sperrt', () => {
  const c = chat(welt({ ebenen: { 'x.1': { instanz: 1, felder: ['a', 'b', 'c', 'd'], kopf: 'd', fortschritt: {} } } }))
  const r = { ...raeumung('x'), exklusiv: [], schritte: [{ id: 'raeumen', frage: 'AUSGANG', ebene: 'x.1' }] }
  spielzug(c, [{ t: 'aushang', v: r }, { t: 'ebene.feld', ebene: 'x.1', instanz: 1, feld: 'a', von: 'fremd' }, { t: 'ebene.feld', ebene: 'x.1', instanz: 1, feld: 'b', von: 'fremd' }])
  assert.equal(brett(falten(c), HALLE).offen.length, 1, 'genau die Hälfte: Alaric kann noch die Hälfte schaffen')
  spielzug(c, [{ t: 'ebene.feld', ebene: 'x.1', instanz: 1, feld: 'd', von: 'fremd' }])
  assert.equal(brett(falten(c), HALLE).abgenommen[0].warum, 'ebene_fremd_zu_weit')
})

test('C6 · Angenommene Räumung übersteht Fremdräumung; eigene Räumung nach Erneuerung zählt; Gutschrift bleibt', () => {
  const c = chat(welt({ ebenen: ebene() })); annehmen(c, raeumung())
  const alle = (inst, von) => ['spaeher', 'kriegsbande', 'haeuptling'].map(f => ({ t: 'ebene.feld', ebene: 'mossback.1', instanz: inst, feld: f, von }))
  spielzug(c, alle(1, 'fremd'))
  assert.equal(v(c, 'moos1').status, 'aktiv'); assert.match(eva(c, 'moos1').schritte.raeumen.warum, /Erneuerung/)
  spielzug(c, [{ t: 'ebene.erneuert', ebene: 'mossback.1', instanz: 2 }, ...alle(2, 'pc')])
  spielzug(c, [{ t: 'ebene.erneuert', ebene: 'mossback.1', instanz: 3 }])
  assert.equal(eva(c, 'moos1').bereit, true, 'Gutschrift hängt am Ereignis, nicht am Ebenenzustand')
})

test('C6 · Exklusivschlüssel: dieselbe Ebene kann nicht zweimal vergeben werden', () => {
  const c = chat(welt({ ebenen: ebene() })); annehmen(c, raeumung('a'))
  spielzug(c, [{ t: 'aushang', v: raeumung('b') }, { t: 'annahme', id: 'b' }])
  assert.ok(abgelehnt(c).includes('schon_vergeben:ebene:mossback.1'))
})

// ------------------------------------------------------------------ C5/C7: Doppelzahlung
test('C5/C7 · Doppelte Abgabe, Swipe und Reload nach der Abgabe zahlen genau einmal', () => {
  const c = chat(welt()); annehmen(c, woelfe('w', 1))
  spielzug(c, [{ t: 'wesen', id: 'w1', familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'ende', id: 'w1', wie: 'getoetet', von: 'pc' }, { t: 'abgabe', id: 'w' }, { t: 'abgabe', id: 'w' }])
  antwort(c, []); wische(c, []); wische(c, [{ t: 'behauptung', text: 'Er kassiert noch einmal.' }])
  const s = falten(neuLaden(c)); assert.equal(s.gold, 120); assert.equal(s.auszahlungen, 1)
})

// ------------------------------------------------------------------ WAHL und Lösungswege
test('WAHL · vor der Kapitulation abgelehnt; drei Wege mit eigenem Lohn', () => {
  const lauf = (befehle) => { const c = chat(welt()); annehmen(c, faehrmann()); spielzug(c, [{ t: 'reise', nach: 'ort.greywater' }]); befehle.forEach(b => spielzug(c, b)); return falten(c) }
  const s0 = lauf([[{ t: 'wahl', id: 'faehr', schritt: 'urteil', option: 'vergleich' }]])
  assert.ok(s0.abgelehnt.some(x => x.warum === 'wahl_noch_nicht_moeglich'))
  const gericht = lauf([[{ t: 'ende', id: 'q.faehr.voss', wie: 'ergeben', von: 'pc' }, { t: 'wahl', id: 'faehr', schritt: 'urteil', option: 'vor_gericht' },
    { t: 'folgt', id: 'q.faehr.voss', an: true }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'faehr' }]])
  const vergleich = lauf([[{ t: 'ende', id: 'q.faehr.voss', wie: 'ergeben', von: 'pc' }, { t: 'wahl', id: 'faehr', schritt: 'urteil', option: 'vergleich' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'faehr' }]])
  const tot = lauf([[{ t: 'ende', id: 'q.faehr.voss', wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'faehr' }]])
  assert.deepEqual([gericht.gold, vergleich.gold, tot.gold], [220, 120, 150])
  assert.equal(gericht.vertraege.faehr.ergebnis.stufe, 'gericht')
})

test('WAHL · Vergleich verbaut den Gerichtsweg, der Vertrag bleibt über den gewählten Weg erfüllbar', () => {
  const c = chat(welt()); annehmen(c, faehrmann())
  spielzug(c, [{ t: 'reise', nach: 'ort.greywater' }, { t: 'ende', id: 'q.faehr.voss', wie: 'ergeben', von: 'pc' }, { t: 'wahl', id: 'faehr', schritt: 'urteil', option: 'vergleich' }])
  const e = eva(c, 'faehr'); assert.equal(e.verbaut.gericht, true); assert.equal(e.bereit, true); assert.equal(e.weg.id, 'vergleich')
})

// ------------------------------------------------------------------ ORT halten, Fenster
test('Wache · zu früh gegangen ist unerfüllbar; geblieben ist erfüllt; gefallener Schützling ist unerfüllbar', () => {
  const basis = () => { const c = chat(welt()); spielzug(c, [{ t: 'wesen', id: 'bauer.pell', name: 'Bauer Pell' }]); annehmen(c, wache()); spielzug(c, [{ t: 'reise', nach: 'ort.pippin.obstgarten' }]); return c }
  const a = basis(); spielzug(a, [{ t: 'zeit', minute: 24 * 60 + 2 * 60 }, { t: 'reise', nach: 'ort.pippin' }, { t: 'zeit', minute: 24 * 60 + 7 * 60 }])
  assert.equal(eva(a, 'wache').unmoeglich, true)
  const b = basis(); spielzug(b, [{ t: 'zeit', minute: 24 * 60 + 6 * 60 }]); assert.equal(eva(b, 'wache').bereit, true)
  const d = basis(); spielzug(d, [{ t: 'stirbt', id: 'bauer.pell' }]); assert.equal(eva(d, 'wache').unmoeglich, true)
})

test('Fenster (ENT-65) · Zeit schließt den Weg und nimmt den Aushang ab, tötet aber niemanden', () => {
  const c = chat(welt()); annehmen(c, floesser())
  spielzug(c, [{ t: 'zeit', minute: 2 * 1440 + 20 * 60 }, { t: 'reise', nach: 'ort.snappers_reach' }])
  const s = falten(c)
  assert.equal(auswerten(s, s.vertraege.floss).unmoeglich, true)
  assert.equal(s.wesen['q.floss.oda'], undefined, 'kein Auftritt, also auch kein Tod durch Zeitablauf')
  const c2 = chat(welt()); spielzug(c2, [{ t: 'aushang', v: floesser() }, { t: 'zeit', minute: 3 * 1440 }])
  assert.equal(brett(falten(c2), HALLE).abgenommen[0].warum, 'fenster_geschlossen')
})

// ------------------------------------------------------------------ C4: Sachen
test('C4 · Ersatzstück bindet nicht; Ablegen/Aufheben, Verkauf und Rückkauf derselben ID binden (ENT-440)', () => {
  const c = chat(welt()); annehmen(c, zaehlbuch())
  spielzug(c, [{ t: 'reise', nach: 'ort.alder.kapelle' }, { t: 'ding', id: 'kauf.buch', name: 'ein ähnliches Zählbuch', halter: 'pc' }])
  assert.equal(eva(c, 'buch').schritte.buch.erfuellt, false)
  // Ablegen an einem Ort nur vor Ort (Red Team S3/S4): aus der Kapelle heraus an den Weg legen geht nicht.
  spielzug(c, [{ t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'ort.weg' }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort')); assert.equal(eva(c, 'buch').schritte.buch.erfuellt, true)
  spielzug(c, [{ t: 'reise', nach: 'ort.weg' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'ort.weg' }])
  assert.equal(eva(c, 'buch').schritte.buch.erfuellt, false)
  spielzug(c, [{ t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'haendler.marl' }])
  assert.equal(eva(c, 'buch').schritte.buch.erfuellt, false)
  spielzug(c, [{ t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }])
  assert.equal(eva(c, 'buch').bereit, true, 'Rückkauf derselben ID bindet')
})

test('ENT-436 · Übergabe am Schalter zählt als Lieferung; verlorene Sache macht den Weg unerfüllbar', () => {
  const c = chat(welt()); annehmen(c, zaehlbuch())
  spielzug(c, [{ t: 'reise', nach: 'ort.alder.kapelle' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }, { t: 'reise', nach: HALLE }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'gilde' }, { t: 'abgabe', id: 'buch' }])
  assert.equal(falten(c).gold, 110)
  const d = chat(welt()); annehmen(d, zaehlbuch())
  spielzug(d, [{ t: 'reise', nach: 'ort.alder.kapelle' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'verloren' }])
  assert.equal(eva(d, 'buch').unmoeglich, true)
})

// ------------------------------------------------------------------ C3: Ort der Abgabe
test('C3 · Abgabe außerhalb einer Gildenhalle wird abgelehnt', () => {
  const c = chat(welt()); annehmen(c, woelfe('w', 1))
  spielzug(c, [{ t: 'wesen', id: 'w1', familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'ende', id: 'w1', wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: 'ort.feld' }, { t: 'abgabe', id: 'w' }])
  assert.ok(abgelehnt(c).includes('keine_halle'))
})

// ------------------------------------------------------------------ Lagen: Entscheidungspaar
// Jagdhaus-Seite (v2.2, FORMAT §1.1): Die Herde tritt am Pferch auf und muss mit zur Winterweide (kein Vertrag nur aus einfachen Orten).
const herdeTreiben = [{ t: 'reise', nach: 'ort.hochweide' }, { t: 'folgt', id: 'q.luchs_j.herde', an: true }, { t: 'reise', nach: 'ort.winterweide' }]
test('Entscheidungspaar · Annahme einer Seite sperrt die andere; Aufgabe gibt sie frei', () => {
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: luchsSchaefer() }, { t: 'aushang', v: luchsJagdhaus() }, { t: 'annahme', id: 'luchs_s' }])
  assert.equal(brett(falten(c), HALLE).abgenommen[0].warum, 'schon_vergeben:lage:luchslinie:1')
  spielzug(c, [{ t: 'aufgabe', id: 'luchs_s' }, { t: 'annahme', id: 'luchs_j' }])
  assert.equal(v(c, 'luchs_j').status, 'aktiv')
})

test('TABU · Schonen: ein getöteter Luchs verbaut den gewaltlosen Weg, der Jagdweg bleibt offen', () => {
  const vertrag = { ...luchsJagdhaus(), id: 'herde', exklusiv: [], wege: [
    { id: 'schonen', name: 'Umgelenkt, ohne Blut', braucht: ['pferch', 'weide'], tabu: [{ frage: 'AUSGANG', familie: 'feline', gebiet: 'dusk-03b', n: 1 }], gold: 140, xp: 450 },
    { id: 'hart', name: 'Umgelenkt', braucht: ['pferch', 'weide'], gold: 90, xp: 450 }] }
  const lauf = toeten => { const c = chat(welt()); annehmen(c, vertrag)
    if (toeten) spielzug(c, [{ t: 'wesen', id: 'l1', familie: 'feline', gebiet: 'dusk-03b', stufe: 5 }, { t: 'ende', id: 'l1', wie: 'getoetet', von: 'pc' }])
    spielzug(c, herdeTreiben); spielzug(c, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'herde' }]); return falten(c) }
  assert.equal(lauf(false).gold, 140); assert.equal(lauf(true).gold, 90)
})

// ------------------------------------------------------------------ Aushangdauer
test('Aushangdauer · abgelaufener Aushang wird abgenommen und ist nicht annehmbar', () => {
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: { ...woelfe(), aushang: { tag: 1, bisTag: 3 } } }, { t: 'zeit', minute: 3 * 1440 + 60 }, { t: 'annahme', id: 'woelfe' }])
  assert.ok(abgelehnt(c).includes('abgelaufen'))
})

// ------------------------------------------------------------------ Ansicht
test('Ansicht · verdeckte Schritte erscheinen erst mit dem Auftritt; Siegel folgt dem Zustand', () => {
  const c = chat(welt()); annehmen(c, laternen())
  let s = falten(c); let a = ansicht(s, s.vertraege.laternen)
  assert.deepEqual(a.schritte.map(x => x.id), ['huette']); assert.equal(a.siegel, 'OFFEN')
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: HALLE }])
  s = falten(c); a = ansicht(s, s.vertraege.laternen)
  assert.deepEqual(a.schritte.map(x => x.id), ['huette', 'heim', 'abzeichen']); assert.equal(a.siegel, 'BEREIT')
})

test('Bühnengesetz · gesetzte Wesen zählen nie für eine Populationsjagd', () => {
  const c = chat({ hier: HALLE, hallen: [HALLE] })
  const jagd = woelfe('jagd.w', 1)
  spielzug(c, [{ t: 'aushang', v: jagd }, { t: 'annahme', id: 'jagd.w' }])
  const st = jagd.schritte[0]
  spielzug(c, [{ t: 'wesen', id: 'q.anderes.rudelfuehrer', name: 'Rudelführer', familie: st.familie, gebiet: st.gebiet, stufe: 9 },
    { t: 'ende', id: 'q.anderes.rudelfuehrer', wie: 'getoetet', von: 'pc' }])
  assert.equal(auswerten(falten(c), falten(c).vertraege['jagd.w']).bereit, false)
  spielzug(c, [{ t: 'wesen', id: 'wild.wolf.1', familie: st.familie, gebiet: st.gebiet, stufe: 9 }, { t: 'ende', id: 'wild.wolf.1', wie: 'getoetet', von: 'pc' }])
  assert.equal(auswerten(falten(c), falten(c).vertraege['jagd.w']).bereit, true)
})

test('Entscheidungspaar · nach Erledigung einer Seite bleibt die andere abgenommen (kein Doppellohn für beide Seiten)', () => {
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: luchsSchaefer() }, { t: 'aushang', v: luchsJagdhaus() }, { t: 'annahme', id: 'luchs_j' }])
  spielzug(c, [...herdeTreiben, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'luchs_j' }])
  assert.equal(v(c, 'luchs_j').status, 'erledigt')
  assert.equal(brett(falten(c), HALLE).abgenommen[0].warum, 'lage_entschieden:lage:luchslinie:1')
  spielzug(c, [{ t: 'annahme', id: 'luchs_s' }])
  assert.equal(v(c, 'luchs_s').status, 'gelistet')
  assert.ok(falten(c).abgelehnt.some(a => String(a.warum).startsWith('lage_entschieden')))
})

// ================================================================== v2.1 · Härtungen aus den vier Red Teams (S1–S4)
// Jede Gruppe nennt die Regel aus FORMAT §3/§4 und den Angriff, der sie erzwungen hat.
const ort = (id, o, extra = {}) => ({ id, frage: 'ORT', ort: o, text: id, ...extra })
const vertragAus = (id, schritte, wege, extra = {}) => ({ id, titel: id, halle: HALLE, art: 'test', stufe: 3, typ: 'standard', schritte, wege, ...extra })

test('v2.1 R1 (in v2.2 R18 aufgegangen) · Erzählte Reise bewegt keine Mechanik: kein Geleit, kein Abgabeort – und seit v2.2 auch keinen einfachen Ort', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }])
  antwort(c, [{ t: 'reise', nach: HALLE }], 'Sie erreichen Blackgate im Morgengrauen.')
  spielzug(c, [{ t: 'abgabe', id: 'laternen' }])
  let s = falten(c)
  assert.equal(auswerten(s, s.vertraege.laternen).schritte.heim.erfuellt, false, 'das Geleit verlangt eine Engine-Reise')
  assert.equal(s.hier, 'ort.schaeferhuette', 'die Engine steht noch an der Hütte'); assert.ok(abgelehnt(c).includes('keine_halle'))
  const d = chat(welt()); annehmen(d, laternen()); antwort(d, [{ t: 'reise', nach: 'ort.schaeferhuette' }], 'Er findet die Hütte.')
  assert.equal(eva(d, 'laternen').schritte.huette.erfuellt, false, 'R18: auch der einfache Ort verlangt eine Engine-Reise')
  spielzug(c, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen' }])
  assert.equal(falten(c).gold, 180)
})

test('v2.1 R2 · Zeit bucht nur die Engine: eine erzählte Zeitangabe schließt kein Fenster', () => {
  const c = chat(welt()); annehmen(c, floesser())
  antwort(c, [{ t: 'zeit', minute: 3 * 1440 }], 'Drei Tage Regen.')
  assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  spielzug(c, [{ t: 'reise', nach: 'ort.snappers_reach' }])
  assert.equal(eva(c, 'floss').schritte.insel.erfuellt, true)
})

test('v2.1 R3 · Reihenfolge: ein zu früh besuchter Ort rastet beim Wiederkommen nach dem vorigen Schritt ein (kein stiller Softlock)', () => {
  const q = vertragAus('ord', [ort('a', 'ort.a'), ort('b', 'ort.b')], [{ id: 'voll', name: 'v', braucht: ['a', 'b'], gold: 50, xp: 300 }])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.b' }, { t: 'reise', nach: 'ort.a' }])
  assert.equal(eva(c, 'ord').schritte.b.erfuellt, false)
  spielzug(c, [{ t: 'reise', nach: 'ort.b' }]); assert.equal(eva(c, 'ord').bereit, true)
})

test('v2.1 R4 · Geleit prüft das Leben bei der Ankunft: ein späterer Tod nimmt die erfüllte Tat nicht zurück', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: HALLE }])
  spielzug(c, [{ t: 'stirbt', id: 'q.laternen.tamsin' }, { t: 'abgabe', id: 'laternen' }])
  assert.equal(falten(c).gold, 180)
  const d = chat(welt()); annehmen(d, laternen())
  spielzug(d, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'stirbt', id: 'q.laternen.tamsin' }, { t: 'reise', nach: HALLE }])
  const e = eva(d, 'laternen'); assert.equal(e.schritte.heim.unmoeglich, true); assert.match(e.schritte.heim.warum, /tot/)
})

test('v2.1 R5 · Posten mit Wachbeginn (halten.ab): früh kommen und vor Beginn kurz gehen schadet nicht; nach Beginn gehen oder zu spät kommen schon', () => {
  const ab = 22 * 60, bis = 24 * 60 + 6 * 60
  const q = () => vertragAus('wacht', [ort('posten', 'ort.gelege', { halten: { ab, bis } })], [{ id: 'voll', name: 'gehalten', braucht: ['posten'], gold: 60, xp: 450 }])
  const c = chat(welt()); annehmen(c, q())
  spielzug(c, [{ t: 'reise', nach: 'ort.gelege' }, { t: 'reise', nach: 'ort.reedcross' }, { t: 'zeit', minute: 20 * 60 }, { t: 'reise', nach: 'ort.gelege' }, { t: 'zeit', minute: bis }])
  assert.equal(eva(c, 'wacht').bereit, true)
  const d = chat(welt()); annehmen(d, q())
  spielzug(d, [{ t: 'reise', nach: 'ort.gelege' }, { t: 'zeit', minute: 23 * 60 }, { t: 'reise', nach: 'ort.reedcross' }])
  assert.match(eva(d, 'wacht').schritte.posten.warum, /verlassen/)
  const e = chat(welt()); annehmen(e, q())
  spielzug(e, [{ t: 'zeit', minute: 23 * 60 }, { t: 'reise', nach: 'ort.gelege' }])
  assert.match(eva(e, 'wacht').schritte.posten.warum, /nicht rechtzeitig/)
  // Ein erzählter Abgang (Antwortphase) bricht den Posten nicht.
  const f = chat(welt()); annehmen(f, q())
  spielzug(f, [{ t: 'reise', nach: 'ort.gelege' }, { t: 'zeit', minute: 23 * 60 }])
  antwort(f, [{ t: 'reise', nach: 'ort.reedcross' }], 'Er tritt kurz hinaus.')
  spielzug(f, [{ t: 'zeit', minute: bis }]); assert.equal(eva(f, 'wacht').bereit, true)
})

test('v2.1 R6 / v2.2 R22 · Wortbruch: Tötet Alaric einen Ergebenen, verbaut das die Kapitulationswege und zahlt keinen Kampfweg; ein Tod durch andere ändert nichts', () => {
  const c = chat(welt()); annehmen(c, faehrmann())
  spielzug(c, [{ t: 'reise', nach: 'ort.greywater' }, { t: 'ende', id: 'q.faehr.voss', wie: 'ergeben', von: 'pc' }, { t: 'wahl', id: 'faehr', schritt: 'urteil', option: 'vergleich' }])
  assert.equal(eva(c, 'faehr').weg.id, 'vergleich')
  spielzug(c, [{ t: 'ende', id: 'q.faehr.voss', wie: 'getoetet', von: 'pc' }])
  let e = eva(c, 'faehr'); assert.equal(e.verbaut.vergleich, true); assert.match(e.schritte.gestellt.warum, /nach der Aufgabe getötet/)
  // v2.2 R22: Der Wortbruch ist kein Lohnschritt „getötet“ (der Schritt müsste wortbruch:true erlauben) – auch „Beseitigt“ ist verbaut.
  assert.equal(e.weg, null, 'wer den Gefangenen hinrichtet, hat ihn weder verglichen noch im Kampf beseitigt')
  assert.equal(e.verbaut.beseitigt, true); assert.match(e.schritte.erschlagen.warum, /nach der Aufgabe getötet/)
  assert.ok(!abgelehnt(c).includes('schon_beendet'))
  const d = chat(welt()); annehmen(d, faehrmann())
  spielzug(d, [{ t: 'reise', nach: 'ort.greywater' }, { t: 'ende', id: 'q.faehr.voss', wie: 'ergeben', von: 'pc' }, { t: 'wahl', id: 'faehr', schritt: 'urteil', option: 'vergleich' }, { t: 'stirbt', id: 'q.faehr.voss', von: 'fremd' }])
  assert.equal(eva(d, 'faehr').weg.id, 'vergleich', 'stirbt er durch andere, bleibt der Vergleich geschlossen')
  spielzug(d, [{ t: 'ende', id: 'q.faehr.voss', wie: 'getoetet', von: 'pc' }]); assert.ok(abgelehnt(d).includes('schon_tot'), 'R22: ein Toter meldet schon_tot')
})

test('v2.1 R7 · Übergabe: Tote nehmen nichts an; Ablegen nur vor Ort und aus der Hand; „gilde“ nur in einer Halle', () => {
  const q = vertragAus('ring', [ort('kapelle', 'ort.kapelle'), { id: 'ring', frage: 'SACHE', sache: 'q.ring.ring', an: 'q.ring.bruder', frei: true, text: 'Ring an den Bruder' }],
    [{ id: 'voll', name: 'v', braucht: ['kapelle', 'ring'], gold: 50, xp: 300 }],
    { buehne: [{ nach: 'kapelle', fakt: 'f', schafft: [{ t: 'wesen', id: 'q.ring.bruder', name: 'Bruder Anselm' }, { t: 'ding', id: 'q.ring.ring', name: 'Ring', halter: 'pc' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.kapelle' }, { t: 'stirbt', id: 'q.ring.bruder' }, { t: 'gibt', id: 'q.ring.ring', an: 'q.ring.bruder' }])
  assert.ok(abgelehnt(c).includes('empfaenger_tot')); assert.equal(eva(c, 'ring').schritte.ring.erfuellt, false)
  spielzug(c, [{ t: 'gibt', id: 'q.ring.ring', an: 'ort.joch' }, { t: 'gibt', id: 'q.ring.ring', an: 'gilde' }])
  assert.deepEqual(abgelehnt(c).slice(-2), ['nicht_vor_ort', 'keine_halle'])
  spielzug(c, [{ t: 'reise', nach: 'ort.joch' }, { t: 'gibt', id: 'q.ring.ring', an: 'ort.joch' }, { t: 'reise', nach: 'ort.kapelle' }, { t: 'gibt', id: 'q.ring.ring', an: 'ort.kapelle' }])
  assert.equal(abgelehnt(c).at(-1), 'nicht_in_der_hand', 'was am Joch liegt, legt man nicht aus der Kapelle um')
})

test('v2.1 R8 · SACHE ist ein Zustand: früh Abgelegtes kippt nicht; „unberührt“ sieht jede Bewegung (Siegel abgehoben und wieder aufgedrückt)', () => {
  const q = vertragAus('lade', [ort('kreuz', 'ort.kreuz'), { id: 'siegel', frage: 'SACHE', sache: 'q.lade.siegel', unberuehrt: true, text: 'Siegel heil' }, { id: 'lade', frage: 'SACHE', sache: 'q.lade.lade', text: 'Lade an die Gilde' }],
    [{ id: 'voll', name: 'v', braucht: ['kreuz', 'siegel', 'lade'], gold: 90, xp: 600 }],
    { buehne: [{ nach: 'kreuz', fakt: 'f', schafft: [{ t: 'ding', id: 'q.lade.lade', name: 'Lade', halter: 'ort.kreuz' }, { t: 'ding', id: 'q.lade.siegel', name: 'Siegel', halter: 'q.lade.lade' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.kreuz' }, { t: 'gibt', id: 'q.lade.lade', an: 'pc' }])
  assert.equal(eva(c, 'lade').bereit, true)
  const d = neuLaden(c); spielzug(d, [{ t: 'gibt', id: 'q.lade.siegel', an: 'pc' }, { t: 'gibt', id: 'q.lade.siegel', an: 'q.lade.lade' }])
  const e = eva(d, 'lade'); assert.equal(e.schritte.siegel.unmoeglich, true); assert.equal(e.unmoeglich, true)
})

test('v2.1 R9 · Preis einer Wahl: ohne Guthaben gibt es die Wahl nicht; mit Guthaben bucht die Engine den Preis, Swipe/Reload ändern ihn nicht', () => {
  const q = vertragAus('rinne', [ort('oar', 'ort.half_oar'), { id: 'route', frage: 'WAHL', optionen: ['zahlen', 'kaempfen'], preis: { zahlen: 40 }, nach: 'oar', text: 'Route kaufen?' }],
    [{ id: 'rinne', name: 'Rinne', braucht: ['oar', 'route'], wahl: { route: 'zahlen' }, gold: 320, xp: 1500 }])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.half_oar' }, { t: 'wahl', id: 'rinne', schritt: 'route', option: 'zahlen' }])
  assert.ok(abgelehnt(c).includes('kein_guthaben')); assert.equal(eva(c, 'rinne').bereit, false)
  const d = chat(welt({ gold: 50 })); annehmen(d, q)
  spielzug(d, [{ t: 'reise', nach: 'ort.half_oar' }, { t: 'wahl', id: 'rinne', schritt: 'route', option: 'zahlen' }])
  antwort(d, [{ t: 'behauptung', text: 'Muna lässt ihn umsonst fahren.' }]); wische(d, [])
  const s = falten(neuLaden(d)); assert.equal(s.gold, 10); assert.equal(s.ausgaben.length, 1)
  spielzug(d, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'rinne' }]); assert.equal(falten(d).gold, 330, 'netto 280 für die Rinne')
})

test('v2.1 R10 · Verdeckte Schritte zählen erst nach ihrer Aufdeckung (wer die Orts-ID kennt, überspringt keine Spur)', () => {
  const q = vertragAus('spur', [ort('pines', 'ort.pines'), ort('bau', 'ort.moosbau', { sichtbar: false, frei: true })], [{ id: 'voll', name: 'v', braucht: ['pines', 'bau'], gold: 80, xp: 450 }],
    { buehne: [{ nach: 'pines', fakt: 'Eine Spur führt zum Moosbau.', zeigt: ['bau'], schafft: [] }, { nach: 'bau', fakt: 'Im Bau wartet Hedda.', schafft: [{ t: 'wesen', id: 'q.spur.hedda', name: 'Hedda' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.moosbau' }])
  assert.equal(eva(c, 'spur').schritte.bau.warum, 'noch nicht aufgedeckt'); assert.equal(falten(c).wesen['q.spur.hedda'], undefined)
  spielzug(c, [{ t: 'reise', nach: 'ort.pines' }, { t: 'reise', nach: 'ort.moosbau' }])
  assert.equal(eva(c, 'spur').bereit, true); assert.ok(falten(c).wesen['q.spur.hedda'])
})

test('v2.1 R11 · Bedingte Auftritte (wahl, ausser); was es schon gibt, wird nicht doppelt geschaffen', () => {
  const q = vertragAus('furt', [ort('buerge', 'ort.last_share'), { id: 'marke', frage: 'SACHE', sache: 'q.furt.marke', frei: true, text: 'Marke' }, ort('furt', 'ort.kiesfurt', { frei: true }),
    { id: 'wort', frage: 'WAHL', optionen: ['schonen', 'verfolgen'], frei: true, text: 'Wort' }],
  [{ id: 'voll', name: 'v', braucht: ['furt'], gold: 80, xp: 450 }],
  { buehne: [{ nach: 'buerge', fakt: 'Der Bürge gibt eine Marke.', schafft: [{ t: 'ding', id: 'q.furt.marke', name: 'Marke', halter: 'pc' }] },
    { nach: 'furt', ausser: ['marke'], fakt: 'Varr lauert an der Furt.', schafft: [{ t: 'wesen', id: 'q.furt.varr', name: 'Varr' }] },
    { nach: 'wort', wahl: { wort: 'verfolgen' }, fakt: 'Die Spur führt nach Süden.', schafft: [{ t: 'wesen', id: 'q.furt.varr', name: 'Varr' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.last_share' }, { t: 'reise', nach: 'ort.kiesfurt' }, { t: 'wahl', id: 'furt', schritt: 'wort', option: 'schonen' }])
  assert.equal(falten(c).wesen['q.furt.varr'], undefined, 'mit der Marke kein Überfall, nach „schonen“ keine Verfolgung')
  const d = chat(welt()); annehmen(d, q)
  spielzug(d, [{ t: 'reise', nach: 'ort.kiesfurt' }, { t: 'wahl', id: 'furt', schritt: 'wort', option: 'verfolgen' }])
  assert.ok(falten(d).wesen['q.furt.varr']); assert.ok(!abgelehnt(d).includes('id_vergeben'), 'Varr nur einmal geschaffen')
})

test('v2.1 R12 · Siegel NUR TEILSTUFE, solange die Teilstufe noch geht; eine Teilstufe mit Tabu', () => {
  const q = laternen(); q.teil.tabu = [{ frage: 'AUSGANG', ziel: 'q.laternen.tamsin', wie: ['getoetet'] }]
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'stirbt', id: 'q.laternen.tamsin', von: 'fremd' }])
  let s = falten(c); assert.equal(ansicht(s, s.vertraege.laternen).siegel, 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' }]); s = falten(c); assert.equal(ansicht(s, s.vertraege.laternen).siegel, 'TEILSTUFE')
  const d = chat(welt()); annehmen(d, laternen())
  spielzug(d, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'stirbt', id: 'q.laternen.tamsin' }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'verloren' }])
  s = falten(d); assert.equal(ansicht(s, s.vertraege.laternen).siegel, 'UNERFÜLLBAR')
  const e = chat(welt()); annehmen(e, q)
  spielzug(e, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'ende', id: 'q.laternen.tamsin', wie: 'getoetet', von: 'pc' }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' }])
  assert.equal(eva(e, 'laternen').teil, null, 'Tabu der Teilstufe: wer Tamsin tötet, bekommt auch das Abzeichen nicht bezahlt')
})

test('v2.1 R13 · Abnahme je Weg: Ein Fenster, das nur einen Weg schließt, nimmt den Aushang nicht vom Brett', () => {
  const q = vertragAus('zwei', [ort('leise', 'ort.reach', { bis: 1440, frei: true }), ort('laut', 'ort.reach_nord', { frei: true })],
    [{ id: 'leise', name: 'leise', braucht: ['leise'], gold: 120, xp: 600 }, { id: 'laut', name: 'laut', braucht: ['laut'], gold: 90, xp: 600 }], { aushang: { tag: 1, bisTag: 4 } })
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: q }, { t: 'zeit', minute: 2 * 1440 }])
  assert.equal(brett(falten(c), HALLE).offen.length, 1)
  spielzug(c, [{ t: 'annahme', id: 'zwei' }]); assert.equal(v(c, 'zwei').status, 'aktiv')
  const f = vertragAus('eins', [ort('leise', 'ort.reach', { bis: 1440 })], [{ id: 'leise', name: 'leise', braucht: ['leise'], gold: 120, xp: 600 }], { aushang: { tag: 1, bisTag: 4 } })
  const d = chat(welt()); spielzug(d, [{ t: 'aushang', v: f }, { t: 'zeit', minute: 2 * 1440 }])
  assert.equal(brett(falten(d), HALLE).abgenommen[0].warum, 'fenster_geschlossen')
})

test('v2.1 R14 · Karte, Bühne und Schalter sehen dieselbe Population: verbrauchte Wölfe zeigen kein falsches BEREIT', () => {
  const c = chat(welt()); annehmen(c, woelfe('w1', 2), woelfe('w2', 2))
  const wolf = i => [{ t: 'wesen', id: `wild.w${i}`, familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'ende', id: `wild.w${i}`, wie: 'getoetet', von: 'pc' }]
  spielzug(c, [...wolf(1), ...wolf(2), { t: 'abgabe', id: 'w1' }])
  const s = falten(c); assert.equal(s.gold, 120); assert.equal(ansicht(s, s.vertraege.w2).siegel, 'OFFEN')
})

test('v2.1 R15 · Einmalstätte: entsteht mit dem Aushang, kehrt nie wieder, Fremdräumung verbaut; Feld und Anführerin sind gekoppelt', () => {
  const staetten = { 'turm.marl': { instanz: 1, felder: ['knechte', 'mabry'], kopf: 'mabry', wesen: { mabry: 'q.turm.mabry' } } }
  const q = vertragAus('turm', [{ id: 'raeumen', frage: 'AUSGANG', ebene: 'turm.marl', frei: true, text: 'Turm räumen' }, { id: 'gestellt', frage: 'AUSGANG', ziel: 'q.turm.mabry', wie: ['ergeben'], frei: true, text: 'Mabry stellen' }],
    [{ id: 'geraeumt', name: 'Turm geräumt', braucht: ['raeumen'], gold: 120, xp: 600 }, { id: 'mabry', name: 'Mabry gestellt', braucht: ['gestellt'], gold: 140, xp: 600 }], { staetten })
  const c = chat(welt()); spielzug(c, [{ t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'knechte', von: 'fremd' }])
  assert.ok(abgelehnt(c).includes('keine_ebene'), 'vor dem Aushang gibt es die Stätte nicht')
  spielzug(c, [{ t: 'aushang', v: q }, { t: 'annahme', id: 'turm' }, { t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'mabry', von: 'fremd' }])
  let s = falten(c); assert.equal(s.wesen['q.turm.mabry'].ende.von, 'fremd', 'Feld aufgelöst → Mabrys Ausgang entschieden')
  spielzug(c, [{ t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'knechte', von: 'fremd' }, { t: 'ebene.erneuert', ebene: 'turm.marl', instanz: 2 }])
  const e = eva(c, 'turm'); assert.equal(e.unmoeglich, true); assert.match(e.schritte.raeumen.warum, /kehrt nicht wieder/)
  assert.ok(abgelehnt(c).includes('einmalstaette'))
  // Umgekehrt: Mabry ergibt sich Alaric → ihr Feld ist von ihm aufgelöst, die Knechte allein räumen dann den Turm für ihn (Kopf).
  const d = chat(welt()); spielzug(d, [{ t: 'aushang', v: q }, { t: 'annahme', id: 'turm' }, { t: 'wesen', id: 'q.turm.mabry', name: 'Mabry' }, { t: 'ende', id: 'q.turm.mabry', wie: 'ergeben', von: 'pc' }])
  s = falten(d); assert.equal(s.ebenen['turm.marl'].fortschritt.mabry, 'pc'); assert.equal(eva(d, 'turm').weg.id, 'mabry')
})

test('v2.1 R16 · Feld als Tabu: „Abzug ohne Blut“ ist verbaut, sobald Alaric ein Feld der Stätte selbst aufgelöst hat', () => {
  const staetten = { 'kilns': { instanz: 1, felder: ['tor', 'hof', 'merel'], kopf: 'merel' } }
  const q = vertragAus('kilns', [{ id: 'abzug', frage: 'WAHL', optionen: ['abzug'], text: 'Abzug aushandeln' }],
    [{ id: 'abzug', name: 'Abzug ohne Blut', braucht: ['abzug'], tabu: [{ frage: 'AUSGANG', ebene: 'kilns', feld: '*', von: 'pc' }], gold: 320, xp: 1500 }], { staetten })
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: q }, { t: 'annahme', id: 'kilns' }, { t: 'ebene.feld', ebene: 'kilns', instanz: 1, feld: 'tor', von: 'pc' }, { t: 'wahl', id: 'kilns', schritt: 'abzug', option: 'abzug' }])
  assert.equal(eva(c, 'kilns').verbaut.abzug, true)
  const d = chat(welt()); spielzug(d, [{ t: 'aushang', v: q }, { t: 'annahme', id: 'kilns' }, { t: 'ebene.feld', ebene: 'kilns', instanz: 1, feld: 'tor', von: 'fremd' }, { t: 'wahl', id: 'kilns', schritt: 'abzug', option: 'abzug' }])
  assert.equal(eva(d, 'kilns').bereit, true, 'ein Feld, das andere auflösten, ist kein Blut an Alarics Hand')
})

test('v2.1 R17 · Abgabeort: Standard ist das Hallennetz (wie das Produkt); als Option nur die aushängende Halle', () => {
  const zweite = 'halle.ashbridge'
  const c = chat(welt({ hallen: [HALLE, zweite] })); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' }, { t: 'reise', nach: zweite }, { t: 'abgabe', id: 'laternen', teil: true }])
  assert.equal(falten(c).gold, 90)
  const d = chat(welt({ hallen: [HALLE, zweite], abgabe: 'aushang' })); annehmen(d, laternen())
  spielzug(d, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' }, { t: 'reise', nach: zweite }, { t: 'abgabe', id: 'laternen', teil: true }])
  assert.ok(abgelehnt(d).includes('falsche_halle')); spielzug(d, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen', teil: true }]); assert.equal(falten(d).gold, 90)
})

// ================================================================== v2.2 · Regeln R18–R31 (Befunde B1–B20 aus kern_v21.angriff, Stapel S1–S4)
// Leitsatz: Mechanik kommt nur aus Engine-Zustand; Erzählerbehauptungen umgehen nie geschützte Mechanik.
const siegelVon = (c, id) => { const s = falten(c); return ansicht(s, s.vertraege[id]).siegel }

test('v2.2 R18 · Nur Engine-Ankünfte zählen: erzählte Reise ist Anzeige – kein Schritt, kein Tabu, kein Posten, kein Auftritt, kein Abgabeort', () => {
  const q = vertragAus('still', [ort('kapelle', 'ort.kapelle'), ort('wall', 'ort.wall', { halten: { bis: 900 }, frei: true })],
    [{ id: 'still', name: 's', braucht: ['kapelle'], tabu: [{ frage: 'ORT', ort: 'ort.krypta' }], gold: 100, xp: 300 }, { id: 'wache', name: 'w', braucht: ['kapelle', 'wall'], gold: 60, xp: 300 }],
    { buehne: [{ nach: 'kapelle', fakt: 'Der Küster wartet.', schafft: [{ t: 'wesen', id: 'q.still.kuester', name: 'Küster' }] }] })
  const c = chat(welt()); annehmen(c, q)
  antwort(c, ['ort.krypta', 'ort.kapelle', 'ort.wall'].map(nach => ({ t: 'reise', nach })), 'Er schaut in die Krypta, betet in der Kapelle und steigt auf den Wall.')
  spielzug(c, [{ t: 'zeit', minute: 900 }])
  let s = falten(c), e = auswerten(s, s.vertraege.still)
  assert.deepEqual([e.schritte.kapelle.erfuellt, e.schritte.wall.erfuellt, e.verbaut.still, s.hier], [false, false, false, HALLE])
  assert.equal(s.wesen['q.still.kuester'], undefined, 'kein Auftritt aus der Antwortphase, auch nicht im nächsten Zug')
  spielzug(c, [{ t: 'reise', nach: 'ort.kapelle' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'still' }])
  s = falten(c); assert.equal(s.gold, 100); assert.equal(s.wesen['q.still.kuester'].quelle, 'engine')
})

test('v2.2 R19 · Engine-Ort: Bühnenwesen stehen am Ort ihres Auftritts, das Gefolge reist mit; Handeln an ihnen verlangt Anwesenheit; keine Ankunft am eigenen Standort', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'reise', nach: 'ort.east_watch' }])
  let s = falten(c); assert.equal(s.wesen['q.laternen.tamsin'].ort, 'ort.schaeferhuette')
  spielzug(c, [{ t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' },
    { t: 'ende', id: 'q.laternen.tamsin', wie: 'getoetet', von: 'pc' }, { t: 'stirbt', id: 'q.laternen.tamsin', von: 'pc' }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort'])
  spielzug(c, [{ t: 'reise', nach: 'ort.east_watch' }]); assert.equal(abgelehnt(c).at(-1), 'schon_dort')
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: HALLE }])
  s = falten(c); assert.equal(s.wesen['q.laternen.tamsin'].ort, HALLE, 'das Gefolge reist mit'); assert.equal(auswerten(s, s.vertraege.laternen).bereit, true)
  // Wesen ohne Ort (Population) bleiben ungeprüft.
  const d = chat(welt()); annehmen(d, woelfe('w', 1))
  spielzug(d, [{ t: 'wesen', id: 'wild.w1', familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'reise', nach: 'ort.weit' }, { t: 'ende', id: 'wild.w1', wie: 'getoetet', von: 'pc' }])
  assert.equal(eva(d, 'w').bereit, true)
})

test('v2.2 R20 · Geber geprüft: an die Gilde nur aus der Hand und in einer Halle; vom Ort nur vor Ort; ein lebender Gegner gibt nichts her; Händler wie bisher', () => {
  const q = vertragAus('kiste', [ort('lager', 'ort.lager'), { id: 'kiste', frage: 'SACHE', sache: 'q.kiste.kiste', frei: true, text: 'Kiste' }], [{ id: 'voll', name: 'v', braucht: ['lager', 'kiste'], gold: 150, xp: 300 }],
    { buehne: [{ nach: 'lager', fakt: 'Rotzahn sitzt auf der Kiste, daneben liegt ein Beutel.', schafft: [{ t: 'wesen', id: 'q.kiste.rotzahn', name: 'Rotzahn', rolle: 'gegner' },
      { t: 'ding', id: 'q.kiste.kiste', name: 'Kiste', halter: 'q.kiste.rotzahn' }, { t: 'ding', id: 'q.kiste.beutel', name: 'Beutel', halter: 'ort.lager' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.lager' }, { t: 'gibt', id: 'q.kiste.kiste', an: 'pc' }, { t: 'reise', nach: HALLE }, { t: 'gibt', id: 'q.kiste.beutel', an: 'pc' }, { t: 'gibt', id: 'q.kiste.kiste', an: 'gilde' }])
  assert.deepEqual(abgelehnt(c), ['geber_wehrt_sich', 'nicht_vor_ort', 'nicht_in_der_hand'])
  spielzug(c, [{ t: 'reise', nach: 'ort.lager' }, { t: 'ende', id: 'q.kiste.rotzahn', wie: 'geflohen', von: 'pc' }, { t: 'gibt', id: 'q.kiste.kiste', an: 'pc' },
    { t: 'gibt', id: 'q.kiste.beutel', an: 'pc' }, { t: 'gibt', id: 'q.kiste.beutel', an: 'gilde' }])
  assert.equal(abgelehnt(c).at(-1), 'keine_halle')
  spielzug(c, [{ t: 'reise', nach: HALLE }, { t: 'gibt', id: 'q.kiste.kiste', an: 'gilde' }, { t: 'gibt', id: 'q.kiste.beutel', an: 'haendler.kraemer' }, { t: 'gibt', id: 'q.kiste.beutel', an: 'pc' }, { t: 'abgabe', id: 'kiste' }])
  const s = falten(c); assert.equal(s.gold, 150); assert.equal(s.dinge['q.kiste.beutel'].halter, 'pc', 'Händler: Verkauf und Rückkauf ohne Ortsprüfung')
})

test('v2.2 R21 · Reservierte IDs: erzählte Figuren heißen nie pc, gilde, verloren und tragen keine q./ort./town./halle./haendler./anker.-ID; gibt prüft Sonderhalter zuerst', () => {
  const c = chat(welt()); annehmen(c, laternen())
  const ids = ['pc', 'gilde', 'verloren', 'q.x.y', 'ort.markt', 'town.ashbridge', 'halle.ashbridge', 'haendler.kraemer', 'anker.brunnen']
  antwort(c, [...ids.map(id => ({ t: 'wesen', id, name: id })), { t: 'wesen', id: 'npc.wirt', name: 'der Wirt' }])
  const s = falten(c); assert.deepEqual(abgelehnt(c), ids.map(() => 'reservierte_identitaet')); assert.ok(s.wesen['npc.wirt'])
  const d = chat(welt()); annehmen(d, zaehlbuch())
  spielzug(d, [{ t: 'wesen', id: 'gilde', name: 'Gildenbote' }, { t: 'reise', nach: 'ort.alder.kapelle' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'gilde' }])
  assert.equal(abgelehnt(d).at(-1), 'keine_halle', 'auch ein Wesen „gilde“ macht den Weg nicht zum Schalter')
})

test('v2.2 R22 · Wirksamer Ausgang: Tod ohne Ausgang zählt mit Urheber; Wortbruch zahlt nur mit wortbruch:true, als Tabu trifft er; Tote melden schon_tot', () => {
  const q = vertragAus('eid', [{ id: 'gestellt', frage: 'AUSGANG', ziel: 'q.eid.varr', wie: ['ergeben'], frei: true, text: 'g' },
    { id: 'tot', frage: 'AUSGANG', ziel: 'q.eid.varr', frei: true, text: 't' }, { id: 'bruch', frage: 'AUSGANG', ziel: 'q.eid.varr', wortbruch: true, frei: true, text: 'b' }],
  [{ id: 'kampf', name: 'k', braucht: ['tot'], gold: 100, xp: 300 }, { id: 'rache', name: 'r', braucht: ['bruch'], gold: 50, xp: 300 },
    { id: 'wort', name: 'w', braucht: ['gestellt'], tabu: [{ frage: 'AUSGANG', ziel: 'q.eid.varr', wortbruch: true }], gold: 80, xp: 300 }])
  const lauf = (...ev) => { const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'wesen', id: 'q.eid.varr', name: 'Varr' }, ...ev]); return c }
  const varr = (wie, von = 'pc') => ({ t: 'ende', id: 'q.eid.varr', wie, von })
  let c = lauf({ t: 'stirbt', id: 'q.eid.varr', von: 'pc' }); assert.equal(eva(c, 'eid').weg.id, 'kampf', 'stirbt durch Alaric = getötet durch Alaric')
  c = lauf({ t: 'stirbt', id: 'q.eid.varr' }); assert.match(eva(c, 'eid').schritte.tot.warum, /von anderen/, 'ohne Urheber: fremd')
  c = lauf(varr('ergeben'), varr('getoetet'), varr('geflohen'))
  let e = eva(c, 'eid'); assert.equal(e.weg.id, 'rache'); assert.equal(e.verbaut.wort, true); assert.match(e.schritte.tot.warum, /nach der Aufgabe getötet/)
  assert.deepEqual(abgelehnt(c), ['schon_tot'])
  c = lauf(varr('ergeben'), { t: 'stirbt', id: 'q.eid.varr', von: 'fremd' }); assert.equal(eva(c, 'eid').weg.id, 'wort', 'Tod durch andere nach dem Ergeben: ergeben bleibt')
  c = lauf(varr('geflohen'), { t: 'stirbt', id: 'q.eid.varr', von: 'pc' }); assert.match(eva(c, 'eid').schritte.tot.warum, /nach dem Abzug getötet/)
  c = lauf(varr('geflohen', 'fremd'), varr('getoetet')); assert.deepEqual(abgelehnt(c), ['schon_beendet'], 'wer vor anderen floh, ist fort')
  // Population: derselbe wirksame Ausgang (stirbt durch Alaric zählt als Jagd)
  const w = chat(welt()); annehmen(w, woelfe('w', 1))
  spielzug(w, [{ t: 'wesen', id: 'wild.w1', familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'stirbt', id: 'wild.w1', von: 'pc' }])
  assert.equal(eva(w, 'w').bereit, true)
})

test('v2.2 R23 · Kopplung vollständig: stirbt koppelt wie ende; Feld speichert {von, wie}; ein Auftritt ergänzt ein Feld-Wesen, ohne seinen Ausgang zu ändern', () => {
  const staetten = { 'turm.marl': { instanz: 1, felder: ['knechte', 'mabry'], kopf: 'mabry', wesen: { mabry: 'q.turm.mabry' } } }
  const q = vertragAus('turm', [ort('turm', 'ort.turm'), { id: 'gestellt', frage: 'AUSGANG', ebene: 'turm.marl', feld: 'mabry', wie: ['ergeben'], frei: true, text: 'g' },
    { id: 'fort', frage: 'AUSGANG', ebene: 'turm.marl', feld: 'mabry', von: 'fremd', frei: true, text: 'f' }],
  [{ id: 'gestellt', name: 'g', braucht: ['turm', 'gestellt'], gold: 140, xp: 300 }, { id: 'fort', name: 'f', braucht: ['turm', 'fort'], gold: 60, xp: 300 }],
  { staetten, buehne: [{ nach: 'turm', fakt: 'Mabry', schafft: [{ t: 'wesen', id: 'q.turm.mabry', name: 'Mabry die Graue', vorlage: 'bandit', rolle: 'gegner' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.turm' }, { t: 'stirbt', id: 'q.turm.mabry', von: 'pc' }])
  let s = falten(c); assert.deepEqual([s.ebenen['turm.marl'].fortschritt.mabry, s.ebenen['turm.marl'].feldWie.mabry], ['pc', 'getoetet'])
  assert.equal(eva(c, 'turm').schritte.gestellt.unmoeglich, true)
  const d = chat(welt()); annehmen(d, q)
  spielzug(d, [{ t: 'reise', nach: 'ort.turm' }, { t: 'ende', id: 'q.turm.mabry', wie: 'ergeben', von: 'pc' }])
  assert.equal(eva(d, 'turm').weg.id, 'gestellt', 'Feldfrage mit wie')
  const e = chat(welt()); annehmen(e, q)
  spielzug(e, [{ t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'mabry', von: 'fremd', wie: 'geflohen' }, { t: 'reise', nach: 'ort.turm' }])
  s = falten(e); const m = s.wesen['q.turm.mabry']
  assert.deepEqual([m.name, m.vorlage, m.rolle, m.ende.wie, m.ende.von, m.lebt], ['Mabry die Graue', 'bandit', 'gegner', 'geflohen', 'fremd', true])
  assert.ok(!abgelehnt(e).includes('id_vergeben')); assert.equal(eva(e, 'turm').weg.id, 'fort')
})

test('v2.2 R24 · Posten: ohne Wachbeginn ab dem vorigen Schritt (Durchreise davor bricht nichts, Anwesenheit zählt); Ankunft nach bis und Frist vor dem vorigen Schritt sind unmöglich', () => {
  const bis = 24 * 60
  const q = () => vertragAus('nacht', [ort('a', 'ort.a'), ort('p', 'ort.p', { halten: { bis } })], [{ id: 'voll', name: 'v', braucht: ['a', 'p'], gold: 60, xp: 300 }])
  const c = chat(welt()); annehmen(c, q())
  spielzug(c, [{ t: 'reise', nach: 'ort.p' }, { t: 'reise', nach: 'ort.a' }, { t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: bis }])
  assert.equal(eva(c, 'nacht').bereit, true, 'Durchreise vor dem vorigen Schritt bricht nichts')
  const k = vertragAus('k', [{ id: 'x', frage: 'AUSGANG', ziel: 'q.k.x', text: 'x' }, ort('p', 'ort.p', { halten: { bis } })], [{ id: 'voll', name: 'v', braucht: ['x', 'p'], gold: 60, xp: 300 }])
  const d = chat(welt()); annehmen(d, k)
  spielzug(d, [{ t: 'wesen', id: 'q.k.x', name: 'X' }, { t: 'reise', nach: 'ort.p' }, { t: 'ende', id: 'q.k.x', wie: 'getoetet', von: 'pc' }, { t: 'zeit', minute: bis }])
  assert.equal(eva(d, 'k').bereit, true, 'wer beim vorigen Schritt schon am Posten steht, ist angekommen')
  const e = chat(welt()); annehmen(e, q())
  spielzug(e, [{ t: 'reise', nach: 'ort.a' }, { t: 'zeit', minute: bis + 60 }, { t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: bis + 120 }])
  let r = eva(e, 'nacht').schritte.p; assert.equal(r.unmoeglich, true); assert.match(r.warum, /Zeitfenster/)
  const f = chat(welt()); annehmen(f, q())
  spielzug(f, [{ t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: bis }, { t: 'reise', nach: 'ort.a' }])
  r = eva(f, 'nacht').schritte.p; assert.equal(r.unmoeglich, true); assert.equal(siegelVon(f, 'nacht'), 'UNERFÜLLBAR')
})

test('v2.2 R25 · Ordnung für alle Prüffragen: eine zu früh getroffene Wahl zieht die Reihenfolge nicht zurück (verbaut, weil sie nur einmal fällt)', () => {
  const q = vertragAus('kette', [ort('a', 'ort.a'), { id: 'w', frage: 'WAHL', optionen: ['ja'], text: 'w' }, ort('b', 'ort.b')], [{ id: 'voll', name: 'v', braucht: ['a', 'w', 'b'], gold: 50, xp: 300 }])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'wahl', id: 'kette', schritt: 'w', option: 'ja' }, { t: 'reise', nach: 'ort.b' }, { t: 'reise', nach: 'ort.a' }])
  const e = eva(c, 'kette'); assert.equal(e.schritte.w.unmoeglich, true); assert.match(e.schritte.w.warum, /vor dem vorigen Schritt/); assert.equal(e.schritte.b.erfuellt, false)
  const d = chat(welt()); annehmen(d, q)
  spielzug(d, [{ t: 'reise', nach: 'ort.a' }, { t: 'wahl', id: 'kette', schritt: 'w', option: 'ja' }, { t: 'reise', nach: 'ort.b' }])
  assert.equal(eva(d, 'kette').bereit, true)
})

test('v2.2 R26 · Aufdeckung: verdeckte Wahl erst nach dem Auftritt (kein Preis); wer am Aufdeckungsort steht, ist angekommen; verdeckt Unmögliches heißt „nicht mehr erreichbar“', () => {
  const q = vertragAus('hof', [ort('hof', 'ort.hof'), ort('brunnen', 'ort.hof', { sichtbar: false, text: 'Zum Brunnen im Hof' }),
    { id: 'w', frage: 'WAHL', optionen: ['zahlen', 'nein'], preis: { zahlen: 30 }, frei: true, sichtbar: false, text: 'w' }],
  [{ id: 'voll', name: 'v', braucht: ['hof', 'brunnen', 'w'], wahl: { w: 'zahlen' }, gold: 50, xp: 300 }],
  { buehne: [{ nach: 'hof', fakt: 'Im Hof steht ein Brunnen; der Wirt nennt einen Preis.', zeigt: ['brunnen', 'w'], schafft: [] }] })
  const c = chat(welt({ gold: 40 })); annehmen(c, q)
  spielzug(c, [{ t: 'wahl', id: 'hof', schritt: 'w', option: 'zahlen' }])
  assert.equal(abgelehnt(c).at(-1), 'wahl_noch_nicht_moeglich'); assert.equal(falten(c).gold, 40, 'kein Preis für eine ungestellte Frage')
  spielzug(c, [{ t: 'reise', nach: 'ort.hof' }, { t: 'wahl', id: 'hof', schritt: 'w', option: 'zahlen' }])
  assert.equal(eva(c, 'hof').bereit, true, 'am Aufdeckungsort stehen genügt; die Wahl gilt nach der Aufdeckung')
  const f = vertragAus('frist', [ort('a', 'ort.a'), ort('b', 'ort.b', { bis: 600, sichtbar: false, text: 'Geheimer Treffpunkt' })], [{ id: 'voll', name: 'v', braucht: ['a', 'b'], gold: 50, xp: 300 }],
    { buehne: [{ nach: 'a', fakt: 'f', zeigt: ['b'], schafft: [] }] })
  const d = chat(welt()); annehmen(d, f); spielzug(d, [{ t: 'zeit', minute: 700 }])
  const s = falten(d), a = ansicht(s, s.vertraege.frist)
  assert.deepEqual([a.siegel, a.schritte.map(x => x.id).join()], ['UNERFÜLLBAR', 'a'], 'Siegel sagt unerfüllbar, die Karte verrät den Schritt nicht')
  assert.equal(auswerten(s, s.vertraege.frist).schritte.b.warum, 'nicht mehr erreichbar')
  const g = chat(welt()); spielzug(g, [{ t: 'aushang', v: f }, { t: 'zeit', minute: 700 }])
  assert.equal(brett(falten(g), HALLE).abgenommen[0].warum, 'fenster_geschlossen', 'machbar und Siegel stimmen überein')
  // Ein Abgang vor der Aufdeckung bricht keinen verdeckten Posten (er beginnt frühestens mit ihr).
  const p = vertragAus('wacht', [ort('a', 'ort.a'), ort('p', 'ort.p', { halten: { bis: 24 * 60 }, sichtbar: false, frei: true })], [{ id: 'voll', name: 'v', braucht: ['a', 'p'], gold: 50, xp: 300 }],
    { buehne: [{ nach: 'a', fakt: 'Bleib bis Mitternacht am Pass.', zeigt: ['p'], schafft: [] }] })
  const h = chat(welt()); annehmen(h, p); spielzug(h, [{ t: 'reise', nach: 'ort.p' }, { t: 'reise', nach: 'ort.x' }])
  assert.equal(eva(h, 'wacht').schritte.p.warum, 'noch nicht aufgedeckt')
  spielzug(h, [{ t: 'reise', nach: 'ort.a' }, { t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 24 * 60 }]); assert.equal(eva(h, 'wacht').bereit, true)
})

test('v2.2 R27 · Bühne je Eintrag: zwei Einträge auf einem Auslöser kommen beide; keine ID doppelt; vorhandenes Ding wechselt den Halter; ausser sieht den Weltzustand', () => {
  const q = vertragAus('tor', [ort('tor', 'ort.tor'), { id: 'fort', frage: 'AUSGANG', ebene: 'tor.st', feld: 'wache', von: 'fremd', frei: true, sichtbar: false, text: 'Hilfsschritt' }],
    [{ id: 'voll', name: 'v', braucht: ['tor'], gold: 20, xp: 300 }],
    { staetten: { 'tor.st': { instanz: 1, felder: ['wache'] } },
      buehne: [{ id: 'wirt', nach: 'tor', fakt: 'Der Wirt.', schafft: [{ t: 'wesen', id: 'q.tor.wirt', name: 'Wirt' }, { t: 'ding', id: 'q.tor.schluessel', name: 'Schlüssel', halter: 'q.tor.wirt' }] },
        { nach: 'tor', fakt: 'Die Magd.', schafft: [{ t: 'wesen', id: 'q.tor.wirt', name: 'Wirt' }, { t: 'wesen', id: 'q.tor.magd', name: 'Magd' }] },
        { nach: 'tor', ausser: ['fort'], fakt: 'Die Torwache.', schafft: [{ t: 'wesen', id: 'q.tor.wache', name: 'Torwache' }] }] })
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: q }, { t: 'ebene.feld', ebene: 'tor.st', instanz: 1, feld: 'wache', von: 'fremd' }, { t: 'annahme', id: 'tor' }, { t: 'reise', nach: 'ort.tor' }])
  const s = falten(c), t = s.vertraege.tor
  assert.deepEqual(Object.keys(t.auftritte).sort(), ['1', 'wirt']); assert.ok(s.wesen['q.tor.magd'])
  assert.equal(s.wesen['q.tor.wache'], undefined, 'ausser: das Feld fiel schon vor der Annahme'); assert.ok(!abgelehnt(c).includes('id_vergeben'))
  assert.equal(t.gezeigt.tor.fakt, 'Der Wirt.')
  const f = vertragAus('tor2', [ort('keller', 'ort.keller')], [{ id: 'voll', name: 'v', braucht: ['keller'], gold: 20, xp: 300 }],
    { buehne: [{ nach: 'keller', fakt: 'Der Schlüssel liegt im Keller.', schafft: [{ t: 'ding', id: 'q.tor.schluessel', name: 'Schlüssel', halter: 'ort.keller' }] }] })
  annehmen(c, f); spielzug(c, [{ t: 'reise', nach: 'ort.keller' }])
  const d = falten(c).dinge['q.tor.schluessel']; assert.equal(d.halter, 'ort.keller'); assert.equal(d.verlauf.at(-1).auftritt, 'tor2')
  spielzug(c, [{ t: 'ding', id: 'q.tor.schluessel', name: 'Schlüssel', halter: 'pc' }]); assert.equal(abgelehnt(c).at(-1), 'id_vergeben', 'nur ein Auftritt setzt ein vorhandenes Ding um')
})

test('v2.2 R28 · SACHE: Einrastpunkt ist der Beginn der ununterbrochenen Strecke bei gültigen Haltern; ein toter Empfänger macht die Übergabe unmöglich', () => {
  const q = vertragAus('brief', [{ id: 'brief', frage: 'SACHE', sache: 'q.brief.brief', text: 'b' }, ort('zeuge', 'ort.zeuge')], [{ id: 'voll', name: 'v', braucht: ['brief', 'zeuge'], gold: 50, xp: 300 }])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'ding', id: 'q.brief.brief', name: 'Brief', halter: 'pc' }, { t: 'reise', nach: 'ort.zeuge' }, { t: 'reise', nach: HALLE }, { t: 'gibt', id: 'q.brief.brief', an: 'gilde' }])
  assert.equal(eva(c, 'brief').bereit, true, 'pc → gilde verschiebt den Einrastpunkt nicht')
  const d = chat(welt()); annehmen(d, q)
  spielzug(d, [{ t: 'ding', id: 'q.brief.brief', name: 'Brief', halter: 'pc' }, { t: 'reise', nach: 'ort.zeuge' }, { t: 'gibt', id: 'q.brief.brief', an: 'ort.zeuge' }, { t: 'gibt', id: 'q.brief.brief', an: 'pc' }])
  assert.equal(eva(d, 'brief').schritte.zeuge.erfuellt, false, 'eine Unterbrechung beginnt eine neue Strecke')
  const r = vertragAus('ring', [ort('kapelle', 'ort.kapelle'), { id: 'ring', frage: 'SACHE', sache: 'q.ring.ring', an: 'q.ring.bruder', frei: true, text: 'Ring' }],
    [{ id: 'voll', name: 'v', braucht: ['kapelle', 'ring'], gold: 50, xp: 300 }],
    { buehne: [{ nach: 'kapelle', fakt: 'f', schafft: [{ t: 'wesen', id: 'q.ring.bruder', name: 'Bruder Anselm' }, { t: 'ding', id: 'q.ring.ring', name: 'Ring', halter: 'pc' }] }] })
  const e = chat(welt()); annehmen(e, r); spielzug(e, [{ t: 'reise', nach: 'ort.kapelle' }, { t: 'stirbt', id: 'q.ring.bruder', von: 'fremd' }])
  const x = eva(e, 'ring').schritte.ring; assert.deepEqual([x.unmoeglich, x.warum], [true, 'Empfänger tot']); assert.equal(siegelVon(e, 'ring'), 'UNERFÜLLBAR')
})

test('v2.2 R29 · Ziel-Tabus sehen den Weltzustand und nehmen schon am Aushang ab; Populations- und Feld-Tabus behalten die Annahmegrenze', () => {
  const q = vertragAus('schonung', [ort('hof', 'ort.hof')], [{ id: 'mild', name: 'm', braucht: ['hof'], tabu: [{ frage: 'AUSGANG', ziel: 'q.alt.bote', wie: ['getoetet'] }], gold: 80, xp: 300 }])
  const c = chat(welt()); spielzug(c, [{ t: 'wesen', id: 'q.alt.bote', name: 'Bote' }, { t: 'ende', id: 'q.alt.bote', wie: 'getoetet', von: 'pc' }, { t: 'aushang', v: q }, { t: 'annahme', id: 'schonung' }])
  assert.equal(brett(falten(c), HALLE).abgenommen[0].warum, 'tabu_verletzt'); assert.equal(abgelehnt(c).at(-1), 'tabu_verletzt')
  const zwei = { ...q, id: 'zwei', wege: [...q.wege, { id: 'hart', name: 'h', braucht: ['hof'], gold: 40, xp: 300 }] }
  const d = chat(welt()); spielzug(d, [{ t: 'wesen', id: 'q.alt.bote', name: 'Bote' }, { t: 'ende', id: 'q.alt.bote', wie: 'getoetet', von: 'pc' }, { t: 'aushang', v: zwei }, { t: 'annahme', id: 'zwei' }, { t: 'reise', nach: 'ort.hof' }])
  const e = eva(d, 'zwei'); assert.deepEqual([e.verbaut.mild, e.weg.id], [true, 'hart'])
  const p = vertragAus('pfad', [ort('hof', 'ort.hof')], [{ id: 'mild', name: 'm', braucht: ['hof'], tabu: [{ frage: 'AUSGANG', familie: 'wolf', gebiet: 'g', n: 1 }], gold: 80, xp: 300 }])
  const w = chat(welt()); spielzug(w, [{ t: 'wesen', id: 'wild.w', familie: 'wolf', gebiet: 'g', stufe: 3 }, { t: 'ende', id: 'wild.w', wie: 'getoetet', von: 'pc' }, { t: 'aushang', v: p }, { t: 'annahme', id: 'pfad' }, { t: 'reise', nach: 'ort.hof' }])
  assert.equal(eva(w, 'pfad').bereit, true, 'ein Wolf vor der Annahme verletzt „kein Wolf getötet“ nicht')
})

test('v2.2 R30 · Anzeige: Fenster vor Person; NUR TEILSTUFE schon am gelisteten Aushang; Alarics eigene Räumung vor der Annahme nennt Alaric', () => {
  const t = vertragAus('treff', [ort('treff', 'ort.furt', { mit: 'q.treff.oda', bis: 600 })], [{ id: 'voll', name: 'v', braucht: ['treff'], gold: 50, xp: 300 }])
  const c = chat(welt()); annehmen(c, t); spielzug(c, [{ t: 'zeit', minute: 700 }])
  let r = eva(c, 'treff').schritte.treff; assert.deepEqual([r.unmoeglich, r.warum], [true, 'das Zeitfenster hat sich geschlossen'])
  const n = vertragAus('nur', [ort('leise', 'ort.reach', { bis: 600, frei: true }), ort('spur', 'ort.spur', { frei: true })], [{ id: 'leise', name: 'l', braucht: ['leise'], gold: 120, xp: 300 }],
    { teil: { id: 'teil', name: 't', braucht: ['spur'], gold: 40, xp: 100 } })
  const d = chat(welt()); spielzug(d, [{ t: 'aushang', v: n }, { t: 'zeit', minute: 700 }])
  let s = falten(d); assert.equal(brett(s, HALLE).offen[0].hinweis, 'NUR TEILSTUFE'); assert.equal(ansicht(s, s.vertraege.nur).siegel, 'NUR TEILSTUFE')
  const st = vertragAus('staette', [{ id: 'raeumen', frage: 'AUSGANG', ebene: 'hof.st', text: 'r' }], [{ id: 'voll', name: 'v', braucht: ['raeumen'], gold: 90, xp: 300 }], { staetten: { 'hof.st': { instanz: 1, felder: ['a'] } } })
  const e = chat(welt()); spielzug(e, [{ t: 'aushang', v: st }, { t: 'ebene.feld', ebene: 'hof.st', instanz: 1, feld: 'a', von: 'pc' }])
  s = falten(e); r = auswerten(s, s.vertraege.staette).schritte.raeumen
  assert.match(r.warum, /^von Alaric vor der Annahme geräumt/); assert.doesNotMatch(r.warum, /von anderen/)
})

test('v2.2 R31 · Robustheit: kein Neuaushang über laufendem oder erledigtem Vertrag; waehleSwipe nur gültig; Vertragsdaten werden geprüft', () => {
  const c = chat(welt()); annehmen(c, woelfe())
  spielzug(c, [{ t: 'aushang', v: woelfe() }]); assert.equal(abgelehnt(c).at(-1), 'schon_ausgehaengt'); assert.equal(v(c, 'woelfe').status, 'aktiv')
  const g = chat(welt()); spielzug(g, [{ t: 'aushang', v: woelfe() }, { t: 'aushang', v: { ...woelfe(), titel: 'neu' } }])
  assert.equal(v(g, 'woelfe').titel, 'neu', 'ein nur gelisteter Aushang darf erneuert werden')
  assert.throws(() => waehleSwipe(c, 0), /letzten Antwort/)
  antwort(c, []); assert.throws(() => waehleSwipe(c, 1)); assert.throws(() => waehleSwipe(c, -1)); assert.doesNotThrow(() => waehleSwipe(c, 0))
  const w = (braucht, extra = {}) => [{ id: 'v', name: 'v', braucht, gold: 10, xp: 1, ...extra }]
  const kaputt = [
    [{ ...woelfe('a'), wege: w(['fehlt']) }, 'vertrag_ungueltig: braucht:v'],
    [vertragAus('b', [ort('o', 'ort.o', { bis: NaN })], w(['o'])), 'vertrag_ungueltig: zeit:o'],
    [vertragAus('c', [{ id: 'x', frage: 'WAHL', optionen: ['y'], preis: { y: -5 }, text: 'x' }], w(['x'])), 'vertrag_ungueltig: preis:x'],
    [vertragAus('d', [ort('o', 'ort.o', { halten: { bis: Infinity } })], w(['o'])), 'vertrag_ungueltig: zeit:o'],
    [vertragAus('e', [ort('o', 'ort.o')], w(['o'], { tabu: [{ frage: 'WAHL', id: 'gibtsnicht' }] })), 'vertrag_ungueltig: tabu:v'],
    [vertragAus('f', [ort('o', 'ort.o')], w(['o'], { gold: -10 })), 'vertrag_ungueltig: lohn:v']]
  const d = chat(welt()); spielzug(d, kaputt.map(([x]) => ({ t: 'aushang', v: x })))
  assert.deepEqual(abgelehnt(d), kaputt.map(([, grund]) => grund)); assert.deepEqual(Object.keys(falten(d).vertraege), [])
})

test('v2.2 Grenze (S2-K5) · Sonst-Auftritt für ein verpasstes Fenster: ein Auftritt, der erst kommt, wenn ein Schritt unmöglich wurde', {
  todo: 'Bewusst nicht umgesetzt (Vorgabe v2.2): buehne kennt nur wahl/ausser (erfüllte Schritte), keine Bedingung „wenn unmöglich“. ' +
    'Ein verpasstes Fenster bleibt eine Grenze; Module schreiben es als Begegnungsregel bzw. „Ohne Eingreifen“, nicht als Auftritt. ' +
    'Die Assertion beschreibt das gewünschte Verhalten mit einem gedachten Feld `erst: {unmoeglich: [...]}`.'
}, () => {
  const q = vertragAus('mutter', [ort('reach', 'ort.reach', { frei: true }), ort('leise', 'ort.reach', { bis: 600, frei: true })],
    [{ id: 'leise', name: 'l', braucht: ['leise'], gold: 120, xp: 300 }, { id: 'laut', name: 'w', braucht: ['reach'], gold: 80, xp: 300 }],
    { buehne: [{ nach: 'reach', erst: { unmoeglich: ['leise'] }, fakt: 'Die Alte Mutter ist wach.', schafft: [{ t: 'wesen', id: 'q.mutter.mutter', name: 'Alte Mutter' }] }] })
  const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'reise', nach: 'ort.reach' }])
  assert.equal(falten(c).wesen['q.mutter.mutter'], undefined, 'im Fenster keine Wachzeile')
  const d = chat(welt()); annehmen(d, q); spielzug(d, [{ t: 'zeit', minute: 700 }, { t: 'reise', nach: 'ort.reach' }])
  assert.ok(falten(d).wesen['q.mutter.mutter'], 'nach dem Fenster ist sie wach')
})
