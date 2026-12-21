import {stageClock} from './animation-clock.js';
import {dialogue} from './dialogue.js';
import {counterLine} from './dialogue-model.js';
import {wardrobe} from './look-store.js';
import {rig} from './rig.js';
import {presentation} from './presentation.js';
import {sceneModel} from './scene-model.js';
import {camera,bridge,restActors} from './continuity.js';
import { statusModel } from '../model/status.js';
import { setScenery } from './scenery.js';
import { stageSfx,rewardCue } from './sfx.js';
import { guardArea } from '../view/guard.js';
import { preference, remember } from './preferences.js';
import { portrait } from './portraits.js';
import { placeCaption } from './atlas-model.js';
import { nav,titles,pools,tableau,creation } from './surface.js';

const by=id=>document.getElementById(id);
const sections=['atlas','quests','inventory','spellbook','people','trade','chronicle','fight'];
const loaders={pocket:()=>import('./world/pocket.js'),voyage:()=>import('./voyage.js'),interlude:()=>import('./interlude.js'),rewards:()=>import('./rewards.js'),atlas:()=>import('./atlas.js'),guild:()=>import('./guild.js'),combat:()=>import('./combat.js'),books:()=>import('./books.js')};

// A reversible layout around the host's actual editor, message list and action composer.
// Only display preferences persist locally. The selected action stays in the composer.
function residentArt(state,chat,f,content){
    const actor=portrait(state,chat,f,content);
    return rig(actor);
}
export function installStage({context,composer,enabled,projection,content,record,profile,phase,planning=()=>false}) {
    if(!composer || by('avs-stage'))return;
    const body=document.body, entry=document.createElement('button');
    entry.id='avs-enter';entry.type='button';entry.textContent='✦ Stage';entry.hidden=true;
    by('avereth-action-status').before(entry);
    const root=document.createElement('section');
    root.id='avs-stage';root.hidden=true;root.setAttribute('aria-label','Avereth');
    root.innerHTML=`<header class="avs-head"><strong>Avereth</strong><nav>${nav(sections)}</nav>
      <button id="avs-sound" title="Music, ambience and effects" aria-label="Music, ambience and effects">♫</button>
      <button id="avs-options" aria-label="Scenery" title="Scenery">⚙</button>
      <button id="avs-exit" title="Back to SillyTavern">ST</button></header>
      <div id="avs-field"><div id="avs-land"></div>
        <div class="avs-ribbon"><button data-avs-open="atlas" id="avs-place"></button><div id="avs-pin"></div></div>
        <div id="avs-body"><aside id="avs-pools"></aside><div id="avs-scene"></div></div>
        <div id="avs-transit"></div><div id="avs-motion"></div><div id="avs-rewards"></div>
      </div>
      <div id="avs-reader"><button id="avs-read"></button><button id="avs-hud" title="Toggle classic combat, character and board displays" aria-pressed="true">HUD</button><button id="avs-stop">■ Stop</button><button id="avs-again" title="Regenerate last reply in SillyTavern">↻ Retell</button></div>
      <div id="avs-dock"><button id="avs-tools" aria-expanded="false">Tools</button></div>
      <div id="avs-note" role="status" hidden></div>
      <div class="avs-sheet" role="dialog" aria-labelledby="avs-caption" hidden><div class="avs-title"><strong id="avs-caption"></strong>
      <button id="avs-back" aria-label="Close book">Back ×</button></div><div id="avs-book"></div></div>`;
    body.append(root);
    // The host can prepend the mixer or panels. Dock inside the status line so no
    // floating button can cover either channel, a retry, or the send controls.
    const dock=by('avs-dock'),reader=by('avs-reader');
    entry.before(dock);
    const line=entry.parentElement,home=line.nextElementSibling,actionBox=line.parentElement;
    line.classList.add('avs-status-row');
    const edit=()=>by('send_textarea').focus({preventScroll:true});
    by('avereth-action-clear').addEventListener('click',()=>{if(active)edit();});
    const sheet=root.querySelector('.avs-sheet'),scene=by('avs-scene'),book=by('avs-book');
    let active=false, reading=preference('reader',0,[0,1,2]), hud=preference('hud',false);
    let motion=preference('motion',matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full',['reduced','full','off']);
    let tracked=null,source=preference('scenery','pack',['pack','local','fit']), battle=preference('battle','actor',['actor','flash','clear']);
    let mapMode=preference('minimap','trip',['trip','small','large','off']),map;
    let acting=preference('acting','scene',['scene','gesture','quiet']);
    let pace=preference('pace',1,[1,2,3]), clearRewards=null;
    function setPace(value){
        if(![1,2,3].includes(value))return;
        pace=value;
        remember('pace',value);
        for(const control of root.querySelectorAll('#avs-pace,[data-ac-speed]'))control.value=String(value);
    }
    const copies='[class*="avereth-combat-hud"], [class*="avereth-board"], [class*="avereth-party"], [class*="avereth-skill-detail"]';
    let page=null,origin=null,rev=null,frame=0,last='',returnTo=null,toast=0,pending=null,cleanup,clearScene,clearFx,prep=false;
    const modules={};
    const waits=presentation(by('avs-transit'),modules,stageSfx);
    const voice=dialogue(by('avs-field'));
    scene.addEventListener('click',voice.clear,true);
    let framing=null,pencil={},turn=null;
    let lastHead,lastStatus,poolMarkup='',renderedSource,pinSource,pinBlocked,covered=false;
    const transition=by('avs-transit'),bodyArea=by('avs-body');
    function clearBoard(){
        for(const a of scene.getAnimations({subtree:true}))a.cancel();
        scene.replaceChildren();
    }
    function syncCover(force=false){
        const hidden=document.hidden || !!page || !!waits.plan() || by('avs-motion').classList.contains('ac-playing');
        waits.cover(!!page);
        if(page)map?.clear();
        if(page?.key==='trade'&&turn?.atCounter)voice.dock(sheet.querySelector('.avs-title'));
        else if(page||waits.plan()||by('avs-motion').classList.contains('ac-playing'))voice.clear();
        else voice.dock();
        if(force || covered!==hidden)restActors(scene,hidden);
        covered=hidden;
    }
    function liveTurn(chat){
        if(!turn || turn.chat!==chat || chat[turn.index]!==turn.row || turn.row.mes!==turn.text ||
            chat.slice(turn.index+1).some(m=>m.is_user))return null;
        return turn;
    }
    function converse({chat,index,before,after,selection,events,combat}){
        const owner=liveTurn(chat);
        if(!owner||owner.index!==index||owner.hasLine||combat||record(owner.row)?.command?.llm||
            motion==='off'||selection?.kind==='go')return;
        const line=counterLine({chat,before,state:after,events,selection,content:content()},index);
        if(!line)return;
        owner.hasLine=true;
        owner.atCounter=['buy','sell','service'].includes(line.kind);
        owner.place=after.scene.at;
        voice.start({line,animate:motion==='full'&&!matchMedia('(prefers-reduced-motion: reduce)').matches,
            alive:()=>active&&origin===chat&&turn===owner&&chat[index]===owner.row&&owner.row.mes===owner.text&&
                !owner.row.avereth_inactive&&!owner.row.avereth_unplayed&&(!chat.at(-1)?.is_user||chat.at(-1)===owner.row)});
    }
    let fxMessage=null,fxIndex=-1,fxPlace=null,fxVisibility='';
    function notify(t){const note=by('avs-note');note.textContent=t;note.hidden=false;clearTimeout(toast);toast=setTimeout(()=>note.hidden=true,4400);}
    guardArea([root],{tell:notify});
    function close(){
        if(!page)return;
        page=null;cleanup?.();cleanup=null;book.replaceChildren();sheet.hidden=true;syncCover();schedule();
        if(returnTo?.isConnected)returnTo.focus({preventScroll:true});
        returnTo=null;
    }
    function tools(show){
        body.classList.toggle('avs-tools',show);
        by('avs-tools').setAttribute('aria-expanded',String(show));
        if(!show)composer.hub.close();
        actionBox.scrollTop=0;
    }
    function hub(key){
        close();tools(true);composer.hub.select(key);
        actionBox.scrollTop=0;
        if(key==='rest')by('avereth-rest')?.querySelector('select')?.focus({preventScroll:true});
    }
    function apiFor(state,model,blocked=composer.stageState().busy,head=projection.current(origin)){
        const chat=origin,revision=rev;
        const valid=()=>active && enabled() && context().chat===chat && projection.revision(chat)===revision;
        function request(fn) {
            if(!valid() || composer.stageState().busy){notify('Scene changed or turn in progress. Select again.');schedule();return false;}
            const ok=fn();
            if(ok){close();if(composer.selected() || by('send_textarea').value)edit();}else notify(by('avereth-action-status').textContent || 'Selection unavailable.');
            return !!ok;
        }
        const action=(key,...args)=>{
            if(key==='attackTarget'){if(!valid() || blocked || composer.stageState().busy)return false;close();prep=true;composer.actions.attackTarget(...args);schedule();return true;}
            return request(()=>composer.actions[key]?.(...args));
        };
        const closet=wardrobe(context(),tracked);
        const role=state.entities?.pc?.sheet?.class || state.creation?.class || model?.cls;
        const look=closet.read(role);
        const api={state,content:content(),chat,revision,blocked,turn:liveTurn(chat),motion,battle,pace,setPace,notify,open,close,composer,update:schedule,hub,action,
            returnToChat:()=>{if(valid())setActive(false);},
            look,lookFor:closet.read,profile:tracked,historyEnd:head.failures?.[0]?.index,
            begin:(text,cls,dress)=>request(()=>closet.submit(cls,dress,()=>composer.sendSystem(text))),
            art:f=>f.kind==='pc' ? rig(portrait(state,chat,{...f,role,look,stowed:true},content())) : residentArt(state,chat,f,content()),
            registration:id=>modules.guild?.registration?.(api,id),
            command:text=>request(()=>composer.sendSystem(text)),
            go:(key,quiet=scene.querySelector('.avs-doors .avs-sneak input')?.checked ?? !!composer.selected()?.selection?.stealth)=>action('travelKey',key,quiet),
            typed:(...args)=>request(()=>composer.proposeTyped(...args)),
            trade:{...composer.tradeHandlers,
                submit:(...args)=>request(()=>composer.tradeHandlers.submit(...args)),
                draftText:(...args)=>request(()=>composer.tradeHandlers.draftText(...args))},
            native:sel=>request(()=>{const el=by('avereth-action-composer').querySelector(sel);if(!el || el.disabled)return false;el.click();return true;})};
        return api;
    }
    function options(){
        book.innerHTML=`<div class="avs-settings"><h2>Display</h2>
          <label>Minimap <select id="avs-minimap"><option value="trip">Travel · left</option><option value="small">Small · right</option><option value="large">Large · by stats</option><option value="off">Off</option></select></label>
          <label>Everyday scenes <select id="avs-acting"><option value="scene">Gestures and light</option><option value="gesture">Gestures only</option><option value="quiet">Idle</option></select></label>
          <label>Combat narration <select id="avs-battle"><option value="actor">Characters · choreography</option><option value="flash">Spectacle · light and motion</option><option value="clear">Clear · calm sequence</option></select></label>
          <label>Tempo <select id="avs-pace"><option value="1">1 ×</option><option value="2">2 ×</option><option value="3">3 ×</option></select></label>
          <label>Move <select id="avs-tempo"><option value="full">Animated</option><option value="reduced">Reduced</option><option value="off">No motion</option></select></label>
          <label>Backgrounds <select id="avs-scenery"><option value="pack">Avereth III</option><option value="local">Prefer custom ST images</option><option value="fit">Fit custom ST images</option></select></label>
          <p>Figures illustrate the scene. Cards show names, stats and targets. Avereth scenery fills in missing images.</p>
          <p>♫ opens the mixer. The atlas shows routes and destinations. Read changes the width of the story column. HUD toggles classic displays.</p>
          <p>Esc closes the book. ST opens the classic view. This browser stores display and zoom settings if local storage is enabled.</p></div>`;
        const bind=(id,key,current,set)=>{
            const control=by('avs-'+id);
            control.value=current;
            control.onchange=()=>{
                const value=typeof current==='number'?Number(control.value):control.value;
                set(value);remember(key,value);stopFx();schedule();
            };
        };
        const minimap=by('avs-minimap');
        minimap.value=mapMode;
        minimap.onchange=()=>{mapMode=minimap.value;remember('minimap',mapMode);schedule();};
        bind('acting','acting',acting,v=>acting=v);
        bind('battle','battle',battle,v=>battle=v);
        by('avs-pace').value=String(pace);
        by('avs-pace').onchange=e=>setPace(Number(e.target.value));
        bind('tempo','motion',motion,v=>motion=v);
        bind('scenery','scenery',source,v=>source=v);
    }
    function mountPage(api,refresh=false){
        const {key,focus,memory}=page;
        const next={...api,book:key,focus,placeId:key==='atlas'?focus:null,memory};
        page.blocked=api.blocked;
        page.turn=api.turn;
        const mount=key==='atlas'?modules.atlas?.mountWorldBook:['quests','trade'].includes(key)?modules.guild?.mountGuild:modules.books?.mountBook;
        page.mount=mount;
        try {
            if(refresh && cleanup?.update){cleanup.update(next);return;}
            // A replacement view receives fresh handlers. Retain layout only in the same live book.
            const positions=refresh && key!=='atlas'?[book,...book.querySelectorAll('*')].filter(el=>el.scrollTop||el.scrollLeft)
                .map(el=>[el.className,el.scrollTop,el.scrollLeft]):[];
            cleanup?.();cleanup=null;book.replaceChildren();
            if(!mount){book.textContent='Book unavailable. Use the classic ST view.';return;}
            const handle=mount(book,next);
            if(typeof handle==='function')cleanup=handle;
            if(positions.length && key!=='atlas'){
                const elements=[book,...book.querySelectorAll('*')];
                for(const [name,y,x] of positions){
                    const el=elements.find(el=>el.className===name);
                    if(el){el.scrollTop=y;el.scrollLeft=x;}
                }
            }
        } catch(e) {
            cleanup?.();cleanup=null;
            console.warn('[Avereth] Book',e);
            book.textContent='Book unavailable. You can still use the classic ST view.';
        }
    }
    function open(key,focus,lastTrade){
        if(!active || !titles[key])return;
        if(key==='fight'){
            close();
            if(projection.current(context().chat).state.encounter)scene.querySelector('[data-avs-list]')?.focus({preventScroll:true});
            else {prep=!prep;schedule();}
            return;
        }
        const state=projection.current(context().chat).state;
        if(origin!==context().chat || rev!==projection.revision(origin)){schedule();return;}
        const api=apiFor(state,statusModel(state,content()));
        const restore=returnTo || document.activeElement;
        close();returnTo=restore;page={key,focus,memory:lastTrade ? {lastTrade} : {}};sheet.dataset.book=key;
        sheet.hidden=false;syncCover();by('avs-caption').textContent=titles[key];by('avs-back').focus({preventScroll:true});
        if(key==='options'){options();return;}
        mountPage(api);
    }
    function stopFx(){
        voice.clear();
        waits.cancel();
        stopResult();
    }
    function stopResult(){
        stageSfx.stop();
        fxMessage=null;fxIndex=-1;fxPlace=null;fxVisibility='';
        if(typeof clearFx==='function')clearFx();
        if(typeof clearRewards==='function')clearRewards();
        clearFx=clearRewards=null;
        by('avs-motion').replaceChildren();by('avs-rewards').replaceChildren();
    }
    function heading(state,m){
        const header=by('avs-place');
        if(!m || m.creation){header.textContent='Your adventure';header.removeAttribute('title');return;}
        const current=state.places?.[state.scene?.at]?.name;
        const {name,subtitle}=placeCaption(current);
        const trail=m.place.split(' · ');
        const detail=document.createElement('small');
        detail.textContent=[subtitle,...trail.slice(0,-1),m.clock.replace(/^Day /,'Day ')].filter(Boolean).join(' · ');
        header.replaceChildren(document.createTextNode(name || trail.at(-1)),detail);
        header.title=m.place;
    }
    function render(){
        const ok=enabled() && !!content();entry.hidden=!ok || active;
        const key=ok?profile():null;
        if(tracked!==key){
            tracked=key;
            const on=!!key && preference('active.'+key,false);
            if(on!==active){setActive(on);return;}
        }
        if(!ok && active){setActive(false);return;}
        if(!active)return;
        const chat=context().chat,revision=projection.revision(chat),head=projection.current(chat),state=head.state;
        const d=composer.stageState(state);
        const changed=origin!==chat || rev!==revision;
        const sameChat=origin===chat;
        let previous,combatPrior;
        if(changed){
            if(turn?.hasLine&&(head.failures?.length||state.encounter||state.entities?.pc?.status==='dead'||
                state.scene?.at!==turn.place))voice.clear();
            if(fxMessage && (chat[fxIndex]!==fxMessage || state.scene?.at!==fxPlace ||
                JSON.stringify(state.scene?.concealed || [])!==fxVisibility || chat.slice(fxIndex+1).some(row=>row.is_user)))stopResult();
            if(!sameChat){clearBoard();turn=null;close();stopFx();pending=null;tools(false);jump();by('avs-note').hidden=true;}
            // While the host resolves a submitted opening move, keep the same
            // stage until its receipt takes over, including through draft removal.
            if(origin!==chat || (!d.busy && !pending?.step) || pending?.combat)prep=false;
            origin=chat;rev=revision;last='';
        }
        if(changed || lastHead!==state){lastHead=state;lastStatus=statusModel(state,content());}
        const m=lastStatus,api=apiFor(state,m,d.busy,head);
        if(root.dataset.motion!==motion)root.dataset.motion=motion;
        const progress=phase(d.generating);
        api.scene=scene;
        api.routes=d.view?.routes;
        api.status=m;
        api.planning=!!state.encounter && !!d.busy && !d.draft && planning();
        if(origin!==pencil.chat || !state.encounter || pencil.id!==state.encounter.id || d.draft ||
            (d.busy && !api.planning))pencil={chat,id:state.encounter?.id};
        api.pencil=pencil;
        api.gesture=motion==='full' && acting!=='quiet' && !state.encounter &&
            !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? waits.gesture(chat) : '';
        // Read the outgoing pose before changing the backdrop, meters or board layout.
        const {fight,kind,key:signature}=sceneModel({mode:state.mode,encounter:state.encounter,dead:m?.dead,
            prep,controls:d,gesture:api.gesture,planning:api.planning,motion,combatReady:!!modules.combat});
        const hold=d.busy && !api.planning && !pending && !fxMessage && scene.querySelector('.avs-combat') && fight;
        const redraw=!hold && signature!==last;
        if(redraw && sameChat && motion==='full'){
            if(kind==='combat')combatPrior=camera(scene);
            else if(kind==='tableau' && !pending?.combat && !covered)previous=camera(scene);
        }
        if(root.dataset.acting!==acting)root.dataset.acting=acting;
        by('avs-again').disabled=d.busy || d.localOnly || !!d.draft;
        // Keep Neu at the right edge. Stopp appears beside it so a fast, deliberate
        // stop is never a different control under the previous click (guardArea).
        by('avs-stop').hidden=!d.generating;
        if(page && page.key!=='options' && (changed || page.blocked!==d.busy || page.turn!==api.turn || !page.mount))mountPage(api,true);
        // Once unlocked, a later unrelated lock must not reuse this receipt.
        if(!d.busy && turn?.verified)turn=null;
        if(changed || source!=='pack' || source!==renderedSource){
            setScenery(by('avs-land'),state,content(),source);
            renderedSource=source;
        }
        if(modules.atlas && !body.classList.contains('avs-routes')){
            body.classList.add('avs-routes');composer.hub.refresh();
        }
        body.classList.toggle('avs-selection',!!modules.combat);
        scene.inert=!!hold;
        if(!hold && (!last || changed)){
            by('avs-hud').hidden=!by('chat').querySelector(copies);
            heading(state,m);
            const meters=by('avs-pools'),markup=pools(m,state,api.content);
            if(poolMarkup!==markup){meters.innerHTML=markup;poolMarkup=markup;}
        }
        if(!hold && (!last || pinSource!==modules.guild || pinBlocked!==d.busy)){
            pinSource=modules.guild;pinBlocked=d.busy;
            const pin=by('avs-pin');pin.replaceChildren();
            if(m && !m.creation)pinSource?.questPin(pin,api);
        }
        if(redraw){
            last=signature;
            root.classList.toggle('avs-fighting',fight);
            const fightButton=root.querySelector('nav [data-avs-open="fight"]');
            fightButton.disabled=!!m?.dead;
            fightButton.setAttribute('aria-pressed',String(fight));
            by('avs-pools').hidden=!poolMarkup || !!(state.encounter && kind==='combat');
            const prev=scene.querySelector(':focus')?.getAttribute('data-avs-skill');
            if(typeof clearScene==='function')clearScene();clearScene=null;
            if(kind==='creation'){clearBoard();clearScene=creation(scene,api);}
            else if(kind==='combat'){
                clearScene=modules.combat.renderCombat(scene,api,d,combatPrior);
                if(prev)scene.querySelector('[data-avs-skill="'+CSS.escape(prev)+'"]')?.focus({preventScroll:true});
            }else if(m){
                clearScene=tableau(scene,api,m);
                if(previous)bridge(scene,previous,api);
            }else clearBoard();
        }
        if(pending && modules.combat && Object.hasOwn(modules,'rewards')){
            const receipt=pending;pending=null;
            if(receipt.chat===chat && receipt.message===chat[receipt.index] && !chat.slice(receipt.index+1).some(row=>row.is_user)){
                if(fxMessage)stopResult();
                fxMessage=receipt.message;fxIndex=receipt.index;fxPlace=state.scene?.at;
                fxVisibility=JSON.stringify(state.scene?.concealed || []);
                const view={...api,receipt,before:receipt.before,framing:framing||previous,
                    motion:receipt.quiet?'off':motion,sfx:stageSfx.scope(),silence:()=>stageSfx.stop(),
                    onReward:m=>{const name=rewardCue(m);if(name && !receipt.quiet)stageSfx.play(name);}};
                framing=null;
                const onBattleEnd=()=>{
                    if(!active || fxMessage!==receipt.message || chat[receipt.index]!==fxMessage || origin!==chat)return;
                    syncCover();
                    clearRewards=modules.rewards?.playRewards(by('avs-rewards'),
                        document.hidden?{...view,motion:'off',onReward:null}:view);
                };
                // A quiet purchase may continue at the same stall immediately. Never reopen on
                // narration, replay, an intervening input, or over a different book.
                const order=receipt.selection;
                if(!page && !receipt.narrated && order?.kind==='trade.accept' && record(receipt.message)?.action_input?.tradeRoutine
                    && record(receipt.message)?.command?.panels?.[0]?.match(/^\[SYSTEM \/\/ (?:TRADE|HANDEL)\]/)
                    && order.at===state.scene.at && modules.guild?.mountGuild) {
                    open('trade',order.party,order);
                }
                if(receipt.step) {
                    if(!receipt.quiet)clearFx=playStep(scene,view);
                } else if(receipt.combat)clearFx=modules.combat.playResult(by('avs-motion'),{...view,onBattleEnd});
                else if(receipt.capture){
                    if(!receipt.quiet)clearFx=playCapture(by('avs-motion'),view);
                    onBattleEnd();
                } else if(receipt.counter){
                    const delta=receipt.events.filter(e=>e.t==='coin.changed' && e.d.id==='pc').reduce((n,e)=>n+e.d.delta,0);
                    notify((delta>0?'Sold · +':'Purchased · ')+delta+' Gold · '+state.entities.pc.sheet.gold+' left');
                } else onBattleEnd();
                // U38-06 (.321): leaving arrows behind is said once, briefly (a toast, no dialog), after the result
                if(receipt.left && !receipt.quiet)notify(receipt.left);
            }
        }
        if(progress || mapMode!=='off' && mapMode!=='trip')alignTransit();
        waits.update(api,progress);
        syncCover(redraw);
        if(modules.pocket && !map)map=modules.pocket.pocket();
        const plan=waits.plan(),stopping=!!state.scene?.passage && !!transition.querySelector('.avv-journey');
        if(map && !page && mapMode!=='off' && (mapMode!=='trip' || plan || stopping) && !fight && m && !m.creation && !m.dead &&
            !by('avs-motion').firstElementChild && !transition.querySelector('.avi-counter') && (plan || stopping || !transition.querySelector('.avv-journey'))){
            const host=!plan && mapMode==='large'?by('avs-pools'):by('avs-field');
            host.style.setProperty('--ap-top',transition.style.top);
            map.draw(host,plan?{...api,state:waits.departure()}:api,mapMode,plan,()=>{
                mapMode='off';remember('minimap',mapMode);map.clear();by('avs-options').focus({preventScroll:true});
            });
        }else map?.clear();
        const running=by('avs-motion').querySelector('.ac-working');
        if(running && running.textContent!==(progress || ''))running.textContent=progress || '';
    }
    function alignTransit(){
        const top=bodyArea.offsetTop+'px';
        if(transition.style.top!==top)transition.style.top=top;
    }
    function safeRender(){frame=0;try{render();}catch(e){console.warn('[Avereth] Stage',e);if(active)setActive(false);}}
    function schedule(){if(!frame)frame=stageClock.request(safeRender);}
    function size(){
        if(!active)return;
        const height=Math.ceil(by('form_sheld').getBoundingClientRect().height)+'px';
        if(height===body.style.getPropertyValue('--avs-foot'))return;
        // The composer can grow *after* action selection, even after a
        // new set of figures has already started its camera transition.
        const area=by('avs-motion').querySelector('.ac-cinema') || scene;
        const prior=motion==='full' && !document.hidden?camera(area):null;
        body.style.setProperty('--avs-foot',height);
        bridge(area,prior,{motion,pace},465);
    }
    const observer=new ResizeObserver(entries=>{
        if(!active)return;
        if(entries.some(entry=>entry.target===bodyArea))alignTransit();
        if(entries.some(entry=>entry.target!==bodyArea))size();
    });
    // The host and persistence continue while hidden. Retire a transient
    // battle instead of playing stale attacks and sounds on focus. A journey
    // still waiting for its own reply keeps its painted cover.
    let paused=[];
    document.addEventListener('visibilitychange',()=>{
        if(!active)return;
        if(document.hidden){
            framing=null;
            if(pending)pending.quiet=true;
            syncCover();
            clearFx?.finish?.();
            paused=root.getAnimations({subtree:true}).filter(a=>a.playState==='running');
            for(const a of paused)a.pause();
        }else{
            for(const a of paused)if(a.playState==='paused' && a.effect?.target?.isConnected)a.play();
            paused=[];
            schedule();
        }
    });
    function jump(){
        stageClock.request(()=>{if(active)by('chat').scrollTop=by('chat').scrollHeight;});
    }
    function read(){
        body.dataset.avsRead=String(reading);
        by('avs-read').textContent=['Read ＋','Collapse','Read ↗'][reading];
        if(reading===2)dock.prepend(reader);else root.append(reader);
        by('chat').inert=reading===2;
    }
    function setActive(on){
        showHud(hud);active=on;entry.hidden=on || !enabled();root.hidden=!on;body.classList.toggle('avs-active',on);
        if(on){
            for(const [key,load] of Object.entries(loaders))if(!modules[key])load().then(mod=>{modules[key]=mod;schedule();}).catch(e=>{modules[key]=null;schedule();console.warn('[Avereth] '+key,e);});
            actionBox.prepend(line);observer.observe(by('form_sheld'));observer.observe(bodyArea);read();size();jump();by('avs-exit').focus({preventScroll:true});
        }else{
            clearTimeout(toast);
            turn=null;close();stopFx();map?.clear();pencil={};if(typeof clearScene==='function')clearScene();clearScene=null;
            origin=rev=pending=framing=lastHead=lastStatus=null;paused=[];last=poolMarkup='';clearBoard();observer.disconnect();
            for(const id of ['avs-place','avs-pin','avs-note','avs-pools'])by(id).replaceChildren();
            by('avs-note').hidden=true;by('avs-place').removeAttribute('title');setScenery(by('avs-land'),null);stageSfx.dispose();
            body.classList.remove('avs-tools','avs-audio','avs-fold-hud','avs-routes','avs-selection');body.style.removeProperty('--avs-foot');delete body.dataset.avsRead;
            actionBox.insertBefore(line,home);root.append(reader);by('chat').inert=false;entry.focus({preventScroll:true});
        }
        composer.refresh();schedule();
    }
    function choose(on){
        if(!enabled())return;
        tracked=profile();
        if(tracked)remember('active.'+tracked,on);
        setActive(on);
    }
    entry.onclick=()=>choose(true);
    by('avs-exit').onclick=()=>choose(false);
    by('avs-back').onclick=close;
    by('avs-tools').onclick=()=>tools(!body.classList.contains('avs-tools'));
    by('avs-options').onclick=()=>open('options');
    by('avs-read').onclick=()=>{reading=(reading+1)%3;remember('reader',reading);read();};
    function showHud(value){
        body.classList.toggle('avs-fold-hud',!value);
        by('avs-hud').setAttribute('aria-pressed',String(value));
    }
    by('avs-hud').onclick=()=>{hud=!hud;remember('hud',hud);showHud(hud);};
    const mix=document.createElement('div');mix.id='avs-mix';
    mix.innerHTML='<label for="avs-level">Effects</label><input id="avs-level" type="range" min="0" max="100"><output for="avs-level"></output><button type="button" aria-label="Mute effects">Mute</button><button type="button">Preview</button>';
    by('avereth-atmosphere').after(mix);
    const volume=by('avs-level'),[mute,preview]=mix.querySelectorAll('button');
    function meters(){
        volume.value=String(stageSfx.volume);
        mix.querySelector('output').value=stageSfx.volume+' %';
        mute.setAttribute('aria-pressed',String(stageSfx.muted));
        preview.disabled=stageSfx.muted || !stageSfx.volume;
    }
    const unlock=()=>{if(active || document.activeElement===entry)stageSfx.unlock();};
    document.addEventListener('pointerdown',unlock,true);
    document.addEventListener('keydown',unlock,true);
    volume.oninput=()=>{stageSfx.setVolume(volume.value);meters();};
    mute.onclick=()=>{stageSfx.setMuted(!stageSfx.muted);meters();unlock();};
    preview.onclick=()=>stageSfx.play('ward');
    meters();
    by('avs-sound').onclick=()=>{body.classList.toggle('avs-audio');actionBox.scrollTop=0;};
    by('avs-stop').onclick=()=>by('mes_stop')?.click();
    by('avs-again').onclick=e=>{if(e.detail<=1 && !composer.stageState().busy && !composer.selected())by('option_regenerate')?.click();};
    root.addEventListener('click',e=>{const button=e.target.closest('[data-avs-open]');if(button)open(button.dataset.avsOpen,button.dataset.avsFocus);});
    document.addEventListener('keydown',e=>{
        if(!active || e.isComposing)return;
        if(page && e.key==='Escape'){
            e.preventDefault();e.stopImmediatePropagation();
            if(cleanup?.escape?.())return;
            const confirm=book.querySelector('.bb-shade');
            if(confirm)confirm.querySelector('button')?.click();
            else close();
        }
    },true);
    root.addEventListener('keydown',e=>{
        if(page || e.ctrlKey || e.metaKey || e.altKey || e.repeat || !/^[1-9]$/.test(e.key)
            || e.target.closest('input,textarea,select,[contenteditable=true]'))return;
        const skill=scene.querySelector('[data-avs-skill="'+e.key+'"]');
        if(skill){e.preventDefault();e.stopPropagation();skill.click();}
    });
    composer.onStageUpdate(schedule);schedule();
    return {schedule,
    isActive(){return active;},
    start(chat,index){
        if(!active || origin!==chat)return;
        stopFx();pending=null;pencil={};framing=null;
        const row=chat[index];
        turn=row?.is_user?{chat,index,row,text:row.mes}:null;
        waits.start(chat,index);schedule();
    },
    accept(chat,index){
        const leave=waits.accept(chat,index);
        if(leave)return ()=>{leave();schedule();};
    },
    settle(chat,index){
        if(!active || origin!==chat)return;
        const receipt=record(chat[index]);
        const ok=receipt?.extraction?.status==='applied' && !receipt.extraction.partial;
        if(!ok){voice.clear();turn=null;pencil={};last='';}
        else if(liveTurn(chat) && index===turn.index+1){
            const reply=chat[index],text=reply.mes,swipe=reply.swipe_id;
            turn.verified=()=>liveTurn(chat)?.row===chat[index-1] && chat.length===index+1 &&
                chat[index]===reply && reply.mes===text && reply.swipe_id===swipe &&
                record(reply)?.extraction?.status==='applied' && !projection.current(chat).failures?.length;
        }else {voice.clear();turn=null;}
        if(ok && projection.current(chat).failures?.length)waits.cancel();
        else waits.end(chat,index,receipt);
        schedule();
    },
    reset(){turn=pending=framing=null;pencil={};prep=false;stopFx();close();last='';schedule();},
    book(chat,index,narrated=false){
        if(!active || origin!==chat || index<0)return;
        try{
            const r=record(chat[index]);
            const events=r?.events || [],opened=r?.reply_view?.opened;
            const combat=!!opened || events.some(e=>e.t==='outcome.recorded' && e.d?.outcome?.kind==='combat');
            const step=!combat && chat[index].is_user && events.some(e=>e.t==='scene.position') &&
                events.some(e=>e.t==='cmd.interpreted' && e.d.commands?.some(c=>c.type==='move'));
            const localWalk=!narrated && !!r?.travel_local && events.some(e=>e.t==='scene.moved' && e.d.at===r.travel_local.to);
            const capture=events.find(e=>e.t==='check.recorded' && e.d.aim==='catch' && e.d.by==='engine')?.d;
            const display=step || combat || capture || events.some(e=>['xp.changed','level.up','dungeon.cleared','quest.status','coin.changed',
                'guild.registered','guild.promoted','encounter.ended','skill.learned','skill.evolved','class.evolved','passive.gained','object.moved',
                'object.created','decision.opened'].includes(e.t));
            // U38-06 (.321): an ordinary walk away (no result to play) still says, once, that his arrows stay behind
            const leaving=events.some(e=>e.t==='scene.moved');
            if(!display && !narrated && !leaving &&!events.some(e=>['transaction.completed','service.granted','board.shown'].includes(e.t))){waits.cancel();return;}
            const before=projection.before(chat,index),after=projection.before(chat,index+1);
            if(before.failures?.length || after.failures?.length)return;
            const left=leaving && !document.hidden && modules.rewards?.arrowsLeft?.(before.state,after.state,events) || null;
            if(left && !display)notify(left);
            if(!display && !narrated && !localWalk && !events.some(e=>['transaction.completed','service.granted','board.shown'].includes(e.t))){waits.cancel();return;}
            const receipt={chat,index,message:chat[index],events,opened,combat,step,capture,localWalk,previousRevision:rev,
                selection:r?.action_input?.selection,narrated,before:before.state,after:after.state};
            if(chat[index].is_user){
                waits.commit(receipt);
                try{converse(receipt);}catch(e){voice.clear();console.warn('[Avereth] Speech bubble',e);}
            }
            if(display){
                receipt.counter=!narrated && r?.action_input?.tradeRoutine && receipt.selection?.kind==='trade.accept'
                    && before.state.scene.at===after.state.scene.at && events.some(e=>e.t==='transaction.completed');
                receipt.quiet=document.hidden || receipt.counter;
                receipt.left=left;
                if(combat && motion==='full' && !document.hidden)framing=camera(scene);
                pending=receipt;
            }
            schedule();
        }catch(e){console.warn('[Avereth] Result',e);}
    }};
}

// A completed local step may leave the hero in the same screen slot. Show the
// booked direction and distance even when the camera needs no translation.
export function playStep(scene,{receipt,before,motion,pace}) {
    if(motion==='off' || before.scene.at!==receipt.after.scene.at)return;
    const bands=['ENGAGED','SHORT','MEDIUM','LONG'];
    const moved=receipt.events.filter(e=>e.t==='scene.position').map(({d})=>{
        const a=before.scene.positions[d.id]?.band,b=receipt.after.scene.positions[d.id]?.band;
        return bands.includes(a) && bands.includes(b) && a!==b && {id:d.id,a,b};
    }).filter(Boolean);
    if(!moved.length)return;
    const {a,b}=moved[0],distance=bands.indexOf(a)-bands.indexOf(b);
    const cue=document.createElement('span');
    cue.className='avs-step-receipt';
    cue.textContent=(Math.abs(distance)>1?'Sprint':'Step')+' · '+a+' → '+b;
    scene.append(cue);
    const actors=[];
    if(motion==='full' && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
        for(const el of scene.querySelectorAll('[data-continuity]')){
            const pc=el.dataset.continuity==='pc';
            if(!pc && !moved.some(x=>x.id===el.dataset.continuity))continue;
            const dx=(pc?-1:1)*distance*27;
            actors.push(el.animate([{translate:dx+'px 0'},{translate:dx/2+'px -4px'},{translate:'0px 0'}],
                {duration:520/Math.sqrt(pace),easing:'ease-out'}));
        }
    }
    const timer=setTimeout(()=>cue.remove(),1050/Math.sqrt(pace));
    return ()=>{clearTimeout(timer);cue.remove();for(const a of actors)a.cancel();};
}

function playCapture(host,{receipt,before,chat,content,motion,pace}) {
    const {success,target}=receipt.capture;
    const animal=before.entities[target];
    const cue=document.createElement('div');
    cue.className='avs-capture';
    const label=document.createElement('strong');
    label.textContent=(success?'Caught alive':'Capture failed')+(animal?.species?' · '+animal.species:'');
    const art=document.createElement('div'),net=document.createElement('span');
    if(animal)art.innerHTML=residentArt(before,chat,{id:target,kind:'creature',label:animal.species},content);
    cue.append(art,net,label);
    host.append(cue);
    const speed=Math.sqrt(pace);
    const end=success?'translate(0,0) scale(1)':'translate(-55%,18%) scale(.66,.38)';
    net.style.transform=end;
    if(motion==='full' && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        const timing={duration:780/speed,easing:'ease-out'};
        net.animate([{transform:'translate(-90%,-32%) scale(.2)'},{transform:'translate(-16%,-28%) scale(1.12)'},{transform:end}],timing);
        art.animate([{transform:'none'},{transform:'translateY(-8%)'},
            {transform:success?'scale(.93)':'translate(42%,-14%)'},{transform:'none'}],timing);
    }
    const timer=setTimeout(()=>cue.remove(),Math.max(1450,2050/speed));
    return ()=>{clearTimeout(timer);cue.remove();};
}
