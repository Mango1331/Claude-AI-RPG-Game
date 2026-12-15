// Unabhängiges Red Team gegen den Erfüllungskern v2.1 (kern.mjs), fortgeschrieben für v2.2. Jeder Test hält einen Angriff fest.
// G1–G19: Angriffe, die schon v2.1 hielt. B1–B20: Befunde gegen v2.1 (damals todo), mit v2.2 (R18–R31) behoben und jetzt scharf.
// Nur Importe aus kern.mjs und beispiele.mjs; kleine Inline-Verträge stehen beim Test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, waehleSwipe, bearbeite, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { HALLE, laternen, woelfe, faehrmann, wache, zaehlbuch, luchsJagdhaus } from '../kern/beispiele.mjs'

const welt = (extra = {}) => ({ hier: HALLE, hallen: [HALLE], ...extra })
const eva = (c, id) => { const s = falten(c); return auswerten(s, s.vertraege[id]) }
const siegel = (c, id) => { const s = falten(c); return ansicht(s, s.vertraege[id]).siegel }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const annehmen = (c, ...vs) => spielzug(c, [...vs.map(x => ({ t: 'aushang', v: x })), ...vs.map(x => ({ t: 'annahme', id: x.id }))])
const ort = (id, o, extra = {}) => ({ id, frage: 'ORT', ort: o, text: id, ...extra })
const V = (id, schritte, wege, extra = {}) => ({ id, titel: id, halle: HALLE, art: 'test', stufe: 3, typ: 'standard', schritte, wege, ...extra })
const weg = (id, braucht, gold, extra = {}) => ({ id, name: id, braucht, gold, xp: 300, ...extra })

// Zoellner-artige Einmalstätte: Kopffeld an die Anführerin gekoppelt.
const turmStaette = () => ({ 'turm.marl': { instanz: 1, felder: ['knechte', 'mabry'], kopf: 'mabry', wesen: { mabry: 'q.turm.mabry' } } })
const turm = () => V('turm', [ort('turm', 'ort.turm'), { id: 'erschlagen', frage: 'AUSGANG', ziel: 'q.turm.mabry', wie: ['getoetet'], frei: true },
  { id: 'raeumen', frage: 'AUSGANG', ebene: 'turm.marl', frei: true }],
  [weg('kopf', ['turm', 'erschlagen'], 140), weg('geraeumt', ['turm', 'raeumen'], 120)],
  { staetten: turmStaette(), buehne: [{ nach: 'turm', fakt: 'Im Turm sitzt Mabry.', schafft: [{ t: 'wesen', id: 'q.turm.mabry', name: 'Mabry', rolle: 'gegner' }] }] })

// =================================================================== Gehaltene Angriffe (Regeln 1–17)

test('G1 · Regel 1 / v2.2 R18: erzählte Ankunft öffnet keinen Ort (auch keinen einfachen), trägt nichts, schließt keine Frist und bezieht keinen Posten; die Engine bleibt stehen', () => {
  const q = V('g1', [ort('markt', 'ort.markt', { frei: true }), ort('frist', 'ort.furt', { bis: 600, frei: true }),
    ort('trage', 'ort.lager', { traegt: 'q.g1.sack', frei: true }), ort('posten', 'ort.wall', { halten: { bis: 900 }, frei: true })],
  [weg('voll', ['markt', 'frist', 'trage', 'posten'], 80)])
  const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'ding', id: 'q.g1.sack', name: 'Sack', halter: 'pc' }])
  antwort(c, ['ort.markt', 'ort.furt', 'ort.lager', 'ort.wall'].map(nach => ({ t: 'reise', nach })), 'Er zieht über Markt, Furt und Lager zum Wall.')
  spielzug(c, [{ t: 'zeit', minute: 900 }])
  const s = falten(c), e = auswerten(s, s.vertraege.g1)
  assert.equal(e.schritte.markt.erfuellt, false, 'v2.2 R18: auch der einfache Ort verlangt eine Engine-Ankunft')
  assert.equal(s.log.filter(x => x.t === 'reise' && x.erzaehlt).length, 4, 'erzählte Reisen stehen nur zur Anzeige im Protokoll')
  assert.equal(e.schritte.frist.erfuellt, false); assert.equal(e.schritte.trage.erfuellt, false); assert.equal(e.schritte.posten.erfuellt, false)
  assert.equal(s.hier, HALLE)
})

test('G2 · Regel 2: erzählte Zeit beendet keinen Posten; Engine-Zeit läuft nie rückwärts', () => {
  const q = V('g2', [ort('p', 'ort.p', { halten: { ab: 20 * 60, bis: 30 * 60 } })], [weg('voll', ['p'], 60)])
  const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 21 * 60 }])
  antwort(c, [{ t: 'zeit', minute: 30 * 60 }], 'Der Morgen graut.')
  assert.equal(eva(c, 'g2').schritte.p.warum, 'die Wache läuft')
  spielzug(c, [{ t: 'zeit', minute: 20 * 60 }]); assert.ok(abgelehnt(c).includes('zeit_rueckwaerts'))
  spielzug(c, [{ t: 'zeit', minute: 30 * 60 }]); assert.equal(eva(c, 'g2').bereit, true)
})

