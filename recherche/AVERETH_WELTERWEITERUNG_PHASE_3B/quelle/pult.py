"""Setzt den eigenständigen Kartentisch mit den historischen Vergleichsbögen."""
import gzip,base64,json
from wildnis import G,ORTE,ALT,BASE,BLATT,ET,grain
from collections import defaultdict
def pack(blob):return base64.b64encode(gzip.compress(blob,mtime=0)).decode()
def build():
    files=[f for root in (BASE,ALT) for f in sorted((root/'karten').glob('*.svg'))]
    assert len(files)==len({p.stem for p in files})==33
    data={}
    for f in files:
        svg=f.read_text()
        assert svg.count(grain)==1
        data[f.stem]=pack(svg.replace(grain,'__KORN__').encode())
    data['grain']=pack(grain.encode())
    books={
    'Ashbridge':[['stadt_bild','Vogelschau','Autorenblatt · Sieben Viertel am Greywater.'],
        ['stadt_plan','Grundriss','Autorenblatt · Die Straßen und Tore erleichtern die Orientierung.'],
        ['stadt_frueh','Ankunft','Spielbeispiel · Fünf bekannte Ziele im Laternenlicht.'],
        ['stadt_spaet','Wiedersehen','Spielbeispiel · A bis C sind lokale Entdeckungen.'],
        ['heimkehr','Nach Jahren','Spielbeispiel · Eigene Werkstatt, Haus und Freunde. Nur die Ziele dieser Auswahl sind markiert.']],
    'Ashbridge · Umland':[['umland_bild','Relief','Autorenblatt · Der Crag Beck erreicht den Greywater.'],
        ['umland_plan','Alle Fährten','Autorenblatt · Lebensräume und mögliche Begegnungen.'],
        ['umland_frueh','Ankunft','Spielbeispiel · Der alte Bruch ist bekannt.'],
        ['umland_spaet','Nach der Jagd','Spielbeispiel · A und B sind Kampagnenorte.'],
        ['feldbuch','Eigene Fährten','Spielbeispiel · Zwei Beobachtungen. Die Tiere können längst weitergezogen sein.']],
    'Ashbridge · Vergleich':[['riss_kern','Vier Anker','Redaktionsvergleich · Nur die vier prägenden Orte sind gesetzt.'],
        ['riss_teil','Neun Anker','Redaktionsvergleich · Markt, Herberge und Handwerk kommen hinzu.'],
        ['stadt_plan','Sechzehn Anker','Redaktionsvergleich · Ausführlicher Entwurf für eine Startstadt.']]}
    opts=defaultdict(list);opts['Duskreach']=list(books)
    stories={}
    for id,d in [*ORTE.items(),*G.items()]:
        name=d['n'];opts[BLATT[d['k']][1]].append(name)
        view='Relief' if id in G else {'ash':'Feuerterrassen','fang':'Wipfelschau'}.get(d['k'],'Vogelschau')
        books[name]=[[id,view,BLATT[d['k']][1]+'  ·  '+d['t']+'  ·  Autorenblatt']]
        if id in ('glassmere','alderwatch'):books[name].append([id+'_plan','Grundriss','Autorenblatt · Dieselben Orte im Grundriss.'])
        stories[name]=[d['story'],d['again']]
    assert set(data)=={a for book in books.values() for a,_,_ in book}|{'grain'}
    html=(BASE/'quelle/pult.html').read_text()
    for key,value in [('ARCHIV',data),('BOOKS',books),('OPTIONS',opts),('STORIES',stories)]:
        html=html.replace('__'+key+'__',json.dumps(value,ensure_ascii=False,separators=(',',':')))
    (BASE/'Kartentisch.html').write_text(html)
    print(len(files),'Grafiken ·',len(html.encode()),'Byte')
if __name__=='__main__':build()
