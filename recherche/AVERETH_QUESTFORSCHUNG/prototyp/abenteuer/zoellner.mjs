// Besetzte Stätte: Einmalstätte (Ebene mit eigener Instanz, ohne Erneuerung) ODER Anführerin zur Aufgabe bringen und geleiten.
// Teilstufe über die Zollkiste. Ashbridge · Miller’s Run · Marl Watch am Eisenweg (Lantern Ridge – Redhurdle – Ashbridge).
const H = 'town.stadt_bild'
const TURM = 'dusk.marl-watch'
const STAETTE = 'marl-watch.turm'

export const meta = {
  id: 'zoellner', titel: 'Zöllner im leeren Turm', halle: H, reich: 'dusk', gebiet: 'dusk-04a',
  orte: [{ id: H, name: 'Ashbridge', quelle: 'atlas' }, { id: 'dusk-04a', name: 'Miller’s Run', quelle: 'atlas' },
         { id: TURM, name: 'Marl Watch', quelle: 'atlas' }, { id: 'town.redhurdle', name: 'Redhurdle', quelle: 'atlas' }],
  art: 'raeumung', rang: 'F', stufe: 4, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: true,
  voraussetzung: null, folgt: [], fassungen: null,
  // Einmalstätte: entsteht mit dem Aushang (Planer: modulVertrag → v.staetten; Kern: Ereignis „aushang“ legt sie an), nie vorher,
  // wird nie erneuert. Das Feld „mabry“ ist an die Bühnenperson q.zoellner.mabry gekoppelt (Kern v2.1, Regel 15), in beide Richtungen
  // und auch über stirbt (Kern v2.2 R23).
  staette: { id: STAETTE, ort: TURM, felder: ['knechte', 'mabry'], kopf: 'mabry', erneuerung: null, wesen: { mabry: 'q.zoellner.mabry' },
             besatzung: { knechte: '3 entlassene Wagenknechte (bandit, L3)', mabry: 'Mabry Tollhand (bandit, L5, Anführerin)' } },
  aushang: 'Am Marl Watch, dem leeren Turm am Eisenweg, hängt eine Kette quer über der Straße. Fremde nehmen dort den Fuhrleuten aus ' +
    'Redhurdle einen „Turmzoll“ ab, den die Krone nie verordnet hat. Der Kronzoll zahlt für einen freien Turm und mehr, wenn die ' +
    'Zöllnerin lebend vor ihm steht. Für Gerede zahlt niemand. — Crown Toll, Kronzoll am Brückenkopf, Ashbridge',
  ohneEingreifen: 'Nach Ablauf des Aushangs zieht die Bande mit ihrer Kiste weiter Richtung Lantern Ridge, bevor die High Keep eine ' +
    'Streife schickt; der Turm steht wieder leer. Niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-212: Mabry Tollhand und ihre Wagenknechte sind Personen als Vertragsziele (Tatvertrag gegen eine Bande); braucht die ' +
    'Öffnung für Gesetzlose als Ziele und den Brettschutz gegen Artenjagd auf Völker (ENT-293/301)'],
  neu: ['Einmalstätte (Ebene mit reset:null), die mit ihrem Aushang entsteht und deren Felder beim Kontakt wie Dungeonabschnitte erscheinen (D1 establishEvents)',
        'Engine koppelt den Ausgang eines Bühnenwesens an das Feld der Stätte (Kapitulation Mabrys löst Feld „mabry“)',
        'Gefangene als Schützling (captive) im Gefolge, an die Engine-Reise gebunden; genau einer je Vertrag',
        'Kapitulation von Personen (surrender.js) als Vertragsausgang']
}

