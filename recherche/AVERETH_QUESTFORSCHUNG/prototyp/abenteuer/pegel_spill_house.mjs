// Untersuchung mit verdeckter Wahrheit (D5 §3.7), Folgeauftrag von „Kristallbrut“ (Weg „ausgedünnt“). Drei Fassungen, drei Fundorte;
// die Wahrheit zeigt sich nur über Bühnenbefunde an den Orten, nie über ein Bescheid-Menü. Wer die wahre Ursache findet, hat zwei
// ehrliche Wege: den Beleg an den Schalter bringen oder die Ursache selbst abstellen (Fassung bestimmt, wie).
// Glassmere · Spring Hills · Singing Banks: Spill House („Blaue Mäntel am Pegel“), False Moon („Schleime in Spiegelpfützen“), Singing Lip.
const H = 'town.glassmere'
const SPILL = 'cael.spill-house'
const MOON = 'cael.false-moon'
const LIP = 'cael.singing-lip'
const AKADEMIE = 'ort.cael-06c.blue-academy'
const Q = 'q.pegel_spill_house'
const PEGELWART = `${Q}.pegelwart`, STUDENTIN = `${Q}.studentin`, MUTTER = `${Q}.brutmutter`
const BRIEF = `${Q}.schuerfbrief`, GALLERT = `${Q}.brutgallert`, BUCH = `${Q}.pegelbuch`

export const meta = {
  id: 'pegel_spill_house', titel: 'Der Pegel von Spill House', halle: H, reich: 'cael', gebiet: 'cael-05d',
  orte: [{ id: H, name: 'Glassmere', quelle: 'atlas' }, { id: SPILL, name: 'Spill House', quelle: 'atlas' },
         { id: MOON, name: 'False Moon', quelle: 'atlas' }, { id: LIP, name: 'Singing Lip', quelle: 'atlas' },
         { id: 'cael.singing-seam', name: 'Singing Seam', quelle: 'atlas' }, { id: 'cael-05d', name: 'Singing Banks', quelle: 'atlas' },
         { id: AKADEMIE, name: 'Blue Academy', quelle: 'atlas', anker: H }],
  art: 'untersuchung', rang: 'F', stufe: 5, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 5, kampfPflicht: false,
  voraussetzung: { vertrag: 'kristallbrut', weg: 'ausgeduennt' }, folgt: [],
  // grabung: Studenten graben nachts einen Abzugsgraben zum Singing Seam · brut: eine Schleimbrut verstopft den Zulauf bei False Moon ·
  // pegel: der Pegelwart öffnet nachts den Überlauf und versetzt die Latte, damit eine Kristallbank trockenfällt.
  fassungen: ['grabung', 'brut', 'pegel'],
  aushang: 'Der Pegel am Spill House steht eine Elle unter dem Sommerstrich, und den Fischern der Singing Banks fehlt das Wasser. ' +
    'Die Akademie spricht von Schleimen in den Spiegelpfützen, die Fischer von Studenten, die nachts graben. Seit am Moult Shelf wieder ' +
    'geschürft wird, hat jeder einen Verdacht. Die Gilde will eine begründete Antwort, keinen Verdacht. — Anfragen aus den Hügeln, Halle von Glassmere',
  ohneEingreifen: 'Nach Ablauf des Aushangs setzt die Blue Academy eine Kommission ein, die den Pegel bis zum Herbst beobachtet; die Fischer ' +
    'legen ihre Reusen weiter draußen aus. Niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-212: In den Fassungen „grabung“ und „pegel“ ist eine Person Ziel des Weges „Ursache abgestellt“: Lio Marsh (Tat: nächtlicher ' +
          'Abzugsgraben mit gefälschtem Schürfbrief des Blue Rod) bzw. Odo Fenn (Tat: versetzte Pegellatte, nachts geöffneter Überlauf) wird vor ' +
          'den Proktor der Blue Academy gebracht. Ohne Kampf und ohne Kopfgeld, aber gegen eine konkrete Tat; braucht die Öffnung für Personen ' +
          'als Ziel und eine Instanz (Proktor), die eine überführte Person übernimmt'],
  neu: ['Untersuchung über Fassungen: dieselben drei Fundorte, Befunde als Bühnenzeilen je Fassung (Befundbuch der Karte), kein Bescheid-Menü',
        'Eine Person nach Überredung vor eine Instanz bringen (ORT mit, folgt als Engine-Entscheid; der Proktor der Blue Academy als Ort)',
        'Gleiche Wegnamen und Löhne in jeder Fassung, damit die Karte die Wahrheit nicht verrät']
}

