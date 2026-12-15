import { tau, mix, ease, noise, glow, paint, polygon, star, gem } from './combat-fx-light.js';
import { fan, arrow } from './combat-fx-blades.js';
import { sweep } from './combat-fx-ribbon.js';
export { bladeFlights } from './combat-fx-blades.js';

function point(c,{source,targets,variant,colors,fx,flight,age,r}){
    if(flight<=0 || age>.22)return;
    const [shade,light,edge]=colors;
    const to=targets[0],start=source.tip || source.grip || source;
    const p=ease(flight);
    const long=fx==='lunge',spring=long && variant==='spring',low=variant==='low';
    const dx=to.x-start.x;
    const y=to.y+r*(low?.23:variant==='high'?-.31:spring?-.16:0);
    const dy=y-start.y;
    const length=Math.hypot(dx,dy);
    const wide=long?.105:.071;
    const width=length*p+r*.15;
    c.save();
    c.globalAlpha*=ease(flight*1.77)*(1-ease(age/.22));
    c.translate(mix(start.x,to.x,p),mix(start.y,y,p));
    c.rotate(Math.atan2(dy,dx));
    const g=c.createLinearGradient(-width,0,0,0);
    g.addColorStop(0,shade+'00');g.addColorStop(.71,light+'bb');g.addColorStop(1,edge);
    glow(c,-width*.4,0,width*.67,light,.59,.19);
    polygon(c,[-width,0,-width*.36,-r*wide,0,0,-width*.36,r*wide]);paint(c,g);
    c.beginPath();c.moveTo(-width,0);c.lineTo(0,0);paint(c,edge,2.1);
    // A pressure ring follows the lunge. It never advances past the point.
    if(long){
        for(let i=0;i<2;++i){
            const x=-width*(.36+i*.32);
            const h=Math.min(r,length*.84)*(spring?.54:low?.27:.4)*(i?.92:.68)*p;
            c.beginPath();c.ellipse(x,0,h*.36,h,low?.47:spring?-.44:-.18,-1.62,1.64);
            paint(c,light,r*.05,.37);paint(c,edge,1.35,.86);
        }
        for(const s of [-1,1]){
            c.beginPath();c.moveTo(-width,s*r*.33);
            c.quadraticCurveTo(-width*.45,s*r*.06,0,0);paint(c,g,1.5,.9);
        }
    }else if(variant==='high' || low){
        c.beginPath();c.moveTo(-width,low?-r*.26:r*.23);
        c.quadraticCurveTo(-width*.49,0,0,0);paint(c,light,1.9,.87);
    }
    c.restore();
    // Carry the accent behind the coat when the actual gap is too small
    // for a pressure ring. The board and the footprint never move here.
    if(long){
        c.save();
        c.translate(source.x,source.feet);
        c.scale(source.facing || 1,1);
        c.globalAlpha*=ease(flight*1.6)*(1-ease(age/.21));
        const trail=c.createLinearGradient(-r*1.84,0,0,0);
        trail.addColorStop(0,light+'00');trail.addColorStop(.68,light+'bd');trail.addColorStop(1,edge);
        for(let i=0;i<3;i++){
            const start=-r*(1.16+i*.35)*p;
            const y=-r*(.78+i*.18);
            c.beginPath();
            if(spring){
                c.moveTo(start,-r*.15);
                c.quadraticCurveTo(-r*.51,y*1.56,0,y*1.1);
            }else if(low){
                c.moveTo(start,-r*(.18+i*.06));
                c.quadraticCurveTo(-r*.76,r*(.24+i*.04),r*.12,-r*.12);
            }else{
                c.moveTo(start,y*.73);c.quadraticCurveTo(-r*.76,y*.77,-r*.13,y);
            }
            paint(c,trail,1.3+i*.42,.74);
        }
        c.restore();
    }
}

// An unarmed figure leaves a little pocket of displaced air. Keep it
// anchored at the hand; the contact flash is owned by the recorded target.
function rush(c,{fx,source,targets,r,flight,age,colors,variant}){
    if(flight<=0 || age>=.21)return;
    const p=ease(flight);
    const start=source.grip || source.tip || source;
    const x=mix(start.x,targets[0].x,p*.85),y=mix(start.y,targets[0].y,p*.85);
    c.save();
    c.globalAlpha*=Math.sin(p*1.62)*(1-ease(age/.21));
    c.translate(x,y);c.scale(source.facing || 1,1);
    const claw=fx==='strike' && variant!=='rush';
    c.rotate(variant==='hammer'?1.1:claw?-.33:0);
    for(let i=0;i<(claw?3:2);i++){
        const w=r*(claw?.56:.35)*(1+.22*i);
        const dy=claw ? (i-1)*r*.13 : 0;
        c.beginPath();c.moveTo(-w,dy-w*.38);
        c.quadraticCurveTo(w*.44,dy-w*.42,0,dy+w*.13);
        c.quadraticCurveTo(-w*.03,dy-w*.39,-w,dy-w*.38);
        paint(c,colors[2],0,.69);
    }
    c.restore();
}

