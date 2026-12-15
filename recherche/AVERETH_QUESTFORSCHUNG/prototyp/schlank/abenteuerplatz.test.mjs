// Abenteuerplatz Stufe 1b (verein/E7_ABENTEUERPLATZ.md): Fähigkeitsfilter, Ersetzung im Brett, Determinismus,
// kein Doppelaushang, Rahmenverträge im Kern v2.2 spielbar, erzählte Behauptungen wirkungslos. node --test schlank/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { isDeepStrictEqual } from 'node:util'
import * as A from './abenteuerplatz.mjs'
import { planeBrett } from './brett.mjs'
import { planeBrett1b, falte1b, brett1b } from './brett1b.mjs'
import { chat, spielzug, antwort, falten } from '../kern/kern.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt295.json', import.meta.url)))
const HALLEN = welt.hallen.map(h => h.id)
const vor = await A.vorbereiten({ welt })
const PLANER = { ...A.STANDARD, fassung: 'planer' }
// E9: Was ohne Checkout von Produkt .295 nicht prüfbar ist, wird mit Grund übersprungen (Pfad über die Umgebungsvariable A295).
const OHNE_ATLAS = vor.atlas ? false : `kein Checkout von Produkt .295 unter A295=${A.A295}: ohne Atlas keine Verankerung der Module und keine Atlasorte für Rahmen`
// Audit-Skript des Kernaudits E3: im Arbeitsordner unter verein/audit/, in der kopierten Fassung unter prototyp/tools/
const AUDIT = ['../../verein/audit/module_merkmale.mjs', '../tools/module_merkmale.mjs'].map(r => fileURLToPath(new URL(r, import.meta.url))).find(p => existsSync(p))
const module = (st, opt = A.STANDARD) => vor.bib.filter(m => A.erlaubteWege(vor.analysen[m.meta.id], st, opt).some(w => !w.teil)).map(m => m.meta.id)

/** Tage 1..n mit planeBrett1b; spieler(tag, s, buch, b) liefert Ereignisse nach dem Brett. */
function laufe(halle, saat, n, { rang = 'F', stufe = '1b', opt = A.STANDARD, spieler = () => [] } = {}) {
  const log = [], tage = []
  let msg = 0
  const push = evs => { msg++; evs.forEach(e => log.push({ ...e, msg })) }
  for (let tag = 1; tag <= n; tag++) {
    push([{ t: 'zeit', tag }])
    const { s, buch } = falte1b(log, welt)
    const plan = planeBrett1b({ welt, s, buch, saat, halle, tag, rang, stufe, vor, opt })
    push(plan.ereignisse)
    const z = falte1b(log, welt), b = brett1b(z.s, z.buch, halle, tag)
    tage.push({ tag, s, plan, b, abgelehnt: z.s.abgelehnt.length - s.abgelehnt.length, buchAbgelehnt: z.buch.abgelehnt.length - buch.abgelehnt.length })
    push(spieler(tag, z.s, z.buch, b))
  }
  return { log, tage }
}

// ---------------------------------------------------------------- Filter
test('Filter: Bausteine je Stufe wie die Aufgabentabelle; Fassung und Person als Ziel nur über Optionen', () => {
  const st = b => A.stufeVonBaustein(b)
  for (const b of ['ERLEGEN', 'RAEUMEN', 'STELLEN_ETAGE']) assert.equal(st(b), '1a')
  for (const b of ['ERREICHEN', 'BRINGEN_SACHE', 'BUEHNE', 'STELLEN_FREI', 'AUSGANG_E2']) assert.equal(st(b), '1b')
  assert.equal(st('BRINGEN_PERSON'), '2')
  for (const b of ['TABU', 'WAHL', 'NACH']) assert.equal(st(b), '3')
  for (const b of ['AUSSER', 'TEIL', 'FASSUNG', 'PAAR', 'ORT_FRIST', 'POSTEN']) assert.equal(st(b), '4')
  assert.equal(A.stufeVonBaustein('FASSUNG', PLANER), '1b')
  assert.equal(A.stufeVonBaustein('PERSON_ZIEL'), null)
  assert.equal(A.stufeVonBaustein('PERSON_ZIEL', { personZiel: true }), '1b')
  assert.equal(A.stufeVonBaustein('NUR_ERREICHEN', { personZiel: true, fassung: 'planer' }), null, 'ein Weg nur aus Ankommen ist nie spielbar')
  assert.equal(A.stufeVon(['ERLEGEN', 'BUEHNE', 'TABU']), '3', 'ein Weg braucht die höchste Stufe seiner Bausteine')
  assert.equal(A.stufeVonBaustein('BRINGEN_SACHE', { override: { BRINGEN_SACHE: '2' } }), '2')
})

