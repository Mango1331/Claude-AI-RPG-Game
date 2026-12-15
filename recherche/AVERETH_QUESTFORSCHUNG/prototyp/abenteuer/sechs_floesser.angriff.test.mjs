// Red Team „Thornfell und Long Fen“ · Angriffe auf „Sechs Flößer, ein Floß“.
// Jeder Test hält einen Angriff fest. Ohne todo: der Angriff hält (oder ist im Inhalt behoben). Mit todo: Kernbefund.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
import { fassungFuer, modulVertrag, planeBrett, ebenenStart } from '../brett/planer.mjs'
import { ladeBibliothek } from '../brett/simulation.mjs'
import { meta, vertrag, FENSTER } from './sechs_floesser.mjs'

const welt = JSON.parse(readFileSync(new URL('../data/welt.json', import.meta.url)))
const atlas = new Map([...welt.siedlungen, ...welt.orte, ...welt.gebiete, ...welt.dungeons, ...welt.landschaften].map(x => [x.id, x]))
const bib = await ladeBibliothek()
const H = meta.halle, REEDCROSS = 'town.reedcross', HALF_OAR = 'dusk.half-oar', REACH = 'dusk.snappers-reach', INSEL = 'ort.dusk-12b.helle-insel'
const MUTTER = 'q.sechs_floesser.mutter', TAM = 'q.sechs_floesser.tam', ODA = 'q.sechs_floesser.oda', KNOTEN = 'q.sechs_floesser.knoten'
const start = (fassung = 'tam') => { const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v: vertrag(fassung) }, { t: 'annahme', id: meta.id }]); return c }
const eva = c => { const s = falten(c); return auswerten(s, s.vertraege[meta.id]) }
const abgelehnt = c => falten(c).abgelehnt.map(x => x.warum)
const heim = (c, wer = TAM) => spielzug(c, [{ t: 'folgt', id: wer, an: true }, { t: 'reise', nach: REEDCROSS }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
const spaet = { t: 'zeit', minute: FENSTER + 6 * 60 }
const spur = { t: 'reise', nach: HALF_OAR }   // die Reach zählt erst, wenn der Fährmann sie gezeigt hat (Kern v2.2 R26)

test('Angriff Zeitfenster: erzählte Ankunft an der Reach im Fenster rastet weder „leise“ noch die Reach ein und ruft keinen Auftritt (auch nicht vor dem Swipe); erzählte Zeit ist abgelehnt, Zeit lässt sich nicht zurückdrehen; ohne echte Ankunft im Fenster keine Schlafzeile (gehalten; v2.2 R18)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: HALF_OAR }])
  antwort(c, [{ t: 'reise', nach: REACH }, { t: 'zeit', minute: 600 }], 'Noch am Abend stakt er zur Snappers Reach.')
  let e = eva(c); assert.equal(e.schritte.leise.erfuellt, false, 'ein Fenster öffnet nur eine Engine-Reise')
  assert.equal(e.schritte.reach.erfuellt, false, 'v2.2 R18: auch der einfache Ort „Reach“ öffnet sich nicht erzählt (v2.1: Einphasen-Regel)')
  let s = falten(c); assert.equal(s.hier, HALF_OAR, 'die erzählte Reise bewegt die Engine nicht')
  assert.ok(s.log.some(x => x.t === 'reise' && x.erzaehlt && x.nach === REACH), 'für die Anzeige protokolliert')
  assert.equal(s.wesen[TAM], undefined, 'kein Auftritt aus der Antwortphase, auch nicht im nächsten Zug')
  assert.ok(abgelehnt(c).includes('nur_befehlsphase'), 'erzählte Zeit bucht nichts')
  wische(c, [], 'Der Nebel hält ihn am Half Oar.')
  spielzug(c, []); assert.equal(falten(c).wesen[TAM], undefined, 'nichts holt einen Auftritt nach')
  spielzug(c, [spaet, { t: 'reise', nach: REACH }, { t: 'zeit', minute: 600 }])
  s = falten(c)
  assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.leise.unmoeglich, true); assert.equal(s.vertraege[meta.id].gezeigt.leise, undefined)
  assert.ok(abgelehnt(c).includes('zeit_rueckwaerts'))
  heim(c); assert.equal(falten(c).gold, 260)
})

