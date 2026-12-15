// Besetzte Ruine als Einmalstätte (D5 §3.9), ausgehängt in Waywain (Atlashalle ohne Engine-Halle). Zwei ehrliche Vollwege:
// die Stätte räumen (Sturm) oder die Hauptfrau zum Abzug bewegen und ihr freien Abzug zusagen (Abzug, ohne Blut); in beiden Fällen
// muss der gefangene Fuhrknecht heim. Teilstufe: nur der Fuhrknecht. Das Wort gilt erst, wenn Merel angenommen hat (WAHL nach dem Abzug):
// Lehnt sie ab, bleibt der Sturm offen. Wer auch nur ein Feld der Garbe selbst auflöst, hat keinen Abzug ohne Blut (Tabu AUSGANG feld);
// wer nach dem Wort stürmt, verbaut beide Vollwege. Wer Merel nach ihrer Aufgabe oder ihrem Abzug tötet (Wortbruch, Kern v2.2 R22), bekommt
// keinen Weg bezahlt: Der Abzug wird unmöglich, der Sturm trägt ein Wortbruch-Tabu. Die Stätte ist eine Einmalstätte, Merel ist an ihr
// Kopffeld gekoppelt (staette.wesen).
// Waywain · Wain Hills · Kiln Banks · White Kilns an der Königsstraße (Drovers Rest – Waywain – Ashbridge).
const H = 'town.waywain'
const KILNS = 'dusk.white-kilns'
const STAETTE = 'white-kilns.oefen'
const Q = 'q.white_kilns'
const MEREL = `${Q}.merel`, NELL = `${Q}.nell`

export const meta = {
  id: 'white_kilns', titel: 'Feuer in den White Kilns', halle: H, reich: 'dusk', gebiet: 'dusk-01a',
  orte: [{ id: H, name: 'Waywain', quelle: 'atlas' }, { id: KILNS, name: 'White Kilns', quelle: 'atlas' },
         { id: 'dusk-01a', name: 'Kiln Banks', quelle: 'atlas' }, { id: 'ort.dusk-01b.axle-keep', name: 'Axle Keep', quelle: 'atlas', anker: H }],
  art: 'raeumung', rang: 'F', stufe: 10, typ: 'dangerous', seltenheit: 'gewoehnlich', dauer: 5, kampfPflicht: true,
  voraussetzung: null, folgt: [], fassungen: null,
  // Einmalstätte: legt der Planer mit dem Aushang in der Welt an (modulVertrag → staetten; keine Erneuerung). Das Kopffeld ist an Merel gekoppelt.
  staette: { id: STAETTE, ort: KILNS, felder: ['torwache', 'pluenderer', 'garbe'], kopf: 'garbe', erneuerung: null, wesen: { garbe: MEREL },
             besatzung: { torwache: '2 Söldner der Roten Garbe am Brennofentor (bandit, L8)', pluenderer: '2 Plünderer an den Fuhrwerken (bandit, L9)',
                          garbe: 'Hauptfrau Merel Gash mit ihrer Leibwache (bandit, L10, Elite)' } },
  aushang: 'Nachts brennen Feuer in den alten White Kilns an der Königsstraße. Zwei Fuhrwerke von Axle Keep sind nicht in Ashbridge ' +
    'angekommen, und Nell Dray, der Fuhrknecht, wird vermisst. Axle Keep zahlt, wenn die Kalköfen leer sind und Nell heim ist. ' +
    'Wer die Leute dort ohne Blut zum Abzug bringt, bekommt mehr. — Axle Keep, Gespanne und Radwechsel, Waywain',
  ohneEingreifen: 'Nach Ablauf des Aushangs zieht die Rote Garbe über den Wildpfad nach Gorse weiter, bevor Axle Keep einen bewaffneten Wagenzug ' +
    'beisammen hat; Nell Dray lassen sie an der Königsstraße frei. Die Kalköfen stehen wieder leer. Niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-212: Die Rote Garbe (eine Söldnerkompanie zwischen zwei Kriegen, die auf der Königsstraße Fuhrwerke nimmt) ist eine Bande von ' +
          'Personen als Vertragsziel; braucht die Öffnung für Gesetzlose als Ziele (Tat: Straßenraub, kein Eid- oder Paktschutz)',
          'Waywain ist Atlashalle ohne Engine-Halle (eine der sechs): Aushang und Abgabe dort brauchen eine Gildenhalle in der Engine',
          'Ausgehandelter Abzug einer Bande als Engine-Ausgang (Flucht nach gegebenem Wort) statt Kampf'],
  neu: ['Einmalstätte (Ebene ohne Erneuerung, entsteht mit dem Aushang) an einem Atlasort mit Feldern und Kopf; Räumung wie Dungeonabschnitte ' +
        '(clearEvents); das Kopffeld ist an Merel gekoppelt (wer das Feld auflöst, entscheidet ihren Ausgang, und umgekehrt)',
        'Abzug löst die übrigen Felder als „abgezogen“ auf (ebene.feld mit wie „geflohen“, gebucht von der Garbe selbst, nicht von Alaric)',
        'Gefangener als Schützling (captive) im Gefolge, an die Engine-Reise gebunden; genau einer je Vertrag',
        'Verhandlung als Engine-Probe gegen Merel (Elite L10): Nimmt sie an, bucht die Engine im selben Zug den Abzug (geflohen) und das ' +
        'gegebene Wort (WAHL, erst nach dem Abzug möglich); lehnt sie ab, ist kein Wort gegeben und der Sturm bleibt offen. Ohne Probe wäre ' +
        'der bestbezahlte Weg ein einziger Befehl',
        'Gegebenes Wort als Tabu für den Sturm (Wortbruch); jedes von Alaric aufgelöste Feld der Torwache oder der Plünderer als Tabu für den ' +
        'Abzug (kein Abzug ohne Blut; Prüffrage AUSGANG ebene+feld)',
        'Wortbruch (Kern v2.2 R22): Tötet Alaric Merel nach ihrer Aufgabe oder ihrem Abzug, ist der Abzug unmöglich („nach dem Abzug ' +
        'getötet“) und der Sturm verbaut (TABU AUSGANG ziel mit wortbruch: true); stirbt sie durch andere, bleibt ihr Ausgang stehen',
        'Kampf an einer Stätte nur vor Ort: Der Kern prüft heute nur das gekoppelte Kopffeld (an Merels Ort), nicht die Felder der Torwache ' +
        'und der Plünderer; staette() nennt den Ort der Stätte dafür schon (Kernbefund, white_kilns.angriff)']
}

