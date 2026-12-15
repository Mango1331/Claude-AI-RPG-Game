// Erzeugt die Katalogtabelle der Abenteuermodule für den Bericht (Kapitel 05) direkt aus den Modulen.
// Aufruf: node tools/katalog.mjs [linkpraefix] > katalog.md
import { readdirSync, readFileSync } from 'node:fs'
import { ladeWelt, ladeBibliothek } from '../brett/simulation.mjs'

const praefix = process.argv[2] ?? 'abenteuer/'
const welt = ladeWelt(), bib = await ladeBibliothek()
const dir = new URL('../abenteuer/', import.meta.url)
const dateien = readdirSync(dir)
const tests = id => ['.test.mjs', '.angriff.test.mjs'].map(e => dateien.includes(id + e)
  ? (readFileSync(new URL(id + e, dir), 'utf8').match(/^\s*test\(/gm) ?? []).length : 0)
const halle = id => welt.siedlungen.find(s => s.id === id)?.name ?? id
const gebiet = id => welt.gebiete.find(g => g.id === id)?.name ?? id
const reich = id => welt.reiche.find(r => r.id === id)?.name ?? id
const ART = { jagd: 'Jagd', kopfgeld: 'Kopfgeld', rettung: 'Rettung', geleit: 'Geleit', wache: 'Wache', bergung: 'Bergung',
  untersuchung: 'Untersuchung', raeumung: 'Räumung', ereignis: 'Ereignis', kette: 'Kette', einstieg: 'Einstieg' }

const zeilen = ['| Abenteuer | Halle · Reich | Gebiet | Art | Stufe · Typ | Wege | Fassungen | Seltenheit | Kampf nötig | Tests (eigen + Angriff) |',
  '|---|---|---|---|---|---:|---:|---|---|---|']
const sortiert = [...bib].sort((a, b) => (a.meta.reich + halle(a.meta.halle) + a.meta.stufe).localeCompare(b.meta.reich + halle(b.meta.halle) + b.meta.stufe, 'de'))
let summe = [0, 0]
for (const m of sortiert) {
  const v = m.vertrag(m.meta.fassungen?.[0])
  const [t, a] = tests(m.meta.id); summe[0] += t; summe[1] += a
  const sel = { gewoehnlich: 'gewöhnlich', selten: '✦ selten', legende: '✦✦ Legende' }[m.meta.seltenheit] ?? m.meta.seltenheit
  zeilen.push(`| [${m.meta.titel}](${praefix}${m.meta.id}.md) | ${halle(m.meta.halle)} · ${reich(m.meta.reich)} | ${gebiet(m.meta.gebiet)} | ${ART[m.meta.art] ?? m.meta.art}${m.meta.einstieg ? ' (Start)' : ''}${m.meta.paar ? ' + Paar' : ''}${m.meta.lage?.gegenstueck ? ' (Paar)' : ''} | L${m.meta.stufe} · ${m.meta.typ} | ${v.wege.length}${v.teil ? ' + Teil' : ''} | ${m.meta.fassungen?.length ?? 0} | ${sel} | ${m.meta.kampfPflicht ? 'ja' : 'nein'} | ${t} + ${a} |`)
}
zeilen.push('', `**${bib.length} Module, ${summe[0]} eigene Tests und ${summe[1]} Angriffstests.**`)
const kanon = sortiert.flatMap(m => (m.meta.kanon ?? []).map(k => `- **${m.meta.titel}:** ${k}`))
const neu = sortiert.flatMap(m => (m.meta.neu ?? []).map(k => ({ m: m.meta.titel, k })))
// Bausteine je Abenteuer: welche Prüffragen und Sonderformen der Vertrag (erste Fassung) nutzt
const B = ['ORT', 'AUSGANG', 'SACHE', 'WAHL']
const bau = ['| Abenteuer | ' + B.join(' | ') + ' | Besonderheiten |', '|---|' + B.map(() => ':-:').join('|') + '|---|']
for (const m of sortiert) {
  const vs = (m.meta.fassungen?.length ? m.meta.fassungen : [undefined]).map(f => m.vertrag(f))
  const st = vs.flatMap(v => v.schritte)
  const n = f => new Set(st.filter(x => x.frage === f).map(x => x.id)).size
  const extra = []
  if (st.some(x => x.mit)) extra.push('Person mitbringen')
  if (st.some(x => x.halten)) extra.push('Posten halten')
  if (st.some(x => x.bis != null)) extra.push('Zeitfenster')
  if (st.some(x => x.traegt)) extra.push('mit Ding reisen')
  if (st.some(x => x.frage === 'AUSGANG' && x.wie?.includes('ergeben'))) extra.push('Kapitulation')
  if (st.some(x => x.frage === 'AUSGANG' && x.wie?.includes('geflohen'))) extra.push('Vertreiben')
  if (st.some(x => x.frage === 'AUSGANG' && x.ebene)) extra.push('Ebene/Stätte')
  if (st.some(x => x.frage === 'AUSGANG' && x.familie)) extra.push('Population')
  if (st.some(x => x.frage === 'SACHE' && x.an)) extra.push('Übergabe an Person')
  if (vs.some(v => v.wege.some(w => w.tabu?.length))) extra.push('Tabu')
  if (st.some(x => x.sichtbar === false)) extra.push('verdeckte Schritte')
  if (m.meta.fassungen?.length) extra.push(`${m.meta.fassungen.length} Fassungen`)
  if (m.meta.paar) extra.push('Paarvertrag')
  if (m.meta.lage) extra.push(`Lage ${m.meta.lage.id}`)
  if (m.meta.voraussetzung?.lage) extra.push(`Lage ${m.meta.voraussetzung.lage}`)
  if (m.meta.voraussetzung?.vertrag || bib.some(o => o.meta.folgt?.some(f => f.oeffnet === m.meta.id))) extra.push('Folgeabenteuer')
  if (typeof m.staette === 'function') extra.push('Einmalstätte')
  if (st.some(x => x.halten?.ab != null)) extra.push('Wachbeginn')
  if (st.some(x => x.frage === 'WAHL' && x.preis)) extra.push('Preis')
  if (st.some(x => x.frage === 'SACHE' && x.unberuehrt)) extra.push('Siegel unberührt')
  if (st.some(x => x.frage === 'AUSGANG' && x.feld) || vs.some(v => [...v.wege, v.teil].filter(Boolean).some(w => w.tabu?.some(t => t.feld)))) extra.push('Feldprüfung')
  if (vs.some(v => (v.buehne ?? []).some(b => b.wahl || b.ausser))) extra.push('bedingter Auftritt')
  bau.push(`| ${m.meta.titel} | ${B.map(f => n(f) || '·').join(' | ')} | ${extra.join(' · ')} |`)
}
console.log(zeilen.join('\n'))
console.log('\n<!-- BAUSTEINE -->\n' + bau.join('\n'))
console.log('\n<!-- KANON -->\n' + kanon.join('\n'))
console.log('\n<!-- NEU -->\n' + neu.map(x => `- ${x.k} *(${x.m})*`).join('\n'))
// Engine-Bedarf zusammengefasst: eine Notiz kann mehreren Gruppen angehören, gezählt werden Module
const GRUPPEN = [
  ['Bühnenauftritt mit reservierter ID bei Ankunft oder nach einer Tat', /Bühnenauftritt|reservierter ID|Auftritt (bei|beim|nach)|erscheint erst|entsteht erst mit dem Auftritt|Bühnen-?(wesen|person|ding|-SACHE|ID)/i],
  ['Schützling oder Gefangener im Gefolge, an die Engine-Reise gebunden', /Schützling|captive|\bward\b|Gefolge|vor eine Instanz|Mitkommen einer Person|folgt erst/i],
  ['Dinge mit fester ID und Halter: aufnehmen, übergeben, kaufen, an einem Ort einsetzen', /SACHE|Ding\b|Ding |Dinge|Händler|Halter|Übergabe|Köder|Diebstahl|Tausch|Kauf/],
  ['Personen als Gegner und Vertragsziele, Kapitulation von Personen', /Person(en)? als|Kapitulation|surrender|gegnerische Person|kapitulierte Person|Bühnenperson, deren Rolle/i],
  ['Wahl als getippter Befehl: gegebenes Wort, Preis, Urteil', /WAHL|gegebenes Wort|Zahlung an/],
  ['Entscheidungspaare, Lagen und Folgemodule', /Entscheidungspaar|Paaraushang|\bLagen?\b|Lagenkette|Folgemodul|voraussetzung|Exklusivschlüssel|Folgeereignis/],
  ['Posten, Wachbeginn und Zeitfenster', /Wache|Posten|halten|Zeitfenster|Frist|Wachbeginn/i],
  ['Begegnungsregeln und bedingte Auftritte', /Begegnungsregel|bedingte|Bürgenrecht|Abzug|ohne Auftritt/i],
  ['Populationen: Gebietsbindung, Bühnenwesen ausnehmen', /(?<!statt )Population/i],
  ['Tabu über Taten: Wortbruch, getötete Halter oder Auftraggeber', /TABU|Tabu|Wortbruch/],
  ['Einmalstätte mit Feldern, Kopplung von Wesen und Feld', /Einmalstätte|Stätte|Felder|Feld „/i],
  ['Fassungsabhängige Bühne und Befunde', /Fassung/i],
  ['Startgarantie als Einzelanker-Vorlage mit Werte-Deckel', /Startgarantie/i],
  ['Organische Orte und Siedlungsanker als Engine-Orte', /rganische[rn]? Ort|Siedlungsanker|Stadtanker/i],
  ['Ausgang ohne Kampf als Engine-Entscheid (Köder, Probe, Verhandlung)', /auch ohne Kampf|Probe|Widerstehen|Verhandlung|ohne Kampf \(/i],
  ['Eliteprofile und Sonderwesen', /Elite/i],
]
const gruppe = {}, frei = []
for (const x of neu) {
  const gs = GRUPPEN.filter(([, re]) => re.test(x.k)).map(([g]) => g)
  if (!gs.length) frei.push(x)
  for (const g of gs) (gruppe[g] ??= new Set()).add(x.m)
}
console.log('\n<!-- NEU_KURZ -->\n| Fähigkeit, die die Produkt-Engine bräuchte | Module | zum Beispiel |\n|---|---:|---|')
for (const [g, ms] of Object.entries(gruppe).sort((a, b) => b[1].size - a[1].size))
  console.log(`| ${g} | ${ms.size} | ${[...ms].slice(0, 3).join(' · ')} |`)
if (process.env.NEU_PRUEFEN) for (const x of frei) console.error('ohne Gruppe:', x.k, '|', x.m)
console.log(`\n${neu.length} Notizen aus ${new Set(neu.map(x => x.m)).size} Modulen.`)

// ---------------------------------------------------------------- Verteilung und Regionen
const gewaltfrei = v => v.wege.some(w => w.braucht.every(id => { const x = v.schritte.find(y => y.id === id)
  return !(x?.frage === 'AUSGANG' && (x.familie || x.ebene || (x.wie ?? ['getoetet']).every(w2 => w2 === 'getoetet'))) }))
const zaehle = (f) => { const o = {}; for (const m of bib) { const k = f(m); o[k] = (o[k] ?? 0) + 1 } return o }
const band = L => L <= 3 ? 'L1–3' : L <= 7 ? 'L4–7' : L <= 11 ? 'L8–11' : 'L12–14'
const tab = (titel, o) => [`| ${titel} | Module |`, '|---|---:|', ...Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, n]) => `| ${k} | ${n} |`)].join('\n')
const mitGewaltfrei = bib.filter(m => (m.meta.fassungen?.length ? m.meta.fassungen : [undefined]).every(f => gewaltfrei(m.vertrag(f)))).length
const wegeGesamt = bib.reduce((n, m) => n + m.vertrag(m.meta.fassungen?.[0]).wege.length, 0)
const fassungenGesamt = bib.reduce((n, m) => n + (m.meta.fassungen?.length ?? 0), 0)
console.log('\n<!-- VERTEILUNG -->')
console.log(tab('Reich', zaehle(m => reich(m.meta.reich))))
console.log('\n' + tab('Art', zaehle(m => ART[m.meta.art] ?? m.meta.art)))
console.log('\n' + tab('Stufenband', zaehle(m => band(m.meta.stufe))))
console.log('\n' + tab('Typ', zaehle(m => m.meta.typ)))
console.log(`\nKennzahlen: ${bib.length} Module · ${wegeGesamt} Vollwege (erste Fassung) · ${fassungenGesamt} Fassungen · ${bib.filter(m => !m.meta.kampfPflicht).length} ohne Kampfpflicht · ${mitGewaltfrei} mit mindestens einem Vollweg ohne Tötung in jeder Fassung · ${bib.filter(m => m.meta.seltenheit !== 'gewoehnlich').length} selten · ${bib.filter(m => typeof m.staette === 'function').length} mit Einmalstätte · ${bib.filter(m => m.meta.einstieg).length} Einstiegsmodule`)
console.log('\n<!-- REGIONEN -->')
const proReich = {}
for (const m of bib) {
  const r = reich(m.meta.reich); proReich[r] ??= { hallen: new Set(), gebiete: new Set(), atlas: 0, organisch: 0, module: [] }
  proReich[r].hallen.add(halle(m.meta.halle)); proReich[r].gebiete.add(gebiet(m.meta.gebiet)); proReich[r].module.push(m.meta.titel)
  for (const o of m.meta.orte ?? []) proReich[r][o.quelle === 'organisch' ? 'organisch' : 'atlas']++
}
console.log('| Reich | Hallen | Hauptgebiete | Orte (Atlas / organisch) | Module |', '\n|---|---|---|---|---:|')
for (const [r, x] of Object.entries(proReich)) console.log(`| ${r} | ${[...x.hallen].join(', ')} | ${[...x.gebiete].join(', ')} | ${x.atlas} / ${x.organisch} | ${x.module.length} |`)
