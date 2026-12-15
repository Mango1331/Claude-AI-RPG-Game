// Entscheidungspaar „Die Luchslinie“, Seite A (Schäfer). Waywain · Thornfell · Gorse Crown. Idee: D4 §3.3.
// Gegenstück: luchslinie_jagdhaus. Beide halten den Exklusivschlüssel lage:luchslinie:1: Wer eine Seite annimmt,
// nimmt die andere vom Brett; eine Aufgabe gibt sie wieder frei. Keine Seite ist böse, es sind zwei berechtigte Ansprüche.
const H = 'town.waywain'
const TRIEB = 'ort.dusk-02a.neuer-trieb'
// Gemeinsame Bühnen-ID der Lage: derselbe Schäfer Tobin auf beiden Seiten und in der Folge (luchslinie_folge).
const TOBIN = 'q.luchslinie.tobin'

export const meta = {
  id: 'luchslinie_schaefer', titel: 'Luchse am neuen Trieb', halle: H, reich: 'dusk', gebiet: 'dusk-02a',
  orte: [{ id: H, name: 'Waywain', quelle: 'atlas' }, { id: 'town.gorse', name: 'Gorse', quelle: 'atlas' },
         { id: 'dusk-02a', name: 'Gorse Crown', quelle: 'atlas' }, { id: TRIEB, name: 'Der neue Schaftrieb über Gorse Crown', quelle: 'organisch' }],
  art: 'jagd', rang: 'F', stufe: 5, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: true,
  voraussetzung: null,
  // Wer die Luchse erlegt, schließt die Lage: Die Bärin an der Kiesweide (luchslinie_folge) kommt nur nach der Jagdhaus-Seite.
  folgt: [],
  fassungen: null,
  lage: { id: 'luchslinie', stufe: 1, seite: 'schaefer', gegenstueck: 'luchslinie_jagdhaus', schluessel: 'lage:luchslinie:1' },
  aushang: 'Am neuen Schaftrieb über Gorse Crown sind drei Lämmer gerissen worden, die Spuren gehören zwei Luchsen. Tobin, Schäfer aus Gorse, ' +
    'zahlt für zwei erlegte Luchse aus Gorse Crown. Die Jagdhäuser sehen das nicht gern: Der Kamm ist seit jeher den Luchsen frei.',
  ohneEingreifen: 'Nimmt keiner eine Seite an, treibt Tobin die Herde zurück ins Tal; die Kammlinie bleibt frei und die Lage verläuft ohne Folge.',
  kanon: [],
  neu: ['Entscheidungspaar über den Exklusivschlüssel lage:luchslinie:1 (Annahme sperrt die Gegenseite, Aufgabe gibt sie frei)',
        'Populationsjagd mit Gebietsbindung an ein Teilgebiet (Gorse Crown) und Mindeststufe',
        'Gemeinsame Bühnen-ID einer Lage über mehrere Verträge (q.luchslinie.tobin)']
}

export function vertrag() {
  return {
    id: 'luchslinie_schaefer', titel: meta.titel, halle: H, art: 'jagd', stufe: 5, typ: 'standard',
    exklusiv: ['lage:luchslinie:1'],
    schritte: [
      { id: 'trieb', frage: 'ORT', ort: TRIEB, name: 'der neue Trieb über Gorse Crown', text: 'Zu Tobin an den neuen Trieb über Gorse Crown' },
      // Nur Engine-Luchse der Population zählen: in Gorse Crown, ab Stufe 4, von Alaric, nach der Annahme.
      { id: 'jagd', frage: 'AUSGANG', familie: 'feline', gebiet: 'dusk-02a', n: 2, minStufe: 4, wie: ['getoetet'], frei: true, text: 'Zwei Luchse in Gorse Crown erlegen' }
    ],
    buehne: [{ nach: 'trieb',
      fakt: 'Tobin wartet bei den Pferchen. Drei Lämmer liegen unter Tannenreisig; die Spuren zweier Luchse führen hinauf zur Kammlinie, ' +
        'wo die Kerbpfähle der Jagdhäuser stehen. „Zwei“, sagt Tobin, „und keinen mehr.“',
      schafft: [{ t: 'wesen', id: TOBIN, name: 'Tobin, Schäfer aus Gorse', rolle: 'auftraggeber' }] }],
    wege: [{ id: 'erlegt', name: 'Zwei Luchse erlegt', braucht: ['trieb', 'jagd'], gold: 130, xp: 750 }]
  }
}
