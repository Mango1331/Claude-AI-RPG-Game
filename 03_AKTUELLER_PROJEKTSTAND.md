# Avereth Engine – aktueller Projektstand

**Verbindlich für Folgeaufträge** · [Pre-Beta bis zur ausdrücklichen Beta-Entscheidung](01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026) · [Gezielte Testauswahl und Verfügbarkeit vor und nach Integration](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie). Die Testmodernisierung ist seit [II-A](recherche/AVERETH_TESTKONSOLIDIERUNG/10_PHASE_II_A.md) auf A0 integriert.

**16.12.2026 · A0 .302 · [`8a79798b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8a79798b)** · Auf .301 nur zwei Übernahmen aus der abgeschlossenen [Kontext- und Modellforschung](recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/07_FORTSETZUNG.md): Narrator-Streaming in den drei Presets und ein Erinnerungsfilter, der bedeutungslose Wegbefehle nicht mehr als Erinnerung an den Erzähler gibt. Gezielte Kontext- und Streaming-Schutztests grün, keine Modellaufrufe. [ST-Einstellungen für den persönlichen Test](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/docs/BUILD_302_STREAMING_ERINNERUNG.md). GLM-5.3-Flash `low` bleibt für alle Rollen Standard.

**16.12.2026 · A0 .301 · [`c5ba68ec9`](recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/INTEGRATION_301.md)** · Spielbühne, Animationen, Reise-Navi und Atlas II/III mit Technik und Questgenerierung aus .300 integriert. 173 gezielte Tests und 14 isolierte SillyTavern-Prüfungen bestanden. GPT-Gegenreview der Integration und persönliche Spielfreigabe stehen aus.

**Früherer Stand · A0 .298** · [Questkorrekturen](recherche/AVERETH_QUESTFORSCHUNG/14_REVIEW_298.md) und [Testspieler für II-B](recherche/AVERETH_TESTKONSOLIDIERUNG/11_VORBEREITUNG_II_B.md). 4.972 bestandene Tests im vorigen Prüfstand. [Phase II-B](testrun_10b/openrouter-20261216-ui-naturtest/ABSCHLUSSBERICHT.md) mit 146 bestätigten Eingaben in drei Kampagnen. Ein Langlauf, ein Spieltod, ein technischer Abbruch. Drei neue F-Familien gespielt. Q09 für Häufigkeiten, Balance und E weiter offen. Keine neue Referenz oder Installationsfreigabe.

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Dokumentation und Originale | `main`, verifizierter Dokumentationsstand vor dieser Pflege `88c96303` (Kampffachplan). Neuere Änderungen berücksichtigen. |
| Reguläre Entwicklungslinie A0 | `experiment/211-openrouter-helper-single-runner` · [Produkt .302 `8a79798b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8a79798b) auf [.301 `c5ba68ec9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c5ba68ec943c1d3ab6557c04caab6079fcbfbe47) · [Technik und Quests .300 `0d86a074`](recherche/AVERETH_KORREKTURPATCH_300/README.md) |
| Bühnenreferenz | `experiment/299-living-stage` · [Atlas III `5f7e30487`](recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/atlas-iii/README.md) mit allen Vorarbeiten in .301 enthalten. |
| Handelsreferenz | `experiment/291-trade-stage` · `0c17b4f7` · [freigegebener Stand](recherche/AVERETH_HANDEL_291/PRUEFBERICHT.md). |
| UI-Referenz | `experiment/290-ui-stage` · HEAD `52a197ec` · [Abschlusspaket IV Plus `9e570721`](recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md). Drei spätere Commits ausschließlich Prüfwerkzeuge; Produktdateien unverändert. |
| Kampfkandidat (nicht integriert) | `experiment/combat-commentary` · `9b011d93` · [Fachplan 12](recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md) zur Gegenprüfung. |
| Handelsversuch (nicht integrieren) | `experiment/trade-architecture` · `e3399c5f` · [GPT-Gegenreview](recherche/AVERETH_HANDELSARCHITEKTUR/10_PRUEFUNG.md); Weiterentwicklung soll A0 konsolidieren, kein Prototypmerge. |
| Ausrüstung / Kontext (Referenzen) | `experiment/gear-research` · `0d3af7fb`; `experiment/context-model-architecture` · `c1a49aee`. Nur Streaming und Erinnerungsfilter aus letzterem in .302. |
| Architekturreferenz (inaktiv) | `experiment/287-architecture-simplification` · `d53ae656`, am 14.12. als neuer Standard auf A0 übernommen; AP0 technisch konsolidiert. |
| Aktive Verträge | Engine `4.3.0-c.6.6.302`, Planner `plan-c1.0-atlas`, Narrator `4.3.0-c.6.6.295`, Extractor `extract-6.3-atlas`, Deltas `delta-2.3-atlas`, Brett `board-engine-1` lokal. Vertragsrevisionen gegenüber .300 unverändert; .302 ändert nur Narrator-Presets (Streaming) und den Erinnerungsabruf. |
| Replay | [II-A](recherche/AVERETH_TESTKONSOLIDIERUNG/10_PHASE_II_A.md) trennt drei offene historische Sollvergleiche vom aktuellen Profil. [Die 15 Fehler und Korpusbefunde aus .296](recherche/AVERETH_QUESTFORSCHUNG/12_GEGENREVIEW_INTEGRATION.md) beziehen sich auf den Vorgänger. Kein neuer Batch- oder Modern-Vollvergleich. Keine neue Referenz. Goldreferenz `2d6d393d` (2.235 Batch und 298 Modern). [Handelsfolgen einzeln geprüft](recherche/AVERETH_WERKSTATT_CHARAKTER/REPLAY_293.md). [Kontextänderungen .295](recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md). Die beiden bekannten vale-Fehler und die Hinweise auf unvollständige Archivpfade bleiben bestehen. |

Gleiche Versionsnummer bedeutet nicht gleicher Commit. Lokaler Installations-SHA, ungepushte Arbeit und laufende lokale Prozesse unbekannt.

## Beschlossene Entwicklungsrichtung

[ENT-409–417 / Kanon](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis): Engine für Mechanik, Schutzfolgen, Event-/Fold-Zustand und Weltgedächtnis; Narrator für gewöhnliche Szenen und Details; keine mechanische Micro-Geografie. UI ergänzt Freitext. Keine Save-Migration vor Beta. [Architektur-Spielabnahme User31](testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md).

## Aktive Arbeiten und Freigaben

| Thema | Stand / nächster Schritt |
|---|---|
| **Kampfarchitektur** | [Abschluss III](recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md) und [Fachplan 12](recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md) veröffentlicht; GPT-Gegenreview und Nutzerentscheidungen ausstehend. Adaptive Regie bevorzugt, narrated/mechanical bleiben; natürliche Spielqualität offen. |
| **Handelsarchitektur** | [Forschung](recherche/AVERETH_HANDELSARCHITEKTUR/README.md) und [GPT-Gegenreview](recherche/AVERETH_HANDELSARCHITEKTUR/10_PRUEFUNG.md) abgeschlossen. Fachplan beauftragt, Veröffentlichung zum verifizierten Stand noch nicht belegt. A0-Konsolidierung empfohlen; H1–H22 nicht pauschal freigegeben. Keine Produktänderung. |
| **Ausrüstung** | [Gegenreview und Nutzerentscheidungen](recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md) · ENT-495–498. Forschung abgeschlossen, Designrichtung freigegeben. Qualität und Herkunft kombiniert, etwa 10–16 einfache F/E-Effektvarianten als Orientierung, Auftragsarbeit und später eigenes Handwerk. Nach den beiden Fachplanreviews gemeinsame Schnittstellenabstimmung (ENT-498), danach gesondert beauftragte mechanische Integration. Keine Produktbeauftragung, kein Merge von `experiment/gear-research`. |
| **Bühnenpflege** | [Vergleich und Abnahme](recherche/AVERETH_FEINSCHLIFF_I/README.md) · ENT-490. Frisuren, Cleave-Lichtspur, Kulissenlicht, Stapelmengen, Warenkorb, Inventarsuche, Atlas und Abschied. [Restfragen](recherche/AVERETH_FEINSCHLIFF_I/BESTAND.md) einschließlich Gruppeninszenierung und möglicher Benennung von Arcane Wave. |
| **Lebendige Welt** | [Umgesetzt auf A0](recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md) · ENT-491–493. Gemeinsamer Ortsindex, regionaler Kontext, wissensabhängige Gefahr, zehn weitere F/E-Dungeons und einheitlicher Gildenrang. [Spielerprobe](recherche/AVERETH_LEBENDIGE_WELT/INSTALLATION.md) mit neuer Description, Lore und Preset. |
| **Spielbühne IV Plus** | [Abschlussbericht](recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md) · Nach positivem GPT-Review als Grundlage von Handel .291 auf A0 übernommen. Lokale Installation unbekannt. |
| **Weltkarte Ebene 1** | [Phase 1](recherche/AVERETH_WELTERWEITERUNG_PHASE_1/README.md) abgeschlossen, ENT-478/479. Fünf Reiche und zwei unabhängige Randgebiete; Crownheart am Zusammenfluss, Valedorn Binnenland, keine sechste Großmacht, ca. 1.940 × 1.340 km nur gestalterisch. [ENT-480](ideenregister/REGISTER.md#ent-480) · Beide Kontinentansichten angenommen, dauerhaft erhalten und umschaltbar. |
| **Weltkarte Ebene 2** | [Phase 2 angenommen · ENT-482/483](recherche/AVERETH_WELTERWEITERUNG_PHASE_2/README.md) · [Sieben Kartenpaare](recherche/AVERETH_WELTERWEITERUNG_PHASE_2/GALERIE.md) mit 98 benannten Landschaften, Orts- und Wegverzeichnissen. Beide Ansichten bleiben erhalten. |
| **Atlas · alle vier Ebenen** | [Abnahme und Messungen](recherche/AVERETH_ATLAS/UEBERNAHME.md) · ENT-488 nach GPT-Review und persönlicher Sichtung. Sieben Landesblätter, 98 Landschaften, 392 Teilgebiete, 107 Siedlungen, 132 Viertel, 578 vorbereitete Anlaufstellen. [Frühere Entwurfsprobe](recherche/AVERETH_ATLAS/README.md). |
| **Frühere Ortsstudien** | [Ashbridge und Umland](recherche/AVERETH_WELTERWEITERUNG_PHASE_3/README.md) · [Phase 3B](recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/README.md) mit Heimkehr und Erinnerungen · [Phase 3C](recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/README.md) mit Ortsbüchern, [Galerie](recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/GALERIE.md) und [Autorenarchiv](recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/Kartentisch.html). [ENT-484](ideenregister/REGISTER.md#ent-484) bleibt gültig. |
| **Quests** | [Gildenaufträge F/E](recherche/AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md) mit [dauerhafter Objektidentität und Ortsauswahl](recherche/AVERETH_QUESTFORSCHUNG/14_REVIEW_298.md). [Naturtest](testrun_10b/openrouter-20261216-ui-naturtest/BEFUNDE.md) mit gelungener Signalabgabe und Wegöffnung, Proviant trotz Einkauf nicht anerkannt. Häufigkeiten und Balance offen. Höhere Ränge unverändert. |
| **Heldenatelier** | [Auf A0 übernommen](recherche/AVERETH_WERKSTATT_CHARAKTER/UEBERNAHME.md) · Charakterkarte, Inventar, Spellbook und Plätze öffnen ein Buch mit persönlichem Werdegang. Gemeinsame Anprobe über die Engine. [Entscheidung ENT-489](ideenregister/REGISTER.md#ent-489) · [Freigegebener Prototyp](recherche/AVERETH_WERKSTATT_CHARAKTER/Heldenatelier.html). |
| **Handelsvereinfachung** | [Nutzer-GPT-Feedback](recherche/DISKUSSION_USER_GPT_HANDELSVEREINFACHUNG_20261215.md) · HANDEL-19 / ENT-481. [Handelsprobe 291 · 0c17b4f7](recherche/AVERETH_HANDEL_291/README.md) mit Handel F–S, Anprobe, gemeinsamen Warenkörben, Fundstücken, nachlieferbaren Standardlosen und bezahlten Diensten. [Preisvergleich und Prüfungen](recherche/AVERETH_HANDEL_291/PRUEFBERICHT.md). Nach positivem GPT-Review vom Nutzer freigegeben und auf A0 übernommen. [ENT-486 und fünf Beobachtungspunkte](recherche/AVERETH_HANDEL_291/UEBERNAHME.md). |
| **Laufende Pflege** | Kleine UI-/Mechanikverbesserungen nach Bedarf; keine weitere allgemeine UI-Großrunde. Cleave und Frisuren in .294, Arcane-Wave-Name offen, IMM-Medienprüfung offen. |

**Atlas · [ENT-478](ideenregister/REGISTER.md#ent-478) und [ENT-485](ideenregister/REGISTER.md#ent-485).** Die Ebenen 1 und 2 sind vollständig vorgegeben. Die Ebenen 3 und 4 verbinden feste Orte mit dauerhaft gemerkten Ergänzungen. Eine Karte gleichzeitig, Ansichtswechsel ohne Reise. Spielerwissen, Weltbestand, Weltgedächtnis und Erreichbarkeit getrennt. [Fachquelle](recherche/AVERETH_WELTERWEITERUNG_PHASE_1/03_ATLAS.md).

<a id="stand"></a>

## Letzter belegter persönlicher Usertest

[User34](testrun_10b/user-20261216-071037-298/REVIEW.md) · .298, Alderwatch/Mage bis M78. [Quellenmanifest](testrun_10b/user-20261216-071037-298/MANIFEST.md) und GPT-Review auf main. Separat von den Codex-Kampagnen. Kein Gegenreview im Rahmen von II-B.

### Vorherige Probe

[User33](testrun_10b/user-20261215-024428-290/REVIEW.md) · Bühne II .290, Paketreferenz `4b246b8f`, M0–82, Ashbridge/Mage, L10/F, 212 Gold, 41 Eingaben, 654 übereinstimmende Events. Gilde, Jagd, Gruppen, Dungeonboss, Handel. [Originalmanifest](testrun_10b/user-20261215-024428-290/MANIFEST.md) · [Codex-Gegenreview](testrun_10b/user-20261215-024428-290/CODEX_GEGENREVIEW.md). Feedback größtenteils in III/IV bearbeitet. Kein Installations-SHA. User32/31 und frühere Runs nur bei Bedarf nachlesen.

## Nächste Schritte

**Planung 17.12.2026:** Kampf- und Handelsfachpläne getrennt gegenprüfen, die gemeinsamen Schnittstellen mit Ausrüstung (ENT-498) kurz zusammenführen, dann gesonderte Aufträge für Kampf, Handel und Ausrüstung in dieser Reihenfolge prüfen. Gemeinsame Abnahme; anschließend gezielte technische Konsolidierung (Altcode, Doppelungen, Hardcoding, veraltete Tests, Kontext). Keine neue umfassende Forschungsrunde und keine automatische Integrationsfreigabe. Die [Arbeitsweise zur Forschungsbreite und -tiefe](01_ARBEITSWEISE_GPT_CODEX.md) gilt für Folgeaufträge. [Medien- und Sichtungsindex](recherche/MEDIENINDEX.md) für Bühne, Karten und Animationen.

[Integration .301](recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/INTEGRATION_301.md) durch GPT gegenprüfen. Auf .301 schlagen im vollständigen `test:current` 19 Reise- und Weg-Replays fehl, z. B. `patch5`, `mechnt_waytime` und `naturtest_travel` ([Gegenprobe](recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/07_FORTSETZUNG.md#7-technische-prüfung)); .302 ändert daran nichts. Die Kontext- und Modellforschung ist vorerst abgeschlossen; übernommen sind nur Streaming und Erinnerungsfilter (.302), alles Weitere bleibt auf `experiment/context-model-architecture`. Der abgeschlossene Handelsversuch bleibt separat; keine Übernahme des Parallelprototyps. Für den nächsten persönlichen Test die [ST-Einstellungen .302](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/docs/BUILD_302_STREAMING_ERINNERUNG.md) verwenden. Die persönliche Installation und Spielprobe benötigen eine eigene Freigabe.

[II-B](testrun_10b/openrouter-20261216-ui-naturtest/README.md) abgeschlossen. Gemessener Verbrauch 0,1583425 USD einschließlich Pilot. Beschaffung und Warenidentität, Verkaufsfolgen, NPC-Kontinuität sowie Zeitabhängigkeit der Gruppen-Replays priorisieren. Persönliche Entwicklungsprobe fachlich sinnvoll, keine Installationsfreigabe. [Abdeckung](testrun_10b/openrouter-20261216-ui-naturtest/TESTABDECKUNG.md) vor einer Ablösung prüfen. Zuerst Pilot und Mara einzeln bewerten. Ivo vollständig in der Engine und bis Schritt 292 im frischen Browser wiedergegeben. Linn nur als Präfix. Drei historische Einzelvergleiche bleiben offen. Keine automatische Ablösung bestehender Referenzen.

Die [Installationsanleitung](recherche/AVERETH_LEBENDIGE_WELT/INSTALLATION.md) und das [ST-Paket](recherche/AVERETH_LEBENDIGE_WELT/Avereth-295-ST.zip) gelten für .295. Für die damalige Spielprobe waren folgende Punkte vorgesehen. Besonders die Figuren in Bewegung, Teilstapel, Warenkorb, Wiederöffnen des Atlas, Anprobe, Ortszuordnung und [fünf Handelsfragen](recherche/AVERETH_HANDEL_291/UEBERNAHME.md) beobachten. Besonders auf regionale Unterschiede, frühe Gefahrensignale, Rollenwechsel und Erträge wiederholter Jagden achten.

<a id="maßgebliche-quellen"></a>

## Quellen bei Bedarf

[01 Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [02 Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/register.json) · [06 Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschungsindex](recherche/README.md) · [Runindex](testrun_10b/README.md) · [07 Roadmap / Optionen](07_ROADMAP_NACH_10B_ENTWURF.md).

[Voriger ausführlicher Snapshot mit Entscheidungskennungen, historischen Verträgen, Usertests und Abnahmechronik](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/570506dd1cdcf2be96afcfc57931be40b5892792/03_AKTUELLER_PROJEKTSTAND.md). Keine dieser historischen Etappen ist durch den Chatwechsel wieder beauftragt.