test('Filter: Abbildung auf die Audit-Kategorien stimmt für alle 25 Module mit verein/audit/module_merkmale.mjs', { skip: AUDIT ? false : 'Audit-Skript module_merkmale.mjs weder in verein/audit/ noch in tools/' }, () => {
  const dir = fileURLToPath(new URL('../abenteuer/', import.meta.url))
  const audit = JSON.parse(execFileSync(process.execPath, [AUDIT, '--json', `--dir=${dir}`], { maxBuffer: 1e8 }))
  assert.equal(vor.bib.length, 25)
  for (const m of vor.bib) {
    const a = vor.analysen[m.meta.id], au = audit.find(x => x.modul === m.meta.id)
    const meine = new Set(Object.values(a.je).flatMap(j => j.haupt.map(w => `${w.teil ? 'teil(teil)' : w.id}=${w.audit.join('+')}`)))
    const ihre = new Set(au.wege.filter(x => x.startsWith('vertrag(')).map(x => x.split(':').slice(1).join(':')))
    assert.deepEqual([...meine].sort(), [...ihre].sort(), m.meta.id)
  }
})

test('Filter: Module je Stufe (streng): 1a keins, 1b fünf; jede höhere Stufe enthält die niedrigere; Wege über der Stufe ausgeblendet', () => {
  assert.deepEqual(module('1a'), [])
  assert.deepEqual(module('1b').sort(), ['kristallbrut', 'marl_watch', 'mud_king', 'start_alderwatch', 'start_glassmere'])
  assert.ok(module('1b', PLANER).includes('pegel_spill_house'), 'Fassung als Planerwahl öffnet pegel_spill_house in 1b')
  assert.ok(!module('4').includes('faehrmann') && module('4', { ...PLANER, personZiel: true }).includes('faehrmann'), 'faehrmann nur mit Person als Ziel')
  for (const [a, b] of [['1a', '1b'], ['1b', '2'], ['2', '3'], ['3', '4']]) for (const id of module(a)) assert.ok(module(b).includes(id), `${id} ${a}→${b}`)
  for (const m of vor.bib) for (const st of A.STUFEN) for (const w of A.erlaubteWege(vor.analysen[m.meta.id], st))
    for (const b of w.bausteine) assert.ok(A.stufeIdx(A.stufeVonBaustein(b)) <= A.stufeIdx(st), `${m.meta.id}:${w.id} ${b} in ${st}`)
})

test('Filter: Rahmen über der Stufe kommen nicht ans Brett (Geleit erst ab 2)', () => {
  for (const halle of HALLEN) for (let tag = 1; tag <= 30; tag++) {
    const a = A.waehleAbenteuer({ welt, ...vor, halle, tag, rang: 'F', stufe: '1b', saat: 3, buch: A.falteBuch([]) })
    assert.ok(a, `${halle} Tag ${tag}: in F gibt es immer einen Rahmen`)
    assert.notEqual(a.rahmen, 'geleit')
    if (a.herkunft === 'modul') assert.ok(module('1b').includes(a.modul))
  }
})

// ---------------------------------------------------------------- Ersetzung
test('Ersetzung: Stufe 1a liefert genau das Brett von brett.mjs', () => {
  for (const halle of HALLEN) for (const saat of [1, 2, 3]) {
    for (const { tag, s, plan } of laufe(halle, saat, 5, { stufe: '1a' }).tage) {
      assert.deepEqual(plan.neu, planeBrett({ welt, s, saat, halle, tag, rang: 'F' }).neu)
      assert.equal(plan.abenteuer, null)
    }
  }
})

