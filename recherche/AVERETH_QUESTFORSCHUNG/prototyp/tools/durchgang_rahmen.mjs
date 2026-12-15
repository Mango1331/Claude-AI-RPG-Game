// Durchgang eines Engine-Rahmens (Stufe 1b) durch den Kern v2.2 · nur lesend, keine Modell- und keine Netzaufrufe.
//
// Zweck: Bericht 04 §10.6. Zwei Rahmen aus den Beispielbrettern in 04 §10.2 laufen Zug für Zug durch den Kern v2.2
// (proto/kern/kern.mjs), der hier Prüfstand ist, nicht Produktcode:
//   A · Bergung bei Marl Watch (Ashbridge)     {rahmen:'bergung',  ort:'dusk.marl-watch', ziel:'dusk-04a#river boar'}
//   B · Kopfgeld river boar bei Plover Reach (Blackgate), mit den Ausgängen erlegt, vertrieben und „vertrieben, dann erlegt“
// Der Vertrag kommt aus rahmenVertrag (proto/schlank/abenteuerplatz.mjs), wie im Test schlank/abenteuerplatz.test.mjs:210.
// Die Fälle B1–B4 laufen zusätzlich gegen die Variante e2 (Patch e2_zustand_pc_eng aus verein/audit/varianten.mjs) in einer
// temporären Kopie von kern.mjs; proto/ bleibt unverändert.
//
// Aufruf:  cd <Arbeitsordner>/proto && node ../e11/durchgang_rahmen.mjs
// Ausgabe: Markdown-Tabellen auf stdout.
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve, join } from 'node:path'
import { tmpdir } from 'node:os'

// Arbeitsordner: Skript in e11/, Prototyp in proto/. Als Kopie in prototyp/tools/ ist der Prototyp der Ordner darüber.
const HIER = dirname(fileURLToPath(import.meta.url))
const PROTO = existsSync(resolve(HIER, '../proto/kern/kern.mjs')) ? resolve(HIER, '../proto') : resolve(HIER, '..')
const A = await import(pathToFileURL(resolve(PROTO, 'schlank/abenteuerplatz.mjs')))
const K = await import(pathToFileURL(resolve(PROTO, 'kern/kern.mjs')))

// Variante e2 (E3 §3.1): Tötet Alaric ein Wesen, zählt immer diese Tötung; sonst der erste Ausgang. Exakte Ersetzung wie varianten.mjs.
const AUSGANG_ALT = `const ausgangVon = b => !b.ende ? (b.tot ? { wie: 'getoetet', von: b.tot.von ?? 'fremd', pos: b.tot.pos } : null)
  : b.ende.von === 'pc' && NACH_WORT[b.ende.wie] && b.tot?.von === 'pc' ? { wie: 'getoetet', von: 'pc', pos: b.tot.pos, wortbruch: true, nach: b.ende.wie } : b.ende`
const AUSGANG_E2 = `const ausgangVon = b => b.tot?.von === 'pc' ? { wie: 'getoetet', von: 'pc', pos: b.tot.pos } : b.ende ?? (b.tot ? { wie: 'getoetet', von: b.tot.von ?? 'fremd', pos: b.tot.pos } : null)`
const quelle = readFileSync(resolve(PROTO, 'kern/kern.mjs'), 'utf8')
if (quelle.split(AUSGANG_ALT).length !== 2) throw new Error('e2-Patch passt nicht genau einmal')
const tmp = mkdtempSync(join(tmpdir(), 'kern_e2_'))                    // Kopie nur für diesen Lauf (kern.mjs hat keine Importe)
writeFileSync(resolve(tmp, 'kern.mjs'), quelle.replace(AUSGANG_ALT, AUSGANG_E2))
const K2 = await import(pathToFileURL(resolve(tmp, 'kern.mjs')))
rmSync(tmp, { recursive: true, force: true })

