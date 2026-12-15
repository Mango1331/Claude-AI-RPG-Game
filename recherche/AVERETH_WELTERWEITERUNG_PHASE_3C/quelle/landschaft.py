"""Sieben Erkundungsübersichten. Sämtliche Fluren tragen eine wählbare Pfadgeometrie."""
from fluren import *
import zeichnen as z
def frame(b,k,tag):
    b.body[-2]=(b.body[-2].replace('DUSKREACH',BLATT[k][1].upper()).replace('ASCHBRÜCKENMARK     /     UMLAND',tag.upper()))
def draw_land(k):
    rows=chunk(k);landesblatt=z.Sheet(k,False)
    x,X,y,Y=LAND[k].GetEnvelope()
    scale=min(1440/(X-x),1016/(Y-y))
    tx,ty=750-(X+x)*scale/2,537-(Y+y)*scale/2
    def pos(p):return (tx+p[0]*scale,ty+p[1]*scale)
    def group(a):return g(a,f'transform="translate({tx} {ty}) scale({scale})"')
    b=Page('wild-'+k,'umland','bild')
    b.defs=landesblatt.defs+('<clipPath id="crop">'+rect(0,0,1500,1100,'white')+'</clipPath>')+grad('frame',[(DARK,1),('#102329',1),('#203c3c',1)])
    landesblatt.dx,landesblatt.dy,landesblatt.s=tx,ty,scale
    landesblatt.mw=1500;landesblatt.mh=1100
    base,geo,_=landesblatt.land_art()
    # Die Übersicht verwendet einen engeren Ausschnitt als das Landesblatt.
    base=base.replace(landesblatt.transform,f'translate({tx},{ty}) scale({scale})')
    b.layer('Land und Küste',rect(0,0,1500,1100,'url(#tief)')+base+group(geo))
    water,_=landesblatt.network()
    b.layer('Gewässer und Landeswege',group(water))
    ink='';tags='';risk='';lim='';areas='';used=[];labels=[]
    for row,cell in zip(rows,landesblatt.cells):
        no=row['nr'];n=row['landschaft']
        lim+=path(z.boundary(cell),'none','#403127',1.45/scale)
        for part in row['teile']:
            key=part['zeichen'];name=part['name'];level=part['gefahr']
            lineD=z.patha(part['ring'])+'Z'
            areas+=path(lineD,'#ffe7b0','#473924',1.05/scale,f'fill-opacity=".03" stroke-dasharray="2 2" id="f{key}" data-zone="{key}"')
            risk+=path(lineD,COLOR4[level],'none',0,fade(.61))
            sx,sy=pos(part['schild'])
            tags+=g(tr(sx,sy,rect(-20,-11,40,22,DARK,LIGHT,1.8,'rx="9"')+text(0,5,key,16,LIGHT,700)),f'data-mark="{key}"')
            used.append((sx,sy,25,15))
            labels.append((sx,sy,name,key,level,polygon(part['ring'])))
    b.layer('Teilgebiete',group(areas))
    b.layer('Landschaftsgrenzen',group(lim))
    b.layer('Gefahr · Autorenvergleich',g(group(risk),'id="tint" style="display:none"'))
    pins=''
    for name,(p,t) in landesblatt.sites.items():
        if t not in 'KCV':continue
        X0,Y0=pos(p)
        if any(abs(X0-i)<w+9 and abs(Y0-j)<h+9 for i,j,w,h in used):continue
        used.append((X0,Y0,10,10));pins+=z.use(landesblatt.own if t=='K' else z.ICON[t],X0,Y0,.55 if t=='K' else .78)
    b.layer('Siedlungen zur Orientierung',pins)
    ranks=''
    for sx,sy,name,key,level,area in labels:
        w=z.width(name,16,True,False,.1)/2+4
        for offset in [27,-27]:
            yy=sy+offset
            if not area.Contains(point(((sx-tx)/scale,(yy-ty)/scale))):continue
            if yy<15 or yy>1050 or sx-w<12 or sx+w>1488:continue
            if any(abs(sx-i)<ww+w and abs(yy-j)<h+11 for i,j,ww,h in used):continue
            used.append((sx,yy,w,10))
            ink+=text(sx,yy+5,name,16,DARK,700,sp=.1,halo=LIGHT,hw=3.6)
            break
        ranks+=tr(sx+23,sy-13,dot(0,0,11,COLOR4[level],LIGHT,1.6)+sans(0,5,str(level),15,LIGHT))
    b.layer('Schrift und Kennung',g(ink,'id="flurnamen"')+tags+g(ranks,'id="degrees" style="display:none"'))
    unit=scale*100/KM
    a=rect(35,1041,unit+30,41,DARK,GOLD,1,'rx="4"')+rect(50,1066,unit,7,LIGHT)+rect(50,1066,unit/2,7,GOLD)+sans(50+unit/2,1060,'100 km',14)
    b.layer('Maßstab und Norden',a+tr(90,109,rose(0,0),.8))
    e=[(str(r['nr']).zfill(2),r['landschaft'],str(len(r['teile']))+' Teilgebiete','s') for r in rows]
    count=len(labels);title=BLATT[k][1]
    sub=str(count)+' Teilgebiete'
    foot=['Landschaft und Teilgebiet','Zahl für Landschaft · Buchstabe für Teil','Durchgezogen  ·  Landschaft       Gestrichelt  ·  Teilgebiet       Bänder  ·  Landeswege']
    b.edge(e,title,sub,'Gelände',foot)
    frame(b,k,'Erkundung     /     Nord oben')
    save_svg('karten/wild-'+k+'.svg',b,title+' · Fluren')
    print(k,count,'Namen',ink.count('<text'))
if __name__=='__main__':
    for k in sys.argv[1:] or BLATT:draw_land(k)
