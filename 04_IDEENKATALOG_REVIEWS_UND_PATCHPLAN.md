# Avereth Engine – unpriorisierte Ideen

Hier stehen Vorschläge, über deren Umsetzung noch zu entscheiden ist. Fachlich eingeplante Arbeiten führt die [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md).

| Idee | Offene Frage |
|---|---|
| Gildenboard | Soll das Board bereits beim Eintreffen entstehen? Welche bekannten Gerüchte eignen sich als Inspiration für lokale Aufträge? [User18 und Abgrenzung .266](recherche/AVERETH_266_USER18_PARTY_SPIELFLUSS_ABNAHME.md) |
| Erkundung und Beute | Welche orts- oder risikogebundenen Funde ergänzen Suche, Dungeon und Kampfbeute sinnvoll? [Camp-Fachplan](patch_plans_10b/USER07_C_CAMPAUSSTATTUNG_UND_SUCHE.md) |
| Handel und kleine Zahlungen | Welche bekannten Angebote lassen sich direkt über die vorhandene Preis- und Zahlungslogik abwickeln? [Vorschlag für Board und Handel](patch_plans_10b/PATCH_ENGINE_BOARD_AND_TRADE_OFFERS.md) |
| Monster und lebendige Welt | Wie könnten Flucht, Sapienz, Kulturen oder Bossphasen zur jeweiligen Art passen? [Monsterdesign](recherche/MONSTERDESIGN_ANALYSE_20261028.md) |
| Zusatzwurf für situative Kapitulation | Surrender und Narratorentscheidung seit .214/.215 implementiert. Ob ein zusätzlicher Wurf einen spielerischen Mehrwert hat, bleibt offen; keine Freigabe für diesen Zusatz. [User13-Feedback](testrun_10b/user-20261125-212154-213/USER_FEEDBACK_REVIEW.md) |
| Neue Abenteuerfamilien | Unter welchen Bedingungen passen Aufklärung, Schutz, Rettung, Beschaffung, Lieferung oder Eskorte ins freie Spiel? Keine automatische Freischaltung. |

## UI-Ideenvorrat nach .275 (30.11.2026)

**Unpriorisierte Erweiterungsideen, kein Implementierungsauftrag.** Der UI-Masterplan E0–E10 ist technisch umgesetzt; die unabhängigen Reviews und der persönliche Spieltest sind eigene Schritte. E11 (grafische Charaktererstellung) bleibt bereits im [UI-Masterplan](recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) als optionale spätere Etappe erhalten. Die folgenden Ideen gehen über diesen Masterplan hinaus und sollen auch bei längeren Spieltestphasen oder Chatwechseln nicht verloren gehen.

| ID | Idee | Möglicher Nutzen / Leitplanke |
|---|---|---|
| UI-I1 | Schematische Welt- und Reisekarte | Bekannte Siedlungen, Orte und tatsächlich bekannte Verbindungen außerhalb von Dungeons; bessere Orientierung und Reiseentwürfe, keine erfundene Geometrie oder Offenlegung unbekannter Orte. |
| UI-I2 | Erweitertes Abenteuerjournal | Erlebte Ereignisse, offene Handlungsstränge, Zusagen und Ziele leichter wiederfinden; aus den bestehenden Records ableiten, keine zweite Zustandsquelle. |
| UI-I3 | NPC-Verzeichnis | Übersicht bereits kennengelernter Personen, bekannte Rollen, gemeinsame Erlebnisse und letzter bekannter Aufenthaltsort; keine verborgene Haltung oder internen Persönlichkeitsdaten. |
| UI-I4 | Bestiarium | Entdeckte Monster und tatsächlich erworbenes Wissen über sie; keine vorzeitige Offenlegung unbekannter Werte, Fähigkeiten oder Begegnungen. |
| UI-I5 | Erweiterter Ausrüstungsvergleich | Verständlicher Vergleich von getragenen und verfügbaren Gegenständen, vorhandenen Werten und relevanten Auswirkungen; keine zweite Berechnung der Spielmechanik. |
| UI-I6 | Individuell konfigurierbare HUDs | Anzeigeumfang, historische HUDs und Informationsdichte nach Spielerpräferenz anpassen; F4 zunächst wie beschlossen beibehalten. |
| UI-I7 | Optionale Hintergrundmusik und Umgebungsgeräusche | Atmosphärische, abschaltbare lokale Audiowiedergabe, ggf. nach bestätigter Szene oder Kampf; getrennt vom bereits implementierten Hintergrundbildsystem. |
| UI-I8 | Inventarsuche und Filter | Gegenstände auch in langen Kampagnen schnell finden, z. B. nach Kategorie, Name oder Auftragsbezug; baut auf E7 auf. |

Die Ideen können nach persönlicher Spielerfahrung einzeln bewertet oder im Rahmen des [Forschungsvorrats A–G](07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026) untersucht werden. Sie sind nicht mit offenen Reviewbefunden von .275 gleichzusetzen. Keine automatische Umsetzung oder neue UI-Ausbauphase; jede Erweiterung benötigt eine eigene Entscheidung.

Inventarfilter bleibt als UI-I8 erhalten. Bereits umgesetzte HUD-Grundfunktionen nicht erneut planen. Wirtschaftliche Beobachtungen: [E-Rang-Review](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md), höhere Ränge: [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md). Die älteren Gildenboard-/Handelszeilen oben sind Vorschläge mit erneut zu prüfendem Restumfang, nicht Behauptungen fehlender Grundfunktionen.

## Historische Ideen und Entscheidungsgedächtnis

Bei der Kürzung älterer Übersichten blieben manche Einzelideen nur in Git-Archivständen. Bis zum vollständigen Abgleich H sind sie **wiederauffindbare Kandidaten**, kein bestätigter aktueller Fehlbestand.

| Themenfeld | Wieder aufzugreifende Einzelideen / Forschung |
|---|---|
| Welt/NPC | begrenzte NPC-/Fraktionsuhren, nachvollziehbare Gerüchte, Story Sifting (natürliche Anschlussgeschichten), plausible Tagesroutinen, NPC-Favoriten (B/C, UI-I3) |
| Mechanik | Standard-Engine-Shops, Stealth S2 (heimliche Suche/TAKE), kreative World-Skills, Summons, Bossphasen, Monsterkulturen, erweiterte AoE-Geometrie (D/E/G) |
| Abenteuer | überlappende Jagden ohne Doppelcredit, natürliche Explorationsfunde, Questvarianten (D/G) |
| Technik | Lebenszyklus abgeschlossener Gegner, Kontextverdichtung, sichere Fastpaths (F) |

Quellen: [33 historische Roadmap-Kandidaten](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [ausführlicher Ideenkatalog 05.11.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/55d20eaf65f521a25ea3e85cfa3390e215270683/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [ursprüngliche 141-Punkte-Sammlung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf449/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md). [Forschung H](07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026) soll umgesetzt/teilweise/offen/zurückgestellt/verworfen/ersetzt/ungeklärt sauber trennen. Ausdrücklich ausgeschlossene Ansätze stehen im [Kanon §10](02_DESIGN_KANON.md#10-explizit-unerwünschte-auswüchse). Kein stilles Reaktivieren verworfener Konzepte.

Frühere HUD-Ideen und ihre Begründungen stehen im [Spielfluss-Zielbild](08_SPIELFLUSS_VEREINFACHUNG_200_ANALYSEBRIEF_2026-11-17.md). Der [frühere Ideenkatalog](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) erschließt die weiteren Vorschläge und älteren Sammlungen.
