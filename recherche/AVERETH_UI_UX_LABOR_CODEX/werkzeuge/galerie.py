"""Vergleich im lokalen Browser ohne Webserver. Alle Bilder bleiben einzeln verlinkt."""
from pathlib import Path
from html import escape
root=Path(__file__).resolve().parents[1]
html=['''<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Avereth · Bildvergleich</title><style>
*{box-sizing:border-box}body{margin:0 auto;padding:2vw;max-width:2100px;background:#10181c;color:#f5e8ce;font:16px/1.6 system-ui}
a{color:#ebc488;text-underline-offset:4px}nav{display:flex;flex-wrap:wrap;gap:20px}
h1,h2,h3{font-family:Georgia,serif;font-weight:400}h1{font-size:42px;margin-bottom:0}h2{font-size:32px;border-top:1px solid #73532a;padding-top:24px}
h3{font-size:23px;margin-bottom:8px}section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
figure{margin:0}img{width:100%;border:1px solid #836843}figcaption{display:flex;justify-content:space-between;margin-bottom:14px}
@media(max-width:850px){section{grid-template-columns:1fr}}
</style><body><nav><a href="prototypen/index.html">Zum Spiel</a><a href="#vergleich">Bühne und Foliant</a><a href="#medien">Grafik</a><a href="#st">SillyTavern</a><a href="#situationen">Szenen 00–28</a></nav>
<h1>Avereth · Bildvergleich</h1>
<p>Ein Klick öffnet das Bild in Originalgröße. „Spielen“ lädt denselben Ausgangspunkt. Alle Kulissen und Figuren sind Ersatzgrafiken.</p>
<h2 id="vergleich">Ein Spielstand, zwei Lesarten</h2>''']
paths=sorted((root/'bilder').glob('*.jpg'))
def fig(name,label,scene='',design='buehne'):
    path=next(p for p in paths if p.stem==name).relative_to(root)
    caption=escape(label)
    play=f'<a href="prototypen/spielflaeche.html?szene={scene}&amp;design={design}">Spielen</a>' if scene else ''
    html.append(f'<figure><a href="{path}"><img loading="lazy" src="{path}" alt="{caption}"></a><figcaption>{caption}{play}</figcaption></figure>')
for scene,title in [('gilde','Gilde'),('goblins_r2','Vier Goblins'),('gasthaus','Handel im Gasthaus'),('jagd','Auf der Fährte'),('waechter','Gallery Warden'),('gruppe','Aus der Gruppen-Fixture · Aufstellung öffnen')]:
    html.append(f'<h3>{title}</h3><section>')
    for skin,label in [('buehne','Bühne'),('foliant','Foliant')]:
        fig(skin+'-'+scene,label,scene,skin)
    html.append('</section>')
html.append('<h2 id="medien">Die Furt · dieselbe Runde</h2><section>')
for key,label in [('stil-sprite','Pixelgrafik · volle Kulisse'),('stil-token','Spielsteine'),('stil-silhouette','Scherenschnitt'),('bild-gedimmt','Pixelgrafik · gedimmt'),('bild-aus','Pixelgrafik · ohne Kulisse')]:fig(key,label)
html.append('</section><h2 id="st">SillyTavern 1.19.1 · isolierter Test mit lokalem Modellersatz</h2><section>')
for key,label in [('inventar','Inventar vor der Eingabe'),('ort','Kampfbeginn nach Freitext'),('abgleich','Weltabgleich nach HUD-Zug'),('kampf','Kampf nach dem Abgleich'),('zurueck','Zurück in ST')]:fig('st-'+key,label)
html.append('</section><h2 id="situationen">Bedienwege 00–28</h2><p>04 friert den gebuchten Angriff für das Foto ein. 09 zeigt die Auswahl vor dem Kauf. 23–26 dienen als Vergleich mit älteren Entwürfen.</p><section>')
labels=['Einstieg','Gildenhalle','Katakombe','Zielvorschau','Flame Lance','Kampfverlauf','Flächenvorschau','Sieg','Gefallen','Mengenwahl','Textbeleg','Atlas · Reich','Atlas · Ort','Dungeon','Reise · offene Phasen','Punkteverteilung','Klassenwahl','Rast','Charakter','Inventar','Chronik','Personen','Aufträge','Absatzseiten','Moduswechsel','A+','Buch','760 Pixel','Erstellung']
for i,label in enumerate(labels):
    prefix=f'{i:02d}'
    fig(next(p.stem for p in paths if p.stem.startswith(prefix+'_')),prefix+' · '+label)
html.append('</section><a href="#">Nach oben</a></body></html>')
assert len(paths)==len(set(p for p in paths if str(p.relative_to(root)) in ''.join(html)))==51
(root/'galerie.html').write_text('\n'.join(html)+'\n')
