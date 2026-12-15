// Folge der Luchslinie, nur nach der Jagdhaus-Seite: Die Herde steht jetzt auf der Kiesweide am Tumbled Grey,
// und dort fischt eine alte Bärin aus dem Wolf Steam. Waywain · Thornfell · Tumbled Grey. Ideen: D4 §3.3 (Sonderlage Bärin),
// D3 §3.11 („Die Bärin am Hirtensteig“). Drei Wege: vertreiben, die Herde noch einmal umstellen, erlegen.
const H = 'town.waywain'
const WEIDE = 'ort.dusk-02c.kiesweide'
const HEIDE = 'dusk.cairn-hollow'
const TOBIN = 'q.luchslinie.tobin'
const BAERIN = 'q.luchslinie_folge.baerin'

export const meta = {
  id: 'luchslinie_folge', titel: 'Die alte Bärin an der Kiesweide', halle: H, reich: 'dusk', gebiet: 'dusk-02c',
  orte: [{ id: H, name: 'Waywain', quelle: 'atlas' }, { id: 'dusk-02c', name: 'Tumbled Grey', quelle: 'atlas' },
         { id: WEIDE, name: 'Kiesweide am Tumbled Grey', quelle: 'organisch' },
         { id: HEIDE, name: 'Cairn Hollow (Grab unter der Heide)', quelle: 'atlas' }],
  art: 'jagd', rang: 'F', stufe: 6, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: false,
  // Beide Jagdhaus-Wege öffnen die Folge (FORMAT §5 kennt nur einen Weg; hier als Liste). Nach der Schäfer-Seite gibt es keine Bärin.
  voraussetzung: { vertrag: 'luchslinie_jagdhaus', weg: ['vergraemt', 'geschont'] },
  folgt: [],
  fassungen: null,
  lage: { id: 'luchslinie', stufe: 2, schluessel: 'lage:luchslinie:2' },
  aushang: 'Tobins Herde steht jetzt auf der Kiesweide am Tumbled Grey, und dort kommt jeden Abend eine alte Bärin aus dem Wolf Steam zum Fischen ' +
    'herunter, mitten durch die Schafe. Jagdmeisterin Wenna vom Quiet Shoulder und Tobin zahlen gemeinsam, wenn Weide und Bärin sich ' +
    'nicht mehr begegnen. Das Jagdhaus zahlt mehr für eine Bärin, die lebt.',
  ohneEingreifen: 'Nach Ablauf treibt Tobin die Herde zurück ins Tal; die Bärin fischt weiter am Tumbled Grey, und niemand kommt dadurch zu Schaden.',
  kanon: [],
  neu: ['Folgemodul über voraussetzung mit mehreren Vorgängerwegen (Liste statt einzelnem Weg)',
        'Gemeinsame Bühnen-ID der Lage (q.luchslinie.tobin): ist Tobin schon auf der Bühne, bleibt es derselbe Tobin',
        'Schützling im Gefolge, an die Engine-Reise gebunden']
}

// Bärin: bear-Anker, Stufe 6 (g = 5): HP 63 × 2,0 = 126, ATK 14 × 2,1 = 29,4.
export function vertrag() {
  return {
    id: 'luchslinie_folge', titel: meta.titel, halle: H, art: 'jagd', stufe: 6, typ: 'standard',
    exklusiv: ['lage:luchslinie:2', `wesen:${BAERIN}`, `person:${TOBIN}`],
    schritte: [
      { id: 'weide', frage: 'ORT', ort: WEIDE, name: 'die Kiesweide', text: 'Zur Kiesweide am Tumbled Grey' },
      { id: 'vertrieben', frage: 'AUSGANG', ziel: BAERIN, wie: ['geflohen'], frei: true, sichtbar: false, text: 'Die Bärin in den Wolf Steam zurücktreiben' },
      { id: 'heide', frage: 'ORT', ort: HEIDE, mit: TOBIN, name: 'Cairn Hollow', frei: true, sichtbar: false, text: 'Tobin und die Herde auf die Heide am Cairn Hollow bringen' },
      { id: 'erlegt', frage: 'AUSGANG', ziel: BAERIN, wie: ['getoetet'], frei: true, sichtbar: false, text: 'Die Bärin erlegen' }
    ],
    buehne: [{ nach: 'weide',
      fakt: 'Auf der Kiesweide grast Tobins Herde. Am Ufer liegen ausgeräumte Fischreusen und Tatzenspuren, breit wie ein Brotlaib: Eine alte ' +
        'Bärin mit grauer Schnauze kommt aus dem Wolf Steam zum Fischen und geht jeden Abend mitten durch die Schafe. Tobin sagt, auf der Heide ' +
        'am Cairn Hollow wäre Gras genug, wenn jemand die Herde dorthin deckt.',
      zeigt: ['vertrieben', 'heide', 'erlegt'],
      schafft: [{ t: 'wesen', id: BAERIN, name: 'Die alte Bärin', familie: 'bear', gebiet: 'dusk-02c', stufe: 6, rolle: 'gegner' },
                { t: 'wesen', id: TOBIN, name: 'Tobin, Schäfer aus Gorse', rolle: 'schuetzling' }] }],
    wege: [
      { id: 'vertrieben', name: 'Die Bärin vertrieben', braucht: ['weide', 'vertrieben'], gold: 170, xp: 900 },
      { id: 'umgestellt', name: 'Die Herde auf die Heide gebracht', braucht: ['weide', 'heide'], tabu: [{ frage: 'AUSGANG', ziel: BAERIN, wie: ['getoetet'] }], gold: 140, xp: 900 },
      { id: 'erlegt', name: 'Die Bärin erlegt', braucht: ['weide', 'erlegt'], gold: 120, xp: 900 }
    ]
  }
}
