// Bergung (RECOVER) über die Bühne (D5 §3.8/§4.9, ENT-436/440/442): Eine versiegelte Lade wandert nach dem Brauch des Grey Cross
// von Pilger zu Pilger nach Abbotshorn, bis ein Heckenkobold sie dem letzten Träger vom Rücken singt. Wo sie jetzt liegt, legt
// die Fassung fest: noch beim Kobold an der Stilt Mill oder schon beim Wachsankauf Grey Scale in Pippin. Wie Alaric sie
// bekommt (Kampf, Tausch, Kauf, Diebstahl), entscheidet die Engine als Übergabe derselben ID. Wohin er sie bringt, ist die
// eigentliche Wahl: zurück an den Grey Cross, damit die Last weitergeht (ohne Blut), oder an den Gildenschalter.
// Alderwatch · Alder Vale · Bell Vale (Grey Cross) und Pippin Banks (Stilt Mill, Pippin).
const H = 'town.alderwatch'
const KREUZ = 'vale.grey-cross'
const MUEHLE = 'vale.stilt-mill'
const PIPPIN = 'town.pippin'
const HAENDLER = 'haendler.pippin.grey-scale'   // Händler-ID des Siedlungsankers „Grey Scale“ (Ankauf von Häuten und Wachs)
const Q = 'q.weitergereichte_last'
const LADE = `${Q}.lade`, SIEGEL = `${Q}.siegel`, KOBOLD = `${Q}.nettelruf`, WARDEIN = `${Q}.wardein`

export const meta = {
  id: 'weitergereichte_last', titel: 'Die weitergereichte Last', halle: H, reich: 'vale', gebiet: 'vale-09b',
  orte: [{ id: H, name: 'Alderwatch', quelle: 'atlas' }, { id: KREUZ, name: 'Grey Cross', quelle: 'atlas' },
         { id: MUEHLE, name: 'Stilt Mill', quelle: 'atlas' }, { id: PIPPIN, name: 'Pippin', quelle: 'atlas' },
         { id: 'vale-09b', name: 'Pippin Banks', quelle: 'atlas' }, { id: 'vale-09c', name: 'Bell Vale', quelle: 'atlas' },
         { id: HAENDLER, name: 'Grey Scale', quelle: 'atlas', anker: PIPPIN },
         { id: 'ort.vale-09c.dusk-bell', name: 'Dusk Bell', quelle: 'atlas', anker: H }],
  art: 'bergung', rang: 'F', stufe: 4, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: false,
  voraussetzung: null, folgt: [], fassungen: ['nettelruf', 'grey_scale'],
  aushang: 'Die Grauen Brüder vom Dusk Bell haben eine versiegelte Lade nach dem Brauch des Grey Cross auf den Weg nach Abbotshorn ' +
    'gegeben, von Pilger zu Pilger. Zwischen dem Grey Cross und Pippin ist sie verschwunden; ein Heckenkobold soll sie dem letzten ' +
    'Träger vom Rücken gesungen haben. Bringt sie zurück, so wie sie ist: Das Siegel bleibt zu. Näheres weiß der Wardein am Grey Cross. ' +
    '— Für die Grauen Brüder, Gilde von Alderwatch',
  ohneEingreifen: 'Nach Ablauf des Aushangs schicken die Grauen Brüder einen eigenen Boten mit einem Säckchen Schellen nach Pippin ' +
    'und lösen die Lade aus. Sie erreicht Tallow Cloister eine Woche später als gedacht. Niemand kommt dadurch zu Schaden.',
  kanon: [
    'ENT-211/ENT-212: Nettelruf ist ein Heckenkobold (3C-Familie von Pippin Banks) auf dem Goblin-Anker. Ob Heckenkobolde zum ' +
      'Kobold-Volk nach ENT-211 gehören, ist offen. Der Vertrag zielt nur auf die Lade, nicht auf ihn: Ihn zu töten verbaut den Weg ' +
      'zum Grey Cross. Verhandlung und Tausch mit ihm brauchen eine Kanonentscheidung, denn die Engine kennt Goblins und Kobolde als ' +
      'Kreaturen ohne Kapitulation; der Vertrag verlangt deshalb kein „ergeben“',
    'ENT-442: Bergungsaufträge sind auf neuen Gildenbrettern pausiert. Dieses Abenteuer setzt die Wiederaufnahme nach D4, ENT-436 ' +
      '(Übergabe am Schalter) und ENT-440 (Kauf und Rückkauf des echten Stücks) voraus; die Lade ist ein Bühnending mit fester ID'],
  neu: ['Bergung als Bühnen-SACHE: die Lade entsteht erst mit dem Auftritt am Fundort, nie aus der Erzählung',
        'Händler als Halter eines Bühnendings (Grey Scale); Kauf und Rückkauf derselben ID binden (ENT-440)',
        'Siegel als zweites Ding mit der Lade als Halter, geprüft als „nie bewegt“ (SACHE unberuehrt); jedes Abheben ist eine Engine-Handlung und bricht es',
        'Diebstahl als Engine-Handlung (Übergabe ohne Gegenleistung), ebenso Tausch mit einem Bühnenwesen',
        'Übergabe am Schalter an den Gildenschreiber gilt als Abgabe der Sache (ENT-436)',
        'TABU über den Ausgang eines Halters oder Empfängers (Kobold oder Wardein getötet → Weg zum Grey Cross verbaut)']
}

