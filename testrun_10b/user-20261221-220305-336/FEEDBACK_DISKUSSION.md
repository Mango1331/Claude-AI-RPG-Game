# U42 · Nachträgliches Nutzerfeedback und Diskussion

21.–22.12.2026 · A0 .336 · [Originalfeedback](originale/USERFEEDBACK.txt) · [Originale/Manifest](originale/MANIFEST.json) · [Technischer Review und Gegenproben](REVIEW.md).

Diese Seite fasst das persönliche Feedback und die anschließenden Entscheidungen zusammen. Die unveränderten Originaldateien bleiben maßgeblich; die technischen Detailnachweise stehen im Review. Es wird keine Umsetzung, kein OpenRouter-Budget und keine Produktfreigabe durch die Dokumentation ausgelöst.

## 1. Ursprüngliches Spielgefühl – .336

Der erste Freiweltversuch ohne Gilde führt von Ashbridge in The Long Musters. Nutzerfeedback:
- Sorge, dass Hunt & Scout bereits vorgegebene Dungeons, Bosse und Lager sichtbar/gezielt anwählbar macht, statt sie in der Erkundung zu entdecken.
- Deutlicher Frust über den wiederkehrenden Gruppenfehler: Ein Mitglied wird angegriffen, die anderen reagieren nicht.

Der Originalrun bestätigt die Gruppenreaktion: M10 drei Grain Imps gleichzeitig anwesend und aufmerksam; M11–M13 separater Kampf gegen A; M15–M17 zweiter Kampf gegen B/C. Selbst nach gemeinsamer Gruppenzuordnung verhindert die alte Bedrohungsregel ihre Reaktion. Kein reiner Narrationsfehler. Ein weiteres technisches Problem ist die alte Lokalbewegungszeit: Beschriebene 20 Minuten Wildnisweg werden abgewiesen, lediglich eine Minute Gespräch gebucht. Drei erfolgreiche Extraktionen, kein dokumentierter Providerfehler. Die .336-Providerkorrektur wurde mangels Fehlers nicht erneut persönlich erprobt. Kein Urteil über den Langrun der freien Welt aus dieser kurzen Stichprobe.

**GPT-Empfehlung:** P0 allgemeine Gruppenzuordnung und situationsabhängige gemeinsame Reaktion auf einen Angriff (Verteidigen, Fliehen, Ausweichen etc.) statt weiterer Dungeon-/Monster-Spezialfälle. Kein automatischer Kampf mit allen neutralen Anwesenden. Einheitliche Vorschau, mechanische Auflösung und persistente Gruppe, Original Grain-Imp-Fall als Regression. P1 tatsächliche Wildniserkundungszeit von taktischen Mikrobewegungen trennen.

## 2. Nutzerentscheidung zu Hunt & Scout

> Bei hunt and scout würde ich es auf die populationen beschränken. also auch nicht mir gruppen anbieten und wenn ich eine monstersorte jagen will soll es zufällig anhand des gebietes sein welche level und wie viele ich finde. alles andere sollte durch erkundung gefunden werden oder PULSE oder spuren

Verbindliche Designpräzisierung:
- Auswahl der lokal jagdbaren Monstersorte/Tierart, keine separate Gruppensuche, keine gezielte Einzel-/Elite-/Level-/Gruppengrößenauswahl.
- Beim tatsächlichen Aufspüren bestimmt die lokale Population die zufälligen Level und die Anzahl. Nicht am Spielerlevel skalieren. Ein einzelnes Tier, mehrere Individuen oder seltene stärkere Exemplare sind mögliche Ergebnisse im Gebiet.
- Allgemeine Gebietsgefährlichkeit darf weiterhin bekannt sein; die konkrete Zusammensetzung bleibt unerwartet. Bereits gebuchte Überlebende, Fährten und Weltzustand bewahren; kein Reroll bei Menüöffnung, Reload oder Swipe.
- Vorbereitete Ruinen, Bosse, Lager, Abenteurer und besondere Begebenheiten sind keine Jagd-CTA mehr. Keine Löschung des vorbereiteten Weltinhalts.

