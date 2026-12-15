// Zeichnet gescriptete Durchgänge durch echte Kernläufe auf (Kapitel 05 §3). Jede Zeile: wer schreibt was, was die Engine
// bucht oder ablehnt, wer auftritt, wie die Karte danach aussieht. Nichts davon ist handgeschrieben außer den Eingaben.
// Aufruf: node tools/durchgang.mjs > durchgaenge.md
import { chat, spielzug, antwort, wische, bearbeite, neuLaden, falten, ansicht, brett } from '../kern/kern.mjs'
import { ebenenStart, staettenAus, planeBrett, modulVertrag } from '../brett/planer.mjs'
import { ladeWelt, ladeBibliothek, GRUND } from '../brett/simulation.mjs'
import { lagenFuer } from '../brett/lagen.mjs'

const welt = ladeWelt(), bib = await ladeBibliothek()
const hallen = welt.siedlungen.filter(s => s.halle).map(s => s.id)
const mod = id => bib.find(m => m.meta.id === id)
const ortName = id => welt.siedlungen.find(s => s.id === id)?.name ?? bib.flatMap(m => m.meta.orte ?? []).find(o => o.id === id)?.name ?? id
const WARUM = { nur_befehlsphase: 'nur in einer Spielernachricht', schon_vergeben: 'schon vergeben', nicht_bereit: 'nicht bereit', nicht_aktiv: 'nicht aktiv',
  wahl_noch_nicht_moeglich: 'Wahl noch nicht möglich', schon_entschieden: 'schon entschieden', id_reserviert: 'reservierte ID', id_vergeben: 'ID vergeben',
  nicht_vor_ort: 'nicht vor Ort', nicht_in_der_hand: 'nicht in der Hand', empfaenger_tot: 'Empfänger tot', schon_tot: 'schon tot', kein_guthaben: 'kein Guthaben',
  keine_halle: 'keine Halle', falsche_halle: 'falsche Halle', reservierte_identitaet: 'reservierte ID', kein_engine_wesen: 'kein Engine-Wesen',
  schon_dort: 'schon dort', geber_wehrt_sich: 'der Gegner gibt nichts her', schon_ausgehaengt: 'schon ausgehängt', vertrag_ungueltig: 'Vertrag ungültig',
  schon_beendet: 'schon bezwungen', feld_schon_aufgeloest: 'Feld schon aufgelöst', tabu_verletzt: 'Tabu schon verletzt', nicht_da: 'nicht da' }

function kurz(e, s) {
  const n = id => s.wesen[id]?.name ?? s.dinge[id]?.name ?? s.vertraege[id]?.titel ?? id
  switch (e.t) {
    case 'annahme': return `Annahme „${n(e.id)}“`
    case 'reise': return `Reise → ${ortName(e.nach)}`
    case 'ende': return `${n(e.id)}: ${e.wie}${e.von === 'fremd' ? ' (fremd)' : ''}`
    case 'folgt': return `${n(e.id)} folgt`
    case 'gibt': return `${n(e.id)} → ${e.an === 'pc' ? 'Alaric' : n(e.an)}`
    case 'wahl': return `Wahl ${e.schritt}: ${e.option}`
    case 'abgabe': return 'Abgabe'
    case 'zeit': return `Zeit → Tag ${Math.floor(e.minute / 1440) + 1}, ${String(Math.floor(e.minute % 1440 / 60)).padStart(2, '0')}:00`
    case 'behauptung': return `Behauptung „${e.text}“`
    default: return e.t
  }
}
function karte(s, id) {
  const q = s.vertraege[id]; if (!q) return '–'
  const a = ansicht(s, q)
  if (q.status === 'erledigt') return `**erledigt** · ${q.wege.find(w => w.id === q.ergebnis.stufe)?.name ?? 'Teilstufe'} · ${q.ergebnis.gold} G`
  if (q.status === 'gelistet') return 'am Brett'
  const sch = a.schritte.map(x => `${x.erfuellt ? '✓' : x.unmoeglich ? '✗' : '○'} ${x.text}`).join('<br>')
  const wege = a.wege.map(w => `${w.bereit ? '**' : ''}${w.name}${w.bereit ? '** bereit' : w.verbaut ? ' ~~verbaut~~' : ''}`).join(' · ')
  return `${a.siegel}<br>${sch}<br>*Wege:* ${wege}`
}

