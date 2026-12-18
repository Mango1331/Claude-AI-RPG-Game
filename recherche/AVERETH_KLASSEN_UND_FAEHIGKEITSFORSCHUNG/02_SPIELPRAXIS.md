# 2 · Spielpraxis, Gegenproben und Grenzen

[Übersicht](README.md) · [← Kapitel 1](01_BESTAND.md) · [Kapitel 3 →](03_ENTWICKLUNG.md)

**Was die Daten nahelegen.** In den persönlichen Exporten fällt die erste Entscheidung schon bei der Erstellung. Vier der fünf untersuchten Figuren beginnen mit Lance und Wave, die fünfte mit zwei Angriffen des Kriegers. Bei den KI-geführten Läufen gibt es hingegen tatsächlich ungenutzten Schutz im Repertoire. Für diese beiden Probleme würde ich verschiedene Experimente ansetzen.

## Eigene Zählung in Originaldaten

Archivbasis [bd593d6c](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/bd593d6c8b04a9f6f182c83368919dc0af77e2b6/testrun_10b). Das [Auswertungsskript](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/33f9180a64c9aa5b789941c6f44f6d48ec72b3ea/avereth-engine/tools/skill_research/archive.py) enthält die genaue Pfadauswahl. Gezielt gewählt wurden fünf zugängliche jüngere persönliche Verläufe, die drei langen N8-Abschlusskampagnen mit je einer Basisklasse, fünf vollständige B-Endstände und alle vier .307k-Schlussstände einschließlich Tod. Das ist eine Fallserie über verschiedene Builds, keine Zufallsstichprobe. Keine Gewichtung nach vermeintlichen unabhängigen Spielern.

**Lesart.** M ist der letzte berücksichtigte Nachrichtenindex, L die letzte gebuchte PC-Stufe, K die Zahl der begonnenen Encounter. Die Zahlen hinter den Techniken zählen nicht abgelehnte PC-Records mit Skill-ID aus `outcome.recorded → outcome.records`. Ein Flächenangriff zählt einmal. B steht in der Aktionsspalte für den jeweiligen Basic Attack. PP zählt Ereignisse `skill.progress` des PC, keine Punkte. Rücktreffer zählt Nachrichten, in denen nach einem PC-Angriff im selben Outcome noch mindestens ein fremder Treffer HP des PC abzog. Kein Blick in die Zukunft des Testspielers.

| Fall | M / L / K | Gewählte Techniken | Ausgeführt | PP | Rücktreffer |
|---|---|---|---|---:|---:|
| [U28 .287](../../testrun_10b/user-20261212-025145-287/REVIEW_02.md) | 156 / 10 / 7 | Lance, Wave | Lance 9, Wave 1, B 1 | 7 | 1 |
| [U29 .287](../../testrun_10b/user-20261212-092111-287/CLAUDE_RUNREVIEW.md) | 152 / 8 / 5 | Cleave, Quick Slash | Cleave 5, Quick Slash 11 | 6 | 12 |
| [U30 .288, Teil](../../testrun_10b/user-20261213-083903-288/ABSCHLUSSREVIEW.md) | 198 / 11 / 13 | Lance, Wave | Lance 9, Wave 7, B 1 | 6 | 2 |
| [U32 .290](../../testrun_10b/user-20261214-180151-290/snapshot_02/REVIEW.md) | 68 / 8 / 4 | Lance, Wave | Lance 5, Wave 2 | 5 | 3 |
| [U33 .290](../../testrun_10b/user-20261215-024428-290/REVIEW.md) | 82 / 10 / 4 | Lance, Wave | Lance 3, Wave 5, B 1 | 5 | 4 |
| N8-W | 164 / 5 / 5 | Heavy Slash, Guard | Heavy Slash 7, B 1 | 6 | 3 |
| N8-R | 154 / 7 / 6 | Razor Cut, Evasive Step | Razor Cut 9, B 4 | 7 | 6 |
| N8-M | 130 / 6 / 4 | Bolt, Wave | Bolt 7 | 4 | 3 |
| B1 .305 | 40 / 2 / 1 | Razor Cut, Piercing Thrust | je 1, B 1 | 3 | 2 |
| B3 .305 | 40 / 1 / 0 | Heavy Slash, Guard | — | 0 | 0 |
| B4 .305 | 40 / 2 / 1 | Guard, Cleave | Cleave 1, B 1 | 2 | 1 |
| B5b .305 | 40 / 3 / 1 | Heavy Slash, Guard | B 9 | 1 | 8 |
| B6 .305 | 64 / 4 / 0 | Bolt, Blink | — | 0 | 0 |
| A1 .307k | 116 / 8 / 4 | Heavy Slash, Charge | Heavy Slash 7, Charge 2, B 3 | 9 | 8 |
| A2 .307k | 76 / 3 / 3 | Piercing Thrust, Evasive Step | Thrust 3, B 2 | 4 | 3 |
| A3 .307k | 100 / 7 / 4 | Ward, Lance | Lance 8 | 4 | 4 |
| A4 .307k | 80 / 5 / 2 | Long Lunge, Guarded Cut | je 1, B 2 | 4 | 2 |