test('Angriff Lohn ohne Tat: Ersatzknoten vom Markt und erzählte Übernahme binden die Teilstufe nicht; der verkaufte und zurückgekaufte echte Knoten schon (gehalten)', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'stirbt', id: TAM }])
  antwort(c, [{ t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'behauptung', text: 'Er löst den Hausknoten vom Gürtel.' }])
  spielzug(c, [{ t: 'ding', id: 'kauf.knoten', name: 'Hausknoten (Marktware)', halter: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  let s = falten(c); assert.equal(s.gold, 0); assert.ok(abgelehnt(c).includes('nur_befehlsphase')); assert.ok(abgelehnt(c).includes('nicht_bereit'))
  assert.equal(s.dinge[KNOTEN].halter, TAM)
  spielzug(c, [{ t: 'reise', nach: REACH }, { t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'reise', nach: H }, { t: 'gibt', id: KNOTEN, an: 'haendler.spearbeck' },
    { t: 'abgabe', id: meta.id }, { t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'abgabe', id: meta.id }])
  s = falten(c); assert.equal(s.gold, 130); assert.equal(s.auszahlungen, 1); assert.equal(s.dinge[KNOTEN].halter, 'gilde')
})

test('Angriff Fremde / Exklusiv: Die Alte Mutter zählt für keine Jagd in Jawgrass; ein zweiter Vertrag auf sie ist gesperrt; Fremde verbauen „leise“ nicht (gehalten)', () => {
  const jagd = fam => ({ id: `jagd_${fam}`, titel: `${fam} in Jawgrass`, halle: H, art: 'jagd', stufe: 8, typ: 'standard',
    schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: fam, gebiet: 'dusk-12b', n: 1, wie: ['getoetet', 'geflohen'] }], wege: [{ id: 'voll', name: 'Erlegt', braucht: ['jagd'], gold: 250, xp: 1200 }] })
  const c = start()
  spielzug(c, [{ t: 'aushang', v: jagd('armored_beast') }, { t: 'aushang', v: jagd('aquatic') }, { t: 'annahme', id: 'jagd_armored_beast' }, { t: 'annahme', id: 'jagd_aquatic' },
    { t: 'aushang', v: { ...vertrag('tam'), id: 'floesser_kopie', exklusiv: [`wesen:${MUTTER}`] } }, { t: 'annahme', id: 'floesser_kopie' },
    spur, { t: 'reise', nach: REACH }, { t: 'ende', id: MUTTER, wie: 'geflohen', von: 'pc' }])
  const s = falten(c)
  assert.equal(auswerten(s, s.vertraege.jagd_armored_beast).schritte.jagd.warum, '0/1'); assert.equal(auswerten(s, s.vertraege.jagd_aquatic).schritte.jagd.warum, '0/1')
  assert.ok(abgelehnt(c).includes(`schon_vergeben:wesen:${MUTTER}`))
  const d = start(); spielzug(d, [spur, { t: 'reise', nach: REACH }, { t: 'ende', id: MUTTER, wie: 'getoetet', von: 'fremd' }]); heim(d)
  assert.equal(falten(d).gold, 320)
})

test('Angriff Unfaire Sackgasse: Tam in Reedcross abgeliefert, folgt weiter und fällt auf dem Weg nach Spearbeck – es zahlt „leise“ 320, nicht die Teilstufe (gehalten; Leben bei der Ankunft)', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'folgt', id: TAM, an: true }, { t: 'reise', nach: REEDCROSS }])
  assert.equal(eva(c).weg?.id, 'leise')
  spielzug(c, [{ t: 'reise', nach: 'dusk-12d' }, { t: 'stirbt', id: TAM }, { t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(c); assert.equal(s.gold, 320); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'leise')
})

test('Angriff Doppelter Lohn: Teilstufe abgegeben, dann Tam doch heim – keine zweite Zahlung; die Wachnacht öffnet nur ein Vollweg, nie die Teilstufe (gehalten)', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id, teil: true }])
  spielzug(c, [{ t: 'reise', nach: REACH }, { t: 'folgt', id: TAM, an: true }, { t: 'reise', nach: REEDCROSS }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  const s = falten(c); assert.equal(s.gold, 130); assert.equal(s.auszahlungen, 1); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'teil')
  const wache = s => { let n = 0; for (let tag = 2; tag <= 6; tag++) for (const saat of ['a', 'b', 'c', 'd']) if (planeBrett({ welt, bib, kampagne: { saat }, halle: H, tag, s }).neu.some(q => q.id === 'wachnacht_white_clutch')) n++; return n }
  assert.equal(wache(s), 0, 'nach der Teilstufe keine Wachnacht')
  const d = start(); spielzug(d, [spur, { t: 'reise', nach: REACH }]); heim(d)
  assert.ok(wache(falten(d)) > 0, 'nach „leise“ erscheint die Wachnacht')
})

