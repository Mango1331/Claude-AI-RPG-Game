// Ursache statt Symptom (D2 A5, Lore LB15 #63: Tote erheben sich nicht ohne Ursache). Drei Fassungen, die sich über
// Bühnenauftritte und Orte zeigen: gestohlene Glocke (Grey Cross), unbestatteter Knappe (Dusk Bell), Heckenmagier (am Feld).
// Alderwatch · Alder Vale · Bell Vale · Vigil Field („Knappenlager am Waldrand“). Die Ursache zu beheben zahlt voll, auch
// gewaltfrei (die Glocke zurückkaufen); die Gerippe bloß zu zerschlagen zahlt die Teilstufe.
const H = 'town.alderwatch'
const FELD = 'vale.vigil-field'
const KREUZ = 'vale.grey-cross'
const DUSK = 'ort.vale-09c.dusk-bell'          // Siedlungsanker von Alderwatch: „Graue Brüder am Westtor“
const Q = 'q.glocke_vigil'

export const meta = {
  id: 'glocke_vigil', titel: 'Die Glocke unter dem Vigil Field', halle: H, reich: 'vale', gebiet: 'vale-09c',
  orte: [{ id: H, name: 'Alderwatch', quelle: 'atlas' }, { id: 'vale-09c', name: 'Bell Vale', quelle: 'atlas' },
         { id: FELD, name: 'Vigil Field', quelle: 'atlas' }, { id: KREUZ, name: 'Grey Cross', quelle: 'atlas' },
         { id: DUSK, name: 'Dusk Bell', quelle: 'atlas', anker: H }, { id: 'ort.vale-09c.grey-lodge', name: 'Grey Lodge', quelle: 'atlas', anker: H }],
  art: 'untersuchung', rang: 'F', stufe: 6, typ: 'standard', seltenheit: 'gewoehnlich', dauer: 4, kampfPflicht: false,
  voraussetzung: null, folgt: [], fassungen: ['glocke', 'knappe', 'magier'],
  aushang: 'Seit Neumond stehen auf dem Vigil Field nachts drei Gerippe in Reih und Glied, als warteten sie auf einen Befehl. ' +
    'Die Grey Lodge sucht jemanden, der herausfindet, was sie ruft, und es beendet. Wer sie nur zerschlägt, wird bezahlt, ' +
    'aber nicht bedankt. Gewalt gegen Lebende nur im Notfall. — Wachmeisterin Brede, Grey Lodge, Alderwatch',
  ohneEingreifen: 'Nach Ablauf des Aushangs stellen die Grauen Brüder vom Dusk Bell eine Nachtwache an den Feldrand. Die Gerippe ' +
    'stehen weiter still in ihrer Reihe und verlassen das Feld nicht; was sie ruft, bleibt, wo es ist. Niemand kommt dadurch zu Schaden.',
  kanon: ['ENT-212: In der Fassung „Heckenmagier“ steht ein Mensch (Corvin Lisk) als Halter der Ursache auf der Bühne und wehrt sich. ' +
    'Der Vertrag zielt nur auf seine Knochenpfeife, Töten verbaut den Vollweg; zu klären ist, ob ein Mensch als Bühnengegner ' +
    'ohne die Öffnung für Personenziele zulässig ist'],
  neu: ['Fassungsabhängige Bühne: die Ursache zeigt sich über Auftritt und Ort (Grey Cross, Mulde, Zelt), nie über ein Rätselmenü',
        'Ding an einen Ort zurückbringen (Glocke ins Joch auf dem Feld = SACHE an Orts-ID)',
        'Kauf oder Bitte als Handelsübergabe einer Bühnen-ID (trade.js); Rückkauf derselben ID bindet (ENT-440)',
        'TABU über den Ausgang eines Halters oder Empfängers (Pilger, Magier oder Bruder Anselm getötet → Vollweg verbaut)',
        'Bühnenwesen von Populationszählungen ausnehmen (die Knappengerippe zählen für keine Skelettjagd in Bell Vale)']
}

const gerippe = [
  { t: 'wesen', id: `${Q}.gerippe1`, name: 'Knappengerippe', familie: 'skeleton', gebiet: 'vale-09c', stufe: 5, rolle: 'gegner' },
  { t: 'wesen', id: `${Q}.gerippe2`, name: 'Knappengerippe', familie: 'skeleton', gebiet: 'vale-09c', stufe: 5, rolle: 'gegner' },
  { t: 'wesen', id: `${Q}.gerippe3`, name: 'Knappengerippe mit Wimpelstange', familie: 'skeleton', gebiet: 'vale-09c', stufe: 6, rolle: 'gegner' }]
const zerschlagen = gerippe.map((g, i) => ({ id: `g${i + 1}`, frage: 'AUSGANG', ziel: g.id, wie: ['getoetet'], frei: true, sichtbar: false,
  text: 'Die Knappengerippe zerschlagen' }))
const G = zerschlagen.map(z => z.id)

