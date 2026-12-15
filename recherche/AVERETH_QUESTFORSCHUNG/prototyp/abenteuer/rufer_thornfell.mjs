// Seltenes Abenteuer: Rettung mit Geleit, Schlüsselwissen (das Hirtenlied) und ein Paarvertrag (Kopfgeld) auf dasselbe Bühnenwesen.
// Ashbridge · Thornfell · Broken Shrine (Wolf Steam) · Hush Pines (The Quiet Teeth) · Rookery. Ideen: D3 §3.5 „Der Rufer im Thornfell“,
// D1 §3.8 „Die Stimmen im Thornfell“ (Paarverträge mit getrennten Perf-Schlüsseln).
// Typ major nur, weil selten (FORMAT §2); das Kopfgeld unter demselben Siegel trägt bewusst nur dangerous.
const H = 'town.stadt_bild'
const SCHREIN = 'dusk.broken-shrine'
const PINES = 'dusk.hush-pines'
const ROOKERY = 'dusk.rookery'
const BAU = 'ort.dusk-02b.moosbau'
const RIESE = 'q.rufer_thornfell.riese'
const BAND = 'q.rufer_thornfell.liedband'
const KOPFGELD = 'rufer_thornfell_kopfgeld'

// Der Rufer: ogre-Anker, Stufe 12 (g = 11): HP 90 × 3,2 = 288, ATK 18 × 3,42 ≈ 61,6. Kein Elite-Zuschlag.
const riese = () => ({ t: 'wesen', id: RIESE, name: 'Der Rufer (Moosriese)', familie: 'ogre', gebiet: 'dusk-02b', stufe: 12, rolle: 'gegner' })

export const meta = {
  id: 'rufer_thornfell', titel: 'Der Rufer im Thornfell', halle: H, reich: 'dusk', gebiet: 'dusk-02b',
  orte: [{ id: H, name: 'Ashbridge', quelle: 'atlas' }, { id: 'dusk-02d', name: 'Wolf Steam', quelle: 'atlas' },
         { id: SCHREIN, name: 'Broken Shrine (Gespaltener Opferstein)', quelle: 'atlas' }, { id: 'dusk-02b', name: 'The Quiet Teeth', quelle: 'atlas' },
         { id: PINES, name: 'Hush Pines', quelle: 'atlas' }, { id: ROOKERY, name: 'Rookery (Jagdhaus am Buchenrain)', quelle: 'atlas' },
         { id: BAU, name: 'Moosbau des Rufers in den Quiet Teeth', quelle: 'organisch' }],
  art: 'rettung', rang: 'F', stufe: 12, typ: 'major', seltenheit: 'selten', dauer: 3, kampfPflicht: false,
  voraussetzung: null, folgt: [], fassungen: ['wim', 'bau'],
  // Paarvertrag unter demselben Siegel: eigener Vertrag, eigener Exklusivschlüssel, eigene Perf-Schlüssel (siehe kopfgeld()).
  paar: { id: KOPFGELD, titel: 'Was im Thornfell ruft', art: 'kopfgeld', stufe: 12, typ: 'dangerous', auftraggeber: 'Bund der Jagdhäuser', gold: 450, xp: 2700 },
  aushang: 'Vier Jäger der Rookery folgten Wölfen, die Geweihstücke zu keinem Hirsch trugen, in die Quiet Teeth. Brann kam als Einziger zurück ' +
    'und schwört, sein Bruder habe ihn aus den Hush Pines gerufen – der liegt seit dem Herbst unter der Erde. Jägermeisterin Rhona Birch zahlt für ' +
    'jeden, der lebend an die Tür der Rookery kommt; die Hirtin am gespaltenen Opferstein im Wolf Steam kennt das alte Hirtenlied. ' +
    'Unter demselben Siegel zahlt der Bund der Jagdhäuser für das, was dort ruft.',
  ohneEingreifen: 'Nach Ablauf des Aushangs geht die Rookery selbst, mit Fackeln und Hörnern, und holt heim, wen sie findet. Der Rufer ruft weiter ' +
    'in den Quiet Teeth; das Jagdbuch der Rookery hängt eine Woche lang keine Thornfell-Jagden aus.',
  kanon: [],
  neu: ['Schützling (ward) im Gefolge, an die Engine-Reise gebunden (heute nur ein Reisebegleiter: journeyReady → entryCompany)',
        'Bühnenauftritt mit reservierter ID bei Ankunft (Muster quarry.js); Wissen als Bühnen-Ding (Liedband), das an der Reise mitgebucht wird (ORT traegt)',
        'Paaraushang unter einem Siegel: zweiter Vertrag auf dasselbe Bühnenwesen mit eigenem Schlüssel wesen:‹id›; dieselbe Bühnen-ID entsteht genau einmal, auch wenn beide Verträge sie im selben Zug zeigen',
        'Begegnungsregel „Lied“: Mit dem Liedband setzt die Engine bei der Ankunft keinen Kampf mit dem Rufer, nur bei Angriff (Bühnenfakt als Regieanweisung)']
}

