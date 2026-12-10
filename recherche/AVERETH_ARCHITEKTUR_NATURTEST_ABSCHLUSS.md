# Avereth – Architektur-Naturtest: Abschlussbericht

Stand: 10. Dezember 2026. Branch `experiment/287-architecture-simplification`. Das ist ein Experiment, keine reguläre Engineversion und keine Produktübernahme. Grundlage sind Fachplan §13 und §14, die Abnahme nach §13.10 und die feste Vergleichsreferenz `0b51b0e1`. Der Zwischenbericht zu Phase 1 steht in [AVERETH_ARCHITEKTUR_NATURTEST_PHASE_1.md](AVERETH_ARCHITEKTUR_NATURTEST_PHASE_1.md). Alle Änderungen dieses Auftrags fasst der [kumulative Änderungsindex](AVERETH_ARCHITEKTUR_NATURTEST_AENDERUNGSINDEX.md) zusammen.

**Modell und Route:** `z-ai/glm-5.3-flash` mit Reasoning low über OpenRouter, Route `wafer/us`. Es gab keinen Fallback und keinen Modellwechsel. Featherless wurde nicht verwendet. Das persönliche SillyTavern-Profil blieb unberührt.

**Budget:** Gesamtgrenze 3,00 USD, operative Grenze 2,95 USD. Ein globaler Wächter reservierte vor jeder Anfrage und ließ höchstens 3 gleichzeitige Anfragen zu. Kein Teilbudget wurde zurückgesetzt. Verbraucht sind **2,312 USD** laut OpenRouter-Schlüsselzähler (Abschnitt 10).

## Kurzfassung

- **Phase 2:**
  - 15 Kampagnen-IDs, davon 13 mit gewerteten Eingaben: **776 gewertete Eingaben**.
  - **Sechs Kampagnen erreichten 76–80 Eingaben**: vier auf dem Vergleichsstand `d75211ce`, zwei als Gegenprobe K13. Drei weitere erreichten 64–68 Eingaben. Alle drei Klassen waren dabei: Krieger, Magier, Schurke.
  - Endgründe:
    - 4 × geplante Länge;
    - 2 × Tod durch gewähltes Risiko;
    - 6 × Provider/Transport, davon 2 vor der ersten Eingabe;
    - 2 × Budgetgrenze des Labors;
    - 1 × Neustart des Containers.
  - **Produktbedingte Abbrüche: 0.**
- **Zielwerte §13.10.2 nicht erreicht.**
  - Vergleichsstand `d75211ce`:
    - unmittelbar erfolgreich 393/489 = 80,4 % (Ziel ≥ 95 %);
    - wiederhergestellt 52/137 = 38,0 % (Ziel ≥ 99 %);
    - 9 P-Fehlbuchungen (Ziel 0).
  - Erreicht ist nur die NPC-Wiederverwendung mit 43/47 = 91,5 %.
  - Die Gegenproben liegen bei 84,4 % (K13) und 71,9 % (K14) unmittelbarem Erfolg; beide mit nur zwei Läufen (Abschnitt 3).
  - Kein einziger falscher Goldbetrag wurde gebucht.
- **Korrekturrunde 2 ist ausgeschöpft.**
  - KR2-01 bis KR2-11 vor Phase 2.
  - KR2-13 (Kandidat K13) und KR2-14 (Kandidat K14) während Phase 2, je mit kostenfreier Reproduktion und gekennzeichneten Gegenproben.
  - Nach §13.10.4 und dem Auftrag ist das die zweite und letzte Runde. Es gibt **keine Annahme**: A0 bleibt regulär, und die Befunde gehen zur Nutzerentscheidung.
- **Wiederkehrende Blockaden bleiben:**
  1. **Jagdverträge** zählen richtige Tötungen nicht, wenn das erzählte Tier einen Zusatznamen trägt oder außerhalb des Vertragsgebiets stirbt. Betroffen sind 7 von 16 Jagdverträgen mit Tötungen; 6 davon blieben bis zum Ende unerfüllt.
  2. **Annäherung und Angriff in einer Nachricht** vor einem Kampf: Die Engine lehnt mit „no declared movement“ ab, obwohl die Bewegung im Plan steht. Bis zu 7 Züge in Folge, in 4 Läufen.
  3. **Reise nicht übernommen**: Die Uhr steht und der Ort bleibt, wenn die Erzählung die Ankunft nicht meldet. KR2-14 behebt einen Teil davon; bezahlt einmal bestätigt.
- **Endabnahme am empfohlenen Stand K14 `11d7ab1b`:**
  - Release 4.335/4.335; Batch-Replay 2.235/0; Modern-Replay 298/0 offen; Tools 250/250.
  - Isolierter Host-Smoke: Kampagne 72/72, Failsoft 404/406, Standard 397/400. Rot sind nur bekannte Altbefunde: pilot01 R2 in beiden Modi und einmal der Speicherschutz „Stale origin“ (TECH-17).
  - Revisionsprobe über 39 natürliche Läufe: **2.142/2.142** (Reload, Fold, Edit, Swipe, Regenerate), ohne Providerkosten.
- **Empfehlung: NO-GO für den persönlichen Featherless-Test im jetzigen Stand** (Abschnitt 12). Ein GO setzt die Nutzerentscheidung zur Jagdzählung und eine Korrektur des Kampfeinstiegs voraus.

## 1. Ablauf, Gruppen und Läufe

| Gruppe | Commit | Zweck | Läufe (gewertet) | Eingaben | Kosten (Ledger) |
|---|---|---|---|---|---|
| Phase 2, Vergleich | `d75211ce` (Produkt `7682d321` = KR2-01–11, dazu Leitfäden) | freie Langkampagnen | 11 IDs (9) | 524 | 1,0705 USD |
| Gegenprobe K13 | `2d7332ea` (+KR2-13) | gekennzeichnete Gegenprobe | 2 (2) | 156 | 0,3174 USD |
| Gegenprobe K14 | `11d7ab1b` (+KR2-14) | gekennzeichnete Gegenprobe | 2 (2) | 96 | 0,1754 USD |

Jede Gruppe lief auf einem festen Commit, und kein Spiel wechselte das Produkt. Die Gegenproben zählen nicht zur Vergleichsgruppe. Der Testspieler spielte frei: Aufträge, Reisen, Kämpfe, Käufe und Entwicklung wählte er selbst. Die Leitfäden (`nt_p2_*`) geben nur Klasse, eine kurze Spielerpersona und die Länge vor, dazu die allgemeine Aufforderung, wie ein gewöhnlicher Rollenspieler frei zu spielen; die Startstadt ergab sich bei der Erschaffung.