test('G3 · Regel 3: drei geordnete Orte rückwärts besucht rasten beim zweiten Durchgang ein; ein Posten darf vor dem vorigen Schritt bezogen werden', () => {
  const q = V('g3', [ort('a', 'ort.a'), ort('b', 'ort.b'), ort('c', 'ort.c')], [weg('voll', ['a', 'b', 'c'], 60)])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, ['ort.c', 'ort.b', 'ort.a'].map(nach => ({ t: 'reise', nach })))
  let e = eva(c, 'g3'); assert.deepEqual([e.schritte.a.erfuellt, e.schritte.b.erfuellt, e.schritte.c.erfuellt], [true, false, false])
  spielzug(c, ['ort.b', 'ort.c'].map(nach => ({ t: 'reise', nach }))); assert.equal(eva(c, 'g3').bereit, true)
  // Posten nach einem Ausgang: Ankunft vor dem Kampf, Frist danach → erfüllt.
  const p = V('g3p', [{ id: 'x', frage: 'AUSGANG', ziel: 'q.g3p.x', wie: ['getoetet'] }, ort('p', 'ort.p', { halten: { bis: 24 * 60 } })], [weg('voll', ['x', 'p'], 60)])
  const d = chat(welt()); annehmen(d, p)
  spielzug(d, [{ t: 'wesen', id: 'q.g3p.x', name: 'X' }, { t: 'reise', nach: 'ort.p' }, { t: 'ende', id: 'q.g3p.x', wie: 'getoetet', von: 'pc' }, { t: 'zeit', minute: 24 * 60 }])
  assert.equal(eva(d, 'g3p').bereit, true)
})

test('G4 · Regel 4: Schützling fällt nach dem Ende der Wache → erfüllt; davor → unmöglich; Geleit bucht nur Lebende', () => {
  const basis = () => { const c = chat(welt()); spielzug(c, [{ t: 'wesen', id: 'bauer.pell', name: 'Bauer Pell' }]); annehmen(c, wache()); spielzug(c, [{ t: 'reise', nach: 'ort.pippin.obstgarten' }]); return c }
  const a = basis(); spielzug(a, [{ t: 'zeit', minute: 30 * 60 }, { t: 'stirbt', id: 'bauer.pell', von: 'fremd' }]); assert.equal(eva(a, 'wache').bereit, true)
  const b = basis(); spielzug(b, [{ t: 'zeit', minute: 29 * 60 }, { t: 'stirbt', id: 'bauer.pell' }, { t: 'zeit', minute: 30 * 60 }]); assert.equal(eva(b, 'wache').unmoeglich, true)
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'stirbt', id: 'q.laternen.tamsin' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: HALLE }])
  assert.ok(abgelehnt(c).includes('nicht_da')); assert.equal(eva(c, 'laternen').schritte.heim.unmoeglich, true)
})

test('G5 · Regel 5: Ankunft genau zur Minute des Wachbeginns zählt; Abgang genau zum Wachbeginn bricht den Posten', () => {
  const q = V('g5', [ort('p', 'ort.p', { halten: { ab: 22 * 60, bis: 30 * 60 } })], [weg('voll', ['p'], 60)])
  const c = chat(welt()); annehmen(c, q); spielzug(c, [{ t: 'zeit', minute: 22 * 60 }, { t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 30 * 60 }])
  assert.equal(eva(c, 'g5').bereit, true)
  const d = chat(welt()); annehmen(d, q); spielzug(d, [{ t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 22 * 60 }, { t: 'reise', nach: 'ort.q' }])
  assert.match(eva(d, 'g5').schritte.p.warum, /verlassen/)
  // Gesperrt bei der Annahme, wenn der Wachbeginn vorbei ist (machbar und Prüfung sagen dasselbe).
  const e = chat(welt()); spielzug(e, [{ t: 'aushang', v: q }, { t: 'zeit', minute: 22 * 60 + 1 }, { t: 'annahme', id: 'g5' }])
  assert.ok(abgelehnt(e).includes('fenster_geschlossen'))
})

test('G6 · Regel 6: Wortbruch auch über stirbt {von:pc}; stirbt ohne Urheber und Tod durch andere lassen „ergeben“ stehen; Tote bekommen kein ende', () => {
  const lauf = tod => { const c = chat(welt()); annehmen(c, faehrmann())
    spielzug(c, [{ t: 'reise', nach: 'ort.greywater' }, { t: 'ende', id: 'q.faehr.voss', wie: 'ergeben', von: 'pc' }, { t: 'wahl', id: 'faehr', schritt: 'urteil', option: 'vergleich' }, tod]); return eva(c, 'faehr') }
  const wb = lauf({ t: 'stirbt', id: 'q.faehr.voss', von: 'pc' })
  assert.equal(wb.verbaut.vergleich, true); assert.match(wb.schritte.gestellt.warum, /nach der Aufgabe getötet/)
  assert.equal(lauf({ t: 'stirbt', id: 'q.faehr.voss' }).weg.id, 'vergleich')
  assert.equal(lauf({ t: 'ende', id: 'q.faehr.voss', wie: 'getoetet', von: 'fremd' }).weg.id, 'vergleich')
  // TABU wie:['getoetet'] greift ab der Tat.
  const q = { ...faehrmann(), id: 'faehr2', wege: [{ ...faehrmann().wege[1], tabu: [{ frage: 'AUSGANG', ziel: 'q.faehr.voss', wie: ['getoetet'] }] }] }
  q.buehne = [{ ...q.buehne[0], schafft: [{ t: 'wesen', id: 'q.faehr.voss', name: 'Voss', rolle: 'gegner' }] }]
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.greywater' }, { t: 'ende', id: 'q.faehr.voss', wie: 'ergeben', von: 'pc' }, { t: 'wahl', id: 'faehr2', schritt: 'urteil', option: 'vergleich' }])
  assert.equal(eva(c, 'faehr2').bereit, true)
  spielzug(c, [{ t: 'ende', id: 'q.faehr.voss', wie: 'getoetet', von: 'pc' }]); assert.equal(eva(c, 'faehr2').verbaut.vergleich, true)
  const d = chat(welt()); spielzug(d, [{ t: 'wesen', id: 'x', name: 'X' }, { t: 'stirbt', id: 'x' }, { t: 'ende', id: 'x', wie: 'getoetet', von: 'pc' }, { t: 'stirbt', id: 'x', von: 'pc' }])
  assert.deepEqual(abgelehnt(d), ['schon_tot', 'schon_tot']); assert.equal(falten(d).wesen.x.tot.von, null)
})