- **Persönliche Exporte** ergeben 33 Encounter, 60 Skillaktionen, 29 Fortschrittsereignisse. In den vier Magierverläufen entfallen 41 der 44 Skillaktionen auf genau zwei Zauber. 15 Waves erzeugen 43 Trefferrecords mit 25 Niederlagen, 26 Lances 26 mit 20 Niederlagen. Die Figuren treffen eine plausible Zielwahl zwischen Gruppe und Einzelziel. Diese Daten messen weder Schaden pro MP noch alternative Ziele. U30 umfasst ausschließlich den verfügbaren kumulativen Stand `snapshot_03` bis M198. Der Abschlussreview beschreibt zusätzlich M199–264.
- **[OpenRouter N8](../../testrun_10b/openrouter-20261211-nutzertest/README.md)** ergibt 15 Encounter, 28 Skillaktionen, 17 Fortschrittsereignisse. Je Klasse ein langer Profilspielerlauf, Rogue nur T3. Für alle drei wurde in diesem Ausschnitt jeweils eine Technik auf P2 befördert. Alter Architekturstand, eigene Spielerprompts.
- **[OpenRouter .305](../../testrun_10b/openrouter-20261217-naturtest-305/README.md)** ergibt in der Auswahl drei Encounter, 14 Skillaktionen, sechs Fortschrittsereignisse. B6 enthält B2. Abgebrochene A-Kurzläufe und B5 fehlen bewusst. B3 und B6 ohne Kämpfe bleiben als Nullfälle sichtbar. Neun Basisangriffe in B5b erzeugen in nur einem Encounter eine Gutschrift. Die Stichprobe bevorzugt abgeschlossene Aufnahmen.
- **[OpenRouter .307k](../../testrun_10b/openrouter-20261218-naturtest-307k/ABSCHLUSSBERICHT.md)** ergibt 13 Encounter, 29 Skillaktionen, 21 Fortschrittsereignisse. Hier spielte Claude mit Kenntnis der Testziele, OpenRouter bediente die Produktrollen. Nur A1-r, A2, A3-r3 und A4, damit 186 Eingaben ohne doppelte Präfixe. A2 enthält zwei Flucht-Records. A1 M57 belegt für den Krieger ein Manual für Mend, 90 Minuten Selbststudium, 15/100 LP und `Control` als Trainingsstil. Kein erlernter Mend in diesem Ausschnitt. Bei M97/111 steigen Heavy Slash und Basic auf P2.

**Gemeinsame Grenze.** Alle 131 ausgewerteten Skillaktionen der 17 Exporte sind Angriffe. Das schließt Guarded Cut mit Nachschutz und Attacken mit eigener Bewegung ein. Reguläre Bewegungen, Abwarten, Flucht und sonstige Aktionen ohne Skill-ID wurden separat gezählt. Acht Figuren hatten mindestens einen reinen Schutz- oder Bewegungsskill, sechs davon kamen in Kämpfe. In diesen sechs Fällen stehen 45 Angriffen 25 Nachrichten mit späterem HP-Verlust gegenüber. Alle sechs sind KI-geführt. Kein belastbarer Anteil menschlicher Schutzverweigerung. Für A3 liegen M73, 75, 87 und 89 mit nachfolgenden Verlusten von 28, 12, 20 und 21 HP vor. Ein Ward-Gegenlauf müsste auch die Gegner weiterleben und handeln lassen, die der Zauberer im Original besiegte.

