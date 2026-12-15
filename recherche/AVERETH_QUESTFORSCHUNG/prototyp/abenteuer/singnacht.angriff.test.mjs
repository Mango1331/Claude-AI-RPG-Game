// Red Team „Caelreth und Ränder“ · Angriffe auf „Singnacht der Ader“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
// Die erzählte Nacht („Der Morgen graut“ als Zeitlesung) steht in singnacht.test.mjs (mit Kern v2.1 gehalten, Regel 2).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, neuLaden, falten, auswerten, ansicht, brett } from '../kern/kern.mjs'
import { meta, vertrag, NACHT_START, NACHT_ENDE } from './singnacht.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, ID = 'singnacht', FENSTER = 'cael.the-low-window', KAMMER = 'ort.cael-05c.sangkammer', Q = 'q.singnacht'
const PRISMA = `${Q}.prisma`, SPIEGEL = `${Q}.spiegelgaenger`, KRISTALL = `${Q}.sangkristall`
const start = () => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag() }, { t: 'annahme', id: ID }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[ID]) }
const siegel = c => { const s = falten(c); return ansicht(s, s.vertraege[ID]).siegel }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: ID, ...x }])
const mitPrisma = (c, minute) => spielzug(c, [{ t: 'reise', nach: FENSTER }, { t: 'gibt', id: PRISMA, an: 'pc' }, { t: 'zeit', minute }, { t: 'reise', nach: KAMMER }])
const nachtBeginn = c => { mitPrisma(c, NACHT_START - 120); spielzug(c, [{ t: 'zeit', minute: NACHT_START }]); spielzug(c, [{ t: 'ende', id: SPIEGEL, wie: 'getoetet', von: 'pc' }]) }
const morgen = c => spielzug(c, [{ t: 'zeit', minute: NACHT_ENDE }])
const NPC = ['commoner', 'laborer', 'hunter', 'guard', 'bandit', 'hedge_mage', 'adventurer']

test('Angriff Billiger Weg: eine Stunde vor dem Morgen mit dem Prisma in die Kammer → vorher „bezeugt“ 260 G und 3750 XP für eine Stunde Wache; jetzt nicht rechtzeitig auf dem Posten (Wachbeginn, Regel 5), kein Auftritt, UNERFÜLLBAR (behoben)', () => {
  const c = start(); mitPrisma(c, NACHT_ENDE - 60); spielzug(c, [{ t: 'zeit', minute: NACHT_ENDE - 59 }])
  const e = eva(c); assert.equal(e.schritte.abend.warum, 'nicht rechtzeitig auf dem Posten'); assert.equal(e.unmoeglich, true); assert.equal(e.teil, null)
  assert.equal(falten(c).wesen[SPIEGEL], undefined, 'kein Auftritt für eine verspätete Wache'); assert.equal(siegel(c), 'UNERFÜLLBAR')
  morgen(c); heim(c); assert.equal(falten(c).gold, 0)
  // Pünktlich mit Einbruch der Nacht zählt noch.
  const d = start(); mitPrisma(d, NACHT_START); spielzug(d, [{ t: 'zeit', minute: NACHT_START }]); assert.equal(falten(d).wesen[SPIEGEL].elite, true)
  spielzug(d, [{ t: 'ende', id: SPIEGEL, wie: 'geflohen', von: 'pc' }]); morgen(d); heim(d); assert.equal(falten(d).gold, 260)
  // Der Aushang selbst wird mit Einbruch der Nacht abgenommen, nicht erst am Morgen.
  const b = chat({ hier: H, hallen: [H] }); spielzug(b, [{ t: 'aushang', v: vertrag() }, { t: 'zeit', minute: NACHT_START + 1 }])
  assert.deepEqual(brett(falten(b), H).abgenommen.map(x => x.warum), ['fenster_geschlossen'])
})

// Früherer Kernbefund, mit Kern v2.1 geschlossen (Regel 1), in v2.2 R18: Eine erzählte Reise bewegt Alaric nicht und bricht keinen Posten.
test('Angriff Sackgasse: Der Erzähler lässt Alaric in der Nacht „kurz an die Low Window hinaustreten“ → der Posten hält, die Engine hat ihn nie bewegt (gehalten, R18)', () => {
  const c = start(); nachtBeginn(c)
  antwort(c, [{ t: 'reise', nach: FENSTER }], 'Alaric tritt kurz hinaus an die Low Window und atmet die kalte Luft.')
  morgen(c)
  assert.equal(falten(c).hier, KAMMER); assert.equal(eva(c).schritte.nacht.erfuellt, true, 'Alaric hat die Kammer nie verlassen')
  heim(c); assert.equal(falten(c).gold, 260)
})

