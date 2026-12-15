// Red Team „Valedorn“ · Angriffe auf „Das Jahr der zwei Fluten: Der Pegelbote“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { fassungFuer } from '../brett/planer.mjs'
import { meta, vertrag } from './zwei_fluten.mjs'
import { meta as folgeMeta } from './zwei_fluten_bellwater.mjs'

const H = meta.halle, AMT = 'ort.vale-09c.crown-road-office', FURT = 'ort.vale-09c.erlenfurt', PIPPIN = 'town.pippin'
const Q = 'q.zwei_fluten', KIP = `${Q}.kip`, BRIEF = `${Q}.pegelbrief`, HEDDA = `${Q}.hedda`, ID = 'zwei_fluten'
const start = (f = 'woelfe', extra = []) => {
  const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(f) }, ...extra, { t: 'annahme', id: ID }]); return c
}
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const holeKip = c => spielzug(c, [{ t: 'reise', nach: AMT }, { t: 'folgt', id: KIP, an: true }])
const wolf = (n, wie = 'getoetet', von = 'pc') => ({ t: 'ende', id: `${Q}.wolf${n}`, wie, von })
const wolfsjagd = { id: 'wolfsjagd', titel: 'Laubwölfe in Bell Vale', halle: H, art: 'jagd', stufe: 3, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'wolf', gebiet: 'vale-09c', n: 2, text: '2 Wölfe erlegen' }],
  wege: [{ id: 'voll', name: 'Wölfe erlegt', braucht: ['jagd'], gold: 60, xp: 450 }] }

test('Angriff Billiger Weg: Furt allein angesehen, Kip auf direktem Weg nach Pippin → kein Geleitlohn mehr (vorher 60 G ohne die Gefahr; behoben)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FURT }]); holeKip(c); spielzug(c, [{ t: 'reise', nach: PIPPIN }]); heim(c)
  assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  const e = eva(c); assert.equal(e.schritte.furt.erfuellt, true); assert.equal(e.schritte.pippin.erfuellt, true)
  assert.equal(e.schritte.durch.erfuellt, false); assert.match(e.schritte.durch.warum, /Kip reist mit/)
  // Beide Vollwege verlangen die Furt mit Kip; der Schritt steht von Anfang an auf der Karte.
  for (const w of vertrag().wege) assert.ok(w.braucht.includes('durch'), w.id)
  assert.match(vertrag().schritte.find(x => x.id === 'durch').text, /Kip über die Erlenfurt/)
  // Keine Sackgasse: Wer Kip nachträglich über die Furt bringt, wird bezahlt (mehr Weg, kein Vorteil).
  spielzug(c, [{ t: 'reise', nach: FURT }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 60); assert.equal(s.vertraege[ID].ergebnis.stufe, 'geleit')
})

test('Angriff Lohn ohne Tat: Eine einzige Erzählerantwort führt Kip über Furt und Pippin zurück nach Alderwatch → kein Geleit, keine Abgabe, kein Auftritt (vorher 60 G; behoben im Kern v2.1 Regel 1, verschärft in v2.2 R18)', () => {
  const c = start(); holeKip(c)
  antwort(c, [{ t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }, { t: 'reise', nach: H }],
    'Sie waten durch die Furt, Kip liest in Pippin die Schlammlinie, und am Abend sind beide zurück in Alderwatch.')
  let e = eva(c); assert.equal(e.schritte.durch.erfuellt, false); assert.equal(e.schritte.pippin.erfuellt, false)
  assert.equal(e.schritte.furt.erfuellt, false, 'R18: auch der einfache Ort rastet aus einer erzählten Ankunft nicht ein')
  spielzug(c, [{ t: 'abgabe', id: ID }], 'Ich gebe den Auftrag ab.')
  const s = falten(c); assert.equal(s.gold, 0, 'ohne eine Engine-Reise gibt es weder Geleit noch Abgabe am Schalter')
  assert.equal(s.hier, AMT, 'die Engine steht noch im Crown Road Office'); assert.ok(abgelehnt(c).includes('keine_halle'))
  assert.equal(s.wesen[`${Q}.wolf1`], undefined, 'R18: eine erzählte Ankunft ruft keinen Auftritt, auch nicht im nächsten Spielerzug')
})

