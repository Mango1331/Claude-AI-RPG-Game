// Benannter Gegner mit drei Lösungswegen und zwei Wort-Entscheidungen (Bestechung, Bitte), zwei Fassungen über das Feuerbuch.
// Blackgate · Blackstep · Empty Signal · Hollow Beacon an Königsstraße und Fortstraße. Auftraggeber: Contract Court.
const H = 'town.blackgate'
const BEACON = 'dusk.hollow-beacon'
const PFERCH = 'ort.dusk-06b.windpferch'
const HALLAM = 'q.eidbrecher.hallam'

export const meta = {
  id: 'eidbrecher', titel: 'Der Eidbrecher von Hollow Beacon', halle: H, reich: 'dusk', gebiet: 'dusk-06b',
  orte: [{ id: H, name: 'Blackgate', quelle: 'atlas' }, { id: 'dusk-06b', name: 'Empty Signal', quelle: 'atlas' },
         { id: BEACON, name: 'Hollow Beacon', quelle: 'atlas' },
         { id: PFERCH, name: 'Windpferch der Leuchtfeuerhirten in Empty Signal', quelle: 'organisch' }],
  art: 'kopfgeld', rang: 'F', stufe: 9, typ: 'dangerous', seltenheit: 'gewoehnlich', dauer: 5, kampfPflicht: false,
  voraussetzung: null, folgt: [],
  // Ob das Feuerbuch Hallams Darstellung stützt. Zeigt sich nur über den Auftritt im Windpferch; kein Weg fragt danach.
  fassungen: ['wahr', 'luege'],
  aushang: 'Gesucht: Hallam Rusk, Feldwebel der East Watch, eidbrüchig. Er hat seinen Posten am Hollow Beacon verlassen, mit zwei ' +
    'Getreuen eine Glaskarawane auf der Fortstraße ausgeraubt und hält das ausgebrannte Leuchtfeuer auf der Blackstep-Höhe. ' +
    'Tot genügt der Garnison. Das Contract Court zahlt mehr, wenn er lebend vor ihm steht. — Contract Court, Vertragsgericht am Platz, Blackgate',
  ohneEingreifen: 'Nach Ablauf des Aushangs übernimmt die East Watch die Sache selbst; die Gilde verliert den Auftrag. ' +
    'Das Feuerbuch bleibt bei den Hirten, und was aus Hallam wird, hört man in Blackgate nur als Gerücht. Niemand stirbt durch das Warten.',
  kanon: ['ENT-212: Hallam Rusk ist eine Person als Vertragsziel (Tatvertrag gegen einen benannten Eidbrecher, Tötung als bezahlter Weg); ' +
          'braucht die Öffnung für Gesetzlose als Ziele',
          'ENT-115: Die Kiste Dominion-Glas bleibt nur über die Bestechung (die jeden Weg verbaut) als verkäuflicher Gegenstand außerhalb des ' +
          'Vertragslohns bei Alaric; Wert höchstens fine. Auf jedem bezahlten Weg zieht der Gildenschalter getragenes Glas ein (ENT-436); ' +
          'wer es vorher verkauft, hehlt, und das ist eine Weltfrage ohne Vertragsfolge'],
  neu: ['Gefangener als Schützling (captive) im Gefolge, genau einer je Vertrag',
        'Kapitulation einer Person auch ohne Kampf (Drohung, Überreden) als Engine-Ausgang',
        'WAHL als gegebenes Wort, das über TABU Wege verbaut (Bestechung verbaut alle, gewährte Bitte verbaut Gericht und Garnison)',
        'Folgeereignis einer Wahl als Engine-Auftritt: Nach der Bestechung schiebt Hallam die Kiste vor (Bühneneintrag mit wahl-Bedingung, ' +
          'der ein vorhandenes Ding umsetzt, Kern v2.2 R27); vom unbezwungenen Hallam nimmt Alaric sonst nichts (R20)',
        'Organischer Ort im Gebiet (Windpferch), bekannt erst durch den Auftritt am Leuchtfeuer']
}

