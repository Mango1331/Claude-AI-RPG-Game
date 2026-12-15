// Folgeauftrag von „Sechs Flößer, ein Floß“: Wache mit Gastrecht-Entscheidung. Spearbeck · Long Fen · Crossed Reeds · White Clutch.
// Idee: D5 §3.6. Gutachterkorrekturen: kein Verbrauch des Geleges durch bloßen Zeitablauf (die Gilde verliert nur den Auftrag),
// keine Uhrzeit im Aushang, Personen als Gegner nur mit Kanoneintrag (ENT-212), WAHL als echte Entscheidung, nicht als Quiz.
const H = 'town.spearbeck'
const CLUTCH = 'dusk.white-clutch'
const CORRAN = 'q.wachnacht_white_clutch.corran'
const NESS = 'q.wachnacht_white_clutch.ness'
const GASTKNOTEN = 'q.wachnacht_white_clutch.gastknoten'
const GELEGE = 'q.wachnacht_white_clutch.gelege'
// Die Neumondnacht: Tag 3, 20 Uhr bis Tag 4, 5 Uhr (absolute Minuten ab Aushangtag 1; der Planer verschiebt sie mit dem Aushang).
export const NACHT_START = 2 * 1440 + 20 * 60
export const NACHT_ENDE = 3 * 1440 + 5 * 60

export const meta = {
  id: 'wachnacht_white_clutch', titel: 'Wachnacht am White Clutch', halle: H, reich: 'dusk', gebiet: 'dusk-12d',
  orte: [{ id: H, name: 'Spearbeck', quelle: 'atlas' }, { id: 'town.reedcross', name: 'Reedcross (Mooring House)', quelle: 'atlas' },
         { id: 'dusk-12d', name: 'Crossed Reeds', quelle: 'atlas' }, { id: CLUTCH, name: 'White Clutch (Bewachte Schildkröteneier)', quelle: 'atlas' }],
  art: 'wache', rang: 'F', stufe: 5, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 3, kampfPflicht: false,
  // Jeder volle Weg der Rettung öffnet die Wache (FORMAT §5 kennt nur einen Weg; hier als Liste).
  voraussetzung: { vertrag: 'sechs_floesser', weg: ['leise', 'vertrieben', 'heim', 'erlegt'] },
  folgt: [],
  fassungen: null,
  aushang: 'Gastrecht gilt auch für Schildkröten, sagt man in Reedcross. Die geretteten Flößer haben im Ried einen Kahn gesehen, der zum White ' +
    'Clutch wollte; in der nächsten Neumondnacht kommen Eierdiebe. Das Mooring House zahlt für eine Wache am Gelege bis zum Morgen. ' +
    'Das Gelege bleibt, wo es ist.',
  ohneEingreifen: 'Nach Ablauf wachen die Hausbootfamilien selbst mit Stangen und Laternen am White Clutch; die Gilde verliert den Auftrag, ' +
    'und niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-212: Zwei Eierdiebe (Personen, Vorlage laborer) sind Gegner der Wege „Abgewehrt“ und „Gehalten“; der Weg „Gastrecht“ kommt ohne ' +
          'Ausgang gegen Personen aus. Ohne Freigabe von Personen als Vertragsziele bleibt nur der Gastrecht-Weg zahlbar.'],
  neu: ['Wache (ORT halten) mit Bühnenauftritt bei der Ankunft und Ankunftsfenster (ORT bis: vor Einbruch der Nacht)',
        'Wachbeginn (halten.ab): Der Posten zählt ab Einbruch der Nacht; wer früh kommt und vor der Nacht kurz geht, verliert nichts',
        'Übergabe einer Bühnen-Sache an eine Bühnenperson als Engine-Befehl (SACHE an: Person), nur vor Ort; ein unbezwungener Gegner gibt nichts her',
        'Gastknoten an einen der beiden Diebe: zwei SACHE-Schritte (an Corran, an Ness), zwei gleich bezahlte Gastrecht-Wege',
        'Ortsgebundene Sache (Gelege) mit dem Ort als Halter; „liegt noch dort“ als Prüfung (SACHE an: Ort)',
        'WAHL im Feld (Gastrecht oder Abwehr), nicht an der Theke: kein Edit-Orakel, weil keine verdeckte Wahrheit bewertet wird']
}