// Kernregel 5 (v2.1) im Modul: Der Posten hat einen Wachbeginn (halten.ab = Nachtbeginn). Früher band schon das Hineintragen des Prismas am Tag
// (wer vor der Nacht kurz hinausging, verlor den ganzen Auftrag); die Torwartin nannte das als Regel. Jetzt darf Alaric vor der Nacht hinaus.
test('Angriff Wache zu früh verlassen: mit dem Prisma am Tag in die Kammer, hinaus und vor der Nacht zurück → nichts verloren; nach Einbruch der Nacht hinaus → Posten verloren; nicht zurück → nicht rechtzeitig, UNERFÜLLBAR (Regel 5)', () => {
  assert.match(vertrag().buehne[0].fakt, /muss vor der Dunkelheit in der Kammer sein und bleibt dann bis zum Morgen; bis die Ader zu singen beginnt, darf er noch einmal hinaus/)
  const frei = start(); spielzug(frei, [{ t: 'reise', nach: FENSTER }, { t: 'reise', nach: KAMMER }, { t: 'reise', nach: FENSTER }])
  assert.equal(eva(frei).unmoeglich, false, 'Erkunden ohne Prisma bindet nichts')
  const c = start(); spielzug(c, [{ t: 'reise', nach: FENSTER }, { t: 'gibt', id: PRISMA, an: 'pc' }, { t: 'reise', nach: KAMMER }, { t: 'reise', nach: FENSTER }])
  let e = eva(c); assert.equal(e.schritte.abend.unmoeglich, undefined); assert.equal(e.unmoeglich, false); assert.equal(siegel(c), 'OFFEN')
  spielzug(c, [{ t: 'zeit', minute: NACHT_START - 30 }, { t: 'reise', nach: KAMMER }, { t: 'zeit', minute: NACHT_START }])
  assert.equal(eva(c).schritte.abend.erfuellt, true); assert.equal(falten(c).wesen[SPIEGEL].elite, true)
  spielzug(c, [{ t: 'ende', id: SPIEGEL, wie: 'geflohen', von: 'pc' }]); morgen(c); heim(c); assert.equal(falten(c).gold, 260)
  const nachts = start(); nachtBeginn(nachts); spielzug(nachts, [{ t: 'zeit', minute: NACHT_START + 1 }, { t: 'reise', nach: FENSTER }])
  assert.equal(eva(nachts).schritte.nacht.warum, 'Posten vor Ablauf verlassen'); assert.equal(siegel(nachts), 'TEILSTUFE')
  const fort = start(); spielzug(fort, [{ t: 'reise', nach: FENSTER }, { t: 'gibt', id: PRISMA, an: 'pc' }, { t: 'reise', nach: KAMMER }, { t: 'reise', nach: FENSTER }, { t: 'zeit', minute: NACHT_START + 1 }])
  e = eva(fort); assert.equal(e.schritte.abend.warum, 'nicht rechtzeitig auf dem Posten'); assert.equal(e.teil, null); assert.equal(siegel(fort), 'UNERFÜLLBAR')
  assert.equal(falten(fort).wesen[SPIEGEL], undefined, 'Zeit allein bringt keinen Auftritt')
})