test('G7 · Regel 7: Händler und Behälter ohne Ortsprüfung; tote Empfänger, Gilde außerhalb, fremde Hand und falscher Ort bleiben abgelehnt; nichts kommt aus dem Verlust zurück', () => {
  const c = chat(welt()); annehmen(c, zaehlbuch())
  spielzug(c, [{ t: 'reise', nach: 'ort.alder.kapelle' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }, { t: 'reise', nach: 'ort.weg' },
    { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'haendler.marl' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' },
    { t: 'ding', id: 'q.x.tasche', name: 'Tasche', halter: 'pc' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'q.x.tasche' },
    { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'ort.weg' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'gilde' }])
  assert.deepEqual(abgelehnt(c), ['nicht_in_der_hand', 'keine_halle'])
  assert.equal(falten(c).dinge['q.buch.zaehlbuch'].halter, 'q.x.tasche')
  spielzug(c, [{ t: 'gibt', id: 'q.buch.zaehlbuch', an: 'verloren' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }])
  assert.equal(abgelehnt(c).at(-1), 'endgueltig_verloren'); assert.equal(eva(c, 'buch').unmoeglich, true)
})

test('G8 · Regel 8: „unberührt“ – wer die versiegelte Lade trägt, bewegt das Siegel nicht; die Abgabe zahlt', () => {
  const q = V('lade', [ort('kreuz', 'ort.kreuz'), { id: 'siegel', frage: 'SACHE', sache: 'q.lade.siegel', unberuehrt: true }, { id: 'lade', frage: 'SACHE', sache: 'q.lade.lade' }],
    [weg('voll', ['kreuz', 'siegel', 'lade'], 90)],
    { buehne: [{ nach: 'kreuz', fakt: 'f', schafft: [{ t: 'ding', id: 'q.lade.lade', name: 'Lade', halter: 'ort.kreuz' }, { t: 'ding', id: 'q.lade.siegel', name: 'Siegel', halter: 'q.lade.lade' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.kreuz' }, { t: 'gibt', id: 'q.lade.lade', an: 'pc' }, { t: 'reise', nach: HALLE }, { t: 'gibt', id: 'q.lade.lade', an: 'gilde' }, { t: 'abgabe', id: 'lade' }])
  const s = falten(c); assert.equal(s.gold, 90); assert.equal(s.dinge['q.lade.siegel'].halter, 'q.lade.lade')
})

test('G9 · Regel 9: doppelte Wahl bucht den Preis einmal; Edit nimmt Wahl und Preis zurück; Reload/Swipe ändern nichts; TABU WAHL mit option', () => {
  const q = V('g9', [{ id: 'route', frage: 'WAHL', optionen: ['zahlen', 'kaempfen'], preis: { zahlen: 30 } }],
    [weg('kauf', ['route'], 100, { wahl: { route: 'zahlen' } }), weg('sturm', ['route'], 80, { tabu: [{ frage: 'WAHL', id: 'route', option: 'zahlen' }] })])
  const c = chat(welt({ gold: 50 })); annehmen(c, q)
  const i = spielzug(c, [{ t: 'wahl', id: 'g9', schritt: 'route', option: 'zahlen' }, { t: 'wahl', id: 'g9', schritt: 'route', option: 'zahlen' }])
  antwort(c, [{ t: 'behauptung', text: 'Er zahlt noch einmal.' }]); wische(c, [])
  let s = falten(neuLaden(c)); assert.equal(s.gold, 20); assert.deepEqual(s.abgelehnt.map(x => x.warum), ['schon_entschieden'])
  assert.equal(auswerten(s, s.vertraege.g9).verbaut.sturm, true, 'TABU WAHL nennt die Option „zahlen“')
  bearbeite(c, i, [{ t: 'wahl', id: 'g9', schritt: 'route', option: 'kaempfen' }])
  s = falten(c); assert.equal(s.gold, 50); assert.equal(s.ausgaben.length, 0); assert.equal(auswerten(s, s.vertraege.g9).weg.id, 'sturm')
})

test('G10 · Regel 10: auch eine erzählte Ankunft am verdeckten Ort zählt erst nach der Aufdeckung', () => {
  const q = V('spur', [ort('pines', 'ort.pines'), ort('bau', 'ort.moosbau', { sichtbar: false, frei: true })], [weg('voll', ['pines', 'bau'], 80)],
    { buehne: [{ nach: 'pines', fakt: 'Eine Spur führt zum Moosbau.', zeigt: ['bau'], schafft: [] }] })
  const c = chat(welt()); annehmen(c, q)
  antwort(c, [{ t: 'reise', nach: 'ort.moosbau' }]); spielzug(c, [{ t: 'reise', nach: 'ort.pines' }])
  assert.equal(eva(c, 'spur').schritte.bau.erfuellt, false)
  spielzug(c, [{ t: 'reise', nach: 'ort.moosbau' }]); assert.equal(eva(c, 'spur').bereit, true)
})

test('G11 · Regel 11: ein Folgevertrag schafft ein schon vorhandenes (totes) Wesen nicht neu und belebt es nicht wieder', () => {
  const a = V('erst', [ort('wald', 'ort.wald')], [weg('v', ['wald'], 10)], { buehne: [{ nach: 'wald', fakt: 'f', schafft: [{ t: 'wesen', id: 'q.paar.hexe', name: 'Hexe' }] }] })
  const b = V('folge', [ort('moor', 'ort.moor'), { id: 'hexe', frage: 'AUSGANG', ziel: 'q.paar.hexe', wie: ['getoetet'], frei: true }], [weg('v', ['moor', 'hexe'], 50)],
    { buehne: [{ nach: 'moor', fakt: 'f', schafft: [{ t: 'wesen', id: 'q.paar.hexe', name: 'Hexe' }] }] })
  const c = chat(welt()); annehmen(c, a); spielzug(c, [{ t: 'reise', nach: 'ort.wald' }, { t: 'ende', id: 'q.paar.hexe', wie: 'getoetet', von: 'fremd' }])
  annehmen(c, b); spielzug(c, [{ t: 'reise', nach: 'ort.moor' }])
  const s = falten(c); assert.equal(s.wesen['q.paar.hexe'].lebt, false); assert.ok(!s.abgelehnt.some(x => x.warum === 'id_vergeben'))
})

test('G12 · Regel 12: NUR TEILSTUFE, bis das Tabu der Teilstufe greift; dann UNERFÜLLBAR und keine Zahlung', () => {
  const q = laternen(); q.teil.tabu = [{ frage: 'ORT', ort: 'ort.krypta' }]
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'stirbt', id: 'q.laternen.tamsin', von: 'fremd' }])
  assert.equal(siegel(c, 'laternen'), 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' }, { t: 'reise', nach: 'ort.krypta' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen', teil: true }])
  assert.equal(siegel(c, 'laternen'), 'UNERFÜLLBAR'); assert.equal(falten(c).gold, 0)
})

test('G13 · Regel 13: Ziel von anderen bezwungen nimmt nur den Weg, der es braucht; fallen alle Stufen, wird abgenommen', () => {
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: faehrmann() }, { t: 'wesen', id: 'q.faehr.voss', name: 'Voss' }, { t: 'ende', id: 'q.faehr.voss', wie: 'getoetet', von: 'fremd' }])
  assert.equal(brett(falten(c), HALLE).abgenommen[0].warum, 'ziel_schon_bezwungen')
  const q = { ...faehrmann(), id: 'faehr3', wege: [...faehrmann().wege, { id: 'zoll', name: 'Zoll gesichert', braucht: ['furt'], gold: 60, xp: 1050 }] }
  const d = chat(welt()); spielzug(d, [{ t: 'aushang', v: q }, { t: 'wesen', id: 'q.faehr.voss', name: 'Voss' }, { t: 'ende', id: 'q.faehr.voss', wie: 'getoetet', von: 'fremd' }])
  assert.equal(brett(falten(d), HALLE).offen.length, 1)
})

