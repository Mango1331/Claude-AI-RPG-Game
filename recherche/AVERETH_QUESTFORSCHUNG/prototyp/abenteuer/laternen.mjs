// Referenzabenteuer (Formatvorlage): Rettung mit Geleit, zwei Fassungen, zwei Vollwege, Teilstufe.
const H = 'town.blackgate'
const HUETTE = 'ort.dusk-08c.torfstecherhuette'

export const meta = {
  id: 'laternen', titel: 'Die Laternenfünf kehren nicht zurück', halle: H, reich: 'dusk', gebiet: 'dusk-08c',
  orte: [{ id: H, name: 'Blackgate', quelle: 'atlas' }, { id: 'dusk-08c', name: 'East Watch Flats', quelle: 'atlas' },
         { id: HUETTE, name: 'Torfstecherhütte in den East Watch Flats', quelle: 'organisch' }],
  art: 'rettung', rang: 'F', stufe: 6, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: false,
  voraussetzung: null, folgt: [], fassungen: ['keiler', 'schlammgeist'],
  aushang: 'Die Laternenfünf, eine junge Kompanie aus der Lost Company, sind vor drei Nächten in die East Watch Flats gezogen und nicht zurückgekehrt. ' +
    'Ihr letztes Lager war die Torfstecherhütte am Jägersteg. Die Gilde zahlt für jede Überlebende, die lebend am Schalter steht.',
  ohneEingreifen: 'Nach Ablauf des Aushangs bringt eine Patrouille der East Watch die Überlebende heim; die Gilde verliert den Auftrag, niemand stirbt deswegen.',
  kanon: [],
  neu: ['Schützling (ward) im Gefolge, gebunden an die Engine-Reise (heute nur ein Reisebegleiter: journeyReady → entryCompany)',
        'Bühnenauftritt mit reservierter ID bei Ankunft (Muster quarry.js)']
}

export function vertrag(fassung = 'keiler') {
  const gegner = fassung === 'keiler'
    ? [{ t: 'wesen', id: 'q.laternen.keiler1', name: 'Torfkeiler', familie: 'boar', gebiet: 'dusk-08c', stufe: 5, rolle: 'gegner' },
       { t: 'wesen', id: 'q.laternen.keiler2', name: 'Torfkeiler', familie: 'boar', gebiet: 'dusk-08c', stufe: 5, rolle: 'gegner' }]
    : [{ t: 'wesen', id: 'q.laternen.geist', name: 'Schlammgeist der Tümpel', familie: 'spirit', gebiet: 'dusk-08c', stufe: 6, rolle: 'gegner' }]
  const fakt = fassung === 'keiler'
    ? 'Zwei Torfkeiler wühlen um die Hütte. Drinnen liegt Tamsin Reed mit verbundenem Bein, die Laterne der Fünf neben sich.'
    : 'Über den Tümpeln vor der Hütte steht ein Schlammgeist. Drinnen liegt Tamsin Reed mit verbundenem Bein, die Laterne der Fünf neben sich.'
  const ruhe = fassung === 'keiler'
    ? [{ id: 'ruhe1', frage: 'AUSGANG', ziel: 'q.laternen.keiler1', wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: 'Die Keiler vertreiben oder erlegen' },
       { id: 'ruhe2', frage: 'AUSGANG', ziel: 'q.laternen.keiler2', wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: 'Die Keiler vertreiben oder erlegen' }]
    : [{ id: 'ruhe1', frage: 'AUSGANG', ziel: 'q.laternen.geist', wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: 'Den Schlammgeist bannen oder vertreiben' }]
  return {
    id: 'laternen', titel: meta.titel, halle: H, art: 'rettung', stufe: 6, typ: 'standard',
    exklusiv: ['person:q.laternen.tamsin'],
    schritte: [
      { id: 'huette', frage: 'ORT', ort: HUETTE, name: 'die Torfstecherhütte', text: 'Das letzte Lager der Fünf finden' },
      { id: 'heim', frage: 'ORT', ort: H, mit: 'q.laternen.tamsin', sichtbar: false, text: 'Tamsin lebend nach Blackgate bringen' },
      { id: 'laterne', frage: 'SACHE', sache: 'q.laternen.laterne', frei: true, sichtbar: false, text: 'Die Laterne der Fünf mitbringen' },
      ...ruhe
    ],
    buehne: [{ nach: 'huette', fakt, zeigt: ['heim', 'laterne', ...ruhe.map(r => r.id)], schafft: [
      { t: 'wesen', id: 'q.laternen.tamsin', name: 'Tamsin Reed', rolle: 'schuetzling' },
      { t: 'ding', id: 'q.laternen.laterne', name: 'Laterne der Laternenfünf', halter: 'q.laternen.tamsin' }, ...gegner] }],
    wege: [
      { id: 'ruhe', name: 'Heimgebracht, die Hütte ist wieder sicher', braucht: ['huette', 'heim', ...ruhe.map(r => r.id)], gold: 210, xp: 900 },
      { id: 'heim', name: 'Heimgebracht', braucht: ['huette', 'heim'], gold: 180, xp: 900 }
    ],
    teil: { id: 'teil', name: 'Nur die Laterne', braucht: ['huette', 'laterne'], gold: 90, xp: 450 }
  }
}
