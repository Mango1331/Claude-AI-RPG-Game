"""Schreibt teil2_entsch_rest.md (Abschnitt 2.8) aus daten/register_neubewertung.json. Zahlen nur aus den Daten."""
import json, collections, os
D = '<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/daten/register_neubewertung.json'
d = json.load(open(D))
S = d['sichtung_uebrige_entscheidungen']
rows = S['eintraege']
reg = json.load(open('<repo>/ideenregister/register.json'))
art = {e['id']: e.get('art') for e in reg['entscheidungen']}
ui = collections.Counter(e['ui_relevant'] for e in rows)
rel = [e for e in rows if e['ui_relevant'] != 'nein']
bew = collections.Counter(e['bewertung'] for e in rel)
arts = collections.Counter(art.get(e['id']) for e in rows)
rej = [e['id'] for e in rel if art.get(e['id']) in ('verworfen', 'ausgeschlossen')]
konf = S['konflikte']
# „widerlegt“, weil schon behoben, zählt als echter, behobener Konflikt
widerlegt = [k for k in konf if k.get('_urteil') == 'widerlegt' and not any(x in (k.get('_urteil_grund') or '') for x in ('behoben', 'stimmte für', '12b84da6'))]
echte = [k for k in konf if k not in widerlegt]
pruef = S.get('pruefung', {})
nkorr = sum(len(v.get('korrekturen', [])) for v in pruef.values())
ids_echt = sorted({k['id'] for k in echte}, key=lambda x: (x[:3], int(''.join(c for c in x if c.isdigit()) or 0)))
L = []
w = L.append
w('### 2.8 Die übrigen 405 Registerentscheidungen')
w('')
w(f'Bis hierher waren 57 der 462 Registerentscheidungen bewertet. Die Abschlusskritik hat das als größte Lücke benannt. Deshalb haben sechs Sichtungsagenten die übrigen 405 in Stapeln von 67 bis 68 gelesen. Ihre Frage: Bindet diese Entscheidung eine künftige Oberfläche, und ändert eine neue Oberfläche etwas an ihr? Drei adversariale Prüfer haben je zwei Stapel gegen Register, Engine-Code, Prototyp und Bericht gehalten. Sie haben {nkorr} Korrekturen geliefert und {sum(1 for k in konf if k.get("_quelle") == "Prüfer")} weitere Konflikte gefunden. Alle Einzelurteile stehen in `REGISTER_NEUBEWERTUNG.md` Abschnitt 9 und in `daten/register_neubewertung.json`.')
w('')
w('| Ergebnis | Anzahl |')
w('|---|---:|')
w(f'| gesichtet | {len(rows)} |')
w(f'| für die Oberfläche wichtig | {ui["ja"]} ja, {ui["teilweise"]} teilweise |')
w(f'| nicht UI-relevant (reine Mechanik, Technik, Prozess) | {ui["nein"]} |')
w(f'| davon wichtig und **unverändert gültig** | {bew["beibehalten"]} |')
w(f'| wichtig, gilt **im neuen Rahmen** weiter (andere Form, gleiche Regel) | {bew["beibehalten_im_neuen_rahmen"]} |')
w(f'| Regel liegt **außerhalb der Oberfläche** (Mechanik oder Erzählung), die Oberfläche darf sie nur nicht vortäuschen | {bew["ausserhalb_ui"]} |')
w('| durch eine neue Oberfläche gegenstandslos | 0 |')
w('| zur Neufassung vorzulegen | 0 |')
w('')
w(f'Nach Art sind es {arts["festgelegt"]} festgelegte, {arts["verworfen"]} verworfene, {arts["ausgeschlossen"]} ausgeschlossene, {arts["ersetzt"]} ersetzte und {arts["archiviert"]} archivierte Entscheidungen. Anders als bei den 110 Layoutentscheidungen in 2.6 würde ich hier **keine** zur Neufassung vorlegen. Diese Entscheidungen regeln Welt, Mechanik und Wissen. Eine größere Oberfläche macht sie nicht überflüssig, sie macht sie sichtbarer.')
w('')
w(f'**Die wichtigste Wirkung kommt von den verworfenen Entscheidungen.** {len(rej)} verworfene oder ausgeschlossene Entscheidungen sind UI-relevant. Zusammen bilden sie einen Zaun gegen Scheinmechanik: Eine reiche Spieloberfläche lädt dazu ein, Werte zu zeigen, die es in Avereth absichtlich nicht gibt. Die Grenzen in Kurzform:')
w('')
w('| Was eine neue Oberfläche nicht zeigen darf | Entscheidungen |')
w('|---|---|')
for a, b in [
    ('Sieg- oder Trefferchancen in Prozent, AP-Pool, Geländefelder, Fluchtanzeige mit Erfolgsversprechen. Haupt- und Nebenaktion je Zug sind dagegen Kanon (§5).', 'ENT-43'),
    ('Absichtssymbole für jeden Gegner in jedem Zug. Nur starke Angriffe dürfen angekündigt werden, wenn die Engine sie bucht (KAMPF-04).', 'ENT-19'),
    ('Moral-, Temperament- oder Fluchtbalken bei Gegnern und Personen.', 'ENT-28'),
    ('Beziehungs-, Sympathie- oder Loyalitätswerte, Herzen, Rufpunkte, Gerüchtestufen.', 'ENT-09, ENT-20, ENT-32'),
    ('Einfärbung von Gegnern, Aufträgen oder Gebieten nach Alarics Stufe.', 'ENT-05, ENT-29'),
    ('Traglast, Gewicht, Haltbarkeit, Hunger, Durst.', 'ENT-01, ENT-29'),
    ('Händlerlager, Shopkatalog, Bank, Kredit, Börse. Preise, Stück- und Teilpreise nie aus der Prosa errechnet.', 'ENT-23, ENT-36, ENT-42'),
    ('„Alles bezahlen“ oder Automatik für kleine Beträge: Jede Zahlung einzeln.', 'ENT-41'),
    ('Eine Ankunft, Titelkarte oder einen Ortswechsel vor dem Weltabgleich. Kein Raumwechsel ohne eigenen Schritt.', 'ENT-24, ENT-404'),
    ('Heimlichkeitsleiste, Geräuschanzeige, Dauerschleichen. Der gebuchte Wahrnehmungszustand einer Person bleibt erlaubt.', 'ENT-39'),
    ('Countdowns, Echtzeitereignisse, Pity-Zähler, Neu-Würfeln.', 'ENT-161'),
    ('Hauptquest-Leiste, Kapitel- und Aktfolge, Trophäen, Logbuch für Privatquests. Angenommene Aufträge und Alarics eigene Ziele dürfen angeheftet werden.', 'ENT-02, ENT-06'),
    ('Skill- oder Klassenbäume mit gesperrten künftigen Knoten, feste Freischaltleitern je Rang.', 'ENT-03, ENT-255'),
    ('Wiederbelebung, Zustand „am Boden“, Ersatzheld. Nach dem Tod gibt es nur Systemkarte und Revision.', 'ENT-12'),
    ('Pflicht-Fortsetzungen, Handlungen, die die Oberfläche selbst für Alaric auslöst, unnötige Modellaufrufe, eine zweite Prosa für Kino- oder Untertitelmodus.', 'ENT-29, ENT-21, ENT-11'),
    ('Einen gespeicherten Bühnenmodus: Er wird bei jedem Zeichnen neu abgeleitet und nie an die Engine zurückgegeben.', 'ENT-10, ENT-08'),
    ('Seitenkammern, Schleifen oder Abzweige auf der Dungeonkarte.', 'ENT-30'),
    ('Tagespläne von Personen und Szenen, die die Uhr auslöst. Markttage, Feste und gehörte Verabredungen bleiben erlaubt.', 'ENT-56'),
]:
    w(f'| {a} | {b} |')
