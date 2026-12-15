// Messoptionen von statistik1b.mjs (verein/E10_NACHMESSUNG.md): Radius je Rang, Rahmenarten ausschließen, Baustein verschieben.
// Ohne Optionen bleibt alles wie vorher. Kleine Läufe als Kindprozess (6 Hallen × 1 Saat × 6 Tage, je etwa 0,6 s). node --test schlank/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const SKRIPT = fileURLToPath(new URL('./statistik1b.mjs', import.meta.url))
const KLEIN = ['--saaten', '1', '--tage', '6', '--nur', 'lauf']
const starte = (...opt) => spawnSync(process.execPath, [SKRIPT, ...KLEIN, ...opt], { encoding: 'utf8' })
/** Teil 4: je „Rang Stufe“ die Zellen ohne Laufzeitspalte. Kopfzeile, Verteilung und Gründe je Zeile. */
function lies(r) {
  assert.equal(r.status, 0, r.stderr)
  const zeilen = r.stdout.split('\n'), rows = {}, vert = {}, frei = {}
  for (const z of zeilen) {
    const m = z.match(/^\| ([FE]) \| (1a|1b|2|3) \|/)
    if (m) rows[`${m[1]} ${m[2]}`] = z.split('|').slice(3, -2).map(x => x.trim())
    const v = z.match(/^- ([FE]) (1a|1b|2|3): Größe /)
    if (v) vert[`${v[1]} ${v[2]}`] = z
    const f = z.match(/^- ([FE]) (1b|2|3): .*Rahmen frei: (.*) · Abenteuer erledigt/)
    if (f) frei[`${f[1]} ${f[2]}`] = f[3]
  }
  return { kopf: zeilen[0], rows, vert, frei }
}
const SPALTE = { bretter: 0, mitAbenteuer: 1, nichtKampf: 2, aushaenge: 3, herkunft: 4, wdh: 5, verschieden: 6, groesse: 7 }
const standard = lies(starte())
const OHNE_ATLAS = standard.kopf.includes('Atlas FEHLT') ? 'kein Checkout von Produkt .295 (A295): ohne Atlas andere Rahmenorte, Vergleichszahlen gelten nur mit Atlas' : false

// Stand vor E10 (statistik1b.mjs vom 15.12.2026, welt295 c7958ede, mit Atlas), gleicher Aufruf: node schlank/statistik1b.mjs --saaten 1 --tage 6 --nur lauf
const VORHER = {
  'F 1a': '36 | 0 % | 0 % | 0 | – | – | 0.0 | 5.00 (5–5) | 100 % | 0 % | 0',
  'F 1b': '36 | 100 % | 36 % | 36 | Rahmen kopfgeld 39 %, Rahmen bergung 36 %, Rahmen einstieg 19 %, Modul 6 % | 6 % | 5.7 | 5.00 (5–5) | 100 % | 0 % | 0',
  'F 2': '36 | 100 % | 42 % | 36 | Rahmen kopfgeld 28 %, Rahmen einstieg 28 %, Rahmen bergung 22 %, Rahmen geleit 19 %, Modul 3 % | 3 % | 5.8 | 5.00 (5–5) | 100 % | 0 % | 0',
  'F 3': '36 | 100 % | 42 % | 36 | Rahmen kopfgeld 28 %, Rahmen einstieg 28 %, Rahmen bergung 22 %, Rahmen geleit 19 %, Modul 3 % | 3 % | 5.8 | 5.00 (5–5) | 100 % | 0 % | 0',
  'E 1a': '36 | 0 % | 0 % | 0 | – | – | 0.0 | 1.61 (0–4) | 0 % | 0 % | 0',
  'E 1b': '36 | 39 % | 14 % | 14 | Rahmen kopfgeld 64 %, Rahmen bergung 36 % | 21 % | 1.8 | 1.61 (0–4) | 0 % | 0 % | 0',
  'E 2': '36 | 42 % | 33 % | 15 | Rahmen geleit 47 %, Rahmen bergung 33 %, Rahmen kopfgeld 20 % | 27 % | 1.8 | 1.61 (0–4) | 0 % | 0 % | 0',
  'E 3': '36 | 42 % | 33 % | 15 | Rahmen geleit 47 %, Rahmen bergung 33 %, Rahmen kopfgeld 20 % | 27 % | 1.8 | 1.61 (0–4) | 0 % | 0 % | 0'
}

test('Standard unverändert: ohne Optionen dieselben Zahlen wie vor E10, Radius F 2 / E 2, Optionen wie A.STANDARD', { skip: OHNE_ATLAS }, () => {
  assert.match(standard.kopf, /Optionen \{"fassung":"stufe4","personZiel":false,"umhaengen":false\} · Wechsel tagesbrett · Radius F 2 \/ E 2 ·/)
  assert.deepEqual(Object.keys(standard.rows), Object.keys(VORHER))
  for (const [k, z] of Object.entries(VORHER)) assert.equal(standard.rows[k].join(' | '), z, k)
})

