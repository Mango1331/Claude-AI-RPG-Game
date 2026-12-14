## 9. Anhänge

### 9.1 Dateien im Begleitordner

Alles liegt in [`AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/).

| Pfad | Inhalt |
|---|---|
| `README.md` | Kurzanleitung: was wo liegt und wie man die Prototypen startet |
| `prototypen/index.html` | **Startseite der Prototypen**: Kacheln zu 14 Spielständen und zur Charaktererstellung, Legende „echt/Demo“ |
| `prototypen/spielflaeche.html` | die Spielfläche (Rahmen, Bühne, Erzählung, Aktionsleiste, Bücher, Atlas, Kampf, Handel, Rast, Aufstieg) mit Designschaltern |
| `prototypen/charaktererstellung.html` | grafische Charaktererstellung über den echten Erstellungsablauf |
| `prototypen/js/*.js`, `prototypen/css/proto.css` | Prototyp-Code: `kern` (Laden, Faltung, Senden, Phasen), `kampf`, `handel`, `atlas`, `buecher`, `aufstieg`, `figuren` (SVG-Silhouetten), `erstellung`, `varianten` |
| `prototypen/engine/avereth_engine_289.js` | die **unveränderte** Engine .289 samt Ansichtsmodellen als ein Skript, damit alles per Doppelklick läuft |
| `prototypen/engine/chats.js` | die aufgezeichneten Spielverläufe (User30 sowie zwei Engine-Testfixtures) |
| `werkzeuge/views.mjs` | die **Spielersicht-Modelle** der Prototypen (Kampf, Personen, Atlas, Chronik, Inventar). Hier sitzt der Filter, der Verborgenes zurückhält. |
| `werkzeuge/build_prototyp.mjs`, `engine_entry.template.mjs` | Bauskript: erzeugt `prototypen/engine/` aus einem Engine-Checkout neu |
| `werkzeuge/klickpruefung.cjs` | die automatische Klickprüfung (19 Abläufe, Playwright) |
| `bilder/` | 29 Aufnahmen aus den Prototypen (1920 px) |
| `REGISTER_NEUBEWERTUNG.md` | Neubewertung aller 205 Registereinträge und 110 historischen Entscheidungen, Sichtung der übrigen Registerentscheidungen, fehlende Ideen, alte Einschränkungen, Prüfvermerke und Abschlusskritik. **Nicht angewendet.** |
| `register_details/*.md` | ausführliche Bewertung je Eintrag in sechs Gruppen: Bedienkonzept, Prototyp-Situation, Architekturhinweis, Belege |
| `daten/register_neubewertung.json` | dieselbe Neubewertung maschinenlesbar, für eine spätere Registerpflege. **Nicht angewendet.** |
| `daten/faktenpruefung_visionen.json` | die 45 nachgeprüften Zahlen- und Funktionsangaben der vier Entwürfe mit Urteil und Beleg (4.3) |
| `PRUEFPROTOKOLL_GPT_PUNKTE.md` | die vollständigen Prüfprotokolle zu FP-01 bis FP-08 und §5 |
| `QUELLEN.md` | alle externen und internen Quellen der Recherche |

### 9.2 Datenherkunft und Nachbau

**Engine:** `experiment/287-architecture-simplification` auf `9bef629d`, Version .289. Gelesen wurde in einem schreibgeschützten Arbeitsbaum. Gebündelt sind `src/` und `content/` unverändert, ergänzt nur um `werkzeuge/views.mjs`. Das Bauskript schreibt ausschließlich nach `prototypen/engine/`.

**Spielverläufe:**
- **User30:** der archivierte Testlauf (Snapshot 03, Nachrichten 0–198 mit 99 Spielerzügen; der ganze Lauf endete auf Stufe 13, Rang F; der Prototyp-Ausschnitt bis Nachricht 198 steht auf Stufe 11, Rang F). Je Nachricht bleiben nur Name, Rolle, Text und `extra` erhalten. Beim Bau wird geprüft, dass die Faltung der gekürzten Nachrichten dasselbe Ergebnis liefert wie die Faltung des Originals.
- **Party** und **Charakter/Rang E:** Engine-Testfixtures aus `tests/ui/fixtures/scenarios.json.gz` (s09, s10). Sie sind in der Oberfläche blau als „Fixture“ markiert, weil User30 keine Gefährten hatte und Rang E nie erreicht hat.

**Was ein Prototypzug tut:** Er hängt eine Spielernachricht mit `extra.avereth_action_input` an (dieselbe Form wie das HUD) und ruft `prepareGenerationAsync` der Engine auf. Die Engine bucht Würfe, Kampf, Handel und Systembefehle selbst. Den Modellzugang ersetzt eine Funktion, die jeden Aufruf ablehnt und zählt (Ergebnis: 0 Aufrufe). Erzählung und Weltabgleich übernimmt der Prototyp nur dann aus der Aufzeichnung, wenn die Wahl genau der damaligen entspricht. Sonst bleiben beide sichtbar **offen**.

**Nachbau:**

```bash
cd recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/werkzeuge
```

```bash
AVERETH_ENGINE=<engine-checkout>/avereth-engine ESBUILD=<pfad>/esbuild node build_prototyp.mjs
```

```bash
node klickpruefung.cjs
```

### 9.3 Prüfprotokolle zu den GPT-Punkten

Siehe [`PRUEFPROTOKOLL_GPT_PUNKTE.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/PRUEFPROTOKOLL_GPT_PUNKTE.md): je Punkt Befund, Folge für die Oberfläche und Belegstellen im Code .289.

### 9.4 Quellen

Das vollständige Verzeichnis steht in [`QUELLEN.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/QUELLEN.md). Die für die Empfehlungen wichtigsten:

| Thema | Quelle | wofür |
|---|---|---|
| Lesetempo | Brysbaert 2019, Metaanalyse zur Lesegeschwindigkeit (gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf) | Stream kommt schon fast im Lesetempo; Bremsen bringt nichts |
| Textdarstellung | Nutzerstudie zu Text-Einblendung, arXiv 2504.20365 | kein Rückwärts- oder Zufallseinblenden; eher schnell |
| Untertitelnormen | Netflix-Untertitelrichtlinien (backlothelp.netflix.com) | warum Untertitel für Prosa nicht taugen |
| ST-Streaming | SillyTavern 1.19.1, `public/scripts/sse-stream.js` (lokal) | Smooth Streaming verzögert die Pipeline |
| ST-Stichwort-Links | SillyTavern 1.19.1, `public/scripts/message-formatter.js` (lokal) | Erzählung als Navigationsfläche |
| Animation | MDN Web Animations API; Aerotwist „FLIP your animations“ | Endzustand zuerst, Animation als Schminke |
| Bewegung reduzieren | MDN `prefers-reduced-motion`; WCAG 2.1 „Three Flashes“ | Bewegungsprofile, keine Blitze |
| Kampfbühne | Darkest Dungeon (Wiki) | Seitenansicht, Bänder, Querschnitt |
| Freie Assets | Kenney (CC0), game-icons.net (CC BY 3.0), 0x72 DungeonTileset II | Stil-A/B ohne eigene Zeichnungen |
| Erzählfenster | Disco Elysium (UI-Artikel bei 80.lv), Roadwarden-Devlog | Lesespalte neben Bild |
| Karte als Tagebuch | inkle, Postmortem Sorcery! (Game Developer) | Reiseerzählung am Ort |
| Erstellung | Solasta Dev-Update 14; Pathfinder WotR | Vorschlagsknopf, Vorschau nur des Sicheren |
| Engine | `avereth-engine` .289 (`9bef629d`): `src/ui/projection.js`, `src/ui/model/*`, `src/action_input.js`, `src/v4/*`, `content/rules_text.json` | alle Engine-Befunde dieses Berichts |

### 9.5 Prüfprotokoll der Prototypen

| Prüfung | Werkzeug | Ergebnis |
|---|---|---|
| 19 bedienbare Abläufe (Kampfbeginn, Haupt- plus Nebenaktion, Fläche, Tod, Boss, Handel, Markt, Aufstieg, Klassenwahl, zwei Rasten, zwei Atlasreisen, Dungeonkarte, Bücher, Auftrag, Varianten, 760 px, Erstellung) | `klickpruefung.cjs` | 19 ohne Absturz und ohne Konsolenfehler, auch nach der letzten Korrekturrunde; harte Erwartungen nur in 3 Abläufen (Nebenaktion, Boss, zweite Atlasreise), die übrigen protokollieren ihre Werte |
| Ladezeit, Faltung, Bücher | Messskript (Chromium) | bedienbar nach 205–229 ms; Faltung 8–35 ms; Chronik 520–615 ms. Die „~260 ms“ für die übrigen Bücher waren ein Messartefakt (fester Wartewert); laut Schlussprüfung öffnen sie in wenigen Millisekunden, die Chronik in rund 300 ms. Neue Messung offen. |
| Lecksuche: interne Kennungen im sichtbaren Text | Durchlauf aller Szenen und Bücher | keine Roh-IDs sichtbar (nach Korrektur im Inventar, X22) |
| Lecksuche: verborgene Gegner, Stufen, Ränge | Prüfung des Kampf-Ansichtsmodells | Verborgene (`scene.concealed`) gefiltert, volle Deckung wird wie im Produkt gezeigt; Stufe, Rang, Körper und Modell entfernt (X22). Der Rechenweg im Kampfverlauf nannte bis zur Schlussprüfung DEF/MDEF/ATK der Gegner und ist entfernt. |
| Rollenregel | Abgleich mit `hint_slot.js` | nur öffentliche oder Alaric bekannte Berufe |
| Modellaufrufe | Zähler im Ersatz-Modellzugang | ausgeführt: 0. Angefordert wird ein Modell z. B. beim Einladen (party_decision); der Ersatzzugang lehnt ab und meldet es. Nicht automatisch ausgelesen. |
| Schreibzugriffe | Prototyp hat keinen Speicherpfad | kein Spielstand wird gespeichert; nur die Designeinstellungen (Layout, Erzählform) liegen im localStorage des Browsers |
| Bilder | Renderlauf (deviceScaleFactor 2) | 29 Aufnahmen, 0 Fehler. **Teils aus früheren Ständen:** 00, 13–17 und 28 stammen aus älteren Läufen (Bild 14 zeigt noch das alte Banner), und keines zeigt die Korrekturen der Schlussprüfung. Neuaufnahme offen. |
| Bericht und Register | adversarialer Prüf-Workflow | siehe Kapitel 2.7 und 9.6 |

@@PRUEFUNG_BERICHT@@
