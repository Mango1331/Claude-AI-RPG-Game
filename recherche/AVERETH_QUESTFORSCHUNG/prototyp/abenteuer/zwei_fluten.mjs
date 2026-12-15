// Lagenkette „Das Jahr der zwei Fluten“ (D4 §3.4), Modul 1 von 2: Der Pegelbote. Geleit ohne Uhr, zwei Fassungen der Gefahr an der Furt.
// Alderwatch · Alder Vale · Bell Vale (Flussauen und Kiesbänke) · Kronstraße Alderwatch → Pippin über die Erlenfurt (organischer Ort).
// Valedorn trägt das Motto „Die beiden Fluten“. Folge: „Was flussab läutet“ (zwei_fluten_bellwater) öffnet sich nur durch diese Tat.
const H = 'town.alderwatch'
const AMT = 'ort.vale-09c.crown-road-office'     // Siedlungsanker von Alderwatch: „Briefe und Straßenberichte“
const FURT = 'ort.vale-09c.erlenfurt'            // organischer Ort: die Kronstraße quert eine Erlenfurt in Bell Vale
const PIPPIN = 'town.pippin'
const Q = 'q.zwei_fluten'

export const meta = {
  id: 'zwei_fluten', titel: 'Das Jahr der zwei Fluten: Der Pegelbote', halle: H, reich: 'vale', gebiet: 'vale-09c',
  orte: [{ id: H, name: 'Alderwatch', quelle: 'atlas' }, { id: 'vale-09c', name: 'Bell Vale', quelle: 'atlas' },
         { id: AMT, name: 'Crown Road Office', quelle: 'atlas', anker: H }, { id: FURT, name: 'Erlenfurt an der Kronstraße', quelle: 'organisch' },
         { id: PIPPIN, name: 'Pippin', quelle: 'atlas' }, { id: 'vale-09b', name: 'Pippin Banks', quelle: 'atlas' }],
  art: 'geleit', rang: 'F', stufe: 3, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: false,
  voraussetzung: null,
  // Lage ohne Uhr: Nur eine abgeschlossene Tat (gleich welcher Weg) öffnet die nächste Stufe. Bleibt der Aushang liegen, verläuft die Lage still.
  folgt: [{ wenn: { weg: ['sicher', 'geleit', 'teil'] }, oeffnet: 'zwei_fluten_bellwater' }],
  fassungen: ['woelfe', 'schleime'],
  aushang: 'Die braune Flut steigt früher, als sich die Fährleute erinnern können. Kip, der Pegelbote des Crown Road Office, soll den ' +
    'Pegelbrief nach Pippin tragen und dort die Schlammlinie am Fährsteg ablesen; die Fährleute zahlen für die erste glaubhafte Warnung. ' +
    'An der Erlenfurt steht die Kronstraße unter Wasser, und es ist etwas auf dem Damm. Bringt Kip heil hin. — Crown Road Office, Alderwatch',
  ohneEingreifen: 'Nach Ablauf des Aushangs geht Kip mit einem Fuhrmann der Seven Wheels nach Pippin, einen Tag später als gehofft; die ' +
    'Fährleute ziehen ihre Kähne trotzdem rechtzeitig aufs Trockene. Niemand kommt dadurch zu Schaden, und was flussab läutet, bleibt Gerede.',
  kanon: [],
  neu: ['Schützling (ward) im Gefolge, an die Engine-Reise gebunden; genau einer je Vertrag',
        'Lagenkette ohne Uhr: das Folgemodul öffnet nur eine abgeschlossene Tat (folgt/voraussetzung), nie ein Datum',
        'Siedlungsanker als Engine-Ort (Treffpunkt im Crown Road Office) und organischer Ort an einem Atlasweg (Erlenfurt, ENT-478/483)',
        'Ankunft mit einem Ding in der Hand (ORT mit traegt) als Auslöser eines Auftritts (Fährmeisterin nur für den, der den Brief selbst bringt)',
        'Bühnenauftritt ohne neue Identität (nur ein Erzählsatz, z. B. Heddas Hinweis auf das Läuten flussab)']
}

const GEFAHR = {
  woelfe: {
    fakt: 'An der Erlenfurt steht die braune Flut knietief über der Kronstraße. Zwei Laubwölfe, vom Wasser aus dem Erlendickicht getrieben, ' +
      'stehen nass und gereizt auf dem Damm und lassen niemanden vorbei.',
    wesen: [{ id: 'wolf1', name: 'Laubwolf', familie: 'wolf', stufe: 3 }, { id: 'wolf2', name: 'Laubwölfin', familie: 'wolf', stufe: 2 }],
    text: 'Die Laubwölfe vom Damm vertreiben oder erlegen'
  },
  schleime: {
    fakt: 'An der Erlenfurt steht die braune Flut knietief über der Kronstraße. Zwei Flussschleime hat das Wasser auf den Damm gespült; ' +
      'sie liegen glänzend quer über dem Weg und ziehen alles an sich, was durch die Furt watet.',
    wesen: [{ id: 'schleim1', name: 'Flussschleim', familie: 'slime', stufe: 3 }, { id: 'schleim2', name: 'Flussschleim', familie: 'slime', stufe: 2 }],
    text: 'Die Flussschleime vom Damm vertreiben oder zerschlagen'
  }
}

