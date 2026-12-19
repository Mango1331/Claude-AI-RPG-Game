# U38 – GPT-Gegenreview der Claude-Umsetzung .321

19.12.2026 · **Positiv für die technische Basis und die Fortsetzung durch Codex; kein endgültiges Spieltest-GO vor den unten benannten Anschlusskorrekturen.**

## 1. Referenz und Prüfumfang

- main vor Dokumentation: `e7d5b70052bf0998d7193b5ec00f8cea03783d9d`; regulärer A0-HEAD: [`76e88463`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/76e8846327036e0fe2ad6332daa7114797ba2dd0). Produktbasis .320 `b2b42a164781b8c5340970d1a177d211721b8572` → .321: 11 Commits, 59 geänderte Dateien, direkt vorwärts. 59 geänderte Dateien einschließlich neuer Testfixture anhand ihrer Git-Blob-SHA auf dem alten lokalen Prüfsnapshot nachvollzogen. Kein vollständiger frischer Produktcheckout.
- Manifest, package.json und ENGINE_VERSION: `4.3.0-c.6.6.321`; Narrator-Vertragsrevision weiterhin .295. Zwischen dem Release-Stand `b335ad40` und HEAD ausschließlich `tools/st_live/campaign_current_smoke.mjs` (ST-Praxishaken).
- [Auftrag](AUFTRAG_CLAUDE_U38_PATCH.md), [Claude-Abschluss](CLAUDE_U38_UMSETZUNG_321.md), [U38](REVIEW.md), [Codex-Gegenreview](GPT_CODEX_STARTSTILE_GEGENREVIEW.md) und tatsächliche produktive Gegenstellen. Testfixture `tests/v4/fixtures/u38_chat.jsonl.gz` bytegleich zum archivierten U38-Chat: SHA256 `8207e9fd2d20591d0f1eaf5bb2f672a4d3e7384391943a720a0d1075f283df65`. Keine Scheinverifikation auf bloßen Beispielzuständen.
- Eigene Ausführung: **30/30** U38-Tests (`u38_start_styles, bow_growth, awareness, practice, trade, chains, quiver_ui`); **9/9** Munitionsregressionen `cp318_review` inklusive G319-01–03. Zusätzlich 78/78 mögliche geordnungsunabhängige Zweier-Skillwahlen der vier tatsächlich produktiven Startstile mit realer Erstellung: Warrior 21, Mage 21, Rogue Dagger 21, Rogue Bow 15; alle mit richtigem Stil und beiden Skills. Zusätzliche Gegenproben unten. Keine kostenpflichtigen Aufrufe.
- Browser-Testversuch: zunächst fehlende Lab-HTML im lokalen Prüfsnapshot, diese vom exakten HEAD nachgeladen/Hash geprüft; anschließend beide Browserfälle schon beim Chromium-Start gescheitert (Systemsymlink zum nicht installierten Binary). **Keine eigene erfolgreiche Browserabnahme**; kein daraus abgeleiteter Produktfehler. Claudes 1.209/1.209 Release, 81/81 isolierte ST-Kampagne und dokumentierte Browserproben normal/geteilt sind Implementiererbelege, nicht eigene Läufe. Kein redundanter vollständiger Release/ST-Lauf. ZIP-Prüfsumme nicht eigenständig rekonstruiert.

## 2. Ergebnis nach U38