const FASSUNG = {
  // Nur der junge Wim lebt; er steckt in einer hohlen Fichte in den Hush Pines. Kürzer: drei Orte.
  wim: {
    wer: 'q.rufer_thornfell.wim', name: 'Wim Crane', fund: 'pines',
    zeichen: { id: 'q.rufer_thornfell.marke', name: 'Heddas Jagdmarke' },
    pines: 'In einer hohlen Fichte im Windbruch der Hush Pines kauert Wim Crane, stumm vor Angst, Heddas Jagdmarke in der Faust; von den anderen ' +
      'lebt keiner mehr. Zwischen den Stämmen steht der Rufer, ein Moosriese mit verzweigten Hörnern, und ruft mit Heddas Stimme.',
    leise: 'Alaric singt den Anfang des Hirtenlieds, Wim antwortet mit dem Ende. Der Rufer hört nur, was er kennt, und bleibt im Windbruch, ' +
      'solange niemand ihn angreift.'
  },
  // Hedda Crane lebt im Bau des Rufers, weil er ihre Stimme noch lernt. Länger: vier Orte, der Bau zeigt sich erst in den Pines.
  bau: {
    wer: 'q.rufer_thornfell.hedda', name: 'Hedda Crane', fund: 'bau',
    zeichen: { id: 'q.rufer_thornfell.horn', name: 'Rufhorn der Rookery' },
    pines: 'Im Windbruch der Hush Pines steht der Rufer, ein Moosriese mit verzweigten Hörnern, und ruft mit Heddas Stimme; Wim und Jory liegen ' +
      'tot unter den Fichten. Stumme Trittspuren führen tiefer in die Quiet Teeth, zu einem Bau aus Moos und Geweihstangen.',
    bau: 'Im Moosbau liegt Hedda Crane, das Bein gebunden, das Rufhorn der Rookery umgehängt. Sie lebt, weil der Rufer ihre Stimme noch nicht ganz gelernt hat.',
    leise: 'Alaric singt das Ende des Hirtenlieds in den Wind. Der Rufer folgt der fremden Strophe tiefer in die Teeth; der Bau bleibt leer, ' +
      'solange niemand ihn angreift.'
  }
}

const uniq = a => [...new Set(a)]

