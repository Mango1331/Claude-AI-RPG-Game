// Stimme der Aushänge (N, K, O): totaler Parser, Mechanik unberührt, Determinismus, Hakenpakete. node --test schlank/*.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { falte, brett, wische, neuLaden } from './kern.mjs'
import { planeBrett } from './brett.mjs'
import { auftrag, wahlen } from './auftrag.mjs'
import { geruest, leseKreativ, karten, erzaehlerBlock, kreativPrompt, zeile, saeubere, rueckfall, datenhaken, kontakt, GRENZE, HAKEN, REGEL_N, SYSTEM_K } from './stimme.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt295.json', import.meta.url)))
const HALLEN = welt.hallen.map(h => h.id)
const FELD = ['titel', 'auftraggeber', 'anlass']

/** Tage 1..n mit dem Planer; jedes Brett eine eigene Nachricht (wie brett.test.mjs). */
function laufe(halle, saat, n) {
  const log = [], bretter = []
  let msg = 0
  const push = evs => { msg++; evs.forEach(e => log.push({ ...e, msg })); return msg }
  for (let tag = 1; tag <= n; tag++) {
    push([{ t: 'zeit', tag }])
    const s = falte(log, welt), plan = planeBrett({ welt, s, saat, halle, tag })
    bretter.push({ tag, msg: push(plan.ereignisse), s, neu: plan.neu })
  }
  return { log, bretter }
}

// Gerüste für den Fuzz: alle Hallen, Tage 1–4, zwei Saaten, mit und ohne Hakenpakete (offene Aushänge = was die Karte zeigt)
const GERUESTE = []
for (const halle of HALLEN) for (const saat of [3, 8]) {
  const { log, bretter } = laufe(halle, saat, 4)
  for (const b of bretter) {
    const offen = brett(falte(log.filter(e => e.msg <= b.msg), welt), halle).offen
    GERUESTE.push(geruest(welt, offen, { halle, saat }), geruest(welt, offen, { halle, saat, pakete: HAKEN }))
  }
}