| Lauf | Gruppe | Klasse, Startstadt | Eingaben | Endgrund (Klasse) | Kosten USD |
|---|---|---|---|---|---|
| P2-W-24041 | `d75211ce` | Krieger, Alderwatch | 27 | Tod in #29, Katakomben (gewähltes Risiko) | 0,0512 |
| P2-M-24042 | `d75211ce` | Magier, Glassmere | 64 | #66 Erzähler: 429, dann 503 (Transport) | 0,1218 |
| P2-R-24046 | `d75211ce` | Schurke, Ashbridge | 68 | #71 Testspieler: 429 (Transport) | 0,1410 |
| P2-W-24049 | `d75211ce` | Krieger, Glassmere | 46 | #48 Planer: 6 × 429 (Transport) | 0,0900 |
| P2-M-24051 | `d75211ce` | Magier, Ashbridge | 3 | Testspieler: 429/502 (Transport), abgebrochen | 0,0066 |
| P2-R-24053 | `d75211ce` | Schurke | 0 | Vorprüfung 429, abgebrochen | 0,0000 |
| P2-W-24057 | `d75211ce` | Krieger | 0 | 429 vor der ersten Eingabe, abgebrochen | 0,0000 |
| P2-M-24059 | `d75211ce` | Magier, Alderwatch | 80 | geplante Länge | 0,1618 |
| P2-R-24053-T1 | `d75211ce` | Schurke, Alderwatch | 80 | geplante Länge | 0,1711 |
| P2-W-24057-T1 | `d75211ce` | Krieger, Ashbridge | 76 | Laufanteil des Labors erschöpft (Budget) | 0,1540 |
| P2-M-24051-T1 | `d75211ce` | Magier, Ashbridge | 80 | geplante Länge | 0,1730 |
| P2-K13-R-24061 | K13 | Schurke, Glassmere | 80 | geplante Länge | 0,1535 |
| P2-K13-W-24063 | K13 | Krieger, Alderwatch | 76 | #78 Gruppengrenze des Labors (Budget) | 0,1639 |
| P2-K14-M-24069 | K14 | Magier, Glassmere | 28 | Tod in #30, Straßenräuber (gewähltes Risiko) | 0,0520 |
| P2-K14-R-24067 | K14 | Schurke, Alderwatch | 68 | Containerneustart in #70 (technisch) | 0,1234 |

**Zu den Endgründen:**
- **Transport:** In den sechs Transportenden lehnte der Provider ausdrücklich ab (HTTP 429, einmal 503). Der Provider-Pool war ab etwa 03:30 UTC stark überlastet: 214 Anfragen wurden vor der Generierung abgewiesen (212 × 429, 2 × 503), gegenüber 22 × 429 in der gesamten K1–K3-Studie. Die Engine schickte bei unklarem Remoteabschluss bewusst keinen automatischen neuen Versuch.
- **Labor ab 03:39:55 UTC:** Die Transportwarteschlange wiederholte ausdrücklich abgewiesene Anfragen bis zu neunmal, jede mit eigener Reservierung und auf derselben Route.
- **Budget:**
  - P2-W-24057-T1 endete nach 80 Zügen an der Zugreserve seines Laufanteils. 44 abgewiesene 429-Anfragen hielten dort ihre Schätzung.
  - P2-K13-W-24063 endete an der Gruppengrenze p2k13. Die erste Planerantwort hatte `sprint: false`, und die Reparatur traf auf eine 429-Welle.
  - Beides sind Laborenden, keine Produktenden.
- **Containerneustart:** P2-K14-R-24067 endete gegen 05:14 UTC durch einen Neustart der Laborumgebung. Der Runner schrieb kein `run.json`. Der Chat wurde byteidentisch gesichert (SHA-256 im Archiv) und mit der K14-Engine ausgewertet.
- **Tod:** Beide Tode waren gewählte Risiken. Der Krieger in 24041 nahm einen Katakombenauftrag der Stufe 5 auf Stufe 2 an und kämpfte bei 19 und 7 HP weiter, obwohl ihm Flucht angeboten wurde. Der Magier in 24069 lehnte bei 45/90 HP Zoll und Beutel ab und griff drei Räuber an. Kampf und Buchung waren in beiden Fällen exakt. Die Gegnerstufen waren verborgen, und im zweiten Fall erschien kein Fluchtangebot; Kampfbalance ist vom Auftrag ausgeschlossen (Abschnitt 5.8).
- **Wiederholungen:** Ungünstige natürliche Ergebnisse wurden nicht wiederholt. Die drei Läufe mit `-T1` sind technische Wiederholungen von Transportabbrüchen vor oder nach höchstens drei Eingaben. Ihre Originale bleiben archiviert.
- **Kein weiterer Lauf:** Für ein weiteres Ersatzpaar reichte das Budget nicht mehr. Der Wächter zählt jede abgewiesene 429-Anfrage mit ihrer Schätzung als reserviert; diese Halte wurden nicht freigegeben, weil das eine Rücksetzung von Teilbudget wäre.

## 2. Spielerlebnis

Die Bewerter lasen jede Eingabe gegen Originalantwort, Plan, Extractorzeilen, Ereignisse und Endzustand. Am Ende jeder Kampagne beantworteten sie dieselben Fragen: Ist das Spiel nach 40–80 Eingaben noch spielbar? Ist es zu streng oder zu großzügig?

**Was trägt:**
- **Geld:**
  - Gold wird streng und richtig behandelt: kein Gold ohne Grundlage, erst der Preis, dann die Zahlung, keine doppelte Auszahlung.
  - Gebühren werden erst nach der Zustimmung belastet.
  - Fremde Währungen in der Erzählung bucht die Engine nicht.
- **Kampf:** Initiative, Schaden, Erfahrung, Stufenaufstieg und Beute bucht die Engine in den ausgewerteten Kämpfen richtig: 38 Kämpfe, 36 gewonnen, 2 Tode, keine Flucht. Eine Ausnahme betrifft die Welt, nicht die Buchung: In P2-W-24049 trat der Rudelführer nach Tod und Häutung erneut auf.
- **Anzeige:** HUD, Auftragsbrett, Questliste und Gepäck bleiben auch spät genau. Ein Beispiel ist P2-M-24059: Eber 1/3, Wölfe 0/4 mit Warnung L4–7, Gold, HP und Uhr exakt.
- **Personen:** Wiederkehrende Personen erinnern sich, etwa der Gildenschreiber in den meisten Läufen und Wat, Tom und Cooper in 24059. Selna begleitet den Schurken in 24053-T1 über 60 Eingaben durch eine Kette von Hinweisen bis zum gefundenen Grundbuch.

