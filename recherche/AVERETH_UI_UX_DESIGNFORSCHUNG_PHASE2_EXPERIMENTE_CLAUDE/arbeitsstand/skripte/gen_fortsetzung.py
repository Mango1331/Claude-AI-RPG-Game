#!/usr/bin/env python3
"""Schreibt 9.6 (pruefung_bericht.md) und ARBEITSSTAND_FORTSETZUNG.md aus den Befunden der Schlussprüfung."""
import json, re
P2 = '<arbeitsordner>/p2/'
OUT = '<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/'
data = json.load(open(P2 + 'wf/schlusspruefung.json'))
GRUPPEN = [('technik', 'Technik und Fakten'), ('visionen', 'Visionen und Synthese'), ('prototypen', 'Prototypen'),
           ('register', 'Register und Entscheidungen'), ('konsistenz', 'Konsistenz und Lesbarkeit')]
# Stand der Bearbeitung je Befund (Gruppe, Nummer) -> Vermerk. Alles andere: offen.
STAND = {
    ('prototypen', 0): 'im Code behoben (Rechenweg entfernt; Kampfverlauf zeigt nur Schaden, TP und Wortlaut); Berichtstext 6.4/9.5 und Bild 05 offen',
    ('prototypen', 1): 'im Code behoben (Personenbuch „hier“ filtert scene.concealed; situation.present nur Boden und Merkmale)',
    ('prototypen', 4): 'im Code behoben (Ortsbühne staffelt Gleichstand im Band in vordere/hintere Reihe, Gefährten getrennt); Bilder offen',
    ('prototypen', 7): 'im Code behoben (Haken heißt „Leise gehen“ bzw. „Leise ankommen“ wie stealthOf); Text X10 offen',
    ('prototypen', 8): 'im Code behoben (Unterzeile „nah/Reise“ entfernt, Infokasten sagt „Grundzeit“); Text X8/6.4 offen',
    ('prototypen', 9): 'teilweise: Banner nimmt jetzt die Engine-Bilanz (encounter.ended); „Sieg“ ist dokumentierte Wortwahl; Zeilen in 6.4 offen',
    ('prototypen', 11): 'teilweise: Chip heißt „Textbeleg der Buchung“; Vermerk zum Ansprechen-Entwurf in 9.5 offen',
    ('register', 2): 'teilweise: Atlas setzt den Haken beim Öffnen zurück, Hotbar zeigt den Klammerhinweis; Testfall Schließen/Wiederöffnen und Text 2.8 offen',
    ('technik', 0): 'teilweise: Prototyp nennt Unbenannte mit geheimem Beruf nach playerLabel (Handel, Personenspalte); der Handelsentwurf (tradeDraft) kommt weiter aus der Engine und erbt das Leck; Text Kap. 0/1.2/7.4 offen',
    ('technik', 2): 'teilweise: Prototyp blendet volle Deckung nicht mehr aus (Figur trägt „volle Deckung“); Text 3.4/7.4 offen',
}
def kurz(t, n):
    t = re.sub(r'\s+', ' ', t or '').strip()
    return t if len(t) <= n else t[:n - 1].rstrip() + '…'
ges = sum(len(next(x for x in data if x['key'] == k)['v']['befunde']) for k, _ in GRUPPEN)
erledigt = sum(1 for v in STAND.values() if v.startswith('im Code behoben'))
teil = sum(1 for v in STAND.values() if v.startswith('teilweise'))
lines = []
for key, titel in GRUPPEN:
    bef = next(x for x in data if x['key'] == key)['v']['befunde']
    lines.append(f'\n### {titel} ({len(bef)} Befunde)\n')
    lines.append('| Nr. | Art | Stelle | Korrekturvorschlag der Prüfung | Stand |')
    lines.append('|---|---|---|---|---|')
    for i, b in enumerate(bef):
        st = STAND.get((key, i), 'offen')
        cell = lambda t: t.replace('|', '/').replace('\n', ' ')
        lines.append(f"| {key[0].upper()}{i} | {b['schwere']} | {cell(kurz(b['stelle'], 160))} | {cell(kurz(b['korrektur'], 420))} | {cell(st)} |")