test('G14 · Regel 14: verbrauchte Wölfe zählen weder auf der Karte noch am Schalter für die zweite Jagd', () => {
  const c = chat(welt()); annehmen(c, woelfe('a', 1), woelfe('b', 1))
  spielzug(c, [{ t: 'wesen', id: 'wild.w1', familie: 'wolf', gebiet: 'dusk-02c', stufe: 5 }, { t: 'ende', id: 'wild.w1', wie: 'getoetet', von: 'pc' }, { t: 'abgabe', id: 'a' }, { t: 'abgabe', id: 'b' }])
  const s = falten(c); assert.equal(s.gold, 120); assert.equal(ansicht(s, s.vertraege.b).siegel, 'OFFEN'); assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_bereit'))
})

test('G15 · Regel 15: ein zweiter Aushang mit derselben Einmalstätte setzt sie nicht zurück; nach Fremdräumung abgenommen und nicht annehmbar', () => {
  const r = (id) => V(id, [{ id: 'raeumen', frage: 'AUSGANG', ebene: 'turm.marl' }], [weg('v', ['raeumen'], 120)], { staetten: turmStaette() })
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: r('r1') }, { t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'knechte', von: 'fremd' },
    { t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'mabry', von: 'fremd' }, { t: 'aushang', v: r('r2') }, { t: 'annahme', id: 'r2' }])
  const s = falten(c); assert.equal(s.ebenen['turm.marl'].geraeumt.gutschrift, 'fremd')
  assert.ok(s.abgelehnt.some(x => x.warum === 'ebene_geraeumt_fremd')); assert.equal(brett(s, HALLE).offen.length, 0)
})

test('G16 · Regel 15 / v2.2 R22: Kopplung ohne Wiederholung – das Ende der Anführerin löst ihr Feld genau einmal; zweites Feld- oder Kampfereignis abgelehnt (die Tote: schon_tot)', () => {
  const c = chat(welt()); annehmen(c, turm())
  spielzug(c, [{ t: 'reise', nach: 'ort.turm' }, { t: 'ende', id: 'q.turm.mabry', wie: 'getoetet', von: 'pc' },
    { t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'mabry', von: 'fremd' }, { t: 'ende', id: 'q.turm.mabry', wie: 'ergeben', von: 'pc' }])
  const s = falten(c); assert.deepEqual(s.ebenen['turm.marl'].fortschritt, { mabry: 'pc' })
  assert.deepEqual(s.abgelehnt.map(x => x.warum), ['feld_schon_aufgeloest', 'schon_tot'])
  spielzug(c, [{ t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'knechte', von: 'fremd' }])
  const e = eva(c, 'turm'); assert.equal(e.weg.id, 'kopf'); assert.equal(e.schritte.raeumen.erfuellt, true, 'Kopf durch Alaric: Gutschrift')
})

