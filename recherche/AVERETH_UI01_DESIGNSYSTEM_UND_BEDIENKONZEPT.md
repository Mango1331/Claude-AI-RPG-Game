# UI-01 – Designsystem, Spieloberfläche und mechanische Bedienflächen (29.11.2026)

Produktbasis: .270 ([5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c)), Entwicklungsbranch und Remote-HEADs vor Arbeitsbeginn geprüft.

Grundlage: [ST-UI/HUD-Analyse mit GPT-Gegenreview §7/§8](ST_UI_HUD_REISEN_ANALYSE_20261129.md), Design-Kanon, `docs/HUD_STYLE.md`.

**Stand 29.11.2026:** Die Designentscheidungen sind getroffen (§14). Layout B entfällt. Maßgeblich für das erste Paket ist [UI-1 – Entscheidung und Abnahmeplan](AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md).

**Einordnung:** Dieser Bericht und der Prototyp sind die gestalterische Grundlage (D2) und ein historischer Beleg, kein aktiver Umsetzungsplan. Aktive Planung für alle UI-Pakete ist der [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) mit D1–D11. Überholt sind hier insbesondere Layout B (§4), die Paketreihenfolge (§12, §13) und der Chip „Keine mechanische Änderung“ der Zugkarte (§6).

**Rahmen der Arbeit:**
- Gearbeitet wurde in einer lokalen, isolierten Kopie von .270. Es gab keinen Remote-Branch, keine neue Version und keine Produktänderung.
- Das persönliche ST-Profil wurde nicht berührt, es gab keine Modellaufrufe.
- Alle Screenshots stammen aus dem echten SillyTavern 1.19.0 (isolierte Sandbox, Mock-Provider, **0 Provider-Aufrufe**). Die Spielstände sind archivierte Modellserien-Chats von main (`testrun_10b`).
- Die Hintergründe sind selbst prozedural erzeugte Testbilder.

**Kennzeichnung im Bericht:**

| Marke | Bedeutung |
|---|---|
| **[Produkt]** | heute in .270 vorhanden |
| **[Prototyp]** | im lokalen Prototyp funktionsfähig umgesetzt und im Host gezeigt |
| **[Entwurf]** | nur gestaltet oder beschrieben |
| **[später]** | spätere Implementierung |
| **[offen]** | Mechanik noch nicht entschieden |

## Kurzfassung

1. **Ein Designsystem für alle Flächen** [Prototyp]:
   - dunkle, ruhige Panels, Bronze- und Goldakzente, Serifen nur für Titel;
   - Balken für HP, MP, STA und XP;
   - Karten, Tags, Badges, Chips, Tabs und Fokuszustände;
   - keine Webfonts, kein CDN.
   - Bestehende Klassen (HUD, Kampf, Gildenbrett, Systempanel) werden umgefärbt, ohne ihre Mechanik zu ändern.
2. **Eine zentrale Aktionsfläche über der Eingabe** [Prototyp]:
   - Statusleiste und eine Tab-Reihe (Wege & Ziele, Aufträge, Anwesende, Inventar, Party, Handel, Rasten, Charakter); **immer nur ein Panel offen**;
   - Rasten, Party und Handel sind als Panes eingehängt, ihre Logik ist unverändert;
   - im Kampf hat das Kampfpanel Vorrang.
3. **Wege & Ziele mit typisierter Reiseauswahl** [Prototyp, gezielt getestet]:
   - Eine rein lesende Zielquelle aus Ortsbuch, Katalog, Ausgängen, Abschnittsregel, Reise- und Auftragszielen.
   - Ein Klick erzeugt einen Entwurf; erst „Aktion senden“ spielt.
   - `#go`, die typisierte Auswahl und geplanter Freitext ergeben **dieselben Ereignisse und denselben PULSE-Ausgang**. Bei der Auswahl entfällt der Planner-Aufruf (7/7 Gegenproben).
4. **Zugkarte „Was hat sich geändert?“** [Prototyp]: aus beiden Records jeder Antwort abgeleitet (Ort, Zeit, HP/MP/STA, XP, Münzen, Gegenstände, Aufträge, Anwesende), mit Details und ohne Speicherung.
5. **Hintergrund je Ort** [Prototyp]:
   - eigene Ebene über ST-`#bg1`; ST-Einstellungen oder Chat-Metadaten werden nicht geschrieben;
   - die Chat-Sperre wird respektiert;
   - Nachtfassung;
   - eine helle Kontrastprobe bleibt lesbar.
6. **Abnahme:**
   - Node-Suite 3702/3702 und 7/7 neue Tests;
   - historisches Replay 0 offen, modernes Replay 0 geändert;
   - 0 Provider-Aufrufe in allen Screenshot-Läufen.
   - **ST 1.19.1 (UI-0) mit unverändertem .270:** `native_world` 31/31, echter Browser-Revisions-Smoke 313/313.
