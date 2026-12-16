# 05 · Empfohlene Zielarchitektur

[← Übersicht](README.md)

**Empfehlung:** Die Kampfregie mit drei Modi wird nach einem gemeinsamen Naturtest zur Produktarchitektur des Kampfes. Zielstandard ist **hybrid**. `narrated` bleibt als gleichwertiger Modus, `mechanical` dient Spieltests und Routinejagd. Bis zur Freigabe bleibt `narrated` Standard, also das heutige Verhalten.

**Leitsatz:** *Die Engine löst auf und bucht, die Bühne zeigt, die Kampfregie entscheidet nur, **wann** erzählt wird, und der Erzähler entscheidet, **was** an diesem Moment geschieht.*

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
Kampfregie        combatCue(before, after, record, input, mode)                                 (deterministisch, 1–3 ms)
   │              liest nur gebuchte Daten · Beat-Register · keine Modellfrage · keine Wortliste
   ├── lokal ───► Quittung über den Panel-Pfad (wie Gilde/Handel): kein N, kein X, Composer frei
   │
   └── erzählt ─► Erzähler N: Engine-Block + COMBAT SINCE (stille Runden) + COMBAT BEAT (Begründung)
                  Extraktor X: unverändert (ENT-260), Firewall, Verhandlung, Revisionen wie heute
