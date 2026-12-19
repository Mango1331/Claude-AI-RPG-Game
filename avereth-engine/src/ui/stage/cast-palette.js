// Avereth's cut-paper troupe. Each stroke is local to one pivot.
// No user text or campaign identifiers are inserted into the SVG.
export const night='#181422',sun='#fff5cb',brass='#d3893f',gold='#ffd578',bone='#ead5ae',steel='#9aa9b5';
export const fill=(color,d)=>`<path fill="${color}" d="${d}"/>`;
export const ink=(color,d)=>`<path fill="${color}" stroke="${night}" stroke-width="2" d="${d}"/>`;
export const pen=(color,d,width=1.6)=>`<path fill="none" stroke="${color}" stroke-width="${width}" d="${d}"/>`;
export const dot=(color,x,y,r)=>`<circle fill="${color}" cx="${x}" cy="${y}" r="${r}"/>`;
export const group=(xy,art)=>`<g transform="${xy}">${art}</g>`;
export const place=(x,y,art)=>group(`translate(${x} ${y})`,art);
export const stud=(x,y)=>dot(night,x,y,3)+dot(brass,x,y,2.4)+dot(sun,x-.4,y-.6,1.3);
export const glint=(x,y)=>place(x,y,fill('#fff','M-5 0 -1 -1 0 -7 1 -1 5 0 1 1 0 7 -1 1Z'));
export const shard=(c,x,y,a=0,k=1)=>group(`translate(${x} ${y}) rotate(${a}) scale(${k})`,
    ink(c[0],'M0 5 -9 -6 -6 -23 2 -36 9 -20 9 -4Z')+
    fill(c[1],'M0 2 -7 -8 -6 -22 2 -33 0 -19Z M3 -19 8 -20 7 -7 3 -14Z')+
    fill(c[2],'M2 -34 -1 -18 6 -21Z M-5 -21 -2 -17 -3 -5 -7 -10Z')+
    pen(sun,'M-6 -21 -1 -17 6 -20M-2 -18 1 -30',1.3));
export const frost=['#256495','#3fd1ff','#bbf5ff'],jade=['#266749','#6bffa6','#cdffab'],ruby=['#8a2555','#e75367','#ffb153'];
const haft=(h,t=17)=>ink('#824533',`M-3 ${t}V${-h}H3V${t}l-3 6Z`)+pen('#f8ba69',`M1 ${t}V${-h}`)+
    pen(gold,`M-3 ${t-4}h6M-3 ${t-1}h6M-3 ${10-h}h6`);
export const shaft=pen(night,'M0 0H76',3.3)+pen(gold,'M0 0H76',1.8)+
                ink(steel,'M72 -4 85 0 72 4 74 0Z')+fill(sun,'M74 -3 84 0H75Z M1 0 -4 -4 6 -4 12 0 6 4 -4 4Z');
export const quiver=group('translate(-36 -41) rotate(-23)',
    pen(night,'M-7 12V-25M0 10V-32M7 12V-28',3.4)+pen(gold,'M-7 12V-25M0 10V-32M7 12V-28')+
    fill(sun,'M-7 -16 -11 -23 -10 -28 -7 -25 -4 -28 -4 -22Z M0 -22 -3 -28 -3 -35 0 -32 3 -35 3 -29Z M7 -17 4 -24 4 -31 7 -28 10 -31 11 -24Z')+
    ink('#703734','M-12 -7H12L9 49Q0 57 -9 49Z')+fill('#af5b33','M5 -4H10L7 43 2 47Z')+
    pen(gold,'M-11 -5H11M-11 0H11 M-9 44H9 M-10 7 0 17 10 7',2)+stud(0,22));

