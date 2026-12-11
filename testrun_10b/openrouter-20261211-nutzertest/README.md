# Nutzertest 11.12.2026 – Designvereinfachungen D1–D7 und nutzerorientierter OpenRouter-Naturtest (Archiv)

**Zwischenstand** nach Phase 1 und Phase 2 Welle A (Kandidaten N2/N2H, Profil `user_v2`); Welle B auf N3 (Profil
`user_v3`) läuft und ist hier noch nicht enthalten. Das Gesamtarchiv mit Phase 2, Phase 3, der Endabnahme und dem
Abschlussbericht folgt in diesem Ordner. Dieser Stand sichert die Originale gegen einen Containerneustart.

- Produkt: Branch `experiment/287-architecture-simplification`.
  - K18 `be606453`: D1–D6 umgesetzt.
  - N1 `a4f346c6`: Stand der Phase 1.
  - N2 `65d26460`: Kandidat für Phase 2, Welle A.
  - N2H `c8b496b4`: N2 plus Runner-Korrektur HUD-14 (nur Testwerkzeug); Wiederholung N2-W-42001-T1.
  - `cf466265`: Spielerprofil `user_v3` (nur Testspieler).
  - N3 `a8fe547c`: Befunde der Welle A (REG-01, CLAR-01, DUN-01, YEAR-01, HUD-15/16, TAKE-01, DESK-02); Kandidat für
    Welle B.
  - A0 `851f6278` bleibt unverändert.
  - Keine reguläre Produktübernahme, keine Versionsanhebung.
- Modell: `z-ai/glm-5.3-flash` mit reasoning low, Route `wafer/us`, ohne stillen Fallback. Höchstens 3 parallele
  Anbieteranfragen.
- Alle Browserläufe liefen in isolierten SillyTavern-Testinstanzen. Featherless und persönliche SillyTavern-Daten wurden
  nicht genutzt.
- Zugangsdaten injiziert nur der Proxy; sie sind nirgends gespeichert. `werkzeuge/archive_nu.py` verweigert Dateien mit
  schlüsselartigen Werten oder E-Mail-Adressen.

## Inhalt

| Ordner | Inhalt |
|---|---|
| `kampagnen/phase1_nutzerprofil/` | Gezielte Stichproben mit dem neuen Nutzerprofil `user_v1` (Gilde G, Handel T, Bergung B, Jagd/HUD H) auf N1. Je Lauf: Chat, Completion-Log, Spielerentscheidungen, Bildschirme, `run.json`, Digest, Runner-Protokoll. |
| `kampagnen/phase1_vergleichsspieler/` | Dieselben Lagen mit dem alten Stress- und Vergleichsspieler (GX, TX). |
| `kampagnen/phase2/` | Freie Langkampagnen der Phase 2, Welle A mit `user_v2` (Krieger W, Schurke R, Magier M; je etwa 80 Eingaben) auf N2/N2H. |
| `kampagnen/abgebrochen/` | Technische Abbrüche, jeweils mit `ABBRUCH.md` (Grund). Die Wiederholungen tragen `-T1` bzw. `-T2`. |
| `auswertung/` | Bewertungen je Lauf (`*.eval.json`), Rubrik und Bewerterauftrag, Beobachtungsliste, Profiltreue (`fidelity_N1.json`), Notizen zu D1/D3, D4 und D6, Prüfung der Wächter-Sperre (`HALT_REVIEW.md`), Änderungsregister Phase 1 → N2 und Welle A → N3 (`REGISTER_N2.md`), Bewertungen der Welle A. |
| `experimente/probes/elsewhere/` | Gegenprobe zur Planer-Regel N2-09: aufgezeichnete Anfragen, alter und neuer Wortlaut (v1, v2, v2b), 0,034 USD. |
| `experimente/probes/regcard/` | Gegenprobe REG-01 (Registrierungskarte im Planerkatalog): alt 18/20 Zahlung bei klaren Worten, neu 18/18, Schutzfälle 6/6; 0,028 USD. |
| `experimente/probes/gate/` | Gegenprobe DUN-01 (Extraktor am eigenen Dungeonzugang): Ankunft alt 0/4, neu 6/6; echter Halt alt 2/2, neu 4/4; 0,0095 USD. |
| `profil/` | Profilanalyse der persönlichen Usertests (`testrun_10b/user-*`): Bericht, Kennzahlen, Few-Shot-Kandidaten, Skripte, Annotationen. |
| `messung/` | Ledger, Budget, Sperren, Transport; Anfrage- und Antwortkörper abgeschlossener Läufe und Proben; Protokolle der Warteschlangen. |
| `werkzeuge/` | Labor-Werkzeuge, Leitfäden (`guides/`) und Laufpläne (`plans/`). |

## Kosten (Ledger, Stand Archivierung)

| Gruppe | USD | Aufrufe |
|---|---|---|
| p1 (Phase 1, Nutzerprofil) | 0,3005 | 700 |
| x (Vergleichsspieler und Proben) | 0,1314 | 252 |
| p2 Welle A (N2-W-42001, -T1, N2-R-42002, N2-M-42003) | 0,5290 | |
| **Summe abgeschlossener Läufe und Proben** | **0,9609** | |

Welle B lief bei der Archivierung (Ledger dort schon mit ihren ersten Aufrufen).

Die Auftragsgrenze beträgt 3,00 USD, die operative Grenze 2,95 USD. Für die Endprüfung (p3) sind 0,85 USD reserviert.

Prüfsummen stehen in `MANIFEST.sha256`.
