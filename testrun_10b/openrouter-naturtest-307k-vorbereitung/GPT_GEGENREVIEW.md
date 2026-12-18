# GPT-Gegenreview · Korrekturen G1/G2/G4 und OpenRouter-Vorbereitung · 18.12.2026

**Urteil:** G2 und G4 technisch überzeugend; G1 Grundrichtung richtig, kleine Rangfilterkorrektur vor dem nächsten Naturtest empfohlen. Durchführungsplan grundsätzlich geeignet, aber vorhandenen lokalen Spieleradapter wiederverwenden, Umfang fokussieren und die kostenfreie Probe tatsächlich abschließen. Noch kein Start-GO. Keine neue Modellanfrage, keine Produktänderung durch GPT.

## Referenzen und Prüfgrenze

Remote geprüft: main 869508b7, A0 .307 ddcf289b, [Korrekturbranch f7a32658](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f7a32658a0007510816a1a06bbecfe99e6cc4dbd), Produktcode 400ebc58, Creative Playground 05f8753c. A0 unverändert, Versionsnummer des Kandidaten weiterhin .307. Technische Abnahme, Nutzerfreigabe, Testkandidat und persönliche Installation getrennt.

Quellen: [Korrekturdoku auf dem Kandidaten](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/f7a32658a0007510816a1a06bbecfe99e6cc4dbd/avereth-engine/docs/KORREKTUR_307_G1_G2_G4.md), [Durchführungsplan](DURCHFUEHRUNGSPLAN.md), [Nutzerentscheidungen im .305-Bericht](../openrouter-20261217-naturtest-305/ABSCHLUSSBERICHT.md#10-nutzerentscheidungen-nach-dem-gpt-gegenreview-18122026), [GPT-Gegenreview .305](../openrouter-20261217-naturtest-305/GPT_GEGENREVIEW.md), [Run .298 am 16.12.](../openrouter-20261216-ui-naturtest/README.md).

Selbst geprüft: vollständiger Produktdiff (14 Dateien einschließlich Doku und Tests), betroffene Builder, Gildenfilter/Preisformel, HUD-Aktionspfad und Revisionsnormalisierung sowie neue gezielte Schutzfälle. Plan und beide historischen Runneradapter/Bedienhilfe verglichen. Neue Testausführung nicht notwendig für diesen Gegenreview; die konkreten Testergebnisse/Browserprobe stammen aus Claudes Bericht. Keine neuen Provider-/Kontometadatenabfragen durch GPT; die Live-Route ist vor dem freigegebenen Lauf nochmals wie geplant kostenlos zu prüfen.

## 1. Korrekturreview

### G1 Questbelohnungen · Zustimmung zur Richtung, kleiner Restfehler (GPT-K307-01)

Work-Level = gerundete halbe Gebietsgefahr plus Entfernungsring; zentrale reglerbasierte Formel, Schema ergänzt. Bestehende Auszahlung und Familienlogik bleiben erhalten. Spill House sinkt von 475 Gold/1800 XP auf 135 Gold/600 XP. Kampfaufträge behalten ihr Level. Das respektiert den Nutzerwunsch, dass Lieferung durch gefährliche Gebiete mehr als einfache Arbeit, aber weniger als der entsprechende Kampf bringt. 600 XP weiterhin nennenswert im frühen F-Verlauf; natürliche Progression beobachten, nicht nochmals pauschal nerfen. Die Zahlen des konkreten Seeds stammen aus der Korrekturdoku.

**Relevante statische Regeländerung:** `quests/families/recover.js` liefert alle passenden Suchorte in Reichweite, ohne Rankfilter. Vorher wurde das Level aus `dangerAt` berechnet und `offerWhy` schloss einen F-Ort vom Proven-Brett aus. Jetzt wird `workLevel` immer mindestens auf die Untergrenze des ausgewählten Rangs gehoben. Ein gefahrloser Bergungsort mit rechnerischer Rohstufe 1 kann so zum Proven-Auftrag L15 werden, statt wegen fehlender E-Eignung ausgeschlossen zu sein. Bei scope .3 ergibt die Preisbandformel für L15 380 Gold; vor der Ranguntergrenze wäre es in F 45 Gold. Das ist eine aus dem Code abgeleitete Gegenprobe, keine behauptete Live-Brettauswahl. Der neue Test prüft lediglich, dass jedes angebotene Level im Rangband liegt – durch die Clamp immer erfüllt –, nicht die fachliche Eignung des Gebiets bzw. Auftrags.

**Kleine Korrektur:** tatsächliche Rang-/Aufgabeneignung vor dem Clamping sicherstellen (bei recover/reach insbesondere das bisherige Standort-/Auftragskriterium erhalten oder angemessen ersetzen); echte E-Feldaufträge sollen weiterhin einen E-Auftragslevel bekommen. Nicht jeden beliebigen niedrigen Suchauftrag automatisch hochstufen. Ein gezielter F/E-Gegenfall am selben Gebiet reicht. Kein neuer Fachplan oder XP-System. Das Mindestlevel selbst muss nicht pauschal weg; es darf nicht als Zulassung ungeeigneter Aufgaben dienen.

### G2 Nahkampfeinstieg · GO im Gegenreview

Die Ursache wurde richtig behoben: `availableActions` bietet die vorhandene Bewegungsaktion bei angreifbaren, nichtfeindlich markierten Zielen an; Composer und Bühne führen über bestehende Enginevalidierung zu Schritt+Angriff bzw. nur Annäherung. Spieler wählt ausdrücklich; kein stiller Angriff oder Reichweitenbonus. Die dokumentierte ST-Probe bildet den Originalfall mit Luchs auf MEDIUM nach, Phase [move,attack] verändert MEDIUM zu SHORT und bucht ehrlich attack_not_made; kein eigener GPT-Browserlauf.

Kleine Nichtblocker: die Unterscheidung `both/only` wird aus dem vom Composer selbst erzeugten Hinweistext abgeleitet. Technisch sauberer wäre die vorhandene strukturierte Preview `approach_only` direkt zurückzugeben statt den eigenen UI-Text zu durchsuchen; wenn dies ohne weiteren Umbau möglich ist, mitnehmen, ansonsten nicht den Run aufhalten. Der Test „a person in town“ benutzt tatsächlich dieselbe lynx()-Fixture und prüft keinen Stadt-NPC; die tatsächliche Zieleingrenzung über attackTargetHere ist im Code erhalten. Nicht als geprüfte separate Stadt-Situation ausgeben; kein Anlass für einen neuen Browserlauf.

### G4 Revisionsstempel · GO im Gegenreview

Nur Zeit-/Abrechnungsdiagnostik lokaler Kämpfe und Gruppenaufrufe wird normalisiert. Semantisches Round-/Event-/Aktionspayload und Kommentartext bleiben bestehen. Die gezielten Tests bilden gleiche Runde mit anderen Zeiten und anschließende HUD-Buchung ab und prüfen unterschiedliche Kommentartexte/Gründe als unterschiedliche Revision. Das passt zum Originalbefund P5, ohne pauschale Save-Migration oder Lockerung der Zustandsprüfung. Tatsächlicher Live-Runner-Resume nach einer Kampfrunde steht noch aus; im nächsten Naturtest gezielt früh in einer Kampagne belegen.

### Testumfang / sonstige Befunde

Claudes konkrete Red/Green-Prüfungen und einmalige Browserprobe sind sachgerecht. Abschließendes test:quick OK mit zwei registrierten Altfehlern; der frühere Lauf musste wegen vergessenem Schemaeintrag einmal korrigiert werden. Kein test:release, keine Altbatch-Portierung, keine Wiederholung aller Archive. Keine weiteren Pflichttests in diesem Gegenreview. G3 (Handel) ausdrücklich nur beobachten, G5/G6 keine neue Forschung; richtig. Die Korrekturen sind noch nicht in A0.

## 2. OpenRouter-Durchführungsplan

### GPT-OR307-01 · Vorhandenen Spieleradapter verwenden, keine Neuerfindung

Claude als eigener Spieler, OpenRouter ausschließlich Produktrollen, ist exakt Nutzerentscheidung. Sichtbasierte Entscheidungen, kurze Ich-Sätze, gebundene UI-Aktionen, 0 USD Spielerrolle, getrennte Bedenkzeit und Produkttiming: Zustimmung.

**Aber:** Der Plan beschreibt einen neuen externen Spieleradapter. Bereits der [Run .298 vom 16.12.](../openrouter-20261216-ui-naturtest/README.md) verwendete Codex selbst als Spieler mit 0 bezahlten Spielerantworten. `werkzeuge/adapter.patch` hat die direkte lokale Mailbox, `werkzeuge/ui.py` übermittelt explizite einzelne **oder zusammengehörige Klickfolgen** anhand sichtbarer Labels/Keys, kontrolliert Eindeutigkeit/Verfügbarkeit pro Schritt und zeichnet jeden einzelnen Klick auf. Die player-Rolle ist dabei ein lokaler Datensatz. Bei 146 Eingaben waren 478 Entscheidungen nötig; ohne Mehrfachklickhilfe auf 250 Eingaben hochgerechnet ist eine lange Toolschleife plausibel.

**Empfehlung:** Nicht das vollständige alte Patch blind auf .307 anwenden. Die vorhandene lokale Spielersteuerung und Klickfolgenhilfe gezielt in den bewährten .305-Adapter übernehmen; dessen globale Reservierung, Providerverhalten, Quoten-/Abschlussregeln und neuere Replayanforderungen behalten. Claude gibt zusammengehörige eindeutige UI-Schritte (z. B. Atlas öffnen → Ziel wählen → bestätigen) in einem Werkzeugaufruf vor, sofern die Beschriftung jeweils feststeht; bei Änderung/Mehrdeutigkeit sofort stoppen. Keine autonome Auswahl, keine Engine-Bypässe und kein bezahltes Ersatzmodell. Alte und neue Adapter nur soweit erforderlich zusammenführen, keine neue Runnerarchitektur.

Der hier angekündigte externe Weg ist noch eine Planung. Vor bezahltem Start realer 0-USD-Stub-Pilot mit externem Spieler, vollständigem Abschluss-Reload und verify, einschließlich Beleg dass keinerlei player HTTP/Reservierungen stattfinden und offene Reservierungen korrekt bleiben. Kleine Probe genügt. Die Entscheidung bleibt ausdrücklich Claude, nicht ein autonomer GLM-Spieler. Commit, genutzter Adapter und aktuelle Preis-/Providerroute festhalten.

### GPT-OR307-02 · Umfang auf tatsächlichen Mehrwert konzentrieren

Phase A mit 3 × 50 echten Spieleingaben, ungefähr 100–120 Nachrichten pro Klasse, erfüllt den früheren Nutzerwunsch. Ziel mindestens 60 % HUD passend; Handel noch konsequenter über UI; echte neue Korrespondenz primär natürlich. Die exakten Prozentwerte sind Zielgrößen, kein künstlicher HUD-/Text-Quota-Zwang. TOD ist regulär; früh gestorbene Klasse bei noch fehlender sinnvoller Abdeckung neu beginnen, ohne bereits gespielte Eingaben zu löschen.

Die sechs vorgesehenen Phase-B-Einzelkampagnen (96 zusätzliche Eingaben) duplicieren teilweise die A-Ziele. G2 hat bereits eine gezielte Browserprobe, G1 einen gezielten Unit-Kontrast; beides natürlich im A-Spiel beobachten. G4 möglichst einmal früh nach einem echten lokalen Kampf in einer A-Kampagne fortsetzen, statt lange Browserpräfixe und separate B4-Kampagne zu erzeugen. Einen Stufenaufstieg in A nutzen, kein obligatorisches B6. Nach A kurze Deckungsbilanz: nur tatsächlich fehlende wichtige Situationen nachholen, vor allem mechanischer Kauf/Verkauf/Dienstleistung und ein Dungeonabschluss bzw. geordneter Rückzug. Erwartungswert eher 150–190/200 Eingaben als fest 246; wenn echte Abdeckung schon erreicht, früher Schluss. 3 USD bleiben Hartgrenze, nicht Ziel.

Der Plan schätzt 4–6 Stunden und ca. 1000 Einzelentscheidungen. Die Runtime, nicht das Budget, ist der Engpass. Mit expliziten UI-Klickfolgen, höchstens zwei Browsern und bedarfsweiser Phase B reduzieren. Vorschlag: nach ca. 2 Stunden Zwischenstand, nach ca. 3–4 Stunden sinnvoll beenden oder Zustimmung zur Verlängerung einholen, anstatt automatisch die sechs Phasen zu erzwingen. Zeitrahmen ist Empfehlung, keine Nutzerentscheidung. Keine neue Testmatrix.

### GPT-OR307-03 · Konfiguration, Kosten und Messung

- Gleicher Modellstand/Route `z-ai/glm-5.3-flash`, Wafer/us, low und bekannte Limits sind für Vergleichbarkeit sinnvoll. Preisgrenze/Fallback aus und Proxy (keine Schlüssel in Artefakten), kostenlose erneute Metadatenprüfung vor Freigabe/Start. Das erhöhte Reasoning am 17.12. beobachten, keine spontane Modell-/Limitänderung.
- Erwartete 0,35–0,60 USD für 250 Eingaben plausibel aus .305 (0,84/496 ≈ 0,00169 USD), für kürzeren Run entsprechend geringer, kein Versprechen. 3 USD Hardcap mit Reservierung von Worst-Case-Kosten (bis 2,95); Nullkosten lokale Spielerrolle nicht in Providerledger buchen, im Archiv als lokaler Schritt kennzeichnen. Ledger & Providerbelege einschließlich offener Reservierungen/retries. Geschätzte Testspieler-Tokens sind keine Provider-Tokens und für Kostennachweis unnötig.
- Produktzeit bis gesicherter Zustand ist gut, aber vom Nutzer explizit gewünschte Größe ist **Sendung → nächste freigegebene Eingabe**. Wenn im Runner einfach erfassbar, diesen Zeitpunkt und Beginn sichtbarer Streamingantwort zusätzlich notieren. Keine neue Messarchitektur; separate Runner-/Spieler-/Animationszeiten beibehalten. Questbrett/Generierung als kurze gesonderte lokale Zeitbeobachtung falls ohnehin vorhanden. Keine Kosten unterhalb des Caps als alleiniges Laufziel.
- Bei echtem UI-Buchungsfehler keine Sprachsonderfälle suchen: Originalbeleg sichern, Fehler klassifizieren und nach Möglichkeit weiter natürlich spielen. Keine Handelsneuentwicklung während des eingefrorenen Tests. Ausstieg bei unbedienbarem Zustand oder Schutzfehler, nicht allein extract.failed. Persönliches Featherless-Spiel ist nicht identisch mit Provider Wafer.

## 3. Empfehlung zur Entscheidung

Nach kleiner G1-Rangkriterienkorrektur und tatsächlicher kostenfreier Probe den **genau gepinnten Korrekturkandidaten** testen, ohne vorher A0 zu mergen. Die kreative UI-Integration läuft unabhängig weiter. Neue Produktänderung während des Runs ausgeschlossen. G2/G4 keine weiteren Korrekturrunden nötig; keine breite Suite zur Vorbereitung erneut starten. Für den bezahlten Lauf ausdrückliche Nutzerfreigabe einholen; der derzeitige Plan ist noch kein Start-GO.

Keine automatische persönliche Installation oder Referenzabnahme. Nach Run Review und Integration des dann abgenommenen Stands mit eigener Versionsnummer.