test('Angriff Revision: erzählte Furt mit Kip zählt weder fürs Geleit noch als Ort und ruft keine Wölfe, vor wie nach dem Swipe; Edit nach Kips Auftritt würfelt nichts neu; Swipe und Reload nach der Abgabe zahlen einmal (Regel 1, v2.2 R18; gehalten)', () => {
  const c = start(); holeKip(c)
  antwort(c, [{ t: 'reise', nach: FURT }], 'Sie waten durch die Furt.')
  assert.equal(eva(c).schritte.durch.erfuellt, false, 'Regel 1: ein Geleit rastet nur aus einer Engine-Reise ein')
  assert.equal(eva(c).schritte.furt.erfuellt, false, 'R18: auch der einfache Ort rastet nicht ein')
  wische(c, [], 'Das Wasser steht zu hoch, sie warten am Amt.')
  assert.equal(eva(c).schritte.furt.erfuellt, false); spielzug(c, [], 'Wir warten auf Niedrigwasser.')
  assert.equal(falten(c).wesen[`${Q}.wolf1`], undefined, 'die weggeswipte Ankunft ruft keine Wölfe')
  const d = start(); const i = holeKip(d)
  bearbeite(d, i, [{ t: 'reise', nach: AMT }], 'Ich gehe ins Amt, ohne Kip mitzunehmen.')
  let s = falten(d); assert.equal(s.wesen[KIP].quelle, 'engine'); assert.equal(s.gefolge.has(KIP), false); assert.equal(s.dinge[BRIEF].halter, KIP)
  spielzug(d, [{ t: 'folgt', id: KIP, an: true }, { t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }]); heim(d)
  spielzug(d, [{ t: 'abgabe', id: ID }]); antwort(d, [], 'A'); wische(d, [{ t: 'behauptung', text: 'Das Amt zahlt noch einmal.' }], 'B')
  s = falten(neuLaden(d)); assert.equal(s.gold, 60); assert.equal(s.auszahlungen, 1)
})

test('Angriff Teilstufe aus der Erzählung: Amt und Pippin nur erzählt, Brief genommen und Hedda gegeben, Abgabe am Schalter, ohne je gereist zu sein → nichts (vorher 30 G; behoben im Inhalt: „steg“ verlangt den Brief in der Hand, Regel 1; in v2.2 ruft schon das erzählte Amt niemanden, R18)', () => {
  const c = start()
  antwort(c, [{ t: 'reise', nach: AMT }], 'Im Crown Road Office wartet ein Junge mit einer Umhängetasche.')
  spielzug(c, [{ t: 'gibt', id: BRIEF, an: 'pc' }], 'Ich nehme den Brief selbst.')
  antwort(c, [{ t: 'reise', nach: PIPPIN }], 'Am Abend steht Alaric am Fährsteg von Pippin.')
  spielzug(c, [{ t: 'gibt', id: BRIEF, an: HEDDA }, { t: 'abgabe', id: ID, teil: true }], 'Ich gebe Hedda den Brief und dann den Auftrag ab.')
  let s = falten(c); assert.equal(s.wesen[KIP], undefined, 'R18: eine erzählte Ankunft im Amt ruft weder Kip noch den Brief')
  assert.equal(s.dinge[BRIEF], undefined); assert.ok(abgelehnt(c).includes('kein_engine_ding'))
  assert.equal(s.wesen[HEDDA], undefined, 'eine erzählte Ankunft in Pippin ruft die Fährmeisterin nicht'); assert.equal(s.gold, 0)
  assert.ok(abgelehnt(c).includes('nicht_bereit')); assert.equal(s.hier, H)
  assert.equal(eva(c).schritte.amt.erfuellt, false); assert.equal(eva(c).schritte.steg.erfuellt, false)
  // Mit Engine-Reisen: Brief im Amt nehmen, mit ihm in der Hand nach Pippin, Hedda erscheint; die Teilstufe zahlt auf Wunsch.
  spielzug(c, [{ t: 'reise', nach: AMT }, { t: 'gibt', id: BRIEF, an: 'pc' }, { t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }, { t: 'gibt', id: BRIEF, an: HEDDA }]); heim(c, { teil: true })
  s = falten(c); assert.equal(s.gold, 30); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
  assert.equal(vertrag().schritte.find(x => x.id === 'steg').traegt, BRIEF)
})

test('Angriff Doppelter Lohn: Die Dammwölfe zählen für keine Wolfsjagd; Teil gewünscht bei bereitem Geleit zahlt das Geleit; nach der Teilstufe zahlt das Geleit nicht mehr (gehalten)', () => {
  const c = start('woelfe', [{ t: 'aushang', v: wolfsjagd }, { t: 'annahme', id: 'wolfsjagd' }]); holeKip(c)
  spielzug(c, [{ t: 'reise', nach: FURT }, wolf(1), wolf(2), { t: 'reise', nach: PIPPIN }])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'wolfsjagd' }, { t: 'abgabe', id: ID, teil: true }])
  let s = falten(c); assert.equal(s.gold, 70); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege[ID].ergebnis.stufe, 'sicher')
  assert.equal(auswerten(s, s.vertraege.wolfsjagd).schritte.jagd.warum, '0/2', 'Bühnenwesen mit q.-ID gehören zu keiner Population')
  const d = start(); spielzug(d, [{ t: 'reise', nach: AMT }, { t: 'gibt', id: BRIEF, an: 'pc' }, { t: 'reise', nach: PIPPIN }, { t: 'gibt', id: BRIEF, an: HEDDA }])
  heim(d, { teil: true })
  spielzug(d, [{ t: 'reise', nach: AMT }, { t: 'folgt', id: KIP, an: true }, { t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }]); heim(d)
  s = falten(d); assert.equal(s.gold, 30); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(d).includes('nicht_aktiv'))
})