7. **Empfehlung:** **Layout A** als Grundlage; Layout B als optionales Seitenpanel für breite Bildschirme. Umsetzen in kleinen Paketen, zuerst Designsystem plus UI-1 (Wege & Ziele) (§13).

## 1. Bestandsaufnahme (AP1)

| Fläche | Inhalt | Aktuelle Bedienung | Mechanischer Pfad | Planner nötig? | Gestaltungsproblem | Verbesserung |
|---|---|---|---|---|---|---|
| Charakter-HUD (Antwort) | Stufe, Ränge, HP/MP/STA/XP, Werte, Kampfwerte, Skills (aufklappbar), Passive, Ausrüstung, Mitgeführtes, Münzen, Aufträge, Effekte | aufklappen | Anzeige | – | Monospace-Textzeilen; Kernwerte erst nach Aufklappen | Statusleiste + Charakterblatt [Prototyp] |
| Welt-HUD (Antwort) | Zeit, Ort, Gefahr, Population, Wetter, Dungeon-Ebene/-Zyklus, Ausgänge (nur Dungeon), Anwesende, Am Boden, Kampf, Aufträge, Ziele, Fristen, Hinweise, Journal | aufklappen; „Take…“ legt Freitext an | Anzeige / Freitext | Take: ja | lange Zeilenliste; Anwesende als Fließtext | Anwesende-Pane [Prototyp]; Take typisieren [später] |
| Kampf-HUD + Composer | Runde, Zieltabelle (HP, Band, Deckung, Wahrnehmung), Reihenfolge, Skills mit Reichweite/Kosten, Haupt-/Nebenaktion, Richtung, Flucht, Ausweichen, Kapitulation, Verhandlung, Chip, Modus | Ziel/Skill wählen → Entwurf → senden | `action_input` attack/skill/phase/move… | nein (Rollenspiel), ja (gemischt) | Monospace, schwarz-weiße Buttons, Auswahl schwer erkennbar | Restyle mit klarer Auswahlmarkierung [Prototyp] |
| Gildenbrett | Karten: Titel, Rang, Level, Belohnung, Ziel, Details | „Annehmen“ (sendet sofort, wenn das Eingabefeld leer ist) | `quest.accept` | nein | brauchbar, aber ohne Zustände | Questkarten-Stil [Prototyp]; Zustände im Aufträge-Pane |
| Aufträge | nur Zeile im HUD, `#quests` | Freitext | quest.turn_in/abandon (Freitext) | ja | keine Fläche | Aufträge-Pane mit Status, „Zum Ziel“, Abgabe vorbereiten [Prototyp] |
| Inventar & Ausrüstung | Text im Charakter-HUD, `#bag` | Freitext, `#equip` | use (Kampf), equip nativ | teils | keine eigene Fläche, keine Kategorien | Inventar-Pane nach Kategorien, „Benutzen“ [Prototyp] |
| Anwesende & Ziele | Welt-HUD-Zeile; Kampfziele | Zielwahl im Kampf | – | – | keine Karten | Personenkarten, nur bekanntes Wissen [Prototyp] |
| Party | HUD-Zeile; Panel: einladen, Taktik, warten/folgen, entfernen, auflösen | Buttons senden `#party …` direkt | `#party` (+ ggf. `party_decision`) | teils (NPC-Entscheidung) | **Fehler: unbenannte Anwesende als „null“** | Pane, Fehler im Prototyp behoben |
| Handel | Gegenpartei, Waren/Gebote, Mengen, Guthaben, Bestätigen/Verhandeln/Freitext | Auswahl → Entwurf/Bestätigung | `trade.ask`/`trade.accept` | nein (Rollenspiel) | Standard-Eingaben, dicht; Gefährte vor Händler vorausgewählt | Pane + Restyle [Prototyp]; Reihenfolge [später] |
| Rasten | 30/60/120 min, eigene Dauer | Button sendet `#rest` direkt | `#rest` | nein | – | Pane [Prototyp]; „bis Morgen“ [später] |
| Bekannte Wege | ≤ 8 besuchte Orte derselben Stadt; im Dungeon letzter Raum | Button sendet `#go` direkt | `#go` → GO-Handler | nein | viel zu eng | Wege & Ziele [Prototyp] |
| Zugpanel/Systemmeldungen | UNDERSTOOD, ENGINE REFUSED, NOT ARRIVED | Anzeige | – | – | Monospace-Box, Technikersprache | Zugkarte [Prototyp]; Restyle [Prototyp] |
| Debug/Audit | `#audit`, Einstellungsstatus | Befehl | – | – | – | „Details“ der Zugkarte [Prototyp] |
| Charaktererstellung | Klassen-/Skillwahl über Textschritte | Freitext | creation | – | reiner Text | Auswahlkarten [später] |
| Status/Einstellungen | Statuszeile „Bereit“, ST-Erweiterungspanel | – | – | – | unauffällig | klein unter den Tabs [Prototyp] |

