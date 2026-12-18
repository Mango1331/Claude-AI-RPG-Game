import {stageClock} from './animation-clock.js';
import {cameo} from './cameo.js';

// One short acknowledgement per booked action. No queue or input lock.
export function dialogue(field){
    const box=document.createElement('aside');
    box.className='avs-voice';box.hidden=true;
    box.setAttribute('aria-label','Bestätigung');
    box.innerHTML=`<canvas width="300" height="300" aria-hidden="true"></canvas>
      <div><strong></strong><p lang="en"></p></div>
      <button type="button" aria-label="Bestätigung ausblenden" title="Ausblenden">×</button>`;
    field.append(box);
    const name=box.querySelector('strong'),words=box.querySelector('p'),canvas=box.querySelector('canvas');
    let frame;
    function clear(){
        if(frame)stageClock.cancel(frame);
        frame=null;
        box.hidden=true;
        words.textContent=name.textContent='';
    }
    function start({line,alive,animate}){
        clear();
        if(!alive())return;
        const face=cameo(canvas,line.speaker);
        const duration=2140+line.text.length*45;
        const mood=line.kind==='partial'?0:line.kind==='board'?2:1;
        let last,age=0,painted=0;
        function tick(now){
            frame=null;
            if(!alive())return clear();
            age+=last==null?0:Math.min(100,now-last);
            last=now;
            if(age>=duration)return clear();
            if(animate&&age-painted>=40){
                const t=age/1000;
                const talk=age<540+line.text.length*49?Math.abs(Math.sin(t*13.8)*(.63+.37*Math.cos(t*7.4))):0;
                face(t,talk,mood);
                box.style.opacity=String(Math.min(1,.52+age/300,(duration-age)/250));
                painted=age;
            }
            frame=stageClock.request(tick);
        }
        name.textContent=line.label;
        words.textContent=line.text;
        face(0,0,mood);
        box.style.opacity=animate?'.52':'1';
        box.hidden=false;
        frame=stageClock.request(tick);
    }
    box.querySelector('button').onclick=clear;
    return {start,clear,dock(host=field){
        if(box.parentElement!==host)host.append(box);
    }};
}
