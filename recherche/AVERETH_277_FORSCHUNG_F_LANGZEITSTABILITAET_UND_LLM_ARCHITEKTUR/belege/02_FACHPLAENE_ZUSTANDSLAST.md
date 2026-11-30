# Beleg 02 – Hypothetische Zustandslast der Fachpläne B–E und G

**Keine Produktmechanik.** Alle fünf Fachpläne sind bestätigt, aber nicht implementiert. Grundregel aller Pläne: keine zweite Zustandsbank, nur Ereignisse, Fold und Projektionen ([B 50](../../AVERETH_FACHPLAN_B_WELT_UND_PULSE.md), [C 109](../../AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md), [D 115](../../AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md), [G 72](../../AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md)). Zeilenangaben beziehen sich auf die Pläne auf `main` vom 30.11.2026 (stichprobenartig gegengeprüft). Nicht spezifizierte Mengen sind als **Annahme** gekennzeichnet; das Modell steht in [`werkzeuge/hypothese_bg.mjs`](../werkzeuge/hypothese_bg.mjs).

| Struktur | Plan | Ort im Zustand | Ereignisse | Wachstum | Obergrenze | Promptwirkung (Tokens) | Quelle |
|---|---|---|---|---|---|---|---|
| PULSE-Erweiterung (`halt`, `passing`, `anchor`, `cue`, `hint`, Motiv ≤ 80 Zeichen) | B | `s.pulse.recent[]` | `pulse.rolled`, `pulse.outcome` | je offenem Fenster | letzte 4 offenen Fenster (Code `domain.js:123`) | N: Motiv +25–35, Weltbeleg +5–15 | B 88–89, 350 |
| Hinweisplatz | B+C | `s.hint_recent` + Hinweisversion je Identität | `outcome.recorded auth.hint` | ≤ 1 je Zug | 8 Schlüssel; **Versionsprojektion je Identität: Form offen, keine Grenze** | N ≈ 35–50 (C ≤ 45) | B 90, 113, 130; C 362 |
| Gerüchte, öffentliche Anliegen, Kalender | B | nichts Neues (abgeleitet) | bestehendes `learn`/`reportPlace` | je Gespräch | 1 je Gespräch und Siedlung | N 30–45 | B 418–464 |
| Kampf-Erinnerung `fight` | C | `memories[]` | `memory.recorded` | je Kampf | keine | über Geschichte ≤ 200 Zeichen | C 155, 521 |
| Haltungsnotiz `regard` (12 Facetten, Notiz ≤ 80 Zeichen) | C | `memories[].regard` | `memory.recorded` | „real selten“ | ≤ 1 je Halter und Antwort; Karte ≤ 2 | N +20–40 je Karte, X ≈ 60 | C 225–264 |
| Absicht `thread kind plan` | C | `threads{}` | `thread.set` | „wenige“ | keine (Ablauf bleibt Historie) | N +≈25 je Absicht, X +≈40 | C 313–331, 445 |
| `spans`, `social.since` | C | abgeleitet | – | je Begleiter/Wiederbegegnung | – | – | C 154, 268 |
| Vertrag v2 | D | `quests{}` | `quest.created/status/objective/impossible` | je Brettgenerierung | keine Bereinigung (Code: Quests werden nie gelöscht) | Brett +500–800, N +30–80 je aktivem Vertrag | D 165–196, 892–895 |
| Anker `s.anchors` | D+G | `s.anchors{}` | `anchor.established/bound/found/assigned` | D je Vertrag, G bei erstem Kontakt | G: Orientierung je Reich; Vorrat ≤ 3 | N 30–55, X 20–60 nur im Suchbereich | D 201–213, G 98–217, 906 |
| Tatenbuch | D/E/G | `career.deeds{key}` | `career.recorded` | bedeutsame Taten | einmal je Schlüssel | keine Angabe | D 623, E 384, G 614–621 |
| Unikat-/Herkunftsmerkmal | E/G | Objektprofil | `object.created` | Beute, Anfertigung, Anker | inhaltlich begrenzt | nur Anzeige | E 473, G 418–426 |
| Anfertigungen | G | `s.commissions` | `commission.ordered/delivered` | Spielerbestellung | – | – | G 489–491 |

**Prompt-Obergrenzen der Pläne:** B: „PULSE-Zeile plus höchstens zwei kurze Zusatzzeilen“ (B 167). C: Soziales ersetzt Pflichtzeilen, nie „als weiterer ungedeckelter Pflichtabschnitt“ (C 80); Karte ≤ 5 Zeilen à ≤ 210 Zeichen (C 426). G: „Anlasszeilen, keine Pflichtabschnitte“ (G 887). Die Messung der Plan-Prompts verschiebt D ausdrücklich nach Forschung F bzw. Test T17 (D 789, 811).

**Datensatzgrößen** (minifizierte JSON-Beispiele der Pläne): Vertrag v2 949 B · Stättenanker 1.216 B · Vorratseintrag 314 B · Meister 624 B · Legende 465 B · `plan`-Delta 358 B · Erinnerung mit `regard` 318 B · Tat 390 B · Unikat-`object.created` 248 B · Merkmal+Herkunft 378 B · Anfertigungszeile 357 B · `anchor.bound` 215 B · `quest.objective` 212 B.

**Unbegrenzte Posten:** Erinnerungen (fight/regard), `plan`-Threads, v2-Verträge, Questanker, Tatenbuch, Hinweisversion je Identität. **Begrenzte Posten:** `pulse.recent` (4), `hint_recent` (8), G-Weltanker (durch Inhalt), Vorrat (≤ 3 je Reich).

Ergebnis des Modells für `mixed`: bei 1.000 Nachrichten +63 KB Zustand (+12 %), +73 KB Eventlog (+4 %), Fold ≈ +2 ms; bei 5.000 Nachrichten +205 KB Zustand (+8 %), +233 KB Eventlog (+2 %), Fold ≈ +8 ms ([Bericht §2.3](../../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#23-hypothetische-zusatzlast-der-fachpläne-be-und-g)).
