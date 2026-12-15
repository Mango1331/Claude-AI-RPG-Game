import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, ansicht } from '../kern/kern.mjs'
import { meta, vertrag } from './glocke_vigil.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const H = meta.halle, FELD = 'vale.vigil-field', KREUZ = 'vale.grey-cross', DUSK = 'ort.vale-09c.dusk-bell', Q = 'q.glocke_vigil'
const start = (f = 'glocke') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(f) }, { t: 'annahme', id: 'glocke_vigil' }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege.glocke_vigil) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const zerschlage = (von = 'pc') => [1, 2, 3].map(i => ({ t: 'ende', id: `${Q}.gerippe${i}`, wie: 'getoetet', von }))
const heim = (c, x = {}) => spielzug(c, [{ t: 'reise', nach: H }, { t: 'abgabe', id: 'glocke_vigil', ...x }])
const atlasName = o => o.anker ? welt.siedlungen.find(s => s.id === o.anker)?.anker.find(a => a.name === o.name)?.name
  : [...welt.orte, ...welt.gebiete, ...welt.siedlungen, ...welt.dungeons].find(x => x.id === o.id)?.name
// Gewaltfreier Ursachenweg der Fassung „glocke“: Feld, Grey Cross, Glocke erbitten oder kaufen, zurück ins Joch.
const glockeZurueck = c => {
  spielzug(c, [{ t: 'reise', nach: FELD }]); spielzug(c, [{ t: 'reise', nach: KREUZ }])
  spielzug(c, [{ t: 'gibt', id: `${Q}.glocke`, an: 'pc' }, { t: 'reise', nach: FELD }, { t: 'gibt', id: `${Q}.glocke`, an: FELD }])
}

test('Atlas: Vigil Field, Grey Cross, Dusk Bell und Halle stimmen mit welt.json; Stufe passt zum Gefahrgrad; XP und Gold nach Formel', () => {
  for (const o of meta.orte) assert.equal(atlasName(o), o.name, o.id)
  assert.equal(welt.orte.find(x => x.id === FELD).zeile, 'Knappenlager am Waldrand')
  assert.equal(welt.orte.find(x => x.id === KREUZ).zeile, 'Pilger geben die Last weiter')
  assert.equal(welt.siedlungen.find(x => x.id === H).halle, true)
  const g = welt.gebiete.find(x => x.id === meta.gebiet); assert.equal(g.name, 'Bell Vale'); assert.equal(g.gefahr, 2)
  assert.ok(meta.stufe >= 4 && meta.stufe <= 7, 'Gefahr 2 → Fenster [1,3]/[4,7]')
  assert.ok(welt.monster.some(m => m.id === 'skeleton'))
  for (const f of meta.fassungen) {
    const v = vertrag(f)
    for (const w of v.wege) { assert.equal(w.xp, Math.round(6 * 15 * 2) * 5); assert.ok(w.gold >= 90 && w.gold <= 180) }
    assert.equal(v.teil.xp, 450); assert.equal(v.teil.gold, v.wege[0].gold / 2)
  }
})

test('Hauptweg (Fassung Glocke, gewaltfrei): Glocke vom Pilger erbeten und ins Joch gehängt → 170 G / 900 XP, kein Gerippe angerührt', () => {
  const c = start(); glockeZurueck(c); heim(c)
  const s = falten(c); assert.equal(s.gold, 170); assert.equal(s.xp, 900); assert.equal(s.vertraege.glocke_vigil.ergebnis.stufe, 'ursache')
  assert.equal(s.dinge[`${Q}.glocke`].halter, FELD, 'die Glocke bleibt im Joch, nicht am Schalter')
  for (const i of [1, 2, 3]) assert.equal(s.wesen[`${Q}.gerippe${i}`].ende, null)
})