test('Angriff Reihenfolge (Fassung oda): ohne die Snappers Reach zahlt kein Weg und keine Teilstufe, auch wer die helle Insel direkt findet (gehalten)', () => {
  const v = vertrag('oda')
  for (const w of [...v.wege, v.teil]) assert.ok(w.braucht.includes('reach') || w.braucht.includes('leise'), `${w.id} führt über die Reach`)
  const c = start('oda'); spielzug(c, [{ t: 'reise', nach: INSEL }]); heim(c, ODA)
  assert.equal(falten(c).gold, 0); assert.ok(abgelehnt(c).includes('nicht_bereit'))
})

test('Angriff Reihenfolge (Fassung oda): Wer die Orts-ID der hellen Insel kennt, findet Oda nicht vor der Spur an der Reach und kann den Leise-Zuschlag nicht nachholen (gehalten; v2.2 R26)', () => {
  const c = start('oda'); spielzug(c, [{ t: 'reise', nach: INSEL }])
  assert.equal(falten(c).wesen[ODA], undefined, 'kein Auftritt an einem Ort, den noch kein Auftritt gezeigt hat')
  heim(c, ODA); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  let s = falten(c); assert.notEqual(s.gold, 320); assert.equal(s.gold, 0)
  assert.equal(auswerten(s, s.vertraege[meta.id]).schritte.insel.erfuellt, false, 'der frühe Inselbesuch rastet nicht nachträglich ein')
  // Ordnung (FORMAT §3): Wer nach der Spur zur Insel zurückkehrt, findet Oda; im Fenster und ohne Kampf zahlt „leise“.
  spielzug(c, [{ t: 'reise', nach: INSEL }]); heim(c, ODA); s = falten(c); assert.equal(s.gold, 320); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'leise')
})

test('Angriff Reihenfolge (verdeckter Ort): Direkt zur Snappers Reach, ohne den Fährmann zu fragen – keine Mutter, kein Tam, nichts rastet ein; nach dem Half Oar zählt erst die nächste Reach (gehalten; v2.2 R25, R26)', () => {
  const c = start(); spielzug(c, [{ t: 'reise', nach: REACH }, { t: 'folgt', id: TAM, an: true }, { t: 'reise', nach: REEDCROSS }])
  let s = falten(c); assert.equal(s.wesen[TAM], undefined); assert.equal(s.wesen[MUTTER], undefined); assert.ok(abgelehnt(c).includes('nicht_da'))
  let e = auswerten(s, s.vertraege[meta.id]); assert.equal(e.schritte.reach.warum, 'noch nicht aufgedeckt'); assert.equal(e.schritte.leise.warum, 'noch nicht aufgedeckt')
  assert.deepEqual(ansicht(s, s.vertraege[meta.id]).schritte.map(x => x.id), ['half_oar'], 'die Karte zeigt nur den Half Oar')
  spielzug(c, [spur]); e = eva(c); assert.equal(e.schritte.reach.erfuellt, false, 'die frühe Reach zählt nicht nachträglich')
  spielzug(c, [{ t: 'reise', nach: REACH }]); s = falten(c); assert.ok(s.wesen[TAM]); assert.ok(s.vertraege[meta.id].gezeigt.leise, 'im Fenster: die Schlafzeile')
  heim(c); assert.equal(falten(c).gold, 320)
})

test('Angriff Anzeige (verdecktes Fenster): Lief das Fenster ab, bevor der Half Oar die Reach zeigt, galt „ungesehen vorbei“ auf der Karte noch als offen. Jetzt ist der Weg verbaut, der verdeckte Schritt meldet neutral „nicht mehr erreichbar“ (behoben in v2.2 R26)', () => {
  const c = start(); spielzug(c, [spaet])
  let s = falten(c); let e = auswerten(s, s.vertraege[meta.id])
  assert.equal(e.verbaut.leise, true); assert.equal(e.schritte.leise.warum, 'nicht mehr erreichbar', 'der Text des verdeckten Schritts bleibt verborgen')
  assert.equal(e.schritte.reach.warum, 'noch nicht aufgedeckt', 'die Reach selbst geht noch')
  const a = ansicht(s, s.vertraege[meta.id])
  assert.equal(a.wege.find(w => w.id === 'leise').verbaut, true); assert.deepEqual(a.schritte.map(x => x.id), ['half_oar'], 'die Karte verrät die Reach nicht')
  assert.equal(a.siegel, 'OFFEN', 'drei Wege gehen noch')
  spielzug(c, [spur, { t: 'reise', nach: REACH }]); heim(c); assert.equal(falten(c).gold, 260)
})

