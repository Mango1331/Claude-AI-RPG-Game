"""Erzeugt /home/user/lab/profil/fewshot_candidates.md aus messages.jsonl.
Die Originaltexte werden wörtlich aus messages.jsonl übernommen (keine Abschrift von Hand).
Auswahl nur aus Profil-Tests (Hold-out User16, User24, User26 ausgeschlossen, siehe ANALYSE.md Abschnitt 13).
Aufruf: python3 -I /home/user/lab/profil/scripts/fewshot.py
"""
import os, json
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
HOLDOUT = {'User16', 'User24', 'User26'}

# (test, index, abstrakte Situation, Spielinfo-Flag (None = keine), neutrale Fassung oder None, Hinweis)
SEL = [
 # Gilde / Ankunft
 ('User22', 7, 'Erster Besuch der Gildenhalle; eine Schreibkraft am Tresen sieht auf.',
  'Name der Spielfigur', '*i walk up to the counter and say* Hello my name is <name> and im here to register',
  'Standardsatz für die Anmeldung; "Name" im Original großgeschrieben (so in 6 Tests).'),
 ('User21', 9, 'Die Schreibkraft nennt die Anmeldegebühr.',
  'Anmeldegebühr mit Betrag', '*i pay the <betrag> and finish the registration*',
  'Zustimmung zur Zahlung durch Wiederholen des genannten Betrags; Registrierung als eine Handlung.'),
 ('User19', 11, 'Anmeldung abgeschlossen; die Schreibkraft fragt, ob noch etwas sei.',
  None, None, 'Kurze Antwort plus Sternchenhandlung in einer Nachricht.'),
 ('User15', 79, 'Zurück in der Gilde; die Schreibkraft fragt, ob er zum Brett oder zu ihr will.',
  None, None, 'Antwort auf eine Auswahlfrage mit zwei Wörtern, die Handlung folgt im Sternchen.'),
 ('User12', 13, 'Das Brett zeigte nur veraltete Zettel (Systemfehler beim Erzeugen der Aufträge).',
  None, None, 'Reaktion auf Fehlschlag: dieselbe Absicht neu und etwas genauer formuliert.'),
 ('User23', 13, 'Das Auftragsbrett mit mehreren Aufträgen ist offen; die Schreibkraft wartet auf die Wahl.',
  'Auftragsname, nur im Button', '[HUD-Button "Annehmen: <auftrag>", kein eigener Text]',
  'Annahme immer über das HUD: 26 von 26 Annahmen, 25 als reiner Button, 1 als HUD-Auswahl mit eigenem Text.'),
 # Reise
 ('User12', 17, 'Auftrag angenommen; die Schreibkraft warnt kurz und fragt, ob noch etwas sei.',
  'Ortsname des Auftrags', '*i shake my head and then start making my way over to the <auftragsort>*',
  'Antwort per Kopfschütteln, dann Aufbruch; Ziel = Name vom Auftragszettel.'),
 ('User17', 17, 'Unterwegs zum Auftragsort; am Weg liegt ein verletztes Tier, eine Spur führt abseits.',
  'Ortsname', '*i ignore it and continue onward to the dungeon*',
  'Nebenhaken werden meist ausdrücklich ignoriert.'),
 ('User20', 17, 'Am Dungeoneingang warnt ein Wächter vor dem, was unten wartet.',
  None, None, 'Nicken als Antwort, dann Betreten.'),
 ('User20', 31, 'Im Dungeon; eine Spur endet, in der Nähe liegt ein Fundstück.',
  None, None, 'Schleichen als Gangart, Ziel nur "deeper"; das Fundstück wird nicht beachtet.'),
 ('User18', 67, 'Nach der Punktevergabe; aus der Tiefe kommt ein Geräusch.',
  None, None, 'Typischer Vertipper ("torwards") beibehalten.'),
 ('User08', 21, 'Die vorige Eingabe "*i enter the dungeon*" wurde vom System abgelehnt; der Erzähler lässt ihn an der Treppe stehen.',
  'Dungeonname', '*i enter the <dungeonname>*',
  'Reaktion auf Ablehnung: gleiche Handlung, Ziel jetzt mit Namen statt generisch.'),
 ('User15', 71, 'Auftrag abgegeben, Punkte verteilt; die Schreibkraft bietet weitere Arbeit an.',
  None, None, 'Ablehnen, Abschied und neues Ziel ("an inn nearby") in einer Nachricht (2 Handlungen).'),
 ('User18', 35, 'Nach dem Kampf; eine Begleiterin fragt, ob er mit der Wunde laufen kann.',
  None, None, 'Kurze Antwort, dann Rückweg mit der Gruppe ("we").'),
 ('User12', 99, 'In der Stadt nach einem Blick ins Inventar; er will Beute verkaufen und sich besser ausrüsten.',
  None, None, 'Ziel als Typ ("a smith"), nicht als Name. Ergebnis im Original: nur teilweise (nicht angekommen).'),
 ('User22', 39, 'Gruppe im Dungeon nach einer Rast; nächster Abschnitt unerkundet, das HUD bietet "leise gehen".',
  None, None, 'HUD-Reise mit Begleittext: der Text ist nur eine Ansage an den Begleiter.'),
 ('User21', 21, 'Gruppe ist vollständig; das HUD bietet den Weg zum Dungeontor.',
  'Ortsname, nur im HUD-Label', None, 'HUD-Reise plus Satz an die Gruppe; der Ort steht nur im Button.'),
 ('User09', 19, 'Überquerung trotz Warnung misslungen; er ist durchnässt, ein Fuhrmann fragt, ob alles in Ordnung ist.',
  None, None, 'Nach einem Misserfolg den Plan ändern (Umweg), knapp und ohne Klage.'),
 # Gespräch / Info
 ('User22', 11, 'Anmeldung abgeschlossen; die Schreibkraft erklärt den Weg zum Brett.',
  None, None, 'Dank plus Namensfrage; Fragezeichen, aber keine Großschreibung.'),
 ('User10', 19, 'Am Auftragsort: Mauern mit Nestern in Sicht, ein Tor mit Wächter in der Nähe.',
  'Ort und Auftragsziel', '*i walk over to the <wächter> and say* Hello can you point me towards the <auftragsziel>?',
  'Info holen = eine direkte, kurze Frage an die nächste Person.'),
 ('User18', 89, 'An der Bar hängt ein Gegenstand eines früheren Begleiters; der Wirt steht dahinter.',
  None, None, 'Frage zuerst, die Sprechhandlung im Sternchen dahinter.'),
 ('User14', 15, 'Nach der Auftragsannahme bietet ein anderer Abenteurer an, den Auftrag zu zweit zu machen.',
  'NPC-Name, Figurenname', '*i look at <npc>* Im <name>. And Sure its always good to have someone to have ones back. im a Mage whats your class?',
  'Nimmt Gruppenangebote an und fragt nach der Klasse.'),
 ('User22', 17, 'Ein junger Abenteurer bietet an mitzukommen; die Bezahlung ist noch offen.',
  'NPC-Name', '*i step back with <npc> and look at him* split fifty-fifty and we can team up',
  'Teilung knapp vorgeschlagen, kein Feilschen.'),
 ('User21', 47, 'Gruppe aufgelöst; die Mitglieder stehen noch bei ihm.',
  None, None, 'Abschied ohne Spielhandlung (0 Handlungen).'),
 ('User11', 17, 'Unterwegs bittet ein verletzter Mann, ihn ein Stück zu begleiten, und bietet eine Gegenleistung an.',
  None, None, 'Direkte Bitten um Hilfe nimmt er an, auch wenn sie vom Auftrag wegführen.'),
 # Handel / Zahlung
 ('User12', 91, 'Der Wirt nennt Schlafplatz-Optionen mit Preisen und fragt, was es sein soll.',
  'Preis, Unterkunftsoption', 'just the <günstigste option> *i say and pay <preis>*',
  'Wählt die billigste Option; Zustimmung durch Nennen des Preises.'),
 ('User12', 105, 'Eine Händlerin bietet einen Pauschalpreis für die ganze Ware an.',
  'Preis', 'all of it for <preis>? *i ask for confirmation again*',
  'Rückversicherung vor dem Verkauf; vgl. Feedback .211 ("alles in doppelter anzahl an Messages").'),
 ('User12', 141, 'Ein Händler nennt ein sehr niedriges Gebot ("take it or walk").',
  'Preis', 'im not here to haggle i would accept <x>. so your bid is <x>?',
  'Kein Feilschen; nimmt an und lässt sich das Gebot bestätigen.'),
 ('User08', 61, 'Eine Händlerin nennt den Gesamtpreis, empfiehlt einen anderen Laden für ein Sonderstück und fragt "ja oder nein?".',
  None, None, 'Zustimmung und Dank in einer Nachricht.'),
 ('User12', 137, 'Kauf abgeschlossen; der Verkäufer fragt, ob das alles sei.',
  'Gegenstandsnamen', '*i equip the <neue waffe> and put the <alte waffe> into my bag*',
  'Ausrüsten getrennt vom Verkauf (nach eigenem Edit aufgeteilt).'),
 # Kampf
 ('User22', 35, 'Zwei Gegner am Feuer; der Begleiter flüstert "sag, wie du es willst".',
  'Gegnernamen, nur im HUD-Label', None, 'HUD-Flächenangriff plus taktische Ansage an den Begleiter; der Text selbst ist neutral.'),
 ('User22', 43, 'Ein großer Anführer; der Begleiter fragt nervös nach dem Plan.',
  'Bossname, nur im HUD-Label', None, 'HUD-Einzelangriff mit Zurückweichen plus Anweisung an den Begleiter; der Text selbst ist neutral.'),
 ('User22', 27, 'Kampf: ein Gegner steht bei ihm, der andere ist mit dem Begleiter verkeilt.',
  'Gegnerlabel, NPC-Name falsch geschrieben', 'Focus <gegner B> *i say to <begleiter>*',
  'HUD-Angriff auf Gegner A, der Text weist Gegner B dem Begleiter zu.'),
 ('User13', 17, 'Unterwegs stellen sich drei Bewaffnete in den Weg und verlangen Wegzoll.',
  'Gegnernamen, nur im HUD-Label', None, 'Trockener Kommentar plus HUD-Angriff (Fläche mit Zurückweichen); der Text selbst ist neutral.'),
 # Erkunden / Rast / Meta
 ('User20', 47, 'Nach dem Kampf und der Punktevergabe; leere Galerie.',
  None, None, 'Pauschale Beutesuche, kein konkretes Objekt.'),
 ('User25', 17, 'Am Auftragsgebiet: frische Spuren am Wegrand, sonst nichts zu sehen.',
  None, None, 'Folgt Spuren, die zum Auftrag passen.'),
 ('User08', 29, 'Nach dem Kampf; Lebens- und Manapunkte nicht aufgefüllt.',
  None, None, 'Rast in Stunden; vor dem #rest-Befehl typisch.'),
 ('User20', 25, 'Kampf vorbei, zwei Stufenaufstiege; Attributspunkte frei.',
  'Punkteverteilung, situationsabhängig', '#assign int <a> wil <b>',
  'Stufenaufstieg wird sofort mit getipptem #assign verteilt (34 Mal), Schwerpunkt INT.'),
 ('User18', 37, 'Zurück in der Gilde; die Schreibkraft wartet auf die Abgabe.',
  None, None, 'Abgabe getippt (vor .276); ab .276 per HUD-Button "Abgeben".'),
]