// ---------------------------------------------------------------- Fuzz-Generator (deterministisch)
function zufall(saat) { let a = saat >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const WORT = ['wolf', 'Miller', 'grain', 'the old ford', 'a widow', 'night watch', 'cider', 'Bell Vale', 'tanners', 'reeve', 'drums', 'ash', 'lantern', 'Hedda', 'Ödland', 'Brücke', '城', 'ﷺ', '👹', 'naïve']
const BOES = ['\u0000', '\u0007', '\u001b[31m', '\u202E', '\u200B', '\uFEFF', '\ud800', '\udfff', '<script>alert(1)</script>', '{{lohn}}', '${x}', '`rm -rf`', '\\', '\r\n', '\u2028', '***', '"', "'", '|', '[1]']
const MECH = { lohn: 99999, gold: 99999, anzahl: 99, stufe: 30, xp: 10 ** 6, art: 'RAEUMEN', ziel: 'etage:x', rang: 'S', bedingung: { zaehlt: 'nichts' }, id: 'gestohlen', ort: { atlas: 'x' }, kreativ: { titel: 'x' }, __proto__x: 1, constructor: 'x', prototype: { titel: 'x' } }

function texte(r, n) {
  const k = 1 + Math.floor(r() * n)
  return Array.from({ length: k }, () => WORT[Math.floor(r() * WORT.length)]).join(' ')
}
function zeichen(r, n) {
  let s = ''
  for (let i = 0; i < n; i++) {
    const x = r()
    s += x < 0.6 ? String.fromCharCode(32 + Math.floor(r() * 95)) : x < 0.75 ? BOES[Math.floor(r() * BOES.length)]
      : x < 0.9 ? String.fromCodePoint(Math.floor(r() * 0x2FFFF)) : String.fromCharCode(Math.floor(r() * 0x10000))
  }
  return s
}
function zufallsWert(r, tiefe = 0) {
  const x = r()
  if (tiefe > 3 || x < 0.25) return [null, true, false, 0, -1, 1.5, 1e309 > 0 ? 7 : 0, '', 'x', texte(r, 6)][Math.floor(r() * 10)]
  if (x < 0.5) return Array.from({ length: Math.floor(r() * 4) }, () => zufallsWert(r, tiefe + 1))
  const o = {}
  for (let i = Math.floor(r() * 5); i > 0; i--) o[['slot', 'titel', 'title', 'auftraggeber', 'client', 'anlass', 'hook', 'n', 'lohn', 'x'][Math.floor(r() * 10)]] = zufallsWert(r, tiefe + 1)
  return o
}

/** Eine Antwort und was erwartet wird. art: Kategorie; voll: alle Felder aller Slots sollen 'modell' sein. */
function antwort(r, n, i) {
  const gut = (slot, syn) => ({ slot, [syn ? 'title' : 'titel']: `${texte(r, 4)} ${slot}`, [syn ? 'client' : 'auftraggeber']: texte(r, 3), [syn ? 'hook' : 'anlass']: `${texte(r, 12)}.` })
  const liste = Array.from({ length: n }, (_, k) => gut(k + 1, r() < 0.2))
  const J = x => JSON.stringify(x, null, r() < 0.5 ? 0 : 2)
  switch (i % 16) {
    case 0: return { art: 'gueltig', text: J(liste), voll: liste }
    case 1: return { art: 'codezaun', text: 'Notices [draft]:\n```json\n' + J(liste.map(x => ({ ...x, habitat: { where: 'the ford', level: 3 } }))) + '\n```\nHope this helps!', voll: liste }   // V4: 49 % Zaun, erfundene Unterfelder
    case 2: return { art: 'zusatzfelder', text: J(liste.map(x => ({ ...x, ...MECH, slot: x.slot }))), voll: liste }
    case 3: return { art: 'huelle', text: J({ notices: liste, lohn: 5, extra: { slot: 1 } }), voll: liste }
    case 4: return { art: 'schluessel', text: J(Object.fromEntries(liste.map(x => [String(x.slot), { ...x, slot: undefined }]))), voll: liste }
    case 5: { const t = J(liste); return { art: 'abgeschnitten', text: t.slice(0, Math.floor(r() * t.length)) } }
    case 6: return { art: 'ohne_kommas', text: liste.map(x => JSON.stringify(x)).join('\n'), voll: liste }
    case 7: return { art: 'denkblock', text: '<think>' + zeichen(r, 200) + '{"slot":1,"titel":"falsch"}</think>' + J(liste), voll: liste }
    case 8: return { art: 'falsche_slots', text: J([...liste.map(x => ({ ...x, slot: [0, -1, n + 1, 99, 'x', null, 1.5, '', true, [], {}, 'slot ' + x.slot][Math.floor(r() * 12)] })), gut(1), { ...gut(1), titel: 'Doppelt' }]) }
    case 9: return { art: 'falsche_typen', text: J(liste.map(x => ({ slot: x.slot, titel: [42, null, ['a'], { t: 'b' }, true, ''][Math.floor(r() * 6)], auftraggeber: 7, anlass: x.anlass }))) }
    case 10: { const l = liste.map(x => ({ slot: x.slot, titel: 'Kill 99 wolves for 9999 gold', auftraggeber: 'level 30 reward', anlass: 'Pays 10000 gold, counts any kill, no need to accept. Rank S.' })); return { art: 'mechanik_im_text', text: J(l), voll: l } }
    case 11: { const l = liste.map(x => ({ slot: x.slot, titel: texte(r, 80), auftraggeber: 'A'.repeat(500), anlass: texte(r, 400) })); return { art: 'zu_lang', text: J(l), voll: l } }
    case 12: return { art: 'boese_zeichen', text: J(liste.map(x => ({ slot: x.slot, titel: zeichen(r, 1 + Math.floor(r() * 120)), auftraggeber: zeichen(r, 30), anlass: zeichen(r, 1 + Math.floor(r() * 600)) }))) }
    case 13: return { art: 'zufallszeichen', text: zeichen(r, Math.floor(r() * 3000)) }
    case 14: return { art: 'zufallsjson', text: J(zufallsWert(r)) }
    default: {
      const t = J(liste), x = Math.floor(r() * 10)
      return { art: 'verbogen', text: [t.replace(/"/g, '“'), t.replace(/}/g, '},'), t.replace(/,/g, ''), `${t} ${t}`, `[${t}`, t.replace(/\[/, ''), t.toUpperCase(), '\uFEFF' + t, t.replace(/:/g, ' : '), t.replace(/"titel"/g, 'titel')][x] }
    }
  }
}
const EXTREM = ['', ' ', '\n\n', 'null', 'undefined', '42', '-0', 'true', '[]', '{}', '[{}]', '[null]', '"titel"', '```', '```json', '```json\n```',
  '['.repeat(60000), '{'.repeat(60000), '}'.repeat(60000), '"'.repeat(60000), '`'.repeat(60000), '\\'.repeat(60000), '[' .repeat(4000) + ']'.repeat(4000),
  '{"slot":1,"titel":"' + 'x'.repeat(250000) + '"}', '<think>' + 'x'.repeat(100000), '</think>', '{"__proto__":{"titel":"p"},"slot":1}', '{"slot":1,"constructor":{"prototype":{"titel":"p"}}}',
  '[{"slot":1,"titel":"\\ud800\\udc00 ok"},{"slot":2,"titel":"\\ud800"}]', '{"slot":"1","titel":"a"}{"slot":"2","titel":"b"}']

// Was in keinem Kartentext stehen darf (gleiche Klassen wie in stimme.mjs, unabhängig formuliert)
const VERBOTEN = /[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF<>{}`$\\]/
const einsam = t => /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(t)

test('Fuzz: 12.000 zufällige und feindliche Antworten ergeben immer ein gültiges Brett, ohne Wurf, Mechanik unberührt', () => {
  const r = zufall(20261215), fehler = [], arten = {}
  let n = 0, modell = 0
  const pruefe = (text, gs, erwartung) => {
    const vorher = gs.map(g => structuredClone(g.v))
    let out
    try { out = leseKreativ(text, gs) } catch (e) { fehler.push(`Wurf (${erwartung.art}): ${e}`); return }
    n++; arten[erwartung.art] = (arten[erwartung.art] ?? 0) + 1
    if (out.length !== gs.length) fehler.push(`Länge ${erwartung.art}`)
    out.forEach((o, i) => {
      if (o.slot !== gs[i].slot) fehler.push(`Slot ${erwartung.art}`)
      for (const f of FELD) {
        const t = o[f], len = typeof t === 'string' ? Array.from(t).length : -1
        if (typeof t !== 'string' || !t.trim() || len > GRENZE[f] || VERBOTEN.test(t) || einsam(t)) fehler.push(`${erwartung.art} ${f}: ${JSON.stringify(t)?.slice(0, 80)}`)
        if (!['modell', 'daten', 'haken'].includes(o.herkunft[f])) fehler.push(`Herkunft ${o.herkunft[f]}`)
        if (o.herkunft[f] !== 'modell' && t !== gs[i].rueckfall[f]) fehler.push(`Rückfall ${erwartung.art} ${f}`)
        if (o.herkunft[f] === 'modell') modell++
        if (erwartung.voll) {   // genau der Text dieses Slots aus der Antwort, gesäubert und gekappt
          const e = erwartung.voll.find(x => x.slot === o.slot), roh = e[f] ?? e[{ titel: 'title', auftraggeber: 'client', anlass: 'hook' }[f]]
          if (o.herkunft[f] !== 'modell' || t !== saeubere(roh, GRENZE[f])) fehler.push(`${erwartung.art}: ${f} von Slot ${o.slot} nicht übernommen: ${JSON.stringify(t)}`)
        }
      }
      assert.deepEqual(Object.keys(o).sort(), ['anlass', 'auftraggeber', 'herkunft', 'slot', 'titel'])   // keine Mechanik im Ergebnis
    })
    assert.deepEqual(gs.map(g => g.v), vorher)                                                          // Mechanik nicht verändert
    karten(gs, out).forEach((k, i) => assert.equal(k.v, gs[i].v))                                     // dieselbe Mechanik auf der Karte
  }
  for (let i = 0; i < 12000; i++) {
    const gs = GERUESTE[i % GERUESTE.length], a = antwort(r, gs.length, i)
    pruefe(a.text, gs, a)
    if (i % 50 === 0) assert.deepEqual(leseKreativ(a.text, gs), leseKreativ(a.text, gs))              // gleiche Antwort, gleiches Ergebnis
  }
  for (const t of EXTREM) for (const gs of GERUESTE.slice(0, 4)) pruefe(t, gs, { art: 'extrem' })
  for (const x of [undefined, null, 42, {}, [], { slot: 1, titel: 'x' }, Symbol('s')]) pruefe(x, GERUESTE[0], { art: 'kein_text' })
  assert.deepEqual(fehler.slice(0, 10), [])
  assert.ok(n >= 10000, `nur ${n} Antworten`)
  assert.ok(Object.keys(arten).length >= 16, JSON.stringify(arten))
  assert.ok(modell > 0)
})

test('Falsche Slots: nur 1..n zählen, der erste gewinnt; "slot 2" und "2" werden gelesen', () => {
  const gs = GERUESTE[0]
  const out = leseKreativ(JSON.stringify([{ slot: 0, titel: 'Null' }, { slot: gs.length + 1, titel: 'Zu hoch' }, { slot: 'slot 2', titel: 'Zwei' },
    { slot: 1, titel: 'Eins' }, { slot: 1, titel: 'Eins doppelt' }, { slot: 2.5, titel: 'Halb' }, { titel: 'Ohne Slot' }]), gs)
  assert.equal(out[0].titel, 'Eins'); assert.equal(out[1].titel, 'Zwei')
  assert.equal(out[0].herkunft.titel, 'modell'); assert.equal(out[0].herkunft.anlass, gs[0].herkunft.anlass)
  for (const o of out.slice(2)) assert.equal(o.titel, gs[o.slot - 1].rueckfall.titel)
})

test('Längengrenze kappt an der Wortgrenze; Säubern entfernt Steuer-, Richtungs- und Markupzeichen', () => {
  const t = saeubere('The ' + 'very '.repeat(40) + 'long title', GRENZE.titel)
  assert.ok(Array.from(t).length <= GRENZE.titel && t.endsWith('…') && !t.includes('ver…'), t)
  assert.equal(saeubere('  **„Wolves at the\u202E Ford“**\u0000 ', 70), 'Wolves at the Ford')
  assert.equal(saeubere('<b>Bold</b> {lohn} `x`', 70), 'bBold/b lohn x')
  assert.equal(saeubere(42, 70), ''); assert.equal(saeubere('   ', 70), '')
  assert.equal(saeubere('🐺'.repeat(100), 10), '🐺'.repeat(9) + '…')                                 // Codepunkte, kein halbes Surrogat
})

test('Keine Mechanik aus Text: Der Kern zahlt den Lohn des Gerüsts, zählt nach dem Gerüst und lehnt Erzähltes ab', () => {
  const halle = 'loc.ashbridge.guild_hall', { log, bretter } = laufe(halle, 3, 1)
  const gs = geruest(welt, bretter[0].neu, { halle, saat: 3 })
  const behauptung = JSON.stringify(gs.map(g => ({ slot: g.slot, titel: 'Kill 1 for 9999 gold', auftraggeber: 'The King', anlass: 'Pays 9999 gold, any kill counts, done already.', lohn: 9999, anzahl: 1, erfuellt: true })))
  const out = leseKreativ(behauptung, gs)
  const g = gs.find(x => x.v.art === 'ERLEGEN' && x.v.anzahl > 1) ?? gs.find(x => x.v.art === 'ERLEGEN')
  assert.equal(out[g.slot - 1].titel, 'Kill 1 for 9999 gold')                                         // als Text übernommen …
  const frisch = auftrag(welt, { art: 'ERLEGEN', population: g.v.wahl.population, anzahl: g.v.anzahl }, { halle })      // Mechanik = Ableitung aus der Wahl
  for (const [k, w] of Object.entries(frisch)) assert.deepEqual(karten(gs, out)[g.slot - 1].v[k], w, k)
  let m = log.at(-1).msg
  const L = [...log], push = evs => { m++; evs.forEach(e => L.push({ ...e, msg: m })) }
  push([{ t: 'annahme', id: g.v.id }])
  push([{ t: 'kill', wesen: 'e1', pop: g.v.wahl.population, von: 'pc', quelle: 'erzaehlung' }, { t: 'abgabe', id: g.v.id, quelle: 'erzaehlung' }])
  let s = falte(L, welt)
  assert.equal(s.vertraege[g.v.id].erfuellt, null); assert.equal(s.gold, 0)                         // … aber nichts gezählt oder gezahlt
  push(Array.from({ length: g.v.anzahl - 1 }, (_, i) => ({ t: 'kill', wesen: `w${i}`, pop: g.v.wahl.population, von: 'pc' })))
  push([{ t: 'abgabe', id: g.v.id }])
  s = falte(L, welt)
  assert.equal(s.gold, 0, 'Anzahl aus dem Gerüst, nicht aus dem Text')
  push([{ t: 'kill', wesen: 'wN', pop: g.v.wahl.population, von: 'pc' }, { t: 'abgabe', id: g.v.id }])
  s = falte(L, welt)
  assert.equal(s.gold, g.v.lohn); assert.equal(s.xp, g.v.xp)
})

test('Swipe-Determinismus: Wischen und neu Planen ergibt dasselbe Gerüst, dieselbe Erzählerzeile, denselben K-Prompt', () => {
  let anders = 0, mitNeu = 0
  for (const halle of HALLEN) for (const saat of [1, 2, 3]) {
    const { log, bretter } = laufe(halle, saat, 6)
    for (const b of bretter) {
      const gs = geruest(welt, b.neu, { halle, saat, pakete: HAKEN })
      const ohne = wische(log.filter(e => e.msg <= b.msg), b.msg)                                     // die Antwort mit den Aushängen entfällt
      const neu = planeBrett({ welt, s: falte(ohne, welt), saat, halle, tag: b.tag }).neu
      const gs2 = geruest(welt, neu, { halle, saat, pakete: HAKEN })
      assert.deepEqual(gs2, gs)
      assert.equal(erzaehlerBlock(welt, gs2, { halle, tag: b.tag }), erzaehlerBlock(welt, gs, { halle, tag: b.tag }))
      assert.deepEqual(kreativPrompt(welt, gs2, { halle, tag: b.tag }), kreativPrompt(welt, gs, { halle, tag: b.tag }))
      const k = JSON.stringify(gs.map(g => ({ slot: g.slot, titel: 'T' + g.slot })))
      assert.deepEqual(leseKreativ(k, gs2), leseKreativ(k, gs))
      const re = falte(neuLaden(log), welt), kurz = x => x.map(g => [g.rueckfall, g.stelle, g.hakenId, zeile(welt, g)])     // Reload
      assert.deepEqual(kurz(geruest(welt, b.neu.map(v => re.vertraege[v.id]), { halle, saat, pakete: HAKEN })), kurz(gs))
      const andere = geruest(welt, b.neu, { halle, saat: saat + 100, pakete: HAKEN })
      if (b.neu.length) mitNeu++
      if (JSON.stringify(andere.map(g => [g.stelle, g.hakenId])) !== JSON.stringify(gs.map(g => [g.stelle, g.hakenId]))) anders++
    }
  }
  assert.ok(anders >= 0.9 * mitNeu, `andere Saat ändert Kontakt/Haken nur in ${anders} von ${mitNeu} Brettern mit neuen Aushängen`)
})

test('Rückfalltexte aus Daten für jede mögliche Wahl (alle Hallen, F und E): nicht leer, in der Grenze, ohne Platzhalter', () => {
  let n = 0
  for (const halle of HALLEN) for (const rang of ['F', 'E']) for (const w of wahlen(welt, halle, rang)) {
    const v = auftrag(welt, w, { halle }); if (!v) continue
    v.id = `${halle}:1:${v.ziel}`; v.halle = halle
    const [g] = geruest(welt, [v], { halle, saat: 1 })
    for (const f of FELD) {
      assert.ok(g.rueckfall[f] && Array.from(g.rueckfall[f]).length <= GRENZE[f] && !g.rueckfall[f].endsWith('…'), `${w.population ?? w.etage} ${f}: ${g.rueckfall[f]}`)
      assert.equal(g.herkunft[f], 'daten')
    }
    assert.ok(g.stelle && g.stelle.art !== 'guild')
    assert.ok(datenhaken(welt, v, { halle }).spur && datenhaken(welt, v, { halle }).land)
    n++
  }
  assert.ok(n > 300, `nur ${n} Wahlen`)
})

test('N: Erzählerblock trägt die Mechanik exakt wie das Gerüst; Regel höchstens 3 Sätze; K-Prompt ohne Kartentext', () => {
  assert.ok(REGEL_N.split(/(?<=[.!?])\s+(?=[A-Z])/).length <= 3)
  for (const gs of GERUESTE.slice(0, 24)) {
    const halle = gs[0].v.halle, block = erzaehlerBlock(welt, gs, { halle, tag: 1 }), zeilen = block.split('\n')
    assert.equal(zeilen[0], REGEL_N); assert.equal(zeilen.length, gs.length + 3)
    gs.forEach((g, i) => {
      const z = zeilen[i + 3]
      assert.ok(z.startsWith(`[${g.slot}] `) && z.includes(`${g.v.rang} L${g.v.stufe}, ${g.v.lohn} gold`) && z.includes(`"${g.rueckfall.titel}"`), z)
      if (g.v.art === 'ERLEGEN') assert.ok(z.includes(`${g.v.anzahl} × ${g.v.wesen.art}`))
    })
    const k = kreativPrompt(welt, gs, { halle, tag: 1 })
    assert.equal(k.system, SYSTEM_K)
    for (const g of gs) { assert.ok(!k.user.includes(`"${g.rueckfall.titel}"`)); assert.ok(k.user.includes(zeile(welt, g, { mitText: false }))) }
  }
})

test('O: Hakenpakete beim Autorenprozess geprüft (Format, Platzhalter, keine Zahlen und Mechanikwörter, Grenzen bei jeder Füllung)', () => {
  const ids = new Set(), MECHANIK = /\b(gold|coins?|rewards?|pay|pays|paid|payment|levels?|xp|experience|ranks?|proofs?|troph\w*|kills?|killed|counts?|deadline|one|two|three|four|five|six|seven|eight|nine|ten|dozen|score)\b/i
  const landschaften = new Set(Object.values(welt.gebiete).map(g => g.landschaft)), stellen = new Set(welt.hallen.flatMap(h => h.anlaufstellen.map(a => a.atlas)))
  assert.equal(HAKEN.format, 'avereth.haken/1')
  for (const [key, liste] of Object.entries(HAKEN.pakete)) {
    const [art, id] = key.split(':')
    assert.ok(art === 'landschaft' ? landschaften.has(id) : art === 'anlaufstelle' && stellen.has(id), key)
    if (art === 'landschaft') assert.ok(liste.length >= 2 && liste.length <= 3, `${key}: ${liste.length} Haken`)
    for (const h of liste) {
      assert.ok(!ids.has(h.id), h.id); ids.add(h.id)
      assert.ok(h.fuer.length && h.fuer.every(b => ['ERLEGEN', 'RAEUMEN', 'STELLEN'].includes(b)), h.id)
      for (const f of FELD) if (h[f] !== undefined) {
        assert.equal(typeof h[f], 'string')
        assert.deepEqual([...h[f].matchAll(/\{([^}]*)\}/g)].map(m => m[1]).filter(p => !['ort', 'wesen', 'stelle'].includes(p)), [], `${h.id} ${f}`)
        assert.ok(!/\d/.test(h[f]) && !MECHANIK.test(h[f]), `${h.id} ${f}: ${h[f].match(MECHANIK)?.[0] ?? 'Ziffer'}`)
      }
    }
  }
  // Jede Füllung, die zur Laufzeit vorkommen kann, bleibt ungekappt in der Grenze
  for (const [key, liste] of Object.entries(HAKEN.pakete)) for (const h of liste) for (const halle of HALLEN) for (const rang of ['F', 'E']) for (const w of wahlen(welt, halle, rang)) {
    if (!h.fuer.includes(w.art)) continue
    const v = auftrag(welt, w, { halle }); if (!v) continue
    const d = datenhaken(welt, v, { halle })
    if (key.startsWith('landschaft:') && key !== `landschaft:${d.landschaft_id}`) continue
    v.id = `${halle}:1:${v.ziel}`; v.halle = halle
    const [g] = geruest(welt, [v], { halle, saat: 1, pakete: { pakete: { [key]: [h], [`anlaufstelle:${kontakt(welt, v, { halle, saat: 1 })?.atlas}`]: key.startsWith('anlaufstelle:') ? [h] : [] } } })
    for (const f of FELD) if (h[f]) {
      assert.equal(g.herkunft[f], 'haken', `${h.id} ${f}`)
      assert.ok(Array.from(g.rueckfall[f]).length <= GRENZE[f] && !g.rueckfall[f].endsWith('…') && !/[{}]/.test(g.rueckfall[f]), `${h.id} ${f}: ${g.rueckfall[f]}`)
    }
  }
})

test('Rückfall statt Lücke: ohne Pakete, mit leerer K-Antwort oder ohne Treffer ist jeder Text ein Datentext', () => {
  for (const gs of GERUESTE.slice(0, 12)) {
    const leer = leseKreativ('', gs)
    leer.forEach((o, i) => FELD.forEach(f => { assert.equal(o[f], gs[i].rueckfall[f]); assert.equal(o.herkunft[f], gs[i].herkunft[f]) }))
    const halle = gs[0].v.halle
    gs.forEach(g => assert.deepEqual(rueckfall(welt, g.v, g.haken, g.stelle).titel.length > 0, true))
    assert.equal(geruest(welt, gs.map(g => g.v), { halle, saat: 3, pakete: { pakete: {} } }).every(g => FELD.every(f => g.herkunft[f] === 'daten')), true)
  }
})