const FEUERBUCH = {
  wahr: 'Die alte Hirtin Maud Fenwick holt das Feuerbuch aus der Truhe. Woche um Woche steht dort Hallams Hand: „Kein Öl. Keine Ablösung.“ ' +
    'Drei Namen mit Kreuz, erfroren auf der Wache; darunter das Siegel von Hauptmann Ancel Garrow: „Abgelehnt.“',
  luege: 'Die alte Hirtin Maud Fenwick holt das Feuerbuch aus der Truhe. Die Ablösung ist pünktlich eingetragen, das Öl auch. Dann Hallams Hand: ' +
    '„Drei Fässer Lampenöl an den Glashändler.“ Das Feuer ging aus, weil er es ausgehen ließ.'
}

export function vertrag(fassung = 'wahr') {
  const wort = id => ({ frage: 'WAHL', id })
  return {
    id: 'eidbrecher', titel: meta.titel, halle: H, art: 'kopfgeld', stufe: 9, typ: 'dangerous',
    exklusiv: [`person:${HALLAM}`],
    schritte: [
      { id: 'beacon', frage: 'ORT', ort: BEACON, name: 'Hollow Beacon', text: 'Zum Hollow Beacon auf der Blackstep-Höhe' },
      { id: 'ergeben', frage: 'AUSGANG', ziel: HALLAM, wie: ['ergeben'], frei: true, sichtbar: false, text: 'Hallam zur Aufgabe bringen' },
      { id: 'getoetet', frage: 'AUSGANG', ziel: HALLAM, wie: ['getoetet'], frei: true, sichtbar: false, text: 'Hallam nach Garnisonsrecht töten' },
      { id: 'gericht', frage: 'ORT', ort: H, mit: HALLAM, frei: true, sichtbar: false, text: 'Hallam lebend vor das Contract Court in Blackgate bringen' },
      { id: 'pferch', frage: 'ORT', ort: PFERCH, name: 'den Windpferch', frei: true, sichtbar: false, text: 'Das Feuerbuch bei den Hirten im Windpferch einsehen' },
      // Red Team: Der Text nennt den Gildenschalter; die Gilde legt das Buch dem Contract Court vor (ENT-436). „Zum Contract Court
      // bringen“ verleitete dazu, es dem Hof direkt zu geben, und das zählt mechanisch nicht.
      { id: 'buch', frage: 'SACHE', sache: 'q.eidbrecher.feuerbuch', frei: true, sichtbar: false, text: 'Das Feuerbuch am Gildenschalter in Blackgate abgeben (die Gilde legt es dem Contract Court vor)' },
      // Red Team: Das geraubte Glas zieht der Schalter auf jedem bezahlten Weg ein; es gehört in keinen Weg und zahlt nichts.
      // Bei Alaric bleibt es nur über die Bestechung, die jeden Weg verbaut (ENT-115). Kern v2.2 (R20): Solange Hallam lebt und
      // unbezwungen ist, gibt er das Glas nicht her; nur die Bestechung legt es ihm vor die Füße (Bühneneintrag „bestechung“).
      { id: 'glas', frage: 'SACHE', sache: 'q.eidbrecher.glas', frei: true, sichtbar: false, text: 'Das geraubte Dominion-Glas am Gildenschalter abgeben (geht an die Karawane zurück, kein eigener Lohn)' },
      { id: 'bitte', frage: 'WAHL', optionen: ['gewaehren'], nach: 'buch', frei: true, sichtbar: false, text: 'Hallams Bitte gewähren: das Buch statt seiner vor den Hof' },
      { id: 'handel', frage: 'WAHL', optionen: ['glas_nehmen'], nach: 'beacon', frei: true, sichtbar: false, text: 'Das Glas nehmen und Hallam ziehen lassen (verbaut jeden Weg)' }
    ],
    buehne: [
      { nach: 'beacon', fakt: 'Im ausgebrannten Leuchtfeuer sitzen Hallam Rusk und zwei Getreue um eine Kiste Dominion-Glas. Hallam hebt die leere Hand: ' +
          '„Lies das Feuerbuch, ehe du mich richtest. Die Hirten im Windpferch unter dem Kamm haben es.“ Dann schiebt er die Kiste vor: ' +
          '„Oder nimm das Glas und lass uns über die Höhe ziehen.“',
        zeigt: ['ergeben', 'getoetet', 'gericht', 'pferch', 'handel', 'glas'], schafft: [
          { t: 'wesen', id: HALLAM, name: 'Hallam Rusk', vorlage: 'guard', gebiet: 'dusk-06b', stufe: 9, rolle: 'gegner' },
          { t: 'wesen', id: 'q.eidbrecher.getreuer1', name: 'Getreuer der East Watch', vorlage: 'guard', gebiet: 'dusk-06b', stufe: 6, rolle: 'gegner' },
          { t: 'wesen', id: 'q.eidbrecher.getreuer2', name: 'Getreue der East Watch', vorlage: 'guard', gebiet: 'dusk-06b', stufe: 6, rolle: 'gegner' },
          { t: 'ding', id: 'q.eidbrecher.glas', name: 'Kiste Dominion-Glas', halter: HALLAM }] },
      { nach: 'pferch', fakt: FEUERBUCH[fassung], zeigt: ['buch', 'bitte'], schafft: [
          { t: 'ding', id: 'q.eidbrecher.feuerbuch', name: 'Feuerbuch des Hollow Beacon', halter: PFERCH }] },
      // Kern v2.2 (R20, R27): Die Bestechung ist eine freiwillige Übergabe. Die Engine setzt das Glas nach der Wahl vom Gegner auf den
      // Boden des Leuchtfeuers; nehmen kann es nur, wer dort steht (R19), auch wenn die Wahl aus der Ferne getippt wurde.
      // `ausser: ['glas']`: Hält Alaric das Glas schon (etwa vom toten Hallam), bleibt es in seiner Hand.
      { id: 'bestechung', nach: 'handel', wahl: { handel: 'glas_nehmen' }, ausser: ['glas'],
        fakt: 'Hallam schiebt die Kiste Dominion-Glas mit dem Stiefel über die verrußten Steine, bis sie vor Alaric steht. Seine Getreuen ' +
          'nehmen die Hände von den Waffen.',
        schafft: [{ t: 'ding', id: 'q.eidbrecher.glas', name: 'Kiste Dominion-Glas', halter: BEACON }] }],
    wege: [
      { id: 'gericht', name: 'Lebend vor dem Contract Court', braucht: ['beacon', 'ergeben', 'gericht'], tabu: [wort('handel'), wort('bitte')], gold: 320, xp: 2025 },
      // Red Team: Die Bitte setzt voraus, dass Hallam bleibt und auf den Spruch wartet. Wer ihn erschlägt oder in die Flucht
      // schlägt, hat kein Wort zu halten; sonst zahlte ein verlorener Kampf über das Buch mehr als das Garnisonsrecht.
      { id: 'gewaehrt', name: 'Die Bitte gewährt', braucht: ['beacon', 'pferch', 'buch', 'bitte'],
        tabu: [wort('handel'), { frage: 'AUSGANG', ziel: HALLAM, wie: ['getoetet', 'geflohen'] }], gold: 260, xp: 2025 },
      { id: 'garnison', name: 'Garnisonsrecht', braucht: ['beacon', 'getoetet'], tabu: [wort('handel'), wort('bitte')], gold: 220, xp: 2025 }
    ]
    // Keine Teilstufe: Jeder Weg ist schon eine ganze Tat mit eigenem Lohn. (Seit Kern v2.1 kann eine Teilstufe ein TABU tragen;
    // eine Teilstufe ohne die Bestechungssperre würde sonst das Glasgeschäft bezahlen.)
  }
}
