// Lagenkette „Das Jahr der zwei Fluten“ (D4 §3.4), Modul 2 von 2: Was flussab läutet. Erscheint nur nach dem Pegelboten.
// Alderwatch · Bell Vale · Glockenfurt (Atlasweg Alderwatch → Bellwater Crypt) · Bellwater Crypt („Gewölbe flussabwärts“), ein
// Atlas-Dungeon ohne Engine-Ebenen: hier eine Einmalstätte (einmal, reset:null). Echte Entscheidung zwischen zwei Auftraggebern:
// die Grey Lodge will die Krypta räumen und die Totenglocke heraus, die Fährleute von Pippin eine geweihte Ersatzglocke am Ufer.
const H = 'town.alderwatch'
const STEIN = 'ort.vale-09c.laeutstein'           // organisch: Läutstein an der Glockenfurt
const KRYPTA = 'vale.bellwater-crypt'
const UFER = 'ort.vale-09c.bellwater-ufer'        // organisch: Uferbank vor der Krypta
const STAETTE = 'bellwater.gewoelbe'               // Einmalstätte: entsteht mit dem Aushang (modulVertrag → v.staetten), kehrt nie wieder
const Q = 'q.zwei_fluten_bellwater'

export const meta = {
  id: 'zwei_fluten_bellwater', titel: 'Das Jahr der zwei Fluten: Was flussab läutet', halle: H, reich: 'vale', gebiet: 'vale-09c',
  orte: [{ id: H, name: 'Alderwatch', quelle: 'atlas' }, { id: 'vale-09c', name: 'Bell Vale', quelle: 'atlas' },
         { id: STEIN, name: 'Läutstein an der Glockenfurt', quelle: 'organisch' }, { id: KRYPTA, name: 'Bellwater Crypt', quelle: 'atlas' },
         { id: UFER, name: 'Uferbank vor der Bellwater Crypt', quelle: 'organisch' },
         { id: 'ort.vale-09c.red-nails', name: 'Red Nails', quelle: 'atlas', anker: H }, { id: 'ort.vale-09c.grey-lodge', name: 'Grey Lodge', quelle: 'atlas', anker: H }],
  art: 'ereignis', rang: 'F', stufe: 6, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 5, kampfPflicht: true,
  voraussetzung: { vertrag: 'zwei_fluten' }, folgt: [], fassungen: null,
  // Einmalstätte (Kern v2.1, Regel 15): entsteht mit dem Aushang (Planer: modulVertrag → v.staetten; Kern: Ereignis „aushang“),
  // nie vorher (Felder davor: keine_ebene), wird nie erneuert; nach einer Fremdräumung ist der Weg der Lodge verbaut.
  staette: { id: STAETTE, ort: KRYPTA, felder: ['ertrunkene', 'gloeckner'], kopf: 'gloeckner', erneuerung: null,
             besatzung: { ertrunkene: '3 Ertrunkene (skeleton, L5–6)', gloeckner: 'der Glöckner (ghoul, L6)' } },
  aushang: 'Seit die braune Flut fällt, läutet bei Niedrigwasser flussab eine Glocke, wo keine hängen dürfte: in der Bellwater Crypt an der ' +
    'Glockenfurt. Die Grey Lodge und die Fährleute von Pippin wollen beide, dass die Toten dort Ruhe geben, aber nicht auf dieselbe Weise. ' +
    'Beide warten am Läutstein. — Wachmeisterin Brede, Grey Lodge, für die Gilde in Alderwatch',
  ohneEingreifen: 'Nach Ablauf des Aushangs stellen die Fährleute eigene Wächter an die Glockenfurt. Die Krypta bleibt verschlossen, die ' +
    'Glocke läutet weiter bei jedem Niedrigwasser, und in Pippin liest man sie als Warnung. Niemand kommt dadurch zu Schaden.',
  kanon: [],
  neu: ['Einmalstätte (Ebene mit reset:null) an einem Atlas-Dungeon ohne Engine-Ebenen, die mit ihrem Aushang entsteht (staette)',
        'Entscheidung zwischen zwei Auftraggebern als getippte WAHL, erst nachdem beide auf der Bühne stehen',
        'Ding an einem Ort absetzen (Ersatzglocke ans Ufer = SACHE an Orts-ID) als Auslöser eines Auftritts',
        'Schützling (ward) im Gefolge, genau einer je Vertrag',
        'TABU über den Ausgang der Auftraggeber (Wendel oder Merrit von Alaric getötet → kein Vollweg)',
        'TABU über die Felder einer Stätte (ein Feld der Krypta von Alaric aufgelöst → kein Weg der Fährleute)',
        'Folgemodul einer Lage: voraussetzung { vertrag } statt Datum']
}

