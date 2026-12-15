"""Lesefassung der Entwürfe mit den zugehörigen Bilddateien."""
from stadtblatt import *
def bild(id,n):
    return f'[![{n}](vorschau/{id}.png)](karten/{id}.png)\n\n[Großansicht](karten/{id}.png) · [Bearbeitbare Grafik](karten/{id}.svg)'
def gruppe(datei,titel,ids):
    pages=['# '+titel,'Forschungsentwürfe. Die Punkte in der Legende sind eine Auswahl lokaler Anker. Sie können durch Begegnungen in weiteren Höfen, Hainen und Hallen ergänzt werden. Namen am Kartenrand geben Richtungen an.']
    for id in ids:
        d=ORTE[id];k=d['k'];n=d['n']
        pages.extend(['## '+n+' · '+d['t'],f"**{BLATT[k][1]}** · {region(k,n)} · [Landesblatt](../AVERETH_WELTERWEITERUNG_PHASE_2/blaetter/{k}.md)",bild(id,n),d['story'],'**Bei der Rückkehr**\n'+d['again']])
        if id in ('glassmere','alderwatch'):pages.extend(['### '+n+' im Grundriss',bild(id+'_plan',n+' · Plan')])
    (BASE/(datei+'.md')).write_text('\n\n'.join(pages)+'\n')
if __name__=='__main__':
    gruppe('02_START','Die anderen Startstädte',['glassmere','alderwatch'])
    gruppe('03_SITZE','Fünf Formen von Herrschaft',['crownheart','asterhall','blackgate','cinder','thornheart'])
    gruppe('04_MAERKTE','Fünf Städte für die Wiederkehr',['rookfair','palm','cord','wick','fleece'])
