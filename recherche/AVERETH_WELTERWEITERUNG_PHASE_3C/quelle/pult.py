"""Forschungsansicht, nutzt das letzte Vergleichsarchiv unverändert."""
import gzip,base64,json
from rahmen import *
def build():
    html=(BASE/'Kartentisch.html').read_text()
    def old(name):return json.loads(html.split('const '+name+'=')[1].splitlines()[0])
    data,books,opts,stories=map(old,['data','books','groups','stories'])
    assert gzip.decompress(base64.b64decode(data['grain'])).decode()==grain
    for f in sorted((ROOT3C/'karten').glob('*.svg')):
        svg=f.read_text()
        assert svg.count(grain)==1 and f.stem not in data
        data[f.stem]=base64.b64encode(gzip.compress(svg.replace(grain,'__KORN__').encode(),mtime=0)).decode()
    zones={};towns=read('orte/orte.json')
    groups={}
    for k in BLATT:
        ruler=BLATT[k][1]
        name='Gebiete · '+ruler
        key='wild-'+k
        zones[key]={}
        for row in chunk(k):
            for part in row['teile']:
                a={t:v for t,v in part.items() if t not in ('ring','schild','zentrum')}
                zones[key][part['zeichen']]=dict(a,block=row['landschaft'],fauna=row['leitfauna'])
        books[name]=[[key,'Gelände',str(len(zones[key]))+' Teilgebiete · Fläche anklicken oder rechts auswählen.'],
            [key,'Übliche Gefahr','Autorenansicht · Die Farbe beschreibt den Regelfall im Gelände.'],
            [key,'Reiseberichte','Wissensprobe · Zwei erfundene Berichte auf öffentlicher Grundkarte.']]
        others=[]
        for n,d in towns.items():
            if d['land']!=k or d['form']=='A':continue
            books[n]=[[d['karte'],d['vorlage'],d['art']+' · '+d['landschaft']+' · '+str(len(d['anker']))+' Anlaufstellen']]
            others.append(n)
        groups[ruler]=[name]+opts[ruler]+sorted(others)
    assert set(data)=={a for book in books.values() for a,_,_ in book}|{'grain'}
    html=(ROOT3C/'quelle/pult.html').read_text()
    html=html.replace('// CUSTOM',(ROOT3C/'quelle/auswahl.js').read_text())
    for key,value in [('ARCHIV',data),('BOOKS',books),('OPTIONS',groups),('STORIES',stories),('ZONES',zones),('TOWNS',towns)]:
        html=html.replace('__'+key+'__',json.dumps(value,ensure_ascii=False,separators=(',',':')).replace('</','<\\/'))
    (ROOT3C/'Kartentisch.html').write_text(html)
    print(len(data)-1,'Grafiken ·',len(html.encode()),'Byte')
if __name__=='__main__':build()
