// Untersuchung ohne Kampfpflicht, drei Fassungen. Die Wahrheit trägt ein Ding (die Namensrinde) oder der Mann selbst;
// es gibt kein Abgabequiz. Ashbridge (Nine Names) · Scarp Steps: Rookery (Jagdhaus) und Blue Pitch (Pechöfen).
const H = 'town.stadt_bild'
const ROOKERY = 'dusk.rookery'
const OFEN = 'dusk.blue-pitch'
const HOB = 'q.name_zu_viel.hob'
const RINDE = 'q.name_zu_viel.rinde'

export const meta = {
  id: 'name_zu_viel', titel: 'Ein Name zu viel', halle: H, reich: 'dusk', gebiet: 'dusk-04b',
  orte: [{ id: H, name: 'Ashbridge', quelle: 'atlas' }, { id: 'dusk-04b', name: 'Scarp Steps', quelle: 'atlas' },
         { id: ROOKERY, name: 'Rookery', quelle: 'atlas' }, { id: OFEN, name: 'Blue Pitch', quelle: 'atlas' },
         { id: 'dusk-02b', name: 'The Quiet Teeth', quelle: 'atlas' }],
  art: 'untersuchung', rang: 'F', stufe: 5, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 5, kampfPflicht: false,
  voraussetzung: null, folgt: [],
  // Wer ist Hob? schuld: Garet lebt, floh vor einer Schuld · bruder: Tobin ehrte den toten Bruder · verrat: Garet ließ zwei Gefährten zurück.
  fassungen: ['schuld', 'bruder', 'verrat'],
  aushang: 'Auf dem Flutleder dieses Frühjahrs, unter den Helfern, die die Häute der Hide Yards aus dem Hochwasser retteten, steht ' +
    'eingekerbt: GARET LOWE. Das Jagdbuch der Rookery führt Garet Lowe als im letzten Winter in den Quiet Teeth gefallen; seine Witwe ' +
    'bezieht den Holzanteil. Einer der Einträge ist falsch. Bevor der Name in den Stein kommt, will der Hain wissen, welcher. ' +
    'Bürge: Ansel Pike, Hüter der Nine Names.',
  ohneEingreifen: 'Nach Ablauf des Aushangs schreibt Ansel Pike beide Einträge mit einem Fragezeichen ins Hainbuch; der Name kommt ' +
    'in diesem Jahr nicht in den Stein. Niemandem geschieht etwas.',
  kanon: ['ENT-212: In der Fassung „Verrat“ wird Garet Lowe zum Gegner, den Alaric zur Aufgabe bringen und nach Ashbridge führen kann ' +
    '(Person als Vertragsziel); in den anderen Fassungen ist er Zeuge, kein Ziel'],
  neu: ['Bühnenperson, deren Rolle die Fassung bestimmt (Zeuge oder Gegner), bei gleicher reservierter ID',
        'Mitkommen einer Person nach Überredung als Engine-Entscheidung (folgt), nie aus der Erzählung gelesen',
        'Eine gegnerische Person folgt erst nach der Kapitulation (der Prototyp-Kern erlaubt folgt ohne sie; der Weg verlangt deshalb „gestellt“)']
}

const HOB_JE_FASSUNG = {
  schuld: { name: 'Hob (Garet Lowe)', vorlage: 'hunter', rolle: 'zeuge',
    fakt: 'An Ofen drei arbeitet Hob. Unter der obersten Schicht seiner Namensrinde ist eingeritzt: GARET LOWE. Leise sagt er, die Schuld beim ' +
      'Last Share in Blackgate hätte seiner Frau das Haus gekostet. Sie weiß, dass er lebt.' },
  bruder: { name: 'Hob (Tobin Lowe)', vorlage: 'laborer', rolle: 'zeuge',
    fakt: 'An Ofen drei arbeitet Hob. Unter der obersten Schicht seiner Namensrinde ist eingeritzt: TOBIN LOWE. Garets jüngerer Bruder hat beim ' +
      'Fluthelfen den Namen des Toten ins Leder gekerbt, damit er dabei ist. Garet liegt in den Quiet Teeth; Tobin hat ihn nie heimgeholt.' },
  verrat: { name: 'Hob (Garet Lowe)', vorlage: 'hunter', rolle: 'gegner',
    fakt: 'An Ofen drei arbeitet Hob. Unter der obersten Schicht seiner Namensrinde ist eingeritzt: GARET LOWE. Als Alaric den Namen ausspricht, ' +
      'greift Garet nach dem Pechhaken: In den Quiet Teeth hat er zwei Gefährten zurückgelassen, und die Rookery würde ihn dafür hängen sehen.' }
}

