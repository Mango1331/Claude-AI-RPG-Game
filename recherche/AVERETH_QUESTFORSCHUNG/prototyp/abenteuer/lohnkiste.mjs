// Bergung mit zwei Fassungen (Goblinspäher / als Goblins verkleidete Söldner), Lage „Goblinzüge am Steinbruchpfad“ (D4).
// Ashbridge · Mossback Rise · Quarrymen’s Hut und Old Quarry am Alten Steinbruchpfad. Abgabe der Kiste am Schalter (ENT-436).
const H = 'town.stadt_bild'
const HUETTE = 'dusk.quarrymens-hut'
const BRUCH = 'dusk.old-quarry'
const KISTE = 'q.lohnkiste.kiste'

export const meta = {
  id: 'lohnkiste', titel: 'Die Lohnkiste vom Steinbruchpfad', halle: H, reich: 'dusk', gebiet: 'dusk-04d',
  orte: [{ id: H, name: 'Ashbridge', quelle: 'atlas' }, { id: 'dusk-04d', name: 'Mossback Rise', quelle: 'atlas' },
         { id: HUETTE, name: 'Quarrymen’s Hut', quelle: 'atlas' }, { id: BRUCH, name: 'Old Quarry', quelle: 'atlas' }],
  art: 'bergung', rang: 'F', stufe: 6, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: true,
  // Gehört zur Lage „Goblinzüge am Steinbruchpfad“, Stufe Anzeichen. Ist die Lage aktiv, folgt die Fassung ihrer Ursache
  // (Schutzgeldbande → soeldner, Kriegshäuptling/Flucht vor der Bärin → spaeher); sonst zieht der Planer aus Saat und ID.
  voraussetzung: { lage: 'goblinzuege_steinbruchpfad', stufe: 1 },
  folgt: [], fassungen: ['spaeher', 'soeldner'],
  aushang: 'Überfall am Alten Steinbruchpfad: Die Lohnkiste für die Kalkbrecher in den Quarry Hills ist fort. Der Fuhrmann liegt mit ' +
    'gebrochenem Arm in der White Ward und schwört auf Goblins, kleine Gestalten, Federpfeile, Gekreisch. Flint & Bell zahlt für die ' +
    'Kiste und dafür, dass der Pfad wieder sicher ist. Die Spur beginnt an der alten Quarrymen’s Hut. — Orrin Flint, Schmiedehof am Osttor',
  ohneEingreifen: 'Nach Ablauf des Aushangs zahlt Flint & Bell den Kalkbrechern den Lohn aus eigener Tasche und schickt die nächste Kiste ' +
    'mit zwei Wachen der High Keep. Die alte Kiste bleibt verschollen; niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-212: In der Fassung „Söldner“ sind Personen (Cade Murrow und seine zwei Leute) Vertragsziele; braucht die Öffnung für ' +
    'Gesetzlose als Ziele. In der Fassung „Späher“ bleiben Goblins Kreaturen ohne Kapitulation; es gibt dort bewusst keinen Weg „zur Aufgabe bringen“'],
  neu: ['Lage als Voraussetzung (D4) und Fassung aus der Lagenursache statt unabhängig gezogen',
        'Gefangener als Schützling (captive) im Gefolge, genau einer je Vertrag',
        'Kapitulation von Personen (surrender.js) als Vertragsausgang',
        'Bühnenwesen von Populationszählungen ausnehmen (die Späher dürfen nicht zugleich für eine Goblinjagd in Mossback Rise zählen)']
}

const kiste = halter => ({ t: 'ding', id: KISTE, name: 'Lohnkiste der Kalkbrecher', halter })
const kisteSchritt = { id: 'kiste', frage: 'SACHE', sache: KISTE, frei: true, sichtbar: false, text: 'Die Lohnkiste am Gildenschalter übergeben' }