**Einordnung:**
1. **Vorhanden und gut:** Kampfauswahl, Handel, Gildenbrett, Revisionsschutz der Auswahl.
2. **Vorhanden, aber schwach dargestellt:**
   - Charakter- und Welt-HUD als Monospace-Text;
   - Bekannte Wege;
   - Party;
   - Systempanel.
3. **Engineaktionen ohne Bedienfläche:**
   - Abgabe, Aufgabe und Lesen des Bretts (`quest.turn_in`, `quest.abandon`, `board.read`);
   - `take`, `drop`, `give`, `equip`;
   - `development`/`passive`/`offer accept|decline`;
   - Reise jenseits der Stadt.
4. **Neu zu bauen:** Charaktererstellung als Karten, Dungeon-Karte als Grafik.

**Doppelte oder unpassende Anzeigen:**
- Die Party-Zeile steht unter jeder Antwort und zugleich im Panel.
- Außerhalb des Kampfes erscheinen „Gegenstände“ im Kampfcomposer; im Prototyp liegen sie im Inventar-Pane.
- Bei feindlichen Anwesenden erscheinen Angriffsbuttons außerhalb des Kampfes (Bestand). Sie gehören künftig in einen Bereich „Kampf beginnen“.

**Vorhanden, aber nicht gut sichtbar:**
- XP-Fortschritt;
- Orte vom Hörensagen (`#journal`);
- Dungeonübersicht (`#map`);
- Auftragsnachweise und Abgabebereitschaft;
- freie Attributpunkte (im Prototyp hervorgehoben);
- Reiseziel nach einer Unterbrechung.

## 2. Bewertung der bisherigen Oberfläche

Die .270-Oberfläche ist funktional dicht, wirkt aber wie eine Konsole:
- Monospace-Zeilen und Systemkästen;
- schwarze Buttons mit weißem Rand;
- mehrere offene Aufklappbereiche untereinander, ohne Hierarchie.

Die wichtigsten Werte (HP/MP, Ort, Zeit) stehen erst im aufgeklappten HUD der letzten Antwort.

Vergleichsbilder (links .270, rechts Prototyp Layout A):

| .270 | Prototyp A |
|---|---|
| ![.270 Stadt](ui01_design/screens/base270/s01_stadt.jpg) | ![A Stadt](ui01_design/screens/protoA/s01_stadt.jpg) |
| ![.270 Kampf](ui01_design/screens/base270/s07_kampf.jpg) | ![A Kampf](ui01_design/screens/protoA/s07_kampf.jpg) |

## 3. Designsystem (AP2) [Prototyp]

| Bereich | Festlegung |
|---|---|
| Farben (Tokens) | `--av-ink #ece4d4`, `--av-ink-dim`, `--av-ink-faint`; Panels `--av-panel/-2/-3` (warmes Fast-Schwarz, 94–96 % deckend); Linien `--av-line` (Gold 20 %), `--av-line-strong` (48 %); Akzente `--av-gold #d4ae68`, `--av-gold-hi`, `--av-bronze`, `--av-leather`; Ressourcen `--av-hp/mp/sta/xp`; Zustände `--av-good/bad/warn/info` |
| Typografie | Text in der ST-Schrift; Titel und Namen in Serifen aus dem System (`Cinzel`, falls lokal vorhanden, sonst Palatino/Book Antiqua/Georgia); Zahlen tabellarisch (`--av-num`); keine Webfonts |
| Flächen und Rahmen | Radius 8/5 px; 1 px Linie, aktive Elemente goldene Linie + innerer Schein; Schatten nur bei schwebenden Panels |
| Buttons | Leder-/Bronzeverlauf; Hover goldene Kante; `aria-pressed="true"` deutlich (Goldkante, innerer Schein, fett); deaktiviert 45 % deckend; Fokus doppelter Ring (dunkel + Gold) |
| Tabs | pillenförmig, transparent; aktiv Gold mit Zähler; ab < 760 px nur Symbole |
| Karten | Reiseoptionen, Aufträge, Personen: gleiche Karte, Titel, Untertitel (2 Zeilen, dann gekürzt), Tags |
| Tags/Badges | „besucht“, „gehört“ (gestrichelt), „Auftrag/Ziel“ (Gold), „Dungeon“ (rot); Status-Badges „aktiv/bereit“ |
| Chips | Auswahl-Chip „Gewählt: …“ mit Goldrahmen; Änderungen der Zugkarte als Chips nach Ton (gut/schlecht/Gold/Warnung/Ort/gedämpft) |
| Balken | HP/MP/STA/XP mit Zahl und Maximalwert, Rolle `meter` mit Wertattributen |
| Bewegung | 140-ms-Einblenden des offenen Panels; `prefers-reduced-motion` schaltet ab |
| Hintergrund | eigene Ebene, abgedunkelt durch radiale Vignette; die Panels bleiben deckend |

