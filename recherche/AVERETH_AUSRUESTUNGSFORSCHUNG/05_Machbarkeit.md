# Wie viele Regeln braucht eine volle Rüstkammer?

Die Analogie zur Questarchitektur liegt in der Arbeitsteilung. In src/v4/quests/index.js setzt eine Familie Ziele und Rahmen zusammen. Die Bausteine und der Kern prüfen und buchen. Ebenso könnten viele Autoren verschiedene Stücke beschreiben, während nur wenige geprüfte Regeln über ihre Wirkung entscheiden. Das ist eine Prüfhypothese. Sie legt weder ein Dateiformat noch eine neue Engine fest.

## Ein Beispiel bis zur sichtbaren Zahl

1. **Was existiert?** Ein bestimmter Fährstein ist bekannt. Ein einmaliges Stück erhält eine eigene Instanz, den Grundtyp Schild, F fine, einen Herkunftsbeleg und genau das Merkmal A01. Der Name „Flutwacht“ löst nichts aus. Das Profil wird bei Entstehung festgehalten.
2. **Wer trägt es?** Nur der aktuelle Träger im gültigen Nebenhandplatz ist Quelle. Besitz im Rucksack, ein Angebot, eine Vorschau und eine bloße Erwähnung zählen nicht. Wechsel über einen validierten Gesamtplan. Das virtuelle Vergleichsbild schreibt keine Ereignisse.
3. **Wann?** Im Kampf, solange ein aktiver Gegner in Kontakt steht. Eine Zustandsabfrage genügt. Es braucht keinen separaten dauerhaften Buff und keinen Textabgleich.
4. **Wie viel?** Aus dem bestehenden Wortschatz stat_bonus, DEF +2, unter gemeinsamer Grenze. Bei 9 von 10 aus anderen Quellen bleibt nur +1. Beim Lösen fällt genau dieser Anteil weg. Die normalen DEF des Schildes bleiben erhalten. Die Oberfläche zeigt den effektiven Gewinn und daneben den noch möglichen.
5. **Wer erzählt?** Bei Relevanz genügt „Flutwacht hielt in der Enge stand“. Die Mechanik hängt nicht davon ab, ob der Erzähler die Lampe, das Holz oder gar nichts erwähnt.

## Das heutige Vokabular reicht weiter als die erste Karte

| Form | ordinary pro Quelle | Gesamtgrenze im Regelfall | Tragweite |
|---|---:|---:|---|
| core_stat_bonus | 2 | 6 je Grundwert | immer, betrifft Folgewerte und Prüfungen |
| stat_bonus | 2 | 10 je Kampfwert | immer oder im Kampf, Sonderfall höheres ständiges offensives Klassenmerkmal beachten |
| max_bonus | 10 | 80 je Vorrat | immer, ändert kein aktuelles Guthaben von sich aus |
| cost_reduction | 5 % | 30 % je passender Technik | immer, MP oder STA und optional vorhandener Disziplin-Tag |
| resist | 5 % | 30 % je Schadenskanal | physisch oder magisch, auch im Kampf |

Grundlage sind content/rules.json passive_design und src/passives.js auf A0 .302. Als Bedingungen bestehen Feindkontakt und höchstens 25–50 % eigene HP mit gewählter ganzzahliger Schwelle. A01–A16 sind auf diese Formen geprüft. A14 wäre trotz einfacher Definition erst nach Prüfung sämtlicher PER-Folgen sinnvoll. Derzeit werden die Formen nicht aus getragenen Merkmalen gelesen. Beim späteren Anschließen auch frühe Rückgaben wie in effectiveStats ohne Passive und Klassenentwicklung prüfen. Eine bloße Erweiterung der Quellenliste wäre keine vollständige Lösung.

