// Red Team „Duskreach Nord: Blackgate und Ashbridge“ · Angriffe auf „Zöllner im leeren Turm“ (Einmalstätte).
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält. Mit todo: Befund im Kern bzw. im Brett (nicht im Stapel änderbar).
// Stand Kern v2.1: Die Einmalstätte entsteht mit dem Aushang (v.staetten, Regel 15), kehrt nie wieder und koppelt das Feld „mabry“
// an die Bühnenperson. Die Tests hängen den Vertrag deshalb wie der Planer mit seiner Stätte aus (`aushang`).
// Stand Kern v2.2: Kopplung auch über stirbt (R23), Handlungen an Mabry verlangen den Ort (R19), Hinrichtung nach der Kapitulation ist ein
// Wortbruch (R22), `ausser` sieht den Weltzustand (R27), NUR TEILSTUFE schon am Brett und Grund „von Alaric … geräumt“ (R30).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { simuliere, ladeWelt } from '../brett/simulation.mjs'
import * as zoellnerModul from './zoellner.mjs'
import * as marlModul from './marl_watch.mjs'
import { meta, vertrag, staette } from './zoellner.mjs'
import { vertrag as marlWatch } from './marl_watch.mjs'

const H = meta.halle, TURM = 'dusk.marl-watch', ST = meta.staette.id, MABRY = 'q.zoellner.mabry', KISTE = 'q.zoellner.kiste'
const neu = () => chat({ hier: H, hallen: [H] })
const aushang = () => ({ t: 'aushang', v: { ...vertrag(), staetten: staette() } })
const start = () => { const c = neu(); spielzug(c, [aushang(), { t: 'annahme', id: 'zoellner' }]); return c }
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege.zoellner).siegel }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.zoellner) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const feld = (f, von = 'pc', instanz = 1) => ({ t: 'ebene.feld', ebene: ST, instanz, feld: f, von })
const mabry = (wie, von = 'pc') => ({ t: 'ende', id: MABRY, wie, von })
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'zoellner', ...x }])

test('Angriff Fremde (Kern): Eine Streife räumt den Turm nach der Annahme → „Turm geräumt“ ist verbaut, NUR TEILSTUFE, die Kiste zahlt ohne Extrawunsch (Regel 15, behoben im Kern v2.1)', () => {
  // Früher Kernbefund: AUSGANG ebene kannte keine Einmalstätte und versprach „nach der Erneuerung selbst räumen“.
  const c = start(); spielzug(c, [feld('knechte', 'fremd'), feld('mabry', 'fremd'), { t: 'reise', nach: TURM }])
  const e = eva(c)
  assert.doesNotMatch(e.schritte.raeumen.warum ?? '', /Erneuerung/, 'eine Einmalstätte verspricht keine Erneuerung')
  assert.equal(e.schritte.raeumen.unmoeglich, true); assert.equal(e.verbaut.geraeumt, true)
  assert.equal(e.verbaut.abgefuehrt, true, 'Kopplung: Mabrys Feld ist von anderen aufgelöst, sie ist nicht mehr zu stellen')
  assert.equal(siegel(c), 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'gibt', id: KISTE, an: 'pc' }]); assert.equal(siegel(c), 'TEILSTUFE')
  heim(c); assert.equal(falten(c).gold, 60, 'ohne ausdrücklichen Teilwunsch')
})

test('Angriff Fremde: Nach derselben Fremdräumung ist der Vertrag kein Totalverlust: die Kiste zahlt die Teilstufe (gehalten)', () => {
  const c = start(); spielzug(c, [feld('knechte', 'fremd'), feld('mabry', 'fremd'), { t: 'reise', nach: TURM }, { t: 'gibt', id: KISTE, an: 'pc' }])
  assert.equal(eva(c).schritte.raeumen.erfuellt, false, 'fremde Räumung zahlt Alaric nie')
  heim(c, { teil: true }); assert.equal(falten(c).gold, 60); assert.equal(falten(c).xp, 300)
})