Konflikte mit dem Host-Theme werden vermieden: Selektoren hängen an `#avereth-action-composer.av-ui`, `#avereth-side` oder `#chat .mes_text [class*=…]`, damit auch das `custom-`-Präfix von ST erfasst ist.

Kontrast, Fokus und schmale Breite sind geprüft:
- helle Kontrastprobe ![hell](ui01_design/screens/protoA/s15_hell.jpg)
- 820 px ![schmal](ui01_design/screens/protoA/s14_schmal.jpg)

## 4. Layoutvarianten (AP3/AP7, AP11)

**Variante A – kompakt integriert** [Prototyp]:
- Statusleiste mit vier Balken, Ort, Zeit und Münzen direkt über der Eingabe;
- darunter eine Tab-Reihe, darunter höchstens ein offenes Panel (max. 46 % Höhe);
- die Narration bleibt Mittelpunkt;
- das Charakterblatt öffnet sich über den Namen oder ✦.

**Variante B – erweitert** [Prototyp]:
- zusätzlich ein Seitenpanel rechts neben dem Chat mit Status, Attributen, Ausrüstung und Fähigkeiten, nur ab 1240 px Breite;
- die Statusleiste unten entfällt dann;
- schmaler fällt B automatisch auf A zurück.

| Situation | .270 | A | B |
|---|---|---|---|
| Stadt | ![](ui01_design/screens/base270/s01_stadt.jpg) | ![](ui01_design/screens/protoA/s01_stadt.jpg) | ![](ui01_design/screens/protoB/s01_stadt.jpg) |
| Gildenbrett | ![](ui01_design/screens/base270/s02_gildenbrett.jpg) | ![](ui01_design/screens/protoA/s02_gildenbrett.jpg) | ![](ui01_design/screens/protoB/s02_gildenbrett.jpg) |
| Reisepanel offen | ![](ui01_design/screens/base270/s03_reisepanel.jpg) | ![](ui01_design/screens/protoA/s03_reisepanel.jpg) | ![](ui01_design/screens/protoB/s03_reisepanel.jpg) |
| Ziel gewählt + Begleittext | ![](ui01_design/screens/base270/s04_reiseziel.jpg) | ![](ui01_design/screens/protoA/s04_reiseziel.jpg) | ![](ui01_design/screens/protoB/s04_reiseziel.jpg) |
| Reiseunterbrechung durch PULSE (Halt .270) | ![](ui01_design/screens/base270/s05_pulse_halt.jpg) | ![](ui01_design/screens/protoA/s05b_pulse_halt_wege.jpg) | ![](ui01_design/screens/protoB/s05b_pulse_halt_wege.jpg) |
| Dungeon | ![](ui01_design/screens/base270/s06_dungeon.jpg) | ![](ui01_design/screens/protoA/s06b_dungeon_wege.jpg) | ![](ui01_design/screens/protoB/s06b_dungeon_wege.jpg) |
| Kampf mit Ziel- und Skillwahl | ![](ui01_design/screens/base270/s07_kampf.jpg) | ![](ui01_design/screens/protoA/s07_kampf.jpg) | ![](ui01_design/screens/protoB/s07_kampf.jpg) |
| Handel | ![](ui01_design/screens/base270/s08_handel.jpg) | ![](ui01_design/screens/protoA/s08_handel.jpg) | ![](ui01_design/screens/protoB/s08_handel.jpg) |
| Party | ![](ui01_design/screens/base270/s09_party.jpg) | ![](ui01_design/screens/protoA/s09_party.jpg) | ![](ui01_design/screens/protoB/s09_party.jpg) |
| Charakter | ![](ui01_design/screens/base270/s10_charakter.jpg) | ![](ui01_design/screens/protoA/s10_charakter.jpg) | ![](ui01_design/screens/protoB/s10_charakter.jpg) |
| Inventar | – | ![](ui01_design/screens/protoA/s11_inventar.jpg) | ![](ui01_design/screens/protoB/s11_inventar.jpg) |
| Aufträge | – | ![](ui01_design/screens/protoA/s12_auftraege.jpg) | ![](ui01_design/screens/protoB/s12_auftraege.jpg) |
| Anwesende | – | ![](ui01_design/screens/protoA/s13_anwesende.jpg) | ![](ui01_design/screens/protoB/s13_anwesende.jpg) |

Alle Einzelbilder liegen unter [`ui01_design/screens/`](ui01_design/screens/). Je Lauf protokolliert `run.json` die Aufnahmen, 0 Provider-Aufrufe und die Laufzeit der Zugkarte.