test('Radius: --radius-f 2 --radius-e 2 (Datenwerte) ändert nichts', () => {
  const r = lies(starte('--radius-f', '2', '--radius-e', '2'))
  assert.equal(r.kopf, standard.kopf)
  assert.deepEqual(r.rows, standard.rows)
  assert.deepEqual(r.vert, standard.vert)
})

test('Radius: --radius-e 4 ändert nur Rang E (Planer, Rahmen und Räumungsprüfung lesen denselben Wert), 0 Verstöße', () => {
  const r = lies(starte('--radius-e', '4'))
  assert.match(r.kopf, /Radius F 2 \/ E 4 ·/)
  for (const k of ['F 1a', 'F 1b', 'F 2', 'F 3']) assert.deepEqual(r.rows[k], standard.rows[k], k)
  const groesse = (x, k) => Number.parseFloat(x.rows[k][SPALTE.groesse])
  assert.ok(groesse(r, 'E 1a') >= 4 && groesse(r, 'E 1a') > groesse(standard, 'E 1a'), `E 1a ${groesse(r, 'E 1a')}`)
  assert.equal(r.rows['E 1b'][SPALTE.mitAbenteuer], '100 %')
  for (const z of Object.values(r.rows)) assert.equal(z.at(-1), '0', 'Verstöße')
})

test('Rahmenarten: --ohne bergung nimmt die Bergung aus Auswahl und Zählung; streng hat F 1b dann kein Angebot ohne Kampf', () => {
  const r = lies(starte('--ohne', 'bergung'))
  assert.match(r.kopf, /"rahmen":\["kopfgeld","einstieg","geleit"\]/)
  for (const [k, z] of Object.entries(r.rows)) assert.ok(!z[SPALTE.herkunft].includes('bergung'), k)
  for (const [k, f] of Object.entries(r.frei)) assert.ok(!f.includes('bergung'), k)
  for (const k of ['F 1a', 'E 1a']) assert.deepEqual(r.rows[k], standard.rows[k], k)        // 1a hat keinen Abenteuerplatz
  assert.equal(r.rows['F 1b'][SPALTE.nichtKampf], '0 %')                                          // kein 1b-Modul hat einen Weg ohne Kampf
  assert.equal(r.rows['F 1b'][SPALTE.mitAbenteuer], '100 %')
})

test('Baustein: --baustein BRINGEN_SACHE=4 sperrt auch Modulwege mit BRINGEN-Sache (Planerwahl: pegel_spill_house „beleg“)', { skip: OHNE_ATLAS }, () => {
  const lauf = (...opt) => lies(spawnSync(process.execPath, [SKRIPT, '--saaten', '2', '--tage', '10', '--nur', 'lauf', '--ohne', 'bergung', '--fassung', 'planer', ...opt], { encoding: 'utf8' }))
  const offen = lauf(), gesperrt = lauf('--baustein', 'BRINGEN_SACHE=4')
  assert.match(gesperrt.kopf, /"override":\{"BRINGEN_SACHE":"4"\}/)
  assert.match(offen.vert['F 1b'], /ohne Kampf aus Modul [1-9]/)                     // ohne Sperre: Modulweg ohne Kampf über BRINGEN-Sache
  assert.equal(gesperrt.rows['F 1b'][SPALTE.nichtKampf], '0 %')                       // mit Sperre: kein Angebot ohne Kampf in F 1b
  assert.match(gesperrt.vert['F 1b'], /ohne Kampf aus –$/)
  assert.equal(gesperrt.rows['F 1b'][SPALTE.mitAbenteuer], '100 %')
})

test('Verteilung je Brett: Summe = Bretter; Rang F hat mit P3 immer 5 Aushänge, in 1b genau ein Abenteuer', () => {
  for (const [k, z] of Object.entries(standard.vert)) {
    const n = Number(standard.rows[k][SPALTE.bretter])
    const [groesse, abenteuer] = z.split(' | ').map(t => [...t.matchAll(/(\d+): (\d+) \(/g)].reduce((a, m) => a + Number(m[2]), 0))
    assert.equal(groesse, n, `${k} Größe`); assert.equal(abenteuer, n, `${k} Abenteuer`)
  }
  for (const k of ['F 1a', 'F 1b', 'F 2']) assert.match(standard.vert[k], /^- F \S+: Größe 5: 36 \(100 %\) \| Abenteuer je Brett [01]: 36 \(100 %\)/, k)
  assert.match(standard.vert['F 1b'], /Abenteuer je Brett 1: 36 \(100 %\)/)
})

test('Fehleingaben brechen mit Code 2 ab, ohne zu messen', () => {
  for (const [opt, text] of [[['--ohne', 'bergnug'], /unbekannte Rahmenart bergnug/], [['--radius-e', '7'], /Ring 0–4/], [['--radius-f', 'x'], /Ring 0–4/],
    [['--baustein', 'FOO=2'], /kein Baustein/], [['--baustein', 'BRINGEN_SACHE=9'], /kein Baustein/]]) {
    const r = starte(...opt)
    assert.equal(r.status, 2, opt.join(' ')); assert.match(r.stderr, text); assert.equal(r.stdout, '')
  }
})