test('Angriff Ebene fremd/vorab: Vor dem Aushang gibt es am Turm keine Besatzung (keine_ebene); der Folgeaushang bringt die Stätte frisch mit und hängt annehmbar aus (Regel 15, behoben im Kern v2.1)', () => {
  // Früher Kernbefund: kein Ereignis legte die Einmalstätte mit dem Aushang an; Planer und Simulation setzten sie ab Tag 1.
  const c = neu(); spielzug(c, [{ t: 'aushang', v: marlWatch() }, { t: 'annahme', id: 'marl_watch' }, { t: 'reise', nach: TURM }, feld('knechte'), feld('mabry')])
  assert.deepEqual(abgelehnt(c), ['keine_ebene', 'keine_ebene'], 'vor dem Aushang gibt es am Turm keine Besatzung')
  assert.equal(falten(c).ebenen[ST], undefined); assert.equal(falten(c).wesen[MABRY], undefined)
  spielzug(c, [{ t: 'ende', id: 'q.marl_watch.hahn', wie: 'geflohen', von: 'pc' }, { t: 'ende', id: 'q.marl_watch.henne', wie: 'geflohen', von: 'pc' },
    { t: 'reise', nach: H }, { t: 'abgabe', id: 'marl_watch' }, aushang()])
  const s = falten(c); assert.equal(brett(s, H).offen.some(q => q.id === 'zoellner'), true, 'der Folgeaushang hängt annehmbar aus')
  assert.deepEqual(s.ebenen[ST].fortschritt, {}); assert.equal(s.ebenen[ST].einmal, true)
})

test('Angriff Fremde: Feld „mabry“ nach der Annahme von einer Streife aufgelöst → Mabry ist abgeführt, ihr Auftritt entfällt, das Geleit zahlt nicht (Regeln 11, 15; behoben)', () => {
  // Früher Kernbefund: Feld und Bühnenperson waren entkoppelt; Mabry erschien trotzdem und zahlte 140 G.
  const c = start(); spielzug(c, [{ ...feld('mabry', 'fremd'), wie: 'ergeben' }, { t: 'reise', nach: TURM }])
  let s = falten(c)
  assert.deepEqual(s.wesen[MABRY].ende, { wie: 'ergeben', von: 'fremd', pos: s.ebenen[ST].feldPos.mabry }, 'Kopplung: die Streife hat sie abgeführt')
  assert.equal(s.vertraege.zoellner.gezeigt.tuer, undefined, 'wer schon abgeführt ist, steht nicht mehr in der Tür (buehne ausser)')
  assert.ok(s.vertraege.zoellner.gezeigt.turm, 'Kette und Zollkiste zeigen sich trotzdem'); assert.ok(!s.abgelehnt.some(x => x.warum === 'id_vergeben'))
  spielzug(c, [mabry('ergeben'), { t: 'folgt', id: MABRY, an: true }]); heim(c)
  assert.ok(abgelehnt(c).includes('schon_beendet')); assert.equal(falten(c).gold, 0); assert.equal(eva(c).verbaut.abgefuehrt, true)
  // Umgekehrt: Steht Mabry schon in der Tür und eine Streife nimmt sie fest, endet sie mit diesem Ausgang.
  const d = start(); spielzug(d, [{ t: 'reise', nach: TURM }, { ...feld('mabry', 'fremd'), wie: 'ergeben' }])
  s = falten(d); assert.ok(s.vertraege.zoellner.gezeigt.tuer); assert.equal(s.wesen[MABRY].ende.von, 'fremd'); assert.equal(eva(d).verbaut.abgefuehrt, true)
})