export function vertrag(fassung = 'schuld') {
  const h = HOB_JE_FASSUNG[fassung], verrat = fassung === 'verrat'
  // Schuld/Bruder: Hob ist Zeuge; jede Tötung durch Alaric verbaut beide Wege. Verrat: Garet greift an; ein Kampftod lässt den Beleg stehen,
  // eine Hinrichtung nach seiner Kapitulation (Wortbruch, Kern v2.2 R22) nicht.
  const zeugeGetoetet = verrat ? [] : [{ frage: 'AUSGANG', ziel: HOB, wie: ['getoetet'] }]
  const wortbruch = verrat ? [{ frage: 'AUSGANG', ziel: HOB, wie: ['getoetet'], wortbruch: true }] : []
  const gestellt = verrat ? [{ id: 'gestellt', frage: 'AUSGANG', ziel: HOB, wie: ['ergeben'], frei: true, sichtbar: false, text: 'Garet zur Aufgabe bringen' }] : []
  return {
    id: 'name_zu_viel', titel: meta.titel, halle: H, art: 'untersuchung', stufe: 5, typ: 'standard',
    exklusiv: [`person:${HOB}`],
    schritte: [
      { id: 'rookery', frage: 'ORT', ort: ROOKERY, name: 'die Rookery', text: 'Im Jagdhaus Rookery den Eintrag im Jagdbuch einsehen' },
      { id: 'ofen', frage: 'ORT', ort: OFEN, name: 'Blue Pitch', frei: true, sichtbar: false, text: 'Den Pechsieder Hob an den Öfen von Blue Pitch finden' },
      // Red Team: Der Text nennt den Gildenschalter (die Gilde legt die Rinde den Nine Names vor, ENT-436). „Den Nine Names bringen“
      // verleitete dazu, sie Ansel Pike direkt zu geben, und das zählt mechanisch nicht.
      { id: 'rinde', frage: 'SACHE', sache: RINDE, frei: true, sichtbar: false, text: 'Hobs Namensrinde am Gildenschalter in Ashbridge abgeben (die Gilde legt sie den Nine Names vor)' },
      ...gestellt,
      { id: 'spricht', frage: 'ORT', ort: H, mit: HOB, frei: true, sichtbar: false, text: 'Hob nach Ashbridge bringen, damit er selbst vor den Namen spricht' }
    ],
    buehne: [
      { nach: 'rookery', fakt: 'Jägermeisterin Rhona Birch schlägt das Jagdbuch auf: „Garet Lowe, gefallen in den Quiet Teeth, Leiche nicht geborgen.“ ' +
          'Seit dem Frühjahr, sagt sie, siedet an den Pechöfen von Blue Pitch einer, der sich Hob nennt und den Buchenrain meidet.',
        zeigt: ['ofen'], schafft: [] },
      { nach: 'ofen', fakt: h.fakt, zeigt: ['rinde', ...gestellt.map(x => x.id), 'spricht'], schafft: [
          { t: 'wesen', id: HOB, name: h.name, vorlage: h.vorlage, gebiet: 'dusk-04b', stufe: 5, rolle: h.rolle },
          { t: 'ding', id: RINDE, name: 'Namensrinde von Ofen drei', halter: OFEN }] }],
    wege: [
      // Kern v2.1 (Regel 4): Das Geleit ist mit der lebenden Ankunft erfüllt, ein späterer Tod nimmt es nicht zurück. Wer den Zeugen
      // nach der Ankunft selbst erschlägt, bekommt deshalb über das TABU keinen Lohn (im „Verrat“ verbaut der Wortbruch „gestellt“).
      { id: 'vor_den_namen', name: 'Er spricht selbst vor den Nine Names', braucht: ['ofen', ...gestellt.map(x => x.id), 'spricht'], tabu: zeugeGetoetet, gold: 160, xp: 750 },
      // Red Team: In „Schuld“ und „Bruder“ ist Hob ein Zeuge, der niemanden angreift. Wer ihn erschlägt, um die Rinde zu nehmen,
      // bekommt keinen Beleglohn. Im „Verrat“ greift Garet zum Haken; dort bleibt der Beleg auch nach einem tödlichen Kampf, aber nicht
      // nach einer Hinrichtung des Ergebenen (Kern v2.2 R22: TABU mit wortbruch:true unterscheidet sie vom Kampftod).
      { id: 'beleg', name: 'Die Namensrinde als Beleg', braucht: ['ofen', 'rinde'], tabu: [...zeugeGetoetet, ...wortbruch], gold: 120, xp: 750 }
    ]
  }
}
