// Entscheidungspaar „Die Luchslinie“, Seite B (Jagdhaus). Waywain · Thornfell · Gorse Crown → Tumbled Grey. Idee: D4 §3.3.
// Gegenstück: luchslinie_schaefer (Exklusivschlüssel lage:luchslinie:1). Geleit mit TABU: Nach der Annahme stirbt kein Luchs durch Alaric.
const H = 'town.waywain'
const TRIEB = 'ort.dusk-02a.neuer-trieb'
const WEIDE = 'ort.dusk-02c.kiesweide'
const TOBIN = 'q.luchslinie.tobin'
const LUCHSIN = 'q.luchslinie_jagdhaus.luchsin'

// TABU: (a) ein Luchs der Population von Gorse Crown oder des Tumbled Grey (Kamm, Wildpfad und Kiesweide: der ganze Weg der Herde),
// (b) die Kammluchsin der Bühne. Red Team: Der Aushang verspricht „dabei stirbt kein Luchs“; ein Luchs an der Kiesweide zahlte vorher voll.
// Die Luchsin trägt bewusst kein Gebiet: Gesetzte Wesen gehören nie zu Jagdpopulationen (FORMAT §1.2), deshalb ist sie über ihre ID gebunden.
const LUCHS_TOT = { frage: 'AUSGANG', familie: 'feline', gebiet: 'dusk-02a', n: 1, wie: ['getoetet'] }
const LUCHS_TOT_WEIDE = { frage: 'AUSGANG', familie: 'feline', gebiet: 'dusk-02c', n: 1, wie: ['getoetet'] }
const LUCHSIN_TOT = { frage: 'AUSGANG', ziel: LUCHSIN, wie: ['getoetet'] }

export const meta = {
  id: 'luchslinie_jagdhaus', titel: 'Die Herde umlenken', halle: H, reich: 'dusk', gebiet: 'dusk-02a',
  orte: [{ id: H, name: 'Waywain', quelle: 'atlas' }, { id: 'town.gorse', name: 'Gorse (Quiet Shoulder, Spurenkunde der Jagdhäuser)', quelle: 'atlas' },
         { id: 'dusk-02a', name: 'Gorse Crown', quelle: 'atlas' }, { id: 'dusk-02c', name: 'Tumbled Grey', quelle: 'atlas' },
         { id: TRIEB, name: 'Der neue Schaftrieb über Gorse Crown', quelle: 'organisch' },
         { id: WEIDE, name: 'Kiesweide am Tumbled Grey', quelle: 'organisch' }],
  art: 'geleit', rang: 'F', stufe: 5, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: false,
  voraussetzung: null,
  folgt: [{ wenn: { weg: 'vergraemt' }, oeffnet: 'luchslinie_folge' }, { wenn: { weg: 'geschont' }, oeffnet: 'luchslinie_folge' }],
  fassungen: null,
  lage: { id: 'luchslinie', stufe: 1, seite: 'jagdhaus', gegenstueck: 'luchslinie_schaefer', schluessel: 'lage:luchslinie:1' },
  aushang: 'Der Kamm über Gorse Crown ist seit jeher den Luchsen frei, und der neue Schaftrieb liegt quer dazu. Jagdmeisterin Wenna vom ' +
    'Quiet Shoulder in Gorse zahlt, wenn Tobins Herde über den Wildpfad auf die Kiesweide am Tumbled Grey zieht und dabei kein Luchs stirbt. ' +
    'Tobin geht nur mit Geleit. Stirbt ein Luchs, zahlt das Jagdhaus die Hälfte.',
  ohneEingreifen: 'Nimmt keiner eine Seite an, treibt Tobin die Herde zurück ins Tal; die Kammlinie bleibt frei und die Lage verläuft ohne Folge.',
  kanon: [],
  neu: ['Entscheidungspaar über den Exklusivschlüssel lage:luchslinie:1',
        'TABU als Weg-Ausschluss über Populationen (kein Luchs in Gorse Crown oder im Tumbled Grey getötet) und über eine Bühnen-ID',
        'Schützling im Gefolge, an die Engine-Reise gebunden',
        'Bühnenwesen ohne Populationszugehörigkeit (Kammluchsin): zählt nie für eine Luchsjagd']
}

export function vertrag() {
  return {
    id: 'luchslinie_jagdhaus', titel: meta.titel, halle: H, art: 'geleit', stufe: 5, typ: 'standard',
    exklusiv: ['lage:luchslinie:1', `person:${TOBIN}`],
    schritte: [
      { id: 'trieb', frage: 'ORT', ort: TRIEB, name: 'der neue Trieb über Gorse Crown', text: 'Zu Tobin an den neuen Trieb über Gorse Crown' },
      { id: 'weide', frage: 'ORT', ort: WEIDE, mit: TOBIN, name: 'die Kiesweide', frei: true, text: 'Tobin und die Herde auf die Kiesweide am Tumbled Grey bringen' },
      { id: 'vergraemt', frage: 'AUSGANG', ziel: LUCHSIN, wie: ['geflohen'], frei: true, sichtbar: false, text: 'Die Kammluchsin vergrämen, ohne sie zu töten' }
    ],
    buehne: [{ nach: 'trieb',
      fakt: 'Tobin steht bei den Pferchen, die Herde dicht gedrängt. Oben am Kamm, zwischen den Kerbpfählen der Jagdhäuser, sitzt eine alte ' +
        'Luchsin und sieht auf die Lämmer herab. Tobin geht mit, wenn jemand die Herde über den Wildpfad deckt.',
      zeigt: ['vergraemt'],
      schafft: [{ t: 'wesen', id: TOBIN, name: 'Tobin, Schäfer aus Gorse', rolle: 'schuetzling' },
                { t: 'wesen', id: LUCHSIN, name: 'Die Kammluchsin', familie: 'feline', stufe: 5, rolle: 'gegner' }] }],
    wege: [
      { id: 'vergraemt', name: 'Umgelenkt, die Kammluchsin vergrämt', braucht: ['trieb', 'vergraemt', 'weide'], tabu: [LUCHS_TOT, LUCHS_TOT_WEIDE, LUCHSIN_TOT], gold: 140, xp: 750 },
      { id: 'geschont', name: 'Umgelenkt, kein Luchs getötet', braucht: ['trieb', 'weide'], tabu: [LUCHS_TOT, LUCHS_TOT_WEIDE, LUCHSIN_TOT], gold: 110, xp: 750 }
    ],
    teil: { id: 'teil', name: 'Umgelenkt, aber Blut am Kamm', braucht: ['trieb', 'weide'], gold: 55, xp: 375 }
  }
}