test('Angriff Doppelter Lohn: Kristall geborgen und Ader versiegelt zugleich → einmal „geborgen“; Teilwunsch bei bereitem Vollweg, doppelte Abgabe, Swipe und Reload danach (gehalten)', () => {
  const c = start(); nachtBeginn(c); spielzug(c, [{ t: 'gibt', id: KRISTALL, an: 'pc' }, { t: 'gibt', id: PRISMA, an: KAMMER }]); morgen(c)
  heim(c, { teil: true }); spielzug(c, [{ t: 'abgabe', id: ID }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Die Akademie zahlt für das Prisma noch einmal.' }], 'B')
  const s = falten(neuLaden(c)); assert.equal(s.gold, 340); assert.equal(s.xp, 3750); assert.equal(s.auszahlungen, 1)
  assert.equal(s.vertraege[ID].ergebnis.stufe, 'geborgen'); assert.equal(s.dinge[KRISTALL].halter, 'gilde'); assert.ok(s.abgelehnt.some(x => x.warum === 'nicht_aktiv'))
})

test('Angriff Gegenstandslohn: Teilstufe mit eingestecktem Sangkristall und Prisma → beides geht an die Gilde, nichts davon ist Lohn (gehalten)', () => {
  const c = start(); nachtBeginn(c); spielzug(c, [{ t: 'gibt', id: KRISTALL, an: 'pc' }, { t: 'zeit', minute: NACHT_START + 60 }]); heim(c)
  const s = falten(c); assert.equal(s.vertraege[ID].ergebnis.stufe, 'teil'); assert.equal(s.gold, 150)
  assert.equal(s.dinge[KRISTALL].halter, 'gilde'); assert.equal(s.dinge[PRISMA].halter, 'gilde')
  assert.ok(meta.kanon.some(k => k.startsWith('ENT-115')), 'der Kristall ist als Vertragsgegenstand notiert')
})

test('Angriff Lohn ohne Tat: ein erzählter Spiegelgänger mit reservierter ID, ein erzählter Sieg und ein Sangkristall vom Seven-Colours-Markt bringen kein „geborgen“ (gehalten)', () => {
  const c = start(); mitPrisma(c, NACHT_START - 60)
  antwort(c, [{ t: 'wesen', id: SPIEGEL, name: 'Spiegelgänger', familie: 'spirit', gebiet: 'cael-05c', stufe: 10 }, { t: 'ende', id: SPIEGEL, wie: 'getoetet', von: 'pc' }],
    'Schon vor der Nacht löst sich eine Gestalt aus der Wand und zerspringt.')
  assert.ok(abgelehnt(c).includes('reservierte_identitaet')); assert.ok(abgelehnt(c).includes('nur_befehlsphase'))
  assert.equal(falten(c).wesen[SPIEGEL], undefined)
  spielzug(c, [{ t: 'zeit', minute: NACHT_START }, { t: 'ende', id: SPIEGEL, wie: 'geflohen', von: 'pc' },
    { t: 'ding', id: 'haendler.glassmere.seven-colours.sangkristall', name: 'Sangkristall', halter: 'pc' }]); morgen(c); heim(c)
  const s = falten(c); assert.notEqual(s.vertraege[ID].ergebnis.stufe, 'geborgen'); assert.equal(s.gold, 260); assert.equal(s.dinge[KRISTALL].halter, KAMMER)
})

// ---------------------------------------------------------------- Angriffe auf die Regeln von Kern v2.2 (Stapel S4)

test('Angriff aus der Ferne und erzählt (R18/R19/R20): Prisma aus der Kammer von Maren „genommen“, mit dem Prisma nur erzählt in die Kammer, Spiegelgänger und Kristall von der Low Window aus → nicht_vor_ort bzw. kein Posten (gehalten)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FENSTER }, { t: 'reise', nach: KAMMER }, { t: 'gibt', id: PRISMA, an: 'pc' }])
  assert.ok(abgelehnt(c).includes('nicht_vor_ort'), 'Maren steht mit dem Prisma an der Low Window'); assert.equal(falten(c).dinge[PRISMA].halter, `${Q}.torwartin`)
  spielzug(c, [{ t: 'reise', nach: FENSTER }, { t: 'gibt', id: PRISMA, an: 'pc' }])
  antwort(c, [{ t: 'reise', nach: KAMMER }], 'Mit dem Prisma im Arm zwängt sich Alaric durch den Spalt in die Sangkammer.')
  spielzug(c, [{ t: 'zeit', minute: NACHT_START + 1 }])
  assert.equal(falten(c).wesen[SPIEGEL], undefined, 'eine erzählte Ankunft ruft keinen Auftritt'); assert.equal(eva(c).schritte.abend.warum, 'nicht rechtzeitig auf dem Posten')
  assert.equal(siegel(c), 'UNERFÜLLBAR')
  const d = start(); nachtBeginn(d); spielzug(d, [{ t: 'gibt', id: KRISTALL, an: 'pc' }, { t: 'reise', nach: FENSTER }, { t: 'gibt', id: KRISTALL, an: 'pc' }])
  assert.equal(falten(d).dinge[KRISTALL].halter, 'pc', 'in der Kammer genommen'); assert.ok(!abgelehnt(d).includes('nicht_vor_ort'))
  const e = start(); mitPrisma(e, NACHT_START - 60); spielzug(e, [{ t: 'zeit', minute: NACHT_START }, { t: 'reise', nach: FENSTER }, { t: 'ende', id: SPIEGEL, wie: 'getoetet', von: 'pc' },
    { t: 'gibt', id: KRISTALL, an: 'pc' }])
  assert.equal(abgelehnt(e).filter(x => x === 'nicht_vor_ort').length, 2); assert.equal(falten(e).wesen[SPIEGEL].ende, null); assert.equal(falten(e).dinge[KRISTALL].halter, KAMMER)
  assert.equal(eva(e).schritte.nacht.warum, 'Posten vor Ablauf verlassen'); assert.equal(siegel(e), 'NUR TEILSTUFE', 'die Teilstufe hängt noch am Spiegelgänger, den Alaric nur in der Kammer bestehen kann')
})

// Kern v2.2 R22 trifft auch einen Geist: Widerstehen ist Alarics eigenes „geflohen“; zerschlägt er den Spiegelgänger danach, gilt das als Wortbruch.
test('Angriff Wortbruch an einem Geist (Kern): Alaric widersteht dem Spiegelgänger, bis er weicht, und zerschlägt ihn dann → „bestanden“ bleibt erfüllt, die Nacht zahlt „bezeugt“',
  { todo: 'Kernbefund (v2.2, R22 zu weit, wie start_glassmere.angriff „Wortbruch an Tieren“): Tötet Alaric ein Wesen nach seinem eigenen „geflohen“, ' +
    'wertet ausgangVon das als Wortbruch („nach dem Abzug getötet“), auch bei einem Geist ohne Wort. Der Schritt „spiegel“ (wie getoetet, geflohen) war ' +
    'erfüllt und wird rückwirkend unmöglich; da alle Vollwege und die Teilstufe „spiegel“ brauchen, wird der Auftrag UNERFÜLLBAR, obwohl die Nacht gehalten ' +
    'ist. wortbruch: true kann es am Schritt nur verlangen, nicht zulassen. Richtig: Wortbruch nur nach „ergeben“ oder bei Wesen, die ein Wort geben ' +
    'können, oder ein Schalter, der ihn am Schritt zulässt.' }, () => {
    const c = start(); mitPrisma(c, NACHT_START - 60); spielzug(c, [{ t: 'zeit', minute: NACHT_START }, { t: 'ende', id: SPIEGEL, wie: 'geflohen', von: 'pc' }])
    assert.equal(eva(c).schritte.spiegel.erfuellt, true)
    spielzug(c, [{ t: 'ende', id: SPIEGEL, wie: 'getoetet', von: 'pc' }]); morgen(c)
    const e = eva(c); assert.equal(e.schritte.spiegel.erfuellt, true, 'widerstanden und zerschlagen ist beides „bestanden“'); assert.equal(e.unmoeglich, false)
    assert.equal(siegel(c), 'BEREIT'); heim(c); assert.equal(falten(c).gold, 260)
  })

test('Angriff Kanon: kein Countdown im Aushang, kein Schaden ohne Eingreifen, nur Gold und XP, Spiegelgänger als Kanonfrage, keine Person als Ziel (gehalten)', () => {
  assert.ok(!/\d/.test(meta.aushang) && !/stunde/i.test(meta.aushang)); assert.match(meta.ohneEingreifen, /Niemand kommt dadurch zu Schaden/)
  assert.equal(vertrag.length, 0, 'der Vertrag kennt keine Eingabe über Alaric')
  const v = vertrag()
  for (const w of v.wege) assert.deepEqual(Object.keys(w).filter(k => !['id', 'name', 'braucht', 'wahl', 'tabu', 'gold', 'xp'].includes(k)), [])
  for (const x of v.buehne.flatMap(b => b.schafft).filter(x => x.t === 'wesen')) {
    assert.ok(x.familie ? welt.monster.some(m => m.id === x.familie) : NPC.includes(x.vorlage), x.name)
    if (x.vorlage) assert.ok(!v.schritte.some(st => st.ziel === x.id || st.mit === x.id), `${x.name} ist kein Ziel`)
  }
  assert.ok(meta.kanon.some(k => /Spiegelgänger/.test(k)) && meta.kanon.some(k => k.startsWith('ENT-83')))
  // Zeit allein: Nach der Nacht ohne Ankunft tritt nichts auf und nichts verschlimmert sich.
  const c = start(); spielzug(c, [{ t: 'reise', nach: FENSTER }, { t: 'zeit', minute: NACHT_ENDE + 600 }])
  assert.equal(falten(c).wesen[SPIEGEL], undefined); assert.equal(falten(c).dinge[KRISTALL], undefined)
})