tabelle = '\n'.join(lines)

pruef = f"""### 9.6 Schlussprüfung des Berichts (Zwischenstand)

Nach dem Zusammensetzen haben fünf unabhängige Prüfagenten den ganzen Bericht samt Begleitmaterial gegen Engine .289, User30, Register, Kanon und die Prototypen gelesen. Sie hatten fünf Blickwinkel: Technik und Fakten, Visionen, Prototypen, Register und Konsistenz. Sie haben **{ges} Befunde** gemeldet. Die meisten sind kleine Ungenauigkeiten: falsche Zählungen, doppelt belegte Abkürzungen wie „E1“, zu absolute Formulierungen. Einige wiegen schwerer:

- **Ein echtes Leck im Prototyp:** Der aufklappbare Rechenweg im Kampfverlauf zeigte DEF, MDEF und ATK der Gegner, die das Produkt nur über `#audit` zeigt. **Behoben**, der Kampfverlauf zeigt jetzt nur Schaden, TP und Wortlaut.
- **Weitere Lecks im Produkt, über 7.4 hinaus:** `sceneHandle` (scene_handles.js:37/54) bildet den Namen Unbenannter aus dem ersten Beruf ohne Sichtbarkeitsprüfung. `personLabel` (catalog.js:49) setzt im Handelsentwurf sogar den echten Namen ein, den Alaric nicht kennt. Dazu zeigen „Present“ im World-Panel und die Kopfzahlen des HUD (hud.js 164, 190–201, 397) verborgene Personen. Alles ist im Code möglich, aber in den drei Aufzeichnungen nicht beobachtet.
- **Volle Deckung ist kein Wissensleck:** Die Gegnertabelle des Produkts zeigt sie. Nur `scene.concealed` ist verborgen. Der Prototyp folgt dem jetzt. Ob Figuren in voller Deckung zu sehen sein sollen, bleibt eine offene Gestaltungsfrage.
- **Überzeichnete Aussagen:** Ein Rahmen um `#sheld` ist nicht erprobt, sondern nach Quelltextlektüre „mittel aufwendig, mechanisch risikoarm, im Layout mittleres Risiko“. Einige Zeilen in 4.6 tragen „gebaut“, obwohl nur Teile gebaut sind. Die Partylinie ist im Prototyp nicht gezeichnet, Fixture-Daten dafür gibt es aber.
- **Spannungen mit verbindlichen Festlegungen, die 2.6 nicht mitzählt:** E19 gegen Leitregel 3, E21 gegen ENT-72/MP-F4, E22 gegen MP-D2, E23 gegen ENT-385, Bühnenregie gegen Masterplan §6.4/ENT-71. Außerdem die „Akt-Karte“ gegen ENT-02, die „Haltungsseite“ gegen NPC-15/ENT-25, gezählte „Momente“ gegen ENT-09 und die fehlende Frage zu UI-21 (Revisionssemantik).

**Stand bei Abbruch:** {erledigt} Befunde sind im Prototyp behoben, {teil} teilweise. Alle übrigen sind offen und noch **nicht** in den Text eingearbeitet. Die vollständige Liste mit dem Korrekturvorschlag und Stand je Befund steht in [`ARBEITSSTAND_FORTSETZUNG.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/ARBEITSSTAND_FORTSETZUNG.md). Bis zur Einarbeitung gilt: **Wo ein Befund dort einer Aussage dieses Berichts widerspricht, hat der Befund Vorrang.** Die Bilder stammen teils aus früheren Ständen. Bild 14 zeigt zum Beispiel noch das alte Banner, und keines zeigt die Korrekturen aus dieser letzten Runde.
"""
open(P2 + 'pruefung_bericht.md', 'w').write(pruef)

