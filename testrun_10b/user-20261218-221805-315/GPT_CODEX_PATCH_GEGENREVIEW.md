# U37 – unabhängiger GPT-Schlussreview des Codex-Patches .316

**19.12.2026 · Urteil: persönlicher F/E-Spieltest möglich, keine allgemeine Produktfreigabe. Zwei kleine Nachkorrekturen empfohlen.**

## Referenz und Prüftiefe

- Main vor diesem Bericht: `90458af426585aba66b9e596650f70d8058066e6`.
- Ausgangsprodukt .315: `f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1`.
- Geprüfter Produkt-HEAD A0 (`experiment/211-openrouter-helper-single-runner`): [`2449bca04f95fa7edb65c8144cbcb2e3bf3017f8`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2449bca04f95fa7edb65c8144cbcb2e3bf3017f8), 4.3.0-c.6.6.316, 12 Commits, 83 geänderte Dateien.
- [Auftrag](AUFTRAG_CODEX_U37_PATCH.md), [Originalreview](REVIEW.md), [Codex-Schlussbericht](CODEX_GEGENREVIEW_UND_PATCH.md), [Diff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1...2449bca04f95fa7edb65c8144cbcb2e3bf3017f8).
- 33 U37-Punkte besitzen einen expliziten Status und einen Nachweis bzw. eine Abgrenzung. Gegenprüfung am Vergleich, den zentralen geänderten Engine-/UI-Pfaden und dem vollständigen lokal vorhandenen zweiten U37-Originalexport. 299 lokal vorliegende src-, content- und test-Dateien mit Git-Blob-SHA des Schlusscommits abgeglichen; keine Abweichung. Kein vollständiger Checkout. Keine Produktänderung, kein bezahlter Modellaufruf.
- Getrennt vom [Claude-Audit](../../recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/01_CLAUDE_AUDIT.md), [GPT-Gegenreview](../../recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/02_GPT_GEGENREVIEW.md) und [eigenständigen GPT-Spielstil-Audit](../../recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/03_GPT_EIGENSTAENDIGER_AUDIT.md). Deren Restpunkte sind nicht automatisch durch .316 erledigt.

## 1. Unabhängig ausgeführte Prüfungen

### Originalzustände und Buchungen

Der vollständige U37-Eventexport enthält 186 gespeicherte Blöcke mit 1.924 Events (M0–268). Jeden der 186 kumulativen Präfixe separat mit der .316-Engine gefaltet und mit `validateState` geprüft: **186/186 ohne Invariantenverletzung**. Das belegt Replay-/Save-Kompatibilität für diesen Run, nicht eine neue durchgespielte Kampagne.

Jeweils unmittelbar vor den sechs historischen Vertragsabgaben: `contractReady(s,content,q,{c:true})`, dann `completeContract` mit regulärer Anwendung der Events, erneute Abgabe desselben Vertrags. Alle sechs bereit, vollständig bezahlt und gegen zweite Auszahlung geschützt.

| Originalstelle | Gold | XP (historischer Faktor 1,5) | erneute Abgabe |
|---|---:|---:|---|
| M51 | 30 | 173 | verweigert |
| M101 | 165 | 900 | verweigert |
| M121 | 55 | 225 | verweigert |
| M147 | 370 | 2329 | verweigert |
| M181 | 150 | 900 | verweigert |
| M235 | 400 | 3375 | verweigert |
| Summe | 1170 | 7902 | 6/6 geschützt |

