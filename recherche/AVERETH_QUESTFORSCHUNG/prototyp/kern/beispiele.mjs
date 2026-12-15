// Referenzverträge im Format v2 (Aushang → Vertrag). Dienen den Kerntests und als Formatvorlage für Abenteuer.
// IDs der Bühne: q.<vertrag>.<rolle> – aus dem Vertrag abgeleitet, daher bei Swipe/Edit/Reload identisch.

export const HALLE = 'halle.blackgate'

/** Rettung mit Geleit, Teilstufe über ein Beweisstück. Blackgate · East Watch Flats. */
export const laternen = () => ({
  id: 'laternen', titel: 'Die Laternenfünf kehren nicht zurück', halle: HALLE, art: 'rettung', stufe: 6, typ: 'standard',
  exklusiv: ['person:q.laternen.tamsin'],
  schritte: [
    { id: 'huette', frage: 'ORT', ort: 'ort.schaeferhuette', name: 'die Schäferhütte an den East Watch Flats', text: 'Die letzte Rast der Laternenfünf finden' },
    { id: 'heim', frage: 'ORT', ort: HALLE, mit: 'q.laternen.tamsin', text: 'Tamsin lebend nach Blackgate bringen', sichtbar: false },
    { id: 'abzeichen', frage: 'SACHE', sache: 'q.laternen.abzeichen', frei: true, text: 'Das Kompanieabzeichen bergen', sichtbar: false }
  ],
  buehne: [{ nach: 'huette', fakt: 'In der Hütte liegt Tamsin Reed, verwundet; das Abzeichen der Fünf hängt an ihrem Gurt.', zeigt: ['heim', 'abzeichen'],
    schafft: [{ t: 'wesen', id: 'q.laternen.tamsin', name: 'Tamsin Reed', rolle: 'schuetzling' },
              { t: 'ding', id: 'q.laternen.abzeichen', name: 'Abzeichen der Laternenfünf', halter: 'q.laternen.tamsin' }] }],
  wege: [{ id: 'gerettet', name: 'Tamsin heimgebracht', braucht: ['huette', 'heim'], gold: 180, xp: 900 }],
  teil: { id: 'teil', name: 'Nur das Abzeichen', braucht: ['huette', 'abzeichen'], gold: 90, xp: 450 }
})

/** Populationsjagd. Duskreach · Dusk-02c. */
export const woelfe = (id = 'woelfe', n = 3) => ({
  id, titel: 'Wölfe an den Schafkoppeln', halle: HALLE, art: 'jagd', stufe: 5, typ: 'standard',
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'wolf', gebiet: 'dusk-02c', n, minStufe: 4, text: `${n} Wölfe erlegen` }],
  wege: [{ id: 'voll', name: 'Rudel ausgedünnt', braucht: ['jagd'], gold: 120, xp: 750 }]
})

/** Räumung einer Dungeonebene. */
export const raeumung = (id = 'moos1') => ({
  id, titel: 'Mossback Warrens, erste Ebene', halle: HALLE, art: 'raeumung', stufe: 5, typ: 'standard',
  exklusiv: ['ebene:mossback.1'],
  schritte: [{ id: 'raeumen', frage: 'AUSGANG', ebene: 'mossback.1', text: 'Die erste Ebene räumen' }],
  wege: [{ id: 'voll', name: 'Geräumt', braucht: ['raeumen'], gold: 180, xp: 750 }]
})

/** Einzelgegner mit drei Lösungswegen und einer echten Entscheidung. Valedorn · Greywater. */
export const faehrmann = () => ({
  id: 'faehr', titel: 'Der Fährmann von Greywater', halle: HALLE, art: 'kopfgeld', stufe: 7, typ: 'standard',
  exklusiv: ['person:q.faehr.voss'],
  schritte: [
    { id: 'furt', frage: 'ORT', ort: 'ort.greywater', text: 'Zur Furt von Greywater' },
    { id: 'gestellt', frage: 'AUSGANG', ziel: 'q.faehr.voss', wie: ['ergeben'], frei: true, text: 'Voss zur Aufgabe bringen' },
    { id: 'erschlagen', frage: 'AUSGANG', ziel: 'q.faehr.voss', wie: ['getoetet'], frei: true, text: 'Voss erschlagen' },
    { id: 'urteil', frage: 'WAHL', optionen: ['vor_gericht', 'vergleich'], nach: 'gestellt', frei: true, text: 'Über Voss entscheiden' },
    { id: 'gericht', frage: 'ORT', ort: HALLE, mit: 'q.faehr.voss', frei: true, text: 'Voss vor das Gildengericht bringen' }
  ],
  buehne: [{ nach: 'furt', fakt: 'An der Furt wartet der Fährmann Voss mit zwei Knechten.', schafft: [{ t: 'wesen', id: 'q.faehr.voss', name: 'Voss', rolle: 'gegner' }] }],
  wege: [
    { id: 'gericht', name: 'Vor Gericht gebracht', braucht: ['furt', 'gestellt', 'urteil', 'gericht'], wahl: { urteil: 'vor_gericht' }, gold: 220, xp: 1050 },
    { id: 'vergleich', name: 'Vergleich geschlossen', braucht: ['furt', 'gestellt', 'urteil'], wahl: { urteil: 'vergleich' }, gold: 120, xp: 1050 },
    { id: 'beseitigt', name: 'Beseitigt', braucht: ['furt', 'erschlagen'], gold: 150, xp: 1050 }
  ]
})

