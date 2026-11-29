# UI-Masterplan – gesammelte Entscheidungsvorlage für Nutzer und GPT (29.11.2026)

> **Entschieden am 29.11.2026.** Der Nutzer hat F1–F12 mit dem Implementierungsauftrag E0–E10 entschieden, überwiegend nach den Empfehlungen unten. Verbindlicher Wortlaut einschließlich der Präzisierungen zu F2, F4, F6 und F7 und der GPT-Präzisierungen GPR1–GPR5: [Masterplan §3a](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md#3a-implementierungsauftrag-vom-29112026-f1f12-und-gpt-präzisierungen-gpr1gpr5). Diese Vorlage bleibt als Beleg der Optionen unverändert.

Gehört zum [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md). D1–D11 sind beschlossen und stehen hier nicht mehr zur Wahl. Aufgeführt sind nur Fragen, deren Antwort Spielgefühl, Mechanik oder den Zuschnitt einer Etappe ändert. Technische Einzelheiten innerhalb der beschlossenen Grenzen sind im Masterplan festgelegt.

**Für die Etappe 1 (UI-1 mit R1/R3) ist nur F1 von Belang, und F1 blockiert sie nicht:** Die Empfehlung ist der unveränderte Bestand. Alle anderen Fragen betreffen spätere Etappen.

| # | Frage | Empfehlung | betrifft |
|---|---|---|---|
| F1 | PULSE auf dem kombinierten Rückweg aus dem Dungeon | bestehende Regel belassen, im nächsten Spieltest beobachten | E1 (ohne Änderung) |
| F2 | Verwaltungsaktionen ohne Erzählung; typisiertes Aufnehmen | ja, für reine Verwaltung; Aufnehmen freier Bodenobjekte typisiert | E7, E8 |
| F3 | Kampfbedienung im Layout A | bleibt in der letzten Kampfnachricht | E3 |
| F4 | HUD-Zeilen und Party-Zeile unter den Antworten | vorerst bleiben, ältere gedämpft; Party-Kurzstatus in die Statusleiste | E2, E3 |
| F5 | Standardmodus und Sendeart neuer typisierter Aktionen | „Text ist nur Rollenspiel“ als Standard; Sendeart nach Katalog | E6–E8 |
| F6 | Detailtiefe der Zugkarte | Ergebnis im Klartext, Zahlen unter „Details“ | E4 |
| F7 | Hintergründe: Vorrang, Ortsfunktionen, Abend, Zuordnung | Kette wie unten; vorhandene Handelsort-Erkennung nutzen | E5 |
| F8 | Dungeonkarte: Form und Anmerkungen | schematische Kette je Ebene mit bekannten Anmerkungen | E9 |
| F9 | NPC-Karten: Umfang des gezeigten Wissens | Stand von `#npc` und HUD, nichts darüber hinaus | E10 |
| F10 | Charaktererstellung über Auswahlkarten | später und optional | E11 |
| F11 | Zielgeräte | Desktop und schmale Fenster ab 760 px; Mobil nicht optimiert | E2, E3 |
| F12 | SillyTavern 1.19.1 im persönlichen Profil | nach E0 umstellen | E0 |

---

## F1 – PULSE auf dem kombinierten Rückweg (spielmechanisch)

**Befund.** Eine Reise, die im Inneren eines Living Dungeons beginnt, öffnet kein PULSE-Fenster (`pulse.js:425`, Grund `dungeon_leg`). Die Offline-Probe auf .270 bestätigt das für eine einzelne GO von `l1_s4` zur Gildenhalle (`rolled: false`). Wer dagegen „Zum Ausgang“ wählt und am Tor neu aufbricht, reist mit dem normalen Reisefenster. Das gilt heute schon für Freitext (User20 M49). D10 macht den fensterlosen Weg per Knopf bequem erreichbar.

| Option | Wirkung im Spiel | Aufwand |
|---|---|---|
| **a) Bestand belassen** | Der Heimweg in einem Zug ist ereignislos, der Weg in zwei Zügen nicht. Spieler werden den Knopf bevorzugen; Heimwege nach einem Dungeon werden ruhiger als andere Reisen. | keiner |
| b) Überlandteil erhält das Reisefenster | Heimwege sind so ereignisreich wie jede Reise; ein offenes Fenster hält dann draußen an (.181/.270). Ändert eine PULSE-Regel aus Paket A und Replay-Fingerprints. | klein im Code, aber Kanon- und Balanceentscheidung |

