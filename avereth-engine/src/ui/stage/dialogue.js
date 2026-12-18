import {stageClock} from './animation-clock.js';
import {spoken} from './dialogue-model.js';
import {cameo} from './cameo.js';

// One strip per stage. A stream increment revises the currently open page.
// Consumed pages stay consumed. No timeout or promise blocks the composer.
export function dialogue(field){
    const box=document.createElement('aside');
    box.className='avs-voice';box.hidden=true;
    box.setAttribute('aria-label','Gespräch');
    box.innerHTML=`<canvas width="300" height="300" aria-hidden="true"></canvas>
      <div><strong></strong><p></p></div>
      <button type="button" aria-label="Nächster Abschnitt" title="Weiter">›</button>
      <button type="button" aria-label="Gespräch überspringen" title="Ausblenden">×</button>`;
    field.append(box);
    const name=box.querySelector('strong'),words=box.querySelector('p'),canvas=box.querySelector('canvas');
    const [next,skip]=box.querySelectorAll('button');
    let pages=[],index=0,frame,last,age=0,painted=-1,face,person,active,valid,motion,read;
    function hide(){
        box.hidden=true;
        next.hidden=true;
        words.textContent=name.textContent='';
        last=active=person=face=null;
        if(frame)stageClock.cancel(frame);
        frame=null;
    }
    function clear(){
        valid=read=onSkip=null;pages=[];index=0;
        hide();
    }
    function request(){if(!frame)frame=stageClock.request(tick);}
    function advance(){
        if(++index<pages.length){active=null;show();}
        else hide();
    }
    function pose(item){
        const t=motion?age/1000:0;
        const speaking=motion&&age<Math.min(6300,540+item.text.length*49);
        const mood=item.text.includes('?')?2:item.kind||item.text.includes('!')?1:0;
        const talk=speaking?Math.abs(Math.sin(t*13.8)*(.63+.37*Math.cos(t*7.4))):0;
        face(t,talk,mood);
        painted=age;
        const alpha=motion?Math.min(1,.52+age/300,Math.max(0,(duration(item)-age)/250)):1;
        box.style.opacity=String(alpha);
    }
    const duration=item=>item.open?9200:Math.min(7400,2140+item.text.length*45);
    function show(){
        const item=pages[index];
        if(!item){hide();return;}
        if(active!==item.key){
            age=0;last=null;active=item.key;
        }
        if(!face||person!==item.speaker){
            person=item.speaker;face=cameo(canvas,person);
        }
        box.hidden=false;
        name.textContent=item.label;
        if(words.textContent!==item.text)words.textContent=item.text;
        next.hidden=index+1>=pages.length;
        pose(item);request();
    }
    function tick(now){
        frame=null;
        if(!valid?.())return clear();
        if(read){
            const load=read;read=null;
            const {text,cast,partial}=load();
            const fresh=spoken(text,cast,partial);
            if(fresh.length||!pages[0]?.kind){
                if(pages[0]?.kind)index=0;
                pages=fresh;
                show();
            }
        }
        if(box.hidden)return;
        age+=last==null?0:Math.min(100,now-last);last=now;
        if(age>=duration(pages[index]))return advance();
        if(motion&&age-painted>=40)pose(pages[index]);
        request();
    }
    next.onclick=advance;
    skip.onclick=()=>{const done=onSkip;clear();done?.();};
    let onSkip;
    return {
        start({line,alive,animate,skip}){
            clear();onSkip=skip;valid=alive;motion=animate;
            if(line){pages=[line];show();}
        },
        update(get){if(valid){read=get;request();}},
        dock(host=field){
            if(box.parentElement!==host)host.append(box);
        },
        check(){if(valid&&!valid())clear();},
        clear
    };
}