test('Angriff Bühne (Sonst-Auftritt): Ein bedingter Wach-Auftritt nach „reach“ außer „leise“ kam nach einer erzählten Ankunft mitten im Fenster. Jetzt öffnet eine erzählte Ankunft nichts (R18), die Wachzeile ist ein eigener Eintrag (R27) und kommt nur nach dem Fenster (behoben; das Modul führt die Wachzeile)', () => {
  const v = vertrag('tam'); assert.deepEqual(v.buehne.filter(b => b.nach === 'reach').map(b => b.id ?? 'fund'), ['fund', 'wach'])
  // Im Fenster: erst erzählt (nichts), dann echt: Fund- und Schlafzeile, nie die Wachzeile.
  const c = start(); spielzug(c, [spur])
  antwort(c, [{ t: 'reise', nach: REACH }], 'Er stakt zur Snappers Reach.')
  spielzug(c, [{ t: 'reise', nach: REACH }])
  let s = falten(c)
  assert.equal(s.vertraege[meta.id].auftritte.wach, undefined, 'im Fenster keine Wachzeile'); assert.ok(s.vertraege[meta.id].gezeigt.leise)
  assert.ok(s.wesen[TAM], 'der Fund kommt trotzdem (eigener Eintrag)')
  spielzug(c, [spaet, { t: 'reise', nach: REEDCROSS }, { t: 'reise', nach: REACH }])
  assert.equal(falten(c).vertraege[meta.id].auftritte.wach, undefined, 'auch eine spätere Rückkehr nach dem Fenster weckt sie nicht mehr: leise ist erfüllt')
  // Nach dem Fenster: Fund- und Wachzeile, keine Schlafzeile; jede Fassung.
  for (const f of meta.fassungen) {
    const d = start(f); spielzug(d, [spaet, spur, { t: 'reise', nach: REACH }])
    s = falten(d); assert.match(s.vertraege[meta.id].auftritte.wach?.fakt ?? '', /ist wach/, f); assert.equal(s.vertraege[meta.id].gezeigt.leise, undefined)
  }
  // Swipe und Reload ändern nichts; ein Edit der späten Reise nimmt die Wachzeile mit zurück.
  const d = start(); spielzug(d, [spur, spaet]); const i = spielzug(d, [{ t: 'reise', nach: REACH }]); antwort(d, [], 'A')
  wische(d, [{ t: 'behauptung', text: 'Die Mutter schläft noch.' }], 'B'); assert.ok(falten(neuLaden(d)).vertraege[meta.id].auftritte.wach)
  bearbeite(d, i, [{ t: 'reise', nach: REEDCROSS }]); assert.equal(falten(d).vertraege[meta.id].auftritte.wach, undefined)
})

test('Grenze (S2-K5, bewusst nicht umgesetzt): ein Sonst-Auftritt am Half Oar („der Fährmann sagt, sie ist erwacht“), der erst kommt, wenn das Fenster verpasst ist',
  { todo: 'Bewusste Grenze des Kerns v2.2 (Kern-todo „v2.2 Grenze (S2-K5)“): buehne kennt nur wahl/ausser (erfüllte Schritte), keine Bedingung „wenn unmöglich“. Am Half Oar ist „leise“ im Fenster noch offen, also unterdrückt ausser:[\'leise\'] die Zeile dort nicht; gebraucht würde das gedachte Feld erst:{unmoeglich:[…]}. Das Modul braucht es nicht: Die Wachzeile steht an der Reach, wo reach und leise an derselben Engine-Ankunft einrasten (siehe Test davor).' }, () => {
    const v = vertrag('tam')
    v.buehne = [...v.buehne, { id: 'faehrmann_wach', nach: 'half_oar', erst: { unmoeglich: ['leise'] }, fakt: 'Der Fährmann sagt: Die Mutter ist erwacht.', schafft: [] }]
    const c = chat({ hier: H, hallen: [H] }); spielzug(c, [{ t: 'aushang', v }, { t: 'annahme', id: v.id }, spur])
    assert.equal(falten(c).vertraege[v.id].auftritte.faehrmann_wach, undefined, 'im Fenster sagt der Fährmann nichts davon')
    const d = chat({ hier: H, hallen: [H] }); spielzug(d, [{ t: 'aushang', v }, { t: 'annahme', id: v.id }, spaet, spur])
    assert.ok(falten(d).vertraege[v.id].auftritte.faehrmann_wach, 'nach dem Fenster schon')
  })

