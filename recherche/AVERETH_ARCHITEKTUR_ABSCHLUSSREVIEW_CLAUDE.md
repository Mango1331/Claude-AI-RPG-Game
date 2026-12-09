# Avereth – Unabhängiger technischer Abschlussreview der Architekturtransformation (Claude)

**09.12.2026 · Prüfobjekt:** Pakete 1–5 auf `experiment/287-architecture-simplification`, Stand `e8b14676` (letzte Produktänderung `720e7466`) · **Vergleich:** P2 `ca87eeba`, `.287`-Replay-Referenz `b4abc8ab`, A0 `851f6278` · **Maßstab:** [§13 Fachplan](AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13--abschlussfassung-des-architekturfachplans) mit den [Nutzerentscheidungen §14](AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md), ENT-409–417 · **Berichte:** [Paket 1](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_1.md) · [Paket 2](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_2.md) · [Pakete 3/4](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_3_4.md) · [Paket 5](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_5.md) · [Kanonentwurf](AVERETH_ARCHITEKTUR_KANONENTWURF.md)

**Rolle:** Dieser Review ersetzt die für Codex/Astra vorgesehene technische Gegenprüfung. Er ist eigenständig und übernimmt keine Bewertung der Paketberichte ungeprüft.

**Rahmen:**
- Eigene Node-Läufe in lokalen, temporären Worktrees.
- Gegenproben als nicht versionierte Prüfdateien, nach dem Review gelöscht.
- Keine Provideraufrufe (0 USD).
- Keine Änderung an Produktcode, Referenzen, Tests oder dem Experimentbranch.
- Keine Host-Smokes.

## Ergebnis in Kürze

**NO-GO für natürliche Modelltests auf `e8b14676`.**

**GO nach einer engen Korrekturrunde 1 (§13.10.4)** für die drei P1-Befunde:
- **CLAUDE-ARCH-R01:** Bei einer Reise, die an Begleitung, Zustimmung oder einer Vorbedingung hängt, bucht die Engine abhängige P-Schritte am Ziel über die Standardankunft. Das gilt auch, wenn die Antwort die Bedingung weglässt. §13.4.2 und §14 Nr. 2 verlangen das Gegenteil; P2 hat es verhindert.
- **CLAUDE-ARCH-R02:** Ein Schlaf nach einem nur bedingten Kauf am Ziel wird mit dem Spielerzug gebucht, obwohl der Kauf noch offen ist. Das ist der Originalfall b18-rogue#267: 668 Minuten Schlaf mit Erholung, ohne gekauften Schlafplatz. Die Engine beschreibt diesen Fall im eigenen Kommentar als wartend; P2 hat ihn abgelehnt.
- **CLAUDE-ARCH-R11:** Derselbe Mechanismus verursacht den offenen P-Befund W-rueckkehr-npc-identitaet. Eine nahe Suche nach einem neuen Ort („I look for a smithy“) bucht einen Wechsel in eine andere Siedlung mit 60 Minuten Reise, wenn die Ortszeile der Antwort eine fremde Siedlung als Elternort nennt. Die Engine hatte dem Erzähler „here in Glassmere“ gesagt. Mit `relation: "search"` greift der Wächter für Überreichweite bereits; beim einfachen `go {new}` fehlt er. Das widerspricht §13.4.3.

Alle drei Befunde haben eine kleine, lokale Korrektur mit klarer Gegenprobe. Eine neue Fachentscheidung brauchen sie nicht.

Die Zielkorpusprüfung zeigt außerdem, dass die Quoten 6/9 (Wiederherstellung) und 2/2 (korrekte Ablehnung) nicht belastbar sind (§7, R13). Das ändert das Urteil nicht, weil diese Zielwerte erst in Stufe 5 gemessen werden.

**Sonst bestätigt der Review die Abnahme von Paket 5 im Kern:**
- Alle 514 mechanischen Replayabweichungen sind einzeln erklärbar. Außer R02, R03 und R05 zeigt keine eine Fehlbuchung.
- Keine gelöschte Prüfung sicherte eine P-Zusicherung, die heute ungesichert wäre. Zwei als erhalten ausgewiesene Zusicherungen laufen allerdings leer (R07).
- Adapter liegen nur in `tools/` und `tests/`.
- Der Produktstand ist zwischen `720e7466` und `e8b14676` unverändert.
- Die Referenzen reproduzieren.

Die übrigen Befunde sind P3: Dokumentation, Testlücken und Vertragshinweise. Einen P0-Befund gibt es nicht.

## 1. Geprüfte Stände

| Stand | Commit | Geprüft |
|---|---|---|
| A0 | `851f6278` | `action_persistence.js` bis `e8b14676` unverändert (`git diff` leer) |
| `.287`-Replay-Referenz | `b4abc8ab` | Worktree; Basis der Konsolidierung (§11) |
| P2 | `ca87eeba` | Export als Gegenstand für Querproben (Jagd, Reise, Schlaf, Handel) |
| Ende P3/4 | `5ba2a922` | Log und Bericht |
| GPT-P34 | `dd8336f7` | Gegenfälle `arch5_gpt_p34` grün (§11) |
| Rückbau | `5f70921e` | gelöschte Prüfungen einzeln gegen den Vorstand gelesen (§3) |
| Letzte Produktänderung | `720e7466` | Worktree; Konsolidierung gegen `b4abc8ab` nachgespielt (§11) |
| P5-Ende | `e8b14676` | Worktree; Hauptgegenstand aller Proben |
| main | `46f50ffe` | Remote-HEAD vor der Veröffentlichung erneut geprüft |

Weitere Feststellungen:
- `git diff 720e7466 e8b14676 -- avereth-engine/src avereth-engine/content` ist leer. Commit 4 von Paket 5 ändert kein Produkt.
- `git grep ADAPTED e8b14676 -- avereth-engine/src` ist leer. Es gibt keine Save-Migration (Nutzerentscheidung, hier nicht in Frage gestellt).
- Remote-Stände bei Prüfbeginn und vor der Veröffentlichung: `main` = `46f50ffe`, `experiment/287-architecture-simplification` = `e8b14676`.

## 2. Umfang und Methode

**Gelesen:**
- `01_ARBEITSWEISE_GPT_CODEX.md`, `03_AKTUELLER_PROJEKTSTAND.md`, die einschlägigen Teile von `02_DESIGN_KANON.md`
- ENT-409–417 und `avereth-engine/docs/TESTS.md`
- §13 und §14 des Fachplans
- die vier Paketberichte und den Kanonentwurf
- `docs/ARCH5_ABNAHME.json` und die Belege in `tests/replay/reference/arch5/`: `reconciliation.json.gz`, `notes_*.json`, `ext_probe.json`, `modern_reconciliation.json`, `replay_class_reconciliation.json`
- `tests/corpus/target/assessment_arch5.json`
- die Codepfade für Reise, Kopplung, bedingte Schritte, Schlaf, Handel, Jagd, Materialisierung und Adapter

**Vorgehen:**
1. **Unabhängige Risikoklasse** für jede der 514 Abweichungen der Klasse `state:mechanical`: P-Signatur (`pSig`) und erweiterte P-Größen (Zeit, Würfe, Kampf) gegen P2 (§4).
2. **Gegenproben** an Originalfällen, Ketten aus Spielerzug und Antwort mit `tools/replay/arch5_probe.mjs` und `tools/replay/context_chain.mjs`, sowie synthetische Gegenproben mit dem Harness `tests/v4/patch8_lib.js` (`campaign`/`say`/`g.reply`). Die Gegenproben zu R01 und R02 liefen zusätzlich gegen P2 `ca87eeba`; R12 ist gegen die A0-Aufzeichnung abgeglichen, R11 nicht gegen P2 (§12).
3. **Teilprüfungen durch Subagenten:**
   - Buchungsgrenzen: Reise mit Begleiter, Handel, Zustimmung, Dungeon
   - Zielkorpus

   Jeder Befund in §9 nennt, was ich selbst nachgespielt habe und was nur eine Teilprüfung belegt.
