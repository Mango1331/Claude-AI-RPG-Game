# Avereth Engine – aktueller Projektstand

**02.12.2026 · Build 4.3.0-c.6.6.283 (Fachplan IMM: Hintergründe, Musik, Umgebungsgeräusche) technisch abgeschlossen auf dem Entwicklungsbranch; GPT-Diffreview abgeschlossen (Architektur-GO), Restkorrektur GPT-283-R1–R5 und Gasthaus über den Wirt umgesetzt, gezielter GPT-Gegenreview des Restpatches ausstehend, manuelle Prüfung A1–A12 ausstehend. Installations- und Teststand bleibt .282 mit GPT-282-R1/R2. Keine persönliche Spielfreigabe, keine Beta, kein Produktmerge.**

## Stand

- **Build .283 · Fachplan IMM** ([Abschlussbericht und Installation](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md)): Etappen M0–M6 umgesetzt, Abschlusscommit [`9fce9429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9fce942990b09747224dad56b35086e321700da8) (Paketprotokoll [`b88e9476`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b88e947680436554502e0b95365354b4419ff2b2)). Rein audiovisuelle, lesende Erweiterung: automatische Hintergründe mit Motivfamilien und Rotation (O1-B, O2-B, GPT-IMM-01/02), zwei Audiokanäle mit Vorrangtabellen, Überblendung, Abbruch- und Dynamic-Audio-Schutz (O4-B, GPT-IMM-03/04), aufklappbare Audioleiste (O3-A), lokaler Installer mit Nachweis (GPT-IMM-05). Abnahme nach Fachplan §11.0: T1–T11 grün, `test:ui` 262/262, Medien-Smoke `--mode atmosphere` 50/50, `replay:check` 2.235 und `replay:modern` 298 Fälle ohne Abweichung (Prompt-Fingerabdrücke unverändert). [GPT-Diffreview](recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md) abgeschlossen: GPT-283-R1–R5 (Audio-Lebenszyklus, Installer-Tempdateien/Pfad/Status) gezielt belegt. **Restkorrektur** ([Bericht §12](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#12-restkorrektur-nach-dem-unabhängigen-gpt-diffreview-gpt-283-r1r5-befund-81)) umgesetzt: K1 Audio-Lebenszyklus (R1–R3, Medienbeleg je Element, ein Auswahlweg, Chatwechsel entwertet auch pausierte Kanäle), K2 Installationsschutz (R4 eindeutige exklusive Arbeitsdateien, Benutzer nur direkt unter `data/`; R5 Rückgabewert 1 bei unvollständigen Pflichtdateien), K3 Gasthaus über belegten Wirt rein kosmetisch im UI-Leser ([ENT-399](ideenregister/REGISTER.md#ent-399); `placeTrade` und Content unverändert). Rot/Grün je Befund, gezielt `e11_atmosphere`/`e5_background` 73/73, Projektion/T8 13/13, Medien-Smoke am Produktstand [`e2f1db16`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e2f1db166b09afbd68944e19928af80bb6b90e26) 50/50; mechanische Pfade unverändert, daher kein Replay. **Installationsreferenz [`30186455`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/301864557f340e6f9664e99751de261c7650ebda).** Offen: gezielter GPT-Gegenreview des Restpatches, A1–A12 mit echten Medien; `Install-AverethMedia.ps1` und echte Medienwiedergabe nicht ausgeführt.
- **Produkt .282**: konsolidierter Korrekturpatch K1–K13 nach .281 mit gebündeltem internem Gegenreview, Abschlusscommit [`c31c7847`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c31c78473a542deabe4ee7a60ae6d70b73dc3573), technisch abgenommen ([Abnahme .282](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)). Der GPT-Diffreview war positiv. Die beiden gezielt geprüften Befunde GPT-282-R1 (Kampfhaltung nur mit Angriff bzw. Zusage) und GPT-282-R2 (TAKE-Autorität über die Ware selbst) sind in [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/920d1d7b8e4e5bcf0927bbdf91431c52473b4310) korrigiert ([Bericht §12](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#12-gezielte-restkorrektur-nach-dem-gpt-diffreview-gpt-282-r1-und-gpt-282-r2)). Installationsstand: `920d1d7b`.
- **Repository-Konsolidierung 02.12.2026** ([Bericht](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md)): Infrastruktur, Tests und Dokumentation, **keine Produktänderung** (Diff gegen `920d1d7b` über `src`, `content`, `index.js`, `lorebook`, `schemas`, `presets`, `regex`, `manifest.json`, `style.css`: 0 Zeilen). Ergebnisse:
  - Testprofile, `npm test` = aktueller Produktbestand;
  - aktive Replay-Referenz .282 statt .126-Kette;
  - Standardkampagne `campaign_current`;
  - schlanker aktiver Bestand.

  Die verbindliche Abnahmestrategie steht in [01](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie).
- **Branches:** Bereinigung am 02.12.2026 lokal erfolgreich abgeschlossen (03:38 MEZ). Sieben historische Branches gelöscht, zehn Archiv- und Sicherungstags angelegt; drei dauerhafte Branches und alle zehn Tag-Ziele von GPT direkt auf GitHub verifiziert. [Originalprotokoll](recherche/konsolidierung_20261202/branch_cleanup.json) · [05](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md). Repository-Konsolidierung mit GPT-GO abgeschlossen; keine weitere Bereinigung beauftragt.
- **.276** bleibt der letzte freigegebene Teststand (User21). **User22** lief auf .277; die Korrekturen stecken in .279.

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [`30186455`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/301864557f340e6f9664e99751de261c7650ebda) (Build .283 mit Restkorrektur, Produkt = [`e2f1db16`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e2f1db166b09afbd68944e19928af80bb6b90e26), plus Paketprotokoll und Medienanleitung) |
| Produkt .283 (IMM) mit Restkorrektur, Installationsreferenz | [`30186455`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/301864557f340e6f9664e99751de261c7650ebda) (Produkt [`e2f1db16`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e2f1db166b09afbd68944e19928af80bb6b90e26)); GPT-Gegenreview ausstehend |
| Produkt .283 (IMM), technischer Abschluss | [`9fce9429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9fce942990b09747224dad56b35086e321700da8); Ausgangsstand [`375a9c03`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/375a9c03530f62fe013950ba4bcfdc968c41169d) (Produkt wie `920d1d7b`, plus Konsolidierung) |
| Produkt .282 mit GPT-282-R1/R2, Installationsstand | [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/920d1d7b8e4e5bcf0927bbdf91431c52473b4310); zugleich Commit der aktiven Replay-Referenz und Archivstand aller historischen Tests, Abnahmelisten und Engine-Dokumente |
| Produkt .282, technische Abnahme | [`c31c7847`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c31c78473a542deabe4ee7a60ae6d70b73dc3573) |
| Produkt .281 | [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df) |
| Letzter freigegebener Teststand .276 | [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (User21) |
| Letzter persönlicher Test | User22 auf .277 · [GPT-Erstreview](testrun_10b/user-20261130-195255-277/REVIEW.md) · [Claude-Gegenreview](testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [`c2ddc780`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | Archiv-Tag `archive/product-200-frozen` · [`0cd14806`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b); früherer Branch gelöscht |

`main` ist Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion bestätigen.

## Maßgebliche Quellen

- [Abnahme und Installation .283 (IMM)](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md): Umsetzungsstand M0–M6, Abnahmematrix T1–T11, ausgeführte Prüfungen, Unverändertheitsnachweis, offene A1–A12, Windows-Installation von Engine und Medienpaket, Grenzen, Restkorrektur nach GPT-Diffreview (§12); [Belege](recherche/abnahme_283/README.md).
- [Abnahme und Installation .282](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md): Abdeckungsmatrix K1–K13, S1–S15, E1-B/E2-A/E3-C, GPT-282-01–04, Prüfungen, Promptänderungen je Rolle, Zurückgestelltes, Beobachtungspunkte (§9), Installation (§10), Restkorrektur R1/R2 (§12); [Belege](recherche/abnahme_282/README.md); [Paketprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c31c78473a542deabe4ee7a60ae6d70b73dc3573/avereth-engine/docs/BUILD_282_KORREKTUREN.md).
- [Repository-Konsolidierung und Teststrategie](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md): Testprofile, Replay-Referenz, `campaign_current`, Archivierungen, Branchstand.
- [Design-Kanon](02_DESIGN_KANON.md) · [Arbeitsweise und Abnahmestrategie](01_ARBEITSWEISE_GPT_CODEX.md) · [Register](ideenregister/REGISTER.md) · [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschungsindex](recherche/README.md) · [Testindex](testrun_10b/README.md).
- Fachpläne mit Restumfang: [B](recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) (Paket 3), [C](recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) (C-3 Schritt 3.4, C-4), [D](recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) (D1b–D3), [E](recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) (E2 mit oberen F-Dungeons), [F](recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) (F12/F6 nach Hostmessung), [G](recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md), [I](recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md), [IMM](recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) (bestätigt, ENT-385–393; umgesetzt in .283).
- Die bisherige ausführliche Fassung dieses Projektstands mit den Ständen .276–.281 liegt am Commit [`d5707a88`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5707a88ac8ef0fe29cbc9b34376a0b475171f1c/03_AKTUELLER_PROJEKTSTAND.md). Ältere Meilensteine: [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) und [Forschungsarchiv](recherche/archiv/README.md).

## Nächste Schritte

1. **Natürliche OpenRouter-Abnahme .282:** Claude-Serie abgeschlossen und auf main veröffentlicht ([Bericht](recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md), [Runarchive](testrun_10b/openrouter-20261202-282-naturserie/README.md)); 594 Eingaben, 1,361789736 USD laut Bericht. Unabhängige GPT-Runreviews Warrior/Mage/Rogue ausstehend. User23 nur nach ausdrücklicher Freigabe.
2. **Build .283 (IMM):** Restkorrektur GPT-283-R1–R5 und Gasthaus über den Wirt umgesetzt ([`30186455`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/301864557f340e6f9664e99751de261c7650ebda)); als Nächstes der gezielte GPT-Gegenreview des Restpatches `b88e9476..30186455` ([Bericht §12.7](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#127-schwerpunkte-für-den-gpt-gegenreview-und-verbleibende-grenzen)); danach nur nach ausdrücklicher Freigabe Installation und manuelle Prüfungen A1–A12 mit echten Medien ([Bericht §6, §7](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md)). Keine persönliche Spielfreigabe.
3. **Weitere Etappen** nur auf gesonderten Auftrag:
   - E2 mit oberen F-Dungeons;
   - D1b–D3 nach Bewährung von D1a;
   - F12/F6 nach Hostmessung;
   - B Paket 3;
   - C-3 Schritt 3.4 und C-4;
   - weitere G- und I-Pakete.

   Alle Vorschläge und Entscheidungen stehen im [Register](ideenregister/REGISTER.md); die [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) wählt Richtungen aus.
