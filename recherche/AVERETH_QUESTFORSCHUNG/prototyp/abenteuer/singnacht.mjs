// Seltenes magisches Ereignis (D5 §3.10), Folgeauftrag von „Kristallbrut“ (Weg „umgesiedelt“): Wache mit Zeitfenster in der Sangkammer
// hinter der Low Window. Der Spiegelgänger tritt bei Einbruch der Singnacht auf; was mit der Ader geschieht, entscheidet die Tat
// (Kristall bergen, Ader mit dem Prisma versiegeln oder beides lassen), nicht ein Menü. Typ major nur, weil selten.
// Glassmere · Spring Hills · The Waterglass (The Low Window „Blick in die Kristallader“, nahe Glimmerdeep Grotto).
const H = 'town.glassmere'
const FENSTER = 'cael.the-low-window'
const KAMMER = 'ort.cael-05c.sangkammer'
const Q = 'q.singnacht'
const WARTIN = `${Q}.torwartin`, PRISMA = `${Q}.prisma`, SPIEGEL = `${Q}.spiegelgaenger`, KRISTALL = `${Q}.sangkristall`
// Die Singnacht: Tag 3, 22 Uhr bis Tag 4, 4 Uhr (Minuten ab Aushangtag 1; der Planer verschiebt sie mit dem Aushang).
export const NACHT_START = 2 * 1440 + 22 * 60
export const NACHT_ENDE = 3 * 1440 + 4 * 60

export const meta = {
  id: 'singnacht', titel: 'Singnacht der Ader', halle: H, reich: 'cael', gebiet: 'cael-05c',
  orte: [{ id: H, name: 'Glassmere', quelle: 'atlas' }, { id: FENSTER, name: 'The Low Window', quelle: 'atlas' },
         { id: KAMMER, name: 'Sangkammer hinter der Low Window', quelle: 'organisch' }, { id: 'cael-05c', name: 'The Waterglass', quelle: 'atlas' },
         { id: 'cael.glimmerdeep-grotto', name: 'Glimmerdeep Grotto', quelle: 'atlas' },
         { id: 'ort.cael-06c.blue-academy', name: 'Blue Academy', quelle: 'atlas', anker: H }],
  art: 'ereignis', rang: 'F', stufe: 10, typ: 'major', seltenheit: 'selten', dauer: 3, kampfPflicht: true,
  voraussetzung: { vertrag: 'kristallbrut', weg: 'umgesiedelt' }, folgt: [], fassungen: null,
  aushang: 'Seit die Käferbrut an der Ader hinter der Low Window sitzt, singt der Kristall wieder. In der kommenden Singnacht tritt etwas ' +
    'aus dem Fels, das die Gestalt dessen annimmt, der hineinsieht. Die Blue Academy sucht einen Zeugen mit Gildenrang, der die Nacht in ' +
    'der Sangkammer übersteht. Was danach mit der Ader geschieht, entscheidet der Zeuge. — Blue Academy, Hof der offenen Vorlesung, Glassmere',
  ohneEingreifen: 'Nach Ablauf des Aushangs verschließt die Akademie den Spalt zur Sangkammer mit Brettern und lässt die Ader ungehört singen; ' +
    'was aus dem Fels tritt, weicht im Morgengrauen zurück. Niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-115: Der Sangkristall bleibt Vertragsgegenstand (er geht an die Akademie), keine Itembelohnung für Alaric',
          'ENT-83: Der Zugangslohn aus D5 (Gebührenfreiheit für Glimmerdeep Grotto) ist nicht Teil des Lohns; nur als Kanonfrage notiert',
          'Singnacht als wiederkehrendes Kalenderereignis der Kristalladern (D5 §3.10: jede dritte Nacht) ist kein Produktkanon; hier einmalig, ' +
          'als Folge der umgesiedelten Brut',
          'Der Spiegelgänger (aus D5) ist kein 3C-Wesen der Waterglass (Familie dort: Geröllwächter); als einmaliger Geist auf dem ' +
          'spirit-Anker braucht er eine Freigabe'],
  neu: ['Wache mit Wachbeginn (ORT halten.ab = Nachtbeginn): Ankunft mit dem Prisma vor der Nacht, Hinausgehen vor Nachtbeginn ohne Folgen, ' +
        'der Auftritt kommt mit dem Beginn der Nacht, gehalten wird bis zum Morgen',
        'Posten zählt erst mit dem Siegelprisma in der Hand (ORT traegt): ein Erkundungsgang ohne Prisma bindet ihn nicht',
        'Spiegelgänger: Geist-Elite (spirit, Reichweite MEDIUM) mit „Widerstehen“ (WIL-Probe der Engine) als Ausgang „geflohen“',
        'Entscheidung durch Tat: Ding an einem Ort einsetzen oder lassen (SACHE an Orts-ID) statt Wahlmenü']
}

// Was jeder Vollweg verlangt: gemeldet, bei Nachtbeginn in der Kammer, Spiegelgänger bestanden, bis zum Morgen geblieben.
const kern = ['tor', 'abend', 'spiegel', 'nacht']