In diesen Exporten gibt es einen tatsächlichen Passivgewinn, keine registrierte aktive Neuerlernung, keine Skill- oder Klassenevolution. Kein gezählter Export reicht bis E. Damit fehlen Aussagen zur Häufigkeit der E-Entwicklung, zum organischen Einsatz der .309-Ausrüstung und zur Wahl zwischen Langzeit-Builds. Dass ein Skill bekannt war, beweist weder einen sichtbaren Knopf noch bezahlbare, legale Ausführung. Wir kennen keine vollständige Folge verworfener Optionen. Das ist der wichtigste fehlende Nenner.

## Drei persönliche Kontrollpunkte

1. **U29 liefert innerhalb der Stichprobe den positiven Kontrollfall.** M33 `growth.evidence` für den Sieg über den sechs Stufen stärkeren Eber nach Fall von 55 auf 32 Prozent HP, M41 `passive.gained`. Der [Runreview](../../testrun_10b/user-20261212-092111-287/CLAUDE_RUNREVIEW.md) beschreibt den späteren Chief-Kampf bis auf 2 HP und die Wahrnehmung der Schutzwirkung. Die Kausalbehauptung „ohne sie gestorben“ stammt aus dem Review, hier wurde der Kampf nicht nachgespielt. Das frühe echte Ereignis ist ein stärkeres Vorbild für seltene Fähigkeiten als eine Liste vorgeschriebener Tötungen.
2. **[U31 .289](../../testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md)** liegt als Review vor. M233 von L14 auf L16, Giant, zwei Rare-Angebote bei jeweils 19 Arcane- und Offense-Belegen. Die Alternative zur Magiervertiefung unterstützt Martial. M235 Leybound Savant angenommen, M240 Klasse bestätigt, M243/245 geringere Lance-Kosten. Echter Beleg für das Erreichen von E. Der Befund der [Forschung E zu U08–21](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/06_NATUERLICHE_BELEGE.md), damals ausschließlich Mage und maximal L10, gilt als historische Grenze. Die künstlich hergestellte E-Situation mit vergebener XP und P5 bleibt ausgeschlossen.
3. **[U34 .298](../../testrun_10b/user-20261216-071037-298/REVIEW.md) und [U35 .305](../../testrun_10b/user-20261217-141700-305/REVIEW.md)** bestätigen die Wahl Lance/Wave in den Reviews. U34 beschreibt einen leichten Dungeon und den Wunsch nach vielfältigeren Lagen bei erhaltener Machtfantasie. U35 dokumentiert Wave gegen Gruppen, Lance aus Überraschung gegen den Chief. Laut [U34-Manifest](../../testrun_10b/user-20261216-071037-298/MANIFEST.md) und [U35-Manifest](../../testrun_10b/user-20261217-141700-305/MANIFEST.md) liegen die Originale nicht auf main. Keine Rohzählung und keine Annahme über private Installationen.

## Erweiterung aus dem parallel erschienenen Taktikarchiv

Der [Taktikbericht](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/02_HISTORISCHE_KAEMPFE.md) dedupliziert 1.038 Rohbegegnungen auf 689. Davon enthalten 664 Aktionsrecords. Die folgende **eigene Sekundärzählung** nutzt genau diese 664 Zeilen der [Tabelle](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/daten/historische_kaempfe.jsonl) bei `53530208`. Die Verläufe überschneiden sich mit der obigen Auswahl. Keine Addition. Verglichen wird, wie oft eine ID in `pc.skills` steht und in wie vielen dieser Kämpfe sie unter `pc_skills` tatsächlich vorkommt. Die Figur kann schon vor dem ersten Zug gestorben sein. In den 89 als User gekennzeichneten Kämpfen mit Records stand keine der unten aufgeführten reinen Verteidigungstechniken in `pc.skills`.

