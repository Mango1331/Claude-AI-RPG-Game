// Leichte Lagen (aus Entwurf D4, verschlankt) · isolierter Forschungsprototyp.
// Eine Lage ist ein regionaler Erzählstrang mit Stufen. Ihre Stufe wird NIE gespeichert, sondern aus dem Ereignislog gelesen:
//   - Nur Taten bewegen sie (abgeschlossene Wege, Räumungen, Fremdräumungen). Zeit bewegt sie nie (ENT-65).
//   - Die Lage zahlt nie selbst; nur Verträge zahlen.
//   - Module hängen über `voraussetzung: {lage, stufe}` an einer Stufe; Entscheidungspaare über einen Exklusivschlüssel.
// Swipe, Edit und Reload ändern die Stufe genau so, wie sie die auslösende Tat ändern.
import { tag } from '../kern/kern.mjs'

export const LAGEN = [
  {
    id: 'goblinzuege_steinbruchpfad', halle: 'town.stadt_bild', name: 'Goblinzüge am Steinbruchpfad', start: 1,
    stufen: [{ name: 'Anzeichen',
      zeile: 'Kalkbrecher melden kleine Gestalten mit Federpfeilen am Alten Steinbruchpfad. In Ashbridge zeigt jeder nach Mossback.',
      ohneEingreifen: 'Flint & Bell schickt die Kalkkarren nur noch im Konvoi. Der Kalk wird teurer; am Warten stirbt niemand.' }],
    // Nur die Tat, die die Ursache klärt, beendet die Lage. Eine Mossback-Räumung tut das nicht: In der Söldner-Fassung waren es keine Goblins.
    // Die Teilstufe „Nur die Kiste“ beendet sie nicht: Dann sitzen die Täter noch im Bruch (Red Team S1).
    bewegt: [{ wenn: { vertrag: 'lohnkiste', weg: ['pfad', 'keep'] }, auf: 'ende', text: 'Der Kalk fährt wieder über den Steinbruchpfad; Flint & Bell zahlt pünktlich.' }]
  },
  {
    id: 'luchslinie', halle: 'town.waywain', name: 'Die Luchslinie über Gorse Crown', start: 1,
    stufen: [
      { name: 'Streit um die Kammlinie',
        zeile: 'Tobins neuer Schaftrieb kreuzt die Linie, die der Bund der Jagdhäuser den Luchsen freihält. Schäfer und Jagdhaus hängen je einen Aushang aus.',
        ohneEingreifen: 'Nimmt keiner eine Seite an, treibt Tobin die Herde zurück ins Tal; die Kammlinie bleibt frei.' },
      { name: 'Die Herde am Tumbled Grey',
        zeile: 'Die Luchslinie hält. Tobins Herde weidet jetzt an der Kiesweide, wo eine alte Bärin aus dem Wolf Steam fischt.',
        ohneEingreifen: 'Tobin hütet nachts mit Feuer; die Bärin nimmt dann und wann ein Schaf. Niemand stirbt am Warten.',
        // Wer die Linie gehalten hat, findet am nächsten Morgen keine Luchsjagd am Kamm oder an der neuen Weide am Brett.
        schont: [{ familie: 'feline', gebiete: ['dusk-02a', 'dusk-02c'] }] }
    ],
    bewegt: [
      { wenn: { vertrag: 'luchslinie_jagdhaus', weg: ['vergraemt', 'geschont'] }, auf: 2 },
      // Auch die Teilstufe „Umgelenkt, aber Blut am Kamm“ ist eine Tat: Die Herde steht an der Kiesweide (Red Team S2).
      { wenn: { vertrag: 'luchslinie_jagdhaus', weg: ['teil'] }, auf: 2 },
      // Verfallen beide Seiten ungenommen oder aufgegeben, gilt der Satz „Ohne Eingreifen“: kein ewiger Streit am Brett.
      { wenn: { verfallen: ['luchslinie_schaefer', 'luchslinie_jagdhaus'] }, auf: 'ende',
        text: 'Keiner hat eine Seite genommen. Tobin hat die Herde zurück ins Tal getrieben; die Kammlinie bleibt frei.' },
      { wenn: { vertrag: 'luchslinie_schaefer' }, auf: 'ende', text: 'Die Linie ist gebrochen. Tobin hat seinen Trieb; die Jagdhäuser grüßen kühl.' },
      { wenn: { vertrag: 'luchslinie_folge' }, auf: 'ende', text: 'Linie und Herde sind beide heil. In Waywain erzählt man es zweimal.',
        schont: [{ familie: 'feline', gebiete: ['dusk-02a', 'dusk-02c'] }] }
    ]
  }
]

const passt = (s, wenn) => {
  if (wenn.vertrag) {
    const q = s.vertraege[wenn.vertrag]
    return q?.status === 'erledigt' && (!wenn.weg || [].concat(wenn.weg).includes(q.ergebnis?.stufe))
  }
  // Verfallen: jeder genannte Aushang ist aufgegeben oder ungenommen abgelaufen, und keiner wurde erledigt.
  if (wenn.verfallen) return wenn.verfallen.every(id => { const q = s.vertraege[id]
    return q && (q.status === 'aufgegeben' || (q.status === 'gelistet' && q.aushang?.bisTag != null && tag(s) > q.aushang.bisTag)) })
  if (wenn.ebene) return s.log.some(x => x.t === 'ebene.geraeumt' && x.ebene === wenn.ebene && (!wenn.gutschrift || x.gutschrift === wenn.gutschrift))
  return false
}

/** Aktuelle Stufe einer Lage: Startstufe, dann die höchste Stufe, deren Bedingung eine Tat im Log erfüllt (oder `ende`). */
function zustand(s, l) {
  let stufe = l.start ?? 1, text = null, schontEnde = null
  for (const b of l.bewegt ?? []) if (passt(s, b.wenn)) {
    if (b.auf === 'ende') { stufe = 0; text = b.text ?? text; schontEnde = b.schont ?? null } else if (stufe !== 0) stufe = Math.max(stufe, b.auf)
  }
  return { stufe, text, schont: stufe === 0 ? schontEnde ?? [] : l.stufen?.[stufe - 1]?.schont ?? [] }
}

/**
 * Schonungen: Eine Lage kann eine Tierfamilie in bestimmten Gebieten unter Schutz stellen. Der Planer hängt dort dann keine
 * Jagd und kein Kopfgeld aus (Rahmenaufträge kennen die Lage sonst nicht). Wie die Stufe nur aus Taten abgeleitet.
 */
export function schonungen(s) {
  return LAGEN.flatMap(l => zustand(s, l).schont.map(x => ({ ...x, lage: l.id })))
}
export const geschont = (s, familie, gebiet) => schonungen(s).some(x => x.familie === familie && x.gebiete.includes(gebiet))
export function lageStufe(s, id) {
  const l = LAGEN.find(x => x.id === id)
  return l ? zustand(s, l).stufe : 1
}

/** Kopfzeilen für das Brett einer Halle: Name, Stufenname, Zeile „Ohne Eingreifen …“. */
export function lagenFuer(s, halle) {
  return LAGEN.filter(l => l.halle === halle).map(l => {
    const { stufe, text } = zustand(s, l)
    const st = l.stufen?.[stufe - 1]
    return stufe === 0 ? { id: l.id, name: l.name, stufe, stufenname: 'beendet', text: text ?? 'beendet' } : { id: l.id, name: l.name, stufe, stufenname: st?.name, text: st?.zeile, ohneEingreifen: st?.ohneEingreifen }
  })
}