## 3. PULSE, Erkundung und vorbereitete Inhalte

> ist PULSE mit den gebieten gut genug verbunden das ich auf ruinen und lager treffen kann?

**GPT-Befund am Code:** PULSE berücksichtigt Land, Biom, Straßen-/Wildnislage, Tageszeit und Populationen. Generische Spuren, Lagerzeichen und Ereignisse sind möglich. Eine direkte verlässliche Verbindung zwischen solchen Ereignissen und dem konkreten vorbereiteten Lager/der regionalen Ruine fehlt jedoch. `fieldLead` gibt bereits mögliche lokale Zeichen an den Narrator weiter, aber eine dort erzählte Spur ist keine gebuchte Entdeckung. Die bisherigen spezifischen Suchaktionen sind der eigentliche Buchungsweg für `wildEncounter`/ `discoverDungeon`. Einfach nur die Buttons herauszunehmen ist daher nicht ausreichend.

**Gemeinsame Richtung:** Dasselbe regionale Inhaltsverzeichnis und dieselben vorhandenen Discovery-/Dungeon-/Garrison-Mechaniken für freie Erkundung, tatsächlich gefundene Spuren und passende PULSE-Ereignisse nutzen. Wenn ein konkreter Fund wirklich erfolgt, Buchung mit persistenten IDs der vorgesehenen Inhalte; keine Vorab-Spoiler, keine unfreiwilligen Reise-/Kampfsprünge, keine Doppelfunde. Annäherung, Eintritt und Kampf bleiben Spielerentscheidungen. Bekannte Atlas-Orte und echte entdeckte Hinweise bleiben nutzbar. Keine neue parallele Mechanik.

## 4. Diskussion: Ist PULSE überhaupt noch als Weltregie nötig?

> und letzte frage ist. ist PULSE überhaupt noch nötig jetzt wo wir es aufgelockert haben in der characterbeschreibung? PULSe ist nämlich auch von ourdream ein mitbringsel damit die welt belebter fühlt aber wenn wir das ohne hinbekommen ist auch gut. PULSE macht es nur einfacher zu kontrollieren und mechanischer

**GPT-Bewertung:** PULSE als ursprünglicher zentraler Generator für Weltbelebung ist möglicherweise teilweise überholt. Die gelockerte Charakterbeschreibung D2, regionale Kontextinformationen, lokale Initiative und Engine-Weltübernahme ermöglichen bereits selbstständige Szenen ohne offenen PULSE (U42 Grain Imps). Das ist kein Beweis, dass eine komplette Kampagne ohne PULSE hinreichend abwechslungsreich ist. Die technische Rolle von PULSE bei Reiseunterbrechung, Rast, Gefahren und vorhandenen Dungeonfenstern darf nicht einfach abgeschaltet werden.

| Verantwortung | Bevorzugte Richtung |
|---|---|
| Atmosphärische und spontane gewöhnliche Begegnungen, Kreativität | Narrator |
| Regionale Inhaltsidentität, Profile/Level/Gruppen, Zustandsbuchung, Schutzregeln | Engine/Envelope |
| Gegnerische Eigeninitiative | Narrator mit mechanischer Engine-Auflösung und lokalem Anlass |
| Zufällige Reise- und Rastunterbrechungen | PULSE |
| Zusätzliche Weltimpulse, falls nötig | PULSE als Ergänzung, nicht als zwingender Türsteher |

> finde ich gut reisesimulationen und rast würden sonst nie unterbrochen werden aber die normale welt ist vielleicht in der neuen form belebt genug. müssten wir testen und messen in openrouter tests wie oft was passiert mit welchen varianten

Damit ist die **Prüfrichtung** ausdrücklich bestätigt, nicht die Entfernung von PULSE. Die mechanischen Reise-/Rastunterbrechungen bleiben erhalten. Ob PULSE für gewöhnliche Freiweltszenen gebraucht wird, ist eine empirische Spielgefühlfrage.