export function defend(c,{source,r,colors,fx,wind,flight,age,variant}){
    const [shade,light,edge]=colors;
    const riposte=fx==='deflect',guarded=fx==='guarded';
    const p=guarded ? ease(age/.39) : ease(wind*.54+flight*.46);
    const alpha=p*(1-ease(age/(riposte?.57:1.35)));
    if(alpha<=0)return;
    c.save();
    c.globalAlpha*=alpha;
    c.translate(source.x,source.y);
    c.scale(source.facing || 1,1);
    const high=variant==='roof' || variant==='high',low=variant==='low';
    c.rotate(high?-.87:low?.48:0);
    glow(c,r*.68,0,r*.84,shade,.36);
    if(riposte){
        c.rotate(-.8+1.5*p);
        for(let k=0;k<2;k++){
            c.beginPath();c.arc(0,0,r*(.94+k*.13),-1.08,.87*p);
            paint(c,light,k?1.8:5,.94);
        }
        star(c,r*.78,-.55*r,r*.42,edge,-1.37);
    }else{
        // Paired bevels fold together in front of the actor.
        for(const s of [-1,1]){
            const h=guarded?.42:.72;
            polygon(c,[.47*r,s*h*r,.79*r,s*h*.68*r,.86*r,s*h*(1-p)*r,.78*r,s*h*(1-p)*r]);
            paint(c,light,0,.39);paint(c,edge,1.3);
        }
        gem(c,r*.82,0,r*.051,r*.19,edge);
        glow(c,r*.82,0,r*.42,light,.47);
    }
    c.restore();
}

export function steel(c,d){
    const {fx,source,targets,flight,colors,r,wind,parts}=d;
    if(!targets.length)return;
    const tip=source.tip || source.grip;
    if(tip && wind>.35 && flight<.52 && !['fist','strike','fan','bow'].includes(fx) &&
        (parts?.steel!=='off' || ['thrust','lunge'].includes(fx))){
        const p=ease((wind-.35)/.65)*(1-ease(flight/.52));
        star(c,tip.x,tip.y,p*r*.32,colors[2],wind*.86);
    }
    if(fx==='fan')fan(c,d);
    else if(fx==='bow')arrow(c,d);
    else if(fx==='thrust' || fx==='lunge')point(c,d);
    else if(fx==='fist' || fx==='strike')rush(c,d);
    else {
        sweep(c,d);
        if(fx==='guarded')defend(c,d);
    }
}

function dodge(c,r,colors,progress,variant){
    const p=ease(progress),[,light,edge]=colors;
    const duck=variant==='duck',bound=variant==='bound';
    const drift=ease((progress-.21)*1.8);
    c.globalAlpha*=ease(progress*4)*(1-ease((progress-.53)*3.1));
    for(let i=0;i<3;i++){
        const y=-r*(duck?.37:bound?.25:.84+i*.29);
        const x=-r*(bound?.12:.49)+r*(drift-.52)*(bound?.65:1.04);
        const stroke=c.createLinearGradient(x-r*.43,0,x+r*1.38,0);
        stroke.addColorStop(0,light+'00');stroke.addColorStop(.43,edge);stroke.addColorStop(1,light+'00');
        c.beginPath();
        if(duck)c.ellipse(0,y,r*(.41+p*.58+i*.06),r*(.09+i*.055),-.18,Math.PI*p,tau*.96);
        else if(bound){
            c.moveTo(x,y);
            c.quadraticCurveTo(r*(.32+i*.17),-r*.95,r*(1.11+i*.09),-r*(.87+p*.71));
        }else{
            c.moveTo(x-r*.44,y+r*.16);
            c.bezierCurveTo(x,y-r*.25,x+r*.82,y+r*.26,x+r*1.12,y-r*.13);
        }
        paint(c,stroke,4,.28);paint(c,stroke,1.45,.78);
    }
}

// Dust or a slipping hem follows the visible actor. Its coordinates are
// supplied by the stage; a footfall cannot invent an additional move.
export function footwork(c,{source,fx,progress,colors,r,variant}){
    if(progress<=0 || progress>=1)return;
    const evade=fx==='dodge' || fx==='sidestep';
    const sprint=fx==='run' || fx==='charge';
    c.save();
    c.globalAlpha*=Math.sin(progress*Math.PI);
    c.translate(source.x,source.feet);
    c.scale(source.facing || 1,1);
    for(let i=0;i<(sprint?24:14);++i){
        const p=(noise(i)+progress*(sprint?3:1.8))%1;
        const x=-(p+noise(i*3)*.23)*r*(sprint?1.3:.88);
        const h=Math.sin(p*tau*.5)*r*.31*noise(i*2);
        gem(c,x,-h,r*.046,1.6,'#ffd79c',(1-p)*.67);
    }
    if(evade)dodge(c,r,colors,progress,variant || (fx==='dodge'?'duck':'sway'));
    if(sprint)for(let i=0;i<4;i++){
        const y=-r*(.21+noise(2*i+1)*1.24);
        const x=-r*(.74+noise(i)*.45);
        gem(c,x,y,r*(.25+.53*noise(i+9)),1,colors[2],.47);
    }
    c.restore();
}