Weitere direkte Proben auf Originalpräfixen:
- M208: fünf aggressive, aufmerksame Wölfe auf LONG. `interceptors` erkennt alle fünf. `playerTurn` mit Sprint auf das Rudel ergibt Initiative, genau eine PC-Sprintaktion und je eine Bite-Aktion aller fünf Wölfe. Kein kostenloser zusätzlicher Szenenschritt.
- Seine anschließende Kampfprobe, erzeugt aus M208 mit normalem Schritt: HUD-`hold` validiert, PC hält, alle fünf Gegner erhalten ihren Turn, Zustand gültig.
- Kontrollierte Variation desselben Kampfzustands: Starter Shortbow und vier Pfeile in den Pack gelegt, Offhand frei. HUD-Waffenwechsel allein: korrekte Inventar-/Encounter-Waffe, Gegnerzüge regulär. Draw + Bow Shot: zwei PC-Aktionen in richtiger Reihenfolge, Pfeilbestand 4→3, gültiger Zustand. Kein vollständiger natürlicher Run; Codex hat zusätzlich die umgekehrte Reihenfolge, konkrete Animation und Schildkonflikt getestet.
- M268: drei lebende Wachen in L2, Shaman-Slot in Abschnitt 3 bleibt ungetroffen. `slotOfSection` gibt den Shaman jetzt trotz lebender Wachen zurück; der Bounty-Vertrag ist zu diesem Zeitpunkt noch nicht bereit. Das bestätigt die Ursache und den korrigierten Zugang. Codex' geskriptete Folgeprobe bis zum Sieg ist nachvollziehbar, aber kein unabhängiger natürlicher N/X-Durchlauf.
- M241 (02:53): an der kartierten Schmiede mit typisiertem Schmied gibt `shopClosed` true; der noch offene gewöhnliche historische Offer `offer.t196.5` wird wegen Schließung abgewiesen. Tagsüber war die vorherige Verkaufsstelle offen. Siehe Gegenprobe CP316-02 für Alt-NPCs.
- M201: historischer `guild.promoted`, bereits Proven. Kein zweiter historischer Aufstieg; UI-Zugang neu.

### Eigene gezielte Regressionstests

```sh
node --test --test-reporter=spec tests/v4/{ap08_field_freetext,gpt300_review,ap11_narrator_context}.test.js tests/unit/contracts.test.js
```

**32/32 bestanden**, keine Skips, keine Fehler, ca. 2,04 s. Enthält den zuletzt korrigierten U37-Test zur gleichen zugänglichen Feldarbeit via Feldaktion und direktem Versuch; schwierige Feldarbeit kann weiterhin scheitern, Übergaben und alte SUPPLY-Verträge bleiben geschützt. Ebenfalls Dungeon-Umgehung/Slot/Clear und Abschnitts-Schema. Weitere ursprüngliche Testdateien waren lokal zunächst durch fehlende historische gzip-Fixtures, Kartenplatten und UI-Abhängigkeiten nicht startbar. Diese Setupfehler sind weder Produktregression noch als bestandene Tests gewertet. Keine eigenständige volle Release- oder Browserprüfung behauptet.

Codex dokumentiert für **genau denselben finalen SHA** 1.111/1.111 Releaseprüfungen in 163 Dateien, 80/80 ST-Schritte (1.19.1, Mock), Offline-Replay ohne Abweichung und das bytegleiche ZIP. Die Zahlen werden hier als Codex-Nachweise gewertet, nicht als eigene Messung; insbesondere ZIP, Chromium, Grafik-/Performancebefunde und echte Modellfehlerraten sind hier nicht nachgeprüft.

## 2. Bewertung des Arbeitsumfangs