**Vergleich und Präferenz:**
- **Ich bevorzuge A als Grundlage.** A hält alles Handlungsrelevante an einer Stelle direkt bei der Eingabe, verdrängt die Narration nicht dauerhaft und funktioniert auf jeder Breite.
- **B** wirkt auf breiten Monitoren mehr wie ein Spiel und zeigt Attribute ohne Klick. Es nutzt den sonst leeren Rand neben dem ST-Chat, doppelt aber Information und braucht ≥ 1240 px.
- **Vorschlag:** A als Standard, B als Einstellung „Seitenpanel auf breiten Bildschirmen“.
- Das Hauptmenü mit wenigen Tabs ist der Aneinanderreihung unabhängiger Aufklappbereiche (.270) klar überlegen: ein offenes Panel, Zähler auf den Tabs, deaktivierte Tabs mit Zustand.

**Sichtbare Restpunkte:**
- In B brechen die Tab-Beschriftungen im Kampf um.
- Bei langen Ortsnamen kürzt die Statuszeile die Metazeile.
- Angriffsbuttons außerhalb des Kampfes stehen noch unter dem Panel (Bestand).

## 5. Wege & Ziele: typisierte Reiseauswahl (AP5) [Prototyp]

**Zielquelle** `src/v4/travel_options.js`, rein lesend:
- Quellen:
  - Ortsbuch (`knownPlace`: widerlegte Berichte ausgeschlossen);
  - `catalogPlaces`-Quellen ohne Anzeigebeschränkung;
  - `routePlaces`;
  - `exitsFrom` (nie versteckte Ausgänge);
  - `sectionStep` („weiter/hinab“ unerkundet, nie vorab erzeugte IDs; versiegelt = deaktiviert mit Grund);
  - `journeyReady`;
  - `scene.approaching`/`approaching_at`;
  - aktive Auftrags- und Intentziele;
  - Siedlungen und nahe Dungeons des Reichs;
  - Orte vom Hörensagen.
- Schichten bleiben getrennt: existent → bekannt → angezeigt → erreichbar und zugänglich (der GO-Handler entscheidet beim Senden).
- Gruppen: Unterwegs, Hier, Ausgänge, Weiter weg. Die ersten 6 je Gruppe sind sichtbar, der Rest unter „Weitere Ziele“; ab 10 Zielen gibt es eine Suche. Die Mechanik ist nicht auf die sichtbaren begrenzt.
- **Kein Teleport:** In einem Dungeon jenseits des Tors gibt es nur bekannte Ausgänge, „Zum Ausgang“ und den nächsten Abschnitt; Räume erscheinen nie als Fernziel.
- **Dungeon von außen:** „Zum Tor: X“ (GO mit `gateFirst`, endet am Tor).
- **Am Tor:** separat „Eintreten“ (Torprüfung und Gebühr über den vorhandenen Pfad). Eine Reise ist nie Zustimmung zum Eintritt.

**Typisierte Auswahl:**
- Sie heißt `{kind:'go', move:'go'|'continue', to, gate, enter, stealth, label}` im bestehenden `action_input`.
- Bei der Prüfung muss sie einer aktuellen Option entsprechen und wird auf denselben GO bzw. `journey.continue` abgesenkt, den Planner oder `#go` geben.
- `#go <id>` prüft gegen dieselbe Menge, nicht mehr nur gegen besuchte Stadtorte.
- Ein Klick erzeugt einen Chip „Gewählt: Reise: …“; Standard ist „Text ist nur Rollenspiel“, umschaltbar auf den gemischten Modus.
- Option „leise gehen“ (bestehende Schleichart).
- Party wird angezeigt: folgt oder wartet. Keine Zustimmung durch Klick.

**PULSE-Neutralität und Gegenproben** (`tests/ui01/travel_ui01.test.js`, archivierte Zustände):

| Prüfung | Ergebnis |
|---|---|
| Optionen ändern Zustand, RNG, Uhr oder Zähler nicht | bestanden (8 Zustände) |
| nie: widerlegter Bericht, versteckter Weg, Raum eines anderen Dungeons; drinnen nur Ausgänge; im Kampf gesperrt | bestanden |
| jede aktive Option ist eine gültige Auswahl und senkt auf ihren eigenen Befehl ab | bestanden |
| Stadt (Gildenhalle): `#go` = Auswahl mit Rollenspieltext = geplanter Freitext; gleiche Ereignisse, gleicher PULSE-Wurf; Planner nur beim Freitext | bestanden |
| Reisehalt nach PULSE (Weiter nach Alderwatch, Wegelagerer gebunden): gleiche Ereignisse, PULSE „held“ in allen drei | bestanden |
| Dungeon von außen („Zum Tor“) = Freitext „I walk to the gate of …“ = `#go` | bestanden |
| veraltete Auswahl (Welt hat sich geändert): nichts gespielt, kein Aufruf | bestanden |

Unterschiede gibt es nur im Eingabezitat (`quote`). Abbruch, Öffnen und Vorschau erzeugen nachweislich nichts: Die Screenshot-Läufe mit Auswahl und Entfernen zeigen 0 Provider-Aufrufe und keine Ereignisse.

## 6. Zugkarte (AP6) [Prototyp]

