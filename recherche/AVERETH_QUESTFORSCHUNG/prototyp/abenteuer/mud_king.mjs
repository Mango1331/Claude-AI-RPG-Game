// Sonderwesen mit gewaltfreiem Vollweg über WAHL + ORT („zahlen oder kämpfen“). Spearbeck · Long Fen · Broken Stern (Eel Tongue),
// Half Oar (Crossed Reeds), Mud King (Raft Shallows). Ideen: D1 §3.9 (Zahlungsroute über die Floßälteste), D2 A8 (Der Schlammkönig).
// Der Schlammkönig hat sein altes Loch in den Raft Shallows verlassen und liegt im Wrack am Broken Stern, in der Enge der Eel Tongue.
// Die alte Rinne der Flößer führt am leeren Loch vorbei: Wer sie kennt, braucht den König nicht anzurühren.
const H = 'town.spearbeck'
const STERN = 'dusk.broken-stern'
const HALF_OAR = 'dusk.half-oar'
const LOCH = 'dusk.mud-king'
const KOENIG = 'q.mud_king.koenig'
const MUNA = 'q.mud_king.muna'

export const meta = {
  id: 'mud_king', titel: 'Der Schlammkönig vom Broken Stern', halle: H, reich: 'dusk', gebiet: 'dusk-12c',
  orte: [{ id: H, name: 'Spearbeck', quelle: 'atlas' }, { id: 'town.reedcross', name: 'Reedcross (Mooring House)', quelle: 'atlas' },
         { id: 'dusk-12c', name: 'Eel Tongue', quelle: 'atlas' }, { id: STERN, name: 'Broken Stern (Zerbrochenes Jagdboot)', quelle: 'atlas' },
         { id: HALF_OAR, name: 'Half Oar (Unterschlupf der Flößer)', quelle: 'atlas' },
         { id: 'dusk-12a', name: 'Raft Shallows', quelle: 'atlas' }, { id: LOCH, name: 'Mud King (Spuren eines alten Männchens)', quelle: 'atlas' }],
  art: 'kopfgeld', rang: 'F', stufe: 10, typ: 'dangerous', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: false,
  voraussetzung: null, folgt: [], fassungen: null,
  aushang: 'Seit dem Frühjahr liegt ein alter Schnapper, den die Flößer den Schlammkönig nennen, im Wrack am Broken Stern und lässt kein Floß durch die Enge, ' +
    'die von der Eel Tongue nach Spearbeck führt. Die Hausbootfamilien vom Mooring House in Reedcross zahlen über die Halle von Spearbeck, sobald ' +
    'der Torf wieder auf dem Wasser geht – wie, ist ihnen gleich. Die Floßälteste am Half Oar kennt die alten Rinnen, aber im Moor wird Wissen nicht verschenkt.',
  ohneEingreifen: 'Nach Ablauf tragen die Flößer ihren Torf weiter über den Binsenweg; der Schlammkönig bleibt im Wrack, und niemand kommt dadurch zu Schaden.',
  kanon: [],
  neu: ['Eliteprofil für ein Sonderwesen (Feld elite am Bühnenwesen: armored_beast L10 mit HP-Zuschlag); FORMAT kennt kein Eliteprofil',
        'Zahlung an eine Bühnenperson als Engine-Buchung: Die WAHL „zahlen“ bucht Munas Preis (40 G) im selben Befehl ab, ohne Guthaben gibt es sie nicht (WAHL preis)',
        'Bedingte Bühnenauftritte nach einer WAHL, je Eintrag gemerkt: Muna steht nur nach „zahlen“ am Floß (zeigt die Rinne), nach „kämpfen“ bleibt sie beim Netz (zeigt nichts)',
        'Schützling im Gefolge (Muna stakt das erste Torffloß), an die Engine-Reise gebunden',
        'Begegnungsregel: Die alte Rinne führt am leeren Loch vorbei, ohne Auftritt des Königs']
}

