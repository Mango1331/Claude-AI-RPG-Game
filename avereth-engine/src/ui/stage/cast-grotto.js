import { night, sun, gold, fill, ink, pen, dot, stud, group, place, glint, shard, frost, ruby } from './cast-palette.js';
const quartz=['#6554b0','#d588ff','#ffe2fc'];
const glow=(color,x,y)=>dot(color+'29',x,y,15)+dot(color+'4a',x,y,9)+dot(color,x,y,5)+dot(sun,x+1,y-1,2.4);
const eyes=art=>'<g data-joint="eyes">'+art+'</g>';

// A hexapod with two hinged mandibles, a raised thorax and faceted elytra.
function beetle(j,queen) {
    const mid=queen?'#472984':'#204e7e', light=queen?'#b862ed':'#26a9e3', palette=queen?quartz:frost;
    function leg(x,y,a,key) {
        return j(key,x,y,group(`rotate(${a})`,
            ink('#201d4a','M-6 2 -7 -12 3 -8 19 -17 29 -15 31 -4 12 3 2 7Z')+
            fill(mid,'M-3 -5 19 -13 27 -12 12 0 -3 4Z')+
            pen(light,'M4 -7 20 -14 27 -13',2.4)+
            j(key+'Tip',25,-11,ink(mid,'M-6 -3 3 -11 8 -6 15 34 14 55 18 63 9 59 7 38 -3 13Z')+
                fill(light,'M1 0 6 1 13 40 11 48 7 21Z')+
                pen(sun,'M5 1 9 17 M11 39 13 52')+shard(palette,2,7,24,.46))));
    }
    const head=j('head',35,1,
        ink('#1c1636','M-17 13 -15 -10Q0 -32 23 -15L33 -1 36 13 25 21 9 23Z')+
        fill(mid,'M-9 5Q-11 -22 14 -16L25 -10 32 6 16 -1 3 10Z')+
        fill(light,'M-5 -2Q-4 -15 11 -14L23 -9 12 -8 4 0Z')+
        j('jaw',18,12,ink(mid,'M-8 -4 5 1Q20 9 37 -9Q33 13 13 18L-6 11Z')+
            fill(light,'M-4 4 15 10 29 4 14 15 2 11Z')+pen(sun,'M3 9 14 14 25 9'))+
        ink('#281f55','M-5 8Q1 33 27 31L39 21 26 24 11 5Z')+
        pen(light,'M0 10 8 21 25 28 33 25',2.6)+
        (queen?shard(ruby,22,-9,16,1.15)+shard(frost,10,-10,-14,.78)+
            ink(gold,'M2 -9 12 -17 20 -12 30 -18 27 -6 15 -2Z'):shard(frost,21,-10,21,.58))+
        eyes(glow('#ffd43f',11,5)+glow('#ff8256',30,4)));
    const jewels=queen?[[25,-25,17,1.36],[-36,-29,-38,1.47],[-23,-35,-16,1.69],[-3,-36,3,2.14],[13,-24,24,1.47]]:
        [[-31,-24,-39,.8],[4,-34,11,.83],[-15,-30,-12,1.13]];
    const shell=j('shell',0,0,
        jewels.map(([x,y,a,k],i)=>shard(i%2?palette:frost,x,y,a,k)).join('')+
        ink('#171c44','M-53 -8Q-49 -48 -5 -45Q21 -45 38 -9L29 10 -10 22 -43 11 -50 16Z')+
        fill(mid,'M-49 -10Q-35 -52 9 -41L19 -27 30 -12 14 -13 -14 6 -39 7Z')+
        fill(light,'M-41 -19Q-20 -49 5 -40L-13 -32 -23 -9 -27 -18Z M5 -37 15 -26 18 -15 -10 1 4 -19 -9 -25Z')+
        fill(palette[2],'M-40 -22 -23 -36 -11 -37 -27 -26 -25 -21Z M4 -33 12 -24 6 -20Z')+
        pen(palette[1],'M-49 -5 -39 5 -19 6 12 -9 27 -9 M-42 -23 -26 -32 -9 -35',2.2)+
        (queen?pen(gold,'M-49 1 -34 11 -12 10 12 -3 31 -5 M-32 -11 -17 -19 -9 -30 -5 -20 11 -16 -2 -12 -15 -1Z',2.6)+
            shard(ruby,-13,-10,21,.47)+stud(-37,8)+glint(-5,-91)+glint(-38,-60):''));
    return j('body',0,0,leg(26,-2,0,'farArm')+leg(0,-2,-4,'farMid')+leg(-44,-2,27,'farHip')+
        ink(night,'M-47 -13H32L28 21 -10 29 -38 17Z')+
        pen(mid,'M-34 7 -26 22 M-21 7 -12 25 M-5 10 5 23 M12 6 22 18',6)+
        head+shell+leg(12,10,1,'arm')+leg(-21,11,7,'mid')+
        group('scale(-1 1)',leg(34,7,6,'hip')));
}

function slime(j) {
    return j('body',0,0,shard(quartz,-27,-21,-29,.83)+shard(frost,9,-40,24,1.1)+
        ink('#254068','M-65 25Q-69 14 -53 6Q-43 1 -43 -21Q-42 -55 -8 -57Q23 -58 33 -30T57 -2Q77 12 57 23Q39 31 16 24Q-7 37 -39 23Q-58 34 -65 25Z')+
        fill('#237ca2','M-58 18Q-40 5 -39 -16Q-36 -51 -8 -53Q15 -56 32 -24L31 7Q5 -10 -10 10Q-20 1 -35 15Z')+
        fill('#59dedb','M-34 -12Q-28 -49 -4 -49Q12 -49 22 -34L-4 -40 -18 -27 -14 -31Z M-59 21 -45 8 -40 16Z M37 -14 57 2 61 12 50 6Z')+
        pen('#b4fff5','M-28 -25Q-21 -48 3 -46 M-5 21Q10 19 14 13 M42 -5 49 1',3)+
        dot('#89efeb',-23,1,6)+dot(sun,-24,-1,2)+dot('#49c8dd',-37,10,3)+
        j('head',0,0,shard(quartz,-5,9,-19,.92)+glint(-12,-16)+eyes(glow('#e7ff73',22,-15)+glow('#ffe34d',35,-14))));
}
function spirit(j) {
    return j('body',0,0,
        j('cape',0,0,ink('#1c3e5b','M-47 55Q-8 54 -31 14L-41 24Q-50 1 -20 -42L-24 -60 -7 -48 12 -72Q42 -53 31 -21L47 -26Q46 -12 23 14L15 10Q1 69 -47 55Z')+
            fill('#1d8087','M-35 49Q0 41 -25 4L-37 13Q-31 -26 11 -63Q45 -33 11 1Q8 50 -35 49Z')+
            fill('#87ffcf','M-22 49Q3 34 -15 -4L13 -47 13 -15 4 -19Q17 33 -22 49Z')+
            pen('#9fe4ff','M-25 34Q-9 20 -31 -7 M23 -12Q45 -39 17 -58'))+
        j('head',2,-16,ink('#19354b','M-15 -13 5 -31 20 -10 13 4 7 3 0 11 -12 1Z')+
            eyes(glow('#8ffff4',0,-8)+glow('#80fffe',14,-8))+glint(-14,-18)));
}
export function grotto(j,type) {
    if(type==='queen'||type==='beetle')return beetle(j,type==='queen');
    if(type==='slime')return slime(j);
    if(type==='wisp')return spirit(j);
    return '';
}
