import {S,jewels} from './controls.js';
import {g,local,pop,cos,sin,abs,path,poly,oval,dot,line,glow,star,light,grad,brass,gem} from './ink.js';
export function flutter(x,y,a,s,t,moving=true){
    const j=jewels[S.stone];
    local(x,y,a,s);
    if(moving){light();glow(0,0,124,j[0],.28);pop()}
    const m=grad(-58,-42,32,28,...brass);
    for(const k of [-1,1]){
        local(0,0,0,k*(moving?.63+.34*sin(9*t):1),1);
        path('M1 -4 Q12 -45 66 -42 Q72 -16 47 -8 Q28 -2 6 3 Q32 -8 42 13 Q39 34 27 33 L20 50 Q6 32 2 6Z',grad(0,-38,0,37,...j),m,4);
        path('M3 0 Q33 -24 67 -42 M13 -12 Q35 -12 47 -8 M6 1 Q23 10 26 31 M9 5 Q13 20 24 24 M6 -5 Q16 -28 40 -35 M18 10L32 2',null,'#ffe09c',1.8);
        oval(30,-23,10,5,j[2],m,2,-.5);star(29,-23,6,'#ffe8ae');
        path('M1 -13 Q5 -33 17 -31',null,m,2.4);dot(17,-31,2.8,'#ffdea4');pop()
    }
    oval(0,3,5,21,m);gem(0,-5,9,j[0]);pop()
}