test('G17 · Regel 16: Feldfrage von:fremd; ein Feld vor der Annahme verletzt kein Tabu', () => {
  const st = { kilns: { instanz: 1, felder: ['tor', 'hof'], kopf: 'hof' } }
  const q = V('g17', [{ id: 'andere', frage: 'AUSGANG', ebene: 'kilns', feld: 'tor', von: 'fremd' }],
    [weg('v', ['andere'], 50, { tabu: [{ frage: 'AUSGANG', ebene: 'kilns', feld: '*', von: 'pc' }] })], { staetten: st })
  const c = chat(welt()); spielzug(c, [{ t: 'aushang', v: q }, { t: 'ebene.feld', ebene: 'kilns', instanz: 1, feld: 'hof', von: 'pc' }, { t: 'annahme', id: 'g17' },
    { t: 'ebene.feld', ebene: 'kilns', instanz: 1, feld: 'tor', von: 'fremd' }])
  assert.equal(eva(c, 'g17').bereit, true)
})

test('G18 · Regel 17 (Modus aushang): erzählte Rückkehr zählt nicht; Übergabe an die Gilde in fremder Halle geht, die Abgabe dort nicht', () => {
  const zweite = 'halle.ashbridge'
  const c = chat(welt({ hallen: [HALLE, zweite], abgabe: 'aushang' })); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'pc' }])
  antwort(c, [{ t: 'reise', nach: HALLE }]); spielzug(c, [{ t: 'abgabe', id: 'laternen', teil: true }])
  assert.equal(abgelehnt(c).at(-1), 'keine_halle')
  spielzug(c, [{ t: 'reise', nach: zweite }, { t: 'gibt', id: 'q.laternen.abzeichen', an: 'gilde' }, { t: 'abgabe', id: 'laternen', teil: true }])
  assert.equal(abgelehnt(c).at(-1), 'falsche_halle')
  spielzug(c, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen', teil: true }]); assert.equal(falten(c).gold, 90)
})