`src/ui01/turncard.js` vergleicht den gefalteten Zustand **vor der Spielereingabe** mit dem **nach der Antwort**, also beide Records gemeinsam.
- **Inhalt:** Ort, Zeit, HP/MP/STA, XP, Stufe, Münzen, Gegenstände, Ausrüstungswechsel, Aufträge (angeboten, angenommen, abgabebereit, abgeschlossen), neue Fähigkeit, gekommen und gegangen.
- **Gekennzeichnet:** nicht ausgeführte Aktion (mit Grund), Weltabgleich läuft, Ankunft nicht bestätigt, inaktive Revision.
- **Details:** Technische Ablehnungen stehen nur unter „Details (n)“.
- **Darstellung:** wird in die gerenderten Nachrichten eingefügt (die letzten 12 Antworten), nicht gespeichert, ohne Modellaufruf.
- **Laufzeit** im Host: 6–128 ms je Neuaufbau bei 15–111 Nachrichten (gemessen über `run.json`). Für das Produkt braucht es einen inkrementellen Fold-Cache.

## 7. Hintergrund (AP8) [Prototyp]

`src/ui01/background.js` wählt aus dem bestätigten aktiven Zustand den ersten vorhandenen Bildnamen:
1. eigenes Bild des Orts oder eines Elternorts (Einstellung `backgroundMap`; generierte IDs mit Kampagnenkennung);
2. Dungeon spezifisch (Tor/Innen getrennt), dann allgemein;
3. Gildenhalle;
4. unterwegs (`avereth_road`) bzw. Wildnis;
5. Innenraum, Straße, Dorf oder Stadt nach Ortsart und Siedlungsgröße;
6. Standard.

Jede Stufe erst `_night` (nachts), dann tagsüber.

**Verhalten:**
- nur exakte Dateinamen (`jpg`, `png`, `webp`);
- eigene Ebene, keine ST-Einstellung, keine Chat-Metadaten;
- Chat-Sperre (`custom_background`) blendet die Ebene aus;
- fehlende Datei bedeutet nächster Kandidat oder keine Änderung;
- aktualisiert bei Chatwechsel, Rendern, Swipe, Edit und Generationsende;
- **nie** beim Auswählen eines Reiseziels.

**Bilder:** Die Startliste mit 12 Namen ist in der [ST-UI-Analyse §5a](ST_UI_HUD_REISEN_ANALYSE_20261129.md) festgehalten. Testbilder erzeugt `ui01_design/tools/make_bg.py`. Private Bilder bleiben lokal.

**Offen** [offen]:
- Funktionsorte wie Taverne oder Laden haben heute keinen Tag. Sie bräuchten ein Engine-Tag statt Namensraten.
- Vorrang „manuelles Elternbild“ vor „Dungeon-Tor“ ist abzustimmen.

## 8. Weitere typisierbare Engineaktionen (AP9) [Entwurf]

| Aktion | Typ | Begründung / vorhandener Pfad |
|---|---|---|
| Questabgabe | B | `quest.turn_in`; nur in der Halle bei engine-bereitem Auftrag; Konditional bei Ankunft |
| Questaufgabe | B | `quest.abandon`; Bestätigungsdialog |
| Brett lesen | A | `board.read` in der Halle |
| Gegenstand aufnehmen (Boden) | A | `take` mit Objekt-ID statt „Take…“-Freitext |
| Ausrüsten | A | `#equip`/`equip` |
| Benutzen | A | Auswahl `use` (vorhanden) |
| Geben | B | `give` → Konditional `hand_over`; Empfänger anwesend, Annahme durch die Erzählung |
| Ablegen | A | `drop` |
| Verkaufen | B | Handelspanel (Gebot, Bestätigung) |
| bekannte Tür öffnen / Hindernis überwinden | C | Blocker sind bekannt, ein typisierter Befehl fehlt; Freitextentwurf |
| nach Arbeit fragen | C | sozial; Freitextentwurf, Brett per A |
| Händler ansprechen | B | `trade.ask` |
| NPC einladen | B | `#party invite` → `party_decision` (NPC-Autonomie bleibt) |
| Folgen/Warten/Taktik | A/B | `#party wait/follow` A; Taktik B (Anfrage) |
| Rast bis Morgen / Tagesanbruch | A | `#rest <Minuten bis 6:00>` aus der Engine-Uhr |
| Skill Stone verwenden | B | `use` mit `stoneActivation` (Auswahl/Bestätigung) |
| Manual lesen/studieren | B | vorhandene Lernregeln; Zeitbedarf bestätigen |
| Lehrer ansprechen | C | sozial |
| Entwicklungsentscheidungen | A | `development`/`passive`/`offer` `accept`/`decline`, wenn ein Angebot offen ist |

## 9. SillyTavern-Kompatibilität (AP10)