test('Angriff Reihenfolge und Fremde: Amt und Furt vor der Annahme rufen niemanden; Fremde vertreiben die Wölfe → „Furt frei“ verbaut, das Geleit zahlt (gehalten)', () => {
  const c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'reise', nach: AMT }, { t: 'reise', nach: FURT }, { t: 'annahme', id: ID }])
  assert.equal(Object.keys(falten(c).wesen).length, 0)
  assert.equal(eva(c).schritte.amt.erfuellt, false); assert.equal(eva(c).schritte.furt.erfuellt, false)
  holeKip(c); spielzug(c, [{ t: 'reise', nach: FURT }, wolf(1, 'geflohen', 'fremd'), wolf(2, 'getoetet', 'fremd'), { t: 'reise', nach: PIPPIN }])
  const e = eva(c); assert.equal(e.verbaut.sicher, true); assert.equal(e.verbaut.geleit, false); assert.equal(e.weg.id, 'geleit')
  heim(c); assert.equal(falten(c).gold, 60)
})

test('Angriff Unfaire Sackgasse: Kip fällt an der Furt → beide Vollwege unmöglich, der Brief aus seiner Tasche zahlt die Teilstufe von selbst (gehalten)', () => {
  const c = start(); holeKip(c); spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'stirbt', id: KIP }])
  const e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.verbaut.geleit, true); assert.equal(e.verbaut.sicher, true)
  spielzug(c, [{ t: 'gibt', id: BRIEF, an: 'pc' }, { t: 'reise', nach: PIPPIN }, { t: 'gibt', id: BRIEF, an: HEDDA }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 30); assert.equal(s.xp, 225); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil')
})

test('Angriff Unfaire Sackgasse: Ein Laubwolf duckt sich auf dem Damm und gibt auf (Engine „ergeben“) → „Furt wieder frei“ zahlt 70 G (vorher verbaut, nur 60 G; behoben)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FURT }]); spielzug(c, [wolf(1, 'ergeben'), wolf(2, 'geflohen')]); holeKip(c)
  spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }])
  const e = eva(c); assert.equal(e.schritte.gefahr1.erfuellt, true); assert.equal(e.verbaut.sicher, false)
  heim(c); const s = falten(c); assert.equal(s.gold, 70); assert.equal(s.vertraege[ID].ergebnis.stufe, 'sicher')
  for (const f of meta.fassungen) for (const st of vertrag(f).schritte.filter(x => x.id.startsWith('gefahr'))) assert.ok(st.wie.includes('ergeben'), `${f}/${st.id}`)
  // Eine Kapitulation von fremder Hand verbaut weiter, wie Flucht und Tod durch Fremde.
  const d = start(); spielzug(d, [{ t: 'reise', nach: FURT }, wolf(1, 'ergeben', 'fremd')]); assert.equal(eva(d).verbaut.sicher, true)
})

test('Angriff Unfaire Sackgasse nach der Tat: Kip ist in Pippin abgeliefert, folgt weiter und fällt auf dem Heimweg → das Geleit zahlt weiter 60 G (behoben im Kern v2.1, Regel 4)', () => {
  const c = start(); holeKip(c); spielzug(c, [{ t: 'reise', nach: FURT }]); spielzug(c, [{ t: 'reise', nach: PIPPIN }])
  assert.equal(eva(c).weg.id, 'geleit')
  spielzug(c, [{ t: 'stirbt', id: KIP }]); assert.equal(eva(c).schritte.pippin.erfuellt, true, 'das Leben zählt bei der Ankunft')
  heim(c); assert.equal(falten(c).gold, 60, 'das Geleit war vollbracht, als Kip in Pippin ankam')
  // Fällt Kip zwischen Furt und Pippin, ist das Geleit zu; der Brief bleibt als Teilstufe.
  const d = start(); holeKip(d); spielzug(d, [{ t: 'reise', nach: FURT }, { t: 'stirbt', id: KIP }, { t: 'reise', nach: PIPPIN }])
  assert.equal(eva(d).schritte.pippin.unmoeglich, true); assert.equal(eva(d).unmoeglich, true)
})