| Punkt | GPT-Urteil |
|---|---|
| U38-01 Startstile | Gut: eine zentrale Datenlesestelle, genau zwei Skills, einmaliges Starterkit, mehrdeutige Poolwahl fragt nach, vier tatsächliche Stile. Sechs-Stil-Fixture ist keine finale kreative Integration. Eigene 78 Paarproben grün. |
| U38-02/06 Köcher/Recovery | Gut: fünfter gemeinsamer Outfitplatz, Vorschau/An-/Ablegen und Refold geprüft. 0-von-N, bereits liegende Pfeile und gesperrte Recovery berücksichtigt; Verlusthinweis in Browserbericht. Keine Rückgewinnungs- oder Preisneubalance. |
| U38-03 Wachsamkeit | Gut: archivierter Rattenfall i62–73 jetzt ein Encounter mit allen vier, eine XP-/Loot-/Munitionsabrechnung, keine unbeteiligten Kreaturen oder ungesehenen getrennten Gruppen zwangsläufig im Kampf. Echte versteckte Eröffnung erhalten. |
| U38-04 Selbstpraxis | Hauptweg gut: PULSE/Abbruch, wirkliche Minuten, Tageslimit und Systempanel ohne obligatorische Narration. **Rest U38-GPT-321-01:** semantisch gleiche Lernhandlung über Freitext wird nicht immer gleich behandelt. |
| U38-05 Warenmengen | Gut: Dorf/Stadt/Großstadt 10/30/60 Standardpfeile zu 1 G, Rationen 3/10/25; Deckel für Spezialware erhalten; 40er Kauf einmal gebucht. Beschaffungskarte und echter Original-Bündelpreis i30 geprüft. |
| U38-07 Bogenentwicklung | Beachtliche Verbesserung: vorhandene Techniken PP, Bow Shot ohne PP-Farm, Durchbruch nach drei harten Kämpfen, echte Ammo-Vererbung, Precision-Karriere, generischer shot-Baukasten. **Rest U38-GPT-321-02/03** zu F→E und Lernquellen. |
| U38-08 Waffenbindung | Gut: tatsächliche Technikmechanik plus explizite Familien statt Textheuristik; Fan of Blades mit Bogen blockiert, nach Dagger↔Bow konsistent in Kampf/Atelier und direkter Praxis; vererbte Bindung validiert. Offhand ist korrekt als offenes Integrationstor CS-01 gekennzeichnet. |
| i120 Boss-Narration | Zustimmung zur Zurückstellung: Original i120 enthält zwei abgelehnte object.new (Münzen, Rüstung) und ein abgelehntes creature.new (fliehende Goblins); keine Phantomware/Phantomgegner gebucht. Kein neuer Narrator-Sondervalidator. |
| Anschlusscheck | Sehr gut: beide systemübergreifenden Ketten real mit Refold getestet. Arbeitsweise 01 ergänzt; kein Voll-Audit für jeden Minipatch. |

## 3. Neue reproduzierte Restbefunde

### U38-GPT-321-01 – P2: Selbstpraxis muss semantisch denselben Handler erreichen

`src/v4/pulse.js:55–56` klassifiziert nur `kind:train` ohne teacher/material als Selbstpraxis; `src/v4/growth.js:489–503` prüft Waffen nur für train, bucht aber auch bekannte `study`-Skills als `growth.session.kind:self` und vergibt dieselben PP. Eigene Probe: Rogue Dagger mit Fan of Blades, auf Starter Shortbow gewechselt; planner-Aktivität `train` Fan of Blades 60 min korrekt abgelehnt, `study` desselben Skills dagegen **60 Minuten +18 PP**, PULSE `reason:learning`, keine Waffenprüfung. Die neue Regel ist dadurch über gewöhnliche Sprachinterpretation umgehbar.

Zweite Probe: Rogue Bow mit Aimed Shot und einem sichtbaren, wachsamen Keiler SHORT ohne laufenden Encounter. `#practice Aimed Shot 1h` verweigert ohne Events (adminBlocked); identische planner-Aktivität train bucht **60 min +18 PP**, PULSE `reason:held`, kein neuer Wurf und keine Unterbrechung. Nicht mit einem bereits laufenden Kampf verwechseln. Die Geschichte kann grundsätzlich auf Bedrohungen reagieren, aber hier sind Zeit/PP bereits gebucht.

**Korrektur:** gemeinsamen Begriff der tatsächlichen Selbstpraxis aus dem Learning-Handler für PULSE, Waffe und Sicherheitsprüfung verwenden. Bekanntes Skill-`study` ohne echte Quelle darf nicht im selben Selbstpraxis-PP-Pfad die Regeln umgehen. Bei anwesender aktiver Bedrohung nicht einfach sichere PP vorab buchen; native und Freitext-Pfade mechanisch zusammenführen bzw. echte gesicherte Beobachtung sauber unterscheiden. Echte Lehrer, Materialien, Lernziele, gemischte Schritte unverändert; keine pauschale Sprachwortliste. Gegenproben: gleicher Skill train/study und #practice, falsche Waffe, draußen/geschützt und vorhandener Feind.

### U38-GPT-321-02 – P2: bestehende Bogenskills erreichen teils keine E-Rang-Evolution

Die alte Metadatenlücke wird durch direkte Starterwahl neu relevant. `ranger.aimed_shot` und `ranger.power_shot` haben weiterhin complexity:null. In `skill_composer.js` fällt das bei defOf auf C1 zurück. Tatsächlicher `developSkill(...,'rank')` auf .321:
- Aimed Shot: LONG + ignores cover = zwei Budgetfeatures, C1 erlaubt höchstens eins.
- Power Shot: E-Basis 24, C1 erlaubt höchstens 18.
- Quick Shot, Twin Shot und Focus Aim rank validiert.
- Zusatzhinweis: Evasive Step (bereits vor .321 vorhanden) scheitert mit 35 % Schadensreduktion an der dynamischen Obergrenze 25 %. Kein neuer Balanceentscheid, aber als finaler Starterpool-Skill mit betrachten.