**Rechnung.** Grundwerte wie heute separat bilden. Gleichzeitig aktive gleichartige Zuschläge addieren und einmal gemeinsam begrenzen. Im Kampf nur den Rest nach den ständigen Quellen zulassen. Einen individuellen Anteil als Unterschied mit und ohne das Stück berechnen. Bei mehreren geänderten Plätzen den ganzen Plan neu bewerten, keine isolierten Differenzen aufaddieren. Bei einer Obergrenze von 10 können etwa ausgehend von 9 zwei Stücke einzeln je einen Punkt versprechen und zusammen dennoch nur einen beitragen.

**Kosten.** Passende Prozente zuerst zusammenfassen. Die bestehende Kostenfunktion mit Übungsfaktor und einmaliger Rundung verwenden, inklusive ihrer Sonderbehandlung für Meisterschaft. Auf P1 und ohne weitere Modifikatoren ergibt sich 10 × 0,95 = 9,5 → 10, dagegen 16 × 0,95 = 15,2 → 15. Auf der Karte „hier 0 MP“ anzeigen. Den Vorteil nicht durch eigenmächtiges Abrunden erzwingen.

**Vorräte.** Prüfvorschlag bei lebenden Trägern ist, den aktuellen Vorrat beim Erhöhen nicht anzuheben und beim Sinken einmal auf das neue Maximum zu begrenzen. Beispiel 35/40 MP → 35/50 → echte Rast 50/50 → Ablegen 40/40 → Wiederanlegen 40/50. Vor endgültigem Verlust einen Hinweis geben. Beim atomaren Tausch 50/50 → 50/50 kein fiktiver Zwischenstand mit 40. Tod, Handlungsunfähigkeit und eigene Vorbedingungen gesondert schützen. Ausrüsten ist weder Heilung noch eine Rast.

## Wie aus wenigen Regeln viele Funde werden

Schon vier Kampfwerte mit zwei Bonusgrößen und drei geprüften Anlässen (ständig, Kontakt, HP ≤ 40 %) ergeben 24 beschreibbare Formen. Mit nur fünf gezielt gewählten Typen wären das 120 Paarungen vor Prüfung. Das ist eine Obergrenze für Autorenideen, keine Empfehlung zur automatischen Veröffentlichung. Ein Bogen mit Kontaktbonus kann eine Fluchtentscheidung unterstützen, ein Zauberrabatt ohne passenden Zauber kann dagegen funktionslos sein. Pro Motiv einen Spielgrund und einen bewussten Verzicht verlangen. Region, Herkunft, Bild und Name dürfen variieren, ohne als neue Mechanik gezählt zu werden.

Für B/C erst später unterscheiden, ob ein Effekt einen Zustand liest, eine bestätigte Aktion verändert, auf ein Ergebnis reagiert oder selbst eine ausdrücklich gewählte Aktion ist. Ein Eissymbol auf einer Karte ist kein Beweis für einen eigenen Eisschadenskanal. Vor jeder neuen Familie muss geklärt sein, ob ein tatsächlicher gebuchter Treffer, eine volle Aktion oder ein einzelnes Ziel zählt. Ohne diese Information bleibt der Entwurf gesperrt.

## Harte Gegenproben vor einer möglichen Übernahme