def main():
    R = {(r['test'], r['index']): r for r in (json.loads(l) for l in open(os.path.join(ROOT, 'messages.jsonl'), encoding='utf-8'))
         if r['branch'] == 'aktiv'}
    assert 30 <= len(SEL) <= 40, len(SEL)
    L = ['# Few-Shot-Kandidaten: echte Spielernachrichten', '',
         'Erzeugt mit `python3 -I /home/user/lab/profil/scripts/fewshot.py` aus `/home/user/lab/profil/messages.jsonl`.',
         'Die Originaltexte sind wörtlich übernommen, mit Tippfehlern, Kleinschreibung und fehlenden Apostrophen.',
         'Alle Kandidaten stammen aus Profil-Tests; die Hold-out-Tests User16, User24 und User26 sind ausgeschlossen (siehe ANALYSE.md, Abschnitt 13).', '',
         'Felder:',
         '- **Situation**: abstrakte Lage vor der Nachricht (eigene Formulierung, ohne Spielwissen).',
         '- **Original**: der getippte Text. Bei HUD-Bedienung steht der gedrückte Button dabei; getippt hat der Spieler nur den Text.',
         '- **Spielinfo**: ob Text oder Button konkretes Spielwissen enthalten (Orts- oder NPC-Namen, Preise, Gebühren, Questlösungen, Gegnerorte, Gegenstände).',
         '- **Neutral**: Fassung mit Platzhaltern, nur wo nötig. Der Stil bleibt gleich: Kleinschreibung und fehlende Apostrophe bleiben stehen.', '',
         'Zur Gewichtung: Nachrichten aus der HUD-Ära (User21 bis User26) zeigen die heutige Bedienweise.',
         'Kampf, Dungeon-Reise und Auftragsannahme laufen dort fast nur über Buttons. Getippte Reise-Prosa ist dort nur noch für Orte ohne Button belegt.',
         'Kandidaten aus älteren Tests stehen hier für Situationen, die es in der HUD-Ära kaum gibt: Handel, Gasthaus und NPC-Gespräch.', '']
    sec = {0: 'Gilde und Ankunft', 6: 'Reise', 18: 'Gespräch und Info', 25: 'Handel und Zahlung', 30: 'Kampf (HUD mit eigenem Text)', 34: 'Erkunden, Rast, Befehle'}
    for n, (t, i, sit, flag, neutral, hint) in enumerate(SEL):
        assert t not in HOLDOUT, t
        r = R[(t, i)]
        if n in sec:
            L += ['## ' + sec[n], '']
        era = 'HUD-Ära' if r['hud_era'] else 'vor HUD-Reise'
        L.append('### F%02d · %s · %s M%d (%s, %s)' % (n + 1, r['category'], t, i, r['build'], era))
        L.append('- Situation: ' + sit)
        if r['hud_control'] == 'yes' and r['hud_mode'] == 'hud_with_text':
            L.append('- HUD-Button: `%s`' % r['hud_label'])
            L.append('- Original (eigener Text): `%s`' % r['text'].rstrip())
        elif r['hud_control'] == 'yes':
            L.append('- Original: HUD-Button ohne eigenen Text: `%s`' % r['text'])
        else:
            L.append('- Original: `%s`' % r['text'].rstrip())
        L.append('- Kennzahlen: %d Zeichen, %d Wörter, Handlungen %d, Ergebnis %s' % (r['chars'], r['words'], r['actions'], r['outcome']))
        L.append('- Spielinfo: ' + ('ja (%s)' % flag if flag else 'nein'))
        if neutral:
            L.append('- Neutral: `%s`' % neutral)
        L.append('- Hinweis: ' + hint)
        L.append('')
    n_flag = sum(1 for s in SEL if s[3])
    L += ['---', '', '%d Kandidaten; %d mit Spielinfo-Flag (davon %d mit neutraler Fassung), %d ohne.' % (
        len(SEL), n_flag, sum(1 for s in SEL if s[3] and s[4]), len(SEL) - n_flag)]
    open(os.path.join(ROOT, 'fewshot_candidates.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print(len(SEL), 'Kandidaten geschrieben')

if __name__ == '__main__':
    main()