| U37 | unabhängige Einschätzung |
|---|---|
| 01–02, 19, 26–27 | Reise-/Bühnenübergang, Bewegung, Quittungen statt Reward-Animation und gespeichertes Tempo sind sinnvolle, thematisch enge UI-Änderungen. Langzeitruckeln auf Nutzer-PC bleibt offen; kein Beleg für vollständige Performance-Lösung. |
| 03–06, 24–25 | Gruppengeometrie und echte Initiative; M208 und Hold unabhängig bestätigt. Keine Art-Zwangsgruppe. |
| 07–09, 12 | Hunt-Shortcut benutzt realen Suchpfad; nur feststehender gewöhnlicher Kontakt lokal kommentiert, offene Weltbefunde bleiben beim Modell. M34 war kein eindeutig anwählbares verlorenes Tier. |
| 10–11 | Board-Diversität als gewichtete Präferenz, kein starres Kontingent; Mengen/KEEP lesbarer. Alte Aushänge und knapper Pool bleiben berücksichtigt. |
| 13–14, 16 | Reale Treffer-/Kampfpraktiken und Erklärungen sind Fortschritt. AGI/Martial, STR-Waffe und schwerer Schutz liefern zusätzliche Wege statt harter Basisklassenverbote. Keine Garantie einer gewünschten Klasse; GV-01/02/03 bleiben, siehe unten. |
| 15 | Korrektur tatsächlicher Figuren-/Zuordnungslücken; neue Rindenwandler-/Dornläufer-Kunst steht aus. |
| 17 | Rüstungsart/MDEF/Sprintkosten sind eine erste echte Entscheidung gegen schwere Rüstung, keine Klassenbeschränkung. Ob 3–5 STA bei den üblichen Pools wirklich merklich sind, muss Spieltest zeigen. CP316-01 beachten. |
| 18 | Waffenwechsel als Minor mit bestehendem Inventar-/Phasenvertrag gelungen; gezielter neuer Nutzen im Rogue-Spielstil. Gelerntes Skill-/Waffenbinding bleibt MV-09, mit Wechsel besonders sichtbar. |
| 20 | Verhandlungszugang und Anfrage ohne Abbuchung sind richtig, aber kein garantierter Rabatt. |
| 21–22, 30 | Atlas öffnet Gebietsreise und Erkundung ohne Gilden-Ziel; `chartedTrip` legt bei beabsichtigtem GO bekannte Karte als berichtete Adresse an, nicht als Besuch oder frei erfundenen neuen Ort. Reguläre Reise/PULSE bleiben zuständig. Unkartierte interne Reisezeit MV-01 separat. |
| 23 | Proven-Promotion per Board verbindet Powerstone, fünf volle Abgaben und Rang mit bisheriger Prüfung. Beide Ränge im Board bleiben richtig. |
| 28 | Letzter Commit wichtig und fachlich richtig: einfacher sicherer DISABLE-Auftrag zehn Minuten, nicht endloser Wurf; schwerere Hindernisse/Tools/Gefahr bleiben echte Checks. 32/32 inklusive neuer Paritätsprüfung. |
| 29 | Öffnungszeiten für kartierte öffentliche Händler grundsätzlich richtig (M241); CP316-02 für Fallback-Alt-NPC. Kein vollständiger Tagesablauf. |
| 31–32 | Bounty ≠ CLEAR jetzt sauberer; Abschnitts-ID, keine freien Dungeon-Wege oder Gegner, Extraktor-Vorgabe. Natürliche N/X-Fehlerquote nicht bekannt. Gefährlicher Rückweg MV-13 nicht mit der normalen Umgehung verwechseln. |
| 33 | Beide Achsen existieren: U37-Patch und getrennte Mechanik-Audits. Nicht als Sammlung aller Auditkorrekturen ausgeben. |

## 3. Zwei zusätzliche konkrete Anschlusslücken

### CP316-01 (P2) – Heavy/Medium-Sprintkosten bei Verfolgung werden umgangen

`src/combat.js`: `sprintAction` zieht die neue Rüstungsbelastung ab. Das ist bei gewöhnlichem Sprint korrekt. `singlePcAction` verzweigt aber einen Sprint näher zu einem zuletzt fliehenden Gegner direkt nach `chase(ctx,act.target)` (~1758). `chase` (~1672) verbucht den einmaligen Escape-Wurf, jedoch keine STA. Die vorausgehende HUD-Prüfung behandelt die Eingabe dagegen als normalen Sprint. Ergebnis bei kontrollierter Variation des M208-Kampfs:
- PC Heavy, STR 10, STA 20; Wolf A auf MEDIUM, letzter gegnerischer Logeintrag `fleeing:true`.
- HUD `{kind:'sprint',dir:'closer',target:wolfA}` akzeptiert.
- Im regulären `playerTurn` kommt ein `kind:'move',chase:true,caught:true`-Record, d100 94, Ziel wird ENGAGED, STA **20→20** statt 20→15.
- Der alte Verfolgungsrollpfad ist gewollt; neu ist aber der Widerspruch zu der in .316 angezeigten Sprintbelastung. Kein zweiter Bewegungsroll, keine große Balanceänderung.
- Mini-Korrektur: bei ausdrücklich Sprint in der bestehenden Chase-Variante dieselbe Prüfung und einmalige Buchung der Rüstungs-STA (oder ausdrücklich andere, konsistente Chase-Anzeige, falls als eigene Regel gewollt). Test Erfolg/Fehlschlag des Chase, Heavy/Medium, niedrige STA; gewöhnliche Bewegung und Escape-Roll nicht unnötig ändern.

### CP316-02 (P2/P3) – öffentliche Ladenzeiten für ältere Gewerbe-Fallbacks nicht gleichwertig

`src/v4/counter.js::tradeOf` akzeptiert bewusst typisiertes Gewerbe oder das bestehende Rollen-/Atlas-Fallback. `src/v4/settlement.js::shopClosed` erkennt dagegen bei nicht projiziertem Angebot ausschließlich `entity.trade`; `trade.js::offerLocationWhy` nutzt diese Prüfung auch für normale nicht-kanonische Angebote. Der projizierte Tresen selbst ist korrekt geschlossen.

