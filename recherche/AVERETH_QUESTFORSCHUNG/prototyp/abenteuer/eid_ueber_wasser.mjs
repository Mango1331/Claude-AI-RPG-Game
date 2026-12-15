// Grenzauftrag, Geleit mit Frist (D3 §3.6): genau ein Schützling (die Eidzeugin), ein Überfall an der Kiesfurt der Königsstraße,
// ein Bürge im Last Share, der den Überfall entschärfen kann. Drei ehrliche Vollwege mit eigenem Lohn und eine Teilstufe bei Verspätung.
// Blackgate (Contract Court, Last Share) → Königsstraße → The Divides (Kiesfurt) → Cairnwall → Blue Cinder → Kupferweg → Stairfoot.
const H = 'town.blackgate'
const GERICHT = 'ort.dusk-08a.contract-court'
const LASTSHARE = 'ort.dusk-08a.last-share'
const FURT = 'ort.dusk-06c.kiesfurt'
const STAIRFOOT = 'town.stairfoot'
const Q = 'q.eid_ueber_wasser'
const ISHKE = `${Q}.ishke`, RUSK = `${Q}.rusk`, MARKE = `${Q}.buergschaftsmarke`
const VARR = `${Q}.varr`, SOLDBRIEF = `${Q}.soldbrief`
// „Vor dem Neumond“: bis Tag 4, 18 Uhr (Minuten ab Aushangtag 1; der Planer verschiebt die Frist mit dem Aushang).
export const FRIST = 3 * 1440 + 18 * 60

export const meta = {
  id: 'eid_ueber_wasser', titel: 'Der Eid über dem Wasser', halle: H, reich: 'dusk', gebiet: 'dusk-06c',
  orte: [{ id: H, name: 'Blackgate', quelle: 'atlas' }, { id: STAIRFOOT, name: 'Stairfoot', quelle: 'atlas' },
         { id: 'dusk-06c', name: 'The Divides', quelle: 'atlas' }, { id: FURT, name: 'Kiesfurt der Königsstraße in den Divides', quelle: 'organisch' },
         { id: GERICHT, name: 'Contract Court', quelle: 'atlas', anker: H }, { id: LASTSHARE, name: 'Last Share', quelle: 'atlas', anker: H },
         { id: 'town.cairnwall', name: 'Cairnwall', quelle: 'atlas' }, { id: 'town.threadwell', name: 'Threadwell', quelle: 'atlas' }],
  art: 'geleit', rang: 'F', stufe: 8, typ: 'dangerous', seltenheit: 'gewoehnlich', dauer: 3, kampfPflicht: false,
  voraussetzung: null, folgt: [], fassungen: null,
  aushang: 'Ishke von Threadwell, Eidzeugin der Koboldfamilien, muss vor dem Neumond an den Sinterstufen von Stairfoot stehen. Dort wird der ' +
    'Quelleneid zwischen dem Fort von Cairnwall und den Steinbrechern von Stairfoot erneuert. Die Zeugin reist nicht allein. Bürge: das ' +
    'Vertragsgericht. Route: Königsstraße über Cairnwall bis Blue Cinder, dann der Kupferweg. — Richterin Merrow, Contract Court, Blackgate',
  ohneEingreifen: 'Nach Ablauf des Aushangs gibt das Vertragsgericht Ishke zwei Gerichtsdiener mit; sie reisen über den Wachkamm und kommen zum ' +
    'nächsten Neumond an, der Eid wird einen Mond später erneuert. Niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-212: Hauptmann Varr und seine Söldner sind Personen als Gegner; der Weg „Auftraggeber benannt“ verlangt Varrs Kapitulation ' +
          '(Tat: bezahlter Überfall auf eine Zeugin unter Gerichtsgeleit, ohne Eid- oder Paktschutz)',
          'ENT-293/301: Ishke ist eine Koboldin als Person, Eidzeugin und Schützling; im Engine gelten Kobolde heute als Kreaturen ohne ' +
          'Kapitulation. Der Personenstatus der Kobolde (Threadwell: „Koboldfamilien kennen für jede Dampfader eine Ruhezeit“) ist zu entscheiden',
          'Grenzraum: Stairfoot liegt im Ashen Scale Dominion (Thorn Underfoot) und ist kein Engine-Ort; Blue Cinder, der Übergang zwischen ' +
          'Königsstraße und Kupferweg, hat im Atlas keine ID. Reisen ins Dominion und Grenzrecht brauchen eine Entscheidung'],
  neu: ['Geleit mit Frist (ORT mit Person und bis); Verspätung zahlt die Teilstufe, ohne Strafe',
        'Überfall an einer Wegmarke der Route (hier: Bühnenauftritt bei Ankunft an der Kiesfurt); die Engine erzwingt keine Route, ' +
        'der Umweg über den Wachkamm meidet die Furt',
        'Bürgenrecht als Begegnungsregel: Zeigt Alaric die Bürgschaftsmarke, zieht Varr ab (Engine-Ausgang „geflohen“); bedingte Auftritte ' +
        'kennt der Kern nur nach einer Wahl oder einem erfüllten Schritt (buehne wahl/ausser), das Abziehen ist ein Ausgang der Begegnung',
        'Kapitulierte Person nennt ihren Auftraggeber (Soldbrief als Beleg)',
        'Ankunft mit Person im Gefolge und Ding in der Hand zugleich (ORT mit + traegt): die Marke als Schild der Reise']
}

