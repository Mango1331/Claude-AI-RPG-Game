// Einstiegsauftrag nach Startgarantie (D3 §3.7, D5 §2.5) für Alderwatch: ein Einzelanker als Bühnenwesen, keine Population,
// Wolf L2 (skaliert HP 27,6 / ATK 11,0), nur Nahkampf. Alder Vale · Bell Vale · Wolf Pear („Laubwölfe in den Birnbäumen“) und
// The Low Press („Fallobst der Krone“). Zwei ehrliche Wege: die Fähe mit Fallobst aus den Krongärten fortlocken (der Köder muss
// vor ihrer Flucht liegen) oder sie vertreiben bzw. erlegen.
const H = 'town.alderwatch'
const BIRNEN = 'vale.wolf-pear'
const PRESSE = 'vale.the-low-press'
const Q = 'q.start_alderwatch'
const FAEHE = `${Q}.faehe`, KORB = `${Q}.korb`

export const meta = {
  id: 'start_alderwatch', titel: 'Die Fähe im Birnbaum', halle: H, reich: 'vale', gebiet: 'vale-09c',
  orte: [{ id: H, name: 'Alderwatch', quelle: 'atlas' }, { id: BIRNEN, name: 'Wolf Pear', quelle: 'atlas' },
         { id: PRESSE, name: 'The Low Press', quelle: 'atlas' }, { id: 'vale-09c', name: 'Bell Vale', quelle: 'atlas' },
         { id: 'ort.vale-09c.orchard-gate', name: 'Orchard Gate', quelle: 'atlas', anker: H }],
  art: 'jagd', rang: 'F', stufe: 2, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 5, kampfPflicht: true,
  voraussetzung: null, folgt: [], fassungen: null,
  // Startgarantie, vom Test gegen welt.monster nachgerechnet.
  einstieg: { maxGegner: 2, maxHp: 45, maxAtk: 15, reichweite: 'ENGAGED', stufen: [1, 4] },
  aushang: 'In den Birnbäumen von Wolf Pear liegt eine Laubwölfin und lässt keinen Pflücker an die Bäume. Die Krongärten wollen ' +
    'ihre Ernte zurück: Vertreiben genügt, Erlegen auch. Wer wissen will, was die Fähe dort hält, fragt am Tor. ' +
    '— Pflückmeisterin Juna, Orchard Gate, Alderwatch',
  ohneEingreifen: 'Nach Ablauf des Aushangs zieht die Fähe mit dem ersten Frost ins Erlendickicht. Die Pflücker ernten spät, ' +
    'aber sie ernten. Niemand kommt dadurch zu Schaden.',
  kanon: [],
  neu: ['Startgarantie als Einzelanker-Vorlage für Alderwatch (ein Bühnenwesen statt Population, Werte-Deckel aus welt.monster)',
        'Köder als Bühnending, das Alaric an den Ort trägt (ORT mit traegt), in fester Reihenfolge vor dem Ausgang; was danach mit dem Korb geschieht, ändert den Lohn nicht',
        'Ausgang „geflohen“ als Engine-Entscheid, auch ohne Kampf (die Fähe folgt dem Köder)']
}

export function vertrag() {
  return {
    id: 'start_alderwatch', titel: meta.titel, halle: H, art: 'jagd', stufe: 2, typ: 'standard',
    exklusiv: [`ort:${BIRNEN}`],
    schritte: [
      { id: 'birnen', frage: 'ORT', ort: BIRNEN, name: 'Wolf Pear', text: 'Zu den Birnbäumen von Wolf Pear' },
      { id: 'presse', frage: 'ORT', ort: PRESSE, name: 'The Low Press', frei: true, sichtbar: false, text: 'Zur Low Press, wo das Fallobst der Krone liegt' },
      // Der Köder ist eine Tat, kein Zustand: Es zählt, dass Alaric den Korb nach Wolf Pear gebracht hat, bevor die Fähe floh.
      // Schleppt sie ihn danach ins Dickicht oder trägt Alaric ihn zur Presse zurück, ändert das am Lohn nichts.
      { id: 'koeder', frage: 'ORT', ort: BIRNEN, traegt: KORB, name: 'Wolf Pear mit dem Korb', sichtbar: false, text: 'Mit dem Korb Fallobst nach Wolf Pear kommen und ihn auslegen' },
      { id: 'fort', frage: 'AUSGANG', ziel: FAEHE, wie: ['geflohen'], sichtbar: false, text: 'Die Fähe folgt dem Köder aus den Bäumen' },
      // Die Produkt-Engine lässt auch ein Tier kapitulieren (erzählte Absicht „surrender“): Duckt sich die Fähe und lässt sich
      // aus dem Garten treiben, ist sie bezwungen. Ohne „ergeben“ wäre das eine Sackgasse ohne Teilstufe.
      { id: 'bezwungen', frage: 'AUSGANG', ziel: FAEHE, wie: ['getoetet', 'geflohen', 'ergeben'], frei: true, sichtbar: false, text: 'Die Fähe vertreiben, niederzwingen oder erlegen' }],
    buehne: [
      { nach: 'birnen',
        fakt: 'Unter dem ältesten Birnbaum liegt eine graugrüne Laubwölfin im Laub, mager nach dem Flutjahr, und knurrt jeden an, der ' +
          'nach einer Leiter greift. Sie frisst das Fallobst, das die Flut in den unteren Wiesen nicht weggespült hat. Juna hat gesagt: ' +
          '„Riecht sie gärendes Fallobst von der Low Press, läuft sie ihm nach.“',
        zeigt: ['presse', 'koeder', 'fort', 'bezwungen'],
        schafft: [{ t: 'wesen', id: FAEHE, name: 'Laubwölfin (Fähe)', familie: 'wolf', gebiet: 'vale-09c', stufe: 2, rolle: 'gegner' }] },
      { nach: 'presse',
        fakt: 'An der Low Press stapeln die Pressknechte das Fallobst der Krone in Körben; es riecht süß und gärig. Einen Korb gibt man ' +
          'für die Krongärten gern heraus.',
        zeigt: ['koeder'],
        schafft: [{ t: 'ding', id: KORB, name: 'Korb Fallobst von der Low Press', halter: PRESSE }] }],
    wege: [
      { id: 'fortgelockt', name: 'Mit Fallobst fortgelockt', braucht: ['birnen', 'presse', 'koeder', 'fort'], gold: 60, xp: 300 },
      { id: 'bezwungen', name: 'Vertrieben, niedergezwungen oder erlegt', braucht: ['birnen', 'bezwungen'], gold: 45, xp: 300 }],
    teil: null
  }
}