test('Angriff Stätte (Brett): Die Simulation legt die Einmalstätte erst mit dem Folgeaushang an und erneuert sie nach einer Fremdräumung nie (behoben in brett/simulation.mjs und Kern v2.1)', () => {
  // Früher Brettbefund: erneuerungen() nahm RESET[id] ?? 3 für jede geräumte Ebene; der Turm wurde wieder besetzt (Instanz 2).
  let vorZoellner = null
  const r = simuliere({ welt: ladeWelt(), bib: [{ ...marlModul }, { ...zoellnerModul }], saat: 'rotes-team', halle: H, tage: 9, hallen: [H],
    handlungen: (tag, plan, s, ansicht) => {
      const out = []
      if (s.vertraege.marl_watch?.status === 'gelistet' && ansicht.offen.some(q => q.id === 'marl_watch')) {
        vorZoellner = s.ebenen[ST] ?? null
        out.push({ t: 'annahme', id: 'marl_watch' }, { t: 'reise', nach: TURM }, { t: 'ende', id: 'q.marl_watch.hahn', wie: 'geflohen', von: 'pc' },
          { t: 'ende', id: 'q.marl_watch.henne', wie: 'geflohen', von: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'marl_watch' })
      }
      if (s.ebenen[ST] && !s.ebenen[ST].geraeumt) out.push(feld('knechte', 'fremd'), { ...feld('mabry', 'fremd'), wie: 'ergeben' })
      return out
    } })
  assert.equal(vorZoellner, null, 'solange „Zöllner“ nicht aushängt, gibt es die Stätte nicht')
  assert.ok(r.s.vertraege.zoellner, 'der Folgeaushang hing aus')
  assert.equal(r.s.ebenen[ST].instanz, 1); assert.equal(r.s.ebenen[ST].geraeumt.gutschrift, 'fremd', 'wer sie räumt, räumt sie für immer')
  assert.ok(!r.s.log.some(x => x.t === 'ebene.erneuert' && x.ebene === ST)); assert.ok(!r.s.abgelehnt.some(x => x.warum === 'einmalstaette'))
})

test('Angriff Lohn ohne Tat: Mabry folgt ohne Kapitulation; erzählte Kapitulation und erzählte Räumung binden nicht (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'folgt', id: MABRY, an: true }, { t: 'reise', nach: H }, { t: 'abgabe', id: 'zoellner' }])
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'der Weg verlangt die Kapitulation'); assert.equal(eva(c).schritte.gestellt.erfuellt, false)
  antwort(c, [mabry('ergeben'), feld('knechte'), { t: 'behauptung', text: 'Mabry wirft das Messer weg, die Knechte rennen.' }])
  assert.deepEqual(abgelehnt(c).filter(w => w === 'nur_befehlsphase').length, 2)
  spielzug(c, [{ t: 'abgabe', id: 'zoellner' }]); assert.equal(falten(c).gold, 0); assert.equal(falten(c).ebenen[ST].fortschritt.knechte, undefined)
})

test('Angriff Fremde: Eine Streife nimmt Mabry gefangen → Geleit verbaut; Alaric vertreibt die Knechte und erhält die Räumung nach der Hälfteregel (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, mabry('ergeben', 'fremd')])
  assert.equal(falten(c).ebenen[ST].fortschritt.mabry, 'fremd', 'Kopplung: ihr Feld ist mit ihr aufgelöst')
  assert.equal(eva(c).verbaut.abgefuehrt, true); assert.equal(eva(c).verbaut.geraeumt, false)
  spielzug(c, [feld('knechte')]); heim(c)
  const s = falten(c); assert.equal(s.ebenen[ST].geraeumt.gutschrift, 'pc'); assert.equal(s.gold, 120)
})

test('Angriff Doppelter Lohn: Teil gewünscht bei bereitem Vollweg zahlt den Vollweg; Kiste an die Gilde; Swipe, Reload, zweite Abgabe (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, feld('knechte'), mabry('ergeben'), { t: 'gibt', id: KISTE, an: 'pc' }, { t: 'folgt', id: MABRY, an: true }])
  heim(c, { teil: true }); spielzug(c, [{ t: 'abgabe', id: 'zoellner' }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Der Kronzoll legt noch einmal 140 Kronen hin.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 140); assert.equal(s.auszahlungen, 1); assert.equal(s.dinge[KISTE].halter, 'gilde')
  assert.equal(s.vertraege.zoellner.ergebnis.stufe, 'abgefuehrt')
})