test('Ersetzung: höchstens ein Abenteuer; ersetzt nur einen neuen Jagdplatz, nie den Startauftrag; ein weiterer Kampf bleibt; Größe wie 1a', () => {
  let ersetzt = 0
  for (const rang of ['F', 'E']) for (const halle of HALLEN) for (let saat = 1; saat <= 10; saat++) {
    const { tage } = laufe(halle, saat, 10, { rang })
    for (const { tag, s, plan, b, abgelehnt, buchAbgelehnt } of tage) {
      assert.equal(abgelehnt, 0); assert.equal(buchAbgelehnt, 0)
      assert.ok(b.abenteuer.length <= 1)
      if (rang === 'F' && tag === 1) assert.ok(b.offen.some(v => v.art === 'ERLEGEN' && v.wesen.fenster[1] <= 4), 'Startauftrag hängt')
      if (rang === 'F' && !Object.keys(s.vertraege).length) assert.equal(plan.neu[0]?.id, plan.basis[0], 'Startauftrag nie ersetzt')
      if (plan.grund !== 'ersetzt') continue
      ersetzt++
      const basis = planeBrett({ welt, s, saat, halle, tag, rang }).neu, opfer = basis.find(v => v.id === plan.verdraengt)
      assert.equal(opfer?.art, 'ERLEGEN', 'verdrängt wird nur eine Jagd, nie Räumung oder Stellung')
      assert.deepEqual(plan.neu, basis.filter(v => v !== opfer).map(v => basis.find(x => x.id === v.id)), 'sonst unverändert')
      assert.equal(plan.neu.length + 1, basis.length, 'genau ein Platz getauscht')
      assert.ok(b.offen.some(v => v.art !== 'RAEUMEN'), 'mindestens ein weiterer Kampf')
      assert.ok(plan.abenteuer && b.abenteuer[0]?.id === plan.abenteuer.id)
    }
  }
  assert.ok(ersetzt > 100, `gemessen ${ersetzt}`)
})

test('Passt nichts, bleibt der Platz ein Kampf (leere Bibliothek, keine Rahmenart angeboten)', () => {
  const leer = { bib: [], atlas: vor.atlas, analysen: {}, verankert: {} }
  for (const halle of HALLEN) {
    const s = falte1b([{ t: 'zeit', tag: 1 }], welt)
    const p = planeBrett1b({ welt, s: s.s, buch: s.buch, saat: 1, halle, tag: 1, rang: 'F', stufe: '1b', vor: leer, opt: { ...A.STANDARD, rahmen: [] } })
    assert.equal(p.abenteuer, null)
    assert.deepEqual(p.neu.map(v => v.id), p.basis)
    assert.ok(['kein_inhalt', 'kein_jagdplatz_neu', 'sonst_kein_kampf'].includes(p.grund), p.grund)
  }
})

// ---------------------------------------------------------------- Determinismus
test('Determinismus: gleiche Saat → gleiches Brett und gleiches Log; andere Saat → anderes Brett', () => {
  for (const halle of HALLEN) {
    const a = laufe(halle, 7, 12), b = laufe(halle, 7, 12), c = laufe(halle, 8, 12)
    assert.ok(isDeepStrictEqual(a.log, b.log), halle)
    assert.ok(!isDeepStrictEqual(a.log, c.log), `${halle}: Saat wirkt`)
  }
})

test('Determinismus: Reload (neu gefaltetes Log) ergibt denselben Zustand', () => {
  const { log } = laufe('loc.ashbridge.guild_hall', 4, 15, {
    spieler: (tag, s, buch, b) => {
      const aktiv = Object.values(buch.eintraege).find(a => a.status === 'aktiv')
      if (aktiv) return [{ t: 'abenteuer.abgabe', id: aktiv.id, weg: aktiv.wege[0].id }]
      return b.abenteuer.length ? [{ t: 'abenteuer.annahme', id: b.abenteuer[0].id }] : []
    } })
  assert.ok(isDeepStrictEqual(falte1b(JSON.parse(JSON.stringify(log)), welt), falte1b(log, welt)))
})