/** Fassung: was die Toten ruft. Jede bringt ihre Ursache selbst auf die Bühne; das Feld zeigt, wohin die Spur führt. */
const FASSUNG = {
  glocke: {
    feld: 'Drei Knappengerippe stehen in Reih und Glied am Waldrand, die leeren Augen nach Süden gewandt, zum Grey Cross. Neben ihnen ' +
      'steht das alte Glockenjoch der Knappenwache, leer. Im nassen Gras: frische Fußspuren und ein abgerissener Pilgerknoten.',
    zeigt: ['kreuz', 'ursache'],
    schritte: [
      { id: 'kreuz', frage: 'ORT', ort: KREUZ, name: 'Grey Cross', frei: true, sichtbar: false, text: 'Zum Grey Cross, wo die Pilger rasten' },
      { id: 'ursache', frage: 'SACHE', sache: `${Q}.glocke`, an: FELD, frei: true, sichtbar: false, text: 'Die Glocke ins Joch auf dem Vigil Field zurückhängen' }],
    buehne: [{ nach: 'kreuz',
      fakt: 'Am Grey Cross rastet Wido, ein Pilger aus Goatbell, und wartet auf den nächsten Träger nach Abbotshorn. Neben seinem Bündel ' +
        'steht eine grünspanige Bronzeglocke mit dem Zeichen der Knappenwache. Er hat sie aus dem Kapellenschutt am Feldrand gezogen und ' +
        'hält sie für eine Last, die weitergereicht werden will. Hergeben würde er sie gegen ein Opfer für seinen Weg oder auf eine gute Bitte.',
      schafft: [{ t: 'wesen', id: `${Q}.wido`, name: 'Wido, Pilger aus Goatbell', vorlage: 'commoner', rolle: 'halter' },
                { t: 'ding', id: `${Q}.glocke`, name: 'Glocke der Knappenwache', halter: `${Q}.wido` }] }],
    tabu: [{ frage: 'AUSGANG', ziel: `${Q}.wido`, wie: ['getoetet'] }],
    wegName: 'Die Glocke hängt wieder im Joch'
  },
  knappe: {
    feld: 'Drei Knappengerippe stehen im Kreis um eine eingesunkene Mulde am Waldrand und rühren sich nicht. Aus dem Moos der Mulde ragt ein ' +
      'Panzerhandschuh; am Finger steckt ein Wappenring mit dem Zeichen der Knappenwache. Hier liegt einer, den niemand begraben hat.',
    zeigt: ['kapelle', 'ursache'],
    schritte: [
      { id: 'kapelle', frage: 'ORT', ort: DUSK, name: 'Dusk Bell', frei: true, sichtbar: false, text: 'Zu den Grauen Brüdern am Dusk Bell' },
      { id: 'ursache', frage: 'SACHE', sache: `${Q}.ring`, an: `${Q}.anselm`, frei: true, sichtbar: false, text: 'Den Wappenring Bruder Anselm zur Bestattung übergeben' }],
    feldDinge: [{ t: 'ding', id: `${Q}.ring`, name: 'Wappenring der Knappenwache', halter: FELD }],
    buehne: [{ nach: 'kapelle',
      fakt: 'Am Dusk Bell hört Bruder Anselm von den Grauen Brüdern zu. Bringt man ihm den Ring, bestatten sie ihn im geweihten Grund ' +
        'hinter der Kapelle, mit Namen, wenn der Ring einen verrät.',
      schafft: [{ t: 'wesen', id: `${Q}.anselm`, name: 'Bruder Anselm', vorlage: 'commoner', rolle: 'empfaenger' }] }],
    // Ein erschlagener Bruder bestattet niemanden: Der Ring „an Anselm“ zählt nicht, wenn Alaric ihn getötet hat.
    tabu: [{ frage: 'AUSGANG', ziel: `${Q}.anselm`, wie: ['getoetet'] }],
    wegName: 'Der Knappe ist bestattet'
  },
  magier: {
    feld: 'Die drei Knappengerippe stehen in einer Reihe und blicken auf ein Zelt am Waldrand, in dem eine Laterne brennt. Davor sitzt ' +
      'Corvin Lisk, ein Heckenmagier mit einem Wettbüchlein auf dem Knie, und bläst auf einer Knochenpfeife; bei jedem Ton heben die ' +
      'Gerippe die Köpfe. In Pippin hat er gewettet, dass er Tote exerzieren lassen kann.',
    zeigt: ['ursache'],
    schritte: [
      { id: 'ursache', frage: 'SACHE', sache: `${Q}.pfeife`, frei: true, sichtbar: false, text: 'Die Knochenpfeife am Gildenschalter abgeben' }],
    feldDinge: [{ t: 'wesen', id: `${Q}.corvin`, name: 'Corvin Lisk', vorlage: 'hedge_mage', gebiet: 'vale-09c', stufe: 5, rolle: 'gegner' },
                { t: 'ding', id: `${Q}.pfeife`, name: 'Knochenpfeife', halter: `${Q}.corvin` }],
    buehne: [],
    tabu: [{ frage: 'AUSGANG', ziel: `${Q}.corvin`, wie: ['getoetet'] }],
    wegName: 'Die Pfeife schweigt'
  }
}

export function vertrag(fassung = 'glocke') {
  const f = FASSUNG[fassung] ?? FASSUNG.glocke
  return {
    id: 'glocke_vigil', titel: meta.titel, halle: H, art: 'untersuchung', stufe: 6, typ: 'standard',
    exklusiv: [`ort:${FELD}`],
    schritte: [
      { id: 'feld', frage: 'ORT', ort: FELD, name: 'das Vigil Field', text: 'Zum Vigil Field am Waldrand, bei Nacht' },
      ...f.schritte, ...zerschlagen],
    buehne: [{ nach: 'feld', fakt: f.feld, zeigt: [...f.zeigt, ...G], schafft: [...gerippe, ...(f.feldDinge ?? [])] }, ...f.buehne],
    wege: [{ id: 'ursache', name: f.wegName, braucht: ['feld', 'ursache'], tabu: f.tabu, gold: 170, xp: 900 }],
    teil: { id: 'teil', name: 'Die Nacht ist ruhig, die Ursache nicht', braucht: ['feld', ...G], gold: 85, xp: 450 }
  }
}