test('G19 · Determinismus: zweimal falten, Reload und Swipe-Wechsel hin und zurück ergeben denselben Zustand', () => {
  const c = chat(welt({ gold: 50 })); annehmen(c, turm(), laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.turm' }, { t: 'ende', id: 'q.turm.mabry', wie: 'ergeben', von: 'pc' }, { t: 'reise', nach: 'ort.schaeferhuette' }])
  antwort(c, [{ t: 'reise', nach: 'ort.markt' }], 'A'); wische(c, [{ t: 'behauptung', text: 'B' }], 'B')
  const bild = c => { const s = falten(c); return JSON.stringify([s.gold, s.hier, s.wesen, s.dinge, s.ebenen, s.vertraege, s.abgelehnt, s.log]) }
  const b1 = bild(c); waehleSwipe(c, 0); waehleSwipe(c, 1)
  assert.equal(bild(c), b1); assert.equal(bild(neuLaden(c)), b1); assert.equal(bild(c), bild(c))
})

// =================================================================== Befunde B1–B20 (v2.1 todo, in v2.2 behoben)
// Die Assertions sind unverändert die des Red Teams; die Befundtexte stehen in wf2_result.json (kern.befunde) und FORMAT §3/§4.

test('B1 · behoben in v2.2 R24 · Posten ohne Wachbeginn: Wer erst nach dem Ende der Wache ankommt, bekommt sie mit der nächsten Zeitbuchung bezahlt', () => {
  const c = chat(welt()); spielzug(c, [{ t: 'wesen', id: 'bauer.pell', name: 'Bauer Pell' }]); annehmen(c, wache())
  spielzug(c, [{ t: 'zeit', minute: 24 * 60 + 9 * 60 }, { t: 'reise', nach: 'ort.pippin.obstgarten' }, { t: 'zeit', minute: 24 * 60 + 9 * 60 }])
  assert.equal(eva(c, 'wache').schritte.posten.unmoeglich, true, 'drei Stunden nach dem Morgen ist keine Nachtwache mehr zu halten')
  spielzug(c, [{ t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'wache' }]); assert.equal(falten(c).gold, 0)
})

test('B2 · behoben in v2.2 R23 · Kopplung an ein schon totes Wesen: Feld nach stirbt durch Alaric aufgelöst → Alaric wird die Tötung gutgeschrieben', () => {
  const c = chat(welt()); annehmen(c, turm())
  spielzug(c, [{ t: 'reise', nach: 'ort.turm' }, { t: 'stirbt', id: 'q.turm.mabry', von: 'fremd' }])
  spielzug(c, [{ t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'mabry', von: 'pc' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'turm' }])
  const s = falten(c)
  assert.equal(s.wesen['q.turm.mabry'].tot.von, 'fremd', 'wer schon tot ist, stirbt nicht noch einmal durch Alaric'); assert.notEqual(s.vertraege.turm.ergebnis?.stufe, 'kopf')
  const d = chat(welt()); annehmen(d, turm()); spielzug(d, [{ t: 'reise', nach: 'ort.turm' }, { t: 'stirbt', id: 'q.turm.mabry', von: 'fremd' }])
  assert.equal(falten(d).ebenen['turm.marl'].fortschritt.mabry, 'fremd', 'die Anführerin ist tot: ihr Feld ist aufgelöst, nicht durch Alaric')
})

test('B3 · behoben in v2.2 R20 · Geber ungeprüft: „gibt an gilde“ holt die Kiste aus der Hand eines lebenden Gegners, ohne Kampf und aus der Halle', () => {
  const q = V('kiste', [ort('lager', 'ort.lager'), { id: 'kiste', frage: 'SACHE', sache: 'q.kiste.kiste', frei: true }], [weg('voll', ['lager', 'kiste'], 150)],
    { buehne: [{ nach: 'lager', fakt: 'Rotzahn sitzt auf der Lohnkiste.', schafft: [{ t: 'wesen', id: 'q.kiste.rotzahn', name: 'Rotzahn', rolle: 'gegner' },
      { t: 'ding', id: 'q.kiste.kiste', name: 'Lohnkiste', halter: 'q.kiste.rotzahn' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.lager' }, { t: 'reise', nach: HALLE }, { t: 'gibt', id: 'q.kiste.kiste', an: 'gilde' }, { t: 'abgabe', id: 'kiste' }])
  const s = falten(c); assert.equal(s.dinge['q.kiste.kiste'].halter, 'q.kiste.rotzahn'); assert.equal(s.gold, 0)
})

test('B4 · behoben in v2.2 R18/R19 · Erzählte Hinreise + Gefolge aus der Ferne + Reise an den eigenen Standort = Geleit ohne einen Schritt', () => {
  const c = chat(welt()); annehmen(c, laternen())
  antwort(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }], 'Am Abend findet er die Hütte.')
  spielzug(c, [{ t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen' }])
  assert.equal(eva(c, 'laternen').schritte.heim.erfuellt, false); assert.equal(falten(c).gold, 0)
})

test('B5 · behoben in v2.2 R18 · Erzählung allein zahlt einen Vollweg aus einfachen Orten (beispiele.luchsJagdhaus) – Regression gegenüber v2', () => {
  const c = chat(welt()); annehmen(c, luchsJagdhaus())
  antwort(c, [{ t: 'reise', nach: 'ort.winterweide' }], 'Sie treiben die Herde zur Winterweide.')
  spielzug(c, [{ t: 'abgabe', id: 'luchs_j' }])
  assert.equal(falten(c).gold, 0)
})

test('B6 · behoben in v2.2 R25 · Geordnete WAHL ignoriert den vorigen Schritt und zieht die Reihenfolge zurück – Regression gegenüber v2', () => {
  const q = V('kette', [ort('a', 'ort.a'), { id: 'w', frage: 'WAHL', optionen: ['ja'] }, ort('b', 'ort.b')], [weg('voll', ['a', 'w', 'b'], 50)])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'wahl', id: 'kette', schritt: 'w', option: 'ja' }, { t: 'reise', nach: 'ort.b' }, { t: 'reise', nach: 'ort.a' }])
  const e = eva(c, 'kette'); assert.equal(e.schritte.b.erfuellt, false, 'b wurde vor a besucht'); assert.equal(e.bereit, false)
})

test('B7 · behoben in v2.2 R26 · Verdeckte WAHL ist vor ihrer Aufdeckung wählbar, der Preis wird gebucht, und sie zählt nach der Aufdeckung', () => {
  const q = V('geheim', [ort('a', 'ort.a'), ort('m', 'ort.markt', { frei: true }), { id: 'w', frage: 'WAHL', optionen: ['zahlen', 'nein'], preis: { zahlen: 30 }, frei: true, sichtbar: false }],
    [weg('voll', ['a', 'w'], 50, { wahl: { w: 'zahlen' } })], { buehne: [{ nach: 'm', fakt: 'Der Händler nennt seinen Preis.', zeigt: ['w'], schafft: [] }] })
  const c = chat(welt({ gold: 40 })); annehmen(c, q)
  spielzug(c, [{ t: 'wahl', id: 'geheim', schritt: 'w', option: 'zahlen' }])
  const s = falten(c); assert.equal(s.gold, 40, 'keine Zahlung für eine Frage, die noch niemand gestellt hat'); assert.ok(s.abgelehnt.length > 0)
})

test('B8 · behoben in v2.2 R26 · Verdeckter Posten, der bei der Ankunft am selben Ort aufgedeckt wird, ist durch Bleiben nicht zu erfüllen – Regression gegenüber v2', () => {
  const q = V('gelege', [ort('ankunft', 'ort.gelege'), ort('posten', 'ort.gelege', { halten: { bis: 24 * 60 }, sichtbar: false })], [weg('voll', ['ankunft', 'posten'], 60)],
    { buehne: [{ nach: 'ankunft', fakt: 'Die Hüterin bittet ihn, bis Mitternacht beim Gelege zu bleiben.', zeigt: ['posten'], schafft: [] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.gelege' }, { t: 'zeit', minute: 24 * 60 }])
  assert.equal(eva(c, 'gelege').bereit, true)
})

test('B9 · behoben in v2.2 R28 · SACHE kippt doch: Die Übergabe am Schalter verschiebt den Einrastpunkt und entwertet den folgenden geordneten Schritt', () => {
  const q = V('brief', [{ id: 'brief', frage: 'SACHE', sache: 'q.brief.brief' }, ort('zeuge', 'ort.zeuge')], [weg('voll', ['brief', 'zeuge'], 50)])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'ding', id: 'q.brief.brief', name: 'Brief', halter: 'pc' }, { t: 'reise', nach: 'ort.zeuge' }, { t: 'reise', nach: HALLE }])
  assert.equal(eva(c, 'brief').bereit, true)
  spielzug(c, [{ t: 'gibt', id: 'q.brief.brief', an: 'gilde' }, { t: 'abgabe', id: 'brief' }])
  assert.equal(falten(c).gold, 50)
})

test('B10 · behoben in v2.2 R23 · Kopplung an ein vor der Stätte beendetes Wesen: Das Kopffeld bleibt offen, Alaric holt sich die Räumung über den Kopf', () => {
  const vor = V('vor', [ort('turm', 'ort.turm')], [weg('v', ['turm'], 10)], { buehne: [{ nach: 'turm', fakt: 'Mabry', schafft: [{ t: 'wesen', id: 'q.turm.mabry', name: 'Mabry', rolle: 'gegner' }] }] })
  const c = chat(welt()); annehmen(c, vor)
  spielzug(c, [{ t: 'reise', nach: 'ort.turm' }, { t: 'ende', id: 'q.turm.mabry', wie: 'getoetet', von: 'fremd' }])
  annehmen(c, V('turm2', [{ id: 'raeumen', frage: 'AUSGANG', ebene: 'turm.marl' }], [weg('geraeumt', ['raeumen'], 120)], { staetten: turmStaette() }))
  assert.equal(falten(c).ebenen['turm.marl'].fortschritt.mabry, 'fremd')
  spielzug(c, [{ t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'mabry', von: 'pc' }, { t: 'ebene.feld', ebene: 'turm.marl', instanz: 1, feld: 'knechte', von: 'fremd' }])
  assert.equal(eva(c, 'turm2').bereit, false)
})

test('B11 · behoben in v2.2 R22 · Wortbruch nur am Einzelziel: Populations-Tabu „kein Bandit getötet“ übersieht den hingerichteten Gefangenen', () => {
  const q = V('pass', [ort('pass', 'ort.pass')], [weg('unblutig', ['pass'], 100, { tabu: [{ frage: 'AUSGANG', familie: 'bandit', gebiet: 'g1', n: 1, wie: ['getoetet'] }] })])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'wesen', id: 'wild.b1', familie: 'bandit', gebiet: 'g1', stufe: 3 }, { t: 'ende', id: 'wild.b1', wie: 'ergeben', von: 'pc' },
    { t: 'ende', id: 'wild.b1', wie: 'getoetet', von: 'pc' }, { t: 'reise', nach: 'ort.pass' }])
  assert.equal(eva(c, 'pass').verbaut.unblutig, true)
})

test('B12 · behoben in v2.2 R27 · Auftritte je Auslöseschritt: ein zweiter, später fälliger Auftritt auf demselben Schritt kommt nie; ein nicht gezeigter deckt trotzdem auf', () => {
  const q = V('furt', [ort('furt', 'ort.furt'), { id: 'wort', frage: 'WAHL', optionen: ['schonen', 'verfolgen'], frei: true }, ort('sued', 'ort.sued', { frei: true, sichtbar: false })],
    [weg('voll', ['furt'], 10)],
    { buehne: [{ nach: 'furt', fakt: 'Varr wartet an der Furt.', schafft: [{ t: 'wesen', id: 'q.furt.varr', name: 'Varr' }] },
      { nach: 'furt', wahl: { wort: 'verfolgen' }, fakt: 'Varrs Bruder taucht auf und flieht nach Süden.', zeigt: ['sued'], schafft: [{ t: 'wesen', id: 'q.furt.bruder', name: 'Bruder' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.furt' }])
  let s = falten(c); assert.deepEqual(ansicht(s, s.vertraege.furt).schritte.map(x => x.id), ['furt', 'wort'], '(b) „sued“ gehört zum nicht gezeigten Auftritt')
  spielzug(c, [{ t: 'wahl', id: 'furt', schritt: 'wort', option: 'verfolgen' }])
  s = falten(c); assert.ok(s.wesen['q.furt.bruder'], '(a) der Auftritt nach „verfolgen“ kommt')
})

test('B13 · behoben in v2.2 R21 · Erzählte Nebenfigur besetzt Halter-IDs: ein „Wesen“ namens gilde bzw. mit Orts-ID hebelt keine_halle und nicht_vor_ort aus', () => {
  const c = chat(welt()); annehmen(c, zaehlbuch())
  spielzug(c, [{ t: 'reise', nach: 'ort.alder.kapelle' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }, { t: 'reise', nach: 'ort.weg' }])
  antwort(c, [{ t: 'wesen', id: 'gilde', name: 'ein Bote der Gilde' }, { t: 'wesen', id: 'ort.alder.kapelle', name: 'der Küster' }])
  spielzug(c, [{ t: 'gibt', id: 'q.buch.zaehlbuch', an: 'gilde' }])
  assert.equal(falten(c).dinge['q.buch.zaehlbuch'].halter, 'pc', 'vom Weg aus gibt es keinen Gildenschalter')
  spielzug(c, [{ t: 'gibt', id: 'q.buch.zaehlbuch', an: 'ort.alder.kapelle' }])
  assert.equal(falten(c).dinge['q.buch.zaehlbuch'].halter, 'pc', 'Ablegen in der Kapelle nur vor Ort')
})

test('B14 · behoben in v2.2 R18 · Erzählte Ankunft verletzt ein ORT-Tabu: ein erzählter Blick in die Krypta verbaut den stillen Weg für immer', () => {
  const q = V('krypta', [ort('kapelle', 'ort.kapelle')], [weg('still', ['kapelle'], 100, { tabu: [{ frage: 'ORT', ort: 'ort.krypta' }] }), weg('laut', ['kapelle'], 60)])
  const c = chat(welt()); annehmen(c, q)
  antwort(c, [{ t: 'reise', nach: 'ort.krypta' }], 'Neugierig wirft Alaric einen Blick in die Krypta.')
  spielzug(c, [{ t: 'reise', nach: 'ort.kapelle' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'krypta' }])
  assert.equal(falten(c).gold, 100)
})

test('B15 · behoben in v2.2 R31 · Erneuter Aushang derselben ID überschreibt den Vertrag: aktive Annahme fällt zurück, eine Rettung zahlt zweimal', () => {
  const c = chat(welt()); annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'folgt', id: 'q.laternen.tamsin', an: true }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen' }])
  annehmen(c, laternen())
  spielzug(c, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'laternen' }])
  assert.equal(falten(c).gold, 180, 'eine Rettung, ein Lohn')
  const d = chat(welt()); annehmen(d, laternen()); spielzug(d, [{ t: 'reise', nach: 'ort.schaeferhuette' }, { t: 'aushang', v: laternen() }])
  assert.equal(falten(d).vertraege.laternen.status, 'aktiv')
})

test('B16 · behoben in v2.2 R24 · Posten ohne Wachbeginn: Durchreise vor dem vorigen Schritt bricht den Posten endgültig (kein Einrasten beim Wiederkommen)', () => {
  const q = V('nacht', [ort('a', 'ort.a'), ort('p', 'ort.p', { halten: { bis: 24 * 60 } })], [weg('voll', ['a', 'p'], 60)])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.p' }, { t: 'reise', nach: 'ort.a' }, { t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 24 * 60 }])
  assert.equal(eva(c, 'nacht').bereit, true)
})

test('B17 · behoben in v2.2 R24 · Posten, dessen Frist vor dem vorigen Schritt lag: stiller Softlock (OFFEN statt unmöglich)', () => {
  const q = V('t19', [{ id: 'x', frage: 'AUSGANG', ziel: 'q.t19.x', wie: ['getoetet'] }, ort('p', 'ort.p', { halten: { bis: 24 * 60 } })], [weg('voll', ['x', 'p'], 60)])
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'wesen', id: 'q.t19.x', name: 'X' }, { t: 'reise', nach: 'ort.p' }, { t: 'zeit', minute: 24 * 60 }, { t: 'reise', nach: 'ort.q' },
    { t: 'ende', id: 'q.t19.x', wie: 'getoetet', von: 'pc' }])
  assert.equal(siegel(c, 't19'), 'UNERFÜLLBAR')
})

test('B18 · behoben in v2.2 R27 · Folgevertrag mit vorhandenem Ding: Die Bühne setzt es nicht an den neuen Ort, die SACHE ist sofort erfüllt', () => {
  const c = chat(welt()); annehmen(c, zaehlbuch())
  spielzug(c, [{ t: 'reise', nach: 'ort.alder.kapelle' }, { t: 'gibt', id: 'q.buch.zaehlbuch', an: 'pc' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'buch' }])
  annehmen(c, V('buch2', [ort('turm', 'ort.diebsturm'), { id: 'buch', frage: 'SACHE', sache: 'q.buch.zaehlbuch' }], [weg('voll', ['turm', 'buch'], 130)],
    { buehne: [{ nach: 'turm', fakt: 'Im Diebsturm liegt das gestohlene Zählbuch.', schafft: [{ t: 'ding', id: 'q.buch.zaehlbuch', name: 'Zählbuch', halter: 'ort.diebsturm' }] }] }))
  spielzug(c, [{ t: 'reise', nach: 'ort.diebsturm' }, { t: 'reise', nach: HALLE }, { t: 'abgabe', id: 'buch2' }])
  assert.equal(falten(c).gold, 110, 'nur das erste Abliefern ist eine Tat')
})

test('B19 · behoben in v2.2 R23 · Feldfrage kennt kein wie: Die Kapitulation der gekoppelten Anführerin gilt als Blut an Alarics Hand', () => {
  const st = { kilns: { instanz: 1, felder: ['tor', 'merel'], kopf: 'merel', wesen: { merel: 'q.kilns.merel' } } }
  const q = V('kilns', [ort('kilns', 'ort.kilns')], [weg('abzug', ['kilns'], 300, { tabu: [{ frage: 'AUSGANG', ebene: 'kilns', feld: '*', von: 'pc', wie: ['getoetet'] }] })],
    { staetten: st, buehne: [{ nach: 'kilns', fakt: 'Merel', schafft: [{ t: 'wesen', id: 'q.kilns.merel', name: 'Merel' }] }] })
  const c = chat(welt()); annehmen(c, q)
  spielzug(c, [{ t: 'reise', nach: 'ort.kilns' }, { t: 'ende', id: 'q.kilns.merel', wie: 'ergeben', von: 'pc' }])
  assert.equal(eva(c, 'kilns').verbaut.abzug, false)
})

test('B20 · behoben in v2.2 R31 · waehleSwipe prüft weder Rolle noch Index: ein ungültiger Swipe macht den Chat unfaltbar', () => {
  const c = chat(welt()); annehmen(c, woelfe()); antwort(c, [])
  assert.throws(() => waehleSwipe(c, 3))
  assert.doesNotThrow(() => falten(c))
})
