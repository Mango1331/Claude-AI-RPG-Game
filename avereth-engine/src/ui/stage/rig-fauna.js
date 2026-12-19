import {wolf} from './rig-animals.js';
import {anatomy} from './cast-types.js';

const travel=['walk','run','sneak'];
const recover=['hit','stagger'];
const shield=['guard','block','ward','focus','deflect'];
const evade=['evade','sidestep','dodge','blink'];
const project=['spark','cast','wave','bolt','stone','flame','bow','fan','shoot','ranged'];
const baseY={wing:118,tide:117,swarm:151,coil:174,giant:116,veil:118};

// A gesture is a single accent at .5, retimed to the receipt by poses().
// No motion here advances the combat line or schedules contact.
export function faunaMotion(type,action,recipe){
    const family=anatomy(type),walk=travel.includes(action),run=action==='run';
    const dodge=evade.includes(action),guard=shield.includes(action),hit=recover.includes(action);
    const fall=action==='death',idle=action==='idle',rest=action==='rest',cast=project.includes(action);
    const boss=recipe.grade==='boss',heavy=boss||['bear','ox','rhino','boar'].includes(type);
    const ground=['herd','prowler','small','shell','hybrid'].includes(family);
    if(ground){
        const move=walk||idle||rest||fall||hit||action==='victory'?action:dodge?'dodge':guard?'guard':cast?'victory':'attack';
        const spring=type==='hare'||type==='toad';
        const samples=wolf(move,recipe.loop,spring?'bound':recipe.variant);
        for(const p of samples){
            const s=Math.sin(Math.PI*p.at)**2;
            if(walk&&spring)p.y-=13*Math.sin(2*Math.PI*p.at)**2;
            if(cast){
                p.head+=38*s;
                p.jaw+=14*s;
            }
            if(move==='attack'&&family==='herd')p.head+=heavy?27*s:19*s;
            if(type==='turtle'&&(guard||dodge))p.head+=22*s;
            if(type==='griffin'||type==='dragon')p.wing=fall?-59*p.at:walk?16*Math.sin(4*Math.PI*p.at):s*(idle?6:42);
        }
        return samples;
    }
    const flying=family==='wing'||family==='tide'||family==='veil';
    const count=rest?0:walk?16:idle?8:12;
    return Array.from({length:count+1},(_,i)=>{
        const at=count?i/count:0;
        const t=at===1?0:at,cycle=t*Math.PI*2;
        const s=Math.sin(cycle*(run&&!recipe.loop?2:1));
        const wave=Math.sin(Math.PI*t)**2;
        const peak=hit?Math.sin(Math.PI*Math.min(1,at*2.35))**2:wave;
        const lunge=!walk&&!rest&&!idle&&!fall&&!hit&&!guard&&!dodge&&action!=='victory';
        const recoil=lunge?Math.sin(2*cycle)*Math.max(0,1-at*3):0;
        const drive=lunge?Math.sin(Math.PI*Math.max(0,1-Math.abs(at-.5)*3)/2)**2:0;
        const sink=fall?Math.min(1,at*1.6)**2:0;
        const pulse=walk||idle?s:peak;
        const x=80+(hit?-17*peak:dodge?-22*peak:lunge?(cast?6:23)*drive-13*recoil:0);
        const y=baseY[family]+(flying?64:family==='giant'?36:14)*sink+
            (flying?pulse*(walk?12:5):walk?-4*s*s:idle?-2*wave:guard?5*peak:0)-drive*7;
        const body=fall?-33*sink:guard?11*wave:hit?-16*peak:drive*10+(flying?6:2)*pulse;
        const p={at,root:0,x,y,body,head:-body*.8+(cast?-24*recoil:0),jaw:drive*19+3*wave,
            tail:-14*pulse-28*recoil,cape:-12*pulse-23*drive,ear:6*pulse};
        if(family==='wing'){
            const flutter=walk?Math.sin(cycle*2):s;
            p.wing=(walk?47:idle?23:16)*flutter+30*recoil-58*(drive+sink);
            p.farWing=p.wing*.79;
            p.talon=walk?-34*wave:18*drive;
        }else if(family==='swarm'){
            for(let k=0;k<6;k++)for(const far of [false,true]){
                const key=(far?'rear':'leg')+k,side=(k+Number(far))%2?-1:1;
                p[key]=(walk?17*s*side:idle?0:5*peak*side)+25*sink;
                p[key+'Tip']=-1.52*p[key];
            }
            p.claw=12*pulse-51*recoil+6*drive;
            p.farClaw=-p.claw*.62;
            p.tail+=72*drive;
            p.barb=-48*recoil+24*drive;
        }else if(family==='coil'){
            for(let k=0;k<5;k++)p['coil'+k]=[19,-40,-4,45,13][k]+
                (walk?24:idle?7:4)*(Math.sin(cycle-k*.92)+Math.sin(k*.92))+
                (k===0?36*drive-25*recoil-46*sink:k===2?55*sink:0);
        }else if(family==='tide'){
            p.oar=25*pulse+37*drive;
            p.fin=-p.oar*.7;
            p.tail=27*pulse;
        }else if(family==='giant'){
            p.arm=walk?21*s:29*recoil-74*drive+4*pulse;
            p.farArm=-p.arm*.47;
            p.armEnd=guard?-108*wave:-48*drive-7*pulse;
            p.farArmEnd=-29*peak;
            p.hip=walk?19*s:23*sink;
            p.farHip=-p.hip;
            p.hipEnd=walk?-27*Math.max(0,s):0;
            p.farHipEnd=walk?-27*Math.max(0,-s):0;
        }
        return p;
    });
}
