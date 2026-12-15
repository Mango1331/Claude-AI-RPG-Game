// Rettung mit verdeckter Überlebender je Fassung und einem Zeitfenster, das genau einen Weg schließt (ENT-65: Zeit tötet nicht).
// Spearbeck (Reedcross hat keine Halle) · Long Fen · Half Oar (Crossed Reeds) · Snappers Reach (Jawgrass). Idee: D5 §3.4.
// Gutachterkorrekturen: kein Tod durch Fristablauf (Tam stirbt nicht nach zwei Tagen), keine Uhrzeit im Aushang,
// genau ein Schützling je Vertrag (die übrigen fünf Flößer sind heil am Half Oar und gehen mit dem Fährmann selbst heim).
const H = 'town.spearbeck'
const REEDCROSS = 'town.reedcross'
const HALF_OAR = 'dusk.half-oar'
const REACH = 'dusk.snappers-reach'
const INSEL = 'ort.dusk-12b.helle-insel'
const MUTTER = 'q.sechs_floesser.mutter'
const KNOTEN = 'q.sechs_floesser.knoten'
// Die Alte Mutter schläft satt, bis das Aushangfenster endet (Aushang an Tag 1, 3 Tage am Brett → Ende von Tag 3).
// Absolute Minute ab Aushangtag 1; der Planer verschiebt sie mit dem Aushang. Das Fenster schließt nur „leise“; der Aushang bleibt,
// solange ein anderer Weg geht. Fenster = Aushangdauer ist eine Inhaltsentscheidung („Eilt“), keine Kernkrücke.
export const FENSTER = 3 * 1440

// Alte Mutter: armored_beast-Anker, Stufe 8 (g = 7): HP 70 × 2,4 = 168, ATK 12 × 2,54 ≈ 30,5, DEF 5.
const mutter = () => ({ t: 'wesen', id: MUTTER, name: 'Die Alte Mutter (Schnappschildkröte)', familie: 'armored_beast', gebiet: 'dusk-12b', stufe: 8, rolle: 'gegner' })

export const meta = {
  id: 'sechs_floesser', titel: 'Sechs Flößer, ein Floß', halle: H, reich: 'dusk', gebiet: 'dusk-12b',
  orte: [{ id: H, name: 'Spearbeck', quelle: 'atlas' }, { id: REEDCROSS, name: 'Reedcross (Mooring House)', quelle: 'atlas' },
         { id: 'dusk-12d', name: 'Crossed Reeds', quelle: 'atlas' }, { id: HALF_OAR, name: 'Half Oar (Unterschlupf der Flößer)', quelle: 'atlas' },
         { id: 'dusk-12b', name: 'Jawgrass', quelle: 'atlas' }, { id: REACH, name: 'Snappers Reach (Bisskerben an den Stämmen)', quelle: 'atlas' },
         { id: INSEL, name: 'Eine helle Insel hinter der Snappers Reach', quelle: 'organisch' }],
  art: 'rettung', rang: 'F', stufe: 8, typ: 'dangerous', seltenheit: 'gewoehnlich', dauer: 3, kampfPflicht: false,
  voraussetzung: null,
  // Wer heimgebracht hat, hat auch gehört, was die Geretteten im Ried sahen: einen Kahn auf dem Weg zum White Clutch.
  folgt: ['leise', 'vertrieben', 'heim', 'erlegt'].map(weg => ({ wenn: { weg }, oeffnet: 'wachnacht_white_clutch' })),
  fassungen: ['tam', 'oda'],
  aushang: 'Sechs Flößer aus Reedcross sind mit Torf ins Long Fen hinaus. Gestern trieb eine Hälfte ihres Floßes leer am Mooring House vorbei, ' +
    'in zwei Teile gebissen. Die Hausbootfamilien zahlen für jeden, der lebend nach Reedcross heimkommt; der Fährmann am Half Oar hat ' +
    'nachts Feuer gesehen. Eilt.',
  ohneEingreifen: 'Nach Ablauf des Aushangs staken die Hausbootfamilien selbst hinaus und holen heim, wen sie finden; die Gilde verliert den ' +
    'Auftrag, niemand stirbt deswegen.',
  kanon: [],
  neu: ['Zeitfenster als ORT mit bis, das nur einen Weg schließt (der Aushang bleibt, solange ein anderer Weg geht)',
        'Schützling im Gefolge, an die Engine-Reise gebunden; die übrigen Flößer sind Weltfakt, kein Schützling',
        'Bühnenauftritt mit reservierter ID bei Ankunft; Fassungen mit unterschiedlichem Fundort (Schlammbank oder helle Insel)',
        'Begegnungsregel „Schlaf“: Steht die Schlafzeile, setzt die Engine bei der Ankunft keinen Kampf mit der Mutter, nur bei Angriff; steht die Wachzeile, ist sie wach',
        'Zwei Auftritte auf demselben Auslöser, je Eintrag gemerkt: Fundzeile immer, Wachzeile nur ohne Fenster (buehne ausser)']
}