// ---------------------------------------------------------------- Kein Doppelaushang
test('Abenteuerbuch: kein Doppelaushang (hängt schon, läuft, erledigt); Annahme nur am Aushangtag', () => {
  const v = { id: 'x', halle: 'h', wege: [{ id: 'a' }], karte: { fingerabdruck: 'modul:x' }, aushang: { tag: 1, bisTag: 2 } }
  const L = [{ t: 'zeit', tag: 1 }, { t: 'abenteuer.aushang', v }, { t: 'abenteuer.aushang', v }]
  assert.deepEqual(A.falteBuch(L).abgelehnt.map(x => x.warum), ['haengt_schon'])
  L.push({ t: 'abenteuer.annahme', id: 'x' }, { t: 'zeit', tag: 5 }, { t: 'abenteuer.aushang', v: { ...v, aushang: { tag: 5, bisTag: 5 } } })
  assert.deepEqual(A.falteBuch(L).abgelehnt.map(x => x.warum), ['haengt_schon', 'schon_ausgehaengt'])
  L.push({ t: 'abenteuer.abgabe', id: 'x', weg: 'a' }, { t: 'abenteuer.aushang', v: { ...v, aushang: { tag: 5, bisTag: 5 } } })
  const b = A.falteBuch(L)
  assert.equal(b.eintraege.x.status, 'erledigt'); assert.equal(b.abgelehnt.at(-1).warum, 'schon_ausgehaengt')
  const spaet = A.falteBuch([{ t: 'zeit', tag: 1 }, { t: 'abenteuer.aushang', v }, { t: 'zeit', tag: 3 }, { t: 'abenteuer.annahme', id: 'x' }])
  assert.equal(spaet.abgelehnt[0].warum, 'nicht_annehmbar')
})

test('Kein Doppelaushang: laufende oder erledigte Module und laufende Rahmen hängen nie erneut', { skip: OHNE_ATLAS }, () => {
  const halle = 'loc.glassmere.guild_hall'
  let gesehen = 0
  for (let saat = 1; saat <= 10; saat++) {
    const { tage } = laufe(halle, saat, 30, {
      spieler: (tag, s, buch, b) => {
        const aktiv = Object.values(buch.eintraege).find(a => a.status === 'aktiv')
        if (aktiv && tag % 3 === 0) return [{ t: 'abenteuer.abgabe', id: aktiv.id, weg: aktiv.wege[0].id }]
        return !aktiv && b.abenteuer.length ? [{ t: 'abenteuer.annahme', id: b.abenteuer[0].id }] : []
      } })
    for (const { plan, b, buchAbgelehnt } of tage) {
      assert.equal(buchAbgelehnt, 0, 'der Planer versucht nie einen Doppelaushang')
      assert.ok(b.abenteuer.length <= 1)
      if (plan.abenteuer) gesehen++
    }
  }
  assert.ok(gesehen > 0)
  // gezielt: ein laufendes Modul wird nicht gewählt
  const id = 'start_glassmere'
  const m = vor.bib.find(x => x.meta.id === id)
  const frei = A.modulAushang(m, vor.analysen[id], { welt, halle, rang: 'F', stufe: '1b', saat: 1, buch: A.falteBuch([]), tag: 1, opt: { ...A.STANDARD, bib: vor.bib }, anker: vor.verankert[id] })
  assert.ok(frei, 'Startmodul Glassmere ist in 1b spielbar')
  const buch = A.falteBuch([{ t: 'zeit', tag: 1 }, { t: 'abenteuer.aushang', v: { ...frei, aushang: { tag: 1, bisTag: 1 } } }, { t: 'abenteuer.annahme', id }])
  for (let tag = 1; tag <= 40; tag++) for (let saat = 1; saat <= 5; saat++) {
    const a = A.waehleAbenteuer({ welt, ...vor, halle, tag, rang: 'F', stufe: '1b', saat, buch })
    assert.notEqual(a?.id, id)
  }
  // Rahmen: derselbe Fingerabdruck läuft → nicht erneut
  const k = A.rahmenKandidaten(welt, vor.atlas, halle, 'F').kopfgeld[0]
  const rv = A.rahmenVertrag(welt, vor.atlas, k, { id: 'kopfgeld.test.1', halle, rang: 'F' })
  const b2 = A.falteBuch([{ t: 'zeit', tag: 1 }, { t: 'abenteuer.aushang', v: { ...rv, aushang: { tag: 1, bisTag: 1 } } }, { t: 'abenteuer.annahme', id: rv.id }])
  for (let tag = 1; tag <= 40; tag++) {
    const a = A.waehleAbenteuer({ welt, ...vor, halle, tag, rang: 'F', stufe: '1b', saat: 2, buch: b2 })
    assert.notEqual(a?.karte.fingerabdruck, rv.karte.fingerabdruck)
  }
})

test('Erzählte Abgabe und ausgeblendeter Weg wirken nicht', () => {
  const v = { id: 'x', halle: 'h', wege: [{ id: 'a' }], karte: { fingerabdruck: 'modul:x' }, aushang: { tag: 1, bisTag: 1 } }
  const b = A.falteBuch([{ t: 'zeit', tag: 1 }, { t: 'abenteuer.aushang', v }, { t: 'abenteuer.annahme', id: 'x' },
    { t: 'abenteuer.abgabe', id: 'x', weg: 'a', quelle: 'erzaehlung' }, { t: 'abenteuer.abgabe', id: 'x', weg: 'b' }])
  assert.equal(b.eintraege.x.status, 'aktiv')
  assert.deepEqual(b.abgelehnt.map(x => x.warum), ['erzaehlt', 'weg_ausgeblendet'])
})