test('Angriff Reihenfolge: Alaric räumt den Turm vor der Annahme → keine Zahlung für die frühere Tat; der Aushang bleibt nur für die Zollkiste (Regel 13, gehalten)', () => {
  // Früher: Aushang abgenommen. Kern v2.1 nimmt erst ab, wenn auch die Teilstufe nicht mehr geht. Die Räumung vor der Annahme
  // zahlt nie; Mabry ist über ihr Feld schon gefallen, das Geleit verbaut. Die Zollkiste zahlt nur, was nach der Annahme gebracht wird.
  const c = neu(); spielzug(c, [aushang(), { t: 'reise', nach: TURM }, feld('knechte'), feld('mabry'), { t: 'reise', nach: H }])
  let s = falten(c); assert.equal(s.ebenen[ST].geraeumt.gutschrift, 'pc'); assert.equal(s.wesen[MABRY].lebt, false)
  assert.deepEqual(brett(s, H).offen.map(q => q.id), ['zoellner'])
  spielzug(c, [{ t: 'annahme', id: 'zoellner' }, { t: 'abgabe', id: 'zoellner' }])
  assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(falten(c).gold, 0)
  const e = eva(c); assert.equal(e.schritte.raeumen.unmoeglich, true); assert.equal(e.verbaut.geraeumt, true)
  spielzug(c, [{ t: 'reise', nach: TURM }]); assert.equal(eva(c).verbaut.abgefuehrt, true); assert.equal(siegel(c), 'NUR TEILSTUFE')
  heim(c); assert.equal(falten(c).gold, 0, 'ohne Kiste kein Lohn')
  spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'gibt', id: KISTE, an: 'pc' }]); heim(c)
  s = falten(c); assert.equal(s.gold, 60); assert.equal(s.vertraege.zoellner.ergebnis.stufe, 'teil')
})

test('Angriff Kanon: Personen als Ziel mit ENT-212, Aushang ohne Countdown, keine Erneuerung, Turm exklusiv, Zeit verschlimmert nichts (gehalten)', () => {
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-212')))
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|tot|getötet/)
  assert.equal(meta.staette.erneuerung, null); assert.ok(vertrag().exklusiv.includes(`ort:${TURM}`) && vertrag().exklusiv.includes(`ebene:${ST}`))
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'zeit', minute: 20 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[MABRY].stufe, 5); assert.equal(s.wesen[MABRY].lebt, true); assert.equal(s.dinge[KISTE].halter, TURM)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.1

test('Angriff v2.1 NUR TEILSTUFE am Brett (behoben in v2.2 R30): Fremde räumen den Turm vor der Annahme → der gelistete Aushang trägt den Hinweis NUR TEILSTUFE', () => {
  // Früher Kernbefund: brett() führte den Aushang kommentarlos unter „offen“, ansicht() zeigte nur „gelistet“.
  const c = neu(); spielzug(c, [aushang(), feld('knechte', 'fremd'), { ...feld('mabry', 'fremd'), wie: 'ergeben' }])
  const s = falten(c); const b = brett(s, H); assert.deepEqual(b.offen.map(q => q.id), ['zoellner']); assert.equal(b.offen[0].hinweis, 'NUR TEILSTUFE')
  assert.equal(ansicht(s, s.vertraege.zoellner).siegel, 'NUR TEILSTUFE', 'die Karte am Brett sagt, dass nur noch die Teilstufe geht')
  // Gegenprobe: unberührter Turm ohne Hinweis.
  const d = neu(); spielzug(d, [aushang()]); assert.equal(brett(falten(d), H).offen[0].hinweis, undefined)
})

test('Angriff v2.1 Stätte vor der Annahme aufgelöst (behoben in v2.2 R27): Eine Streife führt Mabry vor der Annahme ab → nach der Annahme steht sie nicht mehr „in der Tür“', () => {
  // Früher Kernbefund: `ausser` sah nur Auflösungen nach der Annahme; der Auftritt erzählte die längst abgeführte Mabry.
  const c = neu(); spielzug(c, [aushang(), { ...feld('mabry', 'fremd'), wie: 'ergeben' }, { t: 'annahme', id: 'zoellner' }, { t: 'reise', nach: TURM }])
  const s = falten(c); assert.equal(s.wesen[MABRY].ende.von, 'fremd')
  assert.equal(s.vertraege.zoellner.gezeigt.tuer, undefined, 'wer schon abgeführt ist, steht nicht mehr in der Tür')
  assert.ok(s.vertraege.zoellner.gezeigt.turm, 'Kette und Zollkiste zeigen sich trotzdem')
})

