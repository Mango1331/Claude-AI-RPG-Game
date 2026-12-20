# U40 · A0 .334 · Korrekturen und eigene Gegenreview

20.12.2026 · **Kandidat zur GPT-Gegenreview. Keine persönliche Spieltestfreigabe.**

[Produktcommit `af46ae90d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c) · [vollständiges ZIP](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c.zip) · [Änderungen gegenüber .333](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/c4b17571ccfc50b50a1566b3cfc5236309d60f1f...af46ae90d007f8c9f2d65d8cf49f69744f0efb4c)

Produktlinie `experiment/211-openrouter-helper-single-runner`, Build `4.3.0-c.6.6.334`. [GPT-Befunde](REVIEW.md), [Originale](originale/MANIFEST.json) und [persönlicher Eindruck](originale/Userfeedback%20Spielgef%C3%BChl%2820261220-192643%29.txt) bleiben unverändert.

## Urteil für die Gegenprüfung

Die fünf beauftragten Befunde sind im Kandidaten bearbeitet. Der größte Unterschied im Kampf zeigt sich bei M59. Wer offen in die Galerie zurückkehrt, steht jetzt drei aufmerksamen Käfern gegenüber. Ein echter Schleichwurf kann weiterhin den ersten Schuss gegen ein einzelnes Ziel ermöglichen. Beim Fund in M112 darf erst ein positiv als lebend gemeldetes Tier ein Kampfziel werden.

Die Atlasprobe präzisiert den ursprünglichen Befund. Alle 77 öffentlichen Gebietsziele im letzten Spielstand waren bereits auf .333 über die Reiseengine erreichbar. Die Bedienung hing vom Kartenfokus ab. Der Auftrag ändert ausdrücklich auch die frühere Wissensgrenze für die Reiseplanung.

**U40-05 bleibt offen.** Keine neue Jagdaktion, Population, Beute-, Balance- oder Questregel. Die wiederholten erfolglosen freien Jagdversuche bleiben daher als Spielgefühlproblem bestehen.

## 1 · Normaler Eintritt, Schleichen und Gruppenreaktion

`src/v4/world.js`, `living.js`, `group_combat.js`. Die normale Bewegung löschte die Tarnung korrekt. Die Gruppe behielt aber die frühere Einstufung `threat:false` und die neue Antwort durfte alle wieder als unaufmerksam darstellen. Dadurch griff weder die Gruppenreaktion noch der U38-Mechanismus für weitere nahe Gegner.

Nach einer normalen bestätigten Ankunft werden sichtbare Gegner des aktiven Dungeonabschnitts nach der Besetzung und Positionierung aufmerksam. Verdeckte oder vollständig gedeckte Akteure, Geflohene und zurückhaltende Absichten sind ausgenommen. Die Engine erzwingt keinen Angriff. Der Narrator erhält die Regel und bei abweichender Wahrnehmung eine Korrektur. Ein gewählter Schleichschritt läuft weiter über den vorhandenen Vergleichswurf.

Beim Angriff kann eine feindliche, gemeinsam anwesende Slotgruppe trotz alter passiver Sichtungsmeldung reagieren. Die Ausnahme prüft gemeinsame Gruppe und Dungeon, Instanz, Ebene, Zyklus und Begegnung. Sie ist kein allgemeiner Alarm für alle weit entfernten Tiere.

| Gegenprobe | .333 | .334 |
|---|---|---|
| M31/32, bewusstes Schleichen, erfolgreicher Wurf 14 | Drei unaufmerksam, Spieler verborgen | Unverändert. Beim hypothetischen Power Shot kommen die zwei anderen erst infrage, wenn der Kampf nach der Eröffnung weitergeht |
| M57/58, normal zurück, LONG, keine Deckung | Drei unaufmerksam | Drei aufmerksam, kein erzwungener Angriff |
| M59, gleicher Power Shot auf A | Spieler und A, Hinterhalt | Spieler und A/B/C, regulärer Beginn |
| Originalzustand M58 ohne erneute Ankunft | Kein Beitritt | Zwei Beitritte beim Angriff, auch mit alter passiver Markierung |
| Abgetrennte oder voll gedeckte unaufmerksame Mitglieder | Kontrollfall | Beide bleiben draußen |

Bei M32 wurde für den neuen Vertrag nur das Leben der drei im Original lebenden Käfer bestätigt. M58 läuft mit den unveränderten Positions- und Wahrnehmungsdeltas. Die Rechenprobe beginnt jeweils vor dem Eingriff. Die historischen Einzelkämpfe danach wurden nicht in den geänderten Verlauf eingespielt.

**U38-Gegenprobe.** Die vierte ungruppierte Ratte auf MEDIUM reagiert weiterhin. Ein erster Entwurf schloss auch einen bereits alarmierten Gegner in einem anderen Bereich aus. Der bestehende U38-Test deckte das auf. Die zusätzliche Nahbereichsregel unterscheidet wieder nach Wahrnehmung. Der ältere Geometrietest benutzte für neutrale Tiere einen feindlichen Dungeonslot. Er prüft jetzt beide Zustände getrennt und behält die Kolonie- und Fluchtproben.

## 2 · Pfeile auf der Bühne

Die Ergebniskarte verschwand nach einer anderen Auswahl. Der Bodenbestand blieb korrekt. Die normale Aktionsreihe in `src/ui/stage/surface.js` liest die Pfeile am aktuellen Ort aus derselben Funktion wie Köcher und Bergung. Sie sendet den bestehenden Befehl `#quiver recover`. Kampf, anstehender Kampf und Gegner in Reichweite sperren die Aktion weiterhin.

Bei M52 nach dem Königin-Sieg, M54 nach der Passivwahl und M56 nach den Statpunkten liegen jeweils zwei Standardpfeile am Ort. Der Browser zeigte den Button an allen drei archivierten Ständen. Bei M56 Inventar geöffnet, geschlossen, Fenster verkleinert und eingesammelt. Genau ein `ammo.recovered`, anschließend kein Button. Auch nach Ortswechsel M58 und in der Gegenprobe mit künstlich hingelegten Pfeilen neben aktiven Gegnern kein Angebot.

[.333 nach Statpunkten](bilder/gather-333.png) · [.334 gleiche Szene](bilder/gather.png) · [Nach Inventarwechsel, 980 × 720](bilder/gather-small.png)

## 3 · Lebendfang

Bei M93 erzeugte die Feldaktion den richtigen Fangwurf, aber keine eigene Bühnenregie. Das Check-Ereignis trägt beim Fang zusätzlich die Ziel-ID. `frame.js` verwendet den Zustand vor der Buchung für die Figur, auch wenn sie bereits in Gewahrsam ist. Das Netz umschließt das Tier bei Erfolg, fällt bei Misserfolg daneben. Die kurze Einblendung räumt sich selbst ab. Bei reduzierter Bewegung bleibt die Aussage statisch.

| Probe ab M92 | Ergebnis | Bild |
|---|---|---|
| Originalseed 350007905, Zähler 15, AGI 35, 92,11 %, Wurf 49 | Erfolg, Gewahrsam beim Spieler, Figur verlässt die Szene | [Fang](bilder/win.png) |
| Kontrollvariante mit demselben Seed, nur Zähler 26, Wurf 95 | Fehlversuch, Tier bleibt vor Ort | [Fehlversuch](bilder/miss.png) · [Panelpfad, 980 × 720](bilder/miss-small.png) |

Die Prüfung erfasste zusätzlich die laufende Netzanimation im Browser und deren Ende. Bei reduzierter Bewegung gab es keine Netzanimation. Die vier Questabgaben einschließlich M105 sind im Original-Fold enthalten. Eine neue vollständige Questkampagne wurde nicht gespielt.

## 4 · Öffentliche Orientierung und Gebietsreise

**ENT-491 geändert.** [Designkanon](../../02_DESIGN_KANON.md) und [Entscheidungsregister](../../ideenregister/REGISTER.md#ent-491) unterscheiden Schätzung und bestätigte Gefahr. Die Projektion setzt erst auf bereits öffentlich sichtbaren Landschaften und Teilgebieten des erschlossenen Landes an. Keine neue Wissensbuchung beim Betrachten. Die Oberfläche zeigt den Schätzwert in der Liste und im Gebietsblatt. Verlässliche Berichte und Erkundung bleiben separat als Bestätigung erhalten.

Für Teilgebiete gilt die vorhandene Gefahrenstufe. Für Regionen ohne eigenen Wert verwende ich den oberen Median der öffentlichen Teilgebiete. Das ist eine Anzeigeentscheidung, kein zusätzlicher Gefahrenwurf. Die empfohlenen Stufen folgen den normalen Gebietsprofilen. Bei Teilgebieten zählen lokale und regionale Profile. Überlappende oder angrenzende Bereiche werden zusammengefasst, Lücken bleiben sichtbar. Kein Spielerlevel, keine besondere Beute, keine seltenen Individuen oder geheimen Orte gehen in die Anzeige ein. Gefahr und Stufenbereich messen verschiedene Dinge. Eine hohe Gebietsgefahr kann auch bei niedrigen typischen Stufen vorkommen.

Gebundene Gebiete verwenden ihre bestehende Reiseoption im Gebietsblatt. Für unbesuchte Flächen ohne Ortsbindung bleibt `chartedTrip` zuständig. Beide zeigen die Planung samt Schleichwahl. Die Karte selbst zu öffnen oder ein Gebiet anzusehen beginnt keine Reise. Erst die Wahl erstellt den [Entwurf zum Absenden](bilder/draft.png).

| M126, jeweils ab Fallen Meridian | Karte | Gesamtzeit | Verlauf der Engineprobe |
|---|---|---:|---|
| [Quillpine](bilder/cael-01.png) | Region, unbesucht | 390 min | PULSE-Stopp bei 294, fortgesetzt |
| [Inkblack Ridge](bilder/cael-01a.png) | Teilgebiet, unbesucht | 490 min | Stopp bei 294, fortgesetzt |
| [Spring Hills](bilder/cael-05.png) | Region, besucht | 285 min | Direkt, kein PULSE-Wurf |
| [High Prism](bilder/cael-05b.png) | Teilgebiet, besucht | 415 min | PULSE-Wurf, direkt angekommen |
| [Bleak Halo](bilder/cael-03a.png) | Teilgebiet, unbesucht | 695 min | Stopp bei 294, fortgesetzt |

[Bleak Halo auf .333](bilder/cael-03a-333.png) zeigt die bereits vorhandene Reise und die fehlende Schätzung. In .334 steht dort „Danger very high · Recommended Lv 12–17 (estimate)“. Auf beiden Builds wurden alle fünf Ziele im Browser bis zum Aktionsentwurf gewählt. Getrennt davon wurden die geprüften Aktionen mit lokalen, leeren Antwortdeltas über `playerTurnV4` und `replyTurnV4` bis zur Ankunft gerechnet. Nach Stopp jeweils die echte Option „Continue to …“. Alle 77 sichtbaren Gebietsziele in M126 bestehen die Aktionsvalidierung, davon fünf gebunden und 72 per Karte. Kein Anspruch auf 77 persönlich durchgeklickte Reisen.

## 5 · Schon tot aufgefundene Tiere

M112 meldete einen getragenen Körper über dieselbe strukturierte Zeile wie ein lebendes neutrales Tier. Die Beschreibung enthielt die Todesinformation, die Engine hatte nur die Angreifbarkeit eines lebenden Akteurs. M113 brachte dadurch 420 Kampf-XP.

`extract-6.6-life` und `delta-2.5-life` verlangen `creature.life`. Nur `alive` darf einen Akteur anlegen oder zurückholen. `remains` und `unknown` bleiben Umgebung ohne Kampfeintrag. Fehlende und ungültige Werte werden abgewiesen. Das gilt auch beim direkten Einspielen der alten unbestätigten M112-Deltas. Tote werden dadurch weder als Kill noch als kostenlose Trophäen gebucht. Der bestehende Tod eines bekannten Gegners bleibt ein eigener Vorgang.

Der erneute Angriff mit exakt dem M113-Ziel erzeugt ohne Lebensbestätigung, mit `remains` oder mit `unknown` weder Kampf noch XP, Gegenstände, Pfeilbergung oder Queststatuswechsel. Die bewusst gegensätzliche Kontrollprobe markiert dasselbe Objekt bei unveränderter Beschreibung und ID als `alive`. Damit ist es trotz `threat:false` angreifbar. Das belegt die strukturelle Unterscheidung und zeigt zugleich die Grenze. Eine explizite Fehlklassifikation als lebend durch das Modell bleibt möglich. Ein weiterer Test verwendet ein neutrales Reh, eine ferne Sichtung und mehrere bereits tote Tiere. Keine Schlüsselwortliste.

## 6 · Prüfbelege und verbleibende Grenzen

- [Release-Protokoll](nachweise/release.json) am sauberen Produktcommit. **1.436 von 1.436 Tests**, 203 Dateien, keine Auslassung, 185,15 s. [Registerprüfung](nachweise/register.txt) erfolgreich.
- [Engineprobe](nachweise/engine334.mjs) mit [Ausgabe .333](nachweise/engine-333.txt) und [Ausgabe .334](nachweise/engine-334.txt). Für beide Stände 127 Chatpräfixe gefaltet und validiert, 88 Exportzeilen mit 973 Events verglichen. Historische Buchungen bleiben erhalten, einschließlich der falschen 420 XP. Kein rückwirkender Save-Eingriff.
- [Browserprobe](nachweise/stage334.mjs) mit [Ausgabe .333](nachweise/buehne-333.txt) und [Ausgabe .334](nachweise/buehne-334.txt). Chromium mit echter Stage, Composer, Content und Engine in der Projekt-Testumgebung. Die Bilder sind neue Reproduktionen, keine Aufnahmen der persönlichen Sitzung. Die Originalpräfixe bilden Level-up und Verteilung ab. Die Klicks im Inventar, Sammlung und Atlas erfolgten im Browser.
- [Zusatzprobe für den lokalen Panelpfad](nachweise/catch334.mjs) und [Ausgabe](nachweise/fang-panel.txt). In einer separaten Kopie des Kandidaten wurde nur der Aufruf des Test-Helfers `tests/helpers/stage_browser.js` von `stage.book(chat,index,true)` auf `stage.book(chat,index,false)` gestellt, wie beim lokalen Systempanel. Der Produktcode blieb identisch.
- Kein persönliches Profil, kein neuer Live-SillyTavern-Durchlauf, keine Modellaufrufe und keine Massensimulation. Die Verständlichkeit des neuen Extractorvertrags für ein konkretes Live-Modell ist offen. Die Fangeinblendung verdeckt auf schmaler Bühne kurz Teile des oberen HUD. Die Aktionszeile bleibt frei. Für die GPT-Gegenprüfung besonders die regionale Schätzung, die Grenze zwischen Slotgegner und neutraler Gruppe sowie die Behandlung unbestätigter Lebenszustände prüfen.

### Reproduktion

Node 24.22.1, Playwright und Chromium wie im Projekt. Im jeweiligen Produktordner `avereth-engine` ausführen. `U` auf den absoluten Originalordner dieses Tests im separaten main-Checkout setzen. Die Skripte werden über stdin gestartet, damit ihre Importe auf den jeweils geprüften Produktstand zeigen.

```bash
export U="/pfad/zu/main/testrun_10b/user-20261220-191349-333/originale"
export SHOTS="$(mktemp -d)"
node --input-type=module < "$U/../nachweise/engine334.mjs"
node --input-type=module < "$U/../nachweise/stage334.mjs"
npm run --silent test:release -- --json
```

[Zurück zum Projektstand](../../03_AKTUELLER_PROJEKTSTAND.md)