/** Wache bis zu einer Zeit mit Schützling. Valedorn · Pippin. */
export const wache = () => ({
  id: 'wache', titel: 'Nachtwache im Obstgarten', halle: HALLE, art: 'wache', stufe: 3, typ: 'standard',
  schritte: [{ id: 'posten', frage: 'ORT', ort: 'ort.pippin.obstgarten', halten: { bis: 24 * 60 + 6 * 60, schuetzling: 'bauer.pell' }, text: 'Bis zum Morgen bei Bauer Pell wachen' }],
  wege: [{ id: 'voll', name: 'Die Nacht gehalten', braucht: ['posten'], gold: 60, xp: 450 }]
})

/** Bergung mit Übergabe am Schalter. Valedorn · Alder Vale. */
export const zaehlbuch = () => ({
  id: 'buch', titel: 'Das Zählbuch des Wardens', halle: HALLE, art: 'bergung', stufe: 4, typ: 'standard',
  schritte: [
    { id: 'kapelle', frage: 'ORT', ort: 'ort.alder.kapelle', text: 'Zur Kapelle in Alder Vale' },
    { id: 'buch', frage: 'SACHE', sache: 'q.buch.zaehlbuch', text: 'Das Zählbuch an die Gilde bringen', sichtbar: false }
  ],
  buehne: [{ nach: 'kapelle', fakt: 'Unter dem Altartuch liegt das Zählbuch, das Siegel unversehrt.', zeigt: ['buch'],
    schafft: [{ t: 'ding', id: 'q.buch.zaehlbuch', name: 'Zählbuch des Wardens', halter: 'ort.alder.kapelle' }] }],
  wege: [{ id: 'voll', name: 'Abgeliefert', braucht: ['kapelle', 'buch'], gold: 110, xp: 600 }]
})

/** Rettung mit Zeitfenster: Das Fenster schließt den Weg, es tötet niemanden (ENT-65). */
export const floesser = () => ({
  id: 'floss', titel: 'Sechs Flößer, ein Floß', halle: HALLE, art: 'rettung', stufe: 6, typ: 'standard',
  schritte: [
    { id: 'insel', frage: 'ORT', ort: 'ort.snappers_reach', bis: 2 * 1440 + 18 * 60, text: 'Snappers Reach erreichen, solange das Wasser steht' },
    { id: 'heim', frage: 'ORT', ort: HALLE, mit: 'q.floss.oda', text: 'Oda nach Hause bringen', sichtbar: false }
  ],
  buehne: [{ nach: 'insel', fakt: 'Auf der Schlammbank kauert Oda, die Flößerin.', zeigt: ['heim'], schafft: [{ t: 'wesen', id: 'q.floss.oda', name: 'Oda', rolle: 'schuetzling' }] }],
  wege: [{ id: 'voll', name: 'Heimgebracht', braucht: ['insel', 'heim'], gold: 160, xp: 900 }],
  folge_bei_fensterschluss: 'Die Grey Pennants holen die Flößer selbst vom Wasser; die Gilde verliert die Sache, niemand stirbt dadurch.'
})

/** Entscheidungspaar einer Lage: zwei Aushänge, ein Exklusivschlüssel. */
export const luchsSchaefer = () => ({
  id: 'luchs_s', titel: 'Luchse an der Hochweide (Schäfer)', halle: HALLE, art: 'jagd', stufe: 5, typ: 'standard',
  exklusiv: ['lage:luchslinie:1'],
  schritte: [{ id: 'jagd', frage: 'AUSGANG', familie: 'feline', gebiet: 'dusk-03b', n: 2, text: '2 Luchse erlegen' }],
  wege: [{ id: 'voll', name: 'Luchse erlegt', braucht: ['jagd'], gold: 110, xp: 750 }]
})
export const luchsJagdhaus = () => ({
  id: 'luchs_j', titel: 'Die Herde umlenken (Jagdhaus)', halle: HALLE, art: 'geleit', stufe: 5, typ: 'standard',
  exklusiv: ['lage:luchslinie:1'],
  // FORMAT §1.1: kein Vertrag nur aus einfachen Orten – die Herde tritt am Pferch auf und muss mit zur Winterweide (Geleit).
  schritte: [
    { id: 'pferch', frage: 'ORT', ort: 'ort.hochweide', text: 'Zum Pferch an der Hochweide' },
    { id: 'weide', frage: 'ORT', ort: 'ort.winterweide', mit: 'q.luchs_j.herde', text: 'Die Herde zur Winterweide treiben' }],
  buehne: [{ nach: 'pferch', fakt: 'Im Pferch an der Hochweide drängt sich die Herde; der Leithammel trägt die Glocke des Jagdhauses.',
    schafft: [{ t: 'wesen', id: 'q.luchs_j.herde', name: 'die Herde der Hochweide', rolle: 'schuetzling' }] }],
  wege: [{ id: 'voll', name: 'Herde umgelenkt', braucht: ['pferch', 'weide'], gold: 100, xp: 450 }]
})