test('Angriff v2.1 Eigene Räumung vor der Annahme (behoben in v2.2 R30): Die Karte nennt Alaric als den, der den Turm vor der Annahme geräumt hat', () => {
  // Früher Kernbefund (Wortlaut): „von anderen geräumt“, obwohl Alaric selbst geräumt hatte.
  const c = neu(); spielzug(c, [aushang(), { t: 'reise', nach: TURM }, feld('knechte'), feld('mabry'), { t: 'reise', nach: H }, { t: 'annahme', id: 'zoellner' }])
  const r = eva(c).schritte.raeumen; assert.equal(r.unmoeglich, true)
  assert.doesNotMatch(r.warum, /von anderen/, 'Alaric hat selbst geräumt, nur zu früh'); assert.match(r.warum, /von Alaric vor der Annahme geräumt/)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln des Kerns v2.2

test('Angriff v2.2 Hinrichtung nach Kapitulation (R22): Mabry ergibt sich, Alaric tötet sie → kein Geleit und kein Räumungslohn (Modul-TABU), die Zollkiste zahlt die Teilstufe', () => {
  // Inhaltliche Entscheidung (Standard v2.2): Kein Weg zahlt die Tötung einer Ergebenen. Die Räumungsgutschrift der Ebene kennt keinen
  // Wortbruch (Kernbefund unten); das TABU {ziel: Mabry, wie: getötet, wortbruch: true} am Weg „Turm geräumt“ fängt das ab.
  for (const tat of [mabry('getoetet'), { t: 'stirbt', id: MABRY, von: 'pc' }]) {
    const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, feld('knechte'), mabry('ergeben'), { t: 'gibt', id: KISTE, an: 'pc' }, tat])
    const e = eva(c); assert.equal(falten(c).ebenen[ST].geraeumt.gutschrift, 'pc', 'geräumt ist der Turm trotzdem')
    assert.match(e.schritte.gestellt.warum, /nach der Aufgabe getötet/); assert.equal(e.verbaut.abgefuehrt, true)
    assert.equal(e.verbaut.geraeumt, true, `${tat.t}: kein Räumungslohn für eine Hinrichtung`); assert.equal(siegel(c), 'TEILSTUFE')
    heim(c); const s = falten(c); assert.equal(s.gold, 60); assert.equal(s.vertraege.zoellner.ergebnis.stufe, 'teil')
  }
  // Kampftod ohne Kapitulation: „Turm geräumt“ zahlt wie bisher.
  const d = start(); spielzug(d, [{ t: 'reise', nach: TURM }, feld('knechte'), mabry('getoetet')]); heim(d); assert.equal(falten(d).gold, 120)
})

test('Angriff v2.2 Tod ohne Kampf koppelt (R22, R23): Mabry stirbt durch einen Bolzen der Streife bzw. durch Alarics Hand außerhalb eines Kampfes → ihr Feld ist mit diesem Urheber aufgelöst (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'stirbt', id: MABRY, von: 'fremd' }])
  let s = falten(c); assert.equal(s.ebenen[ST].fortschritt.mabry, 'fremd'); assert.equal(s.ebenen[ST].feldWie.mabry, 'getoetet')
  assert.equal(eva(c).verbaut.abgefuehrt, true); spielzug(c, [feld('mabry')]); assert.ok(abgelehnt(c).includes('feld_schon_aufgeloest'))
  spielzug(c, [feld('knechte')]); heim(c); s = falten(c); assert.equal(s.ebenen[ST].geraeumt.gutschrift, 'pc', 'Hälfteregel'); assert.equal(s.gold, 120)
  const d = start(); spielzug(d, [{ t: 'reise', nach: TURM }, { t: 'stirbt', id: MABRY }])
  assert.equal(falten(d).ebenen[ST].fortschritt.mabry, 'fremd', 'ohne Urheber: fremd')
  const f = start(); spielzug(f, [{ t: 'reise', nach: TURM }, { t: 'stirbt', id: MABRY, von: 'pc' }, feld('knechte')])
  assert.equal(falten(f).ebenen[ST].fortschritt.mabry, 'pc'); heim(f); assert.equal(falten(f).gold, 120, 'kein Wortbruch: sie hatte sich nicht ergeben')
})