```

## 2. Invarianten

1. **Nur gebuchte Daten.** Die Regie liest Zustand vorher und nachher, Outcome und die Struktur der Eingabe (`mode`, `generated`, `label`). Sie liest **nie** Text und fragt **nie** ein Modell (ENT-27, ENT-471, H-07).
2. **Wann, nicht was.** Die Regie bucht nichts, ändert keine Absicht und keine Moral. An einem erzählten Zug sind Verhandlungsangebote, Flucht, Kapitulation, neue Wesen und Hilferufe Sache des Erzählers; X bucht sie wie heute.
3. **Erzählt heißt voll erzählt.** Jeder erzählte Zug hat N **und** X (ENT-260/TECH-22). Ein lokaler Zug hat keine Prosa, also nichts zu extrahieren.
4. **Eigene Worte erzählen immer.** Freitext, HUD mit eigenem Text und der Schalter „Runde erzählen“. Es gibt keine Klassifikation des Textes.
5. **Keine neue Persistenz.** Lokale Runden nutzen ausschließlich den vorhandenen Panel-Pfad: Record auf der Spielernachricht, Systempanel ohne Record, Swipe ergibt `abort`, Reload und Revisionen wie bei Gilde und Handel (ENT-470).
6. **Nichts geht dem Erzähler verloren.** Stille Runden und ein still gebuchtes Kampfende erreichen den nächsten erzählten Zug vollständig über die registrierte Quelle `combat_since`, gekappt und gefaltet.
7. **Kein Zusatzaufruf, keine neue Modellrolle** (KANON l.20). Die Regie spart nur Aufrufe ein.
8. **Eine Eingabe, eine Buchung** (ENT-465). Kein Auto-Kampf, keine Warteschlange.

## 3. Modi

| Modus | Wer erzählt | Für wen |
|---|---|---|
| `narrated` | jede Runde (heute) | Spieler, die jede Runde Prosa wollen; Referenz |
| **`hybrid`** | Wendepunkte, Kampfende, eigene Worte, Tod, Entwicklung | **empfohlener Zielstandard** nach Naturtest |
| `mechanical` | nur eigene Worte, Tod, Entwicklung; das Kampfende erzählt der nächste erzählte Zug | Spieltests, Routinejagd, schnelles Grinding |

## 4. Erweiterungspunkte

| Neues Element | Was nötig ist | Was **nicht** nötig ist |
|---|---|---|
| **Boss-Phase / Signaturangriff** (KAMPF-04) | Engine bucht die Phase als Event oder Zustand → ein Eintrag `boss_phase` im Beat-Register | keine Erzähleranweisung, kein Sonderpfad |
| **Verstärkung** (U34-07, später) | Engine bucht Neuankömmlinge → Beat `cast/joined` feuert bereits | nichts |
| **Gegnerrollen** (Heiler, Schütze, Anführer) | Rolle im Kämpfer (`fixed`) → optional ein Beat „Anführer fällt“ | keine Wortliste |
| **Umgebung** (Fate-artiger Vorteil, `ability_world`) | Freitext → erzählt (eigene Worte) | nichts in der Regie |
| **größere Gruppen** | nichts; `last`/`ally`/`champion` sind gruppenfähig. Die Bühne braucht ggf. eine Sammeldarstellung (R8 P11). | – |
| **neue Fähigkeiten, Builds, Ausrüstung** | nichts in der Regie; der Film kommt aus Events, `combat_since` aus Records | – |
| **ansprechbare Gegner** (falls Goblins/Ogres sprechfähig werden) | `negotiators()` erweitert die Menge → `opening`/`wavering` greifen automatisch | – |
| **Schwellen** | `THRESHOLDS` (25 %/50 %) zentral; Spielgefühl, kein Balancing | – |

## 5. Folgearbeiten nach Priorität

**Vor einer Integration (P1):**

1. **Befunde aus der Prüfung** ([08](08_PRUEFUNG.md)) beheben bzw. bewerten.
2. **Kompakte Quittung** (ENT-474): Zugbilanz-Zeilen der Bühne und das Kampfende statt des vollen Zug-Panels; Details auf Wunsch. Das bisherige Panel ist dasselbe, das jeder erzählte Zug heute über der Prosa zeigt ([Bild](bilder/kr-hybrid-r2-after.jpg)), nur ohne Prosa.
3. **Kanon-Entscheidung** zur unerzählten Kampfrunde (KANON l.363 „Erzählung … oder Kampfsteuerung“, [07 E3](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).

**Mit dem Naturtest (P2):**

4. **„Nachträglich erzählen“.** Heute erzählt nur die **nächste** Eingabe mit dem Schalter die stillen Runden mit. Eine Variante wäre eine synthetische Antwort mit Record `extraction:{status:'skipped', reason:'local'}`, die ein Swipe erzählt. Dafür müssten `processReplyAny`, `lastReplyIndex` und die Prompt-Historie geprüft werden.
5. **Kampfzeit** ([07 E4](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)). Die Engine bucht im Kampf heute keine Zeit; nur X tut es gelegentlich. Mit lokalen Runden steht die Uhr ganz. Vorschlag: eine feste Kampfzeit je Kampf oder Runde beim Kampfende, durch die Engine gebucht.
6. **Kampferinnerung lesbar machen.** `fightMemory` zeigt rohe IDs (`mon.old_crown_catacombs_c1_l1_e1_1`, R3/R4). Weil lokale Runden keine X-Erinnerungen erzeugen, wird diese Engine-Erinnerung wichtiger.
7. **Lokale Runde schneller.** Bis zur Buchung vergehen 1,0–1,35 s, weil Bind-Save und ST-Generate durchlaufen. Ein direkter Panel-Pfad ohne ST-Generate würde das kürzen; er greift aber in die ST-Bindung ein und braucht deshalb eine eigene Probe.
8. **Turn-Card für lokale Runden:** Schaden an Gegnern, Besiegte, Gefährten-HP (R5 §5.5).

**Später (P3):**

9. **Kürzere Kampferzählung an Beats** (≈ 100 Wörter statt 240 → ≈ 10–13 s je erzähltem Zug). Getrennt testbar, braucht echte Antworten.
10. **NPC-Initiative zwischen Wendepunkten** ([07 E5](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)):
    - Vorerst nichts: Der Beat `wavering` öffnet für Ansprechbare die Erzählung.
    - Später möglich wäre am Beat eine strukturierte NPC-Entscheidung nach dem Muster `party_decision`/`HELP_DECISION`. Das wäre +1 kleiner Aufruf nur an diesem Beat; es entspricht dem Zielbild B aus C2-F3 und braucht eine Nutzerentscheidung.
11. **Sammeldarstellung gleichartiger Gegner** auf der Bühne (R8 P11), unabhängig von der Regie.
12. **Kampfcode ordnen** (AP-33: Eröffnungspfade, `damagePreview`, Altpfade). Das ist unabhängig von der Regie und nicht Teil dieses Vorschlags.

## 6. Was die Zielarchitektur bewusst nicht tut

- keine Moral- oder Temperament-Automatik (ENT-28, C2-F3)
- keine Gegnerabsicht je Zug (ENT-19)
- keine Bark- oder Vorlagen-Prosa als Ersatz für den Erzähler
- kein Auto-Kampf, keine Runden-Warteschlange (ENT-465)
- keine Hintergrund-Erzählung parallel zur nächsten Runde (Featherless seriell)
- keine Änderung an Kampfwerten, Klassenbalance oder Fortschritt
- kein Eingriff in Extractor, Firewall, Verhandlung oder Bühne
