// Jagd oder Umsiedlung (D1 §3.5): Kristallkäferbrut am Moult Shelf. Zwei ehrliche Vollwege mit eigenem Lohn und eigener Folge:
// vier Käfer erlegen (Population) oder den Brutstein in der Hand an die Low Window tragen und an der Ader einsetzen.
// Glassmere · Spring Hills · Singing Banks (Moult Shelf „Brut der Kristallkäfer“) → The Waterglass (The Low Window „Blick in die Kristallader“).
const H = 'town.glassmere'
const SHELF = 'cael.moult-shelf'
const FENSTER = 'cael.the-low-window'
const Q = 'q.kristallbrut'
const STEIN = `${Q}.brutstein`

export const meta = {
  id: 'kristallbrut', titel: 'Kristallbrut am Moult Shelf', halle: H, reich: 'cael', gebiet: 'cael-05d',
  orte: [{ id: H, name: 'Glassmere', quelle: 'atlas' }, { id: SHELF, name: 'Moult Shelf', quelle: 'atlas' },
         { id: 'cael-05d', name: 'Singing Banks', quelle: 'atlas' }, { id: FENSTER, name: 'The Low Window', quelle: 'atlas' },
         { id: 'cael-05c', name: 'The Waterglass', quelle: 'atlas' },
         { id: 'ort.cael-06c.even-edge', name: 'Even Edge', quelle: 'atlas', anker: H }],
  art: 'jagd', rang: 'F', stufe: 4, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: false,
  voraussetzung: null,
  // Die Wahl hat Folgen am Brett: Wer umsiedelt, weckt die Ader (Singnacht); wer ausdünnt, macht die Halde frei für neue Grabungen (Pegel).
  folgt: [{ wenn: { weg: 'umgesiedelt' }, oeffnet: 'singnacht' }, { wenn: { weg: 'ausgeduennt' }, oeffnet: 'pegel_spill_house' }],
  fassungen: null,
  aushang: 'Am Moult Shelf über den Singing Banks hat eine Kristallkäferbrut die Abraumhalde der Pächter besetzt. Die Pächter wollen ' +
    'sie weg. Even Edge will sie lebend, denn Kristallkäfer brauchen wachsenden Kristall, und die Ader hinter der Low Window verödet ' +
    'ohne Brut. Bezahlt wird beides: vier erlegte Käfer oder der Brutstein heil an der Low Window. Die Blue Academy bittet um Letzteres. ' +
    '— Even Edge, Ankauf von Rohkristall, Glassmere',
  ohneEingreifen: 'Nach Ablauf des Aushangs schütten die Pächter eine neue Halde weiter unten am Ufer auf und lassen die Brut in Ruhe; ' +
    'Even Edge kauft ein Jahr lang weniger Rohkristall. Niemand kommt dadurch zu Schaden.',
  kanon: [],
  neu: ['Ortsgebundene Jagdpopulation: Kristallkäfer am Moult Shelf zählen als Population der Singing Banks (die 3C-Familie dort ist ' +
        'Wasserschatten, die Leitfauna Felsottern und Schleime); die Engine muss die Brut als Fundort-Population führen',
        'Wächter-Auftritt beim Aufnehmen einer Ankersache (Bühne nach SACHE, am Ort des Aufnehmens: Kern v2.2 R19), die Wächter zählen nie ' +
        'zur Population. Echte Verfolger, die mit dem Stein mitreisen, kann die Bühne nicht schaffen (sie setzt Wesen an den Auftrittsort, ' +
        'nicht ins Gefolge); die Engine müsste ihr Folgen selbst buchen',
        'Ankunft mit einer Ankersache in der Hand zum Ereigniszeitpunkt (ORT traegt) und Einsetzen am Ort (SACHE an Orts-ID mit Anwesenheitsprüfung)']
}

const kaefer = n => ({ t: 'wesen', id: `${Q}.waechter${n}`, name: 'Brutwächter (Kristallkäfer)', familie: 'arthropod', gebiet: 'cael-05d', stufe: 4, rolle: 'gegner' })

export function vertrag() {
  return {
    id: 'kristallbrut', titel: meta.titel, halle: H, art: 'jagd', stufe: 4, typ: 'standard',
    exklusiv: [`ding:${STEIN}`, `ort:${SHELF}`],
    schritte: [
      { id: 'shelf', frage: 'ORT', ort: SHELF, name: 'Moult Shelf', text: 'Zum Moult Shelf über den Singing Banks' },
      { id: 'jagd', frage: 'AUSGANG', familie: 'arthropod', gebiet: 'cael-05d', n: 4, minStufe: 4, frei: true, sichtbar: false,
        text: 'Die Brut ausdünnen: vier Kristallkäfer in den Singing Banks erlegen' },
      { id: 'stein', frage: 'SACHE', sache: STEIN, frei: true, sichtbar: false, text: 'Den Brutstein aufnehmen' },
      { id: 'fenster', frage: 'ORT', ort: FENSTER, traegt: STEIN, name: 'The Low Window', sichtbar: false,
        text: 'Mit dem Brutstein in der Hand an der Low Window ankommen' },
      { id: 'gesetzt', frage: 'SACHE', sache: STEIN, an: FENSTER, sichtbar: false, text: 'Den Brutstein an der Kristallader einsetzen' }
    ],
    buehne: [
      { nach: 'shelf',
        fakt: 'Der Moult Shelf ist eine Halde aus grauem Schiefer über dem flachen Ufer der Singing Banks. Zwischen den Brocken glitzern ' +
          'abgestreifte Panzer, und mitten darin liegt der Brutstein: ein kopfgroßer Kristallklumpen, warm wie ein Ofenstein, besetzt mit ' +
          'Gelegen. Die Spaten der Pächter stecken noch im Abraum; über den Hang kriechen Kristallkäfer.',
        zeigt: ['jagd', 'stein', 'fenster', 'gesetzt'],
        schafft: [{ t: 'ding', id: STEIN, name: 'Brutstein vom Moult Shelf', halter: SHELF }] },
      { nach: 'stein',
        // Kern v2.2 R19: Bühnenwesen stehen am Ort ihres Auftritts. Die Wächter stellen sich am Shelf in den Weg; sie reisen nicht mit.
        fakt: 'Kaum liegt der Brutstein in Alarics Armen, klackern ringsum die Panzer. Zwei ausgewachsene Brutwächter lösen sich vom Hang ' +
          'und stellen sich zwischen ihn und den Bruchpfad.',
        zeigt: [], schafft: [kaefer(1), kaefer(2)] }],
    wege: [
      { id: 'umgesiedelt', name: 'Brut umgesiedelt', braucht: ['shelf', 'fenster', 'gesetzt'], gold: 150, xp: 600 },
      { id: 'ausgeduennt', name: 'Brut ausgedünnt', braucht: ['shelf', 'jagd'], gold: 120, xp: 600 }
    ],
    teil: { id: 'teil', name: 'Nur der Brutstein am Schalter', braucht: ['shelf', 'stein'], gold: 75, xp: 300 }
  }
}
