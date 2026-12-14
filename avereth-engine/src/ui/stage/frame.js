import { statusModel } from '../model/status.js';
import { placeClass } from '../model/atmosphere.js';
import { sceneBackgroundState } from '../view/background_layer.js';
import { guardArea } from '../view/guard.js';
import { art,landscape } from './figures.js';
import { placeCaption } from './atlas-model.js';
import { nav,titles,pools,tableau,creation } from './surface.js';

const by=id=>document.getElementById(id);
const sections=['atlas','quests','character','inventory','people','trade','chronicle','fight'];
const loaders={atlas:()=>import('./atlas.js'),guild:()=>import('./guild.js'),combat:()=>import('./combat.js'),books:()=>import('./books.js')};

// A reversible layout around the host's actual editor, message list and action composer.
// Only ephemeral view preferences live here. The selected action stays in the composer.
export function installStage({context,composer,enabled,projection,content,record}) {
    if(!composer || by('avs-stage'))return;
    const body=document.body, entry=document.createElement('button');
    entry.id='avs-enter';entry.type='button';entry.textContent='✦ Bühne';entry.hidden=true;
    by('avereth-action-status').before(entry);
    const root=document.createElement('section');
    root.id='avs-stage';root.hidden=true;root.setAttribute('aria-label','Avereth');
    root.innerHTML=`<header class="avs-head"><strong>Avereth</strong><nav>${nav(sections)}</nav>
      <button id="avs-sound" title="Musik und Umgebung" aria-label="Musik und Umgebung">♫</button>
      <button id="avs-options" aria-label="Bühnenbild" title="Bühnenbild">⚙</button>
      <button id="avs-exit" title="Zurück zu SillyTavern">ST</button></header>
      <div id="avs-field"><div id="avs-land"></div>
        <div class="avs-ribbon"><button data-avs-open="atlas" id="avs-place"></button><div id="avs-pin"></div></div>
        <div id="avs-body"><aside id="avs-pools"></aside><div id="avs-scene"></div></div>
        <div id="avs-motion"></div>
      </div>
      <div id="avs-reader"><button id="avs-read"></button><button id="avs-hud" title="Kampfdetails in den Nachrichten ein- oder ausblenden" aria-pressed="true">HUD</button><button id="avs-stop">■ Stopp</button><button id="avs-again" title="Letzte Antwort in SillyTavern neu generieren">↻ Neu</button></div>
      <div id="avs-dock"><button id="avs-tools" aria-expanded="false">Werkzeuge</button></div>
      <div id="avs-note" role="status" hidden></div>
      <div class="avs-sheet" role="dialog" aria-labelledby="avs-caption" hidden><div class="avs-title"><strong id="avs-caption"></strong>
      <button id="avs-back" aria-label="Buch schließen">Zurück ×</button></div><div id="avs-book"></div></div>`;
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
    let active=false,reading=0,motion=matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full',style='paint';
    let page=null,origin=null,rev=null,frame=0,last='',returnTo=null,toast=0,pending=null,cleanup,clearScene,clearFx,prep=false;
    const modules={};
    let fxMessage=null,fxIndex=-1,fxPlace=null,fxVisibility='';
    function notify(t){const note=by('avs-note');note.textContent=t;note.hidden=false;clearTimeout(toast);toast=setTimeout(()=>note.hidden=true,4400);}
    guardArea([root],{tell:notify});
    function close(){
        if(!page)return;
        page=null;cleanup?.();cleanup=null;book.replaceChildren();sheet.hidden=true;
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
    function apiFor(state,model){
        const chat=origin,revision=rev,blocked=composer.stageState().busy;
        const valid=()=>active && enabled() && context().chat===chat && projection.revision(chat)===revision;
        function request(fn) {
            if(!valid() || composer.stageState().busy){notify('Szene geändert oder Zug läuft. Bitte erneut wählen.');schedule();return false;}
            const ok=fn();
            if(ok){close();if(composer.selected() || by('send_textarea').value)edit();}else notify(by('avereth-action-status').textContent || 'Auswahl derzeit nicht möglich.');
            return !!ok;
        }
        const action=(key,...args)=>{
            if(key==='attackTarget'){if(!valid() || blocked)return false;close();prep=true;composer.actions.attackTarget(...args);schedule();return true;}
            return request(()=>composer.actions[key]?.(...args));
        };
        return {state,content:content(),chat,revision,blocked,motion,notify,open,close,composer,update:schedule,hub,action,
            art:f=>art(f.kind==='pc'?{...f,label:model?.cls || f.label}:f,style),
            command:text=>request(()=>composer.sendSystem(text)),
            go:(key,quiet)=>action('travelKey',key,quiet),
            typed:(...args)=>request(()=>composer.proposeTyped(...args)),
            trade:{...composer.tradeHandlers,
                submit:(...args)=>request(()=>composer.tradeHandlers.submit(...args)),
                draftText:(...args)=>request(()=>composer.tradeHandlers.draftText(...args))},
            native:sel=>request(()=>{const el=by('avereth-action-composer').querySelector(sel);if(!el || el.disabled)return false;el.click();return true;})};
    }
    function options(){
        book.innerHTML=`<div class="avs-settings"><h2>Darstellung</h2>
          <label>Ergebnisse <select id="avs-tempo"><option value="full">Ruhig animiert</option><option value="reduced">Reduziert</option><option value="off">Ohne Bewegung</option></select></label>
          <label>Figuren <select id="avs-art"><option value="paint">Gemalte Miniaturen</option><option value="ink">Schattenrisse</option></select></label>
          <p>Figuren und Ersatzkulissen illustrieren die Szene. Namen, Werte und Ziele stehen auf den Karten. Eigene zugeordnete ST-Bilder haben Vorrang.</p>
          <p>♫ öffnet den vorhandenen Tonmischer. Unter Werkzeuge findest du alle bisherigen Aktionsreiter, darunter Rast und Reise.</p>
          <p>„Lesen“ vergrößert oder schließt die Erzählspalte. Bearbeiten und Wischen bleiben in der Nachricht. ↻ Neu erzeugt eine Antwort. Mit ST kehrst du jederzeit zurück.</p>
          <p>Esc schließt ein Buch. Die Auswahl der Darstellung gilt bis zum Neuladen.</p></div>`;
        by('avs-tempo').value=motion;by('avs-art').value=style;
        by('avs-tempo').onchange=e=>{motion=e.target.value;stopFx();schedule();};
        by('avs-art').onchange=e=>{style=e.target.value;schedule();};
    }
    function open(key,focus){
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
        close();returnTo=restore;page={key,focus,blocked:api.blocked};
        sheet.hidden=false;by('avs-caption').textContent=titles[key];by('avs-back').focus({preventScroll:true});
        if(key==='options'){options();return;}
        const mount=key==='atlas'?modules.atlas?.mountAtlas:['quests','trade'].includes(key)?modules.guild?.mountGuild:modules.books?.mountBook;
        try{
            if(!mount){book.textContent='Buch derzeit nicht verfügbar. Verwende die bisherigen Reiter unter Werkzeuge.';return;}
            const handle=mount(book,{...api,book:key,focus,placeId:key==='atlas'?focus:null});
            if(typeof handle==='function')cleanup=handle;
        }catch(e){console.warn('[Avereth] Buch',e);book.textContent='Dieses Buch konnte nicht geladen werden. Die bisherigen Reiter bleiben unter Werkzeuge erreichbar.';}
    }
    function stopFx(){fxMessage=null;fxIndex=-1;fxPlace=null;fxVisibility='';if(typeof clearFx==='function')clearFx();clearFx=null;by('avs-motion').replaceChildren();}
    function heading(state,m){
        const header=by('avs-place');
        if(!m || m.creation){header.textContent='Dein Abenteuer';header.removeAttribute('title');return;}
        const current=state.places?.[state.scene?.at]?.name;
        const {name,subtitle}=placeCaption(current);
        const trail=m.place.split(' · ');
        const detail=document.createElement('small');
        detail.textContent=[subtitle,...trail.slice(0,-1),m.clock.replace(/^Day /,'Tag ')].filter(Boolean).join(' · ');
        header.replaceChildren(document.createTextNode(name || trail.at(-1)),detail);
        header.title=m.place;
    }
    function backdrop(state){
        const el=by('avs-land'),bg=sceneBackgroundState();
        const pic=bg.on && bg.shown?.place===state.scene?.at ? bg.shown.url : null;
        const cls=state.scene?.at?placeClass(state,content()):null;
        const i=landscape(cls,state.places?.[state.scene?.at]?.name);
        el.dataset.scene=pic?'local':String(i);el.title=pic?'ST-Medium':'Illustrative Ersatzkulisse';
        el.style.backgroundImage=pic?'url('+JSON.stringify(pic)+')':'';
        const center=n=>n?'max(151.5cqw,151.5cqh)':'max(50.5cqw,50.5cqh)';
        el.style.backgroundPosition=pic?'center':'calc(50cqw - '+center(i%2)+') calc(50cqh - '+center(i%4>1)+')';
    }
    function render(){
        const ok=enabled() && !!content();entry.hidden=!ok || active;
        if(!ok && active)setActive(false);
        if(!active)return;
        const chat=context().chat,revision=projection.revision(chat),state=projection.current(chat).state;
        const changed=origin!==chat || rev!==revision;
        if(changed){
            if(fxMessage && (chat[fxIndex]!==fxMessage || state.scene?.at!==fxPlace ||
                JSON.stringify(state.scene?.concealed || [])!==fxVisibility || chat.slice(fxIndex+1).some(row=>row.is_user)))stopFx();
            close();if(origin!==chat){stopFx();pending=null;tools(false);jump();by('avs-note').hidden=true;}
            prep=false;origin=chat;rev=revision;last='';
        }
        const m=statusModel(state,content()),api=apiFor(state,m),d=composer.stageState();
        root.dataset.motion=motion;
        by('avs-again').disabled=d.busy || !!d.draft;
        // Keep Neu at the right edge. Stopp appears beside it so a fast, deliberate
        // stop is never a different control under the previous click (guardArea).
        by('avs-stop').hidden=!d.generating;
        if(page && page.blocked!==d.busy && page.key!=='options')open(page.key,page.focus);
        backdrop(state);
        const fight=!!state.encounter || prep;
        const signature=JSON.stringify([d.choice,d.minor,d.direction,d.draft?.selection,d.busy,prep,motion,style,Object.keys(modules)]);
        if(signature!==last){
            last=signature;
            root.classList.toggle('avs-fighting',fight);
            by('avs-hud').hidden=!by('chat').querySelector('[class*="avereth-combat-hud"]');
            root.querySelector('nav [data-avs-open="fight"]').setAttribute('aria-pressed',String(fight));
            heading(state,m);
            const pin=by('avs-pin');pin.replaceChildren();
            if(m && !m.creation)modules.guild?.questPin(pin,api);
            const meters=by('avs-pools'),markup=pools(m);
            if(meters.innerHTML!==markup)meters.innerHTML=markup;
            meters.hidden=!markup;
            const prev=scene.querySelector(':focus')?.getAttribute('data-avs-skill');
            if(typeof clearScene==='function')clearScene();clearScene=null;
            if(!fight || !modules.combat)scene.replaceChildren();
            if(state.mode==='creation')creation(scene,api);
            else if(fight && modules.combat){
                clearScene=modules.combat.renderCombat(scene,api);
                if(prev)scene.querySelector('[data-avs-skill="'+CSS.escape(prev)+'"]')?.focus({preventScroll:true});
            }else if(m)tableau(scene,api,m);
        }
        if(pending && modules.combat){
            const receipt=pending;pending=null;
            if(receipt.chat===chat && receipt.message===chat[receipt.index]){
                stopFx();
                fxMessage=receipt.message;fxIndex=receipt.index;fxPlace=state.scene?.at;
                fxVisibility=JSON.stringify(state.scene?.concealed || []);
                clearFx=modules.combat.playResult(by('avs-motion'),{...api,receipt,before:receipt.before});
            }
        }
    }
    function safeRender(){frame=0;try{render();}catch(e){console.warn('[Avereth] Bühne',e);if(active)setActive(false);}}
    function schedule(){if(!frame)frame=requestAnimationFrame(safeRender);}
    function size(){
        if(active)body.style.setProperty('--avs-foot',Math.ceil(by('form_sheld').getBoundingClientRect().height)+'px');
    }
    const observer=new ResizeObserver(size);
    function jump(){
        requestAnimationFrame(()=>{if(active)by('chat').scrollTop=by('chat').scrollHeight;});
    }
    function read(){
        body.dataset.avsRead=String(reading);
        by('avs-read').textContent=['Lesen ＋','Einklappen','Lesen ↗'][reading];
        if(reading===2)dock.prepend(reader);else root.append(reader);
        by('chat').inert=reading===2;
    }
    function setActive(on){
        by('avs-hud').setAttribute('aria-pressed','true');active=on;entry.hidden=on || !enabled();root.hidden=!on;body.classList.toggle('avs-active',on);
        if(on){
            for(const [key,load] of Object.entries(loaders))if(!modules[key])load().then(mod=>{modules[key]=mod;schedule();}).catch(e=>console.warn('[Avereth] '+key,e));
            actionBox.prepend(line);observer.observe(by('form_sheld'));read();size();jump();by('avs-exit').focus({preventScroll:true});
        }else{
            close();stopFx();if(typeof clearScene==='function')clearScene();clearScene=null;
            origin=rev=pending=null;last='';scene.replaceChildren();observer.disconnect();
            for(const id of ['avs-place','avs-pin','avs-note','avs-pools'])by(id).replaceChildren();
            by('avs-note').hidden=true;by('avs-place').removeAttribute('title');by('avs-land').style.backgroundImage='';
            body.classList.remove('avs-tools','avs-audio','avs-fold-hud');body.style.removeProperty('--avs-foot');delete body.dataset.avsRead;
            actionBox.insertBefore(line,home);root.append(reader);by('chat').inert=false;entry.focus({preventScroll:true});
        }
        composer.refresh();schedule();
    }
    entry.onclick=()=>setActive(true);
    by('avs-exit').onclick=()=>setActive(false);
    by('avs-back').onclick=close;
    by('avs-tools').onclick=()=>tools(!body.classList.contains('avs-tools'));
    by('avs-options').onclick=()=>open('options');
    by('avs-read').onclick=()=>{reading=(reading+1)%3;read();};
    by('avs-hud').onclick=()=>{by('avs-hud').setAttribute('aria-pressed',String(!body.classList.toggle('avs-fold-hud')));};
    by('avs-sound').onclick=()=>{body.classList.toggle('avs-audio');if(by('avereth-atmosphere').hidden)notify('Keine Audiobibliothek verbunden. Medien in den Avereth-Einstellungen einrichten.');};
    by('avs-stop').onclick=()=>by('mes_stop')?.click();
    by('avs-again').onclick=e=>{if(e.detail<=1 && !composer.stageState().busy && !composer.selected())by('option_regenerate')?.click();};
    root.addEventListener('click',e=>{const key=e.target.closest('[data-avs-open]')?.dataset.avsOpen;if(key)open(key);});
    document.addEventListener('keydown',e=>{
        if(!active || e.isComposing)return;
        if(page && e.key==='Escape'){
            e.preventDefault();e.stopImmediatePropagation();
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
    return {schedule,reset(){pending=null;stopFx();close();last='';schedule();},book(chat,index){
        if(!active || origin!==chat || index<0)return;
        try{
            const r=record(chat[index]);
            const events=r?.events || [],opened=r?.reply_view?.opened;
            if(!opened && !events.some(e=>e.t==='outcome.recorded' && e.d?.outcome?.kind==='combat'))return;
            pending={chat,index,message:chat[index],events,opened,previousRevision:rev,before:projection.before(chat,index).state};schedule();
        }catch(e){console.warn('[Avereth] Ergebnis',e);}
    }};
}