test('Angriff v2.2 Fernzugriff (R19, R20): Mabry aus Ashbridge stellen, ihr Feld auflösen oder mitnehmen, die Zollkiste aus der Ferne nehmen → nicht_vor_ort (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'reise', nach: H }, mabry('ergeben'), feld('mabry'), { t: 'folgt', id: MABRY, an: true },
    { t: 'gibt', id: KISTE, an: 'pc' }, { t: 'gibt', id: KISTE, an: 'gilde' }])
  assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort', 'nicht_vor_ort', 'nicht_in_der_hand'])
  const s = falten(c); assert.equal(s.wesen[MABRY].ende, null); assert.equal(s.ebenen[ST].fortschritt.mabry, undefined); assert.equal(s.dinge[KISTE].halter, TURM)
})

test('Angriff v2.2 Feld aus der Ferne (Kern): Das ungekoppelte Feld „knechte“ löst Alaric aus Ashbridge auf',
  { todo: 'Kernbefund: R19 prüft ebene.feld von:"pc" nur, wenn das Feld an ein Wesen mit Engine-Ort gekoppelt ist (Feld „mabry“). Ein ungekoppeltes Feld einer Einmalstätte (die Wagenknechte) löst Alaric aus jeder Entfernung auf; die Stätte trägt im Kern keinen Ort (meta.staette.ort = dusk.marl-watch wird nicht übernommen). So entsteht eine Räumung nach der Hälfteregel ohne Anwesenheit. Erwartet: Einmalstätten tragen ihren Ort, ebene.feld von:"pc" verlangt hier === ort (sonst nicht_vor_ort), wie ende an einem Bühnenwesen. Ort: kern.mjs anwenden (ebene.feld) / aushang (staetten).' }, () => {
    const c = start(); spielzug(c, [{ t: 'reise', nach: TURM }, { t: 'reise', nach: H }, feld('knechte')])
    assert.ok(abgelehnt(c).includes('nicht_vor_ort'), 'die Knechte stehen am Turm, nicht in Ashbridge')
    assert.equal(falten(c).ebenen[ST].fortschritt.knechte, undefined)
  })

test('Angriff v2.2 Räumung durch Wortbruch (Kern): Ohne Modul-TABU zahlt „Turm geräumt“, wenn die Gutschrift allein an der hingerichteten Mabry hängt',
  { todo: 'Kernbefund: R22 („wirksamer Ausgang überall gleich“) gilt für Ziel-, Populations- und Feldfragen, aber nicht für AUSGANG {ebene}. Die Räumungsgutschrift wird beim Auflösen des letzten Feldes festgeschrieben (feldAufloesen) und sieht einen späteren Wortbruch an einem gekoppelten Feld nicht. Hier vertreibt eine Streife die Knechte (fremd), Mabry ergibt sich Alaric (Kopf, Gutschrift pc), dann richtet Alaric sie hin: Die Gutschrift ruht allein auf dem Wortbruch und erfüllt den Lohnschritt trotzdem. Erwartet: Ein Feld, dessen wirksamer Ausgang ein Wortbruch ist, zählt für die Lohngutschrift nicht als Alarics Feld (außer k.wortbruch). Ort: kern.mjs PRUEFUNG.AUSGANG (ebene) / feldAufloesen. Das Modul sperrt den Fall selbst mit einem TABU (Test oben).' }, () => {
    const v = vertrag(); v.wege.find(w => w.id === 'geraeumt').tabu = []
    const c = neu(); spielzug(c, [{ t: 'aushang', v: { ...v, staetten: staette() } }, { t: 'annahme', id: 'zoellner' }, { t: 'reise', nach: TURM },
      feld('knechte', 'fremd'), mabry('ergeben'), mabry('getoetet')])
    assert.equal(eva(c).schritte.raeumen.erfuellt, false, 'die Räumung ruht allein auf der Hinrichtung')
  })