export function vertrag(fassung = 'spaeher') {
  const kopf = { id: 'lohnkiste', titel: meta.titel, halle: H, art: 'bergung', stufe: 6, typ: 'standard', exklusiv: [`ding:${KISTE}`] }
  const huette = { id: 'huette', frage: 'ORT', ort: HUETTE, name: 'die Quarrymen’s Hut', text: 'Die Spur an der alten Steinbrecherhütte aufnehmen' }
  if (fassung === 'spaeher') return {
    ...kopf,
    schritte: [huette,
      { id: 'bruch', frage: 'ORT', ort: BRUCH, name: 'der Old Quarry', frei: true, sichtbar: false, text: 'Den Spuren zum Old Quarry folgen' },
      { id: 'sp1', frage: 'AUSGANG', ziel: 'q.lohnkiste.spaeher1', wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: 'Die Goblinspäher erlegen oder verjagen' },
      { id: 'sp2', frage: 'AUSGANG', ziel: 'q.lohnkiste.spaeher2', wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: 'Die Goblinspäher erlegen oder verjagen' },
      kisteSchritt],
    buehne: [
      { nach: 'huette', fakt: 'Die Hütte ist durchwühlt, Mehl und Kalkstaub auf den Dielen. Im Türpfosten steckt ein Pfeil mit Krähenfedern; ' +
          'kleine, nackte Fußspuren führen den Hang hinauf zum Old Quarry.', zeigt: ['bruch'], schafft: [] },
      { nach: 'bruch', fakt: 'Im aufgegebenen Kalkbruch hocken zwei Goblinspäher aus den Mossback Warrens um die aufgebrochene Lohnkiste ' +
          'und streiten kreischend über die Münzen.', zeigt: ['sp1', 'sp2', 'kiste'], schafft: [
          { t: 'wesen', id: 'q.lohnkiste.spaeher1', name: 'Goblinspäher', familie: 'goblin', gebiet: 'dusk-04d', stufe: 5, rolle: 'gegner' },
          { t: 'wesen', id: 'q.lohnkiste.spaeher2', name: 'Goblinspäher mit Krähenbogen', familie: 'goblin', gebiet: 'dusk-04d', stufe: 6, rolle: 'gegner' },
          kiste(BRUCH)] }],
    wege: [{ id: 'pfad', name: 'Kiste zurück, Pfad sicher', braucht: ['bruch', 'sp1', 'sp2', 'kiste'], gold: 160, xp: 900 }],
    teil: { id: 'teil', name: 'Nur die Kiste', braucht: ['bruch', 'kiste'], gold: 80, xp: 450 }
  }
  return {
    ...kopf, exklusiv: [...kopf.exklusiv, 'person:q.lohnkiste.cade'],
    schritte: [huette,
      { id: 'bezwungen', frage: 'AUSGANG', ziel: 'q.lohnkiste.cade', wie: ['getoetet', 'geflohen', 'ergeben'], frei: true, sichtbar: false, text: 'Cade Murrow bezwingen (erschlagen, verjagen oder zur Aufgabe bringen)' },
      { id: 'ergeben', frage: 'AUSGANG', ziel: 'q.lohnkiste.cade', wie: ['ergeben'], frei: true, sichtbar: false, text: 'Cade Murrow zur Aufgabe bringen' },
      { id: 'keep', frage: 'ORT', ort: H, mit: 'q.lohnkiste.cade', frei: true, sichtbar: false, text: 'Cade nach Ashbridge bringen und der High Keep übergeben' },
      kisteSchritt],
    buehne: [
      { nach: 'huette', fakt: 'In der Hütte zählen drei Männer mit kalkweiß bemalten Gesichtern Münzen aus der Lohnkiste; Masken aus Fell und ' +
          'Krähenfedern hängen am Haken. Ihr Anführer, Cade Murrow, ein Söldner zwischen zwei Verträgen, legt die Hand an den Säbel.',
        zeigt: ['bezwungen', 'ergeben', 'keep', 'kiste'], schafft: [
          { t: 'wesen', id: 'q.lohnkiste.cade', name: 'Cade Murrow', vorlage: 'bandit', gebiet: 'dusk-04d', stufe: 6, rolle: 'gegner' },
          { t: 'wesen', id: 'q.lohnkiste.soeldner1', name: 'Söldner mit Goblinmaske', vorlage: 'bandit', gebiet: 'dusk-04d', stufe: 4, rolle: 'gegner' },
          { t: 'wesen', id: 'q.lohnkiste.soeldner2', name: 'Söldner mit Goblinmaske', vorlage: 'bandit', gebiet: 'dusk-04d', stufe: 4, rolle: 'gegner' },
          kiste(HUETTE)] }],
    wege: [
      { id: 'keep', name: 'Cade der High Keep übergeben, Kiste zurück', braucht: ['huette', 'ergeben', 'keep', 'kiste'], gold: 180, xp: 900 },
      { id: 'pfad', name: 'Kiste zurück, Pfad sicher', braucht: ['huette', 'bezwungen', 'kiste'], gold: 160, xp: 900 }
    ],
    teil: { id: 'teil', name: 'Nur die Kiste', braucht: ['huette', 'kiste'], gold: 80, xp: 450 }
  }
}
