# Nutzertest 11.12.2026 – Designvereinfachungen D1–D7 und nutzerorientierter OpenRouter-Naturtest (Archiv)

**Zwischenstand** nach Phase 1 und dem Kandidaten N2; Phase 2 läuft. Das Gesamtarchiv mit Phase 2, Phase 3, der
Endabnahme und dem Abschlussbericht folgt in diesem Ordner. Dieser Stand sichert die Originale gegen einen
Containerneustart.

- Produkt: Branch `experiment/287-architecture-simplification`.
  - K18 `be606453`: D1–D6 umgesetzt.
  - N1 `a4f346c6`: Stand der Phase 1.
  - N2 `65d26460`: Kandidat für Phase 2.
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
| `kampagnen/abgebrochen/` | Technische Abbrüche, jeweils mit `ABBRUCH.md` (Grund). Die Wiederholungen tragen `-T1` bzw. `-T2`. |
| `auswertung/` | Bewertungen je Lauf (`*.eval.json`), Rubrik und Bewerterauftrag, Beobachtungsliste, Profiltreue (`fidelity_N1.json`), Notizen zu D1/D3, D4 und D6, Prüfung der Wächter-Sperre (`HALT_REVIEW.md`), Änderungsregister Phase 1 → N2 (`REGISTER_N2.md`). |
| `experimente/probes/elsewhere/` | Gegenprobe zur Planer-Regel N2-09: aufgezeichnete Anfragen, alter und neuer Wortlaut (v1, v2, v2b), 0,034 USD. |
| `profil/` | Profilanalyse der persönlichen Usertests (`testrun_10b/user-*`): Bericht, Kennzahlen, Few-Shot-Kandidaten, Skripte, Annotationen. |
| `messung/` | Ledger, Budget, Sperren, Transport; Anfrage- und Antwortkörper abgeschlossener Läufe und Proben; Protokolle der Warteschlangen. |
| `werkzeuge/` | Labor-Werkzeuge, Leitfäden (`guides/`) und Laufpläne (`plans/`). |

## Kosten (Ledger, Stand Archivierung)

| Gruppe | USD | Aufrufe |
|---|---|---|
| p1 (Phase 1, Nutzerprofil) | 0,3035 | 700 |
| x (Vergleichsspieler und Probe) | 0,0936 | 190 |
| p2 (Phase 2, laufend) | 0,0362 | 91 |
| **Summe** | **0,4333** | |

Die Auftragsgrenze beträgt 3,00 USD, die operative Grenze 2,95 USD. Für die Endprüfung (p3) sind 0,85 USD reserviert.

Prüfsummen stehen in `MANIFEST.sha256`.