export function vertrag() {
  return {
    id: 'white_kilns', titel: meta.titel, halle: H, art: 'raeumung', stufe: 10, typ: 'dangerous',
    exklusiv: [`ort:${KILNS}`, `ebene:${STAETTE}`, `person:${MEREL}`],
    schritte: [
      { id: 'kilns', frage: 'ORT', ort: KILNS, name: 'White Kilns', text: 'Zu den White Kilns an der Königsstraße' },
      { id: 'geraeumt', frage: 'AUSGANG', ebene: STAETTE, frei: true, text: 'Die Kalköfen räumen (getötet, geflohen oder ergeben zählt)' },
      { id: 'abgezogen', frage: 'AUSGANG', ziel: MEREL, wie: ['geflohen'], sichtbar: false, text: 'Merel Gash und die Rote Garbe zum Abzug bewegen' },
      // Das Wort ist erst möglich, wenn Merel angenommen hat: Lehnt sie ab, gibt es kein Wort, das ein Sturm brechen könnte.
      { id: 'wort', frage: 'WAHL', optionen: ['abzug'], nach: 'abgezogen', sichtbar: false,
        text: 'Merel Gash freien Abzug über den Wildpfad zusagen' },
      { id: 'heim', frage: 'ORT', ort: H, mit: NELL, frei: true, sichtbar: false, text: 'Nell Dray lebend nach Waywain bringen' }
    ],
    buehne: [{ nach: 'kilns',
      fakt: 'In den White Kilns brennen zwei Öfen, davor stehen die Fuhrwerke von Axle Keep mit aufgeschlagenen Planen. Am Brennofentor wartet ' +
        'die Rote Garbe, eine Kompanie aus Blackgate ohne Kontrakt. Ihre Hauptfrau Merel Gash sitzt auf einem Leimfass: „Wir nehmen, was die ' +
        'Straße bringt, bis wieder einer zahlt. Oder du nennst mir einen Grund, weiterzuziehen.“ Im unteren Ofen ist Nell Dray an einen Ring gebunden.',
      zeigt: ['abgezogen', 'wort', 'heim'],
      schafft: [
        { t: 'wesen', id: MEREL, name: 'Merel Gash, Hauptfrau der Roten Garbe', vorlage: 'bandit', gebiet: 'dusk-01a', stufe: 10, elite: true, rolle: 'gegner' },
        { t: 'wesen', id: NELL, name: 'Nell Dray, Fuhrknecht von Axle Keep', vorlage: 'laborer', gebiet: 'dusk-01a', stufe: 3, rolle: 'schuetzling' }] }],
    wege: [
      // Tabu: Löst Alaric selbst ein Feld der Torwache oder der Plünderer auf, ist es kein Abzug ohne Blut, auch wenn Merel danach abzieht.
      // (Merels eigenes Kopffeld ist an sie gekoppelt: Ihr Abzug löst es durch Alaric auf und darf daher nicht im Tabu stehen.)
      { id: 'abzug', name: 'Abzug ohne Blut', braucht: ['kilns', 'abgezogen', 'wort', 'heim'],
        tabu: [{ frage: 'AUSGANG', ebene: STAETTE, feld: 'torwache', von: 'pc' }, { frage: 'AUSGANG', ebene: STAETTE, feld: 'pluenderer', von: 'pc' }], gold: 320, xp: 2250 },
      // Tabu: nach dem Wort kein Sturm; und wer Merel nach ihrer Aufgabe oder ihrem Abzug tötet, hat keine Räumung, sondern eine Hinrichtung
      // (Wortbruch, Kern v2.2 R22). Stirbt sie durch andere, oder fällt sie im Kampf ohne vorigen Ausgang, bleibt der Sturm bezahlt.
      { id: 'sturm', name: 'Öfen geräumt', braucht: ['kilns', 'geraeumt', 'heim'],
        tabu: [{ frage: 'WAHL', id: 'wort' }, { frage: 'AUSGANG', ziel: MEREL, wie: ['getoetet'], wortbruch: true }], gold: 300, xp: 2250 }
    ],
    teil: { id: 'teil', name: 'Nur Nell Dray heim', braucht: ['kilns', 'heim'], gold: 150, xp: 1125 }
  }
}

/** Die Einmalstätte, wie der Planer sie mit dem Aushang in der Welt anlegt (eigene Instanz, nie erneuert; Kopffeld an Merel gekoppelt). */
// `ort` ist Angabe für die Engine (Kampf an der Stätte nur vor Ort); der Kern v2.2 wertet ihn noch nicht aus (Kernbefund, white_kilns.angriff).
export const staette = () => ({ [STAETTE]: { instanz: 1, ort: meta.staette.ort, felder: [...meta.staette.felder], kopf: meta.staette.kopf,
  wesen: { ...meta.staette.wesen }, einmal: true, geraeumt: null, fortschritt: {} } })