**Benötigt und genutzt:**
- Extension-Lifecycle und Events: `CHAT_CHANGED`, `*_MESSAGE_RENDERED`, `MESSAGE_UPDATED/SWIPED/DELETED/EDITED`, `GENERATION_*`;
- DOM-Einbettung im Composer (`#send_form`);
- der bestehende Pfad aus `display_text` und HUD-Record;
- Chat-Metadaten nur lesend (Hintergrundsperre).

**Nicht benötigt:**
- MessageFormatter: kein Wechsel auf Verdacht; die Zugkarte wird nach dem Rendern eingesetzt.
- Popup-API: der Prototyp nutzt Chip und Senden-Zeile; ein Dialog für Gebühr oder Aufgabe ist [später].
- Quick Replies, Function Calling, Tracker.

**UI-0, ST 1.19.1** mit **unverändertem .270** in eigener Sandbox (geklont `82b64a45`, `npm ci`), Mock-Provider:
- `isolated.mjs --mode native_world`: **31/31**;
- `continuity_revision_smoke.mjs` (nativer Browser-Swipe, Edit, Save, Wiederherstellung): **313/313**.

Die Pinnung wurde dafür nur in einer temporären Kopie umgestellt. Die übrigen Smokes auf 1.19.1 wurden nicht gefahren.

## 10. Technische und gestalterische Abnahme (AP12)

**Funktion:**
- Kampf, Wirtschaft, Orts-/Reiseautorität, NPC-Zustimmung, PULSE-Balance und Progression sind unverändert. Belege: Diff, Suite 3702/3702, historisches Replay 0 offen, modernes Replay 0 geändert, 7/7 Gegenproben.
- Es gibt keine zusätzliche Pflicht-Modellanfrage; bei der Reiseauswahl fällt eine weg.
- Keine ungewählte Bewegung, keine Ausführung durch Vorschau, keine Doppelbuchung (veraltete Auswahl abgelehnt).

**Eingabe und Speicherung:**
- Auswahl, Entfernen, Chatwechsel und Neuaufbau sind im Host durchlaufen.
- Die Revisionsbindung der Auswahl (`base_revision`, gespeicherte Bindung am Spielerzug) ist die vorhandene. Edit, Swipe, Regenerate und Reload des Produkts sind durch den 313/313-Smoke abgedeckt, allerdings für .270, nicht für den Prototyp.

**Gestaltung:** in allen 17 Szenen geprüft, Mängel in §4 aufgeführt.

**Nicht abgenommen** (gegenüber dem Abnahmeentwurf UI-1 in der [ST-UI-Analyse §8](ST_UI_HUD_REISEN_ANALYSE_20261129.md)):
- Ein Revisions-Smoke mit dem Prototyp, also typisierte Reiseauswahl über Swipe oder Edit im Browser.
- `hud_free` mit Zusatzhandlung und Konditional am Ziel.
- Torgebühr und geschlossene Passage, Party mit wartenden und folgenden Gefährten, Stealth, Rückweg und Abstecher, mehrere Städte. Die Zielquelle bietet diese Fälle an, die Gegenproben decken sie aber noch nicht ab.
- Tastaturbedienung aller Panes im Browser; Fokusringe sind vorhanden.
- Mobile Darstellung unter 760 px.

## 11. Technische Risiken

- **Fold-Kosten von Zugkarte und Panels:** Jeder Neuaufbau faltet den Chat mehrfach. Für lange Kampagnen braucht es einen gemeinsamen Zustandscache.
- **CSS-Konflikte mit ST-Themes:** Spezifität über IDs ist gewählt. Prüfen mit hellen ST-Themes.
- **Ältere Records mit gespeichertem HUD-Markup:** Das Restyle greift über Klassen. Ältere Monospace-Teile bleiben, wo Markup fehlt.
- **Eine `#go`-Erweiterung auf alle Zielorte** erlaubt Reisen ohne Planner zu mehr Orten. Der GO-Handler prüft weiterhin alles. Bewusst zu entscheiden: auch für reine Systembefehle?
- **Hintergründe:** Fehlendes Funktions-Tag (Taverne/Laden). Große Bilder kosten Ladezeit; nur exakte Dateien.

## 12. Aufwand und Abhängigkeiten

| Paket | Inhalt | Aufwand | Abhängigkeiten |
|---|---|---|---|
| UI-D | Designsystem-CSS, Restyle bestehender Flächen, Party-„null“-Fix | klein | keine |
| UI-1 | Wege & Ziele, typisierter GO, `#go` auf gemeinsame Menge, Tests | mittel | UI-D |
| UI-H | Statusleiste, Tab-Hub mit einem offenen Panel | mittel | UI-D |
| UI-2 | Zugkarte mit Fold-Cache | mittel | Zustandscache |
| UI-3 | Aufträge-, Inventar- und Anwesende-Panes mit Typ-A/B-Aktionen | je klein–mittel | UI-H |
| UI-4 | Hintergrund je Ort | klein | Bildpaket (privat) |
| UI-0 | ST 1.19.1 | erledigt für .270 (§9) | – |