/** Fassung: wo die Lade jetzt liegt. Beide zeigen sich über den Auftritt an der Stilt Mill, nie über ein Rätselmenü. */
const FASSUNG = {
  nettelruf: {
    muehle: 'Unter den Erlenpfählen der Stilt Mill sitzt Nettelruf, ein Heckenkobold mit Hagebutten im Haar, auf einer eisenbeschlagenen ' +
      'Lade und trommelt auf ihr Messingschloss. Das wachsrote Siegel der Grauen Brüder ist noch heil. Er singt, dass er tauscht, was ' +
      'klingt, gegen was klingt. Wer ihm zu nahe kommt, bekommt Zähne zu sehen.',
    zeigt: [],
    schafft: [{ t: 'wesen', id: KOBOLD, name: 'Nettelruf, Heckenkobold', familie: 'goblin', gebiet: 'vale-09b', stufe: 4, rolle: 'halter' },
              { t: 'ding', id: LADE, name: 'Versiegelte Lade der Grauen Brüder', halter: KOBOLD },
              { t: 'ding', id: SIEGEL, name: 'Wachssiegel der Grauen Brüder', halter: LADE }],
    schritte: [],
    buehne: []
  },
  grey_scale: {
    muehle: 'Unter den Erlenpfählen der Stilt Mill sitzt Nettelruf, ein Heckenkobold mit Hagebutten im Haar, und leckt an einem Kuchen ' +
      'aus gelbem Bienenwachs. Eine Lade hat er nicht mehr. Er singt von der Wachsfrau in Pippin, die für eine klingende Kiste ' +
      'einen ganzen Wachskuchen gibt.',
    zeigt: ['pippin'],
    schafft: [{ t: 'wesen', id: KOBOLD, name: 'Nettelruf, Heckenkobold', familie: 'goblin', gebiet: 'vale-09b', stufe: 4, rolle: 'zeuge' }],
    schritte: [{ id: 'pippin', frage: 'ORT', ort: PIPPIN, name: 'Pippin', frei: true, sichtbar: false, text: 'Nach Pippin zum Wachsankauf Grey Scale' }],
    buehne: [{ nach: 'pippin',
      fakt: 'Beim Grey Scale steht die Lade auf dem Ladentisch. Tilde, die Wachsankäuferin, hat sie dem Kobold für einen Wachskuchen ' +
        'abgenommen und das Siegel nicht angerührt. Sie gibt sie für dreißig Gold her, oder wenn jemand ihr glaubhaft macht, wem sie gehört.',
      zeigt: [],
      schafft: [{ t: 'ding', id: LADE, name: 'Versiegelte Lade der Grauen Brüder', halter: HAENDLER },
                { t: 'ding', id: SIEGEL, name: 'Wachssiegel der Grauen Brüder', halter: LADE }] }]
  }
}

export function vertrag(fassung = 'nettelruf') {
  const f = FASSUNG[fassung] ?? FASSUNG.nettelruf
  return {
    id: 'weitergereichte_last', titel: meta.titel, halle: H, art: 'bergung', stufe: 4, typ: 'standard',
    exklusiv: [`ding:${LADE}`],
    schritte: [
      { id: 'kreuz', frage: 'ORT', ort: KREUZ, name: 'Grey Cross', text: 'Zum Grey Cross und den Wardein fragen' },
      { id: 'muehle', frage: 'ORT', ort: MUEHLE, name: 'Stilt Mill', frei: true, sichtbar: false, text: 'Zur Stilt Mill, wo der Kobold sang' },
      ...f.schritte,
      { id: 'lade', frage: 'SACHE', sache: LADE, frei: true, text: 'Die Lade an dich bringen und am Gildenschalter abgeben' },
      { id: 'uebergabe', frage: 'SACHE', sache: LADE, an: WARDEIN, frei: true, sichtbar: false, text: 'Die Lade dem Wardein am Grey Cross übergeben' },
      // Kern v2.1 (Regel 8): Das Siegel zählt nur, solange es nie bewegt wurde. Abheben und wieder andrücken bricht es.
      { id: 'siegel', frage: 'SACHE', sache: SIEGEL, unberuehrt: true, frei: true, text: 'Das Siegel der Grauen Brüder bleibt zu' }],
    buehne: [
      { nach: 'kreuz',
        fakt: 'Am Grey Cross wartet Wardein Merek, der die Lasten der Pilger einträgt. Ein Salzhändler aus Rookfair, der letzte Träger, ' +
          'schwört, ein Kobold habe an der Stilt Mill so schön gesungen, dass ihm die Lade von den Schultern rutschte. Merek sagt: ' +
          '„Bringt ihr sie hierher, geht sie weiter, wie es Brauch ist, und der Trägerpfennig ist euer. Aber eine Last mit Blut daran nimmt ' +
          'am Grey Cross keiner mehr auf.“',
        zeigt: ['muehle', 'uebergabe'],
        schafft: [{ t: 'wesen', id: WARDEIN, name: 'Wardein Merek', vorlage: 'commoner', rolle: 'empfaenger' }] },
      { nach: 'muehle', fakt: f.muehle, zeigt: f.zeigt, schafft: f.schafft },
      ...f.buehne],
    wege: [
      // Blut an der Last: Weder der Kobold noch der Wardein, der sie annehmen soll, darf von Alarics Hand fallen.
      { id: 'kreuz', name: 'Die Last geht weiter', braucht: ['kreuz', 'uebergabe', 'siegel'],
        tabu: [{ frage: 'AUSGANG', ziel: KOBOLD, wie: ['getoetet'] }, { frage: 'AUSGANG', ziel: WARDEIN, wie: ['getoetet'] }], gold: 100, xp: 600 },
      { id: 'schalter', name: 'Die Lade am Schalter', braucht: ['lade', 'siegel'], gold: 90, xp: 600 }],
    teil: { id: 'teil', name: 'Die Lade, aber offen', braucht: ['lade'], gold: 50, xp: 300 }
  }
}