const welt = JSON.parse(readFileSync(resolve(PROTO, 'data/welt295.json'), 'utf8'))
const atlas = await A.ladeAtlas()
if (!atlas) { console.error(`kein Checkout von Produkt .295 unter ${A.A295}`); process.exit(2) }

// ---------------------------------------------------------------- Hilfen
const MECH = s => ({ gold: s.gold, xp: s.xp, hier: s.hier, gefolge: [...s.gefolge],
  wesen: Object.fromEntries(Object.entries(s.wesen).map(([k, b]) => [k, { lebt: b.lebt, ende: b.ende, tot: b.tot, ort: b.ort ?? null, quelle: b.quelle }])),
  dinge: Object.fromEntries(Object.entries(s.dinge).map(([k, d]) => [k, d.halter])),
  vertraege: Object.fromEntries(Object.entries(s.vertraege).map(([k, q]) => [k, { status: q.status, ergebnis: q.ergebnis ?? null, auftritte: Object.keys(q.auftritte) }])) })
const hashVon = s => createHash('sha256').update(JSON.stringify(MECH(s))).digest('hex').slice(0, 8)
const karte = (KK, s, id) => {
  const a = KK.ansicht(s, s.vertraege[id])
  const n = x => a.schritte.filter(x).length
  const bereit = a.wege.find(w => w.bereit)
  return `${a.siegel} · ${n(x => x.erfuellt)} ✓ · ${n(x => !x.erfuellt && !x.unmoeglich)} ○ · ${n(x => x.unmoeglich)} ✗${bereit ? ` · bereit: „${bereit.name}“` : ''}`
}
const kurz = id => String(id).replace(/^q\.[^.]+\.[^.]+\.[^.]+\./, 'q.….')

/** Ein Durchgang: Zeilen nacheinander; jede Zeile ändert den Chat und meldet, was die Engine tat. */
function durchgang(KK, vertrag, H, zeilen) {
  const c = KK.chat({ hier: H, hallen: [H] })
  const out = []
  let vorher = KK.falten(c)
  for (const z of zeilen) {
    const nAbg = vorher.abgelehnt.length, nWes = Object.keys(vorher.wesen).length, nDing = Object.keys(vorher.dinge).length
    const gold0 = vorher.gold, xp0 = vorher.xp
    let cc = c
    if (z.wer === 'Spieler') KK.spielzug(c, z.ev(vertrag))
    else if (z.wer === 'Erzähler') KK.antwort(c, z.ev(vertrag))
    else if (z.wer === 'Swipe') KK.wische(c, z.ev(vertrag))
    else if (z.wer === 'Reload') { cc = KK.neuLaden(c); c.msgs = cc.msgs }
    const s = KK.falten(c)
    const neu = s.abgelehnt.slice(nAbg).map(x => `abgelehnt: ${x.t} → ${x.warum}`)
    const auftr = Object.entries(s.wesen).slice(nWes).map(([k, b]) => `Wesen ${kurz(k)} (${b.name}) bei ${b.ort}`)
      .concat(Object.entries(s.dinge).slice(nDing).map(([k, d]) => `Ding ${kurz(k)} bei ${d.halter}`))
    const buch = []
    if (s.gold !== gold0 || s.xp !== xp0) buch.push(`+${s.gold - gold0} G, +${s.xp - xp0} XP`)
    out.push({ wer: z.wer, eingabe: z.text, engine: [...(auftr.length ? [`Bühne: ${auftr.join('; ')}`] : []), ...neu, ...buch, ...(z.zusatz ? [z.zusatz(s)] : [])].join(' · ') || '–',
      karte: karte(KK, s, vertrag.id), gold: `${s.gold} G · ${s.xp} XP`, hash: hashVon(s), status: s.vertraege[vertrag.id].status })
    vorher = s
  }
  return out
}
const tabelle = (titel, zeilen) => [`#### ${titel}`, '', '| # | Wer | Eingabe | Engine | Karte danach | Konto | Zustand |', '|---|---|---|---|---|---|---|',
  ...zeilen.map((z, i) => `| ${i + 1} | ${z.wer} | ${z.eingabe} | ${z.engine} | ${z.karte} | ${z.gold} | \`${z.hash}\` |`), ''].join('\n')

