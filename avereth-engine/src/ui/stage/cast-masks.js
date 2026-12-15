import { night, sun, bone, brass, gold, steel, fill, ink, pen, dot, stud, group, shard, jade, ruby, frost } from './cast-palette.js';

const gaze=(c,art)=>'<g data-joint="eyes">'+art.map(([x,y,r])=>
    dot(c+'45',x,y,r*2)+dot(c,x,y,r)+dot(sun,x+.5,y-.4,r*.5)).join('')+'</g>';

// A profile with a second eye, ear and tusk peeking over the bridge of the nose.
// A separate jaw is available for roars and impact reactions.
export function goblinFace(j,type,[d,m,h,light]) {
    const great=type==='chief'||type==='brute'||type==='ogre', shaman=type==='shaman';
    const crest=type==='ogre'?
        ink('#3d3141','M-19 -9 -27 -14 -31 -29 -16 -22 -12 -36 -19 -44 0 -41 11 -31 -10 -21Z')+
        ink('#ba9676','M-17 -23Q-29 -22 -31 -49L-8 -31Z M13 -26 27 -47 23 -24Z')+
        fill(sun,'M-27 -43 -21 -26 -15 -31Z M25 -41 21 -27 17 -31Z')+
        pen('#967766','M-27 -35 -21 -38M-22 -28 -15 -33',2):type==='chief'?
        ink('#9b3b26','M-18 -29 -27 -50 -16 -45 -12 -38 -8 -55 0 -49 6 -40 13 -56 21 -34 26 -41 22 -26Z')+
        fill(brass,'M-23 -46 -12 -32 -8 -52 -3 -46 1 -34 13 -52 19 -33 7 -30Z')+
        pen(gold,'M-24 -46 -14 -38 M-7 -50 0 -36 M14 -50 18 -38')+shard(ruby,8,-33,8,.56):
        shaman?
            [-1,1].map(s=>group(`scale(${s} 1)`,
                ink('#6c463c','M8 -29Q30 -41 29 -56L33 -44 43 -53 39 -42 25 -31 36 -33 13 -25Z')+
                pen(bone,'M12 -29 30 -39 31 -48M29 -38 39 -46')+
                pen(gold,'M24 -33 27 -21')+dot('#78ff99',27,-20,2.4))).join('')+
            shard(jade,4,-33,0,.65):
        type==='warband'?
            ink('#4a4141','M-24 -18 -21 -34Q0 -53 19 -33L23 -25 6 -29 -12 -17Z')+
            fill(steel,'M-19 -31Q-4 -46 11 -36L3 -32 -16 -24Z')+pen(sun,'M-16 -32 -5 -38 3 -39'):
        type==='scout'?
            ink('#175151','M-28 -10Q-28 -42 -3 -42L12 -39 21 -27 -9 -20Z')+
            fill('#328e78','M-24 -26Q-16 -43 10 -37L-14 -30 -19 -20Z')+
            pen('#9bd38a','M-21 -31 -10 -38 1 -38'):
            ink('#27252d','M-22 -15 -33 -28 -21 -26 -32 -39 -16 -34 -19 -46 9 -34 19 -25Z')+
            pen('#925333','M-19 -29 -26 -35 -10 -30 M-12 -40 2 -34',3);
    return (type==='ogre'?'':ink(m,'M8 -27 37 -41 32 -23 12 -15Z'))+
        ink(d,'M-20 -8 -22 -23Q-18 -37 6 -33Q23 -32 23 -16L27 -11 22 -6 21 3 2 6 -12 0Z')+
        fill(m,'M-13 -21Q6 -38 21 -24L20 -17 24 -12 17 -6 -5 -6 -8 -14Z')+
        fill(h,'M-6 -23Q9 -31 19 -23L20 -14 14 -11 1 -8 -8 -17Z')+
        fill(light,'M0 -12 9 -13 1 -8 -4 -10Z M12 -22 20 -22 19 -14Z')+
        (type==='ogre'?'':ink(d,'M-7 -22Q-27 -25 -45 -37L-40 -24 -34 -21 -37 -20Q-24 -5 -11 -10Z')+
        fill(h,'M-42 -34 -20 -21 -11 -20 -26 -14 -35 -20 -30 -19Z')+
        fill('#c47951','M-35 -27 -13 -18 -24 -16Z')+
        pen(light,'M-42 -34 -30 -28 -19 -25',2)+
        pen(gold,'M-26 -15Q-29 -6 -20 -8Q-17 -10 -18 -13',2.4))+
        j('jaw',3,-5,ink(d,'M-9 -4 -4 5 7 11 19 9 22 1 17 -3Z')+
            fill(m,'M-3 3 18 2 16 8 6 8Z')+fill(h,'M3 5 17 4 14 7 7 7Z')+
            ink(bone,great?'M0 5Q-5 -3 -4 -12L5 -2 6 4Z M16 4 21 -10 20 2Z':'M0 3 -3 -5 5 1Z M17 2 21 -5 20 2Z')+
            pen(sun,'M1 1 -1 -3 M18 0 19 -2'))+
        fill(night,'M-6 -22Q2 -21 12 -17L7 -13 -2 -15Z M16 -17 23 -22 22 -15 18 -14Z')+
        pen(d,'M-8 -24 6 -22 12 -19 M15 -19 20 -25',2)+
        gaze(shaman?'#4bffb5':'#ffb32a',[[4,-17,2.7],[20,-17,1.8]])+
        ink(m,'M12 -17Q20 -13 28 -12L18 -7 10 -10')+fill(light,'M13 -16 24 -12 15 -11Z')+
        pen(night,'M-1 -8Q6 -3 22 -6',2)+fill(sun,'M9 -5 12 -5 10 0Z M15 -5 18 -6 17 -2Z')+
        (great?pen('#d77255','M1 -26 -3 -16 -1 -15 -6 -7',2)+pen(gold,'M14 -8Q14 -1 20 -4',2):'')+
        crest+
        ink(shaman?'#23694b':great?'#841937':'#784435','M-21 -19 -18 -27 6 -36 21 -32 23 -25 7 -29 -12 -20Z')+
        pen(gold,'M-16 -24 5 -33 19 -30',1.8)+stud(-11,-25)+
        (great||shaman?shard(shaman?jade:ruby,7,-27,4,.32):'');
}

