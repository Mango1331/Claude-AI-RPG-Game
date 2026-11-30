# Forschung C – Registerpflegevorschlag

**30.11.2026 · Vorschlag, keine Registeränderung, keine Nutzerentscheidung.** Zentrale Quelle bleibt [`ideenregister/register.json`](../../ideenregister/register.json). Anwendung erst nach unabhängigem GPT-Gegenreview und Nutzerentscheidung zu C1–C12 ([Bericht §14](../AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#14-offene-nutzerentscheidungen)); die Entscheidungen können Stand und Hinweis der neuen Einträge ändern.

## Anwenden

```bash
python3 -I recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/register_vorschlag_anwenden.py
```

```bash
python3 -I ideenregister/register.py --schreiben
```

Das Skript fügt neue Einträge hinter dem letzten Eintrag ihrer Domäne ein, hängt Entscheidungen an, ändert bestehende Einträge nur in den genannten Feldern und schreibt im Originalformat (`indent=1`, keine Umsortierung). Es bricht ab, wenn eine Kennung bereits existiert. **Prüfung am 30.11.2026** in einer Wegwerfkopie von `main` (`267f911a` + Bericht): `register.py --schreiben --ohne-git` → **OK**, 147 Einträge, 89 Entscheidungen, alle Belegdateien und Anker vorhanden; Diff nur additiv bzw. in den genannten Feldern.

## Neue Einträge

| Kennung | Titel | Status / Entscheidung | Entscheidung im Bericht |
|---|---|---|---|
| NPC-13 | Kartenhygiene: persönliche Momente, Begleiterzeilen, Rollen- und Treffpunktschutz | nicht umgesetzt / vorgeschlagen (Reviewer) | C1, C10; Stufe 0 |
| NPC-14 | Gemeinsame Geschichte als deterministische Kartenzeile | nicht umgesetzt / zur Entscheidung | C4 |
| NPC-15 | Haltung als belegte qualitative Sicht, entkoppelt von der Kampfzahl | nicht umgesetzt / zur Entscheidung | C2, C9, C10 |
| NPC-16 | Ausgesprochene Absichten, Treffpunkte und ein optionaler Initiative-Hinweis | nicht umgesetzt / zur Entscheidung | C5, C6 |
| PARTY-06 | Soziale Begleiterschicht: eigene Anliegen, Beziehungskontext bei Einladung, Wiedersehen | nicht umgesetzt / zur Entscheidung | C11, C12 |

## Neue Entscheidungsgedächtnis-Einträge (Reviewer-Empfehlungen, keine Nutzerentscheidungen)

| Kennung | Inhalt | Art |
|---|---|---|
| ENT-87 | Mehrere Beziehungszahlen oder sichtbare Disposition | verworfen (Reviewer, Forschung C) |
| ENT-88 | Persönlichkeitssaatgut beim ersten Auftritt; automatisch abgeleitete Interessen | verworfen (Reviewer, Forschung C) |
| ENT-89 | Bestehende Haltungszahl ohne Entkopplung häufiger buchen | verworfen (Reviewer, Forschung C) |

## Änderungen an bestehenden Einträgen

| Kennung | Feld | Änderung |
|---|---|---|
| NPC-04 | Entscheidung, Beobachtung, Siehe, Belege | Stand „zurückgestellt (Roadmap)“ → „zur Entscheidung (Nutzer)“, Hinweis auf C2/C7/C10; Ursache User21; Siehe NPC-13, NPC-15 |
| NPC-05 | Entscheidung (Hinweis), Belege | Empfehlung C7-A ergänzt |
| NPC-06 | Beobachtung, Siehe, Belege | `agenda` 2-mal im Korpus; Siehe NPC-16 |
| NPC-08 | Beobachtung, Belege | Empfehlung C8-B |
| NPC-10 | Beobachtung, Siehe, Belege | NPC-14 zuerst; LoCoMo-Befund |
| NPC-11 | Beobachtung, Siehe, Belege | Rollen-/Treffpunktverlust in NPC-13 gebündelt |
| NPC-12 | Entscheidung (Hinweis), Siehe, Belege | C9/C10; Siehe NPC-15 |
| PARTY-05, PROG-10 | Siehe, Beobachtung/Belege | Siehe PARTY-06 |
| WELT-06, WELT-12 | Siehe, Beobachtung | gemeinsamer Hinweisplatz; Beziehungssignal und Ortsbindung |
| UI-I3 | Siehe | NPC-14 |

Die vollständigen Feldwerte stehen in [`register_vorschlag.json`](register_vorschlag.json).