**Empfehlung: a)** für E1, weil D10 die bestehende Prüfung ausdrücklich beibehält und E1 schon D9 als Kanonänderung trägt. Im nächsten persönlichen Test zählen, wie oft der kombinierte Rückweg genutzt wird, und b) zusammen mit PULSE Paket D entscheiden.

## F2 – Verwaltungsaktionen ohne Erzählung; typisiertes Aufnehmen (spielmechanisch nah)

**Befund.** `#equip` und `#rest` laufen heute als Systemaktion: derselbe Handler, aber keine Erzählung und kein Weltabgleich, solange kein PULSE-Fenster aufgeht (`native_actions.js`). Ein typisierter Zug spart dagegen nur den Planner (User20, Median: Planner 6 s, Narration 27 s, Extraktion 24 s). Für Inventarverwaltung ist das der größte Zeithebel des ganzen UI-Ausbaus.

Der Kanon (§9) hält seit .161 fest, dass TAKE im normalen Planner-/Enginepfad bleibt. Ein typisiertes Aufnehmen ist deshalb ein neuer Bedienweg und braucht eine ausdrückliche Freigabe.

| Option | Wirkung | Aufwand |
|---|---|---|
| a) Alles Neue als erzählter typisierter Zug | einheitlich und stimmungsvoll, aber rund 50 s Wartezeit für jedes Aufheben, Ablegen oder Trinken | klein |
| **b) Reine Verwaltung als Systemaktion** | sofortiges Ergebnis im Systempanel. Systemaktionen: Ausrüsten (Bestand), Ablegen von Ausrüstung, Aufnehmen freier Bodenobjekte, Fallenlassen, Heilmittel und Nahrung außerhalb des Kampfes, Attributpunkte (Bestand). Erzählt bleiben: Geben, alles mit Hüter oder NPC, Skill Stones, Lernen, Hindernisse, Abgabe, Annahme, Handel. Lernen bleibt ein typisierter Zug, weil nur dieser Pfad den Abschluss eines Lernziels gewährt (`withGrowth`, `runtime.js:568`, `:591`). Wer die Erzählung möchte, schreibt wie bisher Freitext. | klein bis mittel (Tabelle in `native_actions.js`, keine neuen Handler) |
| c) Je Aktion ein Schalter „mit Erzählung“ | volle Wahl, mehr Bedienelemente und doppelte Testmatrix | mittel |

Mechanische Folgen von b): keine andere Buchung. Systemaktionen sind keine erzählenden Züge und würfeln kein PULSE (wie `#equip` heute); Rast und Lernen behalten ihr Pausenfenster.

**Empfehlung: b)**, und Aufnehmen freier Bodenobjekte typisiert freigeben. Objekte mit Hüter, verschlossene Behälter und Händlerware bleiben beim Freitextentwurf.

## F3 – Kampfbedienung im Layout A

**Befund.** Im Kampf sitzt die Steuerung in der letzten Kampfnachricht im Chat (Ziel- und Fähigkeitsknöpfe im Kampf-HUD, darunter Nebenaktion, Chip und Senden; Bild [s07](ui01_design/screens/protoA/s07_kampf.jpg)). Der Hub darunter zeigt nur „Kampf läuft“ und sperrt Reise, Rast, Handel und Aufträge.

