"""Silhouetten für Stadt und Land, um einen lokalen Fußpunkt gezeichnet."""
from basis import *
def dome(plan=False):
    if plan:return dot(0,0,38,'#b89563',INK,2)+dot(0,0,28,'#348486',INK,2)+poly(star(0,0,24,7,8),GOLD)
    a=oval(6,4,50,21,'url(#shade)')+oval(0,0,37,16,'#a67541',INK,2)
    a+=path('M-37 0V-40H37V0Q1 23 -37 0','#e3c18a',INK,2)
    for x in range(-32,33,8):a+=path(f'M{x} {f(8-x*x*.01)}v-28q4 -6 7 0v28','#234355','#946537',1.8)
    a+=oval(0,-39,40,15,GOLD,INK,2)
    a+=path('M-39 -39Q-36 -76 0 -86Q35 -76 39 -39Q0 -18 -39 -39','#23647a',INK,2)
    for i,col in enumerate(['#438e98','#9adec8','#3486a5','#244867']):
        x=-38+19*i
        a+=path(f'M0 -86 Q{x} -69 {x} {-28-x*x*.007}l19 {-((x+19)**2-x*x)*.007}Q{x+19} -69 0 -86',col,GOLD,1)
    return a+wire([(0,-87),(0,-105)],INK,2)+poly(star(0,-103,11,3,6),LIGHT,INK,1)
def crystal():
    a=oval(0,0,32,12,'url(#shade)')
    for x,y,z in [(0,0,1),(-7,2,.63),(5,7,.7)]:
        a+=tr(x,y,path('M-13 0L-17 -50 0 -77 14 -52 10 0Z','#286591',INK,2)+path('M-13 -2L-17 -50 -3 -46 0 -74 0 -6Z','#69e6cb',LIGHT,1)+path('M-17 -50L0 -77 14 -52 -3 -46Z','#bfeaec',LIGHT)+poly(star(-5,-41,12,2),LIGHT),z,x*4)
    return a
def vessel():
    return path('M-12 -21Q0 -44 13 -21L10 22Q0 41 -10 23Z','#80401f',INK,2)+wire([(0,-29),(0,26)],GOLD,2)+path('M0 -21 Q-31 -6 -20 17L0 13Z','#fff2c6',INK,1.3)+path('M2 -17Q24 -7 18 9L2 12Z','#d89649',INK)
def wheel():
    a=dot(0,0,22,'#674329',INK,2)+dot(0,0,17,'#274953',GOLD,2)
    for i in range(10):a+=tr(0,0,path('M0 0V-22h-6','none','#eab167',2.4),1,36*i)
    return a+dot(0,0,5,LIGHT,INK,2)
def basalt():
    a=oval(0,2,43,17,'url(#shade)')
    for i,x in enumerate([-18,14,-4,26]):
        h=[43,55,33,28][i]
        a+=path(f'M{x-14} 0v-{h}l13 6v{h}Z','#876663','#332430',1.4)+path(f'M{x-1} 6v-{h}l16 -6v{h}Z','#332b39','#211c22',1.4)
        a+=poly([(x-14,-h),(x,-h-6),(x+15,-h),(x-1,6-h)],'#bf8d6a',INK,1.6)
        a+=wire([(x+3,1),(x+3,8-h)],'#ff9147',1.5)
    a+=path('M-14 3V-10Q-9 -18 -5 -6V7Z','#241e27','#efac61',1)
    a+=path('M-22 -20L11 -14 5 -8 -27 -14Z','#b84e2a',GOLD,1)+path('M-26 -13V3M4 -7V5','none',INK,2)
    return a
def kiln():
    a=oval(2,0,43,17,'url(#shade)')
    for i in range(3):
        y=-12*i;r=34-6*i
        a+=oval(0,y,r,13,'#442e32','#261f2b',2)+oval(0,y-6,r,12,'#946151',INK,1.3)+oval(0,y-5,r-5,9,'#432733','#f2a04d',2)
        for x in range(-r+6,r,8):a+=wire([(x,y+3-x*x*.006),(x,y+9-x*x*.006)],'#211925',2.4)
    return a+oval(0,-29,12,5,'#ffb635',LIGHT)+dot(0,-32,45,'url(#glow)')
