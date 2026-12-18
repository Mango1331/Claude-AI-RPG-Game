// Silhouette, load transfer, release and recovery share a continuous pose.
// Boots stay anchored while cloth and hair receive the previous phase of the gust.
import {local,pop,cos,sin,path,poly,dot,line,glow,light,grad,brass,gem,feather,random,arc} from './ink.js';
const dark='#100f23',pearl='#fff6d8';
function ribbon(x,y,len,w,t,drive,c,s,drop){
    const a=[],b=[];
    for(let i=0;i<=28;i++){
        const f=i/28;
        const u=x-len*f+(1-drive)*len*.27*f*f,v=y+drop*f-(drive*87+26)*f+f*21*sin(f*8-t*3)+8*sin(f*5-t*1.6)*f;
        const h=w*(1-.82*f)*(.81+.2*cos(f*8-t*3));
        a.push(u,v-h);b.unshift(u,v+h)
    }
    poly([...a,...b],c,s,1.3);
    line(a,'#fff4c180',1.8)
}
export function mage(t,charge,release,stone,cut){
    const breathe=3*sin(t*2.7),pull=charge*(1-release),wind=charge*.32+release;
    const skin=cut?dark:'#ffdfb4',ink=cut?'#171327':dark,metal=grad(-43,-240,82,-179,...brass);
    const robe=cut?'#191529':grad(-60,-250,45,-60,'#192346','#32427b','#15182c');
    const paper=cut?'#271626':'#eaedea',cloth=cut?'#9a2c39':grad(-97,-235,-10,-110,'#ffb77a','#cd3857','#742247');
    const hair=cut?dark:grad(-80,-351,-30,-239,'#fffbee','#fbefdb','#9eb7d5','#485784');
    const hip=-18*pull+16*release,bend=11*pull+8*release;
    const dx=hip-11*pull+21*release,dy=bend+breathe;
    // Legs: two shins lead from a shifting hip into planted, distinct soles.
    for(const k of [-1,1]){
        const ankle=k>0?58:-74,knee=k>0?45+hip*.6:-23+hip*.45;
        poly([hip-20,-152+bend,hip+17,-152+bend,knee+13,-81,ankle+8,-21,ankle-11,-21,knee-15,-80],ink,ink,3);
        poly([knee-14,-84,knee+14,-94,ankle+10,-16,ankle+23,-8,ankle+26,-2,ankle-13,-2,ankle-11,-22],k>0?robe:ink,ink,3);
        line([knee-13,-77,knee+12,-86,ankle+9,-21,ankle+13,-13,ankle+25,-4],metal,3);
        line([ankle-8,-21,ankle+8,-25],metal,2);gem(knee,-80,6,stone)
    }
    local(dx,dy,0);
    // Cape is one outline plus wind-driven separate tails.
    const tip=-188-61*wind,cy=-92-56*wind+14*sin(t*2.9);
    path('M-25 -254 Q-105 -229 -125 '+(cy-19)+' Q'+(tip+15)+' '+(cy-38)+' '+tip+' '+(cy+27)+' Q'+(tip+56)+' '+cy+' -164 '+(cy+48)+' Q-92 '+(cy-7)+' -70 -42 Q-51 -107 1 -136Z',robe,metal,3);
    for(let i=0;i<5;i++){
        const len=112+i*18;
        ribbon(-12,-249,len,8+i*2,t+i*.3,wind*.71,i%2?robe:cloth,metal,217-i*24)
    }
    for(let i=0;i<7;i++)ribbon(-26,-302+i*4,145+i*9,8+i*.56,t+.2*i,wind*.69,i%2?hair:paper,'#765765',85+i*9);
    ribbon(-22,-306,239,5,t+.78,wind,cloth,metal,97);
    // Far arm counterbalances the casting hand.
    local(-19,-225,.12+release*.45);
    path('M5 -17Q-30 -32 -51 30L-108 27L-116 63L-34 74Q-12 69 11 19Z',robe,ink,3);
    line([-99,26,-100,62,-41,67,-30,62],metal,3);
    path('M-108 32L-137 25L-126 31L-142 36L-131 38L-142 43L-123 43L-110 49Z',skin,ink,2);
    pop();
    path('M-24 -261Q-55 -239 -24 -189L-29 -148L-85 -52L-40 -76L-54 -38L4 -83L44 -68L24 -158L15 -185L33 -209L22 -248Z',robe,ink,4);
    path('M-16 -227L9 -198L22 -218L10 -183L20 -151L30 -85L4 -95L-37 -65L-18 -143L-23 -185Z',paper,metal,2.4);
    path('M-25 -201L13 -187L14 -174L-25 -182 M-26 -171L17 -179L20 -162L-27 -154Z',ink,metal,2);
    path('M-25 -160Q-58 -107 -97 -127Q-63 -109 -48 -121Q-67 -71 -88 -55Q-8 -82 7 -159Z',cloth,metal,3);
    for(let i=0;i<6;i++)dot(-15+i*4,-171-i,1.75,pearl);
    gem(2,-165,10,stone);
    // Profile and fringe.
    local(0,-267,-.06-.22*pull+.12*release);
    path('M-19 4L-23 -21L-9 -44L26 -43L33 -24L31 -20L39 -12L33 -10L31 -2L25 5L9 4L6 19L-14 16Z',skin,ink,2.6);
    path('M22 -17L33 -20L26 -14Z',ink);dot(27,-16,2,stone);
    line([29,-6,32,-6],ink,1.3);
    path('M-37 12Q-57 -32 -30 -58Q5 -85 40 -46L28 -49L38 -28L24 -40Q12 -24 20 -8L6 -16Q3 -10 -12 -3Q-23 13 -25 26L-30 3L-47 20Z',hair,ink,2.7);
    path('M-34 -40Q-6 -66 26 -49 M-24 -29Q-21 -10 -31 2 M-4 -46Q-14 -27 -7 -12',null,cut?'#a4674d':'#9c7f87',1.7);
    path('M-8 -15L-42 -24Q-20 -1 -9 -6',skin,ink,2);
    line([-21,-11,-19,8],metal,2);gem(-19,12,5,stone);
    for(let i=0;i<3;i++)feather(-26,-35,3.54+i*.32,61-i*12,18,metal,ink,ink);
    path('M-32 -36L-8 -60L6 -47L18 -61L32 -43L7 -40Z',metal,ink,1.8);gem(-8,-47,8,stone);
    pop();
    // Layered scarf.
    ribbon(-13,-246,260,11,t+.5,wind,cloth,metal,38);
    ribbon(-12,-239,170,7,t+.05,wind,cloth,metal,45);
    path('M-47 -248Q-11 -270 20 -258L29 -241L6 -218Q-19 -247 -51 -238Z',cloth,ink,2);
    line([-38,-245,-4,-235,12,-239],metal,2);
    // Wrist arc and open hand; the focus actually follows the staff.
    const hx=78-44*pull+44*release,hy=-197-56*pull-29*release;
    const elbow=25-44*pull+28*release,ey=-178-23*pull-38*release;
    poly([-28,-244,elbow+12,ey-16,hx-6,hy-8,hx+3,hy+8,elbow,ey+17,-45,-218],robe,ink,3);
    poly([elbow-11,ey-11,hx-13,hy-14,hx-5,hy+12,elbow-3,ey+21],paper,metal,2.6);
    path('M-42 -233Q-13 -261 8 -221L-13 -198L-36 -207L-54 -201Z',metal,ink,3);
    gem(-24,-222,11,stone);
    local(hx,hy,.19-.56*pull+.42*release);
    poly([-5,-94,-3,151,1,170,5,151,5,-99],metal,ink,2.7);
    for(let k of [-1,1]) {
        local(0,-102,0,k,1);
        path('M0 26Q47 -2 19 -47Q67 7 0 42Z',metal,ink,2);
        feather(16,3,-.93,54,10,metal,ink,'#fff1c7');pop()
    }
    gem(0,-111,20,stone);dot(-4,-117,4,pearl);
    line([-6,80,6,74,-5,68,6,60],ink,3);
    path('M-18 -9L-4 -13L9 -9L12 3L5 9L-12 7Z',skin,ink,2);
    for(let j=0;j<3;j++)line([1,-7+j*4,10,-6+j*4],'#a66051',1.3);
    pop();pop();
    const a=.19-.56*pull+.42*release;
    return [dx+hx+111*sin(a),dy+hy-111*cos(a)]
}
function antler(t,k,c){
    const rng=random(k===1?238:919);
    function branch(x,y,a,l,d){
        const x2=x+l*cos(a),y2=y+l*sin(a),w=d*2.45;
        poly([x-w,y,x2-w*.54,y2,x2+w*.54,y2,x+w,y],d>2?'#8f6136':'#f9c071','#ffda86',1.4);
        line([x-w,y,x2-w*.54,y2],'#fff4c4',2);
        if(d>0){
            branch(x2,y2,a+.07+rng()*.52,l*.77,d-1);
            if(d>1||rng()>.45)branch(x2,y2,a-.76,l*.69,d-1)
        }else{
            gem(x2,y2+4,3.5+rng()*4,c);
            if(rng()<.34){
                const len=33+rng()*68;
                local(x2,y2,-.12*sin(t*1.9+x2));
                line([0,0,0,len],'#ffca85',1.25);
                gem(0,len,6,c);pop()
            }
        }
    }
    local(0,0,0,k,1);branch(0,0,-1.03,61,4);pop()
}
// The crown is a free study. Fine legs, divided hooves and a heavy neck
// give the hart a different stride and balance from the wolves.
function hart(t,hit,cut,metal){
    const jade='#73fff3',ivory='#fff3c9';
    const velvet=cut?'#1a1126':grad(-130,-358,99,-75,'#a5e7cc','#245162','#12263c','#22162f');
    const sway=4*sin(t*1.6)+6*hit;
    for(const k of [-1,1]){
        for(const hind of [false,true]){
            const u=hind?102:-66,v=u+24*k,hock=hind?42:0;
            const dx=16*hit;
            poly([u-16+dx,-201,u+23+dx,-192,u+6-(hind?23:0),-123,v+hock+6,-85,v+6,-19,v+6,-4,v-16,-4,v-4,-23,v+hock-8,-81,u-21-(hind?24:0),-119],k===1?velvet:dark,dark,3);
            line([u-18-(hind?22:0),-113,v+hock-6,-85,v-4,-23],k===1?ivory:'#bb8163',2);
            poly([v-5,-19,v+6,-15,v+9,0,v-5,0,v-3,-7,v-9,0,v-20,0],metal,dark,2);
            gem(v+hock,-87,6,jade);
            line([v+(hind?6:0)-8,-34,v+(hind?6:0)+10,-30],metal,5)
        }
    }
    local(17*hit,sway,-.05*hit);
    for(let i=0;i<5;i++)ribbon(123,-191,-135-i*22,16+i,t+.41*i,.35,i%2?velvet:'#d5d69c',metal,40+i*21);
    path('M-97 -122Q-118 -166 -119 -251Q-126 -314 -143 -320L-62 -323Q-59 -266 9 -222C53 -222 105 -264 144 -216Q171 -161 124 -126L88 -121C20 -167 -37 -91 -97 -122Z',velvet,dark,4);
    path('M-103 -121Q-145 -186 -132 -238Q-127 -291 -173 -289L-145 -309Q-92 -281 -97 -207Z',ivory,metal,3);
    for(let j=0;j<9;j++){
        const x=-76+j*10,y=-306+j*10;
        feather(x,y,.66+.07*sin(t+j),88-j*4,25,velvet,metal,jade)
    }
    path('M-93 -245Q-39 -115 55 -179Q139 -240 158 -168 M-87 -231Q-33 -98 58 -163Q140 -227 157 -155',null,metal,3.8);
    for(let j=0;j<9;j++){
        const x=-20+j*19,y=-175+22*cos((x-8)*.031);
        line([x,y,x,y+14],metal,1.8);gem(x,y+21,6,jade)
    }
    local(-84,-232,.13*sin(2*t)-.19*hit);
    path('M-31 -5L-1 67L39 0',null,metal,5);gem(-1,67,22,jade);
    light();glow(-1,67,70,jade,.42);pop();pop();
    local(-119,-323,.076*sin(t*1.61)+.31*hit);
    for(const k of [-1,1])antler(t,k,jade);
    path('M13 -3Q65 -64 94 -48Q77 -1 18 2Z',velvet,metal,3);
    path('M25 -3Q48 -36 84 -43Q71 -16 25 -3Z',metal);
    path('M26 -22Q-42 -52 -55 -8L-112 50Q-113 77 -77 69L-40 38Q21 39 34 -9Z',velvet,dark,3);
    path('M-48 -13L-40 6L-91 61L-111 53Z',ivory,metal,2);
    path('M-116 49Q-103 40 -90 51L-105 64L-117 58Z',dark);
    path('M-63 -15L-41 -50L20 -46L42 -19L-5 -14L-25 16L-20 -17L-48 -4Z',metal,dark,2);
    gem(-22,-29,14,jade);line([-95,64,-53,34],dark,2);
    path('M-52 -2L-15 -6L-38 10Z',dark);
    poly([-48,-1,-25,-4,-38,5],jade);dot(-39,-1,2.4,ivory);
    light();glow(-39,-2,32,jade,.68);pop();pop();pop()
}
export function creature(x,y,s,t,hit,dead,boss,cut){
    local(x,y,0,s);
    if(boss){hart(t,hit,cut,grad(-120,-220,176,-75,...brass));pop();return}
    const base=cut?dark:'#2b2b48';
    const body=cut?dark:grad(0,-186,25,-35,'#8297c6',base,'#151326');
    const edge=cut?'#eea471':'#cbdcf1',shine='#ffb172';
    const breath=4*sin(t*2.2);
    const sag=dead*61;
    for(const k of [1,-1]){
        local(0,0,0,1,1-dead*.52);
        for(const [a,d,f] of [[-56,-4,-84],[106,-46,117]]){
            const r=f+31*k;
            const q=a+hit*24;
            poly([q-21,-123,q+22,-125,q+d+11,-86,r+12,-42,r+4,-13,r+4,0,r-31,0,r-23,-11,r-8,-13,r-7,-39,q+d-17,-75],
                k===-1?body:'#16142a',dark,2);
            if(k<0)line([q-18,-114,q+d-14,-78,r-6,-41,r-8,-13,r-23,-11],edge,1.5)
        }
        pop()
    }
    local(hit*23,breath+sag,-.08*hit);
    // Tail follows the spine rather than scaling with the entire body.
    local(116,-132,.18*sin(t*3)-.44*hit);
    path('M-23 -21Q34 -36 84 14Q128 42 152 6Q150 51 115 56L135 64Q68 89 47 44L47 57Q31 14 -14 14Z',base,dark,3);
    path('M25 -18Q87 13 113 28L93 3L143 17L112 9L155 0Q122 77 25 -18Z',cut?'#421c30':edge);
    pop();
    path('M-126 -108Q-109 -184 -51 -189Q8 -164 73 -162Q155 -177 161 -96L134 -67L94 -87Q45 -83 1 -72L-19 -49Q-57 -43 -95 -81Z',body,dark,3);
    path('M-87 -174Q-72 -199 30 -163L13 -171L90 -159L108 -169L105 -162L137 -147Q14 -164 -1 -152Z',edge);
    local(-89,-149,.085*sin(t*2.8)+.31*hit+.12*dead);
    path('M-12 -26L42 -105L39 -62Q111 -12 125 -10L87 -6L125 36L89 30L98 64L69 51L42 116L23 92L4 105L-26 60L-32 64L-49 14Z',body,dark,3);
    for(let j=0;j<8;j++){
        const a=.16+j*.23;
        feather(8+j*4,-47+j*6,a,87-j*2+5*cos(t*3+j),31,cut?dark:j%2?body:base,j%2?edge:dark)
    }
    path('M-87 -8L-66 -38L-49 -47L-66 -100L-25 -54L4 -55L33 -100L31 -49L59 -6L27 -16L35 11L4 4L-27 21L-61 23L-84 16L-108 15L-119 -4Z',body,dark,3);
    path('M-107 -5L-77 -10L-66 -38L-53 -42L-24 -19L-60 2L-64 12L-96 12Z',cut?'#382534':edge);
    path('M-118 -3L-91 -6L-101 10L-113 8Z M-74 -23L-25 -33L-49 -12Z',dark);
    poly([-66,-22,-42,-26,-55,-17],shine);dot(-54,-22,2.8,pearl);
    line([-102,13,-59,5,-41,2],dark,3);
    poly([-83,11,-69,20,-68,9],pearl);
    poly([4,-54,27,-88,18,-54],'#a96876');
    light();glow(-55,-22,26,shine,.49);pop();pop();pop();pop()
}
