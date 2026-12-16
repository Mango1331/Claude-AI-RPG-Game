# GPT-Review und Nutzer-GPT-Diskussion · 16.12.2026

Grundlage: Questforschung `bad39714`, Produkt .295 `c7958ede`. Forschung positiv bewertet, keine unveränderte Freigabe des Stufenplans.

## Ergebnis und Kritik

Die Abschaffung des separaten Board-Generators ist der stärkste Befund: 82 s Median bei 15 Nutzeranlässen, 46 % zweite Aufrufe bei 212 Harness-Anlässen, 94 von 109 Antwortfeldern redundant oder ableitbar. Der lokale Planer benötigt im Prototyp 0,23–0,34 ms im Mittel (F); der normale Erzählzug bleibt, Produktlatenz ist ungemessen. Die 819 Prototyptests umfassen 787 PASS und 32 TODO, der schlanke Satz 84 PASS. Die 947 wahren Erfüllungen sind Simulationsbelege, keine Produktabnahme. Der schlanke 1b-Kern fehlt als vollständige Implementierung; RECOVER und Bühnenwesen sind gegen Produktcode zu prüfen.

Die 25 kreativen Module sind wertvoll, aber nur fünf sind in 1b streng spielbar, 93 % der F-Abenteuer stammen aus Rahmen. Der ursprüngliche Wunsch nach kreativen Familien, regionalen Abenteuern und Atlasinteraktion wird durch den empfohlenen frühen Umfang nicht ausreichend erfüllt. Fünf feste Angebote und ein fester Abenteuerplatz sind erneut eine faktische Quote. GPT bevorzugt einen gewichteten gemeinsamen Pool, rollierende Angebote, variierende Level innerhalb der tatsächlichen Weltgefahr und plausible rangübergreifende Löhne. Diese konkreten Designvarianten sind Empfehlungen, keine abschließend beschlossenen Einzeloptionen. Gildenwissen, keine Spoiler; keine Spielerlevel-Skalierung. Allgemeine Jagden nach bestehender Familien-/Landschaftsregel zählen; konkrete Einzelziele getrennt behandeln. Keine stillschweigende Änderung ENT-420.

## Vereinbarte Arbeitsteilung

Nutzer und GPT vereinbaren: Claude verantwortet den technischen Fachplan und die Implementierung der schlanken Questgrundlage auf einem Experimentierbranch; Codex entwickelt anschließend kreative Questfamilien und verbindet sie mit der dokumentierten Schnittstelle. Kreative Vorbereitung kann getrennt erfolgen. Keine Pflicht, die 25 Module oder sämtliche Stufen jetzt umzusetzen.

Claude konzentriert sich auf schnelle lokale Generierung ohne separaten Brettaufruf, dynamische Auswahl aus erweiterbaren Inhalten, vorhandene Welt-/Atlasdaten, verbindliche Annahme, korrekten Fortschritt, READY, Abgabe und einmalige Gold-/XP-/Gildenbuchung. Bestehende Event-/Fold-Architektur und geschützte Mechanik bleiben. Narrator gestaltet Situationen und Verlauf frei; keine neue allgemeine Belegbürokratie. Verfügbarkeit, Fremdräumung, Erneuerung, Kampagnentrennung und Revisionen berücksichtigen. Neue Familien möglichst als Daten oder kleine registrierte Anbieter hinzufügen; keine universelle Quest-DSL und keine Garantie, jede zukünftige Mechanik ohne Codeänderung abzubilden. Wenige repräsentative Referenzinhalte und eine kurze Autorenanleitung genügen. PULSE später als weiterer Ursprung von Angeboten ermöglichen, jetzt nicht implementieren.

Vor Implementierung gezielte technische Prüfung gegen .295, insbesondere S0-Streichungen, tatsächliche Zuständigkeiten, RECOVER, stabile Identitäten, Dungeonzyklen und bestehende Schutzfälle. Keine zweite Zustandsverwaltung. Offene spielerische Entscheidungen nicht durch technische Annahmen vorwegnehmen. Die frühere 26-Punkte-Liste ist Diskussionsmaterial, keine Pflicht zur vollständigen Entscheidung. Technische Empfehlungen und Annahmen explizit dokumentieren.

## Reihenfolge

Architekturfachplan und Implementierung auf getrenntem Branch, GPT-Gegenreview; Codex-Inhalte und gemeinsame Questabnahme; danach Integration von experiment/test-modernisierung, gezielte Nachprüfung und separat freigegebener OpenRouter-Pilot. Historische Testkonsolidierung Phase II erst nach neuen Replays. Persönlicher Usertest, PULSE und eigenständige umfassende Produktperformance folgen. Pre-Beta: Desktop, keine buildübergreifende Save-Migration, aktuelle Kampagnenkontinuität zwingend. Keine Providerkosten oder automatische Produktübernahme.

Prüfgrenze GPT: Berichte und Messwerte gelesen, keine unabhängige Prototypausführung oder vollständige Codeprüfung.