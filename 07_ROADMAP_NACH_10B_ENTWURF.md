# Avereth – Roadmap nach 10B

Den nächsten Schritt nennt ausschließlich der [Projektstand](03_AKTUELLER_PROJEKTSTAND.md#nächste-schritte). Claim + State, Rangfundament und erste E-Implementierung sind abgeschlossen.

| Thema | Entscheidung erst nach |
|---|---|
| E-Spielgefühl und Wirtschaft | Natürliche Spieltests; [Beobachtungsfragen](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md). Kein beauftragter .264-Patch. |
| D und weitere Ränge | E-Erfahrungen; [Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) und [Balanceforschung](recherche/README.md). Waffenrichtung ca. ×1,4, Wirtschaft ca. ×2,5 bis B; konkrete Werte offen. |
| B/A/S | Gesonderte qualitative Entwicklungsbedingungen, Seltenheit und besondere wirtschaftliche Sprünge A/S. |
| Neue Abenteuerfamilien | Jagd/Dungeon bleiben aktiver Besitzstand; Aufklärung, Schutz, Rettung, Beschaffung sowie Wiederaufnahme Lieferung/Eskorte nur nach Fachentscheidung. |
| Weltleben, NPC und Party | Natürliche Befunde zu Kontinuität, Ereignissen, Begleitern und Verhandlungen. [Historische Fachpläne](patch_plans_10b/README.md). |
| HUD und Skalierung | Kleine Komfortverbesserungen bei Bedarf; Inventarfilter zurückgestellt. Kontext-/Speicherumbau erst bei nachgewiesenem Problem. [Messgrundlagen](testrun_10b/durchschnittsmessungen/README.md). |

## Forschungsvorrat A–G (30.11.2026)

**Ideen für gesondert zu beauftragende Forschung, keine Implementierungsfreigabe und keine aktive Aufgabenliste.** Nutzerwunsch: Die zusätzliche Claude-Ultra-Kapazität bis Dienstag, 01.12.2026, 12:00 Uhr (Europe/Berlin), großzügig für ergebnisoffene Experimente und wiederverwendbare Vorarbeit nutzen. Danach nach Nutzen und Kontingent priorisieren. Auch negative Ergebnisse sind wertvoll.

| ID | Forschungsgebiet | Untersuchungsrahmen |
|---|---|---|
| A | UI-Gesamtqualität nach M5 (geplant .275) | Unabhängiger Abgleich mit D1–D11/F1–F12 und GPR1–GPR5; zusammenhängende UI-Spielabläufe, Langzeit-/Revisionsstabilität, Gestaltung, Codequalität und technische Schulden. Erst am gesicherten Endstand. |
| B | Lebendige Welt und PULSE | Ereignisverteilung, Abwechslung nach Ortsart, Reise- und Rückwegfenster (F1), wiederkehrende NPCs, fortlaufende Ereignisse und organische Nebenhandlungen; alternative Ereignisauswahl experimentell vergleichen. |
| C | NPC-Tiefe und Beziehungen | Persönlichkeit, Erinnerung, Eigeninitiative, Freundschaft, Rivalität, Vertrauen und Begleiterentwicklung; keine künstlichen Beziehungspunkte, NPC-Autonomie erhalten. |
| D | Neue Abenteuerfamilien | Aufklärung, Erkundung, Rettung, Schutz, Beschaffung/Bergung, Lieferung/Eskorte, mehrstufige Aufträge und organische Abenteuer außerhalb der Gilde. Vorhandene ruhende Pfade und Fachpläne nutzen. |
| E | Progression F–S und Wirtschaft | Auf E-Fachentscheidungen aufbauen; qualitative Rang- und Klassenentwicklung, Spezialisierungen, Ausrüstung, Seltenheit, Kaufkraft, Monster-/Dungeon-Skalierung und Balance-Simulationen. D+ erst nach E-Erfahrung freigeben. |
| F | Performance nach UI-Ausbau | Neue Messbasis, Systemaktionen und vermiedene Modellaufrufe, Prompt-/Kontextgröße, Rollenverteilung, Modellkombinationen, lokale Kontextverdichtungsversuche, lange Kampagnen. Bestehende Performanceforschung nutzen. |
| G | Explorative Spielideen | Besondere Begegnungen, seltene Entdeckungen, Dungeonvarianten, besondere Händler/Lehrer, persönliche Langzeitziele, sinnvolle Verwendung seltener Materialien und Gegenstände. |

**Reihenfolge als Vorschlag:** laufende UI-Gesamtabnahme abschließen; A (GPT-/Fable-Gegenreview), dann F (UI-Stabilität/Performance), B, D, C, E, G. B–G dürfen nach eigenem Auftrag auch parallel auf festem Checkout untersucht werden; spätere Produktprioritäten entscheidet der Nutzer.

**Erwartete Ergebnisse je beauftragtem Thema:** Code- und Originaldatenanalyse, bestehende Fachquellen statt Wiederholung alter Forschung, Alternativen mit Vor-/Nachteilen, bei Nutzen isolierte Offline-Prototypen und Messungen, offene Designentscheidungen, später nutzbarer Fach-/Implementierungsplan mit Abnahmematrix. Berichte und reproduzierbare Belege unter `recherche/` ablegen und im [Forschungsindex](recherche/README.md) verlinken; Status als Forschung, nicht als beschlossener Kanon.

**Arbeitsgrenzen:** Vor jedem Auftrag tatsächlichen Remote-HEAD und Basiscommit festhalten; parallele Forschung nur auf eingefrorenen Checkouts/lokalen Kopien, keine konkurrierenden Produktänderungen, neuen Remote-Branches, Force-Pushes oder kostenpflichtigen Provideranfragen ohne gesonderten Auftrag. Dokumentationspushes mit laufender UI-Arbeit koordinieren. Keine erneute allgemeine Architekturuntersuchung ohne konkreten Erkenntnisgewinn. Bis zum genannten Wochenreset großzügige Denktiefe und Ultracode für sinnvolle Forschung; je Claude-Auftrag Modell, Denktiefe, Ultracode und Schnellmodus separat empfehlen (für große Forschungsaufträge Fable 5.2, Maximum, Ultracode an, Schnellmodus aus). Kein Zwang, das Kontingent auszuschöpfen.

## Historische Planung

<a name="2-npc-kontinuität--neue-fachliche-reihenfolge"></a>

[Vorherige Roadmap](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5138718a53cae6eac92eeb695ebbba660f4cca2a/07_ROADMAP_NACH_10B_ENTWURF.md) · [Ältere Roadmap](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) · [Ideenkatalog](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md).
