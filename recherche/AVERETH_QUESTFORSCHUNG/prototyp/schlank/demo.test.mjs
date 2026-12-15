// Demo-Bausteine (schlank/demo.mjs, verein/E9_DEMO.md): Einbettung des Abenteuerplatzes für die Seite, Ableitung der
// Abenteuerkarte und Ereignisprobe gegen den echten Kern. Läuft mit und ohne Checkout von Produkt .295. node --test schlank/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as A from './abenteuerplatz.mjs'
import { falte, brett } from './kern.mjs'
import { planeBrett } from './brett.mjs'
import { planeBrett1b, falte1b } from './brett1b.mjs'
import * as D from './demo.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt295.json', import.meta.url)))
const vor = await A.vorbereiten({ welt })
// Was die Seite bekommt: JSON hin und zurück wie beim Einbetten in die HTML-Datei
const seite = D.ausEinbettung(JSON.parse(JSON.stringify(D.einbettung(vor, welt))))

/** Log der Tage 1..n wie in der Seite (Stufe 1a mit planeBrett, 1b mit planeBrett1b). */
function lauf(halle, saat, n, { rang = 'F', stufe = '1a', wechsel = welt.regeln.wechsel.wert, v = vor } = {}) {
  const log = []
  let msg = 0
  const push = evs => { msg++; evs.forEach(e => log.push({ ...e, msg })) }
  for (let tag = 1; tag <= n; tag++) {
    push([{ t: 'zeit', tag }])
    if (stufe === '1b') {
      const z = falte1b(log, welt)
      push(planeBrett1b({ welt, s: z.s, buch: z.buch, saat, halle, tag, rang, stufe, vor: v, wechsel }).ereignisse)
    } else push(planeBrett({ welt, s: falte(log, welt), saat, halle, tag, rang, wechsel }).ereignisse)
  }
  return log
}
const offen = (log, halle) => brett(falte(log, welt), halle).offen

// ---------------------------------------------------------------- Einbettung
test('Einbettung: Die Seite plant mit dem eingebetteten Auszug dasselbe 1b-Brett wie Node mit Bibliothek und Atlas', () => {
  let abenteuer = 0
  for (const h of welt.hallen) for (const rang of ['F', 'E']) for (const [saat, wechsel] of [[7, 'tagesbrett'], [3, 'rollierend']]) {
    const a = lauf(h.id, saat, 12, { rang, stufe: '1b', wechsel }), b = lauf(h.id, saat, 12, { rang, stufe: '1b', wechsel, v: seite })
    assert.deepEqual(b, a, `${h.name} ${rang} Saat ${saat} ${wechsel}`)
    abenteuer += a.filter(e => e.t === 'abenteuer.aushang').length
  }
  assert.ok(abenteuer > 0, 'mindestens ein Abenteuer hängt')
})

test('Einbettung: Atlas nur als Auszug, Verträge nur für Module mit einem Weg in Stufe 1b; fehlt ein Vertrag, gibt es einen klaren Fehler', () => {
  const e = D.einbettung(vor, welt)
  const mit = e.bib.filter(x => x.vertraege).map(x => x.meta.id).sort()
  const erlaubt = vor.bib.filter(m => A.erlaubteWege(vor.analysen[m.meta.id], '1b').length).map(m => m.meta.id).sort()
  assert.deepEqual(mit, erlaubt)
  assert.equal(e.bib.length, vor.bib.length)
  if (vor.atlas) {
    assert.ok(e.atlas.length > 0 && e.atlas.length < vor.atlas.zeilen.size, 'Auszug, nicht der ganze Atlas')
    for (const z of e.atlas) assert.equal(z.length, 4)
  } else assert.equal(e.atlas, null)
  const ohne = seite.bib.find(m => !e.bib.find(x => x.meta.id === m.meta.id).vertraege)
  assert.throws(() => ohne.vertrag(), /nicht eingebettet/)
  const m = seite.bib.find(x => x.meta.id === mit[0])
  const v1 = m.vertrag(m.meta.fassungen?.[0]); v1.schritte = []
  assert.notDeepEqual(m.vertrag(m.meta.fassungen?.[0]).schritte, [], 'jeder Aufruf liefert eine frische Kopie')
})

