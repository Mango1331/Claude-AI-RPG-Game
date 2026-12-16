import { features } from './rig-resident.js';
import { ink, fill, pen, dot, night, sun, gold } from './cast-palette.js';
import { hairstyle } from './rig-hair.js';

// The lid stays visible when the eye closes. Its highlights and iris travel
// together as a single joint on the same painted profile in all three roles.
function eye([d,m,b,h]) {
    const iris=fill('#fffae5','M3 -15Q7 -19 15 -16L13 -12Q9 -9 3 -15Z')+
        dot(d,10.5,-14.1,3.35)+dot(m,10.5,-14,2.95)+dot(b,10.5,-13.6,2.54)+
        dot(d,11.5,-14.5,1.57)+dot(h,9.3,-15.4,1)+dot('#fff',12.1,-13,.48)+
        pen('#6d342e','M7 -11.3Q10 -10.2 12.5 -11.3',.95);
    return '<g data-joint="eyes">'+iris+'</g>'+pen(night,'M2 -16 6 -17 14 -16.7',1.45);
}

function profile(look,type) {
    const [skin,light,dark]=look.skin||['#eb9f67','#ffd494','#ab5942'];
    const ear=ink(dark,'M-4 -14Q-12 -19 -10 -10Q-8 -5 -4 -6L-1 -9Z')+
        fill(skin,'M-8 -13 -4 -11 -7 -12 -6 -9 -4 -8 -8 -9Z');
    const brow=type==='warrior'?'M2 -21 8 -20 14 -18 12 -17.8 6 -18.7Z':'M1 -20 7 -21 15 -18 12 -18.2 6 -19.4Z';
    return ink(dark,'M-14 -20Q-11 -37 11 -31L17 -24 16 -17 21 -11 17 -9 15 -3 10 0 4 -1 -4 5 -14 2Z')+
        fill(skin,'M-5 -24 12 -27 16 -22 15 -16 20 -11 16 -10 14 -4 10 -2 5 -3 0 -7 -6 -11Z')+
        fill(light,'M6 -27 14 -25 16 -20 13 -19 7 -21 2 -20Z M3 -14 10 -10 7 -8 3 -9Z M13 -12 16 -15 20 -11 16 -11Z M9 -5H15L11 -3Z')+
        pen('#cb6a50','M1 -11 4 -8 M7 -8 11 -9',1.4)+pen('#612f35','M9 -6.5 12 -6.2 15 -7',1.3)+
        fill(look.hairColor[0],brow)+eye(look.eyes)+ear;
}

function insignia(type,a) {
    if(type==='warrior')return ink(a[1],'M-19 -15 -10 -11 -7 -17 -3 -12 -8 -7 -14 -9Z')+
        fill(a[3],'M-16 -13 -10 -10 -8 -14 -7 -10 -11 -9Z')+
        dot(gold,-7,-12,1.65);
    if(type==='rogue')return dot(night,-5,-7,2.6)+dot(gold,-5,-7,1.65)+dot(sun,-4.6,-7.7,.67);
    return ink(gold,'M-7 -8 -3 -8 -3 -5 -5 1 -8 -4Z')+fill('#61e9e9','M-6 -6 -4 -6 -5 -1Z');
}

function ribbon(j,c) {
    return j('plume',-12,-12,ink(c[0],'M0 -2Q-10 -7 -25 -4L-43 -8 -35 1 -42 4Q-24 0 -12 7L-27 4 -39 13Q-26 7 -14 11L-3 5Z')+
        fill(c[2],'M-2 0 -15 -3 -29 -3 -39 -6 -33 0Q-16 -2 -12 4Z M-6 4 -15 6 -25 6 -18 9 -10 8Z')+
        pen(c[3],'M-27 -2 -18 -2 -9 0',1.6));
}

export function heroHead(type,j,look) {
    const hair=hairstyle(j,look);
    const ribbons=type==='warrior'?ribbon(j,look.cloth):'';
    return ribbons+hair.back+profile(look,type)+hair.front+(look.resident?features(look):insignia(type,look.armor));
}

export function foldedHood(c,a) {
    return ink(c[0],'M-27 -45 -33 -59 -23 -65 -12 -59 -3 -54 14 -57 24 -61 19 -46 8 -38 -11 -41Z')+
        fill(c[1],'M-30 -58 -22 -62 -9 -55 -13 -51 -22 -51 -13 -47 1 -46 -6 -42 -20 -45Z')+
        fill(c[2],'M-29 -59 -22 -61 -13 -56 -21 -56Z M-1 -51 21 -58 17 -51 8 -44 -3 -44Z')+
        pen(c[3],'M-28 -56 -22 -53 -17 -54 M6 -51 17 -55')+
        pen(gold,'M-24 -47 -12 -43 4 -42',1.1)+
        ink(a[2],'M8 -49 13 -47 10 -40 5 -41Z')+fill(a[3],'M8 -47 12 -46 7 -43Z');
}

// Metal trim remains visible on light clothing. The class-specific clasps
// are decorative, unaffected by the presence of equipment or weapon art.
export function fastener(type,a) {
    if(type==='mage')return ink(a[1],'M-13 -45 1 -42 7 -47 14 -43 21 -49 17 -38 7 -31 -5 -37Z')+
        fill(a[2],'M-10 -43 4 -39 7 -33 -4 -38Z M11 -40 19 -46 15 -39 10 -35Z')+
        pen(a[3],'M-7 -41 2 -38 M12 -39 17 -43',1.4);
    if(type==='rogue')return ink('#583537','M-12 -45 -3 -46 21 -17 15 -14Z')+
        pen('#e4aa71','M-7 -42 1 -34 M10 -24 16 -18',1.1)+
        ink(a[2],'M-2 -31 8 -38 14 -31 3 -23Z')+
        fill(a[0],'M1 -31 7 -35 10 -31 4 -27Z')+pen(a[3],'M1 -31 8 -36 11 -32')+
        dot(gold,6,-31,1.8);
    return '';
}
