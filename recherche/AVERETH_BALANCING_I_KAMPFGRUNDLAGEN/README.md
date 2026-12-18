# Avereth – Balancing I: Kampfgrundlagen und F/E-Baseline

Stand 18.12.2026 · Produktbasis A0 .314 (`10653b2d`) mit PULSE II · Simulation `experiment/adventure-simulation-lab` ab `258870f5`, Messstand `9ab0afba` · keine Produktänderung, keine kostenpflichtigen Aufrufe

Erste mathematische Balancingforschung zu Rang F und E. Sie fragt, welche Ursachen hinter den bisherigen Auffälligkeiten stehen: Geister, Banditen, Sprünge bei Gruppen und frühe Tode auf F. Ziel ist nicht, Siegquoten zu optimieren. Alle Empfehlungen sind Vorschläge. **Es gibt keine Balanceentscheidung ohne Nutzerfreigabe und keine Integration in A0.**

| Teil | Inhalt |
|---|---|
| [01 Grundlagen und Formeln](01_GRUNDLAGEN.md) | Formeln, Schadens- und HP-Kurven, Bedrohungsindex, Ausrüstung, Tränke, MP/STA |
| [02 Kampfszenarien](02_KAMPFSZENARIEN.md) | Kernmatrix, Banditen, Geister, Gruppengröße, Levelabstand, Elite/Boss, Builds, Profile, Ketten, Kits |
| [03 Risiko B1–B4](03_RISIKO.md) | Risiko je Begegnung, je Auftrag und je Laufbahn, Angebot gegen Wahl, Straßen |
| [04 Varianten und Empfehlungen](04_VARIANTEN_UND_EMPFEHLUNGEN.md) | Gepaarte Varianten, Nebenwirkungen, Vorschläge, offene Entscheidungen, Hinweise für Fähigkeiten und Zustände |

