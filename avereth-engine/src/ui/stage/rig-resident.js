// Costumes are illustrations. Use the same key across name reveals and scene changes.
// No paper dolls in the save, no equipment inferred from a job, no campaign text in SVG.
import {paintLook} from './look.js';
import { ink, fill, pen, dot, group, brass, gold, sun } from './cast-palette.js';

export function resident(n,publicRole,dress,traits,older,stout) {
    const pick=(k,options)=>options[(n>>>k)%options.length];
    const craft=/\b(guard|warden|sentry|watchman|wache)\b/i.test(publicRole)?'watch':
        /\b(clerk|registrar|scribe|schreiber\w*|gildenmeister\w*)\b/i.test(publicRole)?'ink':
        /\b(\w*smith|smithy|schmied\w*|armou?rer|tanner|blacksmith)\b/i.test(publicRole)?'forge':
        /\b(healer|apothecary|apotheker\w*|herbalist|alchemist\w*|heiler\w*)\b/i.test(publicRole)?'leaf':
        /\b(merchant|trader|vendor|innkeeper|seller|shopkeeper|händler\w*|wirt\w*)\b/i.test(publicRole)?'trade':'road';
    const hair=/\b(bun|haarknoten)\b/i.test(traits)?'bun':/\b(braid\w*|flechtzopf)\b/i.test(traits)?'braid':
        /\b(curls?|curly|lockig\w*)\b/i.test(traits)?'curls':/\b(ponytail|pferdeschwanz)\b/i.test(traits)?'tied':
        pick(8,dress==='woman'?['bun','waves','tied','braid','short']:['short','swept','curls','tied','waves']);
    const hairColor=older?'silver':/\b(?:red|copper|ginger)[ -]hair/i.test(traits)?'copper':
        /\bblond\w*/i.test(traits)?'blond':pick(16,['ash','black','chestnut','copper','blond']);
    const cloth=pick(3,['plum','teal','pine','coal','ivory','crimson','blue']);
    return {craft,...(craft==='watch'&&!dress?{helm:true}:{}),hair,hairColor,cloth,eyes:pick(12,['green','blue','grey','brown','amber']),
        armor:pick(18,['bronze','jade','gold','iron']),beard:dress==='man'&&(older||n%3!==0),
        tone:pick(20,[0,1,2,3]),cut:stout?'broad':dress==='woman'?'fitted':'plain',
        emblem:pick(24,[0,1,2]),glasses:craft==='ink' || older&&n%2===1};
}

export function paintResident(person) {
    const look=paintLook('rogue',person);
    look.resident=person;
    look.armorForm='cloth';
    look.skin=[['#eb9f67','#ffd494','#ab5942'],['#bc704a','#edaa74','#713841'],
        ['#935039','#da8760','#562b34'],['#e89779','#ffe0b4','#a85950']][person.tone];
    return look;
}

export function features({resident:r,hairColor:h}) {
    const beard=r.beard?ink(h[0],'M-6 -11Q3 -1 15 -5L18 -2 10 8 7 6 3 10 -4 5 -9 -5Z')+
        fill(h[2],'M-5 -7Q3 1 15 -3L10 3 9 0 4 6 4 2 -2 1Z')+
        pen(h[3],'M-1 -2 2 0 M7 1 12 -1',1.25):'';
    const glasses=r.glasses?pen(brass,'M-7 -14 5 -14 M15 -14 18 -15',2)+
        '<circle cx="10" cy="-14" r="5.6" fill="#94edef33" stroke="#ffd987" stroke-width="1.5"/>'+
        pen(sun,'M7 -16 10 -18',1.2):'';
    return beard+glasses+dot(gold,-6,-7,1.9)+(r.cut==='fitted'?ink(gold,'M-6 -6 -3 -2 -6 3 -8 -2Z'):'');
}

// Every badge, strap and apron sits on a joint. The three-cut mantle is
// shortened on craftspeople to leave room for their hands at the counter.
export function residentCoat({resident:r,cloth:c,armor:a}) {
    const leather=r.craft==='forge'?['#301e27','#713d2e','#b16537','#efab61']:a;
    const apron=r.craft==='forge'||r.craft==='trade';
    const bib=apron?ink(leather[1],'M-9 -44 -4 -46 0 -35 14 -33 17 -42 21 -39 17 -10 23 25 -15 31 -21 19 -12 -13Z')+
        fill(leather[2],'M-9 -34 11 -30 11 -8 -9 -7Z M-11 0 16 -2 19 21 3 25 -10 19Z')+
        pen(leather[3],'M-7 -31 8 -29 M-11 20 7 24 18 20')+dot(gold,1,-29,1.8):
        ink(a[1],'M-17 -41 -5 -46 17 -10 12 -3 -3 -13Z')+pen(a[3],'M-11 -39 13 -9',2);
    const folio=ink('#522732','M-12 -6 7 -9 9 10 -9 13Z')+fill('#bb6640','M-7 -4 5 -6 7 7 -5 10Z')+
        pen(sun,'M-8 -3 -6 11 M-2 0 4 -1 M-2 3 3 2')+
        ink('#fff0bc','M-5 4Q-4 -14 11 -22L8 -13 5 -9 8 -10Z')+pen(brass,'M-6 7 4 -11');
    const flask=ink('#4da392','M-3 -8H4V-2Q15 6 7 12Q-1 16 -8 10Q-12 4 -3 -2Z')+
        pen(sun,'M-4 3 -5 6 M-4 -9H5',2.4)+fill('#b1eb95','M-5 7H7Q2 14 -5 7');
    const bag=ink('#593543','M-9 -3Q0 -9 11 -4L10 9 6 13 -8 10Z')+
        fill('#ba6843','M-8 -2 10 -3 9 2 0 6 -8 2Z')+dot(gold,0,5,2);
    const accent=r.emblem===0?'M-18 -38 -3 -32 15 -43':r.emblem===1?'M-16 -42 0 -31 16 -42':'M-17 -40Q-3 -27 13 -42';
    return bib+pen(c[3],accent,3)+pen(gold,accent,1)+
        group('translate(13 -1) rotate(-8)',r.craft==='ink'?folio:r.craft==='leaf'?flask:bag);
}