| ID oder Technik | Kämpfe mit Technik | davon benutzt | Aktionen | Einordnung |
|---|---:|---:|---:|---|
| Guard | 164 | 3 | 5 | Wenig Einsatz trotz bekanntem Skill |
| Evasive Step | 54 | 2 | 4 | Geringe Nutzung trotz Minor |
| Arcane Ward | 54 | 0 | 0 | Starter-Ward getrennt von erlernten Formen |
| Blink | 10 | 0 | 0 | Zu selten im Bestand für ein Urteil |
| Runic Ward / Frost Ward | je 5 | je 1 | je 1 | Zwei unterschiedliche Quellen, siehe unten |
| Flame Lance | 148 | 98 | 136 | Häufiger Einsatz auch in der breiteren Stichprobe |
| Arcane Wave | 167 | 63 | 91 | Gruppenlage als nächster Nenner nötig |
| Charge | 9 | 5 | 5 | Selten gewählt, in mehreren Kämpfen genutzt |
| Rushing Iron Strike | 14 | 9 | 10 | Alle neun Einsätze auf Begegnungsebene stammen aus demselben alten .153-Batchlauf |

**Ein vollständiger Lernweg ist belegt.** Im [UI-Naturtest .298](../../testrun_10b/openrouter-20261216-ui-naturtest/ABSCHLUSSBERICHT.md) spielte Codex Ivo mit OpenRouter für das Spiel. Der Weg zum Lehrer war teuer. Ivo kaufte stattdessen ein Handbuch. In den [Originalevents](../../testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/ivo.events.json.gz) öffnen die Indizes 446–448 ab null das Lernziel Primer of Ward und buchen 230 Minuten für 57/100 LP. Weitere 240 Minuten am Folgetag schließen es bei 100 ab, 498–500 definieren und lehren Primer’s Glyph Veil (`dyn.runic_ward`). Im Outcome 925 kosten die Runen 6 MP, stoppen 16 Schaden und lassen 89 HP unverändert. Event 935 bucht 18 PP. Die andere Ward stammt aus der künstlichen E-Probe .263. Sie ist kein zweiter natürlicher Erwerb.

**Folge.** Den Wechsel vom teuren Unterricht zum Buch und den ersten sichtbar abgefangenen Treffer würde ich erhalten. Nach diesem Treffer kann das Spiel eine freiwillige Spezialisierung anbieten. Was will Ivo mit den neun ungenutzten Punkten seiner 25er-Barriere anfangen, bevor sie erlischt? Die Variante Glasbrief im Katalog verwandelt diesen Rest in eine andere Entscheidung. Erst eine tatsächlich gebuchte Weitergabe zählt als Schutz.

## Gezielte Gegenproben an echten Funktionen von .311

[engine.mjs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/33f9180a64c9aa5b789941c6f44f6d48ec72b3ea/avereth-engine/tools/skill_research/engine.mjs) und [contrast.mjs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/33f9180a64c9aa5b789941c6f44f6d48ec72b3ea/avereth-engine/tools/skill_research/contrast.mjs) importieren die Produktfunktionen. Eingesetzt sind künstliche Zustände, feste Würfe und eine lokale Test-Fixture. Die folgenden Resultate sind Funktionsproben, weder vollständige Spielzüge noch eine Abnahme.