Umfang: etwa 105 000 simulierte Einzelkämpfe in zwölf Reihen und 864 F→E-Laufbahnen. Seeds sind gepaart, wo Varianten verglichen werden. Die Reproduktion steht in [04 §Reproduktion](04_VARIANTEN_UND_EMPFEHLUNGEN.md#reproduktion).

## Kurzfassung

**Was trägt.**
- Gleichstufige Einzelgegner sind für alle Klassen sicher.
- Die Kampfentscheidung bildet Fähigkeiten, Kit und Zahl ab und keinen Zufall.
- Der Auftragswahl folgt ein klarer, lesbarer Risikogradient:
  - Fenster beim eigenen Level oder darunter: 0 % Tode.
  - Fenster +1 bis +3: 20–38 % Tode.
  - Fenster +4 bis +6: etwa 70 % Tode.

  Das passt zum Ziel, Risiko einschätzen zu lernen.
- Ohne Hinterhalt ändert die Eröffnung nichts. In 4 800 gepaarten Kämpfen ist kein Ergebnis anders. Kein First Strike ist damit auch in der Wirkung bestätigt.
- MP und STA sind nie die bindende Ressource, HP ist es.

**Was die Schwierigkeit tatsächlich erzeugt**, nach Gewicht:
1. **Gegnerzahl und Körperplan, nicht Level.**
   - Ein zweiter gleichstufiger Gegner wirkt nach Lanchester etwa dreifach.
   - Ein Gegner mit +6 Level ist auf L12 nur 1,9-fach so stark, auf L22 1,5-fach.
   - Ein einzelner Goblin oder Wolf mit +6 Level kostete in keiner Zelle einen Kampf. Drei gleichstufige Goblins auf L12 kosten jede Klasse 78–100 %.
2. **Ganzzahlschwellen ohne Trefferwurf.**
   - Der Ausgang hängt an der Zahl nötiger Treffer, und diese springt mit dem Level.
   - Beispiel: 3 Cleaves gegen Goblins auf L5–8, 4 auf L12. Der Krieger gegen drei Goblins kippt damit von 0 % auf rund 100 % Verlust.
   - Mehr Streuung glättet das nicht. Sie macht sichere Siege unsicher und rettet kaum einen verlorenen Kampf.
3. **Reichweite und Tempo.** Gegen Fernkämpfer wie Geister (MEDIUM) kostet die Annäherung den Nahkämpfer einen Zug.
   - Mit Cleave+Guard verliert der Krieger gegen einen Geist mit +5 Level 100 %, mit Heavy Slash+Charge 5–8 %.
   - **Die niedrige MDEF ist nicht die Ursache.** Wird der Geisterangriff physisch gemacht, ändert sich wenig, teils steigen die Tode sogar.
4. **Banditen.** Zwei Ursachen, sauber getrennt:
   - **Im Duell:** Ab Level 5 hat jeder trainierte NPC eine Signaturtechnik der Komplexität 2. Beim Banditen sind das 14 + AGI×1,92, auf L12 also Rohschaden 73 gegen 49 beim Grundangriff des Kriegers. PCs haben ohne Weiterentwicklung nichts Gleichwertiges. Ohne Signatur sinkt der Verlust gegen einen gleichstufigen Banditen L6 von 42 % auf 4 %.
   - **In der Laufbahn ist das nicht die Todesursache.** Es töten überlegene Banditen aus dem festen Band L1–6 gegen PCs auf L2–5 sowie Banditengruppen. Ab PC-Level 9 sind Straßenbanditen harmlos.
5. **Tränke.**
   - Der F-Trank heilt pauschal 30 HP: auf L1 35 %, auf L12 12 % der maximalen HP.
   - Das Trinken kostet die Hauptaktion. Gegen Gruppen ist der Trank deshalb ein Nettoverlust.
   - Mehr Heilmenge (45) verlängert verlorene Kämpfe und erhöht dort die Tode.
6. **F früh zu leicht, bestätigt.**
   - Die Bedrohung durch gleichstufige Goblins steigt für den Krieger von L1 bis L8 auf das Dreifache: von 0,09 auf 0,27 der HP je Gegner.
   - Ursache: Die feste Starterrüstung (DEF 7) fängt auf L1 64 % des Goblinangriffs ab, auf L15 nur noch 31 %.

**Klassen.**
- Auf dem Weg nach E stirbt der Krieger mit dauerhaftem Tod in 54 % der Läufe, Magier und Schurke in 29 % bzw. 31 %.
- Die Ursache liegt in Reichweite und Kit, nicht in Werten:
  - Der Krieger ist Nahkämpfer mit niedriger Initiative.
  - Sein Flächen-Kit hat keinen starken Einzelangriff.
  - Gegen Gegner über dem eigenen Level und gegen Fernkämpfer verliert er Züge.
- Der Unterschied ist teilweise gewollt („keine Gleichmacherei“), seine Größe ist eine offene Designfrage.

## Gesichert, Hypothese, offen

**Gesichert** (gepaart gemessen und durch Protokolle erklärt):
- Die Banditen-Signatur erklärt die Duellstärke ab L5.
- MDEF ist nicht die Ursache der Geistertode, Reichweite schon (Charge).
- Die Gruppenklippen entstehen aus Ganzzahlschwellen.
- STA bindet nie: Basic Attack mit 3 STA ändert 0 von 2 880 Paaren.
- Der Trankwert schrumpft über F.
- Die Eröffnung ändert ohne Hinterhalt nichts.
- Der Levelabstand wirkt nur früh.
- Breitere Streuung schadet.
- Die Würfelstreuung ist im Code fest verdrahtet (`src/rng.js`), `rules.json` speist nur die Vorschau.

**Plausibel, nicht gemessen:**
- Regionale Levelbänder für Straßenbanditen würden frühe Straßentode deutlich senken.
- Schaden über Zeit (Blutung, Gift) würde die Ganzzahlklippen glätten.
- Ein prozentualer Trank hielte seine Rolle über ganz F.

**Offene Designentscheidungen:**
- Soll der Levelabstand auch spät tragen?
- Wie stark sollen menschliche Gegner gegenüber Kreaturen sein?
- Soll Trinken eine Hauptaktion bleiben?
- Wie groß darf der Klassenabstand auf dem Weg nach E sein?

Details zu allen drei Gruppen stehen in [04](04_VARIANTEN_UND_EMPFEHLUNGEN.md).

## Grenzen

- Das Labor kämpft mit einer heuristischen Taktik. „Tod“ hängt deshalb an der Fluchtschwelle des Profils. Gegen gleichstufige Gegner verschiebt weniger erlittener Schaden oft Flucht zu Tod, weil das Profil länger bleibt. Belastbarer ist der **Verlust**, also Tod und Flucht zusammen. Die Tabellen nennen beides.
- Die Reisesimulation kämpft jede PULSE-Gefahr aus (Annahme `danger-fought`). Das ist kein natürliches Spielerverhalten.
- Laborkits und Builds sind gesetzte Annahmen. Die PCs des Labors haben keine Weiterentwicklungen der Fähigkeiten. Ein echter PC auf L12 hat möglicherweise schon eine Evolution.
- Elite- und Bossmultiplikatoren werden hier nur beschrieben, nicht endbalanciert. Signaturen kommen noch (KAMPF-04).