const BEFUND = {
  latte: {
    grabung: 'Im Spill House zeigt Pegelwart Odo Fenn die Latte: Die Nullmarke ist sauber, keine frische Kerbe. „Das Wasser geht nachts, als ' +
      'zöge jemand einen Stöpsel“, sagt er, „und zwar auf der Seite zum Singing Seam hin.“',
    brut: 'Im Spill House zeigt Pegelwart Odo Fenn die Latte: Die Nullmarke ist sauber, keine frische Kerbe. Die Rinne vom Zulauf ist fast ' +
      'trocken und mit grauem Gallert verschmiert. „Oben bei False Moon kommt kaum noch etwas an.“',
    pegel: 'Im Spill House zeigt Pegelwart Odo Fenn die Latte, zu schnell und zu freundlich. Unter der Nullmarke sitzen frische Kerben, die Latte ' +
      'ist um eine Handbreit versetzt, und am Schütz des Überlaufs glänzt neues Fett. Aus seiner Manteltasche ragt ein zweites Pegelbuch.'
  },
  pfuetzen: {
    grabung: 'Die Spiegelpfützen bei False Moon haben verkrustete, trockene Ränder. Die Schleime liegen träge im Schlamm, der Zulauf ist frei ' +
      'und führt Wasser wie in jedem Jahr.',
    brut: 'Bei False Moon stauen sich die Spiegelpfützen. In der Mündung des Zulaufs sitzt eine aufgeblähte Brutmutter, um sie herum Ballen ' +
      'aus grauem Brutgallert, die das Quellwasser zurückhalten.',
    pegel: 'Die Spiegelpfützen bei False Moon haben verkrustete, trockene Ränder. Die Schleime liegen träge im Schlamm, der Zulauf ist frei ' +
      'und führt Wasser wie in jedem Jahr.'
  },
  ufer: {
    grabung: 'Am Singing Lip läuft ein frischer Graben vom Ufer zum Singing Seam hinauf, mit Brettern abgestützt; das Wasser gurgelt hinein. ' +
      'Daneben schläft eine Studentin im blauen Mantel auf ihrem Spaten, einen gesiegelten Schürfbrief im Gürtel.',
    brut: 'Am Singing Lip liegt nur ein alter Graben, zugeschwemmt und mit Schilf bewachsen; hier hat seit Jahren niemand gegraben. Das Ufer ' +
      'ist nass, das Wasser steht still. Es kommt nur zu wenig nach.',
    pegel: 'Am Singing Lip liegt nur ein alter, zugeschwemmter Graben. Weiter oben hat ein Linsenhändler aus Glassmere sein Zelt über der ' +
      'Kristallbank aufgeschlagen, die bei Niedrigwasser trockenfällt. „Der Blue Rod vergibt sie nach Quellhöhe“, sagt er, „und die fällt ja.“'
  }
}
const WAHRER_ORT = { grabung: 'ufer', brut: 'pfuetzen', pegel: 'latte' }