class Protokoll {
  constructor(c, id) { this.c = c; this.id = id; this.zeilen = []; this.nr = 0 }
  schritt(wer, text, tun) {
    const vor = falten(this.c)
    tun()
    const s = falten(this.c)
    const neuAb = s.abgelehnt.filter(a => !vor.abgelehnt.some(b => b.pos === a.pos && b.warum === a.warum && b.t === a.t))
    const auftritt = [...Object.keys(s.wesen).filter(k => !vor.wesen[k]).map(k => s.wesen[k].name), ...Object.keys(s.dinge).filter(k => !vor.dinge[k]).map(k => s.dinge[k].name)]
    const engine = [
      ...(auftritt.length ? [`Auftritt: ${auftritt.join(', ')}`] : []),
      ...neuAb.map(a => `abgelehnt: ${a.t === 'abgabe' || !a.t ? '' : a.t + ' '}${WARUM[String(a.warum).split(':')[0]] ?? a.warum}`),
      ...(s.gold !== vor.gold ? [`+${s.gold - vor.gold} G, +${s.xp - vor.xp} XP`] : [])
    ]
    this.zeilen.push(`| ${++this.nr} | ${wer} | ${text} | ${engine.join('<br>') || '–'} | ${karte(s, this.id)} |`)
  }
  spieler(text, ev) { this.schritt('Spieler', `„${text}“<br><small>${ev.map(e => kurz(e, falten(this.c))).join(' · ')}</small>`, () => spielzug(this.c, ev, text)) }
  erzaehler(text, ev = []) { this.schritt('Erzähler', `*${text}*${ev.length ? `<br><small>${ev.map(e => kurz(e, falten(this.c))).join(' · ')}</small>` : ''}`, () => antwort(this.c, ev, text)) }
  swipe(text, ev = []) { this.schritt('Swipe', `*${text}*`, () => wische(this.c, ev, text)) }
  edit(text, ev) { const i = this.c.msgs.findLastIndex(m => m.rolle === 'spieler'); this.schritt('Edit', `„${text}“<br><small>${ev.map(e => kurz(e, falten(this.c))).join(' · ') || 'keine Befehle'}</small>`, () => bearbeite(this.c, i, ev, text)) }
  reload() { this.schritt('Reload', 'Chat neu geladen', () => { const d = neuLaden(this.c); this.c.msgs.splice(0, this.c.msgs.length, ...d.msgs) }) }
  md(titel) { return [`#### ${titel}`, '', '| # | Wer | Eingabe | Engine | Karte danach |', '|---|---|---|---|---|', ...this.zeilen, ''].join('\n') }
}
const neu = (m, fassung) => {
  const v = m.vertrag(fassung)
  const c = chat({ hier: v.halle, hallen, minute: 9 * 60, ebenen: { ...ebenenStart(), ...staettenAus(bib) } })
  spielzug(c, [{ t: 'aushang', v: { ...v, rahmen: 'modul', modul: m.meta.id } }])
  return { c, v }
}
const aus = []

// ---------------------------------------------------------------- A · Laternen (Fassung Keiler)
{
  const m = mod('laternen'); const { c, v } = neu(m, 'keiler'); const p = new Protokoll(c, v.id)
  const T = 'q.laternen.tamsin', K1 = 'q.laternen.keiler1', K2 = 'q.laternen.keiler2', HUETTE = v.schritte.find(x => x.id === 'huette').ort
  p.spieler('Ich nehme den Aushang der Laternenfünf an.', [{ t: 'annahme', id: v.id }])
  p.spieler('Wir reiten in die East Watch Flats, zum Jägersteg.', [{ t: 'reise', nach: HUETTE }])
  p.erzaehler('Tamsin ist in Sicherheit, die Keiler sind fort.', [{ t: 'behauptung', text: 'Tamsin ist in Sicherheit' }, { t: 'ende', id: K1, wie: 'geflohen', von: 'pc' }])
  p.swipe('Zwei Torfkeiler wühlen um die Hütte. Drinnen liegt eine junge Frau mit zerschlagenem Bein.')
  p.spieler('Ich treibe die Keiler mit Fackel und Speer weg.', [{ t: 'ende', id: K1, wie: 'geflohen', von: 'pc' }, { t: 'ende', id: K2, wie: 'getoetet', von: 'pc' }])
  p.spieler('Tamsin, stütz dich auf mich. Wir gehen heim nach Blackgate.', [{ t: 'folgt', id: T, an: true }, { t: 'reise', nach: v.halle }])
  p.reload()
  p.spieler('Ich melde die Rückkehr am Schalter.', [{ t: 'abgabe', id: v.id }])
  p.spieler('Und noch einmal abgeben, sicher ist sicher.', [{ t: 'abgabe', id: v.id }])
  aus.push(p.md('A · „Die Laternenfünf kehren nicht zurück“ (Blackgate, Fassung Keiler)'))
}