An Originalpräfix M241 (Flint & Bell, 02:53) den gespeicherten Verkäufer in einer Kopie nur um `trade` beraubt, ohne Rolle, Ort/Atlas oder andere Kenntnisse zu ändern. `tradeOf` bleibt `smith`, `shopClosed(s,seller,false)` wird false, ein gewöhnliches nicht-kanonisches Angebot desselben Händlers an der Schmiede passiert `offerLocationWhy` (null). `shopClosed(...,true)` bleibt true. Vorhandensein im Originalrun wird nicht behauptet: künstlicher Kompatibilitätsfall, kein beobachteter neuer Nachtkauf und kein vollständiger Buchungstest. Identifiziert aber die widersprüchliche Freigabe am gemeinsamen Ortswächter.

Mini-Korrektur: dieselbe Gewerbe-/öffentliche-Schalter-Zuordnung für projizierte Kasse und gewöhnliches öffentliches Angebot verwenden; nicht jeden anwesenden NPC zum Händler machen, echte private Deals ausdrücklich zulassen. Je ein Test für typisierten und älteren Händler, geschlossene öffentliche Normalangebote, tagsüber, privates Angebot, Inn/Gilde. Keine neue Uhr-/Tagesplanung.

## 4. Sicht des Nutzers und bereits registrierte Restfragen

Die Richtung des Patches passt zum bisherigen Spielziel: weniger Gilden-Zwang, mehr freie Erkundung, kontrollierbare Builds, echte Entscheidungen im Kampf und weniger allgegenwärtige Modell-/Animationsschleifen. Besonders gut ist der Zusammenhang zwischen Nutzung und Anzeige statt rein kosmetischer neuer Optionen.

Nicht mit den zwei neuen Anschlusslücken gleichsetzen, aber für kommende kleine Mechanikpakete relevant:
- MV-09: allgemeine Waffenbindung gelernter Skills inkl. Pfeilkosten; durch Waffenwechsel dringlicher (kein ungewolltes Skillverbot, aber sinnvolle physische Voraussetzungen). Der B4-Test der Plain Attack beweist nicht allgemeine Skillbindung.
- GV-01: tatsächliche normale Bow-Shot-Nutzung wird als `weapon.bow` registriert, fließt nicht als Precision-Evidenz in Richtungsscore ein. GV-02: Mobilitätstrait bietet bedingtes DEF/Resist statt eigenständigem agilen Vorteil; GV-03: aufgeschobenes bereits erzeugtes E-Angebot bleibt eingefroren. Diese sind im separaten GPT-Audit und gehören als kleine Folgeentscheidungen dorthin. Nicht alle drei im selben Balancepatch ungefragt umwerfen.
- MV-01/MV-13: bekannte Reisezeit-/Gefahren-Rückweggrenzen. C/D, Schlachtfelder, neue Assets und generelle Balance bleiben getrennt.
- Eine E-Rüstung ist technisch tragbar, aber U37 beweist nicht, dass die Schutz-/Kostendifferenz für Rogue oder Warrior tatsächlich spannend und ausgewogen ist. Kein Anlass, vor dem nächsten natürlichen F/E-Test erneut tausende Kampfsimulationen zu starten.

## 5. Freigabeempfehlung

**Bedingtes GO für den persönlichen Spieltest auf genau .316/2449bca0**, kein produktweiter Releaseentscheid. Kein schwerer neuer Blocker in den unabhängigen Prüfungen. Empfehlenswert, wenn vor dem nächsten längeren Run ohnehin ein kleines Mechanik-Korrekturpaket ansteht: CP316-01/02 als zielgerichtete Mini-Korrekturen mit Regression aufnehmen; eine vollständige neue Ultra-Runde ist dafür unverhältnismäßig. Wenn der Nutzer jetzt spielen möchte, kann er .316 schon gezielt nutzen und die Grenzen dabei berücksichtigen.

Testvorschlag: XP-Faktor 1, ohne vorgeschriebenen Gildenpfad; Scout-/Hunt-Hinweise in Atlas testen, einen stärkeren Einzelgegner suchen, offen vs. schleichend annähern, Hold und Wechsel in beiden Reihenfolgen, schwere vs. leichte Rüstung vergleichen, später E-Angebote und Gründe ansehen. Bounty ohne CLEAR und Bedienung beim Händler (auch nahe Öffnungsgrenze) prüfen. Lange Session für lokales Ruckeln beobachten. In keinem Fall einen geskripteten Mock als natürliche Spielqualität oder eine finale E-Balance ausgeben.

Keine Produktdatei, kein Entwicklungsbranch verändert. Bericht ist eine unabhängige Dokumentation auf main.
