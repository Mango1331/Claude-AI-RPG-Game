# Spieleridee – PULSE-Wahrscheinlichkeit (noch keine Kanonentscheidung)

[Originalfeedback](PLAYER_FEEDBACK.txt) · [Zwischenreview](REVIEW.md)

Aktuelle .268-Logik: `p = min(60, 1.75 * base, base * (1 + 0.15 * misses))`. content/rules.json und src/v4/pulse.js: Reise Tag/Abend/Nacht 35/40/45%, Wildnis 20/24/28%, Straße 10/12/8%, innen 6/8/3%, Dungeon 15/15/15%. Reise-Frame wird nicht nach Sicherheit eines bekannten Weges abgestuft. Miss-Streak gemeinsam über Frames, echte geschlossene Würfe erhöhen ihn, Öffnung setzt ihn zurück, ausgeschlossene Züge ändern ihn nicht.

T3 innen 6/27.59, T5 6.9/19.61, T7 7.8/36.19, T8 Reise 50.75/12.38 (meeting), T9 wild 20/88.37, T10 23/31.97, T11 26/37.10. Format Chance/Wurf. T4 und T6 kein Wurf. T8 drei vorherige Misses, Basis35, +15,75 Prozentpunkte.

Diskussionsvorschlag (keine Implementierung): additive, begrenzte Chance = Grundwert + Umgebung + Tageszeit + begrenzter Count. Zum Vergleich beispielhaft Grundwert3%, Umgebung sicherer Weg +4, normaler Reiseweg +7, Wildnis +12, gefährliche Gegend +17; Tag +0, Nacht in tatsächlich gefährdeter Umgebung z.B. +5; Count +1 Prozentpunkt pro berechtigtem erfolglosem Wurf, max +10, Gesamtkappe vorläufig 40%. Keine System-/Combat-/Hardstop-Messages mitzählen, sonst lädt ein langes Gespräch die folgende sichere Reise auf. Zählweise, Risiko und eventuelle separate Reise-/Szenenstreaks sind offene Designparameter. Keine generelle Schutzgarantie für erste Reise und kein zwangsläufiger Event nach N Nachrichten.

Rechenbeispiel für fünf gleichartige berechtigte Würfe ab Count0 (Wahrscheinlichkeit mindestens einer Öffnung = 1 - Produkt(1-p_i), entlang der Folge geschlossener Würfe):

| Modell/Frame Tag | erster Wurf | vierter Wurf | mindestens 1 in 5 |
|---|---:|---:|---:|
| .268 Reise | 35% | 50,75% | 95,41% |
| .268 Wildnis | 20% | 29% | 77,99% |
| Beispiel sicherer Weg | 7% | 10% | 37,63% |
| Beispiel normaler Weg | 10% | 13% | 47,26% |
| Beispiel Wildnis | 15% | 18% | 60,64% |
| Beispiel gefährdet | 20% | 23% | 71,15% |

T8 wäre im Beispiel sicherer Weg 10% bei drei Misses; derselbe Wurf 12,38 würde geschlossen bleiben. Ob die tatsächliche Route sicher eingestuft werden kann, muss aber aus kanonischer Geografie/Verkehr/Wachen folgen und ist in diesem Run nicht als eigener Risikowert gebucht. Kein Tuning auf diesen Seed. Analytische Beispielrechnung, keine Runtime-Simulation, kein Nachweis historischer Häufigkeit.

Codex soll zunächst die bestehenden persönlichen/automatisierten Run-Daten nach tatsächlichen eligible rolls, Anfangsreisen, Phase, Frame, Streak, Art und Persistenz der Ereignisse auswerten; Duplikate ausschließen. Anschließend verschiedene Profile simulieren, Verteilung der Wartezeiten und echten Unterbrechungen berichten. Normale Begegnung/Atmosphäre nicht mit erzwungenem Halt gleichsetzen. Bestehende Dungeon-, Pause-, Search-, Combat-, Danger- und deterministische Replay-Grenzen erhalten. Nutzer entscheidet über gewünschte Ereignisfrequenz und Patch.