test('Angriff Kanon: Atlasorte echt, „Eilt“ statt Uhrzeit, Fenster = Aushangdauer und wandert mit dem Aushangtag, Zeit tötet niemanden und macht die Mutter nicht stärker, Fassung stabil (gehalten)', () => {
  for (const o of meta.orte) {
    if (o.quelle === 'atlas') { const a = atlas.get(o.id); assert.ok(a, o.id); assert.ok(o.name.startsWith(a.name), `${o.id}: ${o.name}`) }
    else { const m = /^ort\.([a-z]+-\d+[a-z])\.[a-z0-9-]+$/.exec(o.id); assert.ok(m && atlas.get(m[1]), o.id) }
  }
  assert.equal(atlas.get(REEDCROSS).halle, false); assert.ok(atlas.get(REEDCROSS).anker.some(a => a.name === 'Mooring House')); assert.equal(atlas.get(H).halle, true)
  assert.equal(atlas.get(meta.gebiet).gefahr, 4); assert.ok(meta.stufe >= 8 && meta.stufe <= 14)
  assert.match(meta.aushang, /Eilt\.$/); assert.doesNotMatch(meta.aushang, /\d+\s*(Stunde|Stunden|Tag|Tage)\b|bis (Mitternacht|morgen)|Uhr\b/)
  assert.match(meta.ohneEingreifen, /niemand stirbt deswegen/)
  assert.equal(FENSTER, meta.dauer * 1440, 'das Fenster schließt mit dem Aushang')
  const m = bib.find(x => x.meta.id === meta.id), v1 = modulVertrag(m, { saat: 'x' }, 1), v5 = modulVertrag(m, { saat: 'x' }, 5)
  assert.equal(v5.schritte.find(x => x.id === 'leise').bis - v1.schritte.find(x => x.id === 'leise').bis, 4 * 1440)
  const b = chat({ hier: H, hallen: [H] }); spielzug(b, [{ t: 'aushang', v: { ...vertrag(), aushang: { tag: 1, bisTag: meta.dauer } } }, { t: 'zeit', minute: FENSTER - 1 }])
  assert.equal(brett(falten(b), H).offen.length, 1, 'am letzten Aushangtag hängt er noch')
  spielzug(b, [{ t: 'zeit', minute: FENSTER + 1 }]); assert.deepEqual(brett(falten(b), H).abgenommen.map(x => x.warum), ['abgelaufen'], 'Fenster und Aushang enden zusammen')
  for (const f of meta.fassungen) assert.ok(vertrag(f).buehne.flatMap(x => x.schafft).filter(x => x.rolle === 'gegner').every(x => welt.monster.some(mm => mm.id === x.familie) && !x.vorlage))
  assert.ok(vertrag.length <= 1); assert.equal(meta.kanon.length, 0)
  const gezogen = new Set(Array.from({ length: 64 }, (_, i) => fassungFuer({ saat: `k${i}` }, meta))); assert.deepEqual([...gezogen].sort(), [...meta.fassungen].sort())
  const c = start(); spielzug(c, [{ t: 'zeit', minute: 30 * 1440 }, spur, { t: 'reise', nach: REACH }])
  const s = falten(c); assert.equal(s.wesen[TAM].lebt, true); assert.equal(s.wesen[MUTTER].stufe, 8); assert.equal(s.wesen[MUTTER].ende, null)
  assert.equal(eva(c).unmoeglich, false)
})