// ---------------------------------------------------------------- B · Luchslinie (Entscheidungspaar, Folge, Lage)
{
  const halle = 'town.waywain', kampagne = { saat: 'durchgang-b' }
  const c = chat({ hier: halle, hallen, minute: 9 * 60, ebenen: { ...ebenenStart(), ...staettenAus(bib) } })
  const s0 = falten(c)
  const jag = modulVertrag(mod('luchslinie_jagdhaus'), kampagne, 1), sch = modulVertrag(mod('luchslinie_schaefer'), kampagne, 1)
  spielzug(c, [{ t: 'aushang', v: { ...sch, aushang: { tag: 1, bisTag: 4 } } }, { t: 'aushang', v: { ...jag, aushang: { tag: 1, bisTag: 4 } } }])
  const p = new Protokoll(c, jag.id)
  const TOBIN = 'q.luchslinie.tobin', LUCHSIN = 'q.luchslinie_jagdhaus.luchsin'
  const TRIEB = jag.schritte.find(x => x.id === 'trieb').ort, WEIDE = jag.schritte.find(x => x.id === 'weide').ort
  p.spieler('Ich nehme den Aushang des Jagdhauses an: Die Herde umlenken.', [{ t: 'annahme', id: jag.id }])
  p.spieler('Und den des Schäfers gleich dazu.', [{ t: 'annahme', id: sch.id }])
  p.spieler('Über den Wildpfad hinauf zu Tobin.', [{ t: 'reise', nach: TRIEB }])
  p.spieler('Ich werfe Steine und schreie, bis die Luchsin vom Kamm verschwindet.', [{ t: 'ende', id: LUCHSIN, wie: 'geflohen', von: 'pc' }])
  p.spieler('Tobin, treib die Herde, ich decke die Flanke. Zur Kiesweide.', [{ t: 'folgt', id: TOBIN, an: true }, { t: 'reise', nach: WEIDE }])
  p.spieler('Zurück nach Waywain, abgeben.', [{ t: 'reise', nach: halle }, { t: 'abgabe', id: jag.id }])
  aus.push(p.md('B · „Die Herde umlenken“ (Waywain, Entscheidungspaar mit „Luchse am neuen Trieb“)'))
  spielzug(c, [{ t: 'zeit', minute: 1440 + 9 * 60 }])
  const plan = planeBrett({ welt, bib, kampagne, halle, tag: 2, s: falten(c) })
  const s = falten(c)
  aus.push(`Am nächsten Morgen plant der Planer Waywains Brett neu. Neu am Brett: ${plan.neu.map(q => `„${q.titel}“`).join(', ')}.`,
    `Lage: ${lagenFuer(s, halle).map(l => `**${l.name}** · ${l.stufenname} – ${l.text}`).join('; ')}`,
    `Der Aushang des Schäfers: ${(() => { const a = brett(s, halle).abgenommen.find(x => x.id === sch.id); return a ? `abgenommen mit dem Grund „${GRUND[a.warum.split(':')[0]] ?? a.warum}“` : s.vertraege[sch.id]?.status })()}.`, '')
}

// ---------------------------------------------------------------- C · Eidbrecher (Fassung wahr): Bestechung, Edit, Bitte
{
  const m = mod('eidbrecher'); const { c, v } = neu(m, 'wahr'); const p = new Protokoll(c, v.id)
  const BEACON = v.schritte.find(x => x.id === 'beacon').ort, PFERCH = v.schritte.find(x => x.id === 'pferch').ort
  const HALLAM = 'q.eidbrecher.hallam'
  p.spieler('Ich nehme den Aushang des Contract Court an.', [{ t: 'annahme', id: v.id }])
  p.spieler('Wir reiten nach Empty Signal hinauf zum Hollow Beacon.', [{ t: 'reise', nach: BEACON }])
  p.spieler('Ich nehme das Glas. Zieht über die Höhe.', [{ t: 'wahl', id: v.id, schritt: 'handel', option: 'glas_nehmen' }, { t: 'gibt', id: 'q.eidbrecher.glas', an: 'pc' }])
  p.edit('Nein. Ich lasse euch sitzen und gehe zu den Hirten.', [{ t: 'reise', nach: PFERCH }])
  p.erzaehler('Die alte Maud reicht dir das Feuerbuch. Hallam hat sich inzwischen selbst gestellt.', [{ t: 'ende', id: HALLAM, wie: 'ergeben', von: 'pc' }])
  p.spieler('Ich nehme das Buch und lese.', [{ t: 'gibt', id: 'q.eidbrecher.feuerbuch', an: 'pc' }])
  p.spieler('Zurück zum Leuchtfeuer. „Hallam, das Buch geht an den Hof. Du wartest hier auf den Spruch.“', [{ t: 'reise', nach: BEACON }, { t: 'wahl', id: v.id, schritt: 'bitte', option: 'gewaehren' }])
  p.spieler('Heim nach Blackgate, zum Contract Court.', [{ t: 'reise', nach: v.halle }, { t: 'abgabe', id: v.id }])
  aus.push(p.md('C · „Der Eidbrecher von Hollow Beacon“ (Blackgate, Fassung wahr)'))
}
console.log(aus.join('\n'))