export function deadFace(j,type,skin) {
    const skeletal=!skin, lord=type==='lord', warden=type==='warden', cloth=type==='gravekeeper';
    const [d,m,h,light]=skin||['#705764','#aa8d78',bone,sun];
    const flame=lord?'#ff4278':skeletal?'#65ffff':'#e6ff55';
    let crown='';
    if(warden)crown=ink('#1c3641','M-13 1 -22 -10 -23 -27Q-20 -44 -5 -44L1 -52 8 -44Q22 -42 22 -30L3 -33 -8 -26 -6 -13 -10 -10 -5 -3Z')+
        fill('#407d7b','M-18 -12 -20 -27Q-17 -41 -4 -42L-12 -29Z M1 -45 15 -38 20 -32 4 -36Z')+
        pen(gold,'M-17 -7 -11 -3 -13 -25 5 -38 20 -32 M-4 -41 1 -47 5 -35')+
        ink('#185662','M-17 -24 0 -33 24 -30 20 -21 8 -24 -12 -19Z')+
        pen(gold,'M-14 -22 8 -27 19 -24 M-5 -28 0 -30 20 -28')+stud(-12,-22)+shard(frost,7,-25,-6,.43);
    else if(lord)crown=ink('#712544','M-18 -24 -31 -49 -12 -40 -11 -59 5 -42 13 -62 20 -35 29 -46 21 -25 6 -29Z')+
        fill(brass,'M-18 -28 -27 -44 -9 -32 -9 -54 4 -34 13 -56 17 -34 25 -40 20 -28 9 -33Z')+
        pen(sun,'M-19 -30 -26 -44M-10 -52 -5 -37M12 -54 8 -38 M-17 -28 6 -33 19 -28')+
        shard(ruby,6,-29,3,.51)+stud(-12,-32);
    else if(cloth)crown=ink('#443454','M-20 1 -29 -15 -25 -33 -8 -42 12 -36 22 -26 11 -31 -9 -23 -12 -9 -4 -1Z')+
        fill('#825988','M-25 -16 -23 -31 -7 -40 8 -35 -15 -29Z')+pen(gold,'M-13 -2 -16 -12 -10 -25 10 -33 17 -29');
    else if(type==='ghast')crown=ink('#30313b','M-12 -5Q-32 -11 -33 -28L-22 -20 -29 -42 -14 -33 -18 -49 -5 -37 3 -43 16 -31 -9 -25Z')+
        pen('#967590','M-20 -30 -13 -24 M-12 -39 -6 -31 6 -33',3);
    return j('jaw',-2,-9,ink(d,'M-3 -1 0 8 11 14 19 12 23 3 18 -2Z')+
        fill(h,'M0 2 8 7 21 4 18 10 12 11 4 8Z M6 6 9 -2 11 6 14 0 16 5 20 -2 19 6Z')+
        pen(light,'M11 8 18 7'))+
        ink(d,'M-13 -7 -20 -22Q-19 -39 4 -38Q21 -37 20 -19L23 -12 19 -10 17 -5 5 -6 1 -12 -4 -9Z')+
        fill(h,'M-16 -21Q-13 -36 5 -35Q20 -33 18 -20L19 -11 4 -9 -1 -13 -11 -11Z')+
        fill(light,'M-10 -23Q0 -39 15 -29L17 -21 6 -18Z M-4 -15 6 -13 1 -10Z M13 -12 19 -14 18 -11Z')+
        fill(night,'M-6 -23Q-4 -10 4 -15L8 -19Z M12 -19 19 -24Q21 -14 14 -15Z M10 -16 7 -10 12 -10Z')+
        fill(h,skeletal?'M4 -10H18V-7H4Z':'M2 -9 8 -9 6 -1Z M11 -8 14 -8 13 -4Z M16 -8 20 -10 17 -2Z')+
        (skeletal?pen(sun,'M6 -9v4 M9 -9v4 M12 -9v4 M15 -9v3'):pen(d,'M-6 -24 5 -20 M-11 -7 -2 -3'))+
        pen(d,'M3 -36 -1 -31 3 -28 1 -24',1.3)+gaze(flame,[[1,-18,2.4],[16,-18,2]])+crown;
}