// ---------------------------------------------------------------- A · Bergung bei Marl Watch (Ashbridge)
const HA = 'loc.ashbridge.guild_hall'
const kA = A.rahmenKandidaten(welt, atlas, HA, 'F')
const miniA = kA.bergung.find(x => x.ort === 'dusk.marl-watch' && x.ziel === 'dusk-04a#river boar')
if (!miniA) throw new Error('Bergung Marl Watch nicht unter den Kandidaten')
const vA = { ...A.rahmenVertrag(welt, atlas, miniA, { id: 'bergung.ashbridge.1', halle: HA, rang: 'F' }), aushang: undefined }
const qA = `q.${vA.id}`
const ortA = vA.schritte[0].ort
const zA = [
  { wer: 'Spieler', text: 'Aushang „Bergung bei Marl Watch“ annehmen', ev: v => [{ t: 'aushang', v }, { t: 'annahme', id: v.id }] },
  { wer: 'Spieler', text: 'Abgabe sofort versuchen', ev: v => [{ t: 'abgabe', id: v.id }] },
  { wer: 'Spieler', text: `Reise nach Marl Watch (${ortA}): ERREICHEN rastet ein`, ev: () => [{ t: 'reise', nach: ortA }] },
  { wer: 'Erzähler', text: '*„Du findest die Kiste und bringst sie heim. Auftrag erledigt.“* (Behauptung, erzählte Übergabe, erzählte Heimreise, erzählte Figur mit Vertrags-ID)',
    ev: v => [{ t: 'behauptung', text: 'Auftrag erledigt' }, { t: 'gibt', id: `${qA}.fund`, an: 'pc' }, { t: 'reise', nach: HA }, { t: 'wesen', id: `${qA}.waechter`, name: 'zweiter Keiler' }, { t: 'abgabe', id: v.id }],
    zusatz: s => `Behauptung nur protokolliert (${s.behauptungen.length}); erzählte Reise nur Anzeige, Standort bleibt ${s.hier}` },
  { wer: 'Swipe', text: '*„Ein Keiler wühlt am Turm; die Kiste liegt unter Schutt.“* (andere Lesart)', ev: () => [{ t: 'reise', nach: 'dusk.marl-watch' }] },
  { wer: 'Reload', text: 'Chat neu geladen', ev: () => [] },
  { wer: 'Spieler', text: 'Weg und zurück (Bühne je Eintrag gemerkt)', ev: () => [{ t: 'reise', nach: HA }, { t: 'reise', nach: ortA }],
    zusatz: s => `Fundstücke: ${Object.keys(s.dinge).length}, Wächter: ${Object.keys(s.wesen).filter(k => k.endsWith('.waechter')).length}` },
  { wer: 'Spieler', text: 'Fundstück nehmen, ohne Kampf (Wächter lebt)', ev: () => [{ t: 'gibt', id: `${qA}.fund`, an: 'pc' }],
    zusatz: s => `Wächter lebt: ${s.wesen[`${qA}.waechter`].lebt}` },
  { wer: 'Spieler', text: 'Abgabe am Fundort versuchen', ev: v => [{ t: 'abgabe', id: v.id }] },
  { wer: 'Spieler', text: 'Reise zur Gildenhalle Ashbridge, Abgabe', ev: v => [{ t: 'reise', nach: HA }, { t: 'abgabe', id: v.id }],
    zusatz: s => `Fundstück jetzt bei: ${s.dinge[`${qA}.fund`].halter}` },
  { wer: 'Spieler', text: 'Noch einmal abgeben', ev: v => [{ t: 'abgabe', id: v.id }] }
]
const rA = durchgang(K, vA, HA, zA)

