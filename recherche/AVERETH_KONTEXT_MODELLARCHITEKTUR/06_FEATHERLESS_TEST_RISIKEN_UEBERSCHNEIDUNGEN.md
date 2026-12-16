# 06 · Featherless-Probe, Risiken, offene Entscheidungen, Überschneidungen

## 1. Empfohlene Prüfungen im eigenen Spiel (manuell, kein Benchmark)

Der Featherless-Chat-Tarif erlaubt keine automatisierten Messungen. Die folgenden Punkte sind für normales,
persönliches Spiel gedacht – in einem Test-Profil, nicht auf persönlichen Spielständen.

**M-1 · Kommt `low` wirklich an? (vor allem anderen)**
GLM-5.3-Flash rechnet bei jedem Wert außer `low`/`high` mit maximalem Reasoning. Für die Quelle `custom` sendet ST
das Preset-Reasoning nicht mit; maßgeblich sind die zusätzlichen Body-Parameter der Verbindung
(`custom_include_body`).
1. In der ST-Verbindung prüfen, dass die zusätzlichen Body-Parameter `reasoning_effort: low` enthalten.
2. In der ST-Serverkonsole bei je einem Narrator-, Planner- und Extractor-Aufruf nachsehen, dass der Wert im Body
   steht.
3. Alternativ im Experimentbranch je Rolle Reasoning `low` setzen; Avereth schreibt den Wert dann in jede Anfrage.
Ein Hinweis auf ein Problem wären einzelne Züge mit sehr langem Denkblock und Wartezeiten deutlich über einer Minute.
Die .298-Zeiten (Narrator 23,9 s bei ≈ 430 Token) sprechen dafür, dass es heute schon stimmt – geprüft ist es nicht.

**M-2 · Streaming einschalten (AP-12 / N1)**
Im Preset Streaming aktivieren und einige Züge spielen. Zu beobachten:
- Zeit bis zum ersten Wort (erwartet ≈ 4–6 s ohne Planner, ≈ 10–12 s mit Planner statt heute 26,6 s);
- Extraktion startet erst nach der vollständigen Antwort, Buchungen erscheinen wie bisher;
- Sendesperre bis zum Ende der Extraktion unverändert, keine doppelte Extraktion, Abbruch während des Streams
  hinterlässt keinen halben Zug.
Die Engine-Seite (`narrator_stream.test.js`) ist dafür bereits vorhanden.

**M-3 · optional: Narrator `high`**
Nur wenn gewünscht, im Experimentbranch für einen Abend Narrator-Reasoning `high` setzen. Erwartung: ≈ 13 s mehr je
Zug; ob die Erzählung besser wirkt, ist nach den Messungen offen.

**Nicht empfohlen** für die Probe: situativer Vertrag, Verlauf 2/6, `minimal`/`medium`, andere Modelle.

## 2. Risiken

| Risiko | Wirkung | Gegenmaßnahme |
|---|---|---|
| Falscher Reasoning-Wert bei GLM (`minimal`, `medium`, fehlend) | maximales Reasoning, Wartezeit vervielfacht | Hinweis in den Einstellungen; nur `low`/`high` verwenden; M-1 |
| Rollenmodelle auf Featherless | weitere Modelle müssen geladen sein („warm“ ≠ „hot“), Ladezeiten, Einheiten | Standard bleibt ein Modell für alle Rollen |
| Rollenangabe ungültig | Aufruf bricht sichtbar ab | gewollt: keine stillen Wechsel, „Referenz wiederherstellen“ |
| Situativer Vertrag | mehr Engine-Verstöße | nicht verwenden (verworfen) |
| Übertragbarkeit | OpenRouter-Zeiten und -Caching ≠ Featherless | nur Ausgabelängen und Reasoning-Anteile übertragen (04) |
| Bewertungsrauschen | Einzelvergleiche kippen | Wiederholung durchgeführt; nur Effekte über beide Runden gewertet |
| Einzelzug-Replays | Drift über viele Züge nicht erfasst | Verlaufsfrage bei Bedarf im natürlichen Spiel nachprüfen |
| Basis veraltet | Branch steht auf `6a32b6ca`, Produkt ist bei .300 | vor einer Übernahme auf den aktuellen Stand bringen |
| Einstellungsbereich | Überschneidung mit der UI-Arbeit am Einstellungsdialog | Bereich ist eigenständig und einklappbar; Platz mit UI-Strang abstimmen |

## 3. Offene Nutzerentscheidungen

| Nr. | Frage | Empfehlung |
|---|---|---|
| E-1 | Rollenmodelle als Experteneinstellung übernehmen? | **Ja, nach M-1**, Standard unverändert (alle Rollen = ST-Modell) |
| E-2 | Streaming im Preset aktivieren? | **Ja, nach eigener Probe M-2** (deckt sich mit N1) |
| E-3 | Narrator mit `high`? | **Nein** als Standard; höchstens persönliche Option |
| E-4 | Kontext-Doppelungen (02, Abschnitt 7) an den Korrekturstrom geben? | **Ja**, niedrige Priorität, mit den Blindpaketen dieses Berichts abnehmen |
| E-5 | Lore hinter den Vertrag stellen (Cache)? | **Zurückstellen**, nur relevant bei einem cachefähigen Tarif |

## 4. Überschneidungen mit Parallelaufträgen

| Parallelthema | Beitrag dieses Auftrags | Abgrenzung |
|---|---|---|
| **AP-04** Systemzüge fehlen der Erzählung | 30 von 112 erzählten Zügen (26,8 %) folgen auf zustandsändernde Systemzüge; Verteilung in `daten/ap04_systemhandlungen.txt` | nur Messung; Lösung „SINCE THE LAST REPLY“ bleibt beim Korrekturstrom |
| **AP-12** Wartezeit, Streaming | Hochrechnung: erster Text ≈ 4–6 s statt ≈ 24 s; Extraktionsphase bleibt die Freigabezeit | keine Codeänderung, nur Einstellung |
| **AP-31 / N14** Promptgröße und Verlaufstiefe | Verlauf 2/6 ohne Gewinn; Vertragskürzung kostet Engine-Treue | Frage für diese Route beantwortet |
| **AP-11 / AP-20** Ortskontext, Personen und Ausrüstung | im Engine-Block bestätigt (deutscher Ortstext, Personen mehrfach, Ausrüstungsverwechslungen) | Empfehlung 02 §7 Punkt 3 stützt AP-20 |
| **AP-30** Prosa-Validatoren | Fehlerklassen treten modellunabhängig auf (05 §3) | Darstellung klären statt neuer Wortlisten |
| Korrekturpatch .300 (`experiment/211-openrouter-helper-single-runner`) | – | dieser Branch ändert keinen Engine-Kontextcode; `index.js`-Konflikte möglich |
| UI-Stränge (`experiment/290-ui-stage`, `experiment/299-living-stage`) | – | Einstellungsbereich abstimmen |
| Questarchitektur (`experiment/quest-architecture`) | Questregeln = 10,5 % des Engine-Blocks; `QUEST PLAY` überschneidet sich mit `QUEST FRICTION` im Vertrag | Zusammenführung gehört in den Queststrang |

Keine fremden Branches wurden verändert.
