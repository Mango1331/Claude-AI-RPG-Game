"""Anlaufstellen und Straßenanschlüsse der 107 Siedlungen, nur redaktionell."""
from rahmen import *
DUTY={
'g':('Gilde','Halle der Abenteurergilde','guild','Adventurers’ Guild'),
'f':('Schmiede','Schmiede und Beschläge','forge','Anvil'),
'x':('Ausrüstung','Ausrüstung und Reisezeug','hall','Strap'),
'a':('Alchemie','Alchemie und Salben','ward','Vial'),
'b':('Ankauf','Ankauf örtlicher Rohstoffe','vats','Scale'),
'm':('Markt','Markt für Waren der Region','market','Market'),
'v':('Versorgung','Vorräte für den Aufbruch','homes','Basket'),
't':('Unterkunft','Gasthaus und Nachtlager','inn','Rest'),
'h':('Heilung','Heilkundige und Pflege','ward','Hands'),
'k':('Magie','Arkanes Handwerk','jewel','Focus'),
'l':('Lehre','Lehrhof und Unterricht','academy','School'),
'p':('Kult','Andacht und Gedenken','chapel','Vigil'),
's':('Lager','Lagerung und Fracht','hall','Store')}
CULT={
'vale':('Apple Amber Gold Green Seven Crown Grey Low Oak Wren Fair Old Red Thorn White King’s Black Bright',{'x':'Lederzeug und Reitbedarf','t':'Schenke und Kammern','m':'Vieh, Tuch und Vorräte','b':'Ankauf von Häuten und Wachs'}),
'cael':('Blue Mirror Dawn Clear Pale Twilit Bright Third Silver Still Last Star Glass Deep Ink East Narrow Crystal',{'x':'Reisemäntel und Fassungen','t':'Herberge mit Leseraum','l':'Offene Lehrstube','b':'Ankauf von Fasern und Erz','k':'Kristalle und Stabkunst'}),
'dusk':('Red Worn Black Last Iron Timber Moss Nine Grey Mist First Rope Horn Stout Stag Wolf Green Coal',{'t':'Schankhaus der Träger','b':'Ankauf von Jagdgut','x':'Rüstung und Tragriemen','v':'Salz und Trockenfleisch'}),
'ash':('Warm Copper Ash Iron Cinder Deep High Heat Low Red Cold First Coil Split Orange Amber Upper Flint',{'t':'Gastmulden an der Glut','f':'Glutformer und Reparatur','m':'Tauschterrassen','h':'Kühlung und Panzerpflege','x':'Größenanpassung und Gurte','b':'Tausch von Erz und Häuten','v':'Geteilte Kochplatten','s':'Frachtschächte','k':'Glas und Hitzekunst','l':'Schule der Luftströme'}),
'fang':('Green Seed High Nut Wind Root Thorn Moss Bright Soft Rain Dawn Moon Long Honey Reed Sun Night',{'t':'Gastnester und Schlafäste','b':'Tausch von Fellen und Harz','v':'Geteilte Ernte','x':'Seile und Rindenzeug','m':'Tausch auf Trageästen','h':'Pflegenester der Linien','p':'Wurzeln der Ahnen','s':'Trockenkörbe im Geäst','l':'Lehre der Wurzelstimmen','a':'Pflanzensäfte und Salben'}),
'nord':('Long Ice Blue Dark Last Snow Grey Pine Wolf Pale Red Warm Fur Whale Still First Cold Nine',{'x':'Seile und Kälteschutz','v':'Talg und Trockenfisch','t':'Geteilte Ofenbank','b':'Ankauf von Talg und Harz'}),
'sued':('White Bale Shell Foam Wool Dry Fair Long Sea Bright Green Wind Warm Sand Fleece Golden Third Salt',{'t':'Herberge der Fuhrleute','b':'Ankauf von Fasern und Salz','s':'Trockene Lagerplätze','x':'Regenzeug und Lastnetze'})}
SHAPE={'L':'Längszeile','H':'Geteilter Hof','P':'Platzring'}
def readrows(n):
    rows=[row.split('|') for row in (ROOT3C/'quelle'/n).read_text().splitlines() if row and row[0]!='#']
    assert len(rows)==len(set(r[0] for r in rows))
    return {r[0]:r[1:] for r in rows}
def roads(name,sites,ways):
    P=sites[name][0];res=[]
    for typ,route,chain in ways:
        if name not in chain:continue
        pos=positions(chain,sites);j=chain.index(name)
        for ii,step in [(j-1,-1),(j+1,1)]:
            if ii<0 or ii==len(chain):continue
            i=ii
            while ',' in chain[i]:i+=step
            u,v=pos[ii]
            res.append(dict(ziel=chain[i],weg=route,art=typ,winkel=round(degrees(atan2(v-P[1],u-P[0])),2)))
    return res