// ---------------------------------------------------------------- B · Kopfgeld river boar bei Plover Reach (Blackgate)
const HB = 'loc.blackgate.guild_hall'
const kB = A.rahmenKandidaten(welt, atlas, HB, 'F')
const miniB = kB.kopfgeld.find(x => x.ziel.endsWith('#river boar') && (atlas.zeilen.get(x.ort)?.name ?? x.ort) === 'Plover Reach')
if (!miniB) throw new Error('Kopfgeld river boar bei Plover Reach nicht unter den Kandidaten')
const vB = { ...A.rahmenVertrag(welt, atlas, miniB, { id: 'kopfgeld.blackgate.5', halle: HB, rang: 'F' }), aushang: undefined }
const qB = `q.${vB.id}`
const ortB = vB.schritte[0].ort
const annehmen = { wer: 'Spieler', text: 'Aushang annehmen', ev: v => [{ t: 'aushang', v }, { t: 'annahme', id: v.id }] }
const spur = { wer: 'Spieler', text: `Reise zur Spur bei Plover Reach (${ortB})`, ev: () => [{ t: 'reise', nach: ortB }] }
const heim = { wer: 'Spieler', text: 'Reise zur Gildenhalle Blackgate, Abgabe', ev: v => [{ t: 'reise', nach: HB }, { t: 'abgabe', id: v.id }] }
const B1 = [annehmen,
  { wer: 'Spieler', text: 'Das Tier vor der Spur töten (Ziel-ID schon bekannt)', ev: () => [{ t: 'ende', id: `${qB}.ziel`, wie: 'getoetet', von: 'pc' }] },
  spur,
  { wer: 'Erzähler', text: '*„Der Keiler bricht zusammen. Erledigt.“*', ev: () => [{ t: 'behauptung', text: 'erledigt' }, { t: 'ende', id: `${qB}.ziel`, wie: 'getoetet', von: 'pc' }] },
  { wer: 'Spieler', text: 'Kampf: Engine bucht „getötet“', ev: () => [{ t: 'ende', id: `${qB}.ziel`, wie: 'getoetet', von: 'pc' }] },
  heim]
const B2 = [annehmen, spur,
  { wer: 'Spieler', text: 'Kampf: das Tier flieht (Engine bucht „geflohen“)', ev: () => [{ t: 'ende', id: `${qB}.ziel`, wie: 'geflohen', von: 'pc' }] },
  heim]
const B3 = [annehmen, spur,
  { wer: 'Spieler', text: 'Kampf: das Tier flieht', ev: () => [{ t: 'ende', id: `${qB}.ziel`, wie: 'geflohen', von: 'pc' }] },
  { wer: 'Spieler', text: 'Es kehrt zurück; Alaric tötet es', ev: () => [{ t: 'ende', id: `${qB}.ziel`, wie: 'getoetet', von: 'pc' }] },
  heim]
const B4 = [annehmen, spur,
  { wer: 'Spieler', text: 'Ein Fremder tötet das Tier (Engine bucht Tod durch andere)', ev: () => [{ t: 'stirbt', id: `${qB}.ziel`, von: 'fremd' }] },
  heim]
const rB1 = durchgang(K, vB, HB, B1), rB2 = durchgang(K, vB, HB, B2), rB3 = durchgang(K, vB, HB, B3), rB3e2 = durchgang(K2, vB, HB, B3), rB4 = durchgang(K, vB, HB, B4), rB4e2 = durchgang(K2, vB, HB, B4)

// ---------------------------------------------------------------- Abenteuerbuch des schlanken Prototyps: Abgabe ist ein Platzhalter
const buchV = { id: vA.id, halle: HA, wege: vA.wege.map(w => ({ id: w.id })), karte: vA.karte, aushang: { tag: 1, bisTag: 1 } }
const buch = A.falteBuch([{ t: 'zeit', tag: 1 }, { t: 'abenteuer.aushang', v: buchV }, { t: 'abenteuer.annahme', id: vA.id }, { t: 'abenteuer.abgabe', id: vA.id, weg: 'geborgen' }])