| Option | Wirkung | Aufwand |
|---|---|---|
| **a) Steuerung bleibt in der Kampfnachricht** | bewährte, am besten getestete Fläche bleibt unverändert; Kampfbereich und Hub liegen direkt übereinander. Im Kampf öffnet der Hub von sich aus kein Panel; lesbar bleiben Anwesende, Inventar, Party und Charakter. | klein |
| b) Kampf als Vorrang-Panel im Aktionsbereich | eine einzige Aktionsfläche an fester Stelle; das Kampf-HUD in der Nachricht wird reine Anzeige. Verlangt, die Ziel- und Fähigkeitswahl zu verlegen, und berührt alle Kampf-Smokes. | mittel bis groß, höheres Regressionsrisiko |

**Empfehlung: a)** in E3. b) erst erwägen, wenn der persönliche Test von Meilenstein M2 zeigt, dass die Kampfbedienung im Chat stört.

## F4 – HUD-Zeilen und Party-Zeile unter den Antworten

**Befund.** Unter jeder Antwort stehen zwei zugeklappte HUD-Zeilen (Charakter, Welt) und die Party-Zeile. Das Markup ist mit der Antwort gespeichert und zeigt den Stand von damals. Die Statusleiste (E3) zeigt den aktuellen Stand dauerhaft, die Panels die Einzelheiten. Für einige Weltzeilen (Gefahr, Population, Wetter, Hinweise, Spuren, Journal) gibt es bis E10 noch kein Panel.

| Option | Wirkung | Aufwand |
|---|---|---|
| **a) Zeilen bleiben; ältere gedämpft und als „Stand: Tag, Uhrzeit“ erkennbar** | nichts geht verloren; die letzte Antwort doppelt die Statusleiste in einer Zeile | klein |
| b) Bei der letzten Antwort ausblenden, ältere gedämpft zeigen | weniger Doppelung, mehr Platz für die Erzählung; setzt voraus, dass jede HUD-Zeile ein Panel hat | klein, aber erst nach E10 vollständig |
| c) Einstellung „immer / nur ältere / nie“ | überlässt es dem Spieler | klein |

Dazu: Die Statusleiste zeigt, sobald es eine Party gibt, je Begleiter Name und HP als kleine Marke. Die Party-Zeile unter den Antworten bleibt als Verlauf.

**Empfehlung: a)** bis einschließlich M3, danach c) mit Standard „nur ältere“.

## F5 – Standardmodus und Sendeart neuer typisierter Aktionen

**Befund.** Beschlossen ist „Text ist nur Rollenspiel“ als Standard der Reiseauswahl; Kampf und Handel behalten die gespeicherte Nutzerpräferenz. Für die Auswahltypen aus UI-3 ist der Standard offen. Die vorgeschlagene Sendeart je Aktion (sofort, Entwurf, Bestätigung) steht im [Aktionskatalog §3](AVERETH_UI3_AKTIONSKATALOG.md#3-katalog).

**Empfehlung, gesammelt zu bestätigen:**
1. Alle neuen Auswahltypen außerhalb des Kampfes starten mit „Text ist nur Rollenspiel“ (kein Planner-Aufruf). Der gemischte Modus bleibt je Auswahl umschaltbar.
2. Sendeart nach Katalog. Kurzfassung: *sofort* für Brett lesen, Abgabe in der Halle, Ausrüsten, Rast; *Entwurf* für Reise, Kampfeinstieg, Aufnehmen, Fallenlassen; *Bestätigung* für Auftrag aufgeben, Geben, Zahlungen, Attributpunkte, Skill Stone, Entwicklungsangebote.
3. Vorbereitete Freitextentwürfe („Ansprechen“, „Abgabe vorbereiten“) sind englisch und frei änderbar, weil der Spieler englisch schreibt und die Erzählung englisch ist. Beschriftungen der Oberfläche bleiben deutsch.

Wirkung: weniger Planner-Aufrufe und keine zusätzlichen Klicks für Alltägliches; ein zweiter Schritt nur, wo Besitz, Geld oder eine endgültige Charakterentscheidung betroffen ist (Kanon §1).

## F6 – Detailtiefe der Zugkarte

| Option | Wirkung | Aufwand |
|---|---|---|
| **a) Ergebnis im Klartext, Zahlen unter „Details“** | „Falle ausgewichen“, „Reise unterbrochen in …“, „Auftrag nicht abgegeben“; Wurf und Chance nur aufgeklappt | wie geplant |
| b) Proben immer mit Wert und Wurf | mehr Transparenz, mehr Zahlen im Lesefluss | gleich |