| Versuch | Erwartung oder notwendige Entscheidung |
|---|---|
| Zwei Treffer, drei Ziele, ein Wurf | B06 zählt höchstens eine erfolgreiche Hauptaktion. Vorher klären, wie Mehrzielaktionen ausgeschlossen werden. |
| Reaktion heilt, Heilung löst Reaktion aus | Folgewirkungen erzeugen standardmäßig keine weiteren Auslöser. Ursprung und Verbrauch am auslösenden Ereignis festhalten. Pro Stück, Träger und erlaubtem Fenster nur einmal. Kein zusätzlicher eigener Zug. |
| Zwei gleiche Effekte und ein Paar | Werte über die gemeinsame Grenze, eine benannte Sonderaktion höchstens einmal. Paar aus unterschiedlichen Instanzen und passenden Plätzen. Bei Gleichstand feste Reihenfolge nach Phase, Platz und stabiler ID, niemals zufällige Objektiteration. |
| Ablegen, Weitergeben und erneutes Anlegen im selben Kampf | Für einen ersten Versuch keine neuen Wechselrechte. Einmalverbrauch bleibt mit Ereignis und Begegnung verbunden. Weder neuer Träger noch erneutes Anlegen erneuern ihn. |
| Zwei gleichnamige Stücke, geteiltes Los, Rückkauf | Herkunft, Profil, Eigentümer, Preisbindung und Stückzahl erneut prüfen. Kein Austausch durch gleich benannte Ware. Keine automatische Nachlieferung des Einzelstücks. |
| Vorschau im Handel, Bedingung nicht erfüllt, Angebot veraltet | Kein Kauf, keine Zahlung, keinerlei Effekt. Auch bei einer ungültigen Teiländerung keine Teilbuchung am Körper. |
| Gruppe trennt sich, NPC verweigert Hilfe | Keine Übertragung von Ausrüstung oder Aktionen ohne Befugnis. Keine Aura auf abwesende Personen. Belohnung und Eigentum separat prüfen. |
| Laden, Edit, Swipe, Regenerate | Gleiche Ereignisfolge ergibt denselben Stand. Nur die verworfenen Folgen verschwinden. Kein neuer Wurf durch erneute Darstellung. Kampagnen strikt trennen. |

## Grenzen zu den parallelen Arbeiten

**Kampf** entscheidet über Distanz, Reihenfolge, Krit, Block, Ausweichen, Elementzuordnung, Kostenphase, Trefferzahl, Zeitfenster und Aktionsangebote. Insbesondere eine Reaktion auf „ausgewichen“ verlangt einen anderen Beleg als ein verfehlter Angriff. Keine dieser Regeln aus Erzähltext rekonstruieren. **Handel** entscheidet über Angebotsidentität, Bedingung, Bestand, Übergabe, Preis und mögliche Anfertigung. **Quests und Welt** entscheiden über Identität, Sichtbarkeit, Erstsieg, Einmaligkeit und Anspruch. Das Atelier darf diese Bereiche lesen und eine Ausrüstungsänderung vorschlagen. Es erfindet keine Ergebnisse.

Der Planner benötigt höchstens die aktuell zulässigen Aktionen mit knapper Referenz. Der Extractor darf keinen Bonusbetrag aus einer Beschreibung ableiten. Im Narrator-Kontext reichen tatsächlich relevante Änderungen, etwa ein abgelaufener Schutz oder eine neue Option. Eine gewöhnliche Anprobe benötigt keinen Modellaufruf. Kein globaler Effektkatalog im Prompt.

## Evidenz dieser Untersuchung

Eigene Funktionsprobe auf unverändertem A0 im Experimentordner labor/gear, Skript probe.mjs. 59 eindeutige Markt-IDs × sieben Ränge × fünf Qualitäten = 2.065 Profile mit korrekter Kategorie, Qualität und Rang. Der Versuch prüft zusätzlich die Schwertreihen F/E/D und die E-Tragegrenze auf Level 14/15. 16 einfache Definitionen bestanden effectErrors mit ordinary-Budget. Vier unzulässige Beispiele wurden abgelehnt (falscher Geltungsbereich einer Bedingung, Kampfrabatt, +11 Maximum und Eisresistenz). Synthetische persönliche Quellen prüften Kontakt, 40/41 HP bei 100 Maximum, die 30-%-Grenze für Magiewiderstand und die drei P1-Kostenwerte. Keine echte Ausrüstungsquelle oder Kampagne wurde dabei gebucht.

Die HTML-Anprobe ist eine eigenständige Vergleichsrechnung mit ausgelesenen Grundprofilen. Sie berechnet nur den angezeigten Ausschnitt, keine Kampfauflösung. Grundwerte für D–S im Rangvergleich stammen aus der heutigen Marktformel. Die fünf Zukunftsbilder haben absichtlich keine Werte. Weder eine technische Produktabnahme noch ein Beleg für bessere Spielmotivation lässt sich daraus ableiten.
