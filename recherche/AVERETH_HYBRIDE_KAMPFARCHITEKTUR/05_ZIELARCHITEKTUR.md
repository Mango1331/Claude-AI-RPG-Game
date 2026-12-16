# 05 · Empfohlene Zielarchitektur

[← Übersicht](README.md)

**Empfehlung:** Die Kampfregie mit vier Modi wird nach einem gemeinsamen Naturtest zur Produktarchitektur des Kampfes. Zielstandard ist **`hybrid`** oder, falls der Nutzer beim freigegebenen Umfang N3 bleiben will, **`hybrid_strict`** ([07 E2, E12](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)). `narrated` bleibt als gleichwertiger Modus, `mechanical` dient Spieltests und Routinejagd. Bis zur Freigabe bleibt `narrated` Standard, also das heutige Verhalten; so ist auch der Experimentierbuild eingestellt.

**Leitsatz:** *Die Engine löst auf und bucht, die Bühne zeigt, die Kampfregie entscheidet nur, **wann** erzählt wird, und der Erzähler entscheidet, **was** an diesem Moment geschieht.*

**Was der Leitsatz nicht verdeckt:** Wo nicht erzählt wird, kann auch niemand spontan handeln. Die Wahl des Zeitpunkts begrenzt damit, wann NPCs aus eigenem Antrieb fliehen, aufgeben, abwarten oder eingreifen können (Invariante 2, [07 E5](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).

---

## 1. Schichten

```
Eingabe (HUD-Entwurf · eigene Worte · Schalter „Runde erzählen“)
   │
   ▼
Engine            runCombat: Alarics Aktion + alle NPC-Züge bis zur nächsten Entscheidung      (deterministisch, ~0,1 ms)
   │              Buchung auf der Spielernachricht: Records, Tote, XP, Beute, Quest, Erinnerung
   ▼
Bühne             Film aus gebuchten Events, sofort, überspringbar (ENT-469/475)               (unverändert)
   │
   ▼
Kampfregie        combatCue(before, after, record, input, mode, stage)                          (deterministisch, 1–4 ms)
   │              liest nur gebuchte Daten · Beat-Register mit Gewichten · keine Modellfrage · keine Wortliste
   ├── lokal ───► Quittung über den Panel-Pfad (wie Gilde/Handel): kein N, kein X, Composer frei
   │
   └── erzählt ─► Erzähler N: Engine-Block + COMBAT SINCE (stille Runden) + COMBAT BEAT (Begründung)
                  Extraktor X: unverändert (ENT-260), Firewall, Verhandlung, Revisionen wie heute
```

## 2. Invarianten

1. **Nur gebuchte Daten.** Die Regie liest Zustand vorher und nachher, Outcome, die Struktur der Eingabe (`mode`, `generated`, `label`) und ob die Bühne aktiv ist. Sie liest **nie** Text und fragt **nie** ein Modell (ENT-27, ENT-471, H-07).
2. **Wann, nicht was, mit benannter Grenze.** Die Regie bucht nichts, ändert keine Absicht und keine Moral. An einem erzählten Zug sind Verhandlungsangebote, Flucht, Kapitulation, neue Wesen und Hilferufe Sache des Erzählers; X bucht sie wie heute. **In lokalen Runden gibt es diese Initiative nicht**, weil sie auf dem HUD-Pfad aus einer von X gelesenen Absicht entsteht (`combat.js:1137–1147`, `world.js:2549–2557`). Unberührt bleibt, was die Engine selbst tut: Ein sapienter Gegner, der weder verletzt noch feindselig ist, hält sich zurück (`combat.js:1130–1131`), eine begonnene Flucht setzt sich fort (`:1136`); Gefährten folgen Alarics „Gemeinsamem Rückzug“ (`:1304–1313`).
3. **Erzählt heißt voll erzählt.** Jeder erzählte Zug hat N **und** X (ENT-260/TECH-22). Ein lokaler Zug hat keine Prosa, also nichts zu extrahieren.
4. **Eigene Worte erzählen immer.** Freitext, HUD mit eigenem Text und der Schalter „Runde erzählen“. Es gibt keine Klassifikation des Textes.
5. **Keine neue Persistenz.** Lokale Runden nutzen ausschließlich den vorhandenen Panel-Pfad: Record auf der Spielernachricht, Systempanel ohne Record, Swipe und Continue ergeben `abort`, Reload und Revisionen wie bei Gilde und Handel (ENT-470). Einzige Ergänzung: Löscht ein Regenerate das Panel, postet die Engine es aus dem Record neu.
6. **Nichts geht dem Erzähler verloren.** Stille Runden und ein still gebuchtes Kampfende erreichen den nächsten **erzählenden** Zug vollständig über die registrierte Quelle `combat_since`, gefaltet und je Kampf ein Abschnitt. Der Block bleibt unter der registrierten Kappe, solange die Kampfenden hineinpassen; Kampfenden werden nie gekürzt. Mehrere lokal beendete Kämpfe zwischen zwei Antworten (nur `mechanical`) können die Kappe überschreiten; die Kontextpackung kürzt dann nicht, sie meldet es nur (`overCap`, [02 §5.4](02_VARIANTEN_UND_EXPERIMENT.md#54-anschluss-an-die-erzählung-combat_since)). Antworten auf Systemfragen und leere Antworten unterbrechen das nicht.
7. **Kein Zusatzaufruf, keine neue Modellrolle** (KANON l.20). Die Regie spart nur Aufrufe ein.
8. **Eine Eingabe, eine Buchung** (ENT-465). Kein Auto-Kampf, keine Warteschlange.
9. **Ohne Bühne kein stiller Kampf in den Hybridmodi.** Lokale Runden setzen den Film voraus (AP-13: „lokal animierte Solo-Züge“). In der klassischen Ansicht erzählen `hybrid` und `hybrid_strict` jede Runde.

**Grenzen, die die Invarianten nicht abdecken** (aus der Prüfung, [08](08_PRUEFUNG.md)):
- **Buchungen am Antwortende.** Ein erzählter Zug führt nach der Antwort Engine-Schritte aus, die keine Extraktion brauchen: Wahrnehmung der Anwesenden, Selbstvorstellung, offene Beitritte aus `pending_combat`, das Gildensiegel auf dem Auftragszettel (`applyWorld`: Gildensiegel `world.js:3376` über `slipMarks`; Wahrnehmung, Selbstvorstellung und offene Beitritte `world.js:3399–3413`). Eine lokale Runde führt sie nicht aus; sie laufen erst beim nächsten erzählten Zug, für Wesen, die dann noch da sind. Wahrnehmung, Selbstvorstellung und Beitritte laufen an jedem Antwortende, sind also an **jeder** lokalen Runde aufgeschoben (hybrid: 21 im Archiv); das Siegel nur an lokalen Kampfenden, also nur in `mechanical`. In den Probeläufen war kein Unterschied im Endzustand sichtbar; geprüft ist das nur für s07 und s09 (KR-RT-06). Beim Gildensiegel ist der Aufschub im Replay belegt (17 von 44 lokalen Kampfenden im mechanischen Modus).
- **Chronik und Historie.** Lokale Runden erzeugen keine Chronikseite, und ihre ausgeblendeten Spielernachrichten verlassen die Prompt-Historie. Ein ganz mechanischer Kampf existiert in der Geschichte nur als Zusammenfassung des nächsten erzählten Zugs (KR-RT-11, Designfrage).
- **Beuteschutz nach lokalem Kampfende** (nur `mechanical`): Der Extraktor des nächsten erzählten Zugs kennt die schon gebuchte Beute nicht mehr als „ENGINE GRANTED THIS TURN“; erzählt N sie nach, kann X sie als Fund doppelt buchen (CS-08, zurückgestellt).

## 3. Modi

| Modus | Wer erzählt | Bühne | Für wen |
|---|---|---|---|
| `narrated` | jede Runde (heute) | egal | Spieler, die jede Runde Prosa wollen; Referenz; **Standard** |
| **`hybrid`** | Wendepunkte, Kampfende, eigene Worte, Tod, Entwicklung | nötig | Kandidat für den Zielstandard nach Naturtest |
| **`hybrid_strict`** | wie hybrid; dazu jede Runde mit Gefährten, Gegnern mit eigenem Kopf (Person, sapient, humanoid) sowie Flucht und Verfolgung | nötig | genau der vom Nutzer freigegebene Umfang N3/U34-07; Kandidat für den Zielstandard, wenn Gruppen und Personen immer erzählt bleiben sollen |
| `mechanical` | nur eigene Worte, Tod, Entwicklung; das Kampfende erzählt der nächste erzählte Zug | nicht nötig (dann nur Systempanel) | Spieltests, Routinejagd, schnelles Grinding; vor Freigabe Beuteschutz (CS-08) |

## 4. Erweiterungspunkte

| Neues Element | Was nötig ist | Was **nicht** nötig ist |
|---|---|---|
| **Boss-Phase / Signaturangriff** (KAMPF-04) | Engine bucht die Phase als Event oder Zustand → ein Eintrag `boss_phase` mit Gewicht `beat` im Beat-Register | keine Erzähleranweisung, kein Sonderpfad |
| **Verstärkung** (U34-07, später) | Engine bucht Neuankömmlinge → Beat `cast/joined` feuert bereits | nichts |
| **Gegnerrollen** (Heiler, Schütze, Anführer) | Rolle im Kämpfer (`fixed`) → optional ein Beat „Anführer fällt“ | keine Wortliste |
| **Umgebung** (Fate-artiger Vorteil, `ability_world`) | Freitext → erzählt (eigene Worte) | nichts in der Regie |
| **größere Gruppen** | nichts; `last`/`ally`/`champion` sind gruppenfähig, `combat_since` faltet (Grenze der Kappe: Invariante 6). Die Bühne braucht ggf. eine Sammeldarstellung (R8 P11). | – |
| **neue Fähigkeiten, Builds, Ausrüstung** | nichts in der Regie; der Film kommt aus Events, `combat_since` aus Records | – |
| **ansprechbare Gegner** (falls Goblins/Ogres sprechfähig werden) | `negotiators()` erweitert die Menge → `opening`/`talker` greifen automatisch | – |
| **NPC-Kampf-KI** ([KAMPF-25](../../ideenregister/REGISTER.md#kampf-25), künftige Forschung) | Die Engine bucht Entkommen, Kapitulation, Niederlegen oder Seitenwechsel als Schicksal eines Kämpfers → `cast` feuert bereits (den Beginn einer Flucht erzählt `hybrid_strict` über `flight`); neue Verhaltensmomente, die erzählt werden sollen, bekommen einen Beat-Eintrag | keine Erzähleranweisung, kein neuer Pfad |
| **ein weiterer Umfangsmodus** | je ein Eintrag in `COMBAT_NARRATION` und `TOLD` (welche Gewichte erzählt werden), eine Option in den Einstellungen (`index.js`) und in der Modusliste des Composers (`action_composer.js:482`); ob er die Bühne braucht, folgt aus `combat_director.js:150` (jeder Modus außer `mechanical`) | kein neuer Codepfad; die Modusliste aus einer Quelle wäre eine kleine Folgearbeit |
| **Schwellen** | `THRESHOLDS` (25 %, 50 %/25 %, 50 %) zentral; Spielgefühl, kein Balancing | – |

**Bekannte Kopplung:** Die Gründe vor den Beats lesen Felder des Runtime-Records (`command`, `action_error`, `target_question`, `own_phase_refused`, `party_call(s)`; dazu der Verhandlungszustand `encounter.negotiation` und die Outcome-Felder `negotiation_result`/`party_answer`). Ein neuer Systemzustand dieser Art muss dort nachgetragen werden, sonst bleibt er lokal (C9). Vor einer Integration sollte das eine einzige Prüfung „ist dieser Record ein Systemzug?“ aus der Runtime sein, nicht eine Liste in der Regie.

## 5. Folgearbeiten nach Priorität

**Vor einer Integration (P1):**

1. **Kompakte Quittung** (ENT-474, [07 E8](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)): Zugbilanz-Zeilen der Bühne und das Kampfende statt des vollen Zug-Panels (bis 33 Zeilen in einer Gruppen-Eröffnung, sonst 13–19); Details auf Wunsch. Das bisherige Panel ist dasselbe, das jeder erzählte Zug heute über der Prosa zeigt ([Bild](bilder/kr-hybrid-r2-after.jpg)), nur ohne Prosa.
2. **Kanon-Entscheidung** zur unerzählten Kampfrunde (KANON l.363 „Erzählung … oder Kampfsteuerung“, [07 E3](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)) und zu den benannten Verlusten ([07 E11](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).
3. **Für `mechanical`: Beuteschutz nach lokalem Kampfende** (CS-08). Die Liste der Engine-Gaben des letzten Kampfendes muss dem Extraktor des nächsten erzählten Zugs vorliegen, solange dieser das Ende erzählt. Ohne diesen Schutz `mechanical` nicht freigeben.
4. **Systemzustände aus einer Quelle** (Kopplung oben, C9).

**Mit dem Naturtest (P2):**

5. **„Nachträglich erzählen“.** Heute erzählt nur die **nächste** Eingabe mit dem Schalter die stillen Runden mit. Eine Variante wäre eine synthetische Antwort mit Record `extraction:{status:'skipped', reason:'local'}`, die ein Swipe erzählt. Dafür müssten `processReplyAny`, `lastReplyIndex` und die Prompt-Historie geprüft werden.
6. **Kampfzeit** ([07 E4](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)). Die Engine bucht im Kampf heute keine Zeit; nur X tut es gelegentlich. Mit lokalen Runden steht die Uhr ganz. Vorschlag: eine feste Kampfzeit je Kampf oder Runde beim Kampfende, durch die Engine gebucht.
7. **Antwortseitige Engine-Schritte für lokale Runden** (Wahrnehmung, Selbstvorstellung und offene Beitritte an jeder lokalen Runde, das Gildensiegel an lokalen Kampfenden): prüfen, ob eine lokale Runde sie selbst ausführen soll, statt auf die nächste Antwort zu warten (KR-RT-06).
8. **Kampferinnerung lesbar machen.** `fightMemory` zeigt rohe IDs (`mon.old_crown_catacombs_c1_l1_e1_1`, R3/R4). Weil lokale Runden keine X-Erinnerungen erzeugen, wird diese Engine-Erinnerung wichtiger.
9. **Lokale Runde schneller.** Bis zur Buchung vergehen 0,8–1,3 s, weil Bind-Save und ST-Generate durchlaufen. Ein direkter Panel-Pfad ohne ST-Generate würde das kürzen; er greift aber in die ST-Bindung ein und braucht deshalb eine eigene Probe.
10. **Turn-Card für lokale Runden:** Schaden an Gegnern, Besiegte, Gefährten-HP (R5 §5.5).
11. **Chronik:** lokale Runden in der Chronik sichtbar machen, etwa als Kampfseite aus den Records (KR-RT-11), falls der Nutzer das will.
12. **Eröffnungsbasis aus den tatsächlichen HP.** Die Eröffnungsrunde misst gegen volle Stärke (`baseline`); wer schon an oder unter der jeweiligen Schwelle in den Kampf geht (Alaric und Gefährten 25 %, Elite und Boss 50 %, Ansprechbare 50 %/25 %), löst `peril`, `ally_peril`, `champion` oder `hurt` schon in der Eröffnung aus ([02 §3](02_VARIANTEN_UND_EXPERIMENT.md#3-varianten-im-offline-replay)). Die Regie erzählt dadurch eher zu oft, nie zu selten. Vorschlag: Alaric und Gefährten mit ihren HP aus dem Zustand vorher, Gegner wie bisher bei voller Stärke.

**Später (P3):**

13. **Kürzere Kampferzählung an Beats** (≈ 100 Wörter statt ≈ 240 → nach der Steigung 110–127 ms/Wort aus [01 §5](01_ANALYSE_BESTEHENDE_KAMPFARCHITEKTUR.md) grob 15–18 s je erzähltem Zug; R4 §5.3 schätzte für 220 → 100 Wörter grob 10–13 s). Getrennt testbar, braucht echte Antworten.
14. **NPC-Initiative zwischen Wendepunkten** ([07 E5](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)):
    - Vorerst: Die Beats `talker` (bei 50 % und 25 %, und bei jedem ausscheidenden Kameraden), `last`, `champion`, `peril`, `ally` und `closing` öffnen die Erzählung, an der X eine Absicht buchen kann.
    - Später möglich wäre am Beat eine strukturierte NPC-Entscheidung nach dem Muster `party_decision`/`HELP_DECISION`. Das wäre +1 kleiner Aufruf nur an diesem Beat und braucht eine Nutzerentscheidung (KANON l.20).
    - Ohne Zusatzaufruf, von der Engine-Seite: die vom Nutzer vorgemerkte NPC-Kampf-KI ([KAMPF-25](../../ideenregister/REGISTER.md#kampf-25)). Ihre gebuchten Entscheidungen erreichen die Erzählung über `cast`, ohne dass die Regie sich ändert.
15. **Sammeldarstellung gleichartiger Gegner** auf der Bühne (R8 P11), unabhängig von der Regie.
16. **Kampfcode ordnen** (AP-33: Eröffnungspfade, `damagePreview`, Altpfade). Das ist unabhängig von der Regie und nicht Teil dieses Vorschlags.

## 6. Was die Zielarchitektur bewusst nicht tut

- keine Moral- oder Temperament-Automatik (ENT-28, Kanon l.375)
- keine Gegnerabsicht je Zug (ENT-19)
- keine Bark- oder Vorlagen-Prosa als Ersatz für den Erzähler
- kein Auto-Kampf, keine Runden-Warteschlange (ENT-465)
- keine Hintergrund-Erzählung parallel zur nächsten Runde (Featherless seriell)
- keine Änderung an Kampfwerten, Klassenbalance oder Fortschritt
- kein Eingriff in Extractor, Firewall, Verhandlung oder Bühne