**Empfehlung: a).** Es wird nie eine künftige Chance gezeigt, nur ein bereits gebuchter Wurf.

## F7 – Hintergründe

1. **Vorrang.** Vorschlag (erste vorhandene Datei gewinnt; je Stufe zuerst die Tageszeitfassung):
   1. eigenes Bild für genau diesen Ort;
   2. Dungeon nach Lage: am Tor `…_gate`, innen `…_inside`, je erst für diesen Dungeon, dann allgemein. Ein eigenes Bild für die Dungeonwurzel gilt nur am Tor;
   3. eigenes Bild eines übergeordneten Orts (nur außerhalb von Dungeons);
   4. Gildenhalle;
   5. Ortsfunktion (Punkt 2);
   6. unterwegs oder Wildnis;
   7. Ortsart und Siedlungsgröße;
   8. Standard.

   Damit verdeckt ein Elternbild nie den Wechsel zwischen Tor und Innenraum.
2. **Ortsfunktionen (Taverne, Laden, Schmiede).** Ein Engine-Tag gibt es nur für die Gildenhalle. Für die Ladensuche ordnet die Engine die Orte einer Siedlung aber schon einem Gewerbe zu (`knownShops`, `settlement.js:48–58`): Der Ortsname oder die Tätigkeit der dort anzutreffenden Personen passt zu den Gewerbewörtern aus `rules.json` (`inn`, `smith`, `general`, `apothecary`, `arcane`, `leather`, `stables`, `market`, `monster_parts`). Die Zuordnung ist großzügig; das Wort „room“ zählt zum Beispiel zum Gewerbe `inn`.

   | Option | Wirkung | Aufwand |
   |---|---|---|
   | a) nur eigene Zuordnung je Ort | genau, aber Handarbeit für jeden Laden; ohne Zuordnung das allgemeine Innenraumbild | keiner |
   | **b) vorhandene Zuordnung rein kosmetisch nutzen, eigene Zuordnung hat Vorrang** | Taverne, Schmiede, Laden und Markt bekommen ohne Zutun ein passendes Bild. Gelegentlich ein unpassendes Bild, ohne Spielwirkung; zuerst zählt die Tätigkeit der Personen, dann der Ortsname | klein (die Zuordnung als lesende Funktion bereitstellen) |
   | c) neues Engine-Tag | sauberste Daten, aber Änderung an Extraktor-Vertrag und Weltdaten nur für Kosmetik | mittel, nicht empfohlen |
3. **Tageszeit.** Nacht (22–6 Uhr) wie im Prototyp. Zusätzlich optional eine Abendfassung `…_evening` (19–22 Uhr), die ohne Datei auf das Tagesbild fällt. **Empfehlung:** ja, kostet nichts.
4. **Zuordnung eigener Bilder.** **Empfehlung:** Liste „Ort → Dateiname“ in den Erweiterungseinstellungen und im Hub ein Knopf „Bild für diesen Ort“, der die aktuelle Orts-ID einträgt. Gespeichert nur lokal; generierte Orts-IDs zusammen mit der Kampagnenkennung.

## F8 – Dungeonkarte

**Befund.** Ein Living Dungeon ist je Ebene eine lineare Folge von Abschnitten ohne Abzweige und ohne Geometrie. Ein Abschnitt existiert erst mit der bestätigten Ankunft. Die Gesamtlänge einer Ebene kennt die Engine, der Spieler nicht.

