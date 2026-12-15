// Erzeugt die Beispielbretter für den Bericht (Kapitel 04 §10) aus echten Planer- und Kernläufen.
// Aufruf: node tools/beispielbretter.mjs > beispielbretter.md
import { ladeWelt, ladeBibliothek, simuliere, alsMarkdown } from '../brett/simulation.mjs'
import { lagenFuer } from '../brett/lagen.mjs'

const welt = await (async () => ladeWelt())()
const bib = await ladeBibliothek()
const name = id => welt.siedlungen.find(s => s.id === id)?.name ?? id
const aus = []
const lagenText = (s, halle) => lagenFuer(s, halle).map(l => `- *Lage:* **${l.name}**${l.stufenname ? ` · ${l.stufenname}` : ''}${l.text ? ` – ${l.text}` : ''}`)

function zeige(titel, erklaerung, lauf, tag, halle) {
  const e = lauf.verlauf.find(v => v.tag === tag)
  aus.push(`### ${titel}`, '', erklaerung, '', alsMarkdown(`${name(halle)} · Tag ${tag}`, e, welt).replace(/^#### .*\n\n/, ''))
  const l = lagenText(lauf.s, halle); if (l.length) aus.push('', ...l)
  aus.push('')
}

// 1 · Kampagnenstart Ashbridge (Startstadt mit Mossback)
{
  const halle = 'town.stadt_bild'
  const lauf = simuliere({ welt, bib, saat: 'bericht-a', halle, tage: 1 })
  zeige('Kampagnenstart in Ashbridge', 'Erstes Brett einer neuen Kampagne. Der Startplatz E kommt zusätzlich, die Räumung hängt, weil Mossback in diesem Zyklus räumbar ist.', lauf, 1, halle)
}
// 2 · Ashbridge nach einer Fremdräumung von Mossback, mit Erneuerung
{
  const halle = 'town.stadt_bild'
  const fremd = (tag) => tag === 2 ? ['spaeher', 'kriegsbande', 'haeuptling'].map(feld => ({ t: 'ebene.feld', ebene: 'mossback.1', instanz: 1, feld, von: 'fremd' })) : []
  const lauf = simuliere({ welt, bib, saat: 'bericht-a', halle, tage: 6, handlungen: fremd })
  zeige('Ashbridge, Tag 3: Mossback wurde fremd geräumt', 'Am Tag 2 hat eine andere Kompanie die erste Ebene geräumt. Die Räumung ist abgenommen; der Fuß nennt den Erneuerungstag.', lauf, 3, halle)
  zeige('Ashbridge, Tag 5: nach der Erneuerung', 'Die Ebene hat sich erneuert; die Räumung wird neu ausgeschrieben. Aushänge der Vortage hängen weiter, solange sie gültig sind.', lauf, 5, halle)
}
// 3 · Blackgate in der Kampagnenmitte (Duskreach, gefährlich, keine Engine-Ebene)
{
  const halle = 'town.blackgate'
  const lauf = simuliere({ welt, bib, saat: 'bericht-b', halle, tage: 9 })
  zeige('Blackgate, Tag 9', 'Gefährliches Duskreach ohne eigene Dungeonebene: zwei Kampfaufträge als Mindestbedingung, Stufen über das ganze F-Band.', lauf, 9, halle)
}
// 4 · Glassmere (Caelreth, Glimmerdeep)
{
  const halle = 'town.glassmere'
  const lauf = simuliere({ welt, bib, saat: 'bericht-c', halle, tage: 1 })
  zeige('Kampagnenstart in Glassmere', 'Caelreth: Küste, Wasser, Akademie. Glimmerdeep ist räumbar.', lauf, 1, halle)
}
// 5 · Alderwatch mit versiegelter Old Crown
{
  const halle = 'town.alderwatch'
  const lauf = simuliere({ welt, bib, saat: 'bericht-d', halle, tage: 1 })
  zeige('Kampagnenstart in Alderwatch', 'Old Crown Catacombs sind versiegelt. Statt einer Räumung zwei Kampfaufträge; der Fuß sagt warum.', lauf, 1, halle)
}
// 6 · Crownheart (Hauptstadt ohne Dungeon, zahmes Umland)
{
  const halle = 'town.crownheart'
  const lauf = simuliere({ welt, bib, saat: 'bericht-e', halle, tage: 4 })
  zeige('Crownheart, Tag 4', 'Hauptstadt im zahmen Valedorn-Kern. Kein Dungeon in der Nähe, viele Gebiete mit Gefahrgrad 1–2.', lauf, 4, halle)
}
// 7 · Waywain (reine Atlas-Halle)
{
  const halle = 'town.waywain'
  const lauf = simuliere({ welt, bib, saat: 'bericht-f', halle, tage: 2 })
  zeige('Waywain, Tag 2 (reine Atlas-Halle)', 'Eine der sechs Hallen, die heute nur im Atlas stehen. Der Planer behandelt sie wie eine Engine-Halle.', lauf, 2, halle)
}
// 8 · Rang E in Ashbridge
{
  const halle = 'town.stadt_bild'
  const lauf = simuliere({ welt, bib, saat: 'bericht-g', halle, tage: 2, rang: 'E' })
  zeige('Ashbridge, Rang E', 'Dasselbe Brett für einen Bewährten: Mossback zweite Ebene, Stufen 15–29, keine F-Module.', lauf, 2, halle)
}
console.log(aus.join('\n'))
