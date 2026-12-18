import {playRig} from './rig.js';

// Only classify what the player is trying. Nothing here inspects a pending
// reply, infers consent, highlights a find, or binds the words to a command.
export function intention(message) {
    if(!message?.is_user || message.avereth_inactive || message.avereth_unplayed)return '';
    const order=message.extra?.avereth_action_input?.selection;
    if(order?.kind==='go')return 'scout';
    if(order?.kind==='trade.ask' || order?.kind==='trade.accept')return 'offer';
    if(order?.kind==='learn')return 'study';
    if(order)return '';
    const s=String(message.mes??'').trim().slice(0,320).replace(/^\*{1,2}\s*/u,'').toLowerCase();
    if(/^(?:[\/#]|.*\b(?:not|don't|do not|kein\w*|nicht|never|instead|ohne)\b)/u.test(s))return '';
    if(/^["„“»]/u.test(s))return 'speak';
    const words=s.replace(/^(?:(?:ich|i|we|wir)\s+)?(?:(?:actively|carefully|vorsichtig|slowly|langsam)\s+)?/u,'');
    if(/^(?:ask|tell|say|speak|talk|address|greet|frage|rede|sage|sprech\w*|grüß\w*|unterhalte)\b/u.test(words))return 'speak';
    if(/^(?:register|apply|anmelden|reiche|biete|zeige|offer|hold out|present|turn in)\b/u.test(words))return 'offer';
    if(/^(?:walk|go|leave|enter|travel|gehe|reise|betrete|verlasse)\b/u.test(words))return 'scout';
    if(/^(?:read|study|practise|practice|train|learn|lese|studiere|lerne|übe|trainiere)\b/u.test(words))return 'study';
    if(/^(?:rest|sleep|camp|pause|raste|ruhe|schlafe|lagere)\b/u.test(words))return 'ease';
    if(/^(?:search|hunt|track|scout|inspect|investigate|look|survey|explore|suche|spür\w*|jag\w*|untersuche|schaue|sehe|erkunde|prüfe)\b/u.test(words))
        return /\b(?:search for|look(?: around)? for|track\w*|prints?|traces?|hunt|trail|spuren?|fährte\w*|boden|monster\w*|wild|jag\w*)\b/u.test(words)?'trail':'scout';
    return '';
}

const actions={
    scout:['scout','listen','trail','scout','ease'],
    trail:['trail','scout','listen','trail','listen'],
    speak:['speak','listen','offer','listen','speak','listen'],
    offer:['offer','listen','study','listen'],
    study:['study','listen','study','ease'],
    ease:['ease','listen','ease']
};
const length={scout:2650,trail:3100,speak:2100,listen:1570,study:3120,offer:1860,ease:2950};

// A little open folio follows the palm, never the viewport. It is an
// illustration for reading, never an item, lesson, spell or reward.
function folio(figure,duration) {
    const hand=figure.querySelector('[data-joint="hand"]');
    if(!hand)return;
    const book=document.createElementNS('http://www.w3.org/2000/svg','g');
    book.innerHTML='<path fill="#612c33" stroke="#29172a" stroke-width="2.6" d="M-19 -17L-1 -11 17 -18 13 0 0 5 -14 0Z"/>'+
        '<path fill="#efc982" d="M-18 -21Q-5 -19 -1 -13Q5 -20 16 -21L13 -4 0 2 -13 -3Z"/>'+
        '<path fill="#fff6c9" d="M-1 -12Q6 -18 15 -18L11 -6 0 -2Z"/>'+
        '<path fill="none" stroke="#905037" stroke-width="1.5" d="M-13 -15L-4 -11 M-12 -11L-5 -8 M3 -10L10 -13 M3 -7L9 -10 M-1 -12L0 2"/>';
    hand.prepend(book);
    const a=book.animate([{opacity:0},{opacity:1,offset:.21},{opacity:1,offset:.74},{opacity:0}],{duration});
    a.oncancel=a.onfinish=()=>book.remove();
    return a;
}

// The exchange uses the two existing visible actors only. Ambiguous groups
// get the player's gesture without inventing a conversation partner.
export function stageBusiness(scene,action) {
    const troupe=scene?.querySelector('.avs-troupe');
    const hero=troupe?.querySelector('[data-continuity="pc"] .avs-rig');
    if(!hero || !actions[action] || hero.closest('.avs-fallen'))return;
    const residents=Array.from(troupe.querySelectorAll('svg:has([data-resident])')).filter(n=>n.getClientRects().length);
    const partner=residents.length===1 && ['speak','offer'].includes(action)?residents[0]:null;
    const active=new Set();
    let turn=0,timer;
    function gesture(el,pose,duration){
        if(!el)return;
        const batch=playRig(el,pose,duration);
        if(pose==='study' && action==='study')batch.push(folio(el,duration));
        for(const a of batch)if(a){
            active.add(a);
            a.finished.then(()=>active.delete(a),()=>active.delete(a));
        }
    }
    function next(){
        if(!hero.isConnected)return;
        const moves=actions[action],pose=moves[turn%moves.length];
        if(!document.hidden && !scene.closest('#avs-stage')?.querySelector('.avs-sheet:not([hidden])')){
            gesture(hero,pose,length[pose]);
            gesture(partner,pose==='listen'?'speak':'listen',pose==='listen'?2240:1800);
        }
        // Alternate pauses with offbeats rather than speeding up short actions.
        const pause=action==='trail'?520:[1650,3680,2180,4460,3170,2590][turn%6];
        turn++;
        timer=setTimeout(next,length[pose]+pause);
    }
    troupe.dataset.activity=action;
    next();
    return {current:()=>troupe.isConnected && hero.isConnected && (!partner || partner.isConnected),cancel(){
        clearTimeout(timer);
        for(const a of active)a.cancel();
        active.clear();
        delete troupe.dataset.activity;
    }};
}
