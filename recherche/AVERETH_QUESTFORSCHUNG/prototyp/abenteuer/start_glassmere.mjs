// Einstiegsauftrag nach Startgarantie (D3 §3.7, D5 §2.5) für Glassmere: zwei Einzelanker als Bühnenwesen, keine Population,
// Dornläufer (3C-Familie von Lantern Edge, Anker arthropod) L2 und L1 (skaliert HP 28,8 / 24, ATK 9,8 / 8), nur Nahkampf.
// Glassmere · Glassmere Lakelands · Lantern Edge („Hecken, lichte Haine und Weiden“) · Lantern Steps („Boote für die Ertrunkenen“).
// Zwei ehrliche Wege: den Werder freimachen, oder ihn freimachen und gleich ein Bündel Ruten an die Lantern Steps bringen.
const H = 'town.glassmere'
const WERDER = 'ort.cael-06c.weidenwerder'
const STEPS = 'ort.cael-06c.lantern-steps'
const Q = 'q.start_glassmere'
const GROSS = `${Q}.dornlaeuferin`, KLEIN = `${Q}.dornlaeufer`, BUENDEL = `${Q}.rutenbuendel`

export const meta = {
  id: 'start_glassmere', titel: 'Weiden für die Laternenboote', halle: H, reich: 'cael', gebiet: 'cael-06c',
  orte: [{ id: H, name: 'Glassmere', quelle: 'atlas' }, { id: WERDER, name: 'Weidenwerder am Seeufer von Lantern Edge', quelle: 'organisch' },
         { id: 'cael-06c', name: 'Lantern Edge', quelle: 'atlas' }, { id: STEPS, name: 'Lantern Steps', quelle: 'atlas', anker: H }],
  art: 'jagd', rang: 'F', stufe: 2, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 5, kampfPflicht: true,
  voraussetzung: null, folgt: [], fassungen: null,
  // Startgarantie, vom Test gegen welt.monster nachgerechnet.
  einstieg: { maxGegner: 2, maxHp: 45, maxAtk: 15, reichweite: 'ENGAGED', stufen: [1, 4] },
  aushang: 'Am Weidenwerder vor Lantern Edge schneiden die Bootsbauer der Lantern Steps die Ruten für die Laternenboote, die nach dem ' +
    'Vollmond für die Ertrunkenen auf den See gehen. Zwei Dornläufer haben sich in den geschnittenen Weiden eingegraben und lassen niemanden ' +
    'an die Garben. Die Lantern Steps zahlen für einen freien Werder, und mehr, wenn jemand gleich ein Bündel Ruten mitbringt. ' +
    '— Wenna Callow, Bootsbauerin, Lantern Steps, Glassmere',
  ohneEingreifen: 'Nach Ablauf des Aushangs schneiden die Bootsbauer ihre Ruten an einem Werder weiter draußen; die Laternenboote werden kleiner, ' +
    'aber sie schwimmen. Niemand kommt dadurch zu Schaden.',
  kanon: [],
  neu: ['Startgarantie als Einzelanker-Vorlage für Glassmere (zwei Bühnenwesen statt Population, Werte-Deckel aus welt.monster)',
        'Ding an einem Ort in der Stadt abliefern (SACHE an Orts-ID eines Stadtankers), hier die Lantern Steps']
}

export function vertrag() {
  const weg = (id, name) => ({ id, frage: 'AUSGANG', ziel: id === 'gross' ? GROSS : KLEIN, wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: name })
  return {
    id: 'start_glassmere', titel: meta.titel, halle: H, art: 'jagd', stufe: 2, typ: 'standard',
    exklusiv: [`ort:${WERDER}`],
    schritte: [
      { id: 'werder', frage: 'ORT', ort: WERDER, name: 'den Weidenwerder', text: 'Zum Weidenwerder am Seeufer vor Lantern Edge' },
      weg('gross', 'Die Dornläuferin vertreiben oder erlegen'),
      weg('klein', 'Den jungen Dornläufer vertreiben oder erlegen'),
      { id: 'ruten', frage: 'SACHE', sache: BUENDEL, an: STEPS, frei: true, sichtbar: false, text: 'Ein Bündel Weidenruten an die Lantern Steps bringen' }
    ],
    buehne: [{ nach: 'werder',
      fakt: 'Am Weidenwerder liegen die Ruten vom letzten Schnitt in Garben am Ufer. Dazwischen haben sich zwei Dornläufer eingegraben, flach ' +
        'und stachlig wie Kletten, die größere so lang wie ein Hund; sie zischt, sobald jemand eine Garbe anfasst. Ein Bündel ist schon gebunden.',
      zeigt: ['gross', 'klein', 'ruten'],
      schafft: [
        { t: 'wesen', id: GROSS, name: 'Dornläuferin', familie: 'arthropod', gebiet: 'cael-06c', stufe: 2, rolle: 'gegner' },
        { t: 'wesen', id: KLEIN, name: 'junger Dornläufer', familie: 'arthropod', gebiet: 'cael-06c', stufe: 1, rolle: 'gegner' },
        { t: 'ding', id: BUENDEL, name: 'Bündel Weidenruten vom Werder', halter: WERDER }] }],
    wege: [
      { id: 'boote', name: 'Werder frei, Ruten geliefert', braucht: ['werder', 'gross', 'klein', 'ruten'], gold: 65, xp: 300 },
      { id: 'frei', name: 'Werder frei', braucht: ['werder', 'gross', 'klein'], gold: 50, xp: 300 }
    ],
    teil: { id: 'teil', name: 'Nur die Ruten', braucht: ['werder', 'ruten'], gold: 25, xp: 150 }
  }
}