const FASSUNG = {
  // Tam Holt sprang an der Snappers Reach auf die Schlammbank, um die Leine zu halten. Kürzer: Fund an der Reach selbst.
  tam: {
    wer: 'q.sechs_floesser.tam', name: 'Tam Holt', knoten: 'Hausknoten der Holts', fund: 'reach',
    halfOar: 'Am Half Oar sitzen fünf Flößer um das Feuer des Fährmanns, nass, aber heil; die gebissene Floßhälfte liegt am Steg. Tam Holt ' +
      'sprang an der Snappers Reach auf die Schlammbank, um die Leine zu halten, und blieb zurück. Die Alte Mutter, die das Floß zerbiss, liegt ' +
      'seitdem satt im Schlick der Rinne; satt schläft sie, aber nicht ewig.',
    reach: 'Auf der Schlammbank der Snappers Reach kauert Tam Holt, die Hand um die Floßleine gekrallt, den Hausknoten der Holts am Gürtel. ' +
      'Davor, im Schlick der Rinne, liegt die Alte Mutter, ein Panzer wie ein umgedrehtes Boot, voller Bisskerben.'
  },
  // Floßmeisterin Oda Fenn lockte die Mutter von ihrer Mannschaft weg und sprang auf eine der hellen Inseln, die kein Flößer betritt.
  oda: {
    wer: 'q.sechs_floesser.oda', name: 'Oda Fenn', knoten: 'Hausknoten der Fenns', fund: 'insel',
    halfOar: 'Am Half Oar sitzen fünf Flößer, nass und stumm. Floßmeisterin Oda Fenn hat sie über die Snappers Reach gestakt und ist dann selbst ' +
      'auf eine der hellen Inseln gesprungen, um die Alte Mutter von ihnen wegzulocken. Die Mutter liegt seitdem satt im Schlick der Rinne; satt ' +
      'schläft sie, aber nicht ewig.',
    reach: 'In der Rinne der Snappers Reach liegt die Alte Mutter im Schlick, ein Panzer wie ein umgedrehtes Boot, voller Bisskerben. Odas ' +
      'Stakstange steckt in der Bank; ihre Spur führt durchs Ried zu einer der hellen Inseln, die die Flößer meiden.',
    insel: 'Auf der hellen Insel sitzt Oda Fenn zwischen kalten Moorlichtern, das Knie geschwollen, den Hausknoten der Fenns ums Handgelenk. ' +
      'Sie kommt mit, wenn man sie stützt.'
  }
}

const uniq = a => [...new Set(a)]

