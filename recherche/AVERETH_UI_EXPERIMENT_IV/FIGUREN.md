# Die eigene Figur · IV Plus

**Schnelle Spielprobe** · Starte eine neue Kampagne und öffne vor der Klassenwahl **✦ Bühne**. Wähle Warrior, Mage oder Rogue. Mit der Schaltfläche rechts unten kannst du die fertige Figur sofort übernehmen. Danach folgt die gewohnte Wahl der zwei Fähigkeiten.

[Film der Charaktererstellung](filme/Figuren.mp4) · [Acht animierte Beispiele](pruefstand/index.html#figuren) · [Tafel mit 15 Kombinationen](bilder/Frisuren-und-Farben.jpg)

![Auswahl in der Spielbühne mit einem Warrior in Pflaume und Bronze](bilder/Figuren.jpg)

## Ausprobieren

Ein Klick auf die Figur vergrößert das Gesicht. Ein weiterer zeigt die ganze Figur. So lässt sich auch der kleine Farbunterschied am Auge prüfen. **Vorgabe** stellt die fünf Merkmale der gerade angezeigten Klasse zurück. Beim Wechsel der Klasse bleiben die Entwürfe der anderen beiden im offenen Auswahlfenster erhalten. Erst die Bestätigung übergibt die Klasse an den bisherigen Erstellungsablauf.

| Klasse | Frisur | Haar | Augen | Kleidung | Rüstung |
|---|---|---|---|---|---|
| Warrior | Kurz | Kastanie | Bernstein | Karmesin | Stahl |
| Mage | Windzerzaust | Kastanie | Eisblau | Königsblau | Blaueisen |
| Rogue | Hoher Zopf | Rabenschwarz | Smaragd | Petrol | Obsidian |

Für alle drei gibt es zusätzlich Locken und einen Flechtzopf. Alle fünf Frisuren sind frei kombinierbar mit sechs Haarfarben, sechs Augenfarben, sieben Stofffarben und sechs Metallfarben. Der Stern in der Übersicht markiert jeweils die Vorgabe. Bei Mage und Rogue färbt sich das Metall an den Schienen und Schließen. Die Menge an sichtbarem Metall gehört zur gezeichneten Vorlage. Sie sagt nichts über den Schutzwert aus.

![Drei Klassen mit allen fünf Frisuren und den markierten Standardfarben](bilder/Frisuren-und-Farben.jpg)

## Was man an der Bewegung sieht

Der Warrior trägt ein Stirnband mit freiem Gesicht. Beim Rogue liegt die Kapuze im Nacken. Stirnlocken, Haaransatz und das sichtbare Auge folgen dem Kopf. Zöpfe und lose Strähnen liegen am bestehenden Haargelenk. Körper, Hände und Füße behalten ihre bisherigen Bewegungsbahnen. Die Vorschau läuft mit der Ruheatmung der Bühne. Die Auswahl der Farben behält die laufende Phase bei. „Reduziert“ und „Ohne Bewegung“ zeigen das aktuelle Aussehen als Standbild.

In der Galerie unter **Figuren** zeigt **Warrior · Pflaume** die Kombination aus dem Film bei Cleave. Der zweite Warrior pariert mit Guard. Der Rogue weicht einmal aus und wirft einmal mehrere Klingen. Beim Mage folgen auf eine Schutzgeste die drei Elfenbein-Proben. Vergleiche bei Flame Lance, auf dem Weg zum Markt und während des Verkaufs die silberne Flechtfrisur, das violette Auge, die elfenbeinfarbene Robe und das Jadegrün. Die Szene verwendet jeweils ihre eigene gebuchte Handlung. Die drei Beispiele sind keine fortlaufende Kampagne. Mit „III neben IV“ lässt sich die frühere Darstellung danebenstellen.

[Reise im Vergleich](bilder/Reise.jpg) · [Verkauf im Vergleich](bilder/Handel.jpg) · [Klassenstandard](bilder/vorlage.jpg) · [Gesicht in der Vergrößerung](bilder/gesicht.jpg) · [Erster Auftritt in der Startszene](bilder/ankunft.jpg)

![Dasselbe Gesicht und dieselbe Kleidung im Charakterblatt des installierten Pakets](bilder/Charakterblatt.jpg)

## Was erhalten bleibt

SillyTavern übernimmt die fünf geprüften Schlüssel zusammen mit der Klassenwahl in den Chatkopf unter `avereth_stage_look`. Formatversion, Kampagnenkennung und Klasse sichern die Zuordnung. Derselbe Chat erhält seine Optik beim erneuten Öffnen zurück. Eine Kopie des vollständigen Chats mit demselben Kopf und Spielstart kann diese Optik mitnehmen. Es gibt keinen zusätzlichen Spielzug und keine neue Speicheranforderung. In der Erstellungsnachricht steht nur die gewöhnliche Klasse. Werte, Ausrüstung, Lernangebote und Modellanfragen bleiben vom Kostüm unabhängig.

Die Bühne verwendet zusätzlich eine lokale Kopie pro Chat und Kampagne. Wenn ein Host den Kopf nicht beschreiben kann, ist diese Kopie auf den jeweiligen Browser beschränkt. Ein Export ohne Chatkopf transportiert die Wahl daher nicht zuverlässig. Ein frischer Browser ohne entsprechenden Spielstand verwendet die Klassenvorgabe. Alte Kampagnen funktionieren ohne Migration. Die Wahl ist auf die Eröffnung in der Bühne beschränkt. Wer die Klasse direkt im Textchat wählt, erhält die Vorgabe. Die Darstellung ändert weder die ST-Karte noch deren Avatar oder die Erzählung.

## Nachweis und Grenzen

Die stumme [Aufnahme](filme/Figuren.mp4) zeigt einen vollständigen Durchgang vom Standard-Warrior über die Nahansicht und alle fünf Änderungen bis zur Startszene. Sie endet nach der Auswahl von Heavy Slash und Guard. Die getrennte Speicherprobe verglich zwei neue Chats derselben Karte in SillyTavern 1.19.1. Der zweite verwendete die Vorgabe und dieselben Fähigkeiten. Beide starteten mit 85 HP, 60 MP und 50 Gold. In beiden blieben fünf Nachrichten und die erwartete Farbpalette erhalten. Weder die Gestaltung noch die Wiederherstellung benötigten einen Modellaufruf.

Der erneute Aufruf beider Chats nach Löschen der zwei lokalen Kostümeinträge und Neuladen der Browserseite ergab wieder die richtige Figur. Beim ersten Versuch wartete die Automatisierung nach dem Laden vergeblich auf ein selbstständiges Öffnen der Karte. Die erfolgreiche Gegenprobe öffnete die Karte vom ST-Startbildschirm aus. Alle 23 Kontrollen bestanden. Der Film und diese Speicherprobe stammen aus dem ersten integrierten Stand `0c24464c`. Danach wurden Lider, Flechtzopf, Metallbeschläge und der äußere Abstand auf schmalen Bildschirmen verfeinert. Die Übersicht und die interaktiven Proben zeigen die Endfassung.

Bei kleinen Figuren erkennt man vor allem Frisur und Silhouette. Die Augenfarbe bleibt außerhalb der Nahansicht dezent. Körperform, Haut, Ausrüstungsformen und nachträgliche Umgestaltung sind nicht Teil dieser Auswahl.

Die letzte Gegenprobe lief mit der entpackten Endfassung. Sie prüfte zusätzlich die vier gewählten Farben im [Charakterblatt](bilder/Charakterblatt.jpg) beider Warrior. Alle 25 Kontrollen bestanden. Beide Chats wurden erneut nach Löschen der lokalen Kostümeinträge und Neuladen der Seite geprüft. Die 343 verzeichneten Dateien der Installation blieben unverändert.