def nest():
    a=oval(5,2,66,23,'url(#shade)')
    for dx in [-42,-30,-16,9,24,39]:
        a+=path(f'M{dx} 5Q{-dx//3} -11 {dx//2} -64L0 -51Q{-dx//4} -7 {dx} 5','#916243',INK,2)
    a+=oval(0,-56,46,16,'#68412e',INK,2)+oval(0,-61,47,15,'#dca969',INK,2)
    for i in range(-38,40,8):
        a+=path(f'M{i} {-48-i*i*.006}q-2 23 5 31','none','#244834',1.7)
    for i in [-24,-2,21]:
        a+=oval(i,-69,17,14,'#916743',INK,2)+oval(i,-66,6,9,INK,GOLD,2)
        a+=path(f'M{i-22} -73q20 -7 25 -35q-2 22 17 36q-12 8 -42 -1','#507c43','#173b2b',2)+path(f'M{i-22} -73q20 -7 25 -35l-10 33Z','#aec459')
    return a+join(dot(i,-43,3,'#ecf993')+dot(i,-43,15,'url(#glow)') for i in (-30,0,32))
def symbol(a,plan):
    L=lambda n:landmark(0,0,n,plan)
    if a=='tower':return tower(0,0,19,66,3,plan,True)
    if a in ('dome','academy','temple','palace'):
        t=''
        if a!='dome':
            for j in [-1,1]:
                t+=tr(49*j,0,L('chapel' if a=='temple' else 'keep' if a=='palace' else 'hall'),.83)
                t+=tower(67*j,6,11,59,3,plan,True)
        return t+dome(plan)
    if a=='pier':
        return join(rect(-64,i,94,12,'#bb844b',INK,2)+join(rect(j,i,3,12,'#704729') for j in range(-61,29,8)) for i in (-26,22))+tr(-34,4,vessel(),.59,78)
    if a=='jewel':return L('hall')+tr(26,3,crystal(),.7 if not plan else .35)
    if a=='wheel':return L('hall')+tr(26,6,wheel(),1,-5)
    if a=='arena':
        t=oval(0,0,76,45,'#9b573d',INK,2)+oval(0,-9,74,43,'#f1ca94',INK,2)+oval(0,-9,54,30,'#9e7a4f',INK,2)
        for i in range(28):t+=dot(65*cos(i*pi/14),36*sin(i*pi/14)-9,4,INK,GOLD,1)
        return t
    if a=='gate':return tr(-28,0,L('keep'),.9)+tr(28,0,L('keep'),.9)+rect(-19,-46,38,53,'#242333',INK,3)+join(rect(i,-46,2,53,'#aa9474') for i in range(-17,20,7))
    if a in ('stone','vent','oath','throne'):
        if a=='stone':return basalt()
        if a=='vent':return kiln()
        return join(tr(x,0,basalt(),1+(.5 if a=='throne' else 0)+abs(x)*.006) for x in (-47,44,-4))+tr(0,11,kiln(),1.42)
    if a in ('tree','crown','pod','root'):
        if a=='crown':
            return join(tr(x,y,nest(),s) for x,y,s in [(-54,-20,1.2),(52,-20,1.2),(0,15,1.53)])+path('M-85 -51Q0 10 84 -53','none','#d2d551',4)
        if a=='root':return join(use('oak'+str(i),x,0,2.4) for x,i in [(-16,0),(24,3),(0,4)])
        return tr(0,0,nest(),.68 if a=='pod' else 1)
    if a=='tent':
        return join(tr(x,y,path('M-28 1L0 -37 31 1Q0 15 -28 1','#f4e3bf',INK,1.7)+path('M0 -37L20 4 7 5Z','#b83d25')+path('M-19 4L-4 -15 -3 7Z',INK)+wire([(0,-36),(0,-48)],INK,1.8),z) for x,y,z in [(18,-11,.86),(-22,0,.8),(6,11,1)])
    return L(a)
def kind(a):
    if a in ('guild','gate','keep','tower','palace','oath','throne','crown','toll'):return 'g'
    if a in ('academy','temple','chapel','dome','jewel','arena'):return 'm'
    if a in ('tree','root','pod','vent'):return 'w'
    if a in ('inn','ward','pier','homes','tent'):return 's'
    return 'h'