// ---------------------------------------------------------------- Abenteuerkarte
test('Abenteuerkarte: Ableitung nennt Ort, Ziel, Bausteine, Lohn und Stufe ab; Modul und Rahmen sagen, was das Modell schreibt', () => {
  const gesehen = new Set()
  for (const h of welt.hallen) for (const saat of [7, 2]) {
    const log = lauf(h.id, saat, 10, { stufe: '1b' })
    for (const a of Object.values(falte1b(log, welt).buch.eintraege)) {
      const d = D.abenteuerAbleitung(welt, seite, a)
      const feld = Object.fromEntries(d.zeilen.map(z => [z.feld, z]))
      for (const f of ['Herkunft', 'Minimalvertrag', 'Ort', 'Ziel und Schritte', 'Questlevel', 'Lohn', 'Stufe ab', 'Dauer']) assert.ok(feld[f]?.wert && feld[f].quelle, `${a.id}: ${f}`)
      assert.equal(d.wege.length, a.wege.length, 'je erlaubtem Weg eine Zeile')
      for (const w of d.wege) { assert.ok(w.bausteine.length); assert.ok(['1a', '1b'].includes(w.stufe), `${a.id} ${w.id}: nur Wege bis Stufe 1b`); assert.ok(w.gold > 0) }
      assert.equal(d.stufeAb, d.wege.map(w => w.stufe).sort()[0], 'Stufe ab = niedrigste Stufe eines erlaubten Wegs')
      assert.equal(d.modell.length, 2)
      assert.match(d.modell.join(' '), /Erzähler/)
      assert.match(d.modell.join(' '), a.herkunft === 'modul' ? /Autor/ : /setzt die Engine/)
      if (a.herkunft !== 'modul') assert.deepEqual(Object.keys(JSON.parse(feld.Minimalvertrag.wert)).sort(), ['ort', 'rahmen', 'ziel'])
      gesehen.add(a.herkunft)
    }
  }
  assert.ok(gesehen.has('modul'), 'ein Modul gesehen')
})

// ---------------------------------------------------------------- Ereignisprobe
const ASH = 'loc.ashbridge.guild_hall'
const tag1 = (halle = ASH, rang = 'F', saat = 7) => { const log = lauf(halle, saat, 1, { rang }); return { log, offen: offen(log, halle) } }
const texte = r => r.zeilen.map(z => z.ergebnis.join('; '))

test('Probe Jagd: Kill vor der Annahme zählt nicht, die richtige Familie zählt, fremde nicht, Erzählung wirkt nicht, Abgabe zahlt einmal, Neu laden gleich', () => {
  const { log, offen: o } = tag1()
  const v = o.find(x => x.art === 'ERLEGEN' && x.anzahl === 1)
  const vorher = JSON.stringify(log)
  const r = D.probe(welt, log, v, ['kill', 'annahme', 'kill', 'kill_fremd', 'erzaehlt', 'abgabe', 'abgabe', 'neu_laden'], { halle: ASH })
  const t = texte(r)
  assert.match(t[0], /zählt nicht: kein aktiver Vertrag/)
  assert.match(t[1], /Status: aktiv/)
  assert.match(t[2], /zählt: 1\/1; erfüllt/)
  assert.match(t[3], /zählt nicht: andere_familie/)
  assert.match(t[4], /abgelehnt: erzaehlt .*keine Wirkung/)
  assert.equal(r.zeilen[4].gold, 0)
  assert.match(t[5], new RegExp(`gezahlt: ${v.lohn} Gold, ${v.xp} XP`))
  assert.match(t[6], /abgelehnt: nicht_aktiv.*nichts gezahlt/)
  assert.equal(r.zeilen[6].gold, v.lohn, 'genau einmal gezahlt')
  assert.match(t[7], /denselben Zustand ✓/)
  assert.equal(r.s.zahlungen.length, 1)
  assert.equal(JSON.stringify(log), vorher, 'die Probe ändert das Basislog nicht')
  // Gegenprüfung E9: Ein Kill nach der Abgabe zählt nicht und nennt den Status, nicht „erst nach der Annahme“
  const spaet = texte(D.probe(welt, log, v, ['annahme', 'kill', 'abgabe', 'kill'], { halle: ASH }))[3]
  assert.match(spaet, /zählt nicht: kein aktiver Vertrag \(Status erledigt\)/)
})

test('Probe Jagd in allen Hallen, Rang F und E: Anzahl Kills erfüllt, Abgabe zahlt genau den Kartenlohn einmal', () => {
  let n = 0
  for (const h of welt.hallen) for (const rang of ['F', 'E']) {
    const { log, offen: o } = tag1(h.id, rang)
    for (const v of o.filter(x => x.art === 'ERLEGEN')) {
      const r = D.probe(welt, log, v, ['annahme', ...Array(v.anzahl).fill('kill'), 'erzaehlt', 'abgabe', 'abgabe'], { halle: h.id })
      assert.equal(r.s.vertraege[v.id].status, 'erledigt', `${h.name} ${rang} ${v.id}`)
      assert.equal(r.s.gold, v.lohn); assert.equal(r.s.xp, v.xp); assert.equal(r.s.zahlungen.length, 1)
      n++
    }
  }
  assert.ok(n >= 20, `${n} Jagden geprüft`)
})