export function vertrag() {
  return {
    id: 'eid_ueber_wasser', titel: meta.titel, halle: H, art: 'geleit', stufe: 8, typ: 'dangerous',
    exklusiv: [`person:${ISHKE}`],
    schritte: [
      { id: 'gericht', frage: 'ORT', ort: GERICHT, name: 'Contract Court', text: 'Ishke von Threadwell am Contract Court übernehmen' },
      { id: 'buerge', frage: 'ORT', ort: LASTSHARE, name: 'Last Share', frei: true, sichtbar: false, text: 'Im Last Share den Bürgen der Söldner stellen' },
      { id: 'marke', frage: 'SACHE', sache: MARKE, frei: true, sichtbar: false, text: 'Die Bürgschaftsmarke nach dem Eid dem Contract Court vorlegen' },
      // Die Marke schützt nur, solange die Zeugin unterwegs ist: Sie zählt, wenn Alaric sie bei der Ankunft in Stairfoot trägt.
      // Erst nach dem Eid im Last Share geholt, ist sie ein Botengang ohne Tat (er zahlte vorher 300 statt 260).
      { id: 'schild', frage: 'ORT', ort: STAIRFOOT, mit: ISHKE, traegt: MARKE, bis: FRIST, name: 'Stairfoot', frei: true, sichtbar: false,
        text: 'Die Bürgschaftsmarke bis an die Sinterstufen bei dir tragen' },
      { id: 'furt', frage: 'ORT', ort: FURT, name: 'die Kiesfurt', frei: true, sichtbar: false, text: 'Die Kiesfurt der Königsstraße in den Divides passieren' },
      { id: 'varr', frage: 'AUSGANG', ziel: VARR, wie: ['ergeben'], frei: true, sichtbar: false, text: 'Hauptmann Varr zur Aufgabe bringen' },
      { id: 'soldbrief', frage: 'SACHE', sache: SOLDBRIEF, frei: true, sichtbar: false, text: 'Varrs Soldbrief mit dem Namen des Auftraggebers vorlegen' },
      { id: 'eid', frage: 'ORT', ort: STAIRFOOT, mit: ISHKE, bis: FRIST, name: 'Stairfoot', text: 'Ishke vor dem Neumond an die Sinterstufen von Stairfoot bringen' },
      { id: 'spaet', frage: 'ORT', ort: STAIRFOOT, mit: ISHKE, name: 'Stairfoot', frei: true, sichtbar: false, text: 'Ishke lebend nach Stairfoot bringen, auch nach dem Neumond' }
    ],
    buehne: [
      { nach: 'gericht',
        fakt: 'Im Contract Court übergibt Richterin Merrow die Eidzeugin Ishke von Threadwell, eine Koboldin mit Eidschnur und Kupfermarke am Hals. ' +
          '„Der Eid wird an den Sinterstufen erneuert, vor dem Neumond.“ Leiser: „Eine Kompanie hat sich für die Königsstraße anwerben lassen. ' +
          'Ohne benannten Bürgen gilt in Blackgate kein Soldvertrag, und wer für sie bürgt, sitzt im Last Share. Wer seine Marke trägt, ' +
          'trägt die Bürgschaft.“',
        zeigt: ['buerge', 'furt', 'spaet'],
        schafft: [{ t: 'wesen', id: ISHKE, name: 'Ishke von Threadwell', vorlage: 'commoner', gebiet: 'dusk-08a', stufe: 3, rolle: 'schuetzling' }] },
      { nach: 'buerge',
        fakt: 'Im Last Share, zwischen Wildbretwaagen und Fellstapeln, zählt Hagen Rusk Beuteanteile. Für Varrs Kompanie hat er gebürgt; die ' +
          'Bürgschaftsmarke hängt an seinem Gürtel. „Wer die Marke hat, hat die Bürgschaft. Ohne sie zahlt niemand Varrs Leuten einen Kupfer.“',
        zeigt: ['marke', 'schild'],
        schafft: [{ t: 'wesen', id: RUSK, name: 'Hagen Rusk, Beutemakler im Last Share', vorlage: 'commoner', gebiet: 'dusk-08a', stufe: 5, rolle: 'zeuge' },
                  { t: 'ding', id: MARKE, name: 'Bürgschaftsmarke der Kompanie Varr', halter: RUSK }] },
      { nach: 'furt',
        fakt: 'An der Kiesfurt, wo die Königsstraße die Divides quert, stehen drei Bewaffnete im knietiefen Wasser: Hauptmann Varr und zwei ' +
          'Söldner. „Die Koboldin bleibt diesseits. Du kannst weiter.“ In Varrs Gürtel steckt ein gesiegelter Soldbrief.',
        zeigt: ['varr', 'soldbrief'],
        schafft: [{ t: 'wesen', id: VARR, name: 'Hauptmann Varr', vorlage: 'adventurer', gebiet: 'dusk-06c', stufe: 8, rolle: 'gegner' },
                  { t: 'wesen', id: `${Q}.soeldner1`, name: 'Söldner der Kompanie Varr', vorlage: 'adventurer', gebiet: 'dusk-06c', stufe: 7, rolle: 'gegner' },
                  { t: 'wesen', id: `${Q}.soeldner2`, name: 'Söldnerin der Kompanie Varr', vorlage: 'adventurer', gebiet: 'dusk-06c', stufe: 7, rolle: 'gegner' },
                  { t: 'ding', id: SOLDBRIEF, name: 'Soldbrief mit dem Siegel des Quartiermeisters von Cairnwall', halter: VARR }] }],
    wege: [
      { id: 'auftraggeber', name: 'Eid erneuert, Auftraggeber benannt', braucht: ['gericht', 'varr', 'soldbrief', 'eid'], gold: 330, xp: 1800 },
      { id: 'buerge', name: 'Eid erneuert, Bürgschaft gelöst', braucht: ['gericht', 'marke', 'schild', 'eid'],
        tabu: [{ frage: 'AUSGANG', ziel: VARR, wie: ['getoetet'] }], gold: 300, xp: 1800 },
      { id: 'eid', name: 'Eid erneuert', braucht: ['gericht', 'eid'], gold: 260, xp: 1800 }
    ],
    teil: { id: 'teil', name: 'Zu spät, aber lebend in Stairfoot', braucht: ['gericht', 'spaet'], gold: 130, xp: 900 }
  }
}