test('Fassung Knappe: Ring aus der Mulde, zum Dusk Bell, Bruder Anselm übergeben → 170 G', () => {
  const c = start('knappe'); spielzug(c, [{ t: 'reise', nach: FELD }])
  assert.equal(falten(c).dinge[`${Q}.ring`].halter, FELD)
  spielzug(c, [{ t: 'gibt', id: `${Q}.ring`, an: 'pc' }, { t: 'reise', nach: DUSK }])
  spielzug(c, [{ t: 'gibt', id: `${Q}.ring`, an: `${Q}.anselm` }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 170); assert.equal(s.xp, 900); assert.equal(s.dinge[`${Q}.ring`].halter, `${Q}.anselm`)
})

test('Fassung Magier: Corvin ergibt sich, die Knochenpfeife geht an den Schalter → 170 G', () => {
  const c = start('magier'); spielzug(c, [{ t: 'reise', nach: FELD }])
  spielzug(c, [{ t: 'ende', id: `${Q}.corvin`, wie: 'ergeben', von: 'pc' }, { t: 'gibt', id: `${Q}.pfeife`, an: 'pc' }]); heim(c)
  const s = falten(c); assert.equal(s.gold, 170); assert.equal(s.dinge[`${Q}.pfeife`].halter, 'gilde')
})

test('Teilstufe: nur die Gerippe zerschlagen → ohne Wunsch „nicht bereit“, auf Wunsch 85 G / 450 XP', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FELD }, ...zerschlage()]); heim(c)
  assert.ok(abgelehnt(c).includes('nicht_bereit'), 'die Ursache ist noch erreichbar, also zahlt die Teilstufe nur auf Wunsch')
  spielzug(c, [{ t: 'abgabe', id: 'glocke_vigil', teil: true }])
  const s = falten(c); assert.equal(s.gold, 85); assert.equal(s.xp, 450); assert.equal(s.vertraege.glocke_vigil.ergebnis.stufe, 'teil')
})

test('Fassungen: jede Ursache zeigt sich über Auftritt und Ort; über Swipe und Reload bleibt sie dieselbe', () => {
  const sicht = c => { const s = falten(c); return ansicht(s, s.vertraege.glocke_vigil).schritte.map(x => x.id) }
  const a = start('glocke'); spielzug(a, [{ t: 'reise', nach: FELD }])
  assert.deepEqual(sicht(a), ['feld', 'kreuz', 'ursache', 'g1', 'g2', 'g3'])
  assert.equal(falten(a).wesen[`${Q}.wido`], undefined, 'der Pilger erscheint erst am Grey Cross')
  spielzug(a, [{ t: 'reise', nach: KREUZ }]); antwort(a, [], 'A'); wische(a, [{ t: 'behauptung', text: 'Am Kreuz ist niemand.' }], 'B')
  assert.equal(falten(neuLaden(a)).dinge[`${Q}.glocke`].halter, `${Q}.wido`)
  const b = start('knappe'); spielzug(b, [{ t: 'reise', nach: KREUZ }])
  assert.equal(Object.keys(falten(b).wesen).length, 0, 'in der Knappenfassung ist am Grey Cross nichts')
  spielzug(b, [{ t: 'reise', nach: FELD }]); assert.deepEqual(sicht(b), ['feld', 'kapelle', 'ursache', 'g1', 'g2', 'g3'])
  const m = start('magier'); spielzug(m, [{ t: 'reise', nach: FELD }])
  assert.equal(falten(m).wesen[`${Q}.corvin`].vorlage, 'hedge_mage'); assert.deepEqual(sicht(m), ['feld', 'ursache', 'g1', 'g2', 'g3'])
  assert.deepEqual(vertrag('glocke'), vertrag('glocke'))
})

test('Fehler: Pilger erschlagen (Tabu) → Ursachenweg verbaut, auch mit Glocke im Joch; die Gerippe zahlen die Teilstufe', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FELD }, { t: 'reise', nach: KREUZ }])
  spielzug(c, [{ t: 'ende', id: `${Q}.wido`, wie: 'getoetet', von: 'pc' }, { t: 'gibt', id: `${Q}.glocke`, an: 'pc' },
    { t: 'reise', nach: FELD }, { t: 'gibt', id: `${Q}.glocke`, an: FELD }])
  let e = eva(c); assert.equal(e.schritte.ursache.erfuellt, true); assert.equal(e.verbaut.ursache, true); assert.equal(e.bereit, false)
  spielzug(c, zerschlage()); e = eva(c); assert.equal(e.unmoeglich, true); assert.equal(e.teil.id, 'teil')
  heim(c); assert.equal(falten(c).gold, 85)
})