export function vertrag() {
  return {
    id: 'zoellner', titel: meta.titel, halle: H, art: 'raeumung', stufe: 4, typ: 'standard',
    exklusiv: [`ort:${TURM}`, `ebene:${STAETTE}`, 'person:q.zoellner.mabry'],
    schritte: [
      { id: 'turm', frage: 'ORT', ort: TURM, name: 'Marl Watch', text: 'Zum Marl Watch am Eisenweg' },
      { id: 'raeumen', frage: 'AUSGANG', ebene: STAETTE, frei: true, text: 'Den Turm räumen (getötet, geflohen oder ergeben zählt)' },
      { id: 'gestellt', frage: 'AUSGANG', ziel: 'q.zoellner.mabry', wie: ['ergeben'], frei: true, sichtbar: false, text: 'Mabry Tollhand zur Aufgabe bringen' },
      { id: 'abgefuehrt', frage: 'ORT', ort: H, mit: 'q.zoellner.mabry', frei: true, sichtbar: false, text: 'Mabry nach Ashbridge vor den Kronzoll bringen' },
      { id: 'kiste', frage: 'SACHE', sache: 'q.zoellner.kiste', frei: true, sichtbar: false, text: 'Die Zollkiste am Gildenschalter abgeben' },
      // Hilfsschritte für den bedingten Auftritt (Kern v2.1, Regel 11), in keinem Weg und nie sichtbar: Mabry steht nur in der Tür,
      // wenn nicht schon andere ihr Feld aufgelöst haben (Kopplung Feld ↔ Bühnenwesen, Regel 15).
      { id: 'tuer', frage: 'ORT', ort: TURM, frei: true, sichtbar: false, text: 'Mabry in der Turmtür' },
      { id: 'mabry_fort', frage: 'AUSGANG', ebene: STAETTE, feld: 'mabry', von: 'fremd', frei: true, sichtbar: false, text: 'Mabry schon von anderen abgeführt' }
    ],
    buehne: [
      { nach: 'turm', fakt: 'Die Kette über dem Eisenweg hängt an einem Ring in der Turmmauer. Neben der Treppe steht die eisenbeschlagene Zollkiste.',
        zeigt: ['gestellt', 'abgefuehrt', 'kiste'],
        schafft: [{ t: 'ding', id: 'q.zoellner.kiste', name: 'Zollkiste vom Marl Watch', halter: TURM }] },
      { nach: 'tuer', ausser: ['mabry_fort'], fakt: 'In der Tür steht Mabry Tollhand, die Daumen im Gürtel, und verlangt den Turmzoll.',
        schafft: [{ t: 'wesen', id: 'q.zoellner.mabry', name: 'Mabry Tollhand', vorlage: 'bandit', gebiet: 'dusk-04a', stufe: 5, rolle: 'gegner' }] }],
    wege: [
      { id: 'abgefuehrt', name: 'Mabry vor dem Kronzoll', braucht: ['turm', 'gestellt', 'abgefuehrt'], gold: 140, xp: 600 },
      // Kern v2.2 (R22): Die Räumungsgutschrift der Ebene sieht keinen Wortbruch. Wer Mabry nach ihrer Kapitulation (oder nach ihrem
      // Abzug) selbst tötet, bekommt dafür keinen Räumungslohn; das TABU mit wortbruch:true trifft nur die Hinrichtung, nie den Kampftod.
      { id: 'geraeumt', name: 'Turm geräumt', braucht: ['turm', 'raeumen'], tabu: [{ frage: 'AUSGANG', ziel: 'q.zoellner.mabry', wie: ['getoetet'], wortbruch: true }],
        gold: 120, xp: 600 }
    ],
    teil: { id: 'teil', name: 'Nur die Zollkiste', braucht: ['turm', 'kiste'], gold: 60, xp: 300 }
  }
}

/** Die Einmalstätte, wie der Planer sie mit dem Aushang anlegt (aushang.v.staetten): eigene Instanz, keine Erneuerung (einmal),
 *  Feld „mabry“ an die Bühnenperson gekoppelt. Löst jemand das Feld auf, ist Mabrys Ausgang entschieden (gibt es sie noch nicht,
 *  legt der Kern sie mit diesem Ausgang an und ihr Auftritt schafft sie nicht neu); endet Mabry, ist ihr Feld aufgelöst. */
export const staette = () => ({ [STAETTE]: { instanz: 1, felder: [...meta.staette.felder], kopf: meta.staette.kopf, wesen: { ...meta.staette.wesen },
  einmal: true, geraeumt: null, fortschritt: {}, feldPos: {} } })