## 13. Empfohlene Reihenfolge

1. UI-1: Wege & Ziele mit typisiertem GO. Das ist der größte spielerische Nutzen bei geringem Risiko; die Tests liegen bereit.
   - GPT empfiehlt (§8.5 der ST-UI-Analyse), in UI-1 kein HUD-Gesamtredesign vorzunehmen und die bestehenden Bestätigungsbuttons unverändert zu lassen. Der Prototyp hält sich an Letzteres.
   - Ich schlage vor, nur die Bauteile des Designsystems mitzunehmen, die das neue Panel braucht (Tokens, Karten, Tags, Chip). Das Restyle der übrigen Flächen (UI-D) folgt als eigenes, rein optisches Paket direkt danach. UI-D und UI-1 gemeinsam zu bauen ist ebenfalls möglich [offen].
2. UI-H: Statusleiste und Tab-Hub (Layout A).
3. UI-4: Hintergrund (sobald Bilder da sind).
4. UI-2: Zugkarte mit Cache.
5. UI-3: Aufträge, Inventar, Anwesende in kleinen Schritten.
6. Später: Layout B als Option, Dungeon-Karte, Charaktererstellung als Karten.

## 14. Entscheidungen (getroffen am 29.11.2026)

Der Nutzer hat entschieden, GPT stimmt zu. Gegenreview der GPT-Diffbefunde und Abnahmeplan: [UI-1 – Entscheidung und Abnahmeplan](AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md).

1. Nur Layout A. Layout B entfällt aus der aktiven Planung, die Bilder bleiben als Archiv.
2. Bronze-/Gold-Farbwelt und Designsystem wie gezeigt.
3. Sofortaktion oder Entwurf nach Art der Handlung, keine pauschalen zusätzlichen Bestätigungen.
4. `#go` für alle zulässigen bekannten Ziel-IDs.
5. Zugkarte nur bei tatsächlichen Änderungen oder wichtigen Hinweisen.
6. Automatische Hintergrundbilder mit manuellem Vorrang.
7. Erstes Produktpaket: UI-1 (Wege & Ziele) mit den dafür nötigen Designbausteinen und User20 R1 („Kampf beginnen“). Tab-Hub, Statusleiste und vollständiges Restyle sind eigene Folgepakete.

## 15. Prototyp-Diff und Anleitung

- Diff gegen .270: [`ui01_design/prototype_ui01_gegen_5ae062b9.diff`](ui01_design/prototype_ui01_gegen_5ae062b9.diff). 11 Dateien, +965/−5: neu `src/ui01/{hub,turncard,background}.js`, `src/v4/travel_options.js`, `tests/ui01/travel_ui01.test.js`; Eingriffe in `index.js`, `action_composer.js`, `action_input.js`, `runtime.js` (#go), `ui_party.js`, `style.css`.
- Die Testfixture `tests/ui01/scenarios.json.gz` ist nicht im Diff (Binärdatei). Sie wird erzeugt mit `ui01_design/tools/prep_scenarios.mjs` und `make_test_fixture.py`.
- Werkzeuge in [`ui01_design/tools/`](ui01_design/tools/):
  - `prep_scenarios.mjs` (Spielstände aus Archiv-Chats);
  - `ui01_screens.mjs` (Screenshots im echten ST mit Mock);
  - `make_bg.py` (Testhintergründe);
  - `probe_travel.mjs` (Zielmenge je Zustand);
  - `make_test_fixture.py`.

```bash
git worktree add --detach /tmp/ui01 5ae062b93819102ac056a87f4a4e15c6f1f6749c
git -C /tmp/ui01 apply "$PWD/recherche/ui01_design/prototype_ui01_gegen_5ae062b9.diff"
node recherche/ui01_design/tools/prep_scenarios.mjs /tmp/ui01/avereth-engine testrun_10b /tmp/ui01scen
python3 -I recherche/ui01_design/tools/make_test_fixture.py /tmp/ui01scen /tmp/ui01/avereth-engine/tests/ui01/scenarios.json.gz
(cd /tmp/ui01/avereth-engine && node --test tests/ui01/travel_ui01.test.js)
python3 -I recherche/ui01_design/tools/make_bg.py /tmp/ui01bg
AVERETH_ST_DIR=<SillyTavern 1.19.0> node recherche/ui01_design/tools/ui01_screens.mjs --engine /tmp/ui01/avereth-engine --scenarios /tmp/ui01scen --out /tmp/ui01shots --layout a --bg /tmp/ui01bg
```

Das Layout schaltet die Erweiterungseinstellung `uiLayout: 'a'|'b'`. Zugkarte und Hintergrund lassen sich über `turnCards: false` und `sceneBackground: false` abschalten.

Die endgültige Designentscheidung treffen Nutzer, GPT und Claude gemeinsam anhand der Bilder.