export function vertrag() {
  const WIE_SANFT = ['geflohen', 'ergeben'], WIE_ALLE = ['getoetet', 'geflohen', 'ergeben']
  const BLUT = [{ frage: 'AUSGANG', ziel: CORRAN, wie: ['getoetet'] }, { frage: 'AUSGANG', ziel: NESS, wie: ['getoetet'] }]
  // Red Team: Gäste bekämpft man nicht. Wer „Gastrecht“ wählt und die Diebe dann doch vertreibt oder zur Aufgabe zwingt, bricht es;
  // sonst holte er sich für die Tat der Abwehr den höheren Gastrecht-Lohn. Ein Wortbruch (Tötung nach der Aufgabe) trifft beide Tabus
  // als „getötet“ (Kern v2.2 R22); kein Weg und keine Teilstufe zahlen ihn (kein wortbruch:true).
  const GAST = [{ frage: 'AUSGANG', ziel: CORRAN, wie: WIE_ALLE }, { frage: 'AUSGANG', ziel: NESS, wie: WIE_ALLE }]
  return {
    id: 'wachnacht_white_clutch', titel: meta.titel, halle: H, art: 'wache', stufe: 5, typ: 'standard',
    exklusiv: [`ort:${CLUTCH}`],
    schritte: [
      // Red Team: Ankunft vor Einbruch der Nacht. Mit bis = Nachtende zahlte eine Ankunft um fünf Uhr den vollen Lohn für eine Wache von null Minuten.
      { id: 'clutch', frage: 'ORT', ort: CLUTCH, bis: NACHT_START, name: 'der White Clutch', text: 'Vor Einbruch der Neumondnacht zum White Clutch' },
      // Wachbeginn mit der Nacht (halten.ab, Kern v2.2 R24): Wer früh kommt und vor der Nacht noch einmal nach Reedcross geht, verliert nichts;
      // wer nach Einbruch der Nacht geht, bricht die Wache; wer erst danach kommt, war nicht rechtzeitig auf dem Posten.
      { id: 'nacht', frage: 'ORT', ort: CLUTCH, halten: { ab: NACHT_START, bis: NACHT_ENDE }, name: 'der White Clutch', frei: true, text: 'Die Neumondnacht am Gelege halten' },
      { id: 'gelege', frage: 'SACHE', sache: GELEGE, an: CLUTCH, frei: true, sichtbar: false, text: 'Das Gelege bleibt im White Clutch' },
      { id: 'entscheid', frage: 'WAHL', optionen: ['gast', 'abwehr'], nach: 'clutch', frei: true, sichtbar: false, text: 'Über Corran und Ness entscheiden: Gastrecht oder Abwehr' },
      // Wem Alaric den Knoten reicht, der ist Gast. Red Team (Kern v2.2 R20): Ein unbezwungener Gegner gibt nichts her (geber_wehrt_sich).
      // Mit nur „an Corran“ stünde Gastrecht nach einem Knoten an Ness still offen und ginge nur noch über einen Kampf, der es bricht.
      { id: 'knoten', frage: 'SACHE', sache: GASTKNOTEN, an: CORRAN, frei: true, sichtbar: false, text: 'Corran den Gastknoten reichen' },
      { id: 'knoten_ness', frage: 'SACHE', sache: GASTKNOTEN, an: NESS, frei: true, sichtbar: false, text: 'oder Ness den Gastknoten reichen' },
      { id: 'corran', frage: 'AUSGANG', ziel: CORRAN, wie: WIE_SANFT, frei: true, sichtbar: false, text: 'Corran vertreiben oder zur Aufgabe bringen' },
      { id: 'ness', frage: 'AUSGANG', ziel: NESS, wie: WIE_SANFT, frei: true, sichtbar: false, text: 'Ness vertreiben oder zur Aufgabe bringen' },
      // Für den harten Weg zählt jeder Ausgang; diese beiden Zeilen bleiben auf der Karte verdeckt (kein Ziel „töte sie“).
      { id: 'corran_hart', frage: 'AUSGANG', ziel: CORRAN, wie: WIE_ALLE, frei: true, sichtbar: false, text: 'Corran ist bezwungen' },
      { id: 'ness_hart', frage: 'AUSGANG', ziel: NESS, wie: WIE_ALLE, frei: true, sichtbar: false, text: 'Ness ist bezwungen' }
    ],
    buehne: [{ nach: 'clutch',
      fakt: 'Am White Clutch liegt das Gelege der Alten Mutter warm im Torf unter Schilfmatten. Die Hüterin Maelis legt Alaric den Gastknoten des ' +
        'Schreins in die Hand: Wem er ihn reicht, der ist Gast von Reedcross, und ein Gast nimmt nichts vom Tisch des Wirts. Im Schilf liegt ein ' +
        'Kahn; Corran und Ness, zwei Torfstecher aus dem Ried, warten auf die dunkle Stunde. Sie haben seit dem Winter nichts verkauft. ' +
        'Maelis bittet Alaric, ab Einbruch der Nacht vom Gelege nicht mehr zu weichen, bis die Neumondnacht vorbei ist.',
      zeigt: ['gelege', 'entscheid', 'knoten', 'knoten_ness', 'corran', 'ness'],
      schafft: [{ t: 'wesen', id: 'q.wachnacht_white_clutch.maelis', name: 'Maelis, Hüterin des White Clutch', rolle: 'zeugin' },
                { t: 'ding', id: GASTKNOTEN, name: 'Gastknoten des White Clutch', halter: 'pc' },
                { t: 'ding', id: GELEGE, name: 'Gelege der Alten Mutter', halter: CLUTCH },
                { t: 'wesen', id: CORRAN, name: 'Corran, Torfstecher', vorlage: 'laborer', stufe: 5, rolle: 'gegner' },
                { t: 'wesen', id: NESS, name: 'Ness, Torfstecherin', vorlage: 'laborer', stufe: 4, rolle: 'gegner' }] }],
    wege: [
      { id: 'gastrecht', name: 'Gastrecht gewährt', braucht: ['clutch', 'gelege', 'entscheid', 'knoten', 'nacht'], wahl: { entscheid: 'gast' }, tabu: GAST, gold: 160, xp: 750 },
      { id: 'gastrecht_ness', name: 'Gastrecht gewährt (über Ness)', braucht: ['clutch', 'gelege', 'entscheid', 'knoten_ness', 'nacht'], wahl: { entscheid: 'gast' }, tabu: GAST, gold: 160, xp: 750 },
      { id: 'abgewehrt', name: 'Die Diebe abgewehrt', braucht: ['clutch', 'gelege', 'entscheid', 'corran', 'ness', 'nacht'], wahl: { entscheid: 'abwehr' }, tabu: BLUT, gold: 140, xp: 750 },
      { id: 'gehalten', name: 'Gehalten, Blut im Ried', braucht: ['clutch', 'gelege', 'entscheid', 'corran_hart', 'ness_hart', 'nacht'], wahl: { entscheid: 'abwehr' }, gold: 100, xp: 750 }
    ],
    teil: { id: 'teil', name: 'Die Diebe gestellt, die Nacht nicht gehalten', braucht: ['clutch', 'corran_hart', 'ness_hart'], gold: 70, xp: 375 }
  }
}