4. **Keine Korrekturen für theoretische Randfälle.** Ein Befund braucht einen Originalfall oder eine Gegenprobe auf einem regulären Pfad, den ein Modell mit dem geltenden Vertrag erzeugen kann.

## 3. Bewertung entfernter und geänderter Tests

`replay_class_reconciliation.json` führt 164 Einträge:

| Kategorie | Anzahl |
|---|---|
| B | 111 |
| C | 33 |
| D | 30 |
| A | 9 |
| ohne Kategorie | 16 |

Darunter sind **70 gelöschte Prüfungen**: 64 in `movement_chain.test.js`, 4 in `r286_open_authority.test.js` und 2 in `g23_270.test.js`. Jeden Eintrag mit P-Bezug und jede Löschung habe ich gegen den Vorstand gelesen und in die fünf Klassen des Auftrags eingeordnet.

| Klasse | Inhalt | Urteil |
|---|---|---|
| 1 aufgegebene Beschränkung | Ankunfts-Endprüfung, Strict/Open-Schalter (`movement.authority`), Beleg-/Ankerbindung, AK3/AK4-Korrekturtexte, lokale Annäherung an Mikroorte, Umordnung Person vor Ankunft | Korrekt nach §13.8. Keine der gelöschten Prüfungen sicherte eine P-Größe, die nicht anderswo gesichert bleibt. |
| 2 weiter gültige geschützte Mechanik | Dungeongebühr, Vollbelegung, Mitgliedschaft, PULSE-Halt, Hindernis, kein Kampf aus Frage, Fold-Integrität, Swipe/Reload | Erhalten und grün. Swipe-Determinismus bleibt in `g23_270` und `history_storage` gedeckt. **Ausnahme:** „geschlossene Einrichtung sperrt“ ist als erhalten ausgewiesen, prüft aber nichts (R07). |
| 3 Spielerwille | Frage ist kein Schritt; kein P-Schritt ohne eigenen Schritt; Bedingung eines Wegs | Die Ablehnungen `no_go`/`condition` entfallen zu Recht. Der Fall „abhängiger P-Schritt bei Weg mit Begleiter/Vorbedingung“ hat **keine Ersatzprüfung**, und genau dort liegt R01. |
| 4 veraltete technische Form | ADAPTED MOCK (JSON Lines), `population_at` → `habitat`, Antwortschlüssel, Halt statt `arrived:false` | Sachgerecht. Die Adapterfolgen stehen in §8. |
| 5 reine Modellvertragsanpassung | Planervertrag `plan-c0.8-exp-arch4`, `expected_keys`, `nothing`-Zeile | Sachgerecht |

Zu den Kategorien im Einzelnen:
- **Kategorie A (9):** neue Tests zu Engine-Fixes aus dem Einzelabgleich. Jeder fällt ohne seinen Fix rot, das ist im Eintrag belegt.
- **Ohne Kategorie (16):** Prüfungen, die unverändert grün sind, und zwei neue Wächtertests der Fehlerinjektion (`arch4_failsoft`). Beide Wächtertests habe ich laufen lassen (§11).
- **`journey.continue {alone:true}`:** Die Prüfung des Abschnitts lief nur über das Parsen und wurde gelöscht. Das Produktverhalten ist richtig (Gegenprobe), es fehlt nur eine Prüfung (R09).

**Antwort auf Prüfpunkt GPT-4 des P5-Berichts:** Keine gelöschte Prüfung sicherte eine P-Zusicherung, die jetzt ungesichert wäre. Die tatsächliche Lücke liegt nicht in einer Löschung, sondern in der fehlenden Ersatzprüfung für Klasse 3 (R01).

## 4. Replayabweichungen

Batch-Konsolidierung gegen `b4abc8ab`: 2.235 Fälle, 1.348 abweichend.

| Klasse | Anzahl |
|---|---|
| `diagnostic` | 653 |
| `state:mechanical` | 514 |
| `state:narrative` | 175 |
| `protocol` | 6 |

**Eigene Risikoklasse der 514 mechanischen Fälle (gegen P2):**

| Risikoklasse | Fälle | Prüfung |
|---|---|---|
| RK0: P und erweiterte P gleich P2 (nur D/V/Protokoll) | 211 | Stichproben aus jeder Ursache; ohne Befund |
| RK1: nur erweiterte P geändert (Zeit, Würfe, Kampf) | 163 | Regelzuordnung `ext_vs_p2` vollständig geprüft; Ketten an 14 Fällen nachgespielt (unten) |
| RK2: P geändert | 54 | einzeln |
| RK3: P und erweiterte P geändert | 86 | einzeln |

**Die 150 Fälle mit P-Änderung gegen P2** (140 davon mechanisch) verteilen sich nach den Begründungen so:
- 112 aus Anhang B:

  | Klasse | Fälle | Inhalt |
  |---|---|---|
  | K | 60 | Gebietszählung auf altem Vorzustand |
  | A | 37 | gekoppelte Ankunft mit P-Schritt im selben Zug |
  | B | 13 | Brett nach Gebietsmodell |
  | T | 1 | kreative Ausrüstung |
  | I | 1 | nur Kennung |
- 26 aus Paket 5
- 12 aus P34

**Klasse K:** Alle 60 Fälle sind unter Gebietsüberführung (`areaChat`) wiederhergestellt.
- 37 Fälle sind dann P-gleich mit P2.
- 23 Fälle sind „K+A“: Auszahlung, Abschluss und Transaktion sind wiederhergestellt, aber mit dem Spielerzug statt mit der Antwort gebucht, weil der Weg gekoppelt ist.

Das ist richtig. Bei alten Spielständen ohne Gebiet zahlt die Engine historische Jagden nicht mehr aus. Das ist eine Folge des Gebietsmodells, kein Fehler, und es gibt keine Migration.

**Klasse A:** reine Zeitpunktverschiebung durch die Kopplung. Bei b17-warrior#225 ist `take` nur autorisiert und bucht nichts.

**b17-mage#82:** nur eine Reihenfolgeabweichung. `arch5_reconcile.mjs` vergleicht die geordnete Signatur (`JSON.stringify(pSig)`) und meldet deshalb konservativ.

**Erweiterte P-Prüfung (255 Fälle, 24 notiert, 0 ungeklärt):**
- **`ext_attack_evidence`:** Die Prosa begeht den Angriff in allen 7 Fällen. Dass der Adapter die alten Angriffsbelege fallen lässt, verfälscht daher nichts (§8).
- **Ketten:** An 14 Fällen habe ich Spielerzug und Antwort nachgespielt (`ext_coupled`, `ext_after_travel`, `ext_flat_arrival`). Die Antwort nach einem gekoppelten Zug bucht in der Regel 0 Minuten, es entsteht also keine doppelte Zeit.

**Ausnahmen aus den Ketten:**

| Fall | Befund | Verweis |
|---|---|---|
| b18-rogue#267/268 | Schlaf ohne gesicherten Kauf | R02 |
| b17-warrior#227/228 | Planer bildet „dusk“ auf `dawn` ab; die Engine bucht 978 statt zuvor 240 Minuten | R03 |
| b19-mage#181/182 und b18-rogue#267/268 | Schlaf vor der Ankunftsreise der Antwort | R05 |

