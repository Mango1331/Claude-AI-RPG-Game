# User19 – unabhängiger GPT-Zwischenreview .268 (T1–11 / M0–22)

29.11.2026. Produkt `67d39aadee9c118df2aa317dff0f5414913a50f0`, Remote-HEAD vor Review geprüft. Persönlicher Run, nicht beendet oder freigegeben für neue Implementierungen. [Originale und Wiederherstellung](README.md), [Originalfeedback](PLAYER_FEEDBACK.txt), [PULSE-Idee separat](PULSE_DESIGN_IDEE.md).

## Ausgang und positive Befunde

Neue Kampagne, seed 909598864, Ashbridge/Duskreach, Mage, Flame Lance + Arcane Wave, Level 1/F, 80 HP/72 MP/100 STA. T1–2 Erstellung, T3–11 neun Storyzüge. Gildenregistrierung korrekt 20 cp, 50 → 30 cp, Novice, Clerk-Identität npc.ashbridge_clerk. Name via self-introduction korrekt trotz falscher X-Subjektmeldung M8. Board fünf Angebote; HUD-Annahme T7 ohne Planner, Quest Clear Mossback Warrens, Level 1 aktiv (100 cp). Keine Kämpfe, keine Fortschritts-/Belohnungsprüfung möglich.

## Befunde nach Priorität

| ID | Originalbeleg | Einordnung |
|---|---|---|
| U19-R1 | T8/M16: P autorisiert Mossback; PULSE meeting (p=50,75%, roll=12,38). Zwischenhalt Fork gebucht; X person.new für Holzfäller und Tochter jeweils mit falsch verschachteltem at: {new:"...",kind:"site",parent:"..."}. Vorgesehene Form {new:{name,kind,parent}} oder null bei lokaler Anwesenheit. Beide Personen sowie vier abhängige Deltas (armed, aware, mystery, occupation) abgelehnt; 6 Ablehnungen, kein Repair. PULSE.outcome persons=0, threads=0, places=1. | Hoch: realer Begegnungsanker und Quelle gehen verloren. T9-N-Prompt ACTIVE SCENE: nobody besides Alaric trotz Mann/Tochter in Prosa. Unabhängige X-Reproduktion/Recovery prüfen, nicht alle Ablehnungen pauschal reparieren. |
| U19-R2 | T9/M18: Spieler folgt Wegbeschreibung, P korrekt LOCAL APPROACH zur Schleifspur. X meldet standpoint, aber zusammengesetztes Zitat lässt Teile des Originals aus; kein scene.focus- oder scene.moved-Event. Wallow/Spur/Thread am Fork gespeichert, Zeit unverändert. | Mittel: lokal hundert Schritte können am selben Site bleiben; Standpunkt und tatsächliche Dauer prüfen, nicht künstlich jeden Schritt als Ort anlegen. |
| U19-R3 | T10/M20: freiwillige Nebenhandlung, P go new hole under brambles. N erfindet Zugang zu Mossback hinter dem Pool; X bucht nur eigenständigen flooded den, Bedrohung/Pool; passage to loc.mossback_warrens abgelehnt (dungeon_way). T11/M22: P go new steps down beyond the stone door, N erzählt erste Galerie Mossback, X-Ankunft abgelehnt (passage), Folgebeobachtungen scene_context, expected arrival_evidence, zehn Minuten travel_time abgelehnt. | Hoch: Prosa und Save divergieren; tatsächliche Lage Den 12:35, keine Dungeon-Ankunft, kein Gegnerspawn. Mechanische Ablehnung schützt Topologie; nicht als Begründung zur Lockerung benutzen. T9–11 kein neuer PULSE. Aktive Quest ist nicht automatisch aktueller Zweck. N-Blöcke T9–11 enthalten ACTIVE QUEST MEMORY und ausdrückliche QUEST PLAY-Grenze für unabhängige Szenen, dennoch narrativer Rückzug zur Quest; Kontextgewichtung/Trennung, sichtbare Reise-/Detouridentität und Rückmeldung über abgelehnte Verbindung prüfen. Kausalität nicht isoliert bewiesen. |
| U19-R4 | M12: erste Boardanzeige, N erklärt Millpond-Angebot durch andere Abenteurerin als vergeben. X persistiert margin_note; Board weiterhin listed. T7 Frau als Ambient zu Recht nicht gespeichert. | Mittel: explizite Erstlese-Grenze missachtet, falscher Eindruck und persistenter Widerspruch. Vorhandene Autorität statt neuer allgemeiner Validatoren prüfen. |
| U19-R5 | M22: Pool als aktives Feature feat.1; N beschreibt Umgehung, X schreibt fact status crossed, kein attempt/Feature-Übergang erkennbar. | Beobachtung: natürliche Umgehung vs mechanische Hindernisprüfung klären; keine automatische Sperre oder Würfelpflicht für harmlose Umgehung. |
| U19-R6 | M8 brass measuring rod als arcane_focus mit MATK10/value80 gespeichert, obwohl im Kontext der Registrierung Messwerkzeug. | Beobachtung: tatsächlicher Zweck und Ausrüstungserkennung prüfen; nicht im Besitz des PC, kein belegter wirtschaftlicher Schaden. |