test('Angriff Kanon: Aushang ohne Countdown, Kette ohne Uhr, Zeit verschlimmert nichts, Fassung fest, keine Spielerskalierung (gehalten)', () => {
  assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)/)
  assert.doesNotMatch(meta.ohneEingreifen, /stirbt|ertrinkt|getötet/)
  assert.deepEqual([...meta.folgt[0].wenn.weg].sort(), [...vertrag().wege.map(w => w.id), 'teil'].sort(), 'jede abgeschlossene Tat öffnet die Folge')
  assert.deepEqual(Object.keys(folgeMeta.voraussetzung), ['vertrag'], 'die Folge hängt an einer Tat, nie an einem Datum')
  assert.deepEqual(meta.kanon, []); assert.ok(vertrag.length <= 1); assert.equal(vertrag().stufe, meta.stufe)
  const c = start(); holeKip(c); spielzug(c, [{ t: 'reise', nach: FURT }, { t: 'zeit', minute: 12 * 1440 }])
  const s = falten(c); assert.equal(s.wesen[KIP].lebt, true); assert.equal(s.wesen[`${Q}.wolf1`].stufe, 3)
  assert.equal(ansicht(s, s.vertraege[ID]).siegel, 'OFFEN')
  assert.equal(fassungFuer({ saat: 'kampagne-7' }, meta), fassungFuer({ saat: 'kampagne-7' }, meta))
  assert.deepEqual([...new Set(Array.from({ length: 64 }, (_, k) => fassungFuer({ saat: `k${k}` }, meta)))].sort(), [...meta.fassungen].sort())
})

test('Angriff Aus der Ferne und Hinrichtung (v2.2): Kip vom Schalter aus mitnehmen, den Brief aus seiner Tasche nehmen, Hedda den Brief aus Alderwatch geben; einen ergebenen Wolf erschlagen; Hedda tot → nichts davon zahlt (R19, R20, R22, R28; gehalten)', () => {
  // R19/R20: Gefolge und Übergabe nur am selben Ort wie Kip bzw. Hedda.
  const a = start(); spielzug(a, [{ t: 'reise', nach: AMT }]); spielzug(a, [{ t: 'reise', nach: H }, { t: 'folgt', id: KIP, an: true }, { t: 'gibt', id: BRIEF, an: 'pc' }])
  assert.deepEqual(abgelehnt(a), ['nicht_vor_ort', 'nicht_vor_ort']); let s = falten(a); assert.equal(s.gefolge.has(KIP), false); assert.equal(s.dinge[BRIEF].halter, KIP)
  spielzug(a, [{ t: 'reise', nach: FURT }, { t: 'reise', nach: PIPPIN }]); assert.match(eva(a).schritte.pippin.warum, /folgt ihm nicht/)
  const b = start(); spielzug(b, [{ t: 'reise', nach: AMT }, { t: 'gibt', id: BRIEF, an: 'pc' }, { t: 'reise', nach: PIPPIN }, { t: 'reise', nach: H }, { t: 'gibt', id: BRIEF, an: HEDDA }])
  assert.ok(abgelehnt(b).includes('nicht_vor_ort')); assert.equal(falten(b).dinge[BRIEF].halter, 'pc'); assert.equal(eva(b).schritte.brief.erfuellt, false)
  // R22: Ein Laubwolf gibt auf, dann erschlägt Alaric ihn → Wortbruch; „Furt wieder frei“ zahlt nicht (Standard v2.2), das Geleit schon.
  const c = start(); holeKip(c); spielzug(c, [{ t: 'reise', nach: FURT }, wolf(1, 'ergeben'), wolf(2, 'geflohen')]); assert.equal(eva(c).schritte.gefahr1.erfuellt, true)
  spielzug(c, [wolf(1, 'getoetet'), { t: 'reise', nach: PIPPIN }])
  const e = eva(c); assert.equal(e.schritte.gefahr1.unmoeglich, true); assert.match(e.schritte.gefahr1.warum, /nach der Aufgabe getötet/)
  assert.equal(e.verbaut.sicher, true); assert.equal(e.weg.id, 'geleit'); heim(c); s = falten(c); assert.equal(s.gold, 60); assert.equal(s.vertraege[ID].ergebnis.stufe, 'geleit')
  // R28: Stirbt Hedda, bevor sie den Brief hält, ist die Teilstufe unmöglich; Kip kann das Geleit noch tragen.
  const d = start(); spielzug(d, [{ t: 'reise', nach: AMT }, { t: 'gibt', id: BRIEF, an: 'pc' }, { t: 'reise', nach: PIPPIN }, { t: 'stirbt', id: HEDDA, von: 'fremd' }])
  const f = eva(d); assert.equal(f.schritte.brief.unmoeglich, true); assert.match(f.schritte.brief.warum, /Empfänger tot/); assert.equal(f.teilMoeglich, false); assert.equal(f.unmoeglich, false)
  spielzug(d, [{ t: 'gibt', id: BRIEF, an: HEDDA }]); assert.ok(abgelehnt(d).includes('empfaenger_tot'))
})