## 5. Geplanter kurzer OpenRouter-Vergleich (nach .337-Korrektur)

| Variante | Freie Exploration | Reisen, Rast, bestehende Dungeonmechanik |
|---|---|---|
| A – Referenz | Aktuelle regionale PULSE-Fenster plus Narrator | Unverändert |
| B – reduziert | Keine zusätzliche gewöhnliche PULSE-Ereignislotterie und keine von ihr abhängige narrativ-passive Sperre; D2 und lokale Initiative | Unverändert |
| C – nur bei Bedarf | Seltener Auffangimpuls bei längerer ergebnisarmer Exploration | Unverändert |

A/B zunächst je zwei kurze Explorer-Runs bei vergleichbaren Starts und normalen/gefährlichen Regionen; gleicher Narrator/Extractor/Modell/Preset und funktionierende gemeinsame Entdeckungslogik, vergleichbare Anzahl berechtigter freier Aktionen. Natürliche Entscheidungen statt Zwangsskript. Die Engine-Autorität, echte Wahrnehmung, Gruppenreaktion, Spielerhoheit, Lebenszustand, bestehende gebuchte Gegner, Reise-/Rast-/Dungeonmechaniken nicht lockern. Keine globalen Abschaltflags, die als Nebeneffekt andere Schutzpfade abschalten.

Messung pro zehn vergleichbare frei erkundende Aktionen, zusätzlich getrennt pro Reise/Rast: neue tatsächliche Begegnungen, Arten und Gruppen, Spieleigeninitiative und gegnerisch initiierte Kämpfe, untersuchbare Spuren, tatsächlich gebuchte vorbereitete Lager/Ruinen, nutzbare Entscheidungen, leere/repetitive Züge, Zustands-/Kontinuitätsfehler und funktionierende Unterbrechungen. PULSE-, Narrator- und enginegebundene Impulse getrennt erfassen. Bloße Erzählung ist keine Spielmechanik. N/P/X-Aufrufe, Dauer und tatsächliche Kosten ausweisen. Keine Optimierung allein auf mehr Begegnungen oder mehr Kämpfe. Kleine Vergleichsstichprobe = Richtungstest, keine belastbare universelle Häufigkeit. B nur bei guter mechanischer und spielerischer Bilanz als Kandidat, C nur bei klarem Bedarf. Budget/Modellwahl und Umsetzung erst nach ausdrücklichem Auftrag.

## 6. Zusammenhängender empfohlener Folgeauftrag

1. **.337 P0:** wiederkehrende Gruppenreaktion an der gemeinsamen Ursache beheben, einschließlich UI-Vorschau, Initiative, Gruppenzuordnung, Verteidigung/Flucht und legitimen neutralen Gruppen.
2. **.337 P1:** Hunt & Scout auf Populationen beschränken und gleichzeitig den natürlichen Weg zu vorbereiteten Entdeckungen sicherstellen. PULSE dafür nicht als zwingende Voraussetzung ausbauen.
3. **.337 P1:** alte Mikro-Orts-Zeitregel für tatsächliche freie Erkundung gezielt korrigieren.
4. **Gezielter Nachweis:** Grain Imp aus Original, bekannte Dungeon-/Nahgegnerfälle und echte neutrale Gruppen; natürliche Lager-/Ruinen-Entdeckung ohne alte Buttons, Save/Swipe, lokale Zeit. Keine lange Retest-/Forschungsrunde.
5. **Nach stabiler gemeinsamer Basis:** begrenzter A/B-OpenRouter-Vergleich zur Reduktion des gewöhnlichen PULSE; Ergebnis als Spielgefühl- und Mechanikentscheidung vor weiterer Übernahme.

**Status:** Nutzerfeedback und Diskussion dokumentiert. Keine Änderung des Produktcodes, keine neue Freigabe und keine zusätzlichen Modellaufrufe.