export function vertrag() {
  const merrit = `${Q}.merrit`, ersatz = `${Q}.ersatzglocke`, toten = `${Q}.totenglocke`
  const tot = id => ({ frage: 'AUSGANG', ziel: id, wie: ['getoetet'] })
  const ertrunkene = [1, 2].map(i => ({ id: `ertrunken${i}`, frage: 'AUSGANG', ziel: `${Q}.ertrunkener${i}`, wie: ['getoetet', 'geflohen'],
    frei: true, sichtbar: false, text: 'Die Ertrunkenen zerschlagen oder ins Wasser zurücktreiben' }))
  return {
    id: 'zwei_fluten_bellwater', titel: meta.titel, halle: H, art: 'ereignis', stufe: 6, typ: 'standard',
    exklusiv: [`ort:${KRYPTA}`, `ebene:${STAETTE}`, `person:${merrit}`],
    schritte: [
      { id: 'stein', frage: 'ORT', ort: STEIN, name: 'der Läutstein', text: 'Am Läutstein an der Glockenfurt horchen, wenn das Wasser fällt' },
      { id: 'wort', frage: 'WAHL', optionen: ['lodge', 'faehrleute'], nach: 'stein', frei: true, sichtbar: false,
        text: 'Wem gibt Alaric sein Wort: der Grey Lodge oder den Fährleuten?' },
      // Weg der Lodge: Einmalstätte räumen, die Totenglocke heraus
      { id: 'krypta', frage: 'ORT', ort: KRYPTA, name: 'die Bellwater Crypt', frei: true, sichtbar: false, text: 'In die Bellwater Crypt' },
      { id: 'raeumen', frage: 'AUSGANG', ebene: STAETTE, frei: true, sichtbar: false, text: 'Das Gewölbe räumen (Einmalstätte, kehrt nicht wieder)' },
      { id: 'totenglocke', frage: 'SACHE', sache: toten, frei: true, sichtbar: false, text: 'Die Totenglocke am Gildenschalter abgeben' },
      // Weg der Fährleute: Merrit ans Ufer, Ersatzglocke setzen, die Ertrunkenen abwehren (in dieser Reihenfolge)
      { id: 'ufer', frage: 'ORT', ort: UFER, mit: merrit, sichtbar: false, text: 'Merrit mit der Ersatzglocke ans Ufer vor der Krypta bringen' },
      { id: 'gesetzt', frage: 'SACHE', sache: ersatz, an: UFER, sichtbar: false, text: 'Die Ersatzglocke am Ufer aufhängen' },
      ...ertrunkene
    ],
    buehne: [
      { nach: 'stein',
        fakt: 'Am Läutstein fällt das Wasser, und flussab schlägt dumpf eine Glocke unter der Bellwater Crypt. Am Stein warten zwei: ' +
          'Bruder Wendel von der Grey Lodge, der das Gewölbe räumen und die Totenglocke herausholen lassen will, und Merrit, ' +
          'Glockengießerin vom Red Nails, mit einer neuen, geweihten Glocke auf dem Handkarren. Die Fährleute zahlen ihr, damit am Ufer ' +
          'eine Glocke läutet, wenn das Wasser fällt, und die alte unten schweigen darf.',
        zeigt: ['wort', 'krypta', 'raeumen', 'totenglocke', 'ufer', 'gesetzt'],
        schafft: [{ t: 'wesen', id: `${Q}.wendel`, name: 'Bruder Wendel', vorlage: 'commoner', rolle: 'auftraggeber' },
                  { t: 'wesen', id: merrit, name: 'Merrit', vorlage: 'laborer', rolle: 'schuetzling' },
                  { t: 'ding', id: ersatz, name: 'Geweihte Ersatzglocke', halter: merrit }] },
      { nach: 'krypta',
        fakt: 'Im Gewölbe der Bellwater Crypt steht das Wasser hüfthoch. An einem Balken schwingt die alte Totenglocke in der Strömung; ' +
          'zwischen den Grabnischen richten sich Ertrunkene auf, und hinten im Dunkel wartet einer, den die Fährleute den Glöckner nennen.',
        schafft: [{ t: 'ding', id: toten, name: 'Totenglocke der Bellwater Crypt', halter: KRYPTA }] },
      { nach: 'gesetzt',
        fakt: 'Als die neue Glocke am Ufer zum ersten Mal schlägt, steigen zwei Ertrunkene aus dem Fluss und waten auf sie zu. ' +
          'Merrit hält das Seil und zählt die Schläge.',
        zeigt: ertrunkene.map(x => x.id),
        schafft: [1, 2].map(i => ({ t: 'wesen', id: `${Q}.ertrunkener${i}`, name: 'Ertrunkener', familie: 'skeleton', gebiet: 'vale-09c', stufe: 6, rolle: 'gegner' })) }
    ],
    // Wer einen der beiden Auftraggeber am Läutstein erschlägt, bekommt von keinem den Vollweg (die Lodge zahlt kein Blut von Lebenden).
    // Das Wort an die Fährleute heißt: Die alte Glocke unten darf schweigen. Wer danach (oder davor, nach der Annahme) im Gewölbe
    // kämpft, hat es gebrochen (Kern v2.1, Regel 16: AUSGANG über ein Feld als Tabu; v2.2 R29: Feld-Tabus zählen ab der Annahme).
    // Ein Ertrunkener, den Alaric erst zurücktreibt und dann doch erschlägt, ist ein Wortbruch (R22) und zählt für keinen Schritt.
    wege: [
      { id: 'lodge', name: 'Ruhe für die Toten (Grey Lodge)', braucht: ['stein', 'wort', 'raeumen', 'totenglocke'], wahl: { wort: 'lodge' },
        tabu: [tot(`${Q}.wendel`), tot(merrit)], gold: 170, xp: 900 },
      { id: 'faehrleute', name: 'Die Ersatzglocke läutet (Fährleute)', braucht: ['stein', 'wort', 'ufer', 'gesetzt', ...ertrunkene.map(x => x.id)],
        wahl: { wort: 'faehrleute' }, tabu: [tot(`${Q}.wendel`), { frage: 'AUSGANG', ebene: STAETTE, feld: '*', von: 'pc' }], gold: 160, xp: 900 }
    ],
    teil: { id: 'teil', name: 'Nur die Totenglocke', braucht: ['stein', 'totenglocke'], gold: 85, xp: 450 }
  }
}

/** Die Einmalstätte, wie der Planer sie mit dem Aushang anlegt (aushang.v.staetten): eigene Instanz, keine Erneuerung (einmal).
 *  Der Glöckner ist ein Feld, kein Bühnenwesen; kein Weg fragt nach ihm einzeln, darum keine Kopplung (wesen).
 *  `ort` nennt den Engine-Ort der Stätte (die Krypta), damit ein Kern Feldereignisse von Alaric an die Anwesenheit binden kann
 *  (wie R19 bei Bühnenwesen); Kern v2.2 wertet ihn noch nicht aus (offen, siehe Angriffstest „Gewölbe aus der Ferne“). */
export const staette = () => ({ [STAETTE]: { instanz: 1, ort: meta.staette.ort, felder: [...meta.staette.felder], kopf: meta.staette.kopf, einmal: true,
  geraeumt: null, fortschritt: {}, feldPos: {} } })