## 5. Buchungsgrenzen

| Grenze | Ergebnis |
|---|---|
| **Handel** | **Konform:** Angebotssystem nach §13.2; Preis braucht Worte; Einzelpreis nur mit belegtem `max_gold`. Kreative Ausrüstung erhält das Profil gewöhnlicher Qualität zum erzählten Preis, das ist planmäßig (§14). **Befund:** Kauf am Ziel einer Reise mit Begleiter/Vorbedingung bucht ohne Bedingung (R01). **Offen:** Öffnungszeiten sperren keinen Handel; ein Nachtkauf im Laden bucht −4 Gold. Das war bei P2 genauso, ist also keine Regression, sondern eine Nutzerfrage (R07). |
| **Reise und Zeit** | **Konform:** Offene Reise = Standardankunft plus `halt`. Gekoppelte Reise bucht P-Schritte vor der Erzählung; ein erzählter Widerspruch erscheint als Systemhinweis „COUPLED TRAVEL“ (`world.js` L1268–1280); ein PULSE-Halt allein unterbricht. Keine doppelte Zeit in den Ketten. **Befunde:** R01, R02 (P1); R03, R04, R05 (P3). |
| **Weltübernahme und Identität** | Flaches Weltmodell, PEOPLE OF, Einrasten (`arch4_snapping`) und Anwesenheit aus der Szene sind grün. Wartende Party-Mitglieder werden nicht mitbewegt. **Befund:** Die Ortszeile einer nahen Suche kann ihn ohne eigenen Schritt in eine andere Siedlung versetzen (R11; Ursache von W-rueckkehr-npc-identitaet). |
| **Fehlertoleranz** | Notfall-Wiederholung, Swipe/Edit während der Wiederholung, Fold-Integrität und leere Antwort (`nothing`) sind grün. `action_persistence.js` ist seit A0 unverändert. **Altbefund:** Eine freie Zahlkarte verfällt beim Weggehen im selben Zug (R12). |
| **Zustimmung, Fragen, Dungeon** | Fragen buchen nichts. Zustimmung schmal (`narrowConsent`). Dungeonkapazität, Gebühr und Mitgliedschaft sind gedeckt (`location264`, `arch5_gegenproben`). |

## 6. Jagd, Gegnerstufen und Gebiet

**Jagdgutschrift:** `huntCredit` (`src/v4/guild.js` L336) setzt jede Bedingung aus §13.4.5 um:
- Art und Lebensstufe
- Stufenfenster und Gebiet (Habitat)
- Kampfende durch die Engine
- Party-Anteil
- nur Tötungen nach Annahme (`sinceTaken`)

Gegenprobe A von Paket 5 und `p3h_hunt_area` sind grün. Ereignisse historischer Jagdverträge ohne Gebiet weist der Batch getrennt aus (z. B. b18-warrior: 2.416 Ereignisse, „counted apart“). Die Gebietsgegenprobe bestätigt, dass die alten Fälle mit Gebiet wieder zählen (§4).

**Gegnerstufen:** `materialise` (`src/engine.js` L418–460) nimmt die Stufe aus dem Populationsfenster:

```js
const band = span || populationLevels || areaLevels;
```

`populationFor` ordnet zuerst nach gleicher Art zu, sonst nach einer eindeutigen Teilmenge des Kopfnomens. Damit greift das Fenster einer Brettpopulation auch bei Singular/Plural-Abweichung.

**Die vier Tode der Endstand-Kette:**

| Lauf | Gegner | Gegnerstufe | SC-Stufe |
|---|---|---|---|
| b17-rogue#183 | bog strider | bis 7 | 5 |
| b18-warrior#123 | tusked quarry boar | 6 | 2 |
| b18-rogue | Millpond-Schildkröten | 4–7 | 1 |
| b19-warrior#221 | wild boar | 7 | 3 |

- Jeder Tod ist ein regulärer Kampfausgang gegen Kreaturen innerhalb ihres Populationsfensters.
- `huntDangerText` warnt, wenn die gemeldete Mindeststufe über seiner Stufe liegt.
- Es gibt keinen Zuordnungsfehler: Die Art ist dieselbe, und Singular/Plural ist dieselbe Population.

**Antwort auf Prüfpunkt GPT-6:** Das ist ein **Balancebefund für später**, kein Fehler der Zuordnung. Novice-Aufträge (Rangband F) tragen Fenster bis Stufe 7 gegen einen Charakter der Stufe 1–3. Ein Befund dieses Reviews ist es nicht.

## 7. Zielkorpus und Gegenproben

**Ausgangslage:** `tests/corpus/target/assessment_arch5.json` (28 Fälle).

| Bewertung des P5-Berichts | Wert |
|---|---|
| sofort erfolgreich | 21/28 |
| Wiederherstellung | 6/9 |
| NPC-Rückkehr | 2/4 |
| korrekt abgelehnt | 2/2 |
| P-Fehlbuchungen | 4, davon von der Engine verursacht: W-rueckkehr-npc-identitaet |

**Neulauf:** Die Korpusbewertung, mit Gold und mit Gebietsüberführung, ist identisch mit `assessment_arch5.json`; das Werkzeug reproduziert. Die Einordnung einzelner Fälle hält aber nicht überall:

| Fall | Bericht | Prüfung | Beleg |
|---|---|---|---|
| P1-persoenliche-zahlung (A0-24049 #22) | nicht messbar | **falsche Ablehnung durch die Engine** | Die freie Zahlkarte `dec.pay.t17.1` verfällt, weil er im selben Zug weggeht. „#pay dec.pay.t17.1“ ergibt danach „NOT PAID — there is no open payment card“; in #25 bucht die Karte −6. Von mir nachgespielt. Die Aufzeichnung von A0 zeigt denselben Verfall: Altbefund, keine Regression (R12). |
| R-gekoppelt-abgabe | wiederhergestellt | nicht wiederhergestellt | Folgezug ist der obige; die Zahlung kommt nie zustande |
| P1-unterkunft-folge | im Folgezug wiederhergestellt | unvollständig | Die Decke („another gold“) bleibt `pending no_price`, die Zeile wird in #54 verworfen. Die Fallprüfung „coin −5“ würde den richtigen Kauf (−6) als Fehler werten. |
| P1-kauf-erzaehlt | korrekt abgelehnt | falsche Ablehnung oder nicht messbar | Die Angebotszeilen tragen `qty 1` aus Stückpreisen der alten Extraktion; „take two of everything“ scheitert daran. Das Manifest sagt `legit: true`. |
| E-questobjekt | wiederhergestellt | Fehlbuchung nur überdeckt | Das Ersatzobjekt bleibt im Besitz |
| W-rueckkehr-npc-identitaet, R-jagdsuche-wille | keine Gelegenheit | Gelegenheit, nicht wiederhergestellt | — |
| P1-registrierung-planer, P1-bestellung-wiederholt, R-ankunft-gilde | — | nur auf einer Seite der Quote gezählt | — |

Belegsicherheit: Teilprüfung reproduziert. Selbst nachgespielt habe ich P1-persoenliche-zahlung und die Ursache von W-rueckkehr-npc-identitaet.

**Folge:**
- **6/9 ist nicht belastbar.** Drei der sechs „wiederhergestellten“ Fälle sind es nicht vollständig, die übrigen drei stammen aus sonst nicht messbaren Fällen.
- **„2/2 korrekt abgelehnt“ entfällt.**
- Eine Ersatzquote gebe ich nicht an. Der Zielkorpus auf alten Antworten bleibt eine Regressionsprobe, keine Erfolgsmessung (R13).

**W-rueckkehr-npc-identitaet, Ursache:**
1. `go {new:"the keeper's place"}` gilt als nahe Suche.
   - `go.nearby`: `commands.js` L1344.
   - `nearbyNewPlace`: `arrival.js` L116–120; wahr für jeden Standort, der weder Reich noch Region ist.
2. Der Erzähler erhält „GOES — to find …, here in <Siedlung>“ (L1377).
3. `openFind()` (`world.js` L1348) unterscheidet aber nicht zwischen naher Suche und echter Reise. Der gemeldete Ort darf deshalb beliebig liegen, und die Ankunft bucht `scene.moved` mit Reisezeit (L2186).

Derselbe Mechanismus tritt in gewöhnlicher Lage auf. Das ist Befund R11 (P1), §9.

**Drei P-Fehlbuchungen aus aufgezeichneten Planerantworten:** P1-verkauf-besitz, R-jagdsuche-wille und E-questobjekt bleiben unter dem geltenden Planervertrag möglich; kein Wächter hält sie auf.

| Fall | Mechanismus | Stand |
|---|---|---|
| P1-verkauf-besitz | `give` vor dem Gebot. `HANDOVER_RULES` sind seit A0 textgleich, bis auf cp→gold. | Altbefund |
| R-jagdsuche-wille | `continue` bindet an den gespeicherten Weg statt an das Zitat. `RELATION_RULE` ist unverändert. | Altbefund |
| E-questobjekt | Das reservierte Questobjekt steht nicht im Katalog; `take {new}` legt ein Ersatzobjekt an. `contractThing` in `unlisted.js` vergleicht nur das Kopfnomen. | neu mit §13.6 |

Belegsicherheit: reproduziert in der Teilprüfung, von mir nur statisch gelesen. Das sind Planerfehler. Ihre Häufigkeit unter dem neuen Vertrag misst erst Stufe 5; Vorabkorrekturen empfehle ich deshalb nicht (§13).

**Gegenproben A–F von Paket 5:**
- **Abgedeckt:** Sie laufen durch die echte Laufzeit (`prepareGenerationAsync`, `processReplyAny`, `runExtraction`), mit Fold, `validateState` und der Gold-Summenprüfung. Grün (26/26 mit `arch5_gpt_p34`).
- **Abgekürzt:** Der Planer ist geskriptet, es gibt keinen Erzähler, und die Extractorzeilen sind synthetisch. Swipe und Edit fehlen; „Speichern/Laden“ ist nur ein JSON-Rundlauf.
- **Nicht abgedeckt sind gerade die Fehlerwege dieses Reviews:**
  - Weg mit Begleiter und P-Schritt (R01)
  - Preis aus der Antwort mit Schlaf (R02, P1-unterkunft-folge)
  - nahe Suche in eine andere Siedlung (R11)
  - Zahlkarte mit anschließendem Weg (R12)
  - `take {new}`
  - `continue` falsch gebunden
  - `give` vor dem Gebot
- Gegenprobe C bindet Maren über die id und speichert den Bettpreis vorher. Gegenprobe D verwendet eine ungültige Ortszeile (R08).

**P1-unterkunft-folge:** Die Ablehnung des Schlafs („room not booked“), wenn der Zimmerpreis erst aus der Antwort kommt, ist durch `ORDER_RULES` (`planner.js`) so entworfen. Sie greift bei jedem „zahle, was er verlangt, und schlafe“.

Das ist eine **falsche Ablehnung ohne Fehlbuchung**. Den Schlaf in diesem Fall wie die Zahlung als bedingten Schritt zu führen, wäre eine Erweiterung und damit eine Nutzerentscheidung (gegebenenfalls nach GPT-Einschätzung). Hier ist sie kein Befund, aber eine Frage für Stufe 5 (§13).

## 8. Adapter und Referenzen

**`tools/extract_adapter.mjs`** (vollständig gelesen) überträgt alte Extractorantworten in JSON Lines. Folgende Eigenschaften wirken auf Befunde:

1. **`arrived:false` wird zu einer `halt`-Zeile ohne Minuten.**
   - Der Halt bucht dann die halbe Pauschale und setzt ihn unterwegs, auch wenn er nie aufbrach.
   - Drei der vier Fälle „Halt ohne Aufbruch“ stammen aus dieser Übertragung: b16-rogue-sale#58, b17-rogue#228, b19-warrior#332. Hinzu kommt Modern ak-235#71.
   - Zu Prüfpunkt GPT-7 („Adapter oder Engine?“): **beides**. Der Adapter erzeugt den Halt ohne Minuten. Die Engine hält einen Halt mit 0 Minuten auf einem Weg zwischen Gebieten trotzdem auf der Reichsstraße (R04).
2. **Angriffs- und Absichtsbelege fallen weg.** Die Engine prüft feindliche Zeilen über `attackCommitted` (`envelope.js` L193) an der Prosa. In allen 7 Fällen `ext_attack_evidence` ist der Angriff dort begangen; die Übertragung ist also unschädlich.
3. **Eine Antwort ohne verbleibende Zeile wird `{"type":"nothing"}`.** Das ist sachgerecht.
4. **Ein Fund an einem nicht angesteuerten Ort erhält keine Ortszeile.** Dafür gibt es die Probemodi `place_line`/`place_area` in `arch5_probe.mjs`. Sie zeigen, dass die alten Antworten den Ort sonst gemeldet hätten.

**`tests/helpers/area_model.js` (`areaChat`):**
- Die Gebietsüberführung ist nur Prüfwerkzeug und wurde in Paket 5 **einmalig** gegen die Referenz ausgeführt.
- Die Batch-Referenz selbst spielt alte Stände ohne Gebiet. Dadurch sinkt die P-Abdeckung für Auszahlung und XP stark (R06).

**Referenzen:**
- Die Batch-Referenz von `e8b14676` reproduziert: 2.235 Fälle, 0 abweichend.
- Die Konsolidierung gegen `b4abc8ab` (Prüfpunkt Astra-3) habe ich am Worktree `720e7466` nachgespielt (§11).
- `replay_class_reconciliation.json` nennt neue Zeilennummern („now L…“), die nicht mehr stimmen (R10).

## 9. Bestätigte Befunde mit Priorität

### CLAUDE-ARCH-R01 (P1): Reise mit Begleiter oder Vorbedingung bucht abhängige P-Schritte ohne erfüllte Bedingung

**Planregel:**
- §13.4.2, letzter Punkt: „Hängt die Reise von Zustimmung oder Begleitung eines Nicht-Party-NPC ab … ist sie eine offene Reise … Fehlt die Meldung, ist das ein V-Fehler. Davon abhängige P-Schritte am Ziel macht die Engine in diesem Fall nicht vorab, sondern lässt sie als eigene Spielerentscheidung für den nächsten Zug offen.“
- §14 Nr. 2: keine Umgehung erforderlicher NPC-Zustimmung, Begleitung oder anderer Bedingungen.

**Codeposition (`e8b14676`):**
- `src/v4/commands.js` L2308/2317 (`quest.accept`), L2373–2377 (`quest.turn_in`), L386 (Aufgabe eines Auftrags) und L2958–2974 (`destinationBuy`, `arrive_and_price`) setzen bedingte Schritte, ohne `couplable` (L1465) oder `go.guide`/`go.after` zu prüfen.
- `src/v4/world.js` ab L3841 löst `arrive_guild_hall` bei der Standardankunft der Antwort auf.

**Gegenprobe:** Harness `tests/v4/patch8_lib.js`. Ablauf:
1. Einschreibung und Annahme eines Jagdauftrags in Alderwatch.
2. Jagd erledigt; der Holzfäller Odo (kein Party-Mitglied) ist anwesend.
3. Spielerzug „I walk back to the Guild hall and turn in the hunt.“ mit `GO(hall, {guide: Odo})` und `quest.turn_in`.
4. Antwort ohne Begleiter und ohne `halt` (`nothing`).

Dieselbe Probe läuft mit `{after: 'the rain stops'}` und mit einem Kauf mit belegtem `max_gold` statt der Abgabe.

**Ist (`e8b14676`):**
- Im Spielerzug bleibt die Abgabe `conditional`.
- Die Antwort ohne Bedingung und ohne Halt bucht die Ankunft, `quest.status → completed`, die Auszahlung (Gold 30 → 60) und die Transaktion.
- Annahme und Kauf verhalten sich gleich.
- Nur eine `halt`-Zeile verhindert die Buchung.

**Soll:** Der fehlende Halt ist ein V-Fehler. Die Standardankunft ist zulässig, die abhängigen P-Schritte aber nicht: Sie bleiben für den nächsten Zug offen. Wenn die Antwort den Begleiter am Ziel zeigt (`person … here`), ist die Buchung mit der Antwort planmäßig.

**P2 (`ca87eeba`):** Bei Antwort ohne Bedingung bleibt der Auftrag aktiv; der Bedingungsnachweis verhinderte die Buchung. Es ist also eine Regression aus dem Wegfall der Ankunftsbelege. Der Fall „Antwort zeigt den Begleiter“ bucht bei P2 und heute gleich.

**Auswirkung:**
- Geld, Auftrag und Besitz werden gebucht, obwohl die Erzählung den Weg verfehlt haben kann.
- Ein einziger, im Plan ausdrücklich vorhergesehener Extractor-Fehler (fehlender Halt) genügt.
- In natürlichen Läufen ist der Zug „mit dem Wächter zur Halle, dort abgeben“ naheliegend.

**Minimale Korrektur:** Für einen Weg mit `guide`, `after` oder `along` eines Nicht-Party-NPC gilt für die abhängigen P-Schritte `quest.turn_in`, `quest.accept`, die Aufgabe eines Auftrags und den Kauf am Ziel:
- Sie werden nur gebucht, wenn die Antwort die Begleitung am Ziel zeigt.
- Sonst bleiben sie als NOT DONE stehen, mit dem Hinweis, nach der Ankunft neu zu entscheiden.
- Für `after` gibt es keine bestätigende Zeile; diese Schritte bleiben immer für den nächsten Zug.
- Das Lesen des Bretts ist keine P-Buchung und bleibt unberührt.
- Ergänzend sollte der Kanonentwurf §4 („Gekoppelte Reise“) den letzten Satz der Planregel übernehmen, der dort fehlt.

**Schutzgegenprobe:** die oben beschriebene Probe als fester Test, Varianten Begleiter, `after`, Kauf und Annahme:
- Antwort ohne Bedingung bucht nichts.
- Antwort mit `halt` bucht nichts.
- Antwort zeigt den Begleiter: Buchung.
- Einfacher Weg (gekoppelt): Buchung im Spielerzug.

**Belegsicherheit:** reproduziert (`e8b14676` und `ca87eeba`).

### CLAUDE-ARCH-R02 (P1): Schlaf nach bedingtem Kauf am Ziel läuft vor dem Kauf

**Planregel:**
- §13.4.2 und §13.2.3: Ein P-Schritt prüft seine Voraussetzungen am gebuchten Zustand.
- §13.1 P: Zeit; §12.6: keine Vorabbuchung.
- Die Engine beschreibt den Fall im eigenen Kommentar (`commands.js` L2911–2913): „a bed bought only on arrival, its price still to be named, as the hammock in Marrow's drying loft of b18-rogue#267“ hält den Schlaf zurück.

**Codeposition:**
- `src/v4/commands.js` L2914 `settled` wirkt nur auf `restInTown` (L2915).
- Der Arch-P5-Fix bei L2944 koppelt den Weg und lässt die Aktivität laufen, **ohne `settled` zu prüfen**. Er ist auf offene Wege zu bekannten Orten mit Folgeschritt beschränkt.
- `happened` (L3007) zählt einen `conditional`-Kauf als geschehen für `needs`.
- `ROOM_WORDS` (L88) kennt „hammock“ nicht. Deshalb greift die Zimmerprüfung nicht, die beim Wort „bed“ korrekt ablehnt.

**Originalfall b18-rogue#267/268** (Kette mit `arch5_probe.mjs`):
- Der Spielerzug bucht Weg 15 und Schlaf 668 Minuten mit Erholung.
- Die Antwort lässt den Kauf verfallen: Systemhinweis „treats it as not done“, keine Zahlung.

**Synthetische Gegenprobe:**
1. Spieler am Wegrand vor der bekannten Halle in Alderwatch.
2. Spielerzug: „I go back to the Guild hall, pay 1 gold for a hammock in the loft, then sleep until morning.“ mit `GO(hall)`, `buy {max_gold: 1}` und `activity sleep {until: morning, needs: 2}`.
3. Antwort: Angebot 3 Gold, er zahlt nicht.

**Ist:**
- Auflösung `[[1,go,authorized],[2,buy,conditional],[3,activity,resolved]]`, 1.350 Minuten.
- Nach der Antwort: Gold ±0, keine Unterkunft.
- Mit „bed“ statt „hammock“: `activity refused "room not booked"`, 15 Minuten.

**Soll:** Der Schlaf wartet wie bei `restInTown`, bis der Kauf steht (NOT DONE, „arrival pending“ bzw. nicht erfüllt).

**P2:** beide Varianten `activity refused "arrival pending"`, 0 Minuten. Es ist also eine Regression aus dem Arch-P5-Fix (Kategorie A).

**Auswirkung:**
- Bis zu einem halben Tag Zeit und volle Erholung werden auf einem Schlafplatz gebucht, den er nicht hat.
- Der Fall stammt aus einer aufgezeichneten Kampagne und ist daher in natürlichen Läufen zu erwarten.

**Minimale Korrektur:**
- Die Bedingung des Arch-P5-Fixes (L2944) um `settled` ergänzen, also dieselbe Prüfung wie bei `restInTown`.
- Optional „hammock“ und „pallet“ in `ROOM_WORDS` aufnehmen.

**Schutzgegenprobe:**
- Die synthetische Probe als Test: hammock und bed, Preis aus der Antwort über `max_gold` → kein Schlaf, 0 Minuten Aktivität.
- Gegenstück mit belegtem Preis innerhalb `max_gold` → Kauf und Schlaf.
- Die Ketten b18-rogue#267 und b17-mage#109 (Fix-Fall) als Replayprobe.

**Belegsicherheit:** reproduziert (Originalfall und synthetisch, `e8b14676` und `ca87eeba`).

### CLAUDE-ARCH-R03 (P3): „dusk“ fehlt im Zeitvertrag des Planers

**Planregel:** §13.1 P: Zeit; Handlungszeit je Typ aus den eigenen Schritten (§13.4.4).

**Codeposition:** `content/commands.json` L118/148; `until`-Enum: done, noon, evening, end_of_day, night, dawn, morning. `rules.json` L563.

**Originalfall b17-warrior#227:**
- Eingabe „wait there for dusk“; die aufgezeichnete Planerantwort lautet `until: "dawn"`.
- Die Engine bucht im Spielerzug Weg 60 + Warten 918 = 978 Minuten.
- P2 lehnte den Schritt aus einem anderen Grund ab („arrival pending“) und buchte Erzählzeit 180.

**Ist/Soll:** Die Engine bucht den gewählten Schritt richtig. Der Fehler liegt in der Planerantwort. Die Transformation hat nur eine zufällige Sperre entfernt.

**Auswirkung:** Eine Nacht zu viel, wenn ein Modell „dusk“ mit „dawn“ verwechselt.

**Minimale Korrektur:** Vertragshinweis „dusk/sunset = evening“ in der Zusammenfassung von `activity`. Kein Enginecode.

**Schutzgegenprobe:** keine nötig; im natürlichen Lauf beobachten.

**Belegsicherheit:** reproduziert (Modellfehler, nicht Engine).

### CLAUDE-ARCH-R04 (P3): Halt ohne Aufbruch

**Planregel:** §13.4.4 sowie Kanonentwurf §9 [Auslegung]: Halt ohne Minuten = halbe Pauschale; 0 Minuten buchen nichts.

**Codeposition:** `world.js` `wayShare`/`bookOnTheWay`; `content/deltas.json` `halt`-Zusammenfassung. Sie sagt nicht, dass `minutes: 0` zu melden ist, wenn er nie aufbrach.

**Fälle:** b16-rogue-sale#58, b17-rogue#228, b19-warrior#332, Modern ak-235#71. Ein Halt ohne Minuten bucht die halbe Pauschale. Ein Halt mit 0 Minuten bucht nichts, setzt ihn auf einem Weg zwischen Gebieten aber trotzdem auf die Reichsstraße „unterwegs nach X“.

**Auswirkung:** Ortsfehler (V) und bis zu 30 Minuten Zeit. Im P5-Bericht als Restrisiko 3 geführt.

**Minimale Korrektur:**
- Vertragssatz „never set out → minutes 0“.
- Bei 0 Minuten bleibt er am Ausgangsort.

**Schutzgegenprobe:** Halt mit 0 Minuten auf einem Gebietsweg → Ort unverändert, 0 Minuten.

**Belegsicherheit:** reproduziert (Gegenprobe halt0, Ketten).

### CLAUDE-ARCH-R05 (P3): Schlaf vor der Ankunftsreise der Antwort

**Planregel:** §13.4.4: keine doppelte Zeit; Reihenfolge nach `seq`.

**Fälle:**
- b19-mage#181/182: Schlaf 760 im Spielerzug, danach 60 Ankunft in der Antwort. P2: 660 insgesamt.
- b18-rogue#267/268: Weg 15 + Schlaf im Spielerzug, weitere 15 in der Antwort.

**Ist/Soll:** Nach einem nicht gekoppelten Weg zu einem neuen Ort läuft der Schlaf vor der Ankunft, die die Antwort bucht. Die Reihenfolge ist vertauscht, und eine Pauschale ist zu viel.

**Auswirkung:** 15–60 Minuten, Uhrzeit des Aufwachens leicht verschoben.

**Minimale Korrektur:** keine eigene; R02 entschärft b18-rogue. Im natürlichen Lauf beobachten.

**Belegsicherheit:** reproduziert (Kette).

### CLAUDE-ARCH-R06 (P3): Batch-Referenz hat die Abdeckung für Auszahlung und XP weitgehend verloren

**Planregel:** §13.10, Abnahmestrategie.

**Befund:**
- Auf alten Ständen ohne Gebiet zählen historische Jagden 0.
- In der Batch-Referenz sinkt `quest completed` von 31 auf 1, `coin+` von 56 auf 26 und `xp` von 139 auf 109.
- Die Gebietsgegenprobe lief nur einmal. Einheitstests decken die Mechanik (`p3h_hunt_area`, Gegenprobe A von Paket 5).

**Auswirkung:** Künftige Regressionen der Auszahlung würden im Batch kaum sichtbar.

**Minimale Korrektur:** ein dauerhafter Replaytest mit `areaChat` über die 60 K-Fälle (Erwartung: P wie in `area_check`).

**Belegsicherheit:** statisch bestätigt.

### CLAUDE-ARCH-R07 (P3): Zusicherung „geschlossene Einrichtung sperrt“ läuft leer

**Codeposition:** `r286_open_authority.test.js` L48–50 und `movement_chain.test.js` L690.

**Befund:**
- Die Antwortzeile der Probe wird tags wie nachts als `answer:schema` verworfen. Die Zusicherung prüft daher nichts.
- `replay_class_reconciliation.json` weist sie trotzdem als erhaltene P-Zusicherung aus.

**Gegenprobe:** Ein Nachtkauf im Laden bucht −4 Gold. Das war bei P2 genauso.

**Auswirkung:** Scheinbare Absicherung.

**Minimale Korrektur:**
- Die Tests mit gültiger Zeile neu fassen oder die Behauptung streichen.
- Ob eine geschlossene Einrichtung Handel sperren soll, ist eine offene Nutzerfrage, keine Regression.

**Belegsicherheit:** reproduziert.

### CLAUDE-ARCH-R08 (P3): Gegenprobe D nutzt eine ungültige Ortszeile

**Codeposition:** `tests/v4/arch5_gegenproben.test.js` L235.

**Befund:** `known: null` und `function: 'shop'` verletzen die Enums aus `content/deltas.json` (`known` here/told; `function` guild_hall/other). Der Handel läuft daher außerhalb des Ladens. Die Handelsmechanik ist trotzdem geprüft.

**Minimale Korrektur:** gültige Zeile.

**Belegsicherheit:** statisch bestätigt.

### CLAUDE-ARCH-R09 (P3): `journey.continue {alone:true}` ohne Prüfung

**Befund:** Das Produkt verhält sich richtig: Die Probe setzt die Reise allein fort, der wartende Begleiter bleibt. Die frühere Prüfung lief nur über das Parsen und ist gelöscht.

**Minimale Korrektur:** ein Verhaltenstest.

**Belegsicherheit:** reproduziert.

### CLAUDE-ARCH-R10 (P3): Dokumentation der Belege

**Befund:**
- Die Zeilenangaben „now L…“ in `replay_class_reconciliation.json` stimmen nicht mehr.
- Der Kanonentwurf §4 übernimmt den letzten Satz von §13.4.2 nicht (siehe R01).

**Minimale Korrektur:** nachziehen.

**Belegsicherheit:** statisch bestätigt.

### CLAUDE-ARCH-R11 (P1): Nahe Suche nach einem neuen Ort bucht einen Wechsel in eine andere Siedlung

**Planregel:** §13.4.3, Lokale Bewegung: „Ein Wechsel in eine andere Siedlung ohne eigenen Schritt wird nie gebucht.“ Dazu §13.1 P: Zeit. Im P5-Bericht ist das der offene P-Befund W-rueckkehr-npc-identitaet.

**Codeposition:**
- `src/v4/commands.js` L1344 setzt `go.nearby`; L1377 gibt dem Erzähler „GOES — to find X, here in <Siedlung>“ und schließt den Weg ohne Zeit ab.
- `src/v4/world.js` L1348: `openFind()` gilt für jeden Weg zu einem noch unbekannten Ort, also auch für die nahe Suche.
- L2186 nimmt deshalb einen gemeldeten Ort in jeder Siedlung an und bucht `scene.moved` mit Reisezeit.

**Gegenprobe:**
- Vorzustand A0-24049 vor #53 (Gold, Glassmere, im Gasthaus).
- Eingabe „I look for a smithy.“, Plan `go {to:{new:"a smithy"}}`.
- Antwortzeile `place` „Harl's smithy“, `known: here`, `alaric_here: true`, `parent: loc.asterhall`.

**Ist (`e8b14676`):**

| Variante | Ergebnis |
|---|---|
| `parent: loc.asterhall` (andere Siedlung) | `scene.moved` nach `loc.asterhall.harls_smithy`, 60 Minuten Reise, obwohl die Engine ihm „here in Glassmere“ gesagt hat |
| `parent: loc.glassmere` (Kontrolle) | 15 Minuten in Glassmere, richtig |
| Asterhall, Plan mit `relation: "search"` | `overreach.noted` („the reply took Alaric to Harl's smithy without a step of his“), keine Bewegung, keine Zeit, richtig |

Der Wächter existiert also; er fehlt nur auf dem Pfad des einfachen `go {new}`.

**Soll:** Bei einer nahen Suche ohne echten Reiseweg ist ein gemeldeter Ort in einer anderen Siedlung Überreichweite: Hinweis, keine Bewegung, keine Zeit.

**P2:** nicht als Gegenprobe gespielt, weil sich der Antwortvertrag unterscheidet. Die Regel ist planwidrig, unabhängig davon, ob es eine Regression ist.

**Auswirkung:**
- Ort und Zeit springen auf Grund **einer** falschen Elternangabe des Extractors (V-Fehler → P-Fehlbuchung).
- Der Weg „ich suche eine Schmiede / einen Heiler / ihre Hütte“ ist gewöhnlich.
- Die Folgezüge bauen auf dem falschen Ort auf. Im W-Fall (gleicher Mechanismus, Ursprung außerhalb einer Siedlung) bucht der Folgezug bis zum Tagesanbruch einen ganzen Tag.

**Minimale Korrektur:** In der Teilprüfung in einer Kopie erprobt; dort war der Release-Lauf 4.250/4.250 grün. Die Gegenprobe habe ich an der Kopie selbst nachgespielt:
- Asterhall → `overreach.noted`, keine Bewegung, keine Zeit.
- Glassmere → 15 Minuten.

```js
const farFind = (id) => !(auth.gos || []).some((g) => !g.booked && typeof g.to !== 'string' && !g.section && !g.nearby)
    && !!settlementOf(s, s.scene.at) && !!settlementOf(s, id) && settlementOf(s, id) !== settlementOf(s, s.scene.at);
// world.js vor L2186: (openFind() && !farFind(r.id)) || inArea(r.id)
```

Grenzen der Korrektur:
- Sie sperrt nur den Wechsel **zwischen Siedlungen** bei naher Suche.
- Breitere Fassungen brechen Tests, die eine nahe Suche ins Umland mit 60 Minuten ankommen lassen: `!g.nearby` in `openFind` ergab 25 Fehler, die Sperre auch für Ziele ohne Siedlung 10 Fehler.
- Der W-Fall ohne Gebietsmodell (Ursprung auf Reichsebene) bleibt daher unverändert. Ob Umland zur Siedlung bzw. zum Gebiet zählt, ist eine Planfrage, nicht Gegenstand dieser Korrektur.

**Schutzgegenprobe:** die drei Varianten der Tabelle als Test:
- andere Siedlung → `overreach.noted`, Ort und Uhr unverändert
- eigene Siedlung → 15 Minuten
- Weg zu einem bekannten Ort der anderen Siedlung → weiterhin gebucht

**Belegsicherheit:** reproduziert (`e8b14676` und Korrekturkopie). Statisch bestätigt im Code. Den Release-Lauf mit der Korrektur hat nur die Teilprüfung ausgeführt.

### CLAUDE-ARCH-R12 (P3): Freie Zahlkarte verfällt, wenn er im selben Zug weggeht

**Codeposition:** `src/v4/arrival.js` L98–100. Eine Entscheidung gehört zu ihrem Ort, und eine freie Zahlkarte verfällt beim Ortswechsel, auch eine aus diesem Zug. Bei A0 und P2 steht dieselbe Regel in `world.js`.

**Originalfall A0-24049 #22:** „I pay Petch the promised one copper, then go inside the mill …“. Die Karte `dec.pay.t17.1` verfällt mit der Ankunft. „#pay dec.pay.t17.1“ ergibt „NOT PAID — there is no open payment card“. Die Aufzeichnung von A0 zeigt denselben Ablauf.

**Auswirkung:** falsche Ablehnung einer gewählten Zahlung (kleiner Betrag), keine Fehlbuchung. Ein Altbefund, keine Regression.

**Minimale Korrektur, optional:** Karten des laufenden Zugs mitnehmen, wie andere Entscheidungen des Zugs.

**Schutzgegenprobe:** #22 nachspielen → `#pay` bucht. Karten früherer Züge verfallen beim Ortswechsel weiter.

**Belegsicherheit:** reproduziert.

### CLAUDE-ARCH-R13 (P3): Zielkorpusbewertung teilweise falsch eingeordnet

**Befund:** §7. Die Angaben 6/9 Wiederherstellung und 2/2 korrekte Ablehnungen sind nicht belastbar. Die Fallprüfung von P1-unterkunft-folge würde den richtigen Kauf als Fehler werten.

**Auswirkung:** Die Zielwerte in `ARCH5_ABNAHME.json` überzeichnen die Erfolgsseite. Am Urteil ändert das nichts, weil die Zielwerte nach dem P5-Bericht ohnehin erst in Stufe 5 messbar sind.

**Minimale Korrektur:** Einordnung und Fallprüfungen in `assessment_arch5.json`/`cases.json` nachziehen.

**Belegsicherheit:** reproduziert in der Teilprüfung; P1-persoenliche-zahlung von mir nachgespielt.

## 10. Widerlegte Verdachtsfälle

- **Doppelte Zeit nach gekoppeltem Zug:** widerlegt. Die Antwort bucht 0 Minuten, außer bei R05.
- **Gekoppelte Reise und erzählter Halt:** Der Halt wird ignoriert und als Systemhinweis gezeigt, wie geplant.
- **Angriffsbelege des Adapters:** In allen 7 Fällen begeht die Prosa den Angriff (§8).
- **b17-mage#82:** nur Reihenfolge.
- **Klasse K:** Alle 60 Fälle sind mit Gebiet wiederhergestellt.
- **Klasse A:** Zeitpunktverschiebung. Bei b17-warrior#225 ist `take` nur autorisiert.
- **Swipe/Reload-Determinismus nach Löschung von A2b:** weiter gedeckt (`g23_270`, `history_storage`).
- **Wartende Party-Mitglieder:** werden nicht mitbewegt.
- **Zustimmung und Fragen:** Fragen buchen nichts, Zustimmung bleibt schmal.
- **Dungeonzugang:** Kapazität, Gebühr und Mitgliedschaft sind gedeckt.
- **Kreative Ausrüstung unter dem Standardpreis:** planmäßig (§14).
- **Vier Tode:** regulär (§6).
- **Adapter im Produkt:** nein.
- **Produktänderung in Commit 4:** nein.

## 11. Ausgeführte Prüfungen und Ergebnisse

| Prüfung | Stand | Ergebnis |
|---|---|---|
| `replay.mjs --check` gegen die neue Batch-Referenz | `e8b14676` | 2.235 Fälle, 0 abweichend |
| Konsolidierung gegen `b4abc8ab` (`--accepted accepted.json`) | `720e7466` | 2.235 Fälle, 1.348 abweichend, alle mit exakter Ausgabe angenommen, 0 offen |
| `modern.mjs` gegen `b4abc8ab` | `720e7466` | 298 Fälle, 0 offen, 12 mit exaktem Eintrag angenommen |
| Zielkorpus-Neulauf (Gold, Gebiet) und `arch5_gegenproben` + `arch5_gpt_p34` (Teilprüfung) | `e8b14676` | Bewertung identisch mit `assessment_arch5.json`; 26/26 grün |
| Gegenprobe R11 (nahe Suche, drei Varianten) | `e8b14676` und Korrekturkopie | §9 |
| Gegenprobe R12 (Zahlkarte A0-24049 #22/#25) und Abgleich mit der A0-Aufzeichnung | `e8b14676` | §9 |
| Release-Profil mit Korrektur R11 (Teilprüfung, Kopie) | `e8b14676` + Korrektur | 4.250/4.250 grün |
| Gezielte Einheitstests: `arch4_failsoft`, `arch4_trade`, `arch4_unlisted`, `arch5_gegenproben`, `arch5_gpt_p34`, `p3h_hunt_area`, `arch4_snapping`, `arch1_offers`, `arch1_p_errors` | `e8b14676` | 106/106 grün |
| Kontextketten (`context_chain.mjs`, erweitert um Begegnungen, Stufen, Populationen) für die vier Läufe mit Tod | `e8b14676` | §6 |
| `arch5_probe.mjs` Kette, 14 Fälle | `e8b14676` | §4 |
| Gegenprobe R01 (Begleiter, `after`, Kauf, Annahme) | `e8b14676` / `ca87eeba` | §9 |
| Gegenprobe R02 (hammock/bed) | `e8b14676` / `ca87eeba` | §9 |
| Gegenproben geschlossene Einrichtung, Zustimmungszeilen, `journey.continue alone`, Halt 0 | `e8b14676` (teils `ca87eeba`) | §9, §10 |
| `git diff` / `git grep` (Produkt unverändert, Adapter, Persistenz) | alle | §1 |

Alle Gegenproben liefen als nicht versionierte Prüfdateien in temporären Worktrees und sind gelöscht.

## 12. Nicht geprüfte Bereiche und Unsicherheiten

- **Host-Smokes** (`smoke:st:isolated`, `isolated.mjs --mode both`): nicht wiederholt. Die roten Ergebnisse (`pilot01_r2*`, `noPageErrors`/TECH-17) sind dokumentierte Altbefunde; einen konkreten Anlass gab es nicht.
- **Vollständiges Release-Profil** `npm run test:release` am unveränderten Stand: nicht ausgeführt, nur gezielte Suiten. Das Release-Profil lief nur in der Teilprüfung mit Korrektur R11.
- **R11 gegen P2:** nicht gespielt (anderer Antwortvertrag). Der Befund stützt sich auf die Planregel, nicht auf eine Regression.
- **Planerfehler im Zielkorpus** (P1-verkauf-besitz, R-jagdsuche-wille, E-questobjekt): Die Mechanismen hat die Teilprüfung reproduziert; ich habe sie nur statisch gelesen.
- **Natürliches Modellverhalten unter dem neuen Vertrag:** Ob Modelle `halt`, `minutes: 0`, `person … here` und `function: guild_hall` zuverlässig melden, ist ohne Providerläufe nicht prüfbar. Alle Korpusproben spielen alte Antworten über Adapter. Ein Adapterfehler könnte einen Produktfehler verdecken (P5-Restrisiko 7).
- **Nicht geprüft:** UI, Performance, Lorebook, IMM.
- **Kanonentwurf:** nur auf Übereinstimmung mit §13/§14 in den hier berührten Abschnitten (Reise, Zeit, Jagd, Handel, Adapter) gelesen.
- **R05 und R03:** Häufigkeit unter natürlichen Antworten unbekannt.

## 13. Kompakte empfohlene Restkorrekturen

**Korrekturrunde 1 nach §13.10.4** (erste von höchstens zwei; bisher 0 genutzt):

1. **R01:** Abhängige P-Schritte eines Wegs mit Begleiter oder Vorbedingung werden nur bei bestätigter Begleitung gebucht, sonst NOT DONE für den nächsten Zug. Schutzgegenprobe wie in §9.
2. **R02:** `settled` in die Bedingung des Arch-P5-Fixes (`commands.js` L2944). Schutzgegenprobe wie in §9.
3. **R11:** Eine nahe Suche endet nicht in einer anderen Siedlung (`farFind` vor `world.js` L2186), sonst `overreach.noted`. Schutzgegenprobe wie in §9.

   Zur im P5-Bericht offenen Frage, ob W-rueckkehr-npc-identitaet in Korrekturrunde 1 gehört: **Ja, der Mechanismus gehört hinein**, in dieser engen Form zwischen Siedlungen.
   - Der W-Fall selbst beginnt außerhalb einer Siedlung und bleibt dabei unverändert.
   - Ihn zu schließen setzt die Planfrage voraus, ob Umland zur Siedlung bzw. zum Gebiet zählt. Das entscheidet der Nutzer; vorher ist keine Korrektur angezeigt.
4. Danach erneut prüfen:
   - Batch- und Modern-Replay (nur erklärte Änderungen der betroffenen Fälle)
   - die gezielten Suiten und das Release-Profil
   - eine Kontextkette

   Keine Host-Smokes ohne Anlass.

**Ohne Enginewirkung, im selben Zug sinnvoll** (Test- und Belegpflege):
- R07: leere Zusicherungen neu fassen oder streichen.
- R08: Ortszeile in Gegenprobe D.
- R09: Verhaltenstest für `journey.continue alone`.
- R06: dauerhafte Gebietsreplayprobe.
- R10: Belege nachziehen.
- R13: Zielkorpus-Einordnung nachziehen.

**Optional:**
- Vertragstext R03: „dusk = evening“.
- Vertragstext R04: „never set out → minutes 0“.
- R12: Zahlkarte des laufenden Zugs mitnehmen (Altbefund).

**Fragen für die Nutzerentscheidung bzw. Stufe 5, keine Korrektur:**
- Schlaf nach Zimmerpreis aus der Antwort als bedingter Schritt (P1-unterkunft-folge, §7)
- Öffnungszeiten im Handel (R07)
- Balance der Brettfenster (§6)
- Umland als Teil der Siedlung (R11)
- Die drei Planerfehler des Zielkorpus (§7) zuerst in Stufe 5 messen

Nicht empfohlen: Save-Migration (Nutzerentscheidung).

## 14. Gesamturteil

**NO-GO für natürliche Modelltests auf `e8b14676`.**

Drei P1-Befunde lassen eine geschützte Buchung ohne erfüllte Voraussetzung zu:

| Befund | Was gebucht wird | Herkunft |
|---|---|---|
| R01 | Geld, Auftrag und Besitz bei einer Reise mit Begleiter oder Vorbedingung | Regression gegen P2 |
| R02 | Zeit und Erholung beim Schlaf nach einem offenen Kauf | Regression gegen P2; aus einer aufgezeichneten Kampagne |
| R11 | Ort und Reisezeit nach einer nahen Suche in eine andere Siedlung | im P5-Bericht als offener P-Befund geführt |

Jeder der drei braucht nur einen einzelnen, im Plan vorhergesehenen V-Fehler oder einen gewöhnlichen Spielerzug. Alle drei würden die Messgröße „keine ungewählte oder falsche P-Buchung“ in Stufe 5 verfälschen und sind vorher billig zu beheben.

**GO** für natürliche Modelltests nach Korrekturrunde 1 mit R01, R02 und R11, wenn:
- deren Schutzgegenproben grün sind,
- Batch und Modern nur erklärte Änderungen zeigen,
- das Release-Profil grün bleibt.

Ein weiterer Review ist dafür nicht nötig; ein Abgleich der Korrektur gegen diesen Bericht genügt. Freigabe von Testmodell und Budget bleibt Nutzersache.

**Unverändert NO-GO für eine Produktübernahme** (ENT-415): Stufe 5, persönlicher Test und Nutzerannahme stehen aus.