fort = f"""# Arbeitsstand und Fortsetzung – Designforschung Phase 2 (Zwischenstand)

**Stand:** 14.12.2026. Die Arbeit wurde auf deinen Wunsch hin vor dem Abschluss angehalten und als **Zwischenstand** gesichert. Der Bericht [`../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md`](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md) ist vollständig gegliedert und inhaltlich fertig geschrieben. Die letzte Prüfrunde ist aber erst zum Teil eingearbeitet.

## Was fertig ist

- Alle Kapitel 0–9: GPT-Bewertung, Registerneubewertung (205 Einträge, 110 + 405 Entscheidungen, drei Gegenprüfungen), Recherche, vier Visionen mit Jury, Synthese und Faktenprüfung, 22 Experimente (auch die gescheiterten), Prototyp-Bewertung, Empfehlungen und offene Entscheidungen E1–E25.
- Bedienbare Prototypen (`prototypen/index.html`) auf der echten Engine .289. Sie bauen sich mit `werkzeuge/build_prototyp.mjs` neu, wenn der Pfad zur Engine und zu esbuild angegeben ist (siehe Kopf des Skripts).
- Die automatische Klickprüfung (`werkzeuge/klickpruefung.cjs`, 19 Abläufe) läuft auch nach den Code-Korrekturen dieser letzten Runde ohne Absturz und ohne Konsolenfehler. Harte Erwartungen haben bisher nur drei Abläufe.

## Was offen ist (Reihenfolge für die Fortsetzung)

1. **Befunde der Schlussprüfung einarbeiten** (Tabelle unten). Zuerst die Textstellen, die den Code-Korrekturen dieser Runde widersprechen: Rechenweg, volle Deckung, Kampfende-Banner, Atlas-Beschriftung, Ortsbühne. Dann die Faktenkorrekturen: Lecks in sceneHandle und personLabel, Phasenaufteilung FP-03, `#sheld` nicht erprobt, „gebaut“ in 4.6, Partylinie, Stapelgrößen und Konfliktzählung in 2.8, ENT-450/451. Danach Kurzfassung und Kapitel 8 ergänzen: Spannungen mit Festlegungen, Frage zu UI-21, E14 teilen, eindeutige Kennungen statt „E1“ für Masterplan-Etappen. Zuletzt kleine Zahlen und Formulierungen sowie ein Glossar für Laien.
2. **Prototyp-Reste:** harte Erwartungen in allen 19 Abläufen der Klickprüfung, Buchzeiten mit `waitForSelector` messen, Testfall „Atlas schließen und wiederöffnen“, Zähler der Modellanfragen auslesen. Die „N Momente“ im Personenbuch durch eine ungezählte Liste ersetzen (ENT-09). Ein bereinigtes Renderskript beilegen.
3. **Alle 29 Bilder neu aufnehmen** (Renderskript in `arbeitsstand/werkzeuge/render.cjs`) und die Bildunterschriften 05/09 anpassen.
4. **Erneut prüfen** (kleiner Prüflauf über die geänderten Stellen), dann 9.6 auf „abgeschlossen“ setzen und den Hinweis „Zwischenstand“ entfernen.

## Quellen des Berichts

`arbeitsstand/` enthält die Bausteine, aus denen der Bericht zusammengesetzt wird: `bericht_teil0–9.md`, eingesetzte Texte, Erzeugerskripte und die Rohbefunde der Prüfungen als JSON. Die Pfade darin sind durch `<arbeitsordner>` ersetzt. Zum Fortsetzen: den Ordner als Arbeitsordner nehmen, `P2`/`OUT` in den Skripten anpassen, dann `gen_register.py`, `gen_28.py`, `gen_fortsetzung.py` und `assemble.py` ausführen.

Die Engine .289 ist der Commit `9bef629d` des Zweigs `experiment/287-architecture-simplification`. Sie wurde nur gelesen und als schreibgeschützter Arbeitsbaum ausgecheckt. Der Zweig selbst ist unverändert.

## Befunde der Schlussprüfung ({ges})

Kennung: T = Technik, V = Visionen, P = Prototypen, R = Register, K = Konsistenz. „Art“ ist die Einstufung des Prüfers.
{tabelle}
"""
open(OUT + 'ARBEITSSTAND_FORTSETZUNG.md', 'w').write(fort)
print('ok', ges, erledigt, teil)