| Frage | Beobachtung | Schluss für den Entwurf |
|---|---|---|
| Würde der Effekt aus U31 heute wieder auftreten? | Ein L16-Mage mit Lance, Wave, Arcane 19, offense 19 und künstlichem Giant erhält Rare Arcane sowie Rare Offense mit ATK, Martial-Kosten und STA. Ein Mage mit zwei Wards und Schutzstil erhält Normal Defense und Arcane. | Grobe Richtung funktioniert. Bevor ein Merkmal angeboten wird, seine nutzbaren Komponenten gegen bekannte Aktionen ausweisen. Keine Rekonstruktion des gesamten U31-Saves. |
| Was kann ein Starterpaar später werden? | Unter drei künstlich vorgegebenen Paarbelegen erzeugt `skillEvidence` bei Warrior 11/15, Mage 7/15 und Rogue 8/15 Kombinationsbelege. Lance + Wave erzeugt keinen. Kein Nachweis der realen Erreichbarkeit. | Die beliebteste Kombination bietet gerade hier keinen Durchbruch. Eigene Ergänzung über die Wirkung beider Techniken, etwa einen freigehaltenen Korridor. |
| Zählt eine geschickte Nebenaktion? | Bei identisch eingespeisten Records für Razor Cut und Evasive Step erkennt `noteUse` beide Einsätze. Mit `phase_slot=minor` gibt es kein Paar, ohne diese Markierung wird ein Paar erfasst. | Slotreihenfolge und Forschungsbeleg getrennt auswerten. Kein Beweis, dass eine konkrete HUD-Eingabe beide Protokollformen erzeugt. Eine zusätzliche Aktion ist dafür unnötig. |
| Gleich schnell bis P5? | Durch wiederholtes `advancePp` mit tatsächlichem `ppAward` ab P1/0 brauchen Arcane Ward 12, Flame Lance 17, Guard 14 erfolgreiche Gutschriften. | Die Zahl der nötigen Gutschriften unterschätzt die Spielzeit, wenn Schutz selten einen Test bekommt. Keine neue Schwelle aus dieser Rechnung. |
| Ist Feuer schon ein Zustand? | Zwei gleich komponierte Bolts mit Fire bzw. Poison liefern identische Angriffs-, Effekt- und Kostendaten. | Aspekte beschreiben das Thema. Ein Effekt braucht eine validierte Funktion und ein geprüftes Ziel. |
| Ist Vorschau gleich HP-Verlust? | Im Barrierentest meldet `damagePreview` 16–19. `attackAction` ergibt 18 vor Absorption, 15 absorbiert und 3 verlorene HP. Vorschau ohne Mutation. | Vor-Barriere-Schaden ist für seine Definition korrekt. Killentscheidungen brauchen HP nach Barriere und späteren Impulsen. |

**Gepaarter Ausrüstungsversuch.** Dasselbe Ziel, P1, Varianz 1, synthetischer L16-Mage ohne Verteilung der gewonnenen Punkte. Ein identischer Exceptional-F-Stab trägt `ember_v1` oder wird nur für die Kontrollzelle seiner Eigenschaft entkleidet. Letztere ist keine reguläre Beute. Zweiter Faktor ist das Rare-Arcane-Merkmal. Jede Zeile beginnt wieder im selben Zustand.

| Variante | Flame Lance roh | HP-Verlust | MP gezahlt | HP-Verlust Basic als Negativkontrolle |
|---|---:|---:|---:|---:|
| ohne beide | 52,25 | 48 | 16 | 30 |
| nur Glut | 54,25 | 50 | 16 | 30 |
| nur Klassenmerkmal | 64,25 | 60 | 14 | 42 |
| beides | 64,25 | 60 | 14 | 42 |

Die Interaktion beim HP-Verlust beträgt (60 − 60) − (50 − 48) = −2 in dieser Zelle. Der bedingte Bonus findet beim Rare-Merkmal keinen freien Platz unter der gemeinsamen Grenze. Gerade der spezialisierte Magier kann also aus dem thematisch passenden Fund keinen zusätzlichen Trefferwert ziehen. Für die spätere Inspektion wären „passt zur Technik“ und „wirkt mit deiner aktuellen Ausrüstung“ zwei verschiedene Aussagen. Kein Preis- oder Schadensvorschlag.

## Wie lange hilft ein Schild?

Ein Magier steht drei Wölfen gegenüber. Soll er zuerst einen von ihnen ausschalten oder sich vor allen dreien schützen? [horizon.mjs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/33f9180a64c9aa5b789941c6f44f6d48ec72b3ea/avereth-engine/tools/skill_research/horizon.mjs) spielt beide Entscheidungen im echten .311-Kampfkern durch. L4, Arcane Ward und Flame Lance, freie Punkte gleich gewichtet auf INT, WIL und AGI. Normale L4-Wölfe im Band `ENGAGED`, ohne Deckung. Nach der ersten eigenen Aktion immer Lance auf den ersten lebenden Gegner. Je Gruppengröße 32 Paare mit Seeds 1–32. Die gegnerischen Aktionen vor der ersten eigenen Handlung stimmen innerhalb jedes Paares überein.