export function vertrag() {
  return {
    id: 'singnacht', titel: meta.titel, halle: H, art: 'ereignis', stufe: 10, typ: 'major',
    exklusiv: [`ort:${KAMMER}`, `ding:${KRISTALL}`],
    schritte: [
      { id: 'tor', frage: 'ORT', ort: FENSTER, name: 'The Low Window', text: 'Sich an der Low Window bei der Torwartin der Akademie melden' },
      // Posten mit Wachbeginn (halten.ab, Kern v2.1): Ankunft mit dem Prisma vor Einbruch der Nacht; wer vorher noch einmal hinausgeht und
      // zurückkommt, verliert nichts. Wer erst eine Stunde vor dem Morgen kommt, ist nicht rechtzeitig auf dem Posten.
      { id: 'abend', frage: 'ORT', ort: KAMMER, traegt: PRISMA, halten: { ab: NACHT_START, bis: NACHT_START }, name: 'die Sangkammer', sichtbar: false,
        text: 'Mit dem Siegelprisma vor Einbruch der Singnacht in der Sangkammer sein' },
      { id: 'spiegel', frage: 'AUSGANG', ziel: SPIEGEL, wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false,
        text: 'Den Spiegelgänger bezwingen oder ihm widerstehen, bis er weicht' },
      { id: 'nacht', frage: 'ORT', ort: KAMMER, traegt: PRISMA, halten: { ab: NACHT_START, bis: NACHT_ENDE }, name: 'die Sangkammer', sichtbar: false,
        text: 'Die Sangkammer von Einbruch der Nacht bis zum Morgen halten' },
      { id: 'kristall', frage: 'SACHE', sache: KRISTALL, frei: true, sichtbar: false, text: 'Den Sangkristall bergen und der Akademie bringen' },
      { id: 'ruhe', frage: 'SACHE', sache: KRISTALL, an: KAMMER, frei: true, sichtbar: false, text: 'Den Sangkristall in der Ader lassen' },
      { id: 'siegel', frage: 'SACHE', sache: PRISMA, an: KAMMER, frei: true, sichtbar: false, text: 'Die Ader mit dem Siegelprisma versiegeln' },
      { id: 'prisma', frage: 'SACHE', sache: PRISMA, frei: true, sichtbar: false, text: 'Das Siegelprisma mit dem Gesang der Nacht zurückbringen' }
    ],
    buehne: [
      { nach: 'tor',
        fakt: 'An der Low Window wartet Maren Holt, Torwartin der Blue Academy, mit einem Kästchen; darin liegt das Siegelprisma. „Hinter dem ' +
          'Fenster führt ein Spalt in die Sangkammer. In der Singnacht wächst die Ader hörbar, und etwas tritt aus dem Fels, das aussieht wie der, ' +
          'der hineinsieht. Wer das Prisma trägt, muss vor der Dunkelheit in der Kammer sein und bleibt dann bis zum Morgen; bis die Ader zu ' +
          'singen beginnt, darf er noch einmal hinaus. Was danach mit der Ader geschieht, entscheidet der Zeuge.“',
        zeigt: ['abend', 'nacht'],
        schafft: [{ t: 'wesen', id: WARTIN, name: 'Maren Holt, Torwartin der Blue Academy', vorlage: 'hedge_mage', gebiet: 'cael-05c', stufe: 6, rolle: 'auftraggeber' },
                  { t: 'ding', id: PRISMA, name: 'Siegelprisma der Blue Academy', halter: WARTIN }] },
      { nach: 'abend',
        fakt: 'Mit der Dunkelheit beginnt die Ader zu singen, ein Ton wie ein nasser Finger auf Glas. Aus der Wand löst sich eine Gestalt aus ' +
          'Spiegelstein und ahmt Alarics Haltung nach. Hinter ihr wächst in der Ader ein faustgroßer Sangkristall, blau und warm.',
        zeigt: ['spiegel', 'kristall', 'ruhe', 'siegel', 'prisma'],
        schafft: [{ t: 'wesen', id: SPIEGEL, name: 'Spiegelgänger', familie: 'spirit', gebiet: 'cael-05c', stufe: 10, elite: true, rolle: 'gegner' },
                  { t: 'ding', id: KRISTALL, name: 'Sangkristall', halter: KAMMER }] }],
    wege: [
      { id: 'geborgen', name: 'Sangkristall geborgen', braucht: [...kern, 'kristall'], gold: 340, xp: 3750 },
      { id: 'versiegelt', name: 'Ader versiegelt', braucht: [...kern, 'siegel', 'ruhe'], gold: 300, xp: 3750 },
      { id: 'bezeugt', name: 'Bezeugt und offen gelassen', braucht: [...kern, 'ruhe', 'prisma'], gold: 260, xp: 3750 }
    ],
    teil: { id: 'teil', name: 'Spiegelgänger bestanden, Nacht nicht gehalten', braucht: ['tor', 'abend', 'spiegel'], gold: 150, xp: 1875 }
  }
}