export function propArt(type) {
    switch(type){
        case 'spear':return haft(59,63)+ink(steel,'M-4 -54 -9 -66 1 -99 8 -65 4 -54Z')+
            fill(sun,'M1 -94 5 -64 1 -57Z')+pen('#44445b','M-5 -65 0 -71 -1 -57')+
            ink('#b03336','M-5 -58H4V-51L-10 -47 -17 -32 -12 -51Z')+pen(gold,'M-4 -53H4');
        case 'axe':return haft(63,21)+ink('#515168','M-9 -60 8 -62 24 -71Q35 -50 24 -31L7 -48 -9 -49Z')+
            fill(steel,'M-7 -59 9 -60 23 -68 17 -54 24 -36 9 -53 -7 -55Z')+
            fill(sun,'M24 -68Q32 -51 24 -34L20 -40Q26 -50 21 -62Z')+stud(0,-55)+pen(brass,'M7 -56 16 -59 12 -52');
        case 'club':return haft(40)+ink('#86422d','M-5 -19 -15 -63 -10 -73 9 -71 15 -65 6 -19Z')+
            fill('#d88043','M0 -70 9 -67 4 -25Z')+pen(steel,'M-12 -60 13 -59 M-8 -36 8 -38',4)+stud(-4,-60)+stud(6,-59);
        // Closed travel binding, bottom edge at the palm. The ribbon and
        // enamel seal belong to the volume, never to a second focus.
        case 'bound':return ink('#321f35','M-14 -36H12L16 -32V0H-14Z')+
            fill(bone,'M-10 -34H12L14 -31H-10Z')+
            ink('#67334a','M-13 -31H14V0H-13Z')+
            fill('#442136','M-13 -31H-8V0H-13Z')+
            pen(gold,'M-10 -29H12V-2H-10Z M-13 -24H-8 M-13 -8H-8 M-6 -16L1 -26 9 -16 1 -6Z',1.25)+
            fill('#7ef8ee','M-2 -16L1 -22 5 -16 1 -11Z')+dot(sun,1,-17,1.4)+
            place(-7,-1,'<g data-joint="ribbon">'+fill('#da4143','M-2 0V12L0 9 2 12V0Z')+'</g>');
        case 'book':return ink('#3e2542','M-22 -35 0 -30 22 -35 22 -5 0 2 -22 -5Z')+
            fill('#fff2ce','M-20 -37Q-8 -37 0 -31Q8 -37 20 -37V-9Q9 -10 0 -4Q-9 -10 -20 -9Z')+
            pen('#88474b','M0 -4V-31M-17 -30L-4 -26 M-17 -25 -4 -21 M-17 -20 -8 -17 M-17 -15 -9 -13M5 -14 11 -27 17 -17 5 -19 14 -14')+
            pen(gold,'M-21 -6 0 0 21 -6',2)+place(-10,-9,'<g data-joint="ribbon">'+fill('#dd3c45','M-3 -1V17L0 14 3 17V0Z')+'</g>')+
            place(0,-45,'<g data-joint="crystal">'+dot('#75fdea33',0,0,13)+pen('#94fff5','M0 -10 6 0 0 10 -6 0Z')+glint(0,0)+'</g>');
        case 'staff':case 'focus':return haft(56,type==='focus'?24:75)+
            ink(brass,'M-5 -44 -5 -53 -14 -68 -10 -79 -8 -66 1 -58 10 -68 9 -80 16 -68 5 -51 4 -44Z')+
            pen(gold,'M-11 -69 -5 -57 0 -55 10 -60 14 -69M-5 -49H5')+
            place(0,-73,'<g data-joint="crystal">'+dot('#a3ffe928',0,0,20)+
                shard(type==='focus'?jade:frost,0,9,0,.68)+glint(-5,-5)+'</g>');
        case 'knife':case 'sword':return haft(14)+group(type==='knife'?'scale(.85 .51)':'scale(1)',
            ink(steel,'M-6 -17V-73L4 -87 7 -71 6 -17Z')+fill(sun,'M3 -84 5 -73 4 -20 -1 -20Z')+
            pen('#49435b','M-2 -69 -2 -25'))+ink(brass,'M-14 -17 -5 -13 12 -17 10 -10 -11 -9Z')+
            pen(gold,'M-11 -15 -5 -12 10 -15')+stud(0,-12);
        case 'bow':return ink('#78392c','M-12 -57 -6 -54Q13 -34 7 -6V6Q13 34 -6 54L-12 57 -7 48Q4 31 0 6V-6Q4 -31 -7 -48Z')+
            fill('#d68c4e','M-7 -51Q10 -32 5 -10L2 -12Q6 -28 -7 -51M-7 51Q10 32 5 10L2 12Q6 28 -7 51')+
            pen(gold,'M-7 -52Q6 -30 4 -17 M-7 52Q6 30 4 17 M-1 -9H8M-1 9H8 M-8 -50 -3 -52 M-8 50 -3 52')+place(-8,0,'<g data-joint="bowstring" transform="scale(.02 1)">'+
                '<path d="M0 -53 -72 0 0 53" fill="none" stroke="#fff5cb" stroke-width="1.2" vector-effect="non-scaling-stroke"/></g>'+
                '<g data-joint="arrow" opacity="0">'+shaft+'</g>');
        default:return '';
    }
}