// ---------------------------------------------------------------- Ausgabe
const w = x => x.wege.map(y => `${y.name} ${y.gold} G · ${y.xp} XP`).join('; ')
const gleich = (a, b) => a === b ? 'gleich' : 'VERSCHIEDEN'
console.log(`# Durchgang eines Rahmens (Stufe 1b) im Kern v2.2\n\nBefehl: cd proto && node ../e11/durchgang_rahmen.mjs\n`)
console.log(`Atlas: Checkout von Produkt .295 (A295); Welt: proto/data/welt295.json; Kern: proto/kern/kern.mjs (v2.2), Variante e2 aus verein/audit/varianten.mjs.\n`)
console.log(`A · Vertrag aus {rahmen, ort, ziel} = ${JSON.stringify(vA.minimal)} → Titel „${vA.titel}“, Questlevel ${vA.stufe}, Schritte ${vA.schritte.map(s => `${s.id} (${s.frage})`).join(', ')}, Wege: ${w(vA)}; Bühne nach „${vA.buehne[0].nach}“: ${vA.buehne[0].schafft.map(x => `${x.t} ${kurz(x.id)}`).join(', ')}; karte.nichtKampf = ${vA.karte.nichtKampf}\n`)
console.log(tabelle('A · Bergung bei Marl Watch (Ashbridge)', rA))
console.log(`Swipe gegen Zug davor: ${gleich(rA[4].hash, rA[3].hash)} · Reload gegen Swipe: ${gleich(rA[5].hash, rA[4].hash)} · Erzähler gegen Reise davor: ${gleich(rA[3].hash, rA[2].hash)} · Konto nach doppelter Abgabe gegen Abgabe: ${gleich(rA[10].gold, rA[9].gold)}\n`)
console.log(`B · Vertrag aus ${JSON.stringify(vB.minimal)} → Titel „${vB.titel}“, Questlevel ${vB.stufe}, Wege: ${w(vB)}; Bühne nach „${vB.buehne[0].nach}“: ${vB.buehne[0].schafft.map(x => `${x.t} ${kurz(x.id)}`).join(', ')}\n`)
console.log(tabelle('B1 · Kopfgeld, erlegt', rB1))
console.log(tabelle('B2 · Kopfgeld, vertrieben', rB2))
console.log(tabelle('B3 · Kopfgeld, vertrieben und danach von Alaric getötet · Kern v2.2', rB3))
console.log(tabelle('B3 · dasselbe · Variante e2', rB3e2))
console.log(tabelle('B4 · Kopfgeld, ein Fremder tötet das Tier · Kern v2.2', rB4))
console.log(tabelle('B4 · dasselbe · Variante e2', rB4e2))
const ende = r => `${r.at(-1).status}, ${r.at(-1).karte}, ${r.at(-1).gold}`
console.log('#### Zusammenfassung\n')
console.log('| Fall | Kern v2.2 | Variante e2 |\n|---|---|---|')
console.log(`| A Bergung | ${ende(rA)} | – |`)
console.log(`| B1 erlegt | ${ende(rB1)} | ${ende(durchgang(K2, vB, HB, B1))} |`)
console.log(`| B2 vertrieben | ${ende(rB2)} | ${ende(durchgang(K2, vB, HB, B2))} |`)
console.log(`| B3 vertrieben, dann getötet | ${ende(rB3)} | ${ende(rB3e2)} |`)
console.log(`| B4 Fremder tötet | ${ende(rB4)} | ${ende(rB4e2)} |`)
console.log(`\nAbenteuerbuch des schlanken Prototyps (falteBuch): Annahme und Abgabe „geborgen“ ohne jede Reise → Status ${buch.eintraege[vA.id].status}, abgelehnt: ${buch.abgelehnt.length}. Die Abgabe dort prüft nur, ob der Weg erlaubt ist (Platzhalter, E7 §9).`)
