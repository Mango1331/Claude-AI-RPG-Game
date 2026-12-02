# Avereth Engine – aktueller Projektstand

**02.12.2026 · Engine .283 auf `606540fb`, Erzählervertrag .282. IMM und OR282 einschließlich C01-Unterkunft technisch unabhängig geprüft. User23-Korrekturen R1/S14 samt R1-Rest sind ebenfalls unabhängig bestätigt: technisches GO, kein weiterer Pflichtpatch. Ein P3-Anzeigehinweis im historischen `#quests`-Eintrag bleibt Beobachtung. Replay-Referenz-Rebase und neue Installationsreferenz noch offen; keine neue persönliche Spielfreigabe.**

[Neuinstallation und alle wesentlichen Änderungen seit User22](recherche/AVERETH_283_USER23_INSTALLATION_UND_AENDERUNGEN.md) · [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/REGISTER.md)

## Verifizierte Referenzen

Remote-Abgleich für diese Übergabe: main `af1851067ad786263956e17bdd664857cba17146`, Entwicklungsbranch `606540fb841791beb6498a2f0c5109d1f349f640`. Der neue Dokumentationscommit ändert den Produktstand nicht.

| Zweck | Belegter Stand |
|---|---|
| Einziger fortlaufender Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [`606540fb`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/606540fb841791beb6498a2f0c5109d1f349f640) (User23-Korrekturen R1/S14 und R1-Rest auf `8e94fc35`; Engine weiterhin `4.3.0-c.6.6.283`) |
| Technisch gegengeprüfter aktueller Produktstand | `606540fb`; User23 R1/S14 einschließlich Restkorrektur technisch bestätigt. Engine .283, Narratorrevision .282. Keine persönliche Spieltestfreigabe daraus |
| Bisherige Installationsanleitung für User23 | `8e94fc35`; eine neue gepinnte Anleitung nach Replay-Referenz-Rebase noch offen |
| Vorheriger reiner IMM-Korrekturstand | `6699fb75`, Produkt `9c25d4ea`; vollständig im neuen Gesamtstand enthalten |
| Mechanische Basis vor IMM/OR282 | `.282` mit GPT-282-R1/R2 · `920d1d7b` |
| Vorheriger persönlicher Test | **User22 auf .277**, Produkt `cd5a9536`, Werkzeug-HEAD `27bd6846`; [Originale/Manifest](testrun_10b/user-20261130-195255-277/README.md), [GPT-Review](testrun_10b/user-20261130-195255-277/REVIEW.md), [Claude-Gegenreview](testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) |
| Letzter archivierter persönlicher Test | **User23 .283**, M0–M44, Seed 1729107970, [Originale und GPT-Review](testrun_10b/user-20261202-141141-283/README.md); installierter Commit nicht eindeutig belegt |
| Zuvor ausdrücklich freigegebener persönlicher Teststand | `.276`, `d2a4ba58`, User21; historisch, keine aktuelle Installationsempfehlung |
| Tatsächlich aktuell im persönlichen SillyTavern installiert | Build .283 im User23-Export belegt; exakter installierter Commit unbekannt, Anleitung `8e94fc35` |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity`, `c2ddc780`; keine fortlaufende Entwicklung |
| main | Dokumentation und Originalarchive; Produktcode ausschließlich auf dem Entwicklungsbranch |

<a id="stand"></a>

## Abgeschlossene Etappen seit User22

- **.278/.279/.280:** Reisefenster, offene Stadtorte, Wache/Unterstand und NPC-Geschichte; User22-Korrekturen bei Namen, Partyverhandlung und erreichbaren Kampfzielen; konsolidierte technische Gegenreviewkorrekturen. [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md).
- **.281:** konsolidierte Implementierung in 15 Etappen mit gestuftem Kontext/Katalog, B Paket 2, C-1 bis C-3 im beauftragten Umfang, Ankerkern/D1a, G-K2/I-P3, Handel, Kampf, Reise und Lernen. Claude-/GPT-Gegenreviews gemeinsam abgeglichen; Rest in .282 bearbeitet. [Abnahme](recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md), [konsolidierter Restabgleich](recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md).
- **.282:** K1–K13, S1–S15, E1-B/E2-A/E3-C und GPT-282-01–04 umgesetzt bzw. geschützt; GPT-Diffreview positiv, GPT-282-R1/R2 in `920d1d7b` korrigiert. [Abnahme/Installation](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md).
- **Repository-Konsolidierung:** drei dauerhafte Branches, Archivierung, aktuelle Testprofile, aktive Replay-Referenz .282 und Standardkampagne `campaign_current`. GPT-verifiziert, kein weiterer Bereinigungsauftrag. [Bericht](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md), [Branch-/Tagbelege](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md).
- **IMM .283:** automatische Hintergründe, Musik/Umgebung, Audioleiste und lokaler Medieninstaller. R1–R7 und Gasthaus über belegten Wirt korrigiert; unabhängiger Abschlussreview mit eigenen 37/37 Tests, vier neuen Regressionen am alten Code rot und beiden ursprünglichen Gegenproben grün. **Technisches GO**, reale Medien/Windows/Autoplay noch offen. [Abnahme und offene A1–A12](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md), [GPT-Abschluss §7](recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md#7-abschlussreview-r6r7-am-02122026).
- **OpenRouter-Serie .282:** A–C mit zusammen 594 neuen Eingaben und 1,361789736 USD, Originale unverändert archiviert. Drei GPT-Einzelreviews, gemeinsamer Abgleich, menschliche Spielweise/HUD und KI-Runner-Effekte getrennt bewertet. [Serie](recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md), [Archive](testrun_10b/openrouter-20261202-282-naturserie/README.md).
- **OR282 auf .283:** Registrierungszahlung, Paketidentität/Unterkunft, Partyabrechnung und lokaler Bewegungsvertrag korrigiert (`825860c6`, C01-Rest `8e94fc35`); Auswertung getrennt (`643fc298`). GPT-Gegenreview zunächst 103/103 gezielte Tests, ein C01-Rest; Abschluss 25/25, Rotprobe und Originalgegenproben einschließlich Fold/Unterkunft/Rast grün. **Technisches GO, kein weiterer Pflichtrest.** [Review §15–§17](recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01).

Die abschließende Core-Suite 3654/3654 und der Replaylauf für `8e94fc35` sind Implementiererangaben (§16); GPT führte die genannten gezielten Gegenprüfungen selbst aus. Technische Abnahmen und die .282-OpenRouter-Serie belegen keinen persönlichen .283-Test und keine natürlich gemessene Verbesserung nach OR282.

## Nächste Schritte

1. **User23-Korrekturen abgeschlossen:** [GPT-Restabnahme](testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md#gpt-restabnahme), Produkt [`606540fb`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/606540fb841791beb6498a2f0c5109d1f349f640).
   - R1: formaler Zielstand für READY; gemeinsame Notizprojektion für Narrator und `#quests`, auch nach erneutem Offen. S14: gültige vorhandene Einstiegsjagd vor vermeidbarer Reparatur.
   - GPT: eigene Restprobe unverändert Rot auf `63c3aaf9`, Grün auf `606540fb`; 25 gezielte Prüfungen grün, zuvor 38 zum ersten Korrekturstand. Technisches GO, kein weiterer Pflichtrest.
   - P3-Beobachtung: `#quests` kann bei bereits korrekt abgeschlossener Bergung eine alte Fortschrittsnotiz als „open again“ zeigen; Abschluss und einmalige Auszahlung bleiben korrekt. Keine weitere Korrekturschleife dafür.

   Nächster Schritt: dokumentierten Replay-Referenz-Rebase abschließen und neue Installationsreferenz pinnen; keine neue Vollabnahme nur dafür. Performance (sperrende Extraktion, Ziel unter 60 s bis zur nächsten Eingabe) bleibt gesonderter Forschungsauftrag.
