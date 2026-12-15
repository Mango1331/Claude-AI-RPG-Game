"""Index der Einzelbilder einschließlich der unveränderten Altkarten."""
from rahmen import *
def write():
    doc=['# 107 Siedlungen · Bildverzeichnis','[Zur Übersicht](README.md) · [Kartentisch](Kartentisch.html) · [Ortsdaten](orte/orte.json)',
         'Das Bild öffnet die gerenderte Karte. SVG führt zur bearbeitbaren Zeichnung. Bei älteren Blättern stehen zusätzliche Dienste unter der bestehenden Nummer im Ortsbuch.']
    places=read('orte/orte.json')
    for k in BLATT:
        doc+=['## '+BLATT[k][1],f'[Ortsbuch](orte/{k}.md) · [Erkundungsübersicht](karten/wild-{k}.png) · [Landschaftsbuch](beschreibungen/{k}.md)']
        names=sorted((n for n,d in places.items() if d['land']==k),key=lambda n:('HSD'.index(places[n]['art'][0]),n))
        lines=['| Ort | Landschaft | Grundriss | Anlaufstellen | Karte |','|---|---|---|---:|---|']
        for n in names:
            d=places[n];old=d['form']=='A'
            root='../'+(ALT if n=='Ashbridge' else BASE).name+'/' if old else ''
            raw=root+'karten/'+d['karte']
            image=raw+'.png' if old else 'vorschau/'+d['karte']+'.jpg'
            lines.append(f"| **{n}** · {d['art']} | {d['landschaft']} | {d['vorlage']} | {len(d['anker'])} | [Bild]({image}) · [SVG]({raw}.svg) |")
        doc.append('\n'.join(lines))
    (ROOT3C/'GALERIE.md').write_text('\n\n'.join(doc)+'\n')
if __name__=='__main__':write()