| Option | Wirkung | Aufwand |
|---|---|---|
| **a) Schematische Kette je Ebene** | Knoten sind bekannte Abschnitte, Kanten bekannte Wege; Tor, Standort, Abstieg und Rückweg hervorgehoben; ein Stummel „unerkundet“ nur am eigenen Standort, wo die Abschnittsregel einen Schritt kennt. Entspricht genau dem Enginezustand. | mittel |
| b) Räumlich gezeichnete Karte | sieht mehr nach Karte aus, behauptet aber Lage, Abstände und Abzweige, die es in der Engine nicht gibt | mittel bis groß, nicht empfohlen |

**Anmerkungen auf der Karte (alle bereits Spielerwissen):** besucht; zurückgelassene lebende Kreaturen; gefundene Features (entschärfte Falle, bekanntes Hindernis); liegen gelassene Gegenstände; Stand der Ebene wie im HUD („N von ? Bedrohungen“, geräumt); bekanntes Siegel. Nie: verborgene Fallen und Wege, ungetroffene Begegnungen, Gesamtlänge, andere Gruppen.

**Empfehlung: a)** mit allen genannten Anmerkungen; ein Klick auf einen erreichbaren Knoten erzeugt den Reiseentwurf aus E1.

## F9 – NPC-Karten

**Befund.** `#npc` zeigt Bezeichnung, bekannten Namen, anwesend oder tot, Alarics Wissen, offene Absprachen und die letzten gemeinsamen Erinnerungen. Das HUD zeigt zusätzlich Tätigkeit und Wahrnehmung. Im Zustand liegen außerdem Werte, Stufe, Inventar, Haltung zu Alaric, geheime Fakten und Persönlichkeitsanker; die kennt nur der Erzähler.

| Option | Wirkung | Aufwand |
|---|---|---|
| **a) Stand von `#npc` und HUD** | Bezeichnung, Tätigkeit wie im HUD, Wahrnehmung, Partystatus, offene Absprachen und Schulden, letzte gemeinsame Erinnerungen. Kein neues Wissen wird sichtbar. | klein |
| b) zusätzlich Persönlichkeitsanker (Stimme, Art, Interesse) | wirkt wie ein Tracker und zeigt Hilfsdaten des Erzählers | klein, nicht empfohlen |
| c) zusätzlich Haltung oder Beziehung | wäre ein sichtbares Beziehungssystem, das der Kanon ausschließt | nicht empfohlen |

**Empfehlung: a).** Für Partymitglieder gelten die tatsächlichen Werte wie im bestehenden Party-Panel (Kanon, Party D1).

## F10 – Charaktererstellung über Auswahlkarten

Möglich ohne Engineänderung: Karten senden die gewöhnliche Nachricht mit Klassennamen bzw. zwei Fähigkeitsnamen. Nutzen einmal je Kampagne. **Empfehlung:** als optionale Etappe E11 nach Meilenstein M3 einplanen, nicht früher.

## F11 – Zielgeräte

Der Prototyp ist bei 820 px geprüft; unter 760 px zeigen die Tabs nur Symbole. **Empfehlung:** Desktop und schmale Fenster ab 760 px sind Abnahmeziel; darunter funktionsfähig, aber nicht optimiert. Bitte bestätigen, dass auf dem Telefon nicht gespielt wird; sonst kommt ein eigenes Prüfziel für Touch-Bedienung dazu.

## F12 – SillyTavern 1.19.1 im persönlichen Profil

1.19.1 schließt eine Lücke bei `<style>`-Blöcken in Nachrichten. Geprüft sind mit unverändertem .270 der Welt-Smoke (31/31) und der Revisions-Smoke im Browser (313/313). Die übrigen Smokes auf 1.19.1 sind Etappe E0. **Empfehlung:** nach bestandener E0 selbst auf 1.19.1 umstellen; die Engine und die Implementierung ändern das Profil nicht.