export function vertrag(fassung = 'woelfe') {
  const g = GEFAHR[fassung] ?? GEFAHR.woelfe
  const kip = `${Q}.kip`
  // Auch ein Tier kann in der Produkt-Engine kapitulieren (erzählte Absicht „surrender“); wer den Damm so frei macht, hat ihn frei gemacht.
  const gefahr = g.wesen.map((w, i) => ({ id: `gefahr${i + 1}`, frage: 'AUSGANG', ziel: `${Q}.${w.id}`, wie: ['getoetet', 'geflohen', 'ergeben'],
    frei: true, sichtbar: false, text: g.text }))
  return {
    id: 'zwei_fluten', titel: meta.titel, halle: H, art: 'geleit', stufe: 3, typ: 'standard',
    exklusiv: [`person:${kip}`],
    schritte: [
      { id: 'amt', frage: 'ORT', ort: AMT, name: 'das Crown Road Office', frei: true, text: 'Kip im Crown Road Office abholen' },
      { id: 'furt', frage: 'ORT', ort: FURT, name: 'die Erlenfurt', frei: true, text: 'Die Erlenfurt an der Kronstraße erreichen' },
      // Das Geleit führt über die Furt: Eine Engine-Reise direkt nach Pippin umginge die Gefahr, für die der Aushang zahlt.
      { id: 'durch', frage: 'ORT', ort: FURT, mit: kip, frei: true, text: 'Kip über die Erlenfurt bringen' },
      { id: 'pippin', frage: 'ORT', ort: PIPPIN, mit: kip, text: 'Kip heil nach Pippin bringen' },
      // Teilstufe „Nur der Pegelbrief“: Alaric trägt den Brief selbst zum Fährsteg. Geschützt (traegt), damit eine erzählte Ankunft
      // in Pippin die Fährmeisterin nicht ruft, solange die Engine noch in Alderwatch steht (Kern v2.1, Regel 1).
      { id: 'steg', frage: 'ORT', ort: PIPPIN, traegt: `${Q}.pegelbrief`, name: 'Pippin mit dem Pegelbrief', frei: true, sichtbar: false,
        text: 'Den Pegelbrief selbst zum Fährsteg von Pippin tragen' },
      { id: 'brief', frage: 'SACHE', sache: `${Q}.pegelbrief`, an: `${Q}.hedda`, frei: true, sichtbar: false, text: 'Den Pegelbrief der Fährmeisterin geben' },
      ...gefahr
    ],
    buehne: [
      { nach: 'amt',
        fakt: 'Im Crown Road Office wartet Kip, der Pegelbote, vierzehn Jahre alt, den versiegelten Pegelbrief in der Umhängetasche. ' +
          'Er soll in Pippin die Schlammlinie am Fährsteg ablesen und mit dem Brief vergleichen; ohne seine Ablesung ist die Warnung nur Papier.',
        zeigt: ['steg', 'brief'],
        schafft: [{ t: 'wesen', id: kip, name: 'Kip', vorlage: 'commoner', rolle: 'schuetzling' },
                  { t: 'ding', id: `${Q}.pegelbrief`, name: 'Pegelbrief des Crown Road Office', halter: kip }] },
      { nach: 'furt', fakt: g.fakt, zeigt: gefahr.map(x => x.id),
        schafft: g.wesen.map(w => ({ t: 'wesen', id: `${Q}.${w.id}`, name: w.name, familie: w.familie, gebiet: 'vale-09c', stufe: w.stufe, rolle: 'gegner' })) },
      { nach: 'steg',
        fakt: 'Am Fährsteg von Pippin zieht Fährmeisterin Hedda die Kähne aufs Trockene. Einen Pegelbrief nimmt sie, wenn man ihn ihr gibt; ' +
          'glauben wird sie ihm erst, wenn jemand die Schlammlinie hier am Steg dagegenhält.',
        schafft: [{ t: 'wesen', id: `${Q}.hedda`, name: 'Fährmeisterin Hedda', vorlage: 'commoner', rolle: 'empfaenger' }] },
      { nach: 'pippin',
        fakt: 'Kip kniet am Steg, legt den Daumen an die Schlammlinie und liest laut gegen den Brief. Hedda nickt: Das reicht für eine Warnung. ' +
          'Leiser sagt sie, flussab an der Glockenfurt läute es wieder, jedes Mal, wenn das Wasser fällt.',
        schafft: [] }
    ],
    wege: [
      { id: 'sicher', name: 'Kip in Pippin, die Furt wieder frei', braucht: ['amt', 'furt', 'durch', 'pippin', ...gefahr.map(x => x.id)], gold: 70, xp: 450 },
      { id: 'geleit', name: 'Kip in Pippin', braucht: ['amt', 'furt', 'durch', 'pippin'], gold: 60, xp: 450 }
    ],
    teil: { id: 'teil', name: 'Nur der Pegelbrief', braucht: ['amt', 'steg', 'brief'], gold: 30, xp: 225 }
  }
}
