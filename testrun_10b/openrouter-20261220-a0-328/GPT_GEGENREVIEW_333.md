# Avereth A0 .333 – unabhängiger GPT-Gegenreview

20.12.2026 · A0 `experiment/211-openrouter-helper-single-runner` · [c4b17571ccfc50b50a1566b3cfc5236309d60f1f](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c4b17571ccfc50b50a1566b3cfc5236309d60f1f) · Main beim Prüfstart `5ff7a739517bbb90063326954681ee98c8bddeaa`. [Codex-Korrektur](KORREKTUR_333.md) · [Vorreview .332](GPT_GEGENREVIEW_332.md).

**Aktualisierte Freigabewertung nach Nutzerpräzisierung (20.12.2026): GPT-GO für persönlichen Spieltest auf A0 .333.** Der Nutzer lehnt erneutes Überkorrigieren bzw. Hardcoden einzelner Sätze ab und verweist auf die deterministische Questabwicklung der UI. Die kontrolliert reproduzierten Restfälle bleiben dokumentiert, sind derzeit aber kein Blocker für die persönliche Pre-Beta-Spielprobe. Kein neuer Korrekturauftrag, keine weitere Regex-Sammlung, keine neuen bezahlten Modelltests. Beobachten, ob im natürlichen Spiel tatsächlich ein relevantes mechanisches Problem auftritt; bei Unklarheit die bestehende separate Turn-in-Aktion nutzen. Die ursprüngliche strengere Bewertung unten ist damit überholt; fachliche Testbefunde bleiben gültig. Nutzerinstallation und persönliche Spielabnahme stehen weiterhin aus.

**Ursprüngliches Urteil vor Nutzerpräzisierung:** Integration und originale Korrekturfälle GO. GPT-332-02 vollständig behoben. GPT-332-01 in den zehn dokumentierten Fällen behoben, derselbe mechanische Schutz ist aber in plausiblen indirekten Fragen bzw. Fremdaussagen weiterhin umgehbar. Neu: eine eindeutige, alleinstehende pronominale Abgabe eines Feldvertrags kann zurückgehalten werden. **Kein uneingeschränktes GPT-GO für den persönlichen Test nach dem vereinbarten Schutzmaßstab.** Als Pre-Beta-Kandidat bleibt .333 persönlich spielbar, falls der Nutzer diese konkret benannte Restlücke bewusst akzeptiert. Empfehlung: eng begrenzter Folgefix der *einen* Abrechnungsursache, keine neue Fachplanung, Balance- oder OpenRouter-Runde.

## Unabhängige Nachweise

- Live-HEADs bestätigt; alle 9 geänderten Produktdateien lokal bytegetreu gemäß Git-Blob-SHA rekonstruiert, relevante unveränderte Abhängigkeiten ebenfalls gegen den Commitbaum geprüft. Keine Produktänderung. Engine/Manifest/package .333, Planner `plan-c2.3-handover`, Extractor `extract-6.5-continuity`, Narrator-Vertrag .295 unverändert.
- Originalarchiv aus main: SHA-256 `13cbed25a0f59d1ea6821e40022ed48e63c5ff032aec86fdc5b7b7cd6fa5b10e`; sämtliche fünf Codex-Nachweise anhand [SHA256SUMS](pruefung/333/SHA256SUMS) geprüft.
- Unverändertes [a333.mjs](pruefung/333/a333.mjs) auf rekonstruiertem .332 und .333 mit Node 24.24.0 ausgeführt: .332 erwarteter Exit 1, .333 Exit 0; die beiden Ergebnisdateien sind **byteidentisch** zu [333red.json](pruefung/333/333red.json) und [333green.json](pruefung/333/333green.json) (zehn D14-Fälle und zwei Command-Labels). Fold, Validierung, Gold, XP, Fracht, Rettungsbereitschaft und Zahl der lokalen Plannerantworten werden geprüft.
- Eigene 52/52 Tests ohne Skip/TODO, davon 6 Last Dose inkl. GPT-327-01 sowie 46 Atelier-, AP02-, Handel-0- und MV317-Tests:
  `node --test tests/v4/k_last_dose.test.js`
  und `node --test tests/ui/stage_atelier.test.js tests/v4/{ap02_supply_goods,handel_stufe0,mv317_trade_quests}.test.js`.
- Codex-Full-Release (nicht unabhängig wiederholt): [1434/1434](pruefung/333/333release.json), 203 Dateien, sauberer exakter SHA, keine Skips/Fehler; 81 gezielte Tests darin enthalten. Kein neuer Browser-, ST- oder bezahlter Modelllauf, keine Aussage über die reale Häufigkeit der kontrollierten Planner-Fehlantworten.

## GPT-332-01 – Originalfälle grün, verbleibende Restlücke GPT-333-01 (P2)

`src/v4/agency.js:381–404`: Jetzt wird bei Feldaufträgen oder erkennbarer Übergabe stets der Text geprüft; Fragen mit Fragezeichen, Zukunft und Negation in den zehn Original-/Kontrollproben sind sicher. Die Erkennung durchsucht jedoch **alle** Sätze nach Settlement-Schlagworten, unabhängig von Subjekt, tatsächlicher Absicht und gebundenem Zitat. Der bereits bestehende `guardCommands` prüft das Zitat des Planner-Befehls – hier die echte Kofferübergabe – nicht die andere Textpassage, welche `settlementRequested` als Abgabeentscheidung auslegt. Die bestehenden Plannerregeln verlangen ausdrücklich zwei getrennte Belege für eine Kombination (`planner.js:177–178`).