### Spielgefühl

PULSE-Startchance T8 tatsächlich 50,75%. Globaler Miss-Streak aus drei gewöhnlichen Innenraum-/Szenenwürfen verstärkt Reisebasis. Nur ein offenes Fenster in sieben Würfen. Der vier Züge lange Handlungsstrang ist kein Beleg für vier PULSE-Trigger. Wunsch nach geringerer Ereignisrate ist eine **Designidee**, getrennt von R1/R3. [Rechnung und Varianten](PULSE_DESIGN_IDEE.md).

Die freiwillige Nebenhandlung ist grundsätzlich erwünscht. Nicht jeder PULSE muss Umweg, Kampf oder Rückführung zur Hauptquest sein. Eine glaubwürdig etablierte alternative Dungeonroute kann prinzipiell sinnvoll sein, aber nur über kanonisch zulässige, klar übernommene Verbindung und Zugangsregeln. Keine Identitäts-/Topologieausnahme nur für diese Höhle.

## Konfiguration und Performance

ST 1.19.0; tatsächliches Modell zai-org/GLM-5.3-Flash, Log 27 Requests/27 Antworten, alle stream:false. Keine direkt vergleichbare Wafer/US-Streaming-Messung. Narrative Description trägt Revision .211 (Inhalt der freigegebenen .268-Datei laut vorherigem Vergleich unverändert bis auf Revision); tatsächliche Engineevents .268. Revisionszeile bei Gelegenheit angleichen; keine belegte Ursache der aktuellen Abweichung.

8 P (107422 Input/536 Output), 9 N (98335/3900), 9 X (131680/3228), 1 Board (2568/1111); Gesamt 340005/8775 Tokens. Kein Repair in neun extract.applied; 16 abgelehnte Deltas laut Events, darunter korrekte Schutzentscheidungen. P echte Aufrufe Median 5,646 s, Mittel 8,515 s; X Median 16,994 s, Mittel 20,691 s. T8 X 33,834 s, T10 X 34,923 s. Kein gemessener End-to-End-/First-Token-Vergleich, keine belegten Kosten. Nicht mit automatisiertem OpenRouter A/B vermischen.

## Nächster Schritt

GPT empfiehlt gezielten Codex-Gegenreview R1/R3 zusammen, R2/R4 prüfen, R5/R6 beobachten. PULSE offline auf historischem Material nach Kontext/Phase/Miss-Streak/Unterbrechungskind/erfolgreicher Persistenz auswerten; Designentscheidung anschließend durch Nutzer. Keine Implementierung, keine Providerrequests, kein automatisches Runende. Den jetzigen Save sichern; bei Fortsetzung erzählten und mechanischen Standort nicht stillschweigend gleichsetzen. Rückkehr zur Gabelung möglich als Spielerentscheidung, nicht bereits praktisch verifiziert.

Eigene Prüfung: Original-Chat, Eventexport, tatsächliche ST-Requests/Antworten und Token-/Timingauswertung, Produktregeln pulse.js/rules.json gelesen. Kein eigener Runtime-Fold oder Reproduktion dieses Runs; keine sichere Ursachenzuordnung allein aus Prompts. Alte U19-P/O-Kandidaten gelten weiter, soweit noch nicht getestet.