// Schlammkönig: armored_beast-Anker, Stufe 10 (g = 9): HP 70 × 2,8 = 196 (Elite ×1,5 ≈ 294), ATK 12 × 2,98 ≈ 35,8, DEF 5.
// Wortbruch (Kern v2.2 R22): Flieht der König vor Alaric und erschlägt Alaric ihn danach doch, zahlt weder „vertrieben“ noch „erlegt“
// (kein wortbruch:true), und das Tabu der Rinne gilt als verletzt. Inhaltlich gewollt: Wer den alten König ziehen lässt, hält Wort.
export function vertrag() {
  return {
    id: 'mud_king', titel: meta.titel, halle: H, art: 'kopfgeld', stufe: 10, typ: 'dangerous',
    exklusiv: [`wesen:${KOENIG}`, `person:${MUNA}`],
    schritte: [
      { id: 'stern', frage: 'ORT', ort: STERN, name: 'der Broken Stern', frei: true, text: 'Zum Wrack am Broken Stern' },
      { id: 'vertrieben', frage: 'AUSGANG', ziel: KOENIG, wie: ['geflohen'], frei: true, sichtbar: false, text: 'Den Schlammkönig aus der Enge vertreiben' },
      { id: 'erlegt', frage: 'AUSGANG', ziel: KOENIG, wie: ['getoetet'], frei: true, sichtbar: false, text: 'Den Schlammkönig erlegen' },
      // Geordnete Kette des Handels: erst Muna treffen, dann entscheiden, dann mit ihr durch die Rinne.
      { id: 'oar', frage: 'ORT', ort: HALF_OAR, name: 'Half Oar', text: 'Am Half Oar mit der Floßältesten reden' },
      // Der Preis wird mit der Wahl gebucht; ohne vierzig Gold in der Börse lehnt die Engine „zahlen“ ab (kein_guthaben). Verdeckt ist die Wahl
      // erst nach dem Half Oar möglich (Kern v2.2 R26, zusätzlich zu nach: 'oar'), ein abgelehnter Versuch kostet nichts.
      // Netto zahlt die Rinne damit 280: weniger als das Vertreiben (300), mehr als das Erlegen (260).
      { id: 'handel', frage: 'WAHL', optionen: ['zahlen', 'kaempfen'], preis: { zahlen: 40 }, nach: 'oar', sichtbar: false, text: 'Munas Preis für die alte Rinne: 40 Gold zahlen oder kämpfen' },
      { id: 'rinne', frage: 'ORT', ort: LOCH, mit: MUNA, name: 'die alte Rinne am Mud King', sichtbar: false, text: 'Mit Muna das erste Torffloß durch die alte Rinne bringen' }
    ],
    buehne: [
      { nach: 'stern',
        fakt: 'Im Wrack am Broken Stern, einem zerbrochenen Jagdboot in der Enge der Eel Tongue, liegt der Schlammkönig: ein alter Schnapper, der ' +
          'Panzer bemoost, der Kopf breit wie ein Ruderblatt. Jedes Floß, das durch die Enge will, muss an ihm vorbei.',
        zeigt: ['vertrieben', 'erlegt'],
        schafft: [{ t: 'wesen', id: KOENIG, name: 'Der Schlammkönig', familie: 'armored_beast', gebiet: 'dusk-12c', stufe: 10, elite: true, rolle: 'gegner' }] },
      { nach: 'oar',
        fakt: 'Am Half Oar flickt die Floßälteste Muna Reedgate Netze. Sie kennt die alte Rinne durch die Raft Shallows, die am leeren Loch des ' +
          'Schlammkönigs vorbeiführt und die Enge der Eel Tongue meidet. Ihr Preis sind vierzig Gold: Im Moor wird Wissen nicht verschenkt. ' +
          'Wer zahlt, dem stakt sie das erste Torffloß selbst durch die Rinne; wer ablehnt, dem wünscht sie Glück im Wrack.',
        zeigt: ['handel'],
        schafft: [] },
      // Muna betritt die Bühne erst nach dem Handel und nur, wenn Alaric gezahlt hat (buehne wahl). Vorher kann niemand mit ihr durch die
      // Rinne, also bindet keine frühe Reise den Schritt; sie steht am Half Oar (Engine-Ort ihres Auftritts, Kern v2.2 R19).
      // Nach „kämpfen“ kommt ein eigener Eintrag auf demselben Auslöser: Muna bleibt beim Netz, die Rinne bleibt verdeckt. Der Kern merkt
      // Auftritte je Eintrag und deckt nur mit tatsächlich gezeigten Einträgen auf (Kern v2.2 R27; in v2.1 hätte dieser Eintrag die Rinne mit aufgedeckt).
      { id: 'gezahlt', nach: 'handel', wahl: { handel: 'zahlen' },
        fakt: 'Muna Reedgate zählt die vierzig Gold, legt das Netz weg und steht mit der Stakstange am ersten Torffloß. Sie wartet auf Alaric.',
        zeigt: ['rinne'],
        schafft: [{ t: 'wesen', id: MUNA, name: 'Muna Reedgate, Floßälteste', rolle: 'schuetzling' }] },
      { id: 'abgelehnt', nach: 'handel', wahl: { handel: 'kaempfen' },
        fakt: 'Muna zuckt die Schultern und flickt weiter. „Dann viel Glück im Wrack.“ Die alte Rinne behält sie für sich.',
        schafft: [] }
    ],
    wege: [
      { id: 'rinne', name: 'Die alte Rinne gekauft', braucht: ['oar', 'handel', 'rinne'], wahl: { handel: 'zahlen' },
        tabu: [{ frage: 'AUSGANG', ziel: KOENIG, wie: ['getoetet', 'geflohen', 'ergeben'] }], gold: 320, xp: 2250 },
      { id: 'vertrieben', name: 'Den Schlammkönig vertrieben', braucht: ['stern', 'vertrieben'], gold: 300, xp: 2250 },
      { id: 'erlegt', name: 'Den Schlammkönig erlegt', braucht: ['stern', 'erlegt'], gold: 260, xp: 2250 }
    ]
  }
}