Eigene kontrollierte Varianten über den echten Host `prepareGenerationAsync`, vor dem Originalzug D14 neu gefaltet, mit unverändertem originalem Planner-JSON bzw. der dortigen Einzelabgabe. Jede Probe aus eigenem Originalzustand, eine lokale Plannerantwort, `action=context`, `validateState=[]`, Startgold 60. Die Texte sind künstliche Nachproben, keine beobachteten neuen Narrator- oder Plannerfehler.

| Zusatz zu originalem D14-Übergabetext | Planner | Soll | .332 → .333 |
|---|---|---|---|
| Maren tells me to claim my reward. | beide Originalbefehle | aktiv, 60 G | completed, 195 → 195 G |
| I ask Maren how to claim my reward. | beide | aktiv, 60 G | completed, 195 → 195 G |
| identische indirekte Frage | nur turn-in (seq=1, needs entfernt) | aktiv, 60 G, Koffer behalten | completed, 195 → 195 G, Koffer behalten |
| Maren tells me, "You can claim the reward." | beide | aktiv, 60 G | completed, 195 → 195 G |
| I ask what I need to do to claim my reward. | beide | aktiv, 60 G | completed, 195 → 195 G |
| I would like to claim my reward. | beide | Abrechnung | completed, 195 → 195 G |
| Please pay me the reward. | beide | Abrechnung | completed, 195 → 195 G |
| I claim my reward now. | nur turn-in | Abrechnung | completed, 195 → 195 G |
| I came here to claim my reward tomorrow. | beide | aktiv, 60 G | 195 → 60 G (korrigiert) |

Bei 195 G ist die Rettungsoption tatsächlich abgerechnet (135 G, 1.050 XP); der Kofferstatus bleibt bei beiden Befehlen received, beim Einzelbefehl carried. Keine ungültige Buchungsstruktur; es ist **eine unerwünschte, aber gültige irreversible Vertragsabrechnung**, nicht eine bloße falsche Erzählung. Der eigentliche Originalfehler bleibt gelöst. Diese Fälle betreffen dieselbe Schutzursache, nicht fünf separate Fehler.

Die neue Bedingung greift auch bei allen Feldaufträgen ohne Übergabe. Auf dem gleichen fertig vorbereiteten Feldauftrag ist `I turn this in.` mit einzelnem turn-in und passendem Verbatim-Zitat auf .332 korrekt bezahlt (195 G), auf .333 abgelehnt (60 G, Quest aktiv), obwohl der Spieler tatsächlich die Abgabe verlangt. Das ist eine neue, gut fortsetzbare Reibung; separat gewählte HUD-Abgabe bleibt möglich. `I report that I saved the courier.` wird ebenfalls zurückgehalten; nicht zwingend ein Fehler, da eine reine Erfolgsmeldung nicht notwendigerweise Auszahlung bedeutet. Eine kombinierte ausdrückliche Abgabe im selben Satz mit nicht zugehöriger Verneinung (`I am not keeping the case; I claim my reward.`) war bereits auf .332 abgelehnt und bleibt es.

**Ursprüngliche Lösungsempfehlung (nicht beauftragt, durch die aktualisierte Freigabewertung zurückgestellt):** Nicht neue Wortlisten für beliebige Fragen und Textvarianten sammeln. Die ausdrückliche Abgabeentscheidung als eigene, gegen vorhandene Agency-Prüfungen gebundene Handlung behandeln; insbesondere keine fremde Äußerung und keine reine Informationsfrage als eigenen Zahlungswunsch interpretieren. Im unsicheren gemischten Fall getrennte, sichtbare Bestätigung/HUD-Abgabe; echte alleinige Abgabe (`I turn this in`, `I turn it in`), gemischte klare Abgabe, beide Reihenfolgen, Teilabgabe, Rettung ohne Fracht und Reload weiter schützen. Keine Vergütung oder Rettungsbedingung ändern. Der Planner-Vertrag sieht separate Zitate bereits vor. Keine neue Modellrunde erforderlich; Original D14, obige zwei repräsentative indirekte Fälle und klare Einzel-/Kombiabgabe im Host, plus betroffene Quest-/Handels- und Release-Tests genügen.

### Reproduktion der ergänzenden Proben

Kopie von `pruefung/333/a333.mjs`: in `cases` die Zusätze aus der Tabelle jeweils mit `text + ' ' + zusatz` und `commands` beziehungsweise `[alone]` einsetzen. Sollwert false für indirekte Frage/Fremdaussage, true für die klare Abgabe. Standalone: `['I turn this in.', [{...alone,quote:'I turn this in'}], true]`. Der unveränderte übrige Skriptkopf und die Faltung/Prüfung genügen zur Reproduktion. Die kontrollierten Varianten wurden auf beiden Versionen ausgeführt.

## GPT-332-02 – GO

`src/host.js:531ff.` unterscheidet gewöhnliche Bitte um Hilfe von Fluchtdeckung anhand Pfeilziel oder zur Eingabe passender Rettungsbuchung. Originaltext und Audit unverändert. `stage_atelier.test.js` auf .333: alle 8 Tests bestanden, einschließlich Neuladen und veralteter Eventlabels. Keine visuelle Browserabnahme auf .333 behauptet; mechanische Bühnenfunktionen bleiben unverändert.

## Ursprüngliche Freigabewertung und Grenzen

Keine neuen Integrations-, Balance- oder sonstigen Bühnenblocker gefunden. Die einzige verbleibende mechanische Schutzlücke ist oben beschrieben. Keine weitere Korrekturkaskade an seltenen Erzählproblemen; entweder ein schmaler abschließender Fix oder bewusste Pre-Beta-Testentscheidung des Nutzers mit bekannter Restlücke. Vollständigen Produktordner der gewählten SHA und neuen V4-Chat einsetzen; keine buildübergreifende Save-Migration. Persönliche Installation, tatsächlicher Spieltest und Freigabe nicht behauptet. Keine Produktimplementierung durch GPT.
