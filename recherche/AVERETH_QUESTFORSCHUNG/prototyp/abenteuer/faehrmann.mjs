// Einzelgegner mit drei Lösungswegen und einer echten Entscheidung (Referenz kern/beispiele.mjs „faehrmann“, verlegt und geschärft).
// Crownheart · Crownmeet · Silt Tongue: Zungenfähre am Flussdamm Crownheart–Maltrow, wo zwei Flüsse zusammenkommen.
// Der Fährmann hat seinen eigenen Pegelstein höher gemeißelt als den Kronpegel und nimmt Flutgeld. Gericht, Vergleich oder Beseitigt.
const H = 'town.crownheart'
const FAEHRE = 'ort.vale-10c.zungenfaehre'          // organischer Ort an der Spitze der Silt Tongue, am Flussdamm
const MASS = 'ort.vale-10a.house-of-measures'       // Siedlungsanker von Crownheart: „Gewichte und Pegelbriefe“
const Q = 'q.faehrmann'

export const meta = {
  id: 'faehrmann', titel: 'Der Fährmann von der Silt Tongue', halle: H, reich: 'vale', gebiet: 'vale-10c',
  orte: [{ id: H, name: 'Crownheart', quelle: 'atlas' }, { id: 'vale-10c', name: 'Silt Tongue', quelle: 'atlas' },
         { id: FAEHRE, name: 'Zungenfähre an der Silt Tongue', quelle: 'organisch' },
         { id: MASS, name: 'House of Measures', quelle: 'atlas', anker: H }, { id: 'town.maltrow', name: 'Maltrow', quelle: 'atlas' }],
  art: 'kopfgeld', rang: 'F', stufe: 7, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: true,
  voraussetzung: null, folgt: [], fassungen: null,
  aushang: 'An der Zungenfähre, wo der Flussdamm nach Maltrow über die Silt Tongue setzt, nimmt der Fährmann Harl Voss seit der ' +
    'braunen Flut Flutgeld, den dreifachen Fährlohn. Sein Pegelstein zeigt Hochwasser, der Kronpegel daneben nicht. Das House of ' +
    'Measures will ihn vor seiner Waage sehen, die Mälzerfuhren aus Maltrow wollen ihr Geld zurück. Lebend zahlt mehr. ' +
    '— Waagmeisterin Isolde Penn, House of Measures, Crownheart',
  ohneEingreifen: 'Nach Ablauf des Aushangs schickt das House of Measures zwei Pegelschreiber mit einer Kronwache an die Fähre. Voss ' +
    'schlägt seinen Stein selbst ab und zahlt eine Buße an die Krone; die Fuhrleute sehen ihr Flutgeld nie wieder. Niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-212: Harl Voss ist eine Person als Vertragsziel (Pegelfälscher, Weg „Beseitigt“ zahlt für seinen Tod); braucht die ' +
    'Öffnung für Gesetzlose als Ziele',
    'ENT-212: Die zwei Fährknechte stehen als Menschen (laborer) mit der Rolle Gegner auf der Bühne, ohne selbst Vertragsziel zu sein ' +
      'und ohne eigene Untat. Zu klären ist, ob menschliche Bühnengegner neben einem Personenziel zulässig sind (wie Corvin Lisk ' +
      'in „Die Glocke unter dem Vigil Field“); kein Weg zahlt für sie, keiner verlangt ihren Tod',
    'Gerichtsbarkeit: Dass das House of Measures über gefälschte Pegel richtet, folgt aus „Gewichte und Pegelbriefe“ und „Der letzte ' +
    'Kronpegel bestimmt die Höhe der Zölle“; ein eigenes Pegelgericht ist Autorensetzung und braucht eine Bestätigung'],
  neu: ['Kapitulation von Personen (surrender.js) als Vertragsausgang; Bühnenauftritt, der vom Ausgang „ergeben“ ausgelöst wird (Voss’ Angebot)',
        'Gefangener als Schützling (captive) im Gefolge, an die Engine-Reise gebunden; genau einer je Vertrag',
        'WAHL als getippter Befehl, erst nach dem Engine-Ausgang möglich (Urteil nach der Kapitulation); das gegebene Urteil als TABU für „Beseitigt“',
        'Tod eines Gefangenen mit Urheber (Wortbruch, ende/stirbt von): durch Alaric verbaut er Waage, Vergleich und „Beseitigt“, durch Fremde nicht',
        'Engine-Ort für Bühnenwesen: Kampf, Kapitulation und Gefolge nur am Ort der Person (Kern v2.2 R19); Nehmen nur, wo das Ding liegt (R20)',
        'Organischer Ort an einem Atlasweg (Fähre am Flussdamm, ENT-478/483); Siedlungsanker als Zielort']
}