// ---------------------------------------------------------------- Rahmen im Kern v2.2
test('Rahmen: Minimalvertrag {rahmen, ort, ziel} wird zu einem im Kern v2.2 spielbaren Vertrag', { skip: OHNE_ATLAS }, () => {
  const H = 'loc.ashbridge.guild_hall', k = A.rahmenKandidaten(welt, vor.atlas, H, 'F')
  const spiele = (art, zuege) => {
    const v = A.rahmenVertrag(welt, vor.atlas, k[art][0], { id: `${art}.t.1`, halle: H, rang: 'F' })
    assert.deepEqual(Object.keys(v.minimal).sort(), ['ort', 'rahmen', 'ziel'], 'Rahmenvertrag: nur {rahmen, ort, ziel}')
    const c = chat({ hier: H, hallen: [H] })
    spielzug(c, [{ t: 'aushang', v }, { t: 'annahme', id: v.id }])
    for (const z of zuege(v, `q.${v.id}`)) spielzug(c, z)
    spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: v.id }])
    const s = falten(c)
    return { v, s, q: s.vertraege[v.id] }
  }
  const berg = spiele('bergung', (v, q) => [[{ t: 'reise', nach: v.schritte[0].ort }], [{ t: 'gibt', id: `${q}.fund`, an: 'pc' }]])
  assert.equal(berg.q.status, 'erledigt'); assert.equal(berg.q.ergebnis.stufe, 'geborgen'); assert.equal(berg.v.karte.nichtKampf, true)
  const ohne = spiele('bergung', v => [[{ t: 'reise', nach: v.schritte[0].ort }]])
  assert.notEqual(ohne.q.status, 'erledigt', 'ohne Fundstück keine Zahlung')
  const kopf = spiele('kopfgeld', (v, q) => [[{ t: 'reise', nach: v.schritte[0].ort }], [{ t: 'ende', id: `${q}.ziel`, wie: 'geflohen', von: 'pc' }]])
  assert.equal(kopf.q.ergebnis.stufe, 'vertrieben')
  const frueh = spiele('kopfgeld', (v, q) => [[{ t: 'ende', id: `${q}.ziel`, wie: 'getoetet', von: 'pc' }]])
  assert.notEqual(frueh.q.status, 'erledigt', 'das Tier gibt es erst nach der Spur')
  const ein = spiele('einstieg', v => [[{ t: 'reise', nach: v.schritte[0].ort }], v.buehne[0].schafft.map(w => ({ t: 'ende', id: w.id, wie: 'getoetet', von: 'pc' }))])
  assert.equal(ein.q.ergebnis.stufe, 'sicher')
  for (const w of ein.v.buehne[0].schafft) { const a = welt.anker[w.familie], g = w.stufe - 1; assert.ok(a.hp * (1 + 0.2 * g) <= 45 && a.atk * (1 + 0.22 * g) <= 15, 'Einstieg: Startgrenzen') }
  const gel = spiele('geleit', (v, q) => [[{ t: 'reise', nach: v.schritte[0].ort }], [{ t: 'folgt', id: `${q}.reisende`, an: 'pc' }], [{ t: 'reise', nach: v.schritte[1].ort }]])
  assert.equal(gel.q.ergebnis.stufe, 'angekommen')
  // Erzählte Übergabe (Antwortphase des Kerns v2.2): bewegt keine Mechanik
  const v = A.rahmenVertrag(welt, vor.atlas, k.bergung[0], { id: 'bergung.t.2', halle: H, rang: 'F' }), c = chat({ hier: H, hallen: [H] })
  spielzug(c, [{ t: 'aushang', v }, { t: 'annahme', id: v.id }]); spielzug(c, [{ t: 'reise', nach: v.schritte[0].ort }])
  antwort(c, [{ t: 'gibt', id: `q.${v.id}.fund`, an: 'pc' }]); spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: v.id }])
  assert.notEqual(falten(c).vertraege[v.id].status, 'erledigt', 'erzählte Übergabe zählt nicht')
})