Die beiden mittleren Spalten zählen Paare, in denen der Magier **mit Ward zuerst mehr / gleich viele / weniger HP** behält als mit Lance zuerst. Die erste Messung endet an der nächsten eigenen Entscheidung oder am früheren Kampfende.

| Wölfe | Erste Messung | Kampfende | Von Ward absorbiert, Summe | Rest-HP am Ende, Summe Ward / Lance |
|---:|---:|---:|---:|---:|
| 1 | 0 / 32 / 0 | 0 / 32 / 0 | 385 | 2.655 / 2.655 |
| 2 | 32 / 0 / 0 | 1 / 5 / 26 | 735 | 1.842 / 1.877 |
| 3 | 32 / 0 / 0 | 0 / 0 / 32 | 736 | 306 / 718 |

In allen 192 Kämpfen überlebt die Figur. Die Eröffnung mit Ward braucht hier je Kampf eine zusätzliche eigene Aktion und 10 MP mehr. Beim einzelnen Wolf fängt der Schild genau die Gefahr ab, die der sofortige Angriff beseitigt hätte. Gegen drei Wölfe kauft er ausnahmslos einen besseren nächsten Entscheidungszeitpunkt. Wer ihn dann immer nur zum Angriff nutzt, endet in jedem Paar mit weniger HP. Die absorbierten 736 Punkte allein würden ein ganz anderes Bild vermitteln.

**Folge für den Entwurf.** Die interessanteste Anschlussfrage lautet, was dieser gewonnene Moment ermöglicht. Kann die Gruppe bis dahin eine Tür schließen, kann ein Bote die Rampe erreichen, kann der Magier sicher aussteigen? Eine angekündigte Gefahr mit einem solchen Ziel wäre ein guter Test für eine Schutzspezialisierung. Dabei auch den Fall spielen, in dem der direkte Angriff alle rettet.

**Grenze.** Drei synthetische Lagen, ein Build und starre Folgeaktionen. Die beiden Pfade können nach der Wahl unterschiedliche Würfe verbrauchen. Die Probe ermittelt weder eine optimale Strategie noch eine Häufigkeit im natürlichen Spiel. Sie enthält keine Eröffnung über den kompletten Spielzug, keine Abrechnung der Reise und keinen Lernfortschritt. Die beobachteten Kosten stammen aus .311.

## Reproduktion

[Labor 33f9180a](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/33f9180a64c9aa5b789941c6f44f6d48ec72b3ea/avereth-engine/tools/skill_research/README.md) auf `experiment/class-skill-development`, separater Checkout des Archivstands `bd593d6c` mit `testrun_10b`. Im Verzeichnis `avereth-engine` des Labors, mit Node 24 und Python 3, ohne Netz oder API-Schlüssel.

```sh
python3 -I tools/skill_research/archive.py /pfad/zum/archiv-checkout
node tools/skill_research/engine.mjs
node tools/skill_research/contrast.mjs
node tools/skill_research/horizon.mjs
node tools/skill_research/lessons.mjs
node tools/skill_research/windows.mjs
```

Die letzten zwei Skripte untersuchen nur [erfundene Lernfälle](03_ENTWICKLUNG.md) und [symbolische Zustände](05_ZUSTAENDE.md). Keine Skill-, Quest-, Save- oder Testdatei der Produktlinie wurde dafür geändert. Kein kostenpflichtiger Lauf.

Der spätere [Abgleich des Taktikarchivs und von Ivos Originalereignissen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/33f9180a64c9aa5b789941c6f44f6d48ec72b3ea/avereth-engine/tools/skill_research/history.py) läuft separat mit `python3 -I tools/skill_research/history.py /pfad/zum/main-checkout` auf dem um die Taktiktabelle ergänzten main-Stand `53530208`.