export function vertrag(fassung = 'tam') {
  const f = FASSUNG[fassung]; if (!f) throw new Error(`unbekannte Fassung ${fassung}`)
  const insel = fassung === 'oda'
  const wer = { t: 'wesen', id: f.wer, name: f.name, rolle: 'schuetzling' }
  const knoten = { t: 'ding', id: KNOTEN, name: f.knoten, halter: f.wer }
  const ALLE = ['getoetet', 'geflohen', 'ergeben']
  return {
    id: 'sechs_floesser', titel: meta.titel, halle: H, art: 'rettung', stufe: 8, typ: 'dangerous',
    exklusiv: [`person:${f.wer}`, `wesen:${MUTTER}`],
    schritte: [
      { id: 'half_oar', frage: 'ORT', ort: HALF_OAR, name: 'Half Oar', frei: true, text: 'Am Half Oar nach den Flößern fragen' },
      { id: 'reach', frage: 'ORT', ort: REACH, name: 'die Snappers Reach', frei: true, sichtbar: false, text: 'Zur Snappers Reach' },
      { id: 'leise', frage: 'ORT', ort: REACH, bis: FENSTER, name: 'die Snappers Reach', frei: true, sichtbar: false, text: 'Die Rinne erreichen, solange die Alte Mutter schläft' },
      ...(insel ? [{ id: 'insel', frage: 'ORT', ort: INSEL, name: 'die helle Insel', frei: true, sichtbar: false, text: 'Odas Spur zur hellen Insel folgen' }] : []),
      { id: 'vertrieben', frage: 'AUSGANG', ziel: MUTTER, wie: ['geflohen'], frei: true, sichtbar: false, text: 'Die Alte Mutter aus der Rinne vertreiben' },
      { id: 'erlegt', frage: 'AUSGANG', ziel: MUTTER, wie: ['getoetet'], frei: true, sichtbar: false, text: 'Die Alte Mutter erlegen' },
      { id: 'heim', frage: 'ORT', ort: REEDCROSS, mit: f.wer, frei: true, sichtbar: false, text: `${f.name} lebend nach Reedcross bringen` },
      { id: 'knoten', frage: 'SACHE', sache: KNOTEN, frei: true, sichtbar: false, text: `Den ${f.knoten} mitbringen` }
    ],
    buehne: [
      // Die Reach ist eine Spur vom Half Oar: Sie zählt erst nach diesem Auftritt (Kern v2.2 R26), wer die Orts-ID kennt, überspringt nichts.
      { nach: 'half_oar', fakt: f.halfOar, zeigt: ['reach', 'leise'], schafft: [] },
      insel
        ? { nach: 'reach', fakt: f.reach, zeigt: ['insel', 'vertrieben', 'erlegt'], schafft: [mutter()] }
        : { nach: 'reach', fakt: f.reach, zeigt: ['heim', 'knoten', 'vertrieben', 'erlegt'], schafft: [wer, knoten, mutter()] },
      ...(insel ? [{ nach: 'insel', fakt: f.insel, zeigt: ['heim', 'knoten'], schafft: [wer, knoten] }] : []),
      // Wachzeile: ein eigener Eintrag auf demselben Auslöser „reach“, gemerkt je Eintrag (Kern v2.2 R27). Er entfällt, wenn „leise“ erfüllt ist.
      // Das ist hier genau „das Fenster ist verpasst“: „reach“ und „leise“ liegen am selben Ort, werden zusammen aufgedeckt und rasten an derselben
      // Engine-Ankunft ein; eine erzählte Ankunft öffnet keinen von beiden (R18). Reach erfüllt und leise nicht heißt also: leise ist unmöglich.
      // Ein allgemeiner Sonst-Auftritt („wenn unmöglich“) bleibt eine bewusste Grenze des Kerns (S2-K5, siehe Angriffsdatei).
      { id: 'wach', nach: 'reach', ausser: ['leise'], fakt: 'Die Alte Mutter ist wach. Sie liegt nicht mehr satt im Schlick, sondern quer in der Rinne, ' +
          'den Kopf über dem Wasser, und jedes Platschen lässt sie herumfahren.', schafft: [] },
      // Nur wer im Fenster mit einer Engine-Reise ankommt, bekommt diese Zeile (R18).
      { nach: 'leise', fakt: 'Die Alte Mutter schläft satt im Schlick. Wer leise durch die Rinne geht und sie nicht anrührt, kommt an ihr vorbei, hin und zurück.', schafft: [] }
    ],
    wege: [
      { id: 'leise', name: 'Ungesehen an der Mutter vorbei', braucht: uniq(['leise', f.fund, 'heim']), tabu: [{ frage: 'AUSGANG', ziel: MUTTER, wie: ALLE }], gold: 320, xp: 1800 },
      { id: 'vertrieben', name: 'Die Mutter vertrieben, heimgebracht', braucht: uniq(['reach', f.fund, 'vertrieben', 'heim']), gold: 300, xp: 1800 },
      { id: 'heim', name: 'Heimgebracht', braucht: uniq(['reach', f.fund, 'heim']), tabu: [{ frage: 'AUSGANG', ziel: MUTTER, wie: ['getoetet'] }], gold: 260, xp: 1800 },
      { id: 'erlegt', name: 'Heimgebracht, die Alte Mutter tot', braucht: uniq(['reach', f.fund, 'erlegt', 'heim']), gold: 220, xp: 1800 }
    ],
    teil: { id: 'teil', name: `Nur der ${f.knoten}`, braucht: uniq(['reach', f.fund, 'knoten']), gold: 130, xp: 900 }
  }
}