test('Probe Räumung: Fremdräumung vor der Annahme nimmt den Aushang ab; nach der Annahme bleibt er aktiv und gilt ab Instanz 2', () => {
  const { log, offen: o } = tag1()
  const v = o.find(x => x.art === 'RAEUMEN')
  const vor1 = D.probe(welt, log, v, ['fremdraeumung', 'annahme', 'erzaehlt'], { halle: ASH })
  assert.match(texte(vor1)[0], /Etage geräumt, Gutschrift: Kompanie; Aushang abgenommen: geraeumt_kompanie/)
  assert.equal(vor1.zeilen[0].status, 'abgenommen')
  assert.match(texte(vor1)[1], /abgelehnt: geraeumt_kompanie/)
  assert.ok(!brett(vor1.s, ASH).offen.some(x => x.id === v.id), 'nicht mehr am Brett')
  const nach = D.probe(welt, log, v, ['annahme', 'fremdraeumung', 'raeumen', 'abgabe'], { halle: ASH })
  assert.equal(nach.zeilen[1].status, 'aktiv')
  assert.match(nach.zeilen[1].stand, /gilt ab Instanz 2/)
  assert.match(texte(nach)[2], /kein Ereignis: alle Plätze/)
  assert.match(texte(nach)[3], /abgelehnt: nicht_erfuellt.*nichts gezahlt/)
  const selbst = D.probe(welt, log, v, ['annahme', 'raeumen', 'abgabe'], { halle: ASH })
  assert.match(texte(selbst)[1], /Gutschrift: er.*erfüllt/)
  assert.equal(selbst.s.gold, v.lohn)
})

test('Probe Stellung (STELLEN-Etage): fremder Kopf nimmt den Aushang ab; eigener Kopf nach der Annahme erfüllt und zahlt', () => {
  let geprueft = 0
  for (const h of welt.hallen) for (const rang of ['F', 'E']) {
    const { log, offen: o } = tag1(h.id, rang)
    const v = o.find(x => x.art === 'STELLEN')
    if (!v) continue
    const fremd = D.probe(welt, log, v, ['kopf_fremd', 'annahme'], { halle: h.id })
    assert.match(texte(fremd)[0], /Aushang abgenommen: kopf_kompanie/)
    assert.match(texte(fremd)[1], /abgelehnt: kopf_kompanie/)
    const selbst = D.probe(welt, log, v, ['annahme', 'kopf', 'erzaehlt', 'abgabe', 'abgabe'], { halle: h.id })
    assert.match(texte(selbst)[1], /erfüllt/)
    assert.match(texte(selbst)[2], /abgelehnt: erzaehlt/)
    assert.equal(selbst.s.gold, v.lohn); assert.equal(selbst.s.zahlungen.length, 1)
    // Gegenprüfung E9: fremder Kopf nach der Annahme steht im Ergebnis (nicht „keine Änderung“), die Abgabe zahlt nicht
    const danach = D.probe(welt, log, v, ['annahme', 'kopf_fremd', 'abgabe'], { halle: h.id })
    assert.match(texte(danach)[1], /^Kopf gelöst: Kompanie$/)
    assert.match(danach.zeilen[1].stand, /gilt ab Instanz 2/)
    assert.match(texte(danach)[2], /abgelehnt: nicht_erfuellt/)
    geprueft++
  }
  assert.ok(geprueft >= 1)
})

test('Probe Abenteuer: Erzählung wird abgelehnt, Annahme und Abgabe über einen erlaubten Weg erledigen einmal, Neu laden gleich', () => {
  const halle = 'loc.glassmere.guild_hall', log = lauf(halle, 7, 1, { stufe: '1b' })
  const a = A.haengt(falte1b(log, welt).buch, halle, 1)[0]
  assert.ok(a, 'Glassmere Tag 1 Saat 7: ein Abenteuer hängt')
  assert.equal(D.artVon(a), 'ABENTEUER')
  const r = D.probe(welt, log, a, ['erzaehlt', 'annahme', 'erzaehlt', 'abgabe', 'abgabe', 'neu_laden'], { halle })
  const t = texte(r)
  assert.match(t[0], /abgelehnt: erzaehlt.*keine Wirkung/)
  assert.match(t[1], /Status: aktiv/)
  assert.match(t[2], /abgelehnt: erzaehlt/)
  assert.match(t[3], new RegExp(`Status: erledigt \\(Weg ${a.wege[0].id}\\); Lohn laut Weg: ${a.wege[0].gold} Gold`))
  assert.match(t[4], /abgelehnt: nicht_aktiv/)
  assert.match(t[5], /denselben Zustand ✓/)
  assert.deepEqual(r.zeilen.map(z => z.status), ['gelistet', 'aktiv', 'aktiv', 'erledigt', 'erledigt', 'erledigt'])
})

test('Probe: jede Art hat Knöpfe mit Beschriftung und genau einen Annahmesatz; Ablehnungsgründe sind übersetzt', () => {
  const { offen: o } = tag1()
  for (const art of ['ERLEGEN', 'RAEUMEN', 'STELLEN', 'ABENTEUER']) {
    assert.ok(D.PROBE[art].includes('annahme') && D.PROBE[art].includes('erzaehlt') && D.PROBE[art].includes('abgabe') && D.PROBE[art].includes('neu_laden'), art)
    assert.match(D.PROBE_HINWEIS[art], /^Annahme: [^\n]+\.$/, `${art}: ein Satz`)
  }
  for (const v of o) for (const s of D.PROBE[v.art]) assert.notEqual(D.probeName(welt, v, s), s, `${v.art} ${s}`)
  assert.equal(D.grund('erzaehlt'), 'erzaehlt (eine Erzählung zählt nie, nur Engine-Ereignisse)')
})