def locations():
    specs=readrows('haeuser.txt');extra=readrows('ergaenzung.txt')
    assert set(extra)=={d['n'] for d in ORTE.values()}|{'Ashbridge'}
    signs=readrows('schilder.txt')
    out={};existing={v['n']:key for key,v in ORTE.items()}
    for k in BLATT:
        r,c,sites,ways=land(k);pool,profile=CULT[k]
        seen=set()
        for n,(p,t) in sites.items():
            if t not in 'KCV':continue
            z=next(i for i,v in enumerate(c) if v.Contains(point(p)))
            _,biome,_,reg,animals,custom=r[z]
            lineinfo=dict(name=n,land=k,art={'V':'Dorf','K':'Herrschaftssitz','C':'Stadt'}[t],lage=p,
                          landschaft=reg,biom=biome,umfeld=custom.split('.')[0]+'.',wege=roads(n,sites,ways))
            stops=[]
            if n in specs:
                tag,unique,reason,motif=specs.pop(n);form,acts=tag.split()
                custom_signs=signs.pop(n) if t=='C' else []
                assert t=='V' or len(custom_signs)==len(acts)
                stops.append(['1',unique,reason,motif,'Ortsprofil'])
                for i,key in enumerate(acts,2):
                    duty,detail,m,noun=DUTY[key]
                    if k=='ash':m={'f':'vent','t':'stone','k':'jewel','m':'oath','h':'stone','l':'oath','v':'vent'}.get(key,'stone')
                    if k=='fang':m={'t':'tree','l':'tree','p':'root','h':'tree','m':'tree'}.get(key,'pod')
                    if k=='nord' and key in 'vs':m='tent'
                    if k=='sued' and key in 'xv':m='tent'
                    names=pool.split();start=seed(n+key)%len(names)
                    name=next(word+' '+noun for word in names[start:]+names[:start] if word+' '+noun not in seen)
                    if custom_signs:
                        name=custom_signs[i-2]
                        assert (name=='*')==(key=='g')
                    seen.add(name)
                    stops.append([str(i),noun if key=='g' else name,profile.get(key,detail),m,duty])
                assert len(set(acts))==len(acts)
                lineinfo.update(form=form,karte=code(n),vorlage=SHAPE[form])
            else:
                if n=='Ashbridge':
                    sources=[(nm,detail,art) for num,nm,detail,_,x,y,art,status in stadt.PLACES if status not in ('extra','secret')]
                    indices=[num for num,nm,detail,_,x,y,art,status in stadt.PLACES if status not in ('extra','secret')]
                else:
                    sources=[(nm,detail,art) for x,y,art,nm,detail in ORTE[existing[n]]['marks']]
                    indices=list(map(str,range(1,len(sources)+1)))
                lineinfo.update(form='A',karte=existing.get(n,'stadt_bild'),vorlage='Eigenes Blatt')
                for i,(name,detail,m) in zip(indices,sources):stops.append([i,name,detail,m,'Bestand 3/3B'])
                for item in extra.pop(n):
                    ix,rest=item.split(' ',1)
                    i=ix[:-1];duty=DUTY[ix[-1]][0]
                    name,detail=rest.split(' / ')
                    assert i in indices
                    stops.append([i,name,detail,'bei',duty])
            assert len(stops)>=2 and lineinfo['wege']
            assert len({q[1] for q in stops})==len(stops)
            if k in ('fang','ash'):assert not any(q[3]=='guild' for q in stops)
            out[n]={**lineinfo,'anker':stops}
    assert not signs and not specs and not extra and len(out)==107
    return out
def book():
    allplaces=locations()
    dump('orte/orte.json',allplaces)
    for k in BLATT:
        doc=['# '+BLATT[k][1]+' · Feste Anlaufstellen','Autorenentwurf. Die Bildnummer weist zum jeweiligen Bauverband. Mehrere Dienste können eine Nummer teilen. Die tatsächliche Existenz eines Angebots, Wissen, Preise und Handel werden hier nicht festgelegt.']
        for n,d in allplaces.items():
            if d['land']!=k:continue
            base='../karten/' if d['form']!='A' else '../../'+(ALT if n=='Ashbridge' else BASE).name+'/karten/'
            url=base+d['karte']+'.svg'
            doc+=['## '+n,f"{d['art']} · {d['landschaft']} · [{d['vorlage']}]({url})",d['umfeld']+' Fernrichtungen über '+', '.join(a['weg']+' nach '+a['ziel'] for a in d['wege'])+'.']
            lines=['| Bild | Anlaufstelle | Zweck | Einordnung |','|---|---|---|---|']
            for i,name,detail,m,tag in d['anker']:
                lines.append(f'| {i} | {name} | {detail} | '+('Ergänzung · ' if m=='bei' else '')+tag+' |')
            doc.append('\n'.join(lines))
        (ROOT3C/'orte'/(k+'.md')).write_text('\n\n'.join(doc)+'\n')
    print(Counter(d['art'] for d in allplaces.values()),Counter(d['form'] for d in allplaces.values()),sum(len(d['anker']) for d in allplaces.values()))
if __name__=='__main__':book()