2. **IMM im Spiel praktisch prüfen:** Dateien/Installer, erster Ton, Bild-/Klangeindruck, Titelwechsel, Stumm/Sperre, Dynamic Audio, Reload/Revision. Funktionierende Bilder/Musik sind in User23 persönlich berichtet, die offenen [A1–A12](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#6-offene-manuelle-prüfungen-a1a12-nutzer-echte-medien-neue-kampagne) bleiben bis zu tatsächlichen Nutzerbelegen offen.
3. **Beobachtung statt neuer Patchschleife:** natürliches Reise-/Spieltempo, lokale Bewegung vs. Reise, NPC-Kontinuität, Handel/Unterkunft und Partyabrechnung. §13/§17 trennt KI-Wachschleifen, erfundene Ausrüstung und fortsetzbare Prosaabweichungen von belegten Zustandsfehlern. Neue Wortlaute allein eröffnen keine weitere Korrekturrunde.
4. **Technischer Dokumentationsrest:** Replay-Referenz-Rebase nach OR282 durch den Implementierer noch nicht veröffentlicht. Keine Spielstands-/Installationsvoraussetzung. Keine neue Vollabnahme nur dafür und keine kostenpflichtige Providerprobe ohne aktuellen Auftrag/Budget.
5. **Nächster Upload:** weitere User23-Zwischenstände im bestehenden Runordner nach [01](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf); tatsächlichen Commit, Originale und spontanes Feedback sichern, kumulative Zwischenstände nicht doppelt zählen.

Keine allgemeine Produktfreigabe, keine Beta, kein Produktmerge. Spielstandskompatibilität/Migration über Builds hinweg bleibt vor Beta nicht erforderlich. Budget und etwaige neue Produktarbeiten werden nicht aus alten Chats fortgeschrieben.

<a id="maßgebliche-quellen"></a>

## Späterer Vorrat

Weiterhin nur nach gesondertem Auftrag: E2 mit oberen F-Dungeons, D1b–D3 nach Bewährung von D1a, F12/F6 nach Hostmessung, B Paket 3, C-3 Schritt 3.4/C-4 und weitere G-/I-Pakete. [Register](ideenregister/REGISTER.md) enthält den getrennten Entscheidungs- und Umsetzungsstand, [07](07_ROADMAP_NACH_10B_ENTWURF.md) die strategischen Richtungen.

Die ausführliche Übergabefassung vor dieser gebündelten Aktualisierung bleibt unter [48905068](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/48905068a000f1920d2296b120106befb1903815/03_AKTUELLER_PROJEKTSTAND.md) erhalten, die ältere .276–.281-Fassung unter [d5707a88](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5707a88ac8ef0fe29cbc9b34376a0b475171f1c/03_AKTUELLER_PROJEKTSTAND.md). Originalpfade, Prüfbelege und frühere Entscheidungen bleiben unverändert erreichbar.