const LOESUNG = {
  grabung: {
    abhilfe: { frage: 'ORT', ort: AKADEMIE, mit: STUDENTIN, name: 'Blue Academy', text: 'Die Studentin vor den Proktor der Blue Academy bringen' },
    beleg: { frage: 'SACHE', sache: BRIEF, text: 'Den gefälschten Schürfbrief am Schalter vorlegen' },
    schafft: [{ t: 'wesen', id: STUDENTIN, name: 'Lio Marsh, Studentin der Blue Academy', vorlage: 'commoner', gebiet: 'cael-05d', stufe: 3, rolle: 'zeuge' },
              { t: 'ding', id: BRIEF, name: 'Schürfbrief mit falschem Siegel des Blue Rod', halter: STUDENTIN }]
  },
  brut: {
    abhilfe: { frage: 'AUSGANG', ziel: MUTTER, wie: ['getoetet', 'geflohen'], text: 'Die Brutmutter aus dem Zulauf vertreiben oder erlegen' },
    beleg: { frage: 'SACHE', sache: GALLERT, text: 'Einen Ballen Brutgallert aus dem Zulauf am Schalter vorlegen' },
    schafft: [{ t: 'wesen', id: MUTTER, name: 'Brutmutter der Spiegelpfützen', familie: 'slime', gebiet: 'cael-05d', stufe: 6, rolle: 'gegner' },
              { t: 'ding', id: GALLERT, name: 'Ballen Brutgallert aus dem Zulauf', halter: MOON }]
  },
  pegel: {
    abhilfe: { frage: 'ORT', ort: AKADEMIE, mit: PEGELWART, name: 'Blue Academy', text: 'Den Pegelwart vor den Proktor der Blue Academy bringen' },
    beleg: { frage: 'SACHE', sache: BUCH, text: 'Das zweite Pegelbuch am Schalter vorlegen' },
    schafft: [{ t: 'ding', id: BUCH, name: 'Zweites Pegelbuch von Spill House', halter: PEGELWART }]
  }
}

export function vertrag(fassung = 'grabung') {
  const l = LOESUNG[fassung], wahr = WAHRER_ORT[fassung]
  const befund = ort => BEFUND[ort][fassung]
  const extra = ort => (ort === wahr ? { zeigt: ['abhilfe', 'beleg'], schafft: l.schafft } : { zeigt: [], schafft: [] })
  const wart = { t: 'wesen', id: PEGELWART, name: 'Odo Fenn, Pegelwart der Blauen Mäntel', vorlage: 'commoner', gebiet: 'cael-05d', stufe: 4, rolle: 'zeuge' }
  return {
    id: 'pegel_spill_house', titel: meta.titel, halle: H, art: 'untersuchung', stufe: 5, typ: 'standard',
    exklusiv: [`person:${PEGELWART}`],
    schritte: [
      { id: 'latte', frage: 'ORT', ort: SPILL, name: 'Spill House', frei: true, text: 'Die Pegellatte im Spill House prüfen' },
      { id: 'pfuetzen', frage: 'ORT', ort: MOON, name: 'False Moon', frei: true, text: 'Die Spiegelpfützen bei False Moon absuchen' },
      { id: 'ufer', frage: 'ORT', ort: LIP, name: 'Singing Lip', frei: true, text: 'Das Ufer am Singing Lip unter dem Singing Seam absuchen' },
      { id: 'abhilfe', ...l.abhilfe, frei: true, sichtbar: false },
      { id: 'beleg', ...l.beleg, frei: true, sichtbar: false }
    ],
    buehne: [
      { nach: 'latte', fakt: befund('latte'), zeigt: extra('latte').zeigt, schafft: [wart, ...extra('latte').schafft] },
      { nach: 'pfuetzen', fakt: befund('pfuetzen'), ...extra('pfuetzen') },
      { nach: 'ufer', fakt: befund('ufer'), ...extra('ufer') }
    ],
    wege: [
      { id: 'abhilfe', name: 'Ursache abgestellt', braucht: [wahr, 'abhilfe'], gold: 150, xp: 750 },
      { id: 'beleg', name: 'Begründete Antwort mit Beleg', braucht: [wahr, 'beleg'], gold: 110, xp: 750 }
    ],
    teil: null
  }
}
