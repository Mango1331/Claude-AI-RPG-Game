// A0 .307 actors, score and FX. Re-enter at the two irreversible visual transitions on seek.
import {battleScore} from '../../src/ui/stage/combat-timeline.js';
import {createScene} from '../../src/ui/stage/combat-scene.js';
import {duelTime} from '../../src/ui/stage/combat-motion.js';
import {playbackOptions} from '../../src/ui/stage/scene-model.js';
import {phaseAt} from '../../src/ui/stage/combat-recipes.js';
import {$} from './controls.js';
export const scores=study.encounters.map(battleScore);
let stage,last=-1,which,host,cinema,root;
export function clear(){
    stage?.remove();stage=null;last=-1;
    $('glass').hidden=true
}
export function a0(i,t){
    const score=scores[i],b=score[0];
    const elapsed=i?b.duration*t:duelTime(b,b.duration*t);
    const el=$('glass');
    if(!host){
        host=el.attachShadow({mode:'open'});
        host.innerHTML='<style>'+study.css+'\n#avs-stage{position:absolute;inset:0;background:#14241d center / cover}#avs-field{position:absolute;inset:0;container:field / size}#avs-stage .ac-report{animation:none}</style><section id="avs-stage" data-motion="full"><div id="avs-field"><div id="avs-motion" class="ac-playing"><div class="avs-combat ac-results" data-battle="actor"><div class="ac-cinema"><div class="ac-report"></div></div></div></div></div></section>';
        host.getElementById('avs-stage').style.backgroundImage='url("'+study.images.forest+'")';
        cinema=host.querySelector('.ac-cinema');root=host.querySelector('.avs-combat')
    }
    if(which!==i||elapsed<last)clear();
    if(!stage){
        which=i;el.hidden=false;
        root.dataset.duel=String(!i);root.dataset.pose=b.pose;root.dataset.phase=b.e.kind;
        stage=createScene(cinema,playbackOptions({motion:'full',pace:1,battle:'actor'}),study.encounters[i],score,'actor');
        stage.begin(b,0);
        host.querySelector('.ac-report').textContent=b.e.text
    }
    for(const k of [b.contact,b.contact+430])if(last<k&&elapsed>k)stage.draw(b,k,k);
    root.dataset.fx=phaseAt(b,elapsed);
    stage.draw(b,elapsed,elapsed);last=elapsed
}
