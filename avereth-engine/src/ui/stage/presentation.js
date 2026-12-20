import {intention,stageBusiness} from './living.js';

// The only entry points are a real player turn, its committed input and the
// host's world-job callback. Reading a chat or restoring a tab starts no film.
export function presentation(host, modules, sound) {
    let owner=null, ctrl=null, expectedSeconds=25;
    function cancel(){
        const previous=ctrl;
        clearTimeout(owner?.gap);
        clearTimeout(owner?.arrival);
        owner?.activity?.cancel();
        owner=ctrl=null;
        try{previous?.cancel();}finally{host.replaceChildren();}
    }
    function start(chat,index){
        cancel();
        if(index<0 || !chat[index]?.is_user)return;
        owner={chat,index,message:chat[index],text:chat[index].mes,gesture:intention(chat[index])};
    }
    function current(chat){
        return owner && chat===owner.chat && chat[owner.index]===owner.message && owner.message.mes===owner.text && !owner.message.avereth_inactive && !owner.message.avereth_unplayed &&
            !chat.slice(owner.index+1).some(row=>row.is_user);
    }
    function commit(receipt){
        if(!current(receipt.chat) || receipt.index!==owner.index)return;
        if(!receipt.narrated && !receipt.localWalk){cancel();return;}
        owner.receipt=receipt;
        if(receipt.selection?.kind==='hunt.search' || receipt.events?.some(e=>e.t==='cmd.interpreted' && e.d.commands?.some(c=>c.kind==='search')) || receipt.after?.last?.outcome?.search_checks?.some(c=>c.quarry))owner.gesture='trail';
    }
    // ST may hide Stop before the reply receipt or the save completes.
    // Only bridge this exact handoff. No timer, inferred arrival or extra job.
    function accept(chat,index){
        const message=chat[index];
        if(!current(chat) || !owner.receipt || index<=owner.index || !message || message.is_user || message.is_system)return;
        const handoff={index,message,swipe:message.swipe_id ?? 0,open:true};
        owner.handoff=handoff;
        return ()=>{handoff.open=false;};
    }
    function matches(chat,ref){
        return !ref || chat[ref.index]===ref.message && (ref.message.swipe_id ?? 0)===ref.swipe &&
            !ref.message.avereth_inactive && !ref.message.avereth_unplayed;
    }
    function end(chat,index,row){
        if(!current(chat) || index<=owner.index || !owner.receipt)return;
        const message=chat[index];
        if(!message || message.is_user || !matches(chat,owner.handoff) ||
            (owner.handoff && owner.handoff.index!==index) ||
            row?.extraction?.status!=='applied' || row.extraction.partial){cancel();return;}
        owner.reply={index,message,text:message.mes,swipe:message.swipe_id ?? 0,events:row.events || []};
    }
    function gesture(chat) {
        return current(chat) && !owner.reply && !owner.done ? owner.gesture : '';
    }
    function draw(api,phase){
        if(!owner)return;
        const {chat,state}=api;
        const {reply,receipt}=owner;
        if(globalThis.document?.hidden)owner.background=true;
        if(!current(chat) || !matches(chat,owner.handoff) || !matches(chat,reply) ||
            (reply && reply.message.mes!==reply.text) || api.motion==='off')return cancel();
        if(owner.done)return;
        // Already booked on the user message, no narration or extractor handoff.
        // Keep the departure map until the short walk ends. Never delay input.
        if(receipt?.localWalk){
            if(owner.background)return cancel();
            phase='On the way';
        }
        if(reply){
            if(!ctrl)return cancel();
            owner.done=true;
            if(owner.plan && !owner.background){
                const seconds=(performance.now()-owner.departed)/1000;
                if(seconds>1 && seconds<90)expectedSeconds=.6*expectedSeconds+.4*seconds;
            }
            owner.activity?.cancel();
            ctrl.finish({...api,events:reply.events});
            return;
        }
        // Losing the host job before a verified answer must not turn a walk
        // into an arrival. Ordinary reads and old records cannot resume it.
        // A non-streaming host can drop its busy flag BEFORE MESSAGE_RECEIVED.
        // Keep only an existing film for this short gap. Never delay a result.
        if(!phase && !owner.handoff && ctrl && receipt && !owner.gap){
            const held=owner;
            owner.gap=setTimeout(()=>{
                if(owner===held && !held.handoff && !held.reply){cancel();api.update?.();}
            },1500);
        }
        if(phase || owner.handoff){clearTimeout(owner.gap);owner.gap=null;}
        // After the host callback returns the same saved reply may still be awaiting its X job.
        const reading = owner.handoff?.message.extra?.avereth?.extraction?.status === 'pending';
        if(!phase && (owner.handoff?.open || reading || owner.gap))phase='Applying narration';
        if(!phase)return cancel();
        const {voyage,interlude}=modules;
        if(!interlude || !voyage)return;
        if(!ctrl || owner.played!==receipt){
            ctrl?.cancel();ctrl=null;host.replaceChildren();
            const lock=owner;
            const onDone=()=>{if(owner===lock){cancel();api.update?.();}};
            const before=receipt?.before || state;
            const view={...api,phase,before,selection:receipt?.selection,
                events:receipt?.events || [],sfx:sound.scope(),onDone};
            const plan=receipt && voyage.voyagePlan({...view,state:before},view.selection);
            if(receipt?.localWalk && !plan)return cancel();
            owner.plan=plan;
            if(plan){
                owner.departed=performance.now();
                plan.panSeconds=receipt.localWalk ? 1 : Math.min(55,Math.max(8,expectedSeconds-4));
            }
            const el=host.ownerDocument.createElement('div');
            el.className='avs-passage';el.dataset.travel=String(!!plan);
            host.append(el);
            owner.played=receipt;
            ctrl=plan?voyage.playVoyage(el,{...view,state:before,plan}):
                interlude.playInterlude(el,{...view,state:receipt?.after || state});
            if(receipt?.localWalk && owner===lock){
                owner.arrival=setTimeout(()=>{
                    if(owner!==lock)return;
                    if(!current(chat) || globalThis.document?.hidden)return onDone();
                    owner.done=true;
                    owner.plan=null;
                    ctrl.finish({...api,state:receipt.after,events:receipt.events});
                    api.update?.();
                },api.motion==='reduced' ? 240 : 1000/(api.pace || 1));
            }
        }else if(owner.phase!==phase)ctrl.update(phase);
        if(owner){
            const ambient=!ctrl?.trade && host.firstElementChild?.dataset?.travel==='false';
            if(owner.activity && (!owner.activity.current() || !ambient || !api.gesture)){
                owner.activity.cancel();owner.activity=null;
            }
            if(ambient && api.gesture && !owner.activity)owner.activity=stageBusiness(api.scene,api.gesture);
            owner.phase=phase;
        }
    }
    return {start,cancel,commit,accept,end,gesture,cover:blocked=>ctrl?.cover?.(blocked),
        plan:()=>owner && !owner.reply ? owner.plan : null,
        departure:()=>owner?.receipt?.before,update(api,phase){
        try{draw(api,phase);}catch(e){cancel();console.warn('[Avereth] Interlude',e);}
    }};
}