Engine-Gegenprobe: Rogue mit Aimed/Power Shot, Level 15, P5, je zwei per growth.noted gebuchte qualifizierte Nachweise ohne weiteres Muster. `skillEvidence` liefert **keine Rangangebote**, obwohl `skill_growth.js:155` deren Voraussetzungen sonst erfüllt sieht. Nur in lokaler Arbeitsspeicherprobe C2 für beide gesetzt: beide Validatoren grün und zwei rank-Evidences. Kein Produktwrite.

**Empfehlung:** CS-03 nicht auf Power/Twin Shot beschränken, sondern auch Aimed Shot und die übrigen tatsächlich gewählten Starter auf Kosten, Komplexität, tatsächliche P5→E-Entwicklung prüfen. C2 für Power/Aimed (Twin in Codex-Entwurf C2) ist ein plausibler technischer Kandidat; die 50→75-PP-Schwelle bewusst bestätigen, nicht heimlich ändern. Keine globale Lockerung des Skillvalidators.

### U38-GPT-321-03 – P3: shot-Lernquellen noch nicht vollständig an Sprach- und Angebotspfad angeschlossen

Mechanik und itemProfile für Primer of Shot funktionieren; `src/v4/extract.js` nennt shot bereits. Allerdings nennen `src/v4/planner.js:288` und `content/commands.json` weiterhin nur strike/bolt/guard/ward/mend für neue Techniken. `src/v4/fe_market.js` academy-Liste (deterministische Shopangebote) enthält Ice Bolt, Earth Ward, Light Mend, Wind Strike, **kein shot-Angebot**. Ein vom Erzähler wirklich begründeter Shot-Primer bleibt möglich; ein regulär auswählbarer Kauf bzw. normal interpretierter Bogenunterricht ist so nicht gleich gut belegt. Kein behaupteter Total-Ausfall des Lernens.

**Empfehlung:** Im kommenden CS-02-Paket generischen shot-Lernweg end-to-end mit passendem regulären Quellenangebot/Lehrer, korrekter Planung, Kauf/Quelle, Lernen, Skill-Grant, Bogenbindung und Schuss nach Reload prüfen. Bestehende Quellenmechanik verwenden; nicht zusätzlich ein paralleles form_*-Backend.

## 4. Übergabe an Codex

- A0 .321 als neue feste Basis; kein separater Claude-Korrekturauftrag nötig. Übernahme der ausgewählten sechs Startstile auf demselben Branch erst im gesonderten Codex-Auftrag. Kandidat für .322 nur sofern nächste freie Version.
- Bestehende offene CS-01 (Offhand/Schild als ein gemeinsames gear-aware Prädikat in Kampf, UI/projiziertem Outfit, Praxis, Growth/Validator), CS-02 (konkrete Technikquellen), CS-03 (bewusste Metadaten/PP-Kalibrierung) und Fokus/Runebook aus beiden Reviews schließen. CS-04 ist für gewöhnliche mehrdeutige Poolpaare umgesetzt.
- Achtung bei Integration: `fieldTechniques` erzeugt Twin Fang, Storm Step und Thunderstone zur Laufzeit; `loadContentPack` indexiert diese nach den statischen classes.json-Skills. Ihre finalen Bindungen müssen in der tatsächlich wirksamen Quelle landen, kein gleichnamiger überschriebenener JSON-Eintrag. Der automatisch erweiterte Pool muss exakt dem beabsichtigten finalen Stil entsprechen.
- Neue Gegenproben 01–03 mitnehmen; zusätzlich die von Claude ausdrücklich nicht erledigte Checkout-Browserkette am Tresen und kleine visuelle Mängel (Leer/Shield-Symbol, Negotiate-Umbruch, Fletcher-Überschrift) beim UI-Schliff wenn betroffen. Keine erneute U38-Vollimplementierung.
- Ziel: alle sechs realen Kits/pairs, tatsächliche Start-/Lern-/Growth-/Waffen-/Offhandwege, kompakte Prüfung über Systemgrenzen, Release und Mock-ST am neuen Kandidaten. Kein neuer großer Balance-Lauf vor Userfeedback. i120 bleibt Beobachtung.

**Gesamturteil:** Claude hat den Hauptauftrag und die Arbeitsteilung überzeugend erfüllt. Die technische Grundlage ist gut, inklusive echter Originalfall-Gegenprobe und Anschlussketten. Nicht alle Progressions-/Lernwege sind bereits lückenlos, deshalb bedingtes GO für die Codex-Integration, noch keine endgültige Nutzer-/Produktfreigabe. Keine Produktänderung oder Änderung der persönlichen Installation durch GPT.