export function vertrag(fassung = 'wim') {
  const f = FASSUNG[fassung]; if (!f) throw new Error(`unbekannte Fassung ${fassung}`)
  const bau = fassung === 'bau'
  const wer = { t: 'wesen', id: f.wer, name: f.name, rolle: 'schuetzling' }
  const zeichen = { t: 'ding', id: f.zeichen.id, name: f.zeichen.name, halter: f.wer }
  return {
    id: 'rufer_thornfell', titel: meta.titel, halle: H, art: 'rettung', stufe: 12, typ: 'major',
    exklusiv: [`person:${f.wer}`],
    schritte: [
      { id: 'lied', frage: 'ORT', ort: SCHREIN, name: 'der gespaltene Opferstein', frei: true, text: 'Am Broken Shrine das ganze Hirtenlied lernen' },
      { id: 'pines', frage: 'ORT', ort: PINES, name: 'die Hush Pines', frei: true, text: 'Den stummen Spuren in die Hush Pines folgen' },
      ...(bau ? [{ id: 'bau', frage: 'ORT', ort: BAU, name: 'der Moosbau', frei: true, sichtbar: false, text: 'Den Moosbau des Rufers finden' }] : []),
      // Das Lied ist Wissen, das die Bühne als Ding (Liedband) in die Hand gibt; die Reise bucht es mit (ORT traegt).
      { id: 'leise', frage: 'ORT', ort: bau ? BAU : PINES, traegt: BAND, name: 'die Verschollenen', frei: true, sichtbar: false, text: 'Mit dem Liedband zu den Verschollenen' },
      { id: 'vertrieben', frage: 'AUSGANG', ziel: RIESE, wie: ['geflohen'], frei: true, sichtbar: false, text: 'Den Rufer aus den Quiet Teeth vertreiben' },
      { id: 'heim', frage: 'ORT', ort: ROOKERY, mit: f.wer, frei: true, sichtbar: false, text: `${f.name} lebend zur Rookery bringen` },
      // Red Team: Der Lied-Weg zahlt nur, wenn Schützling und Liedband zusammen an der Rookery ankommen. Sonst ließe sich der Zuschlag
      // nachträglich holen: erst ohne Band heimbringen, dann Lied lernen und mit Band in die (leeren) Pines.
      { id: 'heim_lied', frage: 'ORT', ort: ROOKERY, mit: f.wer, traegt: BAND, frei: true, sichtbar: false, text: `${f.name} mit dem Liedband zur Rookery bringen` },
      { id: 'zeichen', frage: 'SACHE', sache: f.zeichen.id, frei: true, sichtbar: false, text: `${f.zeichen.name} mitbringen` }
    ],
    buehne: [
      { nach: 'lied', fakt: 'Am gespaltenen Opferstein schlägt das Band auch bei Windstille an. Die Hirtin Ailsa singt das ganze Hirtenlied; der Rufer ' +
          'kennt nur den Anfang, das Ende hat er nie gehört. Sie knotet Alaric einen Streifen des Bandes ums Handgelenk: Wer ihn trägt und das Ende singt, ist echt.',
        // Fassung bau: „leise“ (Band am Moosbau) deckt erst die Spur in den Pines auf. Sonst rastete das Band am Bau ein, bevor der Rufer
        // je aufgetreten ist (Orts-ID bekannt), und die Liedzeile erzählte von einem Rufer, den es noch nicht gibt (verdeckt zählt erst ab
        // der Aufdeckung, Kern v2.2 R26).
        zeigt: bau ? [] : ['leise'],
        schafft: [{ t: 'wesen', id: 'q.rufer_thornfell.ailsa', name: 'Ailsa, Hirtin', rolle: 'zeugin' },
                  { t: 'ding', id: BAND, name: 'Liedband vom Opferstein', halter: 'pc' }] },
      // „heim_lied“ zeigt erst die Liedzeile: Der Heimweg mit Lied steht auf der Karte, sobald Alaric mit dem Band bei den Verschollenen
      // war. Fällt der Schützling vorher, meldet der verdeckte Schritt neutral „nicht mehr erreichbar“, der Lied-Weg ist sofort verbaut und
      // das Siegel stimmt (Kern v2.2 R26; die Umgehung über den Pines-Auftritt aus v2.1 ist entfallen).
      bau
        ? { nach: 'pines', fakt: f.pines, zeigt: ['bau', 'leise', 'vertrieben'], schafft: [riese()] }
        : { nach: 'pines', fakt: f.pines, zeigt: ['heim', 'zeichen', 'vertrieben'], schafft: [wer, zeichen, riese()] },
      ...(bau ? [{ nach: 'bau', fakt: f.bau, zeigt: ['heim', 'zeichen'], schafft: [wer, zeichen] }] : []),
      { nach: 'leise', fakt: f.leise, zeigt: ['heim_lied'], schafft: [] }
    ],
    // Red Team: Jeder Weg führt durch die Hush Pines, auch in Fassung „bau“ (sonst zahlte ein direkter Gang zum Moosbau ohne den Rufer).
    // Der Lied-Weg verlangt, dass der Rufer unberührt bleibt (TABU wie „leise“ in sechs_floesser und „rinne“ in mud_king):
    // Wer trotz Band kämpft, bekommt „vertrieben“ bzw. „heim“ (plus Kopfgeld), nie Lied-Zuschlag und Kopfgeld zusammen.
    wege: [
      { id: 'lied', name: 'Mit dem Lied heimgeholt', braucht: uniq(['lied', 'pines', f.fund, 'leise', 'heim_lied']),
        tabu: [{ frage: 'AUSGANG', ziel: RIESE, wie: ['getoetet', 'geflohen', 'ergeben'] }], gold: 600, xp: 4500 },
      { id: 'vertrieben', name: 'Rufer vertrieben, heimgebracht', braucht: uniq(['pines', f.fund, 'vertrieben', 'heim']), gold: 560, xp: 4500 },
      { id: 'heim', name: 'Heimgebracht', braucht: uniq(['pines', f.fund, 'heim']), gold: 480, xp: 4500 }
    ],
    teil: { id: 'teil', name: `Nur ${f.zeichen.name}`, braucht: uniq(['pines', f.fund, 'zeichen']), gold: 240, xp: 2250 }
  }
}

/** Paarvertrag „Was im Thornfell ruft“ (Bund der Jagdhäuser): nur der getötete Rufer zahlt.
 *  Die Rettung liest den Riesen nur als „geflohen“ – ein Wesen hat genau einen Ausgang, also zahlt nie beides für dieselbe Tat. */
export function kopfgeld() {
  return {
    id: KOPFGELD, titel: meta.paar.titel, halle: H, art: 'kopfgeld', stufe: 12, typ: 'dangerous',
    exklusiv: [`wesen:${RIESE}`],
    schritte: [
      { id: 'pines', frage: 'ORT', ort: PINES, name: 'die Hush Pines', frei: true, text: 'Den Rufer in den Hush Pines aufsuchen' },
      { id: 'erlegt', frage: 'AUSGANG', ziel: RIESE, wie: ['getoetet'], frei: true, text: 'Den Rufer erlegen' }
    ],
    // Derselbe Riese wie in der Rettung: Steht er schon auf der Bühne, schafft der Kern ihn nicht noch einmal; zeigen ihn beide Verträge im
    // selben Zug, entsteht er genau einmal, ohne id_vergeben (Kern v2.2 R27). Beide Verträge lesen dasselbe Wesen am selben Engine-Ort (R19).
    // Ein Wortbruch (der Rufer flieht vor Alaric und wird danach von ihm erschlagen) zahlt das Kopfgeld nicht (R22, kein wortbruch:true).
    buehne: [{ nach: 'pines', fakt: 'Im Windbruch der Hush Pines steht der Rufer, ein Moosriese mit verzweigten Hörnern, und ruft mit fremden Stimmen.', schafft: [riese()] }],
    wege: [{ id: 'erlegt', name: 'Der Rufer ist tot', braucht: ['erlegt'], gold: meta.paar.gold, xp: meta.paar.xp }]
  }
}