test('Fehler: Ersatzglocke vom Red Nails bindet nicht; verkaufte und zurückgekaufte echte Glocke bindet (ENT-440)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FELD }, { t: 'reise', nach: KREUZ }, { t: 'gibt', id: `${Q}.glocke`, an: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'gibt', id: `${Q}.glocke`, an: 'haendler.alderwatch.pear-weight' },
    { t: 'ding', id: 'kauf.glocke', name: 'neue Bronzeglocke vom Red Nails', halter: 'pc' }])
  spielzug(c, [{ t: 'reise', nach: FELD }, { t: 'gibt', id: 'kauf.glocke', an: FELD }])
  assert.equal(eva(c).schritte.ursache.erfuellt, false)
  assert.match(eva(c).schritte.ursache.warum, /pear-weight/)
  spielzug(c, [{ t: 'reise', nach: H }, { t: 'gibt', id: `${Q}.glocke`, an: 'pc' }, { t: 'reise', nach: FELD }, { t: 'gibt', id: `${Q}.glocke`, an: FELD }])
  heim(c); assert.equal(falten(c).gold, 170)
})

test('Fehler: erzählte Ruhe, erzählte zweite Glocke und erzähltes viertes Gerippe binden nicht', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: FELD }])
  antwort(c, [{ t: 'behauptung', text: 'Die Gerippe sinken zurück ins Gras, die Nacht ist still.' },
              { t: 'ding', id: `${Q}.glocke`, name: 'Glocke der Knappenwache', halter: 'pc' },
              { t: 'wesen', id: `${Q}.gerippe4`, name: 'Knappengerippe' }])
  heim(c)
  const s = falten(c); assert.equal(s.gold, 0)
  assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.ok(abgelehnt(c).includes('reservierte_identitaet')); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  assert.equal(s.dinge[`${Q}.glocke`], undefined)
})

test('Fehler: Swipe nach dem Auftritt und Reload ändern nichts; Edit vor dem Auftritt nimmt ihn zurück, Wiederkommen erzeugt dieselben IDs', () => {
  const c = start('knappe'); const i = spielzug(c, [{ t: 'reise', nach: FELD }])
  antwort(c, [], 'A'); wische(c, [{ t: 'behauptung', text: 'Die Mulde ist leer, kein Ring.' }], 'B')
  assert.equal(falten(neuLaden(c)).dinge[`${Q}.ring`].halter, FELD)
  bearbeite(c, i, [{ t: 'reise', nach: 'vale.the-low-press' }]); assert.equal(falten(c).wesen[`${Q}.gerippe1`], undefined)
  spielzug(c, [{ t: 'reise', nach: FELD }]); assert.equal(falten(c).wesen[`${Q}.gerippe3`].stufe, 6)
})

test('Fehler: Corvin erschlagen statt gestellt → Weg verbaut (Tabu); Fremde zerschlagen ein Gerippe → Teilstufe unmöglich', () => {
  const c = start('magier'); spielzug(c, [{ t: 'reise', nach: FELD }])
  spielzug(c, [{ t: 'ende', id: `${Q}.corvin`, wie: 'getoetet', von: 'pc' }, { t: 'gibt', id: `${Q}.pfeife`, an: 'pc' },
    { t: 'ende', id: `${Q}.gerippe1`, wie: 'getoetet', von: 'fremd' }])
  const e = eva(c); assert.equal(e.verbaut.ursache, true); assert.equal(e.schritte.g1.unmoeglich, true); assert.equal(e.unmoeglich, true)
  heim(c); const s = falten(c); assert.equal(s.gold, 0); assert.equal(ansicht(s, s.vertraege.glocke_vigil).siegel, 'UNERFÜLLBAR')
})

test('Fehler: Abgabe auf dem Feld statt in der Halle wird abgelehnt; doppelte Abgabe zahlt einmal', () => {
  const c = start(); glockeZurueck(c); spielzug(c, [{ t: 'abgabe', id: 'glocke_vigil' }])
  assert.ok(abgelehnt(c).includes('keine_halle')); assert.equal(falten(c).gold, 0)
  heim(c); spielzug(c, [{ t: 'abgabe', id: 'glocke_vigil' }])
  const s = falten(c); assert.equal(s.gold, 170); assert.equal(s.auszahlungen, 1); assert.ok(abgelehnt(c).includes('nicht_aktiv'))
})
