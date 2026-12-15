// Einstiegsauftrag nach Startgarantie (D5 §2.5): zwei Einzelanker als Bühnenwesen, keine Population,
// Gruppendeckel 2, je Gegner skaliert HP ≤ 45 und ATK ≤ 15, nur Nahkampf. Ashbridge · Miller’s Run · Marl Watch.
const H = 'town.stadt_bild'
const TURM = 'dusk.marl-watch'

export const meta = {
  id: 'marl_watch', titel: 'Die Krähen von Marl Watch', halle: H, reich: 'dusk', gebiet: 'dusk-04a',
  orte: [{ id: H, name: 'Ashbridge', quelle: 'atlas' }, { id: 'dusk-04a', name: 'Miller’s Run', quelle: 'atlas' },
         { id: TURM, name: 'Marl Watch', quelle: 'atlas' }],
  art: 'jagd', rang: 'F', stufe: 3, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 5, kampfPflicht: true,
  voraussetzung: null,
  // Der freie Turm bleibt nicht lange leer: der Planer darf danach „Zöllner im leeren Turm“ aushängen (gleicher Ort, gleicher Exklusivschlüssel).
  folgt: [{ wenn: { weg: 'siegel' }, oeffnet: 'zoellner' }, { wenn: { weg: 'frei' }, oeffnet: 'zoellner' }],
  fassungen: null,
  // Startgarantie, vom Test gegen welt.monster nachgerechnet.
  einstieg: { maxGegner: 2, maxHp: 45, maxAtk: 15, reichweite: 'ENGAGED', stufen: [1, 4] },
  aushang: 'Ein Paar Felsenkrähen aus Mossback Rise, jede groß wie ein Hütehund, hat auf dem leeren Wachturm Marl Watch am Eisenweg ' +
    'ein Nest gebaut und stößt auf die Fuhrleute herab. Der Kronzoll will seinen Turm zurück: Vertreiben genügt, Erlegen auch. ' +
    'Seit die Vögel da sind, fehlt der Zollschreiberin ihr Messingsiegel. — Crown Toll, Kronzoll am Brückenkopf, Ashbridge',
  ohneEingreifen: 'Nach Ablauf des Aushangs scheuchen Brückenknechte die Krähen mit Stangen und Rauch vom Turm; das Paar zieht nach ' +
    'Mossback Rise zurück, das Siegel bleibt im verlassenen Nest. Niemand kommt dadurch zu Schaden.',
  kanon: [],
  neu: ['Startgarantie als Einzelanker-Vorlage (zwei Bühnenwesen statt Population, Gruppendeckel 2, Werte-Deckel aus welt.monster)',
        'Bühnenauftritt mit reservierter ID bei Ankunft an einem Atlasort (Muster quarry.js)',
        'Ding mit einem Ort als Halter (liegt im Nest); Aufnehmen als Engine-Befehl']
}

export function vertrag() {
  return {
    id: 'marl_watch', titel: meta.titel, halle: H, art: 'jagd', stufe: 3, typ: 'standard',
    exklusiv: [`ort:${TURM}`],
    schritte: [
      { id: 'turm', frage: 'ORT', ort: TURM, name: 'Marl Watch', text: 'Zum leeren Turm Marl Watch am Eisenweg' },
      { id: 'hahn', frage: 'AUSGANG', ziel: 'q.marl_watch.hahn', wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: 'Den Krähenhahn erlegen oder vertreiben' },
      { id: 'henne', frage: 'AUSGANG', ziel: 'q.marl_watch.henne', wie: ['getoetet', 'geflohen'], frei: true, sichtbar: false, text: 'Die Krähenhenne erlegen oder vertreiben' },
      { id: 'siegel', frage: 'SACHE', sache: 'q.marl_watch.siegel', frei: true, sichtbar: false, text: 'Das Messingsiegel der Zollschreiberin mitbringen' }
    ],
    buehne: [{ nach: 'turm',
      fakt: 'Auf der Turmkrone sitzt das Krähenpaar über einem Nest aus Reisig und Wagenplane, der Hahn größer und lauter als die Henne. ' +
        'Zwischen den Ästen blinkt Messing: das Siegel der Zollschreiberin.',
      zeigt: ['hahn', 'henne', 'siegel'],
      schafft: [
        { t: 'wesen', id: 'q.marl_watch.hahn', name: 'Felsenkrähe (Hahn)', familie: 'raptor', gebiet: 'dusk-04a', stufe: 3, rolle: 'gegner' },
        { t: 'wesen', id: 'q.marl_watch.henne', name: 'Felsenkrähe (Henne)', familie: 'raptor', gebiet: 'dusk-04a', stufe: 2, rolle: 'gegner' },
        { t: 'ding', id: 'q.marl_watch.siegel', name: 'Messingsiegel des Kronzolls', halter: TURM }] }],
    wege: [
      { id: 'siegel', name: 'Turm frei, Siegel zurück', braucht: ['turm', 'hahn', 'henne', 'siegel'], gold: 60, xp: 450 },
      { id: 'frei', name: 'Turm frei', braucht: ['turm', 'hahn', 'henne'], gold: 50, xp: 450 }
    ],
    teil: { id: 'teil', name: 'Nur das Siegel', braucht: ['turm', 'siegel'], gold: 25, xp: 225 }
  }
}