export function vertrag() {
  const voss = `${Q}.voss`
  return {
    id: 'faehrmann', titel: meta.titel, halle: H, art: 'kopfgeld', stufe: 7, typ: 'standard',
    exklusiv: [`person:${voss}`],
    schritte: [
      { id: 'faehre', frage: 'ORT', ort: FAEHRE, name: 'die Zungenfähre', text: 'Zur Zungenfähre an der Silt Tongue' },
      { id: 'gestellt', frage: 'AUSGANG', ziel: voss, wie: ['ergeben'], frei: true, sichtbar: false, text: 'Harl Voss zur Aufgabe bringen' },
      { id: 'erschlagen', frage: 'AUSGANG', ziel: voss, wie: ['getoetet'], frei: true, sichtbar: false, text: 'Harl Voss erschlagen' },
      { id: 'urteil', frage: 'WAHL', optionen: ['vor_gericht', 'vergleich'], nach: 'gestellt', frei: true, sichtbar: false,
        text: 'Über Voss entscheiden: vor die Waage in Crownheart oder Vergleich mit den Fuhrleuten' },
      { id: 'gericht', frage: 'ORT', ort: MASS, mit: voss, frei: true, sichtbar: false, text: 'Voss vor das House of Measures in Crownheart bringen' },
      { id: 'kasse', frage: 'SACHE', sache: `${Q}.kasse`, frei: true, sichtbar: false, text: 'Die Flutgeldkasse am Gildenschalter abgeben' }
    ],
    buehne: [
      { nach: 'faehre',
        fakt: 'An der Zungenfähre stehen zwei Pegelsteine: der Kronpegel mit dem Siegel des House of Measures und daneben Voss’ eigener, ' +
          'eine Handbreit höher gemeißelt. Harl Voss lehnt mit der Stakstange am Fährhaus, zwei Knechte halten die Fährkette, seine ' +
          'Tochter Ilka stakt das Floß. Unter der Bank im Fährhaus steht die eisenbeschlagene Flutgeldkasse.',
        zeigt: ['gestellt', 'erschlagen', 'kasse'],
        schafft: [
          { t: 'wesen', id: voss, name: 'Harl Voss', vorlage: 'laborer', gebiet: 'vale-10c', stufe: 7, rolle: 'gegner' },
          { t: 'wesen', id: `${Q}.knecht1`, name: 'Fährknecht', vorlage: 'laborer', gebiet: 'vale-10c', stufe: 5, rolle: 'gegner' },
          { t: 'wesen', id: `${Q}.knecht2`, name: 'Fährknecht', vorlage: 'laborer', gebiet: 'vale-10c', stufe: 5, rolle: 'gegner' },
          { t: 'ding', id: `${Q}.kasse`, name: 'Flutgeldkasse der Zungenfähre', halter: FAEHRE }] },
      { nach: 'gestellt',
        fakt: 'Voss wirft die Stange ins Schilf und hebt die Hände. Er bietet einen Vergleich an: das Flutgeld zurück an die Fuhrleute, ' +
          'den falschen Stein schlägt er selbst ab, und die Fähre bleibt bei Ilka und ihm. Sonst geht er mit nach Crownheart.',
        zeigt: ['urteil', 'gericht'], schafft: [] }
    ],
    wege: [
      { id: 'gericht', name: 'Vor die Waage gebracht', braucht: ['faehre', 'gestellt', 'urteil', 'gericht'], wahl: { urteil: 'vor_gericht' }, gold: 200, xp: 1050 },
      { id: 'vergleich', name: 'Vergleich: Flutgeld zurück', braucht: ['faehre', 'gestellt', 'urteil', 'kasse'], wahl: { urteil: 'vergleich' }, gold: 160, xp: 1050 },
      // Wortbruch (Kern v2.2, R22): Tötet Alaric Voss nach dessen Kapitulation oder nach dessen Flucht vor ihm, ist der wirksame
      // Ausgang „getötet“ mit wortbruch. Er verbaut Gericht und Vergleich („nach der Aufgabe getötet“) und erfüllt „erschlagen“ nicht,
      // denn kein Schritt trägt `wortbruch: true`: Kein Weg zahlt für eine Hinrichtung (bewusst, Standard v2.2). Das Urteil als TABU
      // bleibt als zweites Schloss: Wer ein Urteil gesprochen hat, rechnet keinen Toten als „Beseitigt“ ab.
      { id: 'beseitigt', name: 'Beseitigt', braucht: ['faehre', 'erschlagen'], tabu: [{ frage: 'WAHL', id: 'urteil' }], gold: 130, xp: 1050 }
    ],
    teil: { id: 'teil', name: 'Nur die Flutgeldkasse', braucht: ['faehre', 'kasse'], gold: 100, xp: 525 }
  }
}
