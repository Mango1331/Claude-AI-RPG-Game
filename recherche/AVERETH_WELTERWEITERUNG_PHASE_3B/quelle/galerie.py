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

    from wildnis import G,geometry
    pages=['# Sieben Erkundungsblätter','Jedes Blatt ist ein **Ausschnitt**. Der Titel benennt das Thema des Ausflugs. An den Rändern können Nachbarlandschaften im selben Reich erscheinen. Schrift und Maßstab dienen der Orientierung. Ein gezeichneter Pfad ist ein Angebot für die Erzählung.']
    for id,d in G.items():
        marks,lakes,rivers,routes=geometry(d)
        k=d['k'];n=d['n'];x,y,z=d['xyz'];s=land(k)[2]
        fixed=', '.join(m[3] for m in marks if m[3] in s)
        width,height=[round(q/z*raum.GEOM['kmPerUnit']) for q in (1500,1100)]
        pages.extend(['## '+n+' · '+d['t'],f'**{BLATT[k][1]}** · rund {width} × {height} km · [Landesblatt](../AVERETH_WELTERWEITERUNG_PHASE_2/blaetter/{k}.md)',bild(id,n),
                      'Auf Ebene 2 liegen hier bereits '+fixed+'. Übernommen sind auch die Verläufe von '+', '.join(a for a,_,_ in routes)+'.',d['story'],'**Bei der Rückkehr**\n'+d['again']])
    (BASE/'05_WILDNIS.md').write_text('\n\n'.join(pages)+'\n')
    pages=['# Welche Orte wie viel Vorbereitung erhalten','Der Index geht von allen Namen der sieben Landesblätter aus. Die Einteilung ist eine redaktionelle Empfehlung für diese Studie. Jeder Eintrag bleibt in Lage und Identität fest. Ein Ausflugsblatt deckt nie automatisch die gesamte Landschaft ab.',
        '**Ausführlich** bedeutet eigene Komposition, Viertel oder Funktionsräume und mehrere dauerhafte Anknüpfungen. **Mittel** bedeutet ein eigener Überblick für einen wiederkehrenden Anlass. **Schlank** bedeutet vorerst Lage, Siedlungsart und Milieu der unten genannten Landschaft. Weitere örtliche Details wachsen bei Bedarf in der Kampagne. Ein Dorf im Relief braucht dafür keinen eigenen Stadtplan.',
        'Auch für eine **schlanke Landschaft** bleiben die im jeweiligen Landesblatt genannten Wälder, Fluren, Dungeons und Lebensräume verfügbar. Der Verzicht auf eine zusätzliche Grafik bedeutet weder Leere noch eine Erlaubnis zur Erfindung weiterer Landesorte.']
    tally=[0]*5
    for k in BLATT:
        r,c,s,w=land(k)
        pages.extend([f'## [{BLATT[k][1]}](../AVERETH_WELTERWEITERUNG_PHASE_2/blaetter/{k}.md)','| Landschaft | Ausführlich | Mittel | Schlanke Siedlungen | Eigenes Erkundungsblatt im Raum |\n|---|---|---|---|---|'])
        for row,cell in zip(r,c):
            lists=[[],[],[]]
            for n,(p,t) in s.items():
                if t not in 'KCV' or not cell.Intersects(point(p)):continue
                key=next((id for id,d in ORTE.items() if d['n']==n),None)
                if n=='Ashbridge':lists[0].append('[Ashbridge](01_HEIMKEHR.md)')
                elif key:lists[int(key in ('rookfair','palm','cord','wick','fleece'))].append(f'[{n}](karten/{key}.png)')
                else:lists[2].append(n)
            titles={'Emberback':'Red Stair','Harp Shore':'Harp Lake'}
            field=next((f'[{d["n"]}](karten/{id}.png)' for id,d in G.items() if d['n']==titles.get(row[3],row[3])),None)
            if row[3]=='Ashbridge March':field='[Ashbridge March](../AVERETH_WELTERWEITERUNG_PHASE_3/karten/umland_bild.png)'
            for i,ls in enumerate(lists):tally[i]+=len(ls)
            tally[3+int(not field)]+=1
            pages[-1]+='\n| '+' | '.join([row[3]]+[', '.join(ls) or '–' for ls in lists]+[field or 'schlank'])+' |'
    print(tally)
    assert tally==[8,5,94,8,90]
    (BASE/'06_INDEX.md').write_text('\n\n'.join(pages)+'\n')