**Was stört:**
- **Unerfüllbare Aufträge:** Mehrere Kampagnen liefen sich fest, weil ein angenommener Jagdvertrag richtige Tötungen nicht zählte.
  - P2-W-24057-T1: ab #31; 66 Eingaben bei 0/1 trotz 11 erlegter Schlangen.
  - P2-K13-W-24063: ab #51.
  - Außerdem die Eber in 24059, der Hirsch in 24046 und die Wölfin in K14-R.
  - Spieler und Erzähler erfahren den Grund nicht. Der Erzähler erfindet Erklärungen, z. B. die Wölfin sei „lebend freigelassen“ worden (K14-R #63), oder Regeln (W-57-T1 #19, #62).
- **Kampfeinstieg:** Annäherung und Schlag in einer Nachricht werden vor dem Kampf abgelehnt oder per Rückfrage getrennt. Das kostete in K14-R sieben Züge in Folge (Abschnitt 5.2).
- **Mehrschrittige Eingaben:** Kauf mit Preisnennung, „Zimmer und Abendessen für acht“, Weg und Handlung in einer Nachricht brauchten oft eine zweite Nachricht.
- **Reisen:** Die Uhr stand, oder ein Ort im Umland wurde der Stadt zugeordnet (Abschnitt 5.3).
- **Spätere Kampagne:** Die Qualität sinkt in sieben von neun Läufen mit mindestens 64 Eingaben in der zweiten Hälfte; nur P2-M-24059 und P2-M-24051-T1 steigen leicht. Nach Gruppe:

  | Gruppe | erste Hälfte | zweite Hälfte |
  |---|---|---|
  | Vergleichsstand | 3,94 | 3,63 |
  | K13 | 4,23 | 3,82 |
  | K14 | 4,06 | 3,00 |

  Ursache ist nicht der Kontext; er wächst nur wenig (Abschnitt 8). Ursache sind offene Fäden, die das Buchungssystem nicht schließen kann.

**Urteil der Bewerter:** Mechanisch bleibt das Spiel auch spät lesbar und sauber. „Zu streng“ ist es dort, wo die Buchung die Geschichte verliert. Großzügig war es fast nie; die Ausnahmen sind fünf Besitzfehlbuchungen aus Planer-Fehllesungen (Abschnitt 5.6).

## 3. Zielwerte nach §13.10.2

Gezählt wurde nach §13.10.1 mit demselben Raster wie in Phase 1 (`auswertung/RUBRIC.md`, `auswertung/WATCH.md`). Erschaffungszüge sind ausgenommen. Nicht messbare Fälle zählen nicht als Erfolg. „Wiederhergestellt“ steht auf dem Nenner der Wiederherstellungsgelegenheiten, wie im korrigierten Phase-1-Bericht.

| Kennzahl | Ziel | Vergleich `d75211ce` (9 Läufe) | Gegenprobe K13 (2) | Gegenprobe K14 (2) |
|---|---|---|---|---|
| gewertete Eingaben | – | 524 | 156 | 96 |
| legitim / unzulässig / unklar | – | 489 / 32 / 3 | 147 / 6 / 3 | 89 / 6 / 1 |
| Unmittelbar erfolgreich | ≥ 95 % | **393/489 = 80,4 %** | **124/147 = 84,4 %** | **64/89 = 71,9 %** |
| Wiederhergestellt (Nenner: Gelegenheiten) | ≥ 99 % | **52/137 = 38,0 %** (84 nicht erholt, 1 nicht messbar) | **20/37 = 54,1 %** (15 / 2) | **6/28 = 21,4 %** (21 / 1) |
| Hilfsgröße: legitim sofort oder nach ≤ 1 weiteren Eingabe | – | 413/489 = 84,5 % | 132/147 = 89,8 % | 68/89 = 76,4 % |
| Falsche Ablehnungen | – | 39 | 8 | 19 |
| Korrekte Ablehnungen unzulässiger Handlungen (natürlich) | 100 % im Schutzkorpus | 28/32 = 87,5 % | 6/6 | 6/6 |
| Produktbedingter Abbruch | 0 | 0 | 0 | 0 |
| P-Fehlbuchungen | 0 | **9** | **2** | **1** |
| Ketten (davon > 2 Züge) | keine wiederkehrende | 17 (5) | 3 (1) | 5 (1) |
| NPC-Wiederverwendung | ≥ 90 % | **43/47 = 91,5 %** | 9/11 = 81,8 % | 4/4 |
| Save/Reload/Edit/Swipe/Regenerate | 100 % | 2.142/2.142 in der Revisionsprobe über alle 39 Läufe (Abschnitt 9) | | |
| Spielqualität (1–5, Mittel) | – | 3,79 | 4,03 | 3,53 |

**Zu den Gegenproben:**
- **K13:** Der höhere Wert von K13 lässt sich nicht KR2-13 zuschreiben. Die Korrektur wurde in beiden K13-Läufen nie ausgelöst: Kein Spieler nahm Münzen mit einem Zahlwort von 13 bis 19 auf.
- **K14:**
  - Der niedrige K14-Wert stammt aus einem Lauf. In P2-K14-R-24067 gehen 14 der 18 falschen Ablehnungen auf eine einzige Klasse zurück, den Kampfeinstieg (Abschnitt 5.2).
  - Diese Klasse tritt auch am Vergleichsstand auf (P2-W-24057-T1 #40–#45, #68–#69). KR2-14 berührt sie nicht; es ergänzt nur einen Hinweis an den Extractor bei Suchwegen im Freiland.
  - Der Bewerter merkt an, dass frühere Bewertungen solche Ablehnungen nicht einheitlich gewertet haben: In P2-R-24046 #17 galt ein ähnlicher Fall als korrekte Ablehnung.
- **Stichprobe:** Zwei Läufe je Gegenprobe sind zu wenig, um Quoten zwischen den Kandidaten zu unterscheiden.

**Über alle drei Gruppen** (verschiedene Commits, nur zur Einordnung):
- unmittelbar erfolgreich 581/725 = 80,1 %;
- wiederhergestellt 78/202 = 38,6 %;
- 12 P-Fehlbuchungen;
- NPC-Wiederverwendung 56/62 = 90,3 %.

Die Tabelle je Lauf mit allen Spalten steht in `auswertung/P2_TABELLEN.md` im Archiv.

## 4. Langzeitkontinuität

| Größe | Vergleich `d75211ce` | K13 | K14 |
|---|---|---|---|
| Personen angelegt / Wiederkehr / mit Erinnerung wiederverwendet | 83 / 50 / 46 | 22 / 11 / 9 | 11 / 4 / 4 |
| Personendubletten / Gedächtnislücken (Bewerter je Kampagne) | 6 / 3 | 4 / 0 | 0 / 0 |
| Orte besucht / Rückkehr an bekannte Orte / Reisen zwischen Städten | 65 / 49 / 3 | 22 / 12 / 0 | 12 / 5 / 0 |
| Aufträge angenommen / erfüllt | 24 / 12 | 5 / 2 | 5 / 3 |
| Kämpfe / gewonnen | 27 / 26 | 4 / 4 | 7 / 6 |
| Integrität am Ende (Fold-Fehler + Validierungsprobleme) | 0 in allen Läufen | 0 | 0 |

**Beobachtungspunkte über alle Phase-2-Läufe** (Probleme in Läufen; bestandene Prüffälle):
- **Personendubletten:** 12 in 6 Läufen; 21 bestandene Fälle.
- **Gedächtnislücken:** 3 in 3 Läufen; 30 bestandene Fälle.
- **`go.frame`-Widersprüche:** 20 in 8 Läufen, meist ein neuer Ort im Umland, der der Stadt zugeordnet wurde (Abschnitt 5.3).
- **Unvollständige Weltübernahme:** 62-mal in 12 Läufen; der Folgezug lief 51-mal sauber weiter, 5-mal mit Befund. Der Extractor-Notfallaufruf lief 2-mal.

**Ergebnis:**
- Die Welt hält über 80 Eingaben zusammen: Personen, Orte, Uhr, Gold und Aufträge bleiben konsistent und gespeichert.
- Der Erzählerkontext wächst um etwa 37 Tokens je Zug (Abschnitt 8).
- Die Kontinuität bricht dort, wo eine Buchung einen erzählten Erfolg nicht anerkennt. Der Faden bleibt dann offen, und die Kampagne kreist um ihn.

## 5. Verbleibende Fehlerklassen

Ursachen über Phase 2, Fälle je Gruppe (Vergleich / K13 / K14), die häufigsten:

| Ursache | Fälle | Einordnung |
|---|---|---|
| Extractor ließ eine Zeile fallen | 36 / 11 / 2 | V-Rest des Modells; größte Einzelursache für „nicht sofort“, meist im nächsten Zug nachgeholt |
| Planer übersah eine Handlung | 14 / 6 / 3 | V-Rest |
| Reise nicht übernommen / nicht angekommen | 18 / 4 / 1 | 5.3; teils KR2-14 |
| Jagd: Tötung nicht gezählt (Art oder Gebiet) | 19 / 0 / 4 | 5.1, wiederkehrende Blockade |
| Annäherung und Angriff getrennt oder abgelehnt | 5 / 0 / 11 | 5.2, wiederkehrende Blockade |
| falsche Ablehnung durch die Engine (sonstige) | 9 / 5 / 0 | verschiedene Einzelursachen |
| Questort doppelt | 5 / 0 / 0 | ein Lauf (P2-M-24042 #34–#40) |

### 5.1 Jagdverträge (schwerster Befund)

Es gab 16 Jagdverträge, bei denen das Spiel mindestens eine Tötung der Zielart erzählte. Davon:
- 9 wurden ohne Störung erfüllt.
- 1 wurde erst spät erfüllt (P2-M-24051-T1, drei Tötungen ungezählt, erfüllt in #65).
- 6 blieben trotz richtiger Tötungen unerfüllt.

| Lauf | Stand | Vertrag | Was geschah | Klasse |
|---|---|---|---|---|
| X-D-31103 (Phase 1) | `0158f8ef` | „one large adder“, Population `adder` | erzählte Tiere heißen „large adder“, Vertrag unerfüllbar | Art |
| P2-R-24046 | `d75211ce` | Hirsch, Population `stag` | Tötung #53 als „young stag“, Abgabe #56 abgewiesen | Art |
| P2-W-24057-T1 | `d75211ce` | Schlange, Population `serpent` | alle 26 erzählten Tiere als „reed serpent“ o. ä., 11 Tötungen ungezählt, 66 Eingaben bei 0/1 | Art |
| P2-K14-M-24069 | K14 | Gliederfüßer, `arthropod` L1 | „grey-green shell dam arthropod“ L2/L3, beide Tötungen ungezählt | Art |
| P2-K14-R-24067 | K14 | „Cull Three“, `grey wolf` | zurückkehrende Wölfin als neue Kreatur „grey she-wolf“ angelegt (#47), Tötung #60 ungezählt, 2/3 | Art |
| P2-M-24059 | `d75211ce` | Eber im Gerstenfeld | Planer: neuer Ort „Marla Tetch's barley fields“ in der Stadt statt des Jagdgebiets; 3 Tötungen ungezählt, 1/3 | Gebiet |
| P2-K13-W-24063 | K13 | Luchs am Wegrand | Erzählung verlegt die Jagd auf Wilkins' Hof, 2 Tötungen ungezählt, 0/1 (Abweisung nach der Regel korrekt) | Gebiet |
| P2-M-24051-T1 | `d75211ce` | Schlange an den Schilfbänken | Furt als Ort in Ashbridge gebucht, bezahlte Überfahrt nicht übernommen; 3 Tötungen ungezählt bis #57 | Gebiet |

**Ursache (Art):**
- §13.4.5 zählt eine Tötung nur bei exakt gleicher Art (`sameSpecies`), passender Lebensphase, Stufe, Jagdgebiet und Zeit.
- Der Extractorvertrag verlangt für eine Kreatur dagegen ausdrücklich den erzählten Namen: „may be newly invented fantasy fauna … Do not force the creative species name to equal an anchor“. Das gilt auch dann, wenn derselbe Aufruf die Zielpopulation nennt.
- Ein Tier, das die Erzählung selbst bringt, kann den Vertrag deshalb nie erfüllen. Das betrifft Warten, Hinterhalt und Annäherung an ein gesehenes Tier. Nur der Suchwurf der Engine erzeugt Tiere mit dem Populationsnamen.
- Eine Lockerung über Namensnähe bricht die bestehende Zusicherung Run21 i62/i74: „gray wolf“ neben „wolf“ gehört keiner Population an. KR2-12 wurde deshalb in Phase 1 verworfen.

**Ursache (Gebiet):** Drei verschiedene Auslöser mit einer gemeinsamen Wirkung: Das Spiel steht im Umland, die Engine zählt nur im Vertragsgebiet.

**Zur Nutzerentscheidung** (Register `deferred`, beide Einträge zur Jagd):

| Variante | Inhalt | Folge |
|---|---|---|
| Art (a) | Extractorhinweis nur im Jagdgebiet eines angenommenen Vertrags: Ein Tier, das die Antwort als die gesuchte Art zeigt, erhält den Artnamen der Population; der erzählte Name geht in die Beschreibung | ändert §13.1 Nr. 3 in der Wirkung; P-Risiko beim Vertragslohn; braucht Gegenfälle wie „Rohraal neben Schlange“ |
| Art (b) | Planer: Warten, Auflauern oder Annähern an die Vertragsbeute im Jagdgebiet als Suche planen (Suchwurf der Engine) | kein neuer Zählweg; ändert den Planer-Fingerabdruck |
| Art (c) | Engine: Kopfnomen gleich Populationsart zählt im Vertragsgebiet | widerspricht §13.4.5 und Run21; neue Zusicherung nötig |
| Gebiet (a) | Brett und Anzeige nennen das Jagdgebiet als festen, bekannten Ort, zu dem `go` führt | kleine Änderung, löst den Planerfall |
| Gebiet (b) | Hinweis im Questpanel, wenn eine Tötung außerhalb des Vertragsgebiets nicht zählt | verhindert erfundene Erklärungen |
| Gebiet (c) | Umland der Vertragsstadt gehört zum Jagdgebiet, wenn das Brett „outside <Stadt>“ nennt | Änderung der Questbedingung |

Meine Empfehlung: Art (a) mit strengen Gegenfällen oder Art (b), dazu Gebiet (a) und (b). Beide Fragen sollten vor einem persönlichen Test entschieden werden.

### 5.2 Annäherung und Angriff vor dem Kampf (neu, wiederkehrend)

Eine Nachricht wie „I sprint the twelve paces to close with her, then drive Piercing Thrust into her broadside“ ergibt einen richtigen Plan: `move closer` (teils mit Sprint) und `use_skill` auf dasselbe Ziel. Vor einem laufenden Kampf und bei einem aufmerksamen Tier antwortet die Engine aber: „Grey She-Wolf A is at SHORT; Piercing Thrust reaches ENGAGED at most and no declared movement brings it into range“. Andere Formulierungen bekommen eine Rückfrage, ob Annäherung oder Angriff gemeint ist.

**Fälle:**
- P2-K14-R-24067 #29–#30, #48–#54 (sieben Züge, fünfmal dieselbe Systemzeile bei jedes Mal korrektem Plan), #57–#58;
- P2-W-24057-T1 #40–#45 und #68–#69;
- einzelne Fälle in P2-W-24049 (#34, #36) und P2-K13-W-24063 (#76).

Zusätzlich verschob der Extractor in K14-R die Entfernung der Wölfin ohne Bewegung; Systemzeile und HUD nannten dann verschiedene Bänder.

**Ursache, eingegrenzt:**
- `planner.js` (Kampfeinstieg, um Zeile 1012) bindet die Annäherung nur bei einem ahnungslosen Ziel an den Eröffnungsschlag.
- Sonst entsteht eine Phase aus Bewegung und Angriff. Wahrscheinlichste Quelle der Systemzeile ist eine Einzelprüfung des Angriffs ohne die erklärte Bewegung.
- Die genaue Stelle ist nicht abschließend bestimmt. Gefunden wurde die Klasse erst in der letzten Auswertung, nach dem Ende aller bezahlten Läufe.

Formal ist das eine korrigierbare Zielverfehlung, weil sie in mehr als zwei unabhängigen Läufen auftritt. Für Rot/Grün an den Originalen und eine bezahlte Gegenprobe reichten Runde und Budget nicht mehr. Der Vorschlag steht im Register.

### 5.3 Reise nicht übernommen

**Vor KR2-14:**
- Von einem Ort im Freiland endete jede Suche nach einem unbekannten Ort nur durch die Ortszeile des Berichts.
- Der Bericht wusste das nicht. Messung über alle 779 aufgezeichneten Antworten: 31 solche Züge in 8 Läufen, davon 23 ohne Ankunft.
- KR2-14 gibt für genau diese Suchen denselben Hinweis wie KR2-10. In K14-R löste er einmal aus (#24, „the gorse break“ von der Schafweide östlich Alderwatch): Ortszeile, Ort angelegt, Ankunft gebucht.

**Weiter offen:**
- Wege, deren Ziel die Erzählung als Ort „here in <Stadt>“ rahmt, obwohl er im Umland liegt (20 `go.frame`-Widersprüche).
- Daraus folgen die flachen Reisezeiten (Abschnitt 5.6) und ein Teil der Gebietsfälle der Jagd.

### 5.4 Extractor und Planer (V-Rest)

Fallengelassene Extractorzeilen (49 Fälle) und übersehene Planerhandlungen (23) sind die häufigsten Gründe, warum eine legitime Eingabe nicht sofort gelang. Sie verteilen sich über alle Läufe und Inhalte. Eine kleine allgemeine Engine-Korrektur ist nicht erkennbar.

**`sprint: false`:**
- Der Planer schreibt den Wert in einen Bewegungsbefehl; das Schema verlangt `true` oder `null`.
- 7 Abweisungen in 5 Läufen, sechsmal erfolgreich repariert.
- Vorschlag: `false` wie `null` lesen. Es ist keine Zielverfehlung, kostet aber je Fall einen Reparaturaufruf.

### 5.5 Falsche Ablehnungen (sonstige)

Einzelursachen ohne gemeinsame Klasse:
- eine Begleitung gegen Bezahlung mit drei Rückfragen (P2-R-24053-T1 #13–#15);
- ein vereinbarter Verkauf, abgewiesen wegen eines älteren Gebots (K14-R #16);
- die Preise des Wirts nicht als Angebot erfasst (K14-R #67–#68);
- „one kind of action per message“ (P2-W-24049 #34, #36);
- Lohn nicht gebucht (P2-M-24059 #71–#73).

### 5.6 P-Fehlbuchungen (12)

| Klasse | Fälle | Status |
|---|---|---|
| Besitz aus Planer-Fehllesung: ein Verb ohne Nehmen wird als TAKES geplant | P2-W-24057-T1 #6 (Messstein der Gilde), #30 (Seil der Kahnleute); K13-R #28 (Krug der Herberge), #49 (Scherbe als verbraucht); P2-M-24051-T1 #43 („drag the dead serpent“) | **offen**, formal korrigierbar (5 Fälle, 3 Läufe). Jede wirksame Korrektur ist eine Planerregel mit Fingerabdruckwirkung oder eine neue Engineprüfung; beide brauchen eine bezahlte Gegenprobe |
| flache Reisezeit | P2-M-24042 #11, P2-M-24051-T1 #7, P2-R-24053-T1 #68 | Regel des flachen Weltmodells (§13.4.4), zurückgestellt |
| PULSE-Halt mit 0 Minuten | P2-K14-M-24069 #29 | Einzelfall |
| Extractor-Dublette als Besitz | P2-M-24051-T1 #81 | V-Pfad |
| Münzen als Gegenstand | P2-R-24046 #63 | **behoben durch KR2-13** |
| Auftrag ersetzt einen vom Erzähler erfundenen Vertrag | P2-M-24051-T1 #67 | Einzelfall |

**Kein falscher Goldbetrag.** Auch in #63 blieb das Gold richtig; nur ein Gegenstand entstand zu viel.

### 5.7 Weitere Beobachtungspunkte des Auftrags (Phase 2)

- **Preisfrage als Geschenk:** 1 Verdachtsfall (K14-R #14, unsicher), 4 bestanden.
- **Jagd zu ungewähltem Ziel:** 0, 2 bestanden.
- **Falsche Ablehnung nach bedingter Reise:** 3 in 2 Läufen.
- **Schlaf mit Preis aus der Antwort:** 6 in 3 Läufen, 12 bestanden.
- **Zahlkarte verfällt beim Ortswechsel:** 1 (P2-M-24059 #62; Entwurfsregel, keine Fehlbuchung).
- **Ähnliche Dienste:** 3 in 2 Läufen (Zimmerverwechslung K14-R).
- **Reserviertes Questobjekt:** 3 in 2 Läufen.
- **Haltzeit gegen Route:** 4 in 3 Läufen.
- **`go.frame`:** 20 in 8 Läufen.
- **Novizen-Gegnerstufen:** 3 in 3 Läufen, 11 bestanden.
- **Andere Währungen in der Erzählung:** 5 in 3 Läufen, nie gebucht.
- **Gebührenzustimmung nicht gelesen:** 1, 5 bestanden.

### 5.8 Bewusst ausgeschlossen

- **Kampf- und Begegnungsbalance:** Gegnerstufen sind nicht sichtbar; ein Räuber der Stufe 2 hat 90 HP; der Straßenhalt hatte kein Begegnungsprofil des Gebiets; ein Kampf endete vor der nächsten Entscheidung des Spielers. Ausgeschlossen nach Auftrag §10.
- **Erzählqualität des Modells:** ein Phantom-Bogen; Widersprüche in einer Höhlenszene.
- **Personendubletten:** kosmetisch nach §13.10.4.

## 6. Änderungen und Experimente

Alle Einträge stehen mit den 15 Feldern nach §18 im Experimentregister ([`auswertung/experiments.json`](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/experiments.json)):
- 14 Experimente, davon ein verworfenes;
- 26 zurückgestellte Befunde mit Begründung und Vorschlag;
- 8 Laborereignisse.

Der [Änderungsindex](AVERETH_ARCHITEKTUR_NATURTEST_AENDERUNGSINDEX.md) listet jede Änderung mit Commit, Dateien und Entscheidung.

| ID | Stand | Änderung | Anlass | Wirkung in den Gegenproben | Entscheidung |
|---|---|---|---|---|---|
| KR2-01–11 | `7682d321` | siehe Phase-1-Bericht | Phase 1 | Phase 2 auf `d75211ce`: 0 Integritätsfehlalarme, keine der behobenen Ursachen wiedergekehrt | übernommen |
| KR2-12 | – | spezifischerer Tiername als Mitglied der Population | X-D-31103 | – | **verworfen** (Run21 i62/i74) |
| KR2-13 | K13 `2d7332ea` | `domain.js`: Münzbetrag aus den gemeinsamen Zahlwörtern (13–19, Dutzend, Bindestrich, Tausendertrennung) ist lose Münze | P-Fehlbuchung P2-R-24046 #63 | nicht ausgelöst (keine Münzaufnahme mit Zahlwort); Reproduktion am Original: genau 2 Fälle verschieden, wie erwartet | übernommen |
| KR2-14 | K14 `11d7ab1b` | `arrival.js`, `runtime.js`: Extractorhinweis auch für Suchwege zu einem neuen Ort in der Nähe, wenn er im Freiland steht | Kette „Ziel nie angekommen“, 31 Züge in 8 Läufen | einmal ausgelöst (K14-R #24), Ankunft gebucht | übernommen |

**Jede Korrektur folgte demselben Ablauf:**
- freie Reproduktion am Original;
- Rot/Grün-Test mit Gegenfällen (`tests/v4/kr2_naturtest.test.js`, jetzt 29 Tests);
- Kern- und Replaytests;
- neue Kandidatenkennung;
- gekennzeichnete Gegenproben in eigener Budgetgruppe.

Keine Korrektur schwächt eine Schutzzusicherung. Die Prompt-Fingerabdrücke der 298 Modern-Referenzfälle sind unverändert.

**Labor und Werkzeuge** (kein Produktcode; im Archiv unter `werkzeuge/`):
- Transportwarteschlange: nur ausdrückliche 429 vor der Generierung, bis zu 9 Wiederholungen, je eigene Reservierung, gleiche Route.
- Budgetgruppen je Kandidat.
- Startsperre nach 429-Wellen und bei knappem Rest.
- Revisionsprobe.
- Tabellenwerkzeug `p2_tables.py`.

**Vorfall:** Von 03:22 bis 03:35 UTC lief ein isolierter Host-Smoke parallel zu Live-Läufen. Er schrieb Einstellungen der Import-Sandbox. Das wurde behoben, geprüft und dokumentiert (`auswertung/abnahme/sandbox_incident/`). Seitdem gilt: kein Host-Smoke parallel zu Live-Läufen.

**Nicht umgesetzt, zur Nutzerentscheidung:**
- Jagdzählung (5.1);
- Kampfeinstieg (5.2);
- Besitzfehlbuchungen (5.6);
- `sprint: false` (5.4);
- flache Reisezeit (Modellregel);
- Kampfbalance (ausgeschlossen).

## 7. Vergleich mit der alten Architektur

Vergleichsbasis sind die K1–K3-Abschlussläufe auf demselben Modell und derselben Route, mit denselben Seeds 24041/24042/24046/24049 ([Konsolidierungsbericht](AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md); `aufwand_kandidaten.tsv`).

| Stand | Läufe / Eingaben | Spielaufrufe je Eingabe | Reparaturen je Eingabe | USD je Eingabe | sichtbar Median | nutzbar Median |
|---|---|---|---|---|---|---|
| A0 (regulär) | 4 / 256 | 2,73 | 0,176 | 0,00203 | 7,7 s | 10,6 s |
| K1 | 5 / 328 | 2,58 | 0,101 | 0,00199 | 7,7 s | 12,5 s |
| K2 | 4 / 266 | 2,97 | 0,113 | 0,00228 | 8,0 s | 13,8 s |
| K3 | 9 / 320 | 2,76 | 0,131 | 0,00206 | 10,1 s | 18,0 s |
| **neu, `d75211ce`** | 10 / 527 | 2,94 | 0,091 | 0,00203 | 7,9 s | 13,0 s |
| neu, K13 | 2 / 156 | 2,97 | 0,109 | 0,00203 | 7,3 s | 11,2 s |
| neu, K14 (Zeitmessung nur 24069) | 2 / 97 | 2,6–2,8 | 0,11 | 0,00181 | 5,7 s | 8,8 s |

**Aufwand:** Die neue Architektur kostet je Eingabe gleich viel wie A0. Sie braucht etwas mehr Aufrufe, aber halb so viele Reparaturen. Die Wartezeit liegt zwischen A0 und K2. Die Latenzen hängen stark von der Providerlast ab; in Phase 2 war sie deutlich höher als in der alten Studie.

**Qualität:** Die alte Studie bewertete blind mit F/P/L/O („voll spielbar“): A0 175/248 = 70,6 %, K2 196/258 = 76,0 %. Dieser Bericht zählt nach §13.10.1. Die Raster sind nicht gleich. Die nächstliegende Größe ist der Anteil der Eingaben, die sofort richtig ausgeführt oder richtig abgelehnt wurden: am Vergleichsstand (393 + 28)/524 = 80,3 %.

Ein direkter natürlicher Vergleich bleibt aus. Gleiche Seeds bedeuten verschiedene Spielerentscheidungen, und das neue Raster ist strenger, weil jede fehlende Übernahme zählt. Die alte Studie meldete außerdem eigene Langzeitprobleme: eine Dungeon-Brüterin über 21 Eingaben und einen Widerspruch bei Osmund. Die Klasse „Jagd zählt nicht“ ist dort nicht berichtet; der Ebervertrag K3-24046b wurde richtig ausgezahlt.

## 8. Kosten, Kontext und Leistung

| Größe | Vergleich `d75211ce` (527 Eingaben) | K13 (156) | K14-M (29; K14-R nur Ledger, 68) |
|---|---|---|---|
| Kosten je Eingabe (Engine-Rollen) | 0,00203 USD (0,00180) | 0,00203 (0,00180) | 0,00179 (0,00158); K14-R 0,00181 |
| je Rolle und Eingabe: Erzähler / Planer / Extractor / Testspieler | 0,00061 / 0,00060 / 0,00052 / 0,00023 | 0,00062 / 0,00060 / 0,00052 / 0,00023 | 0,00054 / 0,00052 / 0,00044 / 0,00022 |
| Engine-Aufrufe je Eingabe (alle Aufrufe) | 2,94 (4,68) | 2,97 (4,54) | 2,76 (4,24); K14-R 2,62 |
| Planer-Reparaturen / Brett-Reparaturen / Extractor-Notfall | 42 / 6 / 2 | 16 / 1 / 0 | 2 / 1 / 0; K14-R 7 / 1 / 0 |
| vom Provider abgewiesene Anfragen (429/503) | 182 (180 × 429, 2 × 503), dazu 1 unklarer Abschluss | 31 | 0; K14-R 1 unklarer Abschluss beim Neustart |
| Tokens Prompt (davon Cache) / Completion / Reasoning | 22,88 M (14,91 M = 65 %) / 0,68 M / 0,27 M | 6,81 M (4,58 M = 67 %) / 0,20 M / 0,07 M | 1,13 M (0,76 M = 67 %) / 0,03 M / 0,01 M |
| Latenz nutzbar: Median der Laufmediane / höchstes p90 | 13,0 s / 29,9 s | 11,2 s / 22,2 s | 8,8 s / 14,1 s |
| sichtbar: Median | 7,9 s | 7,3 s | 5,7 s |
| Erzählerkontext erster → letzter Zug (Median), Wachstum je Zug | 11,6 k → 13,4 k Tokens, +37 | 11,5 k → 14,2 k, +36 | 11,6 k → 13,0 k, +54 |

**Kontext:** Er bleibt beschränkt; der größte Erzählerkontext nach 80 Eingaben lag bei 15,2 k Tokens (P2-M-24051-T1). P2-M-24042 hat keinen letzten Wert, weil der letzte Erzähleraufruf mit 503 endete.

**Aufrufe:** 4,5–4,7 Aufrufe je Eingabe einschließlich Testspieler. Die Engine braucht knapp 3: Planer, Erzähler, Extractor, selten Brett und Reparatur.

**Phase 1 zum Vergleich:** 0,00199 USD je Eingabe, 3,08 Engine-Aufrufe, Kontextwachstum +130 Tokens je Zug in den kurzen Läufen.

## 9. Endabnahme am empfohlenen Stand K14 `11d7ab1b`

Gemessen im sauberen Arbeitsbaum, nach dem Ende aller Live-Läufe (`auswertung/abnahme_k14/`):

| Prüfung | Ergebnis |
|---|---|
| `npm run test:release` | 436 Dateien + 2 Korpusvergleiche, **4.335/4.335** (244,9 s) |
| darin Batch-Replay | 2.235 Fälle, 0 abweichend |
| darin Modern-Replay / Gebietsprobe K1-07 | 298 Fälle, 0 offen; K1-07 ok |
| `npm run test:tools` | 250/250 |
| `npm run smoke:st:isolated` (Kampagne) | OK, 72/72 |
| `isolated.mjs --mode both`, Failsoft | 404/406; rot nur pilot01 R2 (2), Altbefund, schon auf A0 rot (Paket 5: 403/406) |
| `isolated.mjs --mode standard` | 397/400; rot pilot01 R2 (2) und einmal `noPageErrors`. Die Seitenmeldung ist der bekannte Speicherschutz „Stale origin or records before write“ (TECH-17), keine Integritätsverletzung. Paket 5 hatte Standard 398/400 und Failsoft 403/406 mit demselben Fehler einmal; hier trat er im anderen Modus auf |
| Revisionsprobe (39 natürliche Läufe: Phase 1, X, Phase 2, K13, K14) | **2.142/2.142**, 0 Fehler, 64 nicht messbar; Kalibrierung 12/12; keine Modellanfrage |
| darin Reload/Fold, Edit + Wiederherstellung, Swipe (letzte und ältere Antwort), Regenerate | 195/195 · 920/920 · 165/165 und 740/740 · 122/122 |
| Integrität am Ende jeder natürlichen Kampagne (Fold-Fehler + Validierung), mit K14 neu gefaltet | 0 in allen 39 Läufen |

**Hinweis zum Standardmodus:** Er brach zuerst mit 0/0 ab. Die Fixture `ORIGINAL_CHAT_PHASE2.jsonl` liegt in Commit `fc9e1793`, und der war im flachen Klon der Laborumgebung nicht vorhanden. Nach `git fetch --depth=1 origin fc9e1793…` lief er neu. Das war eine Umgebungsfrage, keine Produktfrage.

**Revisionsprobe:** Sie prüft an gespeicherten Präfixen der natürlichen Läufe offline:
- Neuladen mit Neufaltung;
- Bearbeiten und Zurücksetzen einer Spielernachricht;
- Swipe auf die letzte und auf ältere Antworten;
- Regenerate ohne neuen Planeraufruf.

Die Erzählung neuer Swipes ist synthetisch, also ohne Providerkosten. Bei 44 von 218 erzeugten Swipes griff dabei der Notfallweg des Hosts. Er wird wie jeder andere Weg geprüft und bestanden.

Die Abnahmen der Zwischenstände K13 (Release 4.333/4.333) und `7682d321` (4.331/4.331) stehen im Archiv.

## 10. Budget

| Posten | USD |
|---|---|
| OpenRouter-Schlüsselzähler, Differenz seit Auftragsbeginn | **2,312033** |
| Ledger des Wächters, abgerechnete Aufrufe (5.055) | 2,310252 |
| Differenz Schlüssel − Ledger | 0,001781 |
| unklare Abschlüsse, weiter reserviert (4 Aufrufe) | 0,009615 |
| vor der Generierung abgewiesene Anfragen (212 × 429, 2 × 503), Halte nicht freigegeben, nicht abgerechnet | 0,4524 |
| vom Wächter gezählt (Kosten + alle Halte) | 2,7723 |
| Rest bis 2,95 nach Zählung des Wächters / nach Schlüssel | 0,178 / 0,638 |

**Nach Gruppen** (Ledger, USD):

| Gruppe | Kosten |
|---|---|
| Phase 1 | 0,5257 |
| Gegenproben X | 0,2212 |
| Phase 2 Vergleich | 1,0705 |
| K13 | 0,3174 |
| K14 | 0,1754 |

**Nach Rollen** (Ledger, USD):

| Rolle | Kosten |
|---|---|
| Erzähler | 0,697 |
| Planer | 0,689 |
| Extractor | 0,591 |
| Testspieler | 0,253 |
| Planer-Reparatur | 0,059 |
| Brett | 0,020 |

Der Wächter lehnte 4 Anfragen ab:
- eine Vorprüfung mit falscher Route;
- eine unbekannte Lauf-ID;
- die Gruppengrenze p2k13;
- die Zugreserve von P2-W-24057-T1.

Das Gesamtbudget wurde nicht ausgeweitet. Der nach Schlüssel verbleibende Betrag von 0,638 USD ist nicht verbraucht. Neue Läufe hätte er nur durch Freigabe der 429-Halte erlaubt, und das wäre eine unzulässige Rücksetzung von Teilbudget.

## 11. Empfohlener Stand und Entscheidung nach §13.10.4

**Empfohlener integrierter Produktstand des Experimentbranches: K14 `11d7ab1b51db4a93e6a4a2c125f46c8a2840fb0b`.**
- Er enthält alle übernommenen Korrekturen dieses Auftrags (KR2-01–11, -13, -14). Jede ist klein, allgemein, kostenfrei am Original reproduziert und mit Gegenfällen getestet.
- Die volle Endabnahme ist grün.
- Seine schwächeren Gegenprobenwerte stammen aus Klassen, die schon am Vergleichsstand auftreten (5.1, 5.2). Keine stammt aus KR2-13 oder KR2-14.
- Gepusht; Remote-HEAD des Branches geprüft (`11d7ab1b`).

**Entscheidung nach §13.10.4:**
- Die Zielwerte sind nicht erreicht.
- Korrekturrunde 1 und die verbleibende Korrekturrunde 2 sind genutzt. Nach Auftrag zählen alle Produktkorrekturen dieser Abnahme als Runde 2, einschließlich KR2-13 und KR2-14.
- Damit gilt: **A0 bleibt regulär**, und die Befunde gehen zur Nutzerentscheidung.
- Es gab keine reguläre Produktübernahme, keine Versionsanhebung und keine Änderung am persönlichen Profil.

**Zur Entscheidung des Nutzers:**
1. Jagdzählung: Art und Gebiet (5.1), Varianten mit Empfehlung.
2. Kampfeinstieg mit Annäherung und Angriff (5.2): Korrektur zulassen? Sie wäre eine weitere Runde außerhalb von §13.10.4.
3. Besitz aus Planer-Fehllesungen (5.6): Planerregel oder Engineprüfung.
4. Ob die Architekturvereinfachung nach diesen Korrekturen erneut natürlich gemessen werden soll. Dafür wäre ein neues Budget nötig; zwei bis vier Gegenprobenläufe auf Jagd- und Kampfwegen kosten etwa 0,3–0,6 USD bei der heutigen Providerlast.

## 12. GO/NO-GO für den persönlichen Featherless-Test

**NO-GO im jetzigen Stand.**

**Gründe:**
1. **Zielwerte verfehlt:** Die Annahmebedingung von §13.10.4 („alle Zielwerte erreicht“) ist nicht erfüllt. Sofortiger Erfolg liegt in allen Gruppen bei 72–84 % (Ziel 95 %), Wiederherstellung bei 21–54 % (Ziel 99 %), dazu 12 P-Fehlbuchungen.
2. **Wiederkehrende Blockaden:** Zwei bekannte Blockaden würden einen persönlichen Test früh treffen.
   - Jagdverträge sind die häufigste Gildenaufgabe: 22 von 34 angenommenen Aufträgen in Phase 2. Von den 16 Jagdverträgen mit Tötungen zählten 7 richtige Tötungen nicht.
   - Der Kampfeinstieg mit Annäherung und Angriff ist eine natürliche Spielweise.
   - Der persönliche Test soll nach §13.10.4 zeigen, dass *keine* wiederkehrende Blockade auftritt. Mit diesem Stand ist das Ergebnis absehbar.
3. **Keine Gegenprobe:** Für eine Korrektur beider Klassen blieb keine bezahlte Gegenprobe übrig.

**Was dafür spräche:**
- 0 produktbedingte Abbrüche in über 1.150 natürlichen Eingaben aus Phase 1, X und Phase 2.
- Integrität 0 in allen Läufen; Revisionsprobe 2.142/2.142.
- Kein falscher Goldbetrag.
- NPC-Wiederverwendung 91,5 % am Vergleichsstand.
- Beschränkter Kontext; Kosten wie A0.

Die Architektur trägt also technisch. Die verbleibenden Mängel liegen in wenigen, benannten Klassen.

**Bedingungen für ein GO:**
- Entscheidung zur Jagdzählung (5.1) und ihre Umsetzung;
- Korrektur des Kampfeinstiegs (5.2) mit Rot/Grün an den Originalen;
- danach eine kleine, gekennzeichnete natürliche Gegenprobe auf Jagd- und Kampfwegen.

Wenn der Nutzer den persönlichen Test ausdrücklich als erkundenden Test mit diesen bekannten Grenzen führen will, ist K14 `11d7ab1b` der geeignete Stand. Ein Abnahmetest im Sinn von §13.10.4 wäre das nicht.

## 13. Archiv

[`testrun_10b/openrouter-20261210-architektur-naturtest/`](../testrun_10b/openrouter-20261210-architektur-naturtest/README.md), verlustfrei (Text als xz, Bilder und Markdown unverändert), mit SHA-256-Manifest:

| Verzeichnis | Inhalt |
|---|---|
| `kampagnen/phase1` | 17 Phase-1-Läufe (D-31007 unter `abgebrochen`) |
| `kampagnen/gegenproben` | X (7), P2-K13 (2), P2-K14 (2, K14-R mit gesichertem Chat und Rettungsnotiz) |
| `kampagnen/phase2` | 8 Phase-2-Läufe des Vergleichsstands |
| `kampagnen/abgebrochen` | Transportabbrüche mit eigener Wiederholung (P1-D-31007, P2-R-24053, P2-W-24057, P2-M-24051) |
| `technische_vorlaeufe` | Stub-Läufe und Fehlerinjektion ohne Providerkosten |
| `messung` | Ledger, Transport, Budget, Anfrage-Bodies, Abrechnung, Protokolle |
| `auswertung` | Raster, Einzelbewertungen je Lauf, Tabellen, Metriken, Experimentregister, Reproduktionen KR2-13/-14, Abnahmen, Revisionsprobe, verworfene Fassungen |
| `werkzeuge` | Runnerumgebung des Labors: Wächter, Warteschlange, Startskripte, Digest, Metriken, Revisionsprobe, Archiv |

Es wurden keine Zugangsdaten, keine persönlichen Spielstände und keine kontofremden Daten archiviert. Das Archivskript bricht ab, wenn eine Datei einen Schlüsselwert enthält. Originale wurden nicht verändert; verworfene Auswertungsfassungen liegen unter `auswertung/discarded/`.

## 14. Stopp

Phase 2 ist abgeschlossen. Nach Auftrag §21 endet die Arbeit hier. Es folgt keine weitere Korrektur, kein weiterer bezahlter Lauf und keine Produktübernahme ohne Entscheidung des Nutzers.