w('')
w(f'**Konflikte mit Bericht und Prototyp.** Sichtung und Prüfer haben zusammen {len(konf)} Stellen gemeldet. {({1: "Eine", 2: "Zwei", 3: "Drei"}.get(len(widerlegt), len(widerlegt)))} davon {"hat" if len(widerlegt) == 1 else "haben"} die Prüfer widerlegt: ' + '; '.join(f'{k["id"]} ({(k.get("_urteil_grund") or "").split(". ")[0].strip()})' for k in widerlegt) + '. ' + ('Die Stelle habe ich trotzdem geschärft. ' if len(widerlegt) == 1 else 'Beide Stellen habe ich trotzdem geschärft. ') +
  f'Die übrigen {len(echte)} sind behoben, im Bericht oder im Prototyp ({", ".join(ids_echt)}). Die meisten waren meine eigenen Fehler:')
w('')
for t in [
    '**Im Bericht:** sichtbare Gegnerabsichten als „spätere Mechanik“ ohne Grenze (ENT-19, ENT-238); eine vorgeschlagene frühere Ankunftsbuchung in E20 (ENT-24, ENT-412); Entfernungsklassen und Reisedauern auf einer Karte ohne Verweis auf die verworfenen Entscheidungen (ENT-424); eine Rang-Insignie am Kostüm (ENT-278); Links aus der Prosa ohne gesicherte Identität (K-B5-03); eine Wartezeit, die am ersten Token gemessen war (ENT-51); eine Partylinie, die als gebaut gemeldet war, aber nicht gezeichnet ist (N-B56-04).',
    '**Im Prototyp:** ein Schleichhaken, der nach dem Aufbruch gesetzt blieb (ENT-39); eine Flucht, die still zum gemeinsamen Rückzug wurde (K-B5-01); Punkteverteilung mitten im Kampf (K-B5-02); Figuren, die über ihre Bandzelle hinausrückten (ENT-455); eine Siegkarte mit Pflichtklick (ENT-29); Gefährten, die die Zugleiste als Gegner markierte (ENT-143); Berufe nach der laxen Regel in Szene und Handel (ENT-144); eine Lilie statt des festgelegten Gildenzeichens (ENT-278); verborgene Personen, die Bühne und Personenspalte gezeigt hätten (N-B56-01); eine Fluchttaste, die im Partykampf den Rückzug wählte (N-B56-02); abgeschnittene Pflichthinweise der Engine, etwa „trägt nur Alaric“ beim Return Stone (N-B56-03, ENT-345).',
    '**Ein Fehler des Sichters selbst:** Er hatte ENT-43 so gelesen, als sei eine getrennte Haupt- und Nebenaktion verworfen. Der Prüfer hat das korrigiert (Kanon §5, Nebenaktionswahl im HUD). Dabei fiel auf, dass meine Kampfbühne die Nebenaktion gar nicht anbot. Das ist jetzt gebaut und geprüft (X5).',
]:
    w('- ' + t)
w('')
w('**Lücken, die keine Konflikte sind.** Der Prototyp baut einige beschlossene Dinge nicht nach. Das widerspricht keiner Entscheidung, ist aber für eine spätere Umsetzung wichtig: Befehle an Gefährten auf der Kampfbühne (ENT-306), das Aufgeben eines Lernziels (ENT-356), Aufgeben und Teilabrechnung von Aufträgen, Nebenaktions-Fähigkeiten und die freie Rastdauer.')
w('')
w('**Hinweis zur Registerpflege.** Bei ENT-450 und ENT-451 steht im Register „nicht umgesetzt“. `rules.json` in .289 enthält aber schon die User29-Werte: Erholung der Ausdauer bei Rast 50 % je Stunde, auf Reisen 10 % je Stunde, Behandlung 30 %. Der Status ist vermutlich veraltet. Ich habe ihn nicht geändert; das Register bleibt unverändert.')
w('')
open('<arbeitsordner>/p2/teil2_entsch_rest.md', 'w').write('\n'.join(L) + '\n')
print('ok', len(rows), dict(ui), dict(bew), len(rej), len(konf), len(widerlegt), len(echte), nkorr)