test('Angriff Ferne (v2.2 R19, R20): die Mutter aus Reedcross vertreiben, Tam vom Half Oar aus folgen lassen, den Hausknoten des toten Tam in Spearbeck an sich nehmen – nicht_vor_ort; an der Reach geht alles (gehalten)', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'reise', nach: REEDCROSS }])
  spielzug(c, [{ t: 'ende', id: MUTTER, wie: 'geflohen', von: 'pc' }, { t: 'reise', nach: HALF_OAR }, { t: 'folgt', id: TAM, an: true }, { t: 'reise', nach: REEDCROSS }])
  let s = falten(c); assert.deepEqual(abgelehnt(c), ['nicht_vor_ort', 'nicht_vor_ort'])
  assert.equal(s.wesen[MUTTER].ende, null); assert.equal(s.wesen[TAM].ort, REACH); assert.equal(eva(c).schritte.heim.erfuellt, false)
  spielzug(c, [{ t: 'reise', nach: REACH }, { t: 'stirbt', id: TAM }, { t: 'reise', nach: H }, { t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'gibt', id: KNOTEN, an: 'gilde' }])
  assert.deepEqual(abgelehnt(c).slice(2), ['nicht_vor_ort', 'nicht_in_der_hand'], 'vom Toten an der Reach nimmt nur, wer dort steht')
  spielzug(c, [{ t: 'abgabe', id: meta.id }]); assert.equal(falten(c).gold, 0)
  spielzug(c, [{ t: 'reise', nach: REACH }, { t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  s = falten(c); assert.equal(s.gold, 130); assert.equal(s.dinge[KNOTEN].halter, 'gilde')
})

test('Angriff Wortbruch (v2.2 R22): Die Mutter flieht vor Alaric, er setzt ihr nach und erschlägt sie – weder „vertrieben“ noch „erlegt“ zahlt, „ungesehen“ und „heimgebracht“ verbietet das Tabu; Tam daheim, es bleibt die Teilstufe 130 (gehalten; kein Weg erlaubt den Wortbruch)', () => {
  const c = start(); spielzug(c, [spur, { t: 'reise', nach: REACH }, { t: 'ende', id: MUTTER, wie: 'geflohen', von: 'pc' }])
  assert.equal(eva(c).verbaut.vertrieben, false)
  spielzug(c, [{ t: 'ende', id: MUTTER, wie: 'getoetet', von: 'pc' }, { t: 'folgt', id: TAM, an: true }, { t: 'reise', nach: REEDCROSS }])
  let e = eva(c)
  assert.deepEqual(e.verbaut, { leise: true, vertrieben: true, heim: true, erlegt: true })
  assert.match(e.schritte.vertrieben.warum, /nach dem Abzug getötet/); assert.match(e.schritte.erlegt.warum, /nach dem Abzug getötet/)
  assert.ok(vertrag().wege.every(w => !w.braucht.some(id => vertrag().schritte.find(x => x.id === id).wortbruch)), 'kein Lohnschritt verlangt oder erlaubt den Wortbruch')
  let s = falten(c); assert.equal(ansicht(s, s.vertraege[meta.id]).siegel, 'NUR TEILSTUFE')
  spielzug(c, [{ t: 'gibt', id: KNOTEN, an: 'pc' }, { t: 'reise', nach: H }, { t: 'abgabe', id: meta.id }])
  s = falten(c); assert.equal(s.gold, 130); assert.equal(s.vertraege[meta.id].ergebnis.stufe, 'teil')
  // Gegenprobe: Erschlägt Alaric sie gleich (ohne vorige Flucht), zahlt „erlegt“ 220.
  const d = start(); spielzug(d, [spur, { t: 'reise', nach: REACH }, { t: 'ende', id: MUTTER, wie: 'getoetet', von: 'pc' }]); heim(d); assert.equal(falten(d).gold, 220)
})

test('Angriff Robustheit (v2.2 R31): Das verpasste Fenster per Neuaushang mit späterem Fenster wieder öffnen – schon_ausgehaengt, solange der Vertrag läuft; nach der Abgabe auch (gehalten)', () => {
  const m = bib.find(x => x.meta.id === meta.id)
  const c = start(); spielzug(c, [spur, spaet, { t: 'aushang', v: modulVertrag(m, { saat: 'x' }, 5) }, { t: 'reise', nach: REACH }])
  assert.ok(abgelehnt(c).includes('schon_ausgehaengt')); assert.equal(eva(c).schritte.leise.unmoeglich, true, 'das alte Fenster gilt weiter')
  heim(c); spielzug(c, [{ t: 'aushang', v: modulVertrag(m, { saat: 'x' }, 5) }])
  assert.equal(abgelehnt(c).filter(x => x === 'schon_ausgehaengt').length, 2); assert.equal(falten(c).vertraege[meta.id].status, 'erledigt')
})
