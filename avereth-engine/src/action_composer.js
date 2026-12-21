import { localOnlyNotice } from './action_status.js';
import { sheetSneakPct } from './derived.js';
import { installPartyPanel } from './ui_party.js';
import { travelOptions, travelById, stealthOf, OUT_SHOWN } from './v4/travel_options.js';
import { tradePartners } from './trade_input.js';
import { installHub } from './ui/view/hub.js';
import { restPlaceLine } from './ui/model/rest.js';
import { pausePlan } from './v4/stays.js';
import { engineMinutes, restPreview } from './v4/commands.js';
import { systemPreview, FOES } from './ui/model/system_actions.js';
import { adminBlocked } from './v4/native_actions.js';
import { talkDraft, teachDraft } from './ui/model/people.js';
import { attackTargetHere } from './v4/scene_handles.js';
import { knownHandle as sceneHandle } from './ui/model/visibility.js';
import { dungeonOf } from './v4/dungeon.js';
import { fieldOptions } from './v4/field.js';
import { tradeObject } from './v4/trade.js';
import {availableActions,validateActionSelection,actionPrefix,actionInputOf,actionLabel,actionBands} from './action_input.js';
import {surrenderAssets,negotiators,describeTerms} from './v4/surrender.js';
import {skillOf} from './content.js';
import {combatSlot} from './combat.js';
import {installTradePanel} from './ui_trade.js';
import {chatOrigin,originKey} from './v4/action_persistence.js';
import {guardArea} from './ui/view/guard.js';
import {randomId} from './util.js';
import {tacticAsk,leadInstruction,leadBooked} from './ui/model/tactic_ask.js';
import {areaAim,aimLabel,openingWarning} from './ui/model/area_aim.js';
import {naturalText} from './action_text.js';
import {arrowChoices} from './v4/ammo.js';
import {combatNarration} from './v4/combat_director.js';

// A single typed draft and ST send path; the current combat panel is its input surface.
export function installActionComposer({context,state,content,enabled,settings,blocked,save,retry,status,revision=null}) {
    // UI masterplan §5.4 (E2): the revision stamp once per state from the projection; unchanged definition (actionPrefix)
    const stampNow=()=>revision ? revision() : actionPrefix(context().chat);
    const drafts=new Map();let capture=null,binding=null,armedUI=null,generating=false;
    const uid=randomId,origin=()=>chatOrigin(context()); // .281 F0: also without a secure context (src/util.js)
    const key=()=>originKey(origin()),draft=()=>drafts.get(key());
    const textarea=()=>document.getElementById('send_textarea');
    const escape=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    const displayInput=(m,input)=>{
        const included = m.mes === input.label || m.mes.startsWith(input.label + '\n');
        const mode = input.mode === 'hud_roleplay' ? 'Selection + roleplay' : 'Plan selection and text together';
        m.extra.display_text = escape(m.mes) + '\n\n<small class="avereth-action-sent">'
            + (included ? '' : escape(input.label) + ' · ') + mode + '</small>';
    };
    const box=document.createElement('div');box.id='avereth-action-composer';box.className='avereth-action-composer av-ui';
    box.innerHTML=`<div><span id="avereth-action-status" role="status"></span> <button id="avereth-action-retry" type="button" hidden>Check or resume turn</button></div><div id="avereth-action-home"></div>`;
    const area=textarea();if(!area)return null;area.closest('#send_form')?.prepend(box);
    const controls=document.createElement('section');controls.className='avereth-action-controls av-ui';
    controls.innerHTML=`<div id="avereth-action-choices"></div><div id="avereth-action-targets"></div>
      <div id="avereth-negotiation-status" role="status"></div><fieldset id="avereth-surrender-terms" hidden><legend>Offer</legend></fieldset>
      <label id="avereth-mobility-label" hidden>Direction <select id="avereth-mobility-dir"><option value="away">Back</option><option value="closer">Closer</option></select></label>
        <label id="avereth-way-label" hidden>Route <select id="avereth-way"><option value="">Auto</option><option value="left">← Left</option><option value="right">Right →</option></select></label>
      <div id="avereth-phase-controls" hidden><select id="avereth-minor" aria-label="Secondary action"></select>
        <label id="avereth-move-target-label" hidden>Movement target <select id="avereth-move-target" aria-label="Movement target"></select></label>
        <button type="button" id="avereth-order" aria-label="Reverse order" hidden>⇄ Swap</button></div>
      <div id="avereth-action-chip" class="av-ui" hidden><span role="status"></span><label id="avereth-travel-stealth" class="av-check" hidden><input type="checkbox"> <span>Sneak</span></label><button id="avereth-action-clear" type="button">Remove</button></div>
      <div id="avereth-action-send-row" hidden><label>Optional text in the chat box <select id="avereth-action-mode" aria-label="How to use your message"><option value="hud_free">Include actions from my message</option><option value="hud_roleplay">Roleplay only</option></select></label><label id="avereth-action-narrate-row" hidden title="Narrate this round even without a message"><input type="checkbox" id="avereth-action-narrate"> Narrate round</label><button id="avereth-action-send" type="button">Send action</button></div>
      <details id="avereth-tactic-ask" hidden><summary></summary><select aria-label="Tactical request"></select> <button type="button" id="avereth-tactic-send"></button><div class="av-note av-dim" id="avereth-tactic-note"></div></details>
      <button id="avereth-action-revise" type="button" hidden>Use selection with roleplay only</button>`;
    box.querySelector('#avereth-action-home').append(controls);
    const chip=controls.querySelector('#avereth-action-chip'),mode=controls.querySelector('#avereth-action-mode');
    const statusLine=box.querySelector('#avereth-action-status');
    const tell=text=>{if(statusLine.textContent!==text)statusLine.textContent=text;};
    // These controls delegate clicks. Identical markup keeps its focus and
    // listeners. Never cache a validation result for a later submission.
    const markup=new Map();
    function paint(id,html){
        if(markup.get(id)===html)return;
        controls.querySelector(id).innerHTML=html;
        markup.set(id,html);
    }
    // .276 (review B5–B7): the area's keys stay in the area (no swipe or regenerate of SillyTavern), and the second click
    // of a double-click acts only on what the first one hit (no confirmation, pane action or draft under the pointer)
    const areaGuard=guardArea([box,controls],{tell});
    let stageUpdate=null;
    let options=[],targets=[],choice={},controlsOrigin=null,activePanel=null;
    const minor = controls.querySelector('#avereth-minor'), order = controls.querySelector('#avereth-order');
    const clearControls=()=>{choice={};minor.value='';direction.value='away';}; // choice.openFight (E10) goes with it
    const direction = controls.querySelector('#avereth-mobility-dir');
    // A secondary defence may have no movement at all. Never invent direction or target for it.
    const mobilitySkill=a=>a?.kind==='skill' && combatSlot(a,content(),state())==='minor' &&
        skillOf(content(),a.skill,state())?.effects?.some(e=>e.kind==='reposition');
    function minorChoices() {
        return options.filter(a=>combatSlot(a,content(),state())==='minor').flatMap(a=>mobilitySkill(a)
            ? ['away','closer'].map(dir=>({...a,key:a.key+':'+dir,dir,label:a.label+(dir==='away'?' · back':' · closer')})) : [a]);
    }
    function movingMinor() {
        const selected=minorChoices().find(m=>m.key===minor.value);
        return selected?.kind==='move' || mobilitySkill(selected);
    }
    function compose(s) {
        const m=minorChoices().find(a=>a.key===minor.value);
        if (s.kind==='negotiation_answer' || !m || combatSlot(s,content(),state())!=='major') return s;
        const area=options.find(a=>a.key===choice.action)?.anyArea;
        const focus=Object.hasOwn(choice,'moveTarget') ? choice.moveTarget :
            m.dir==='closer' && !area && !choice.way ? s.target || choice.target : null;
        const step={kind:m.kind,id:uid(),...(m.protect?{target:m.protect}:{}),...(['use','switch_weapon'].includes(m.kind)?{object:m.object}:{}),...(m.skill?{skill:m.skill}:{}),...(m.kind==='refill' && m.ammo?{ammo:m.ammo}:{}),
            ...(m.kind==='move' || mobilitySkill(m) ? {dir:m.dir || 'away',target:focus??null,...choice.way?{direction:choice.way}:{}} : {})};
        return {id:s.id,kind:'phase',steps:choice.minorFirst?[step,s]:[s,step]};
    }
    function bands(s) {
        return actionBands(s,state(),content(),compose);
    }
    const tradeRevision = () => key() + '|' + stampNow();
    const rest = document.createElement('details');
    rest.id = 'avereth-rest'; rest.className = 'avereth-shop';
    // E6 (action catalog §3.3): "bis Tagesanbruch" and "bis zum Morgen" are #rest until dawn/morning: the planner command's
    // own `until` (rules.time.until 06:00 and 08:00), the same minutes, PULSE and recovery as any rest
    // HUD-07 (Mechanik-Naturtest M3-R-32049-T1 turn 39): the pane's controls carry ids like every other control of the
    // composer, so a keyboard or test path names them (avereth-rest-duration/-minutes/-start); nothing else changes
    rest.innerHTML = '<summary>Rest</summary><select id="avereth-rest-duration" aria-label="Rest duration"><option value="30">30 minutes</option><option value="60">1 hour</option><option value="120">2 hours</option><option value="until dawn">Until dawn (06:00)</option><option value="until morning">Until morning (08:00)</option><option value="until noon">Until noon</option><option value="until evening">Until evening</option><option value="until night">Until night</option><option value="">Custom duration</option></select> <input id="avereth-rest-minutes" aria-label="Rest duration in minutes" type="number" min="1" max="1440" value="30" hidden> <button id="avereth-rest-start" type="button" aria-describedby="avereth-rest-reason">Start rest</button> <button type="button" id="avereth-wait">Wait</button> <span id="avereth-rest-reason" role="status"></span><div id="avereth-rest-place" class="av-dim"></div>';
    box.append(rest);
    const partyPanel=installPartyPanel(box,{state,content,revision:()=>key()+'|'+stampNow(),
        blocked:()=>blocked() || (generating?'Narration in progress.':null) ||
            (state().pending_combat?.length?'Resolve the encounter first.':null) ||
            (draft() || textarea().value.trim()?'Send or clear the current draft first.':null) || choice.hint ||
            (textarea().disabled || textarea().readOnly?'Input locked.':null),
        send:text=>{
            textarea().value=text;
            textarea().dispatchEvent(new Event('input',{bubbles:true}));
            document.getElementById('send_but')?.click();
        },tell});
    // UI-1 (E1): "Wege & Ziele" in place of "Bekannte Wege". The choices come from the one read-only target source
    // (src/v4/travel_options.js) that #go uses too; a click makes a draft (D3: "Aktion senden" plays it), never a turn.
    const travel=document.createElement('details');
    travel.id='avereth-travel';travel.className='avereth-shop av-ui av-panel';
    travel.innerHTML='<summary>Routes &amp; destinations <small class="av-count"></small></summary><div class="av-travel-body"></div>';
    box.append(travel);
    const travelOpen=new Set();let travelFilter='',travelKeys=new Map(),travelCount=0,travelBlocked=null;
    const SHOWN=6;
    function travelCard(o) {
        const tags=(o.tags || []).map(t=>`<span class="av-tag av-tag-${escape(t.toLowerCase())}">${escape(t)}</span>`).join('');
        const d=draft(),pressed=d?.selection.kind==='go' && d.optionKey===o.key;
        // .277 (User21 UI-04): the full description of a Dungeon is a detail beside the button, never part of it
        const more=o.detail?`<details class="av-option-more"><summary>Details</summary><p class="av-dim">${escape(o.detail)}</p></details>`:'';
        const card=`<button type="button" class="av-option" data-avereth-travel="${escape(o.key)}" aria-pressed="${pressed}"${o.disabled?' disabled aria-disabled="true"':''}${o.detail?` title="${escape(o.detail)}"`:''}>`
            + `<span class="av-option-title">${escape(o.label)}</span>${o.sub?`<span class="av-option-sub">${escape(o.sub)}</span>`:''}`
            + `${tags?`<span class="av-tags">${tags}</span>`:''}${o.disabled?`<span class="av-why">Locked ${escape(o.disabled)}</span>`:''}</button>`;
        return more?`<div class="av-option-wrap">${card}${more}</div>`:card;
    }
    let view;
    function drawTravel(s) {
        const body=travel.querySelector('.av-travel-body');
        const t=view?.state===s?view.routes:travelOptions(s,content());
        travel.hidden=!!t.blocked;
        travelKeys=new Map(t.options.map(o=>[o.key,o]));travelCount=t.options.filter(o=>!o.disabled).length;travelBlocked=t.blocked||null;
        travel.querySelector('.av-count').textContent=t.blocked?'':String(travelCount);
        if(t.blocked || (document.body.classList.contains('avs-routes') && !travel.open)){
            if(body.firstChild)body.replaceChildren();
            return;
        }
        // review of .275: a filter only lives with its search box (fewer than ten options: no box, no filter)
        if(t.options.length<10)travelFilter='';
        const want=travelFilter.trim().toLowerCase();
        const match=o=>!want || `${o.label} ${o.sub}`.toLowerCase().includes(want);
        const party=[t.party.follow.length?`Following you ${t.party.follow.map(f=>escape(f.label)).join(', ')} travels with you`:'',
            t.party.wait.length?`Waiting ${t.party.wait.map(w=>escape(w.label)+(w.at && s.places[w.at]?` (${escape(s.places[w.at].name)})`:'')).join(', ')} (stays here)`:''].filter(Boolean).join(' · ');
        const html=[party?`<div class="av-note av-dim">${party}</div>`:''];
        if(t.options.length>=10)html.push(`<input type="search" class="av-search" aria-label="Find destination" placeholder="Find destination" value="${escape(travelFilter)}">`);
        for(const g of t.groups){
            const list=g.options.filter(match);
            if(!list.length)continue;
            // User29 P29: older hints stay choosable, folded away unless opened or searched for
            if(g.key==='archive'){html.push(`<details class="av-more av-archive" data-more="archive"${travelOpen.has('archive')||want?' open':''}><summary>${escape(g.label)} (${list.length})</summary><div class="av-options">${list.map(travelCard).join('')}</div></details>`);continue;}
            // D10/GPR3: the four destinations of the combined way out are a limit of the view only; the rest is under
            // "Mehr" (and #go reaches all of them). Elsewhere six per group, the rest under "Mehr" or the search
            const shown=want?list:g.key==='out'?list.filter(o=>!o.more).slice(0,OUT_SHOWN):list.filter(o=>!o.more).slice(0,SHOWN);
            const more=list.filter(o=>!shown.includes(o));
            html.push(`<div class="av-group" data-group="${g.key}"><div class="av-h">${escape(g.label)}</div><div class="av-options">${shown.map(travelCard).join('')}</div>`
                +(more.length?`<details class="av-more" data-more="${g.key}"${travelOpen.has(g.key)?' open':''}><summary>More (${more.length})</summary><div class="av-options">${more.map(travelCard).join('')}</div></details>`:'')+'</div>');
        }
        if(t.situation?.kind==='gate')html.push('<div class="av-note av-dim">Travelling to a gate does not accept entry or fees. Choose when you arrive.</div>');
        const focused=document.activeElement && body.contains(document.activeElement) ? (document.activeElement.dataset?.averethTravel || (document.activeElement.classList.contains('av-search')?'search':null)) : null;
        body.innerHTML=html.join('');
        const search=body.querySelector('.av-search');
        if(search)search.oninput=()=>{travelFilter=search.value;drawTravel(state());body.querySelector('.av-search')?.focus();};
        for(const m of body.querySelectorAll('details.av-more'))m.ontoggle=()=>{if(m.open)travelOpen.add(m.dataset.more);else travelOpen.delete(m.dataset.more);};
        if(focused==='search'){const f=body.querySelector('.av-search');f?.focus();f?.setSelectionRange?.(f.value.length,f.value.length);}
        else if(focused)body.querySelector(`[data-avereth-travel="${CSS.escape(focused)}"]`)?.focus();
    }
    /** The travel draft of a chosen card (D3: a draft, sent deliberately; F5/UI-1: "Text ist nur Rollenspiel" by default). */
    function proposeTravel(o,stealth=false){
        const field=textarea(),d=draft();
        const why=blocked() || (generating && 'Narration in progress.') || ((field.disabled || field.readOnly) && 'Input locked.')
            || (/^\s*[#/]/.test(field.value) && 'Send or clear the command first.')
            || (d && d.selection.kind!=='go' && 'Send or remove the selected action first.') || (o.disabled && `Locked ${o.disabled}`) || null;
        if(why){tell(why);return false;}
        const selection={id:uid(),kind:'go',move:o.kind,...(o.kind==='go'?{to:o.to}:{}),...(o.gate?{gate:true}:{}),...(o.enter?{enter:true}:{}),label:o.label,...(stealth && stealthOf(o)?{stealth:true}:{})};
        const check=validateActionSelection(selection,state(),content());
        if(!check.ok){tell(check.reason);return false;}
        drafts.set(key(),{selection,label:`Travel ${o.label}${selection.stealth?" · "+stealthOf(o).label:""}`,mode:'hud_roleplay',base_revision:stampNow(),optionKey:o.key,stealth:stealthOf(o)});
        refresh();return true;
    }
    const duration = rest.querySelector('select'), minutes = rest.querySelector('input');
    const startRest = rest.querySelector('button');
    const restReason = rest.querySelector('#avereth-rest-reason');
    const restUntil = () => (/^until /.test(duration.value) ? duration.value : null);
    const restMinutes = () => restUntil() ? null : duration.value ? Number(duration.value) : minutes.valueAsNumber;
    const canRestHere = s => !!s.entities.pc?.sheet && s.entities.pc.status !== 'dead'
        && s.mode !== 'creation' && !s.encounter && !s.pending_combat?.length;
    function updateRest(_event,block=blocked()) {
        const field = textarea(), selected = draft(), n = restMinutes();
        if(selected && rest.open)hub.closeForTurn();
        const reason = block || (generating && 'Narration in progress.')
            || (selected && 'Send or remove the prepared action first ' + selected.label)
            || ((field.disabled || field.readOnly) && 'Input locked.')
            || (field.value.trim() && 'Send or clear your message first.')
            // review of .275: an open hint of "Kampf beginnen" holds back the rest as every send
            || choice.hint
            || (!restUntil() && (!Number.isInteger(n) || n < 1 || n > 1440) && 'Choose a rest of 1 to 1440 minutes.') || '';
        startRest.disabled = !!reason;
        restReason.textContent = reason;
        // the engine's own reading of the place (pulse.js pauseSafety): qualitative, never a chance
        const s = state(), place = rest.querySelector('#avereth-rest-place');
        // MV-17: when it ends and what it restores, on the engine's minutes and recovery (a window can still cut it)
        const until = restUntil()?.replace(/^until /, '') || null;
        const ahead = s?.entities?.pc?.sheet && (until || (Number.isInteger(n) && n >= 1 && n <= 1440)) ? restPreview(s, content(), { minutes: until ? null : n, until }) : null;
        const m = ahead && engineMinutes(content(),s,{minutes:n,until});
        const wait = m && pausePlan(s,content(),'wait',m);
        startRest.disabled = !!reason || !m || !pausePlan(s,content(),'rest',m).ok;
        const waitButton = rest.querySelector('#avereth-wait');
        if (waitButton) waitButton.disabled = !!reason || !wait?.ok;
        const waitingLine = wait && (wait.ok ? 'Wait '+m+' min · no recovery' : 'Wait unavailable · '+wait.label+' · limit '+wait.available+' min');
        if (place) place.textContent = s?.entities?.pc?.sheet ? [restPlaceLine(s, content()), ahead, waitingLine].filter(Boolean).join(' · ') : '';
        return reason;
    }
    duration.onchange = () => { minutes.hidden = !!duration.value; updateRest(); };
    minutes.oninput = updateRest;
    area.addEventListener('input', updateRest);
    area.addEventListener('input', partyPanel.update);
    new MutationObserver(updateRest).observe(area, {attributes:true, attributeFilter:['disabled','readonly']});
    const waiting = rest.querySelector('#avereth-wait');
    if (waiting) waiting.onclick = () => sendPause('wait');
    startRest.onclick = () => sendPause('rest');
    function sendPause(kind) {
        if (!canRestHere(state()) || updateRest() || (kind==='wait' ? waiting : startRest)?.disabled) return;
        const field = textarea();
        hub.closeForTurn();
        field.value = '#'+kind+' ' + (restUntil() || restMinutes());
        field.dispatchEvent(new Event('input', {bubbles:true}));
        document.getElementById('send_but')?.click();
    };
    const tradeHandlers = {
        revision: tradeRevision, live: state, notice: tell,
        draftText(text, system = false) {
            const field = textarea();
            if (draft() || field.disabled || field.readOnly || (system && field.value.trim()) || /^\s*[#/]/.test(field.value)) {
                tell('Finish the current entry or selection first.'); return false;
            }
            field.value = [text, field.value.trim()].filter(Boolean).join('\n');
            field.dispatchEvent(new Event('input',{bubbles:true})); field.focus();return true;
        },
        submit(result, stamp, companion) {
            const field = textarea(), extra = field.value.trim();
            if (draft() || field.disabled || field.readOnly || generating || blocked() || stamp !== tradeRevision() || /^\s*[#/]/.test(extra)) {
                tell(blocked() || 'Turn in progress or selection out of date.'); return false;
            }
            const settling = result.selection.kind === 'trade.accept';
            if (settling && extra && !companion) {
                tell('Write conditions in chat. For a firm deal, mark added text as roleplay only.'); return false;
            }
            const text = [result.label, extra].filter(Boolean).join('\n');
            const selection = {...result.selection, id:uid()};
            drafts.set(key(), {selection, label:result.label, expectedText:text, base_revision:stampNow(),
                ...(result.direct && !extra ? {tradeRoutine:true} : {}),
                mode:!extra || companion ? 'hud_roleplay' : 'hud_free'});
            field.value = text;
            field.dispatchEvent(new Event('input',{bubbles:true}));
            refresh(); document.getElementById('send_but')?.click();return true;
        },
    };
    const refreshTrade=installTradePanel(box,tradeHandlers);
    // E3 (UI masterplan §6.4, Layout A): status bar, one tab row, one open pane; the panels above are its panes
    // .280 (FV2): the one system command sent past a kept draft (an instruction within the agreed lead); it is never bound
    // to the draft, which stays for his own turn
    let passSystem=null;
    const sendSystem=(text,why,{keepDraft=false}={})=>{
        const field=textarea(),busy=blocked() || (generating && 'Narration in progress.') || (!keepDraft && draft() && 'Send or remove the prepared action first.')
            || ((field.disabled || field.readOnly) && 'Input locked.') || (field.value.trim() && 'Send or clear your message first.')
            // review of .275: an open hint of "Kampf beginnen" holds back every send; say so before anything is written
            || choice.hint || why || null;
        if(busy){tell(busy);return false;}
        passSystem=keepDraft && draft() ? text : null;
        field.value=text;field.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('send_but')?.click();return true;
    };
    /**
     * E6 (UI masterplan §5.3, D3, F5): a typed turn of the table chosen in a pane: checked now and again on sending,
     * "Text ist nur Rollenspiel" by default; `immediate` sends it at once when the input is empty (as "Annehmen"),
     * otherwise it waits as a draft for his text.
     */
    function proposeTyped(selection,label,{immediate=false,guildRoutine=false}={}){
        const field=textarea(),d=draft();
        const why=blocked() || (generating && 'Narration in progress.') || ((field.disabled || field.readOnly) && 'Input locked.')
            || (/^\s*[#/]/.test(field.value) && 'Send or clear the command first.')
            || (d && 'Send or remove the selected action first.') || null;
        if(why){tell(why);return false;}
        const local = guildRoutine && immediate && !field.value.trim();
        if(selection.kind==='guild.register' && !local){
            tell('Send or clear your message before registering.');return false;
        }
        const sel={id:uid(),...selection},check=validateActionSelection(sel,state(),content());
        if(!check.ok){tell(check.reason);return false;}
        drafts.set(key(),{selection:sel,label,...(local?{guildRoutine:true}:{}),mode:selection.kind==='quest.accept'?(settings().actionTextMode || 'hud_free'):'hud_roleplay',base_revision:stampNow(),pane:selection.kind!=='quest.accept'});
        refresh();
        if(immediate && !field.value.trim())document.getElementById('send_but')?.click();
        return true;
    }
    const questTitle=id=>state()?.quests?.[id]?.title || id;
    /**
     * E7 (F2, GPR5): a system action of the inventory or the ground: the handler on a copy first (its refusal in plain
     * German, no turn spent), then the #command through the one send path (no narration, no planner, no world reading).
     */
    function systemAction(text,command){
        const s=state(),check=systemPreview(s,content(),command);
        if(!check.ok){tell(check.reason);return false;}
        return sendSystem(text);
    }
    // The preview and native command must describe the same stack split.
    function moveStack(type,id,qty){
        if(qty==null)return systemAction('#'+type+' '+id,{type,object:id});
        if(!Number.isSafeInteger(qty) || qty<1 || qty>9999){
            tell('Enter a whole number from 1 to 9999.');
            return false;
        }
        return systemAction('#'+type+' '+id+' '+qty,{type,object:id,qty});
    }
    const itemName=id=>tradeObject(state(),content(),id)?.name || id;
    const isPassiveOffer=id=>(state()?.decisions||[]).some(x=>x.id===id && x.kind==='passive');
    const isSkillOffer=id=>(state()?.decisions||[]).some(x=>(x.id===id || x.alternative?.id===id) && x.kind==='skill');
    const isClassDecision=id=>(state()?.decisions||[]).some(x=>x.id===id && x.kind==='class');
    const isClassOption=id=>(state()?.decisions||[]).some(x=>x.kind==='class' && (x.options||[]).some(o=>o.id===id));
    const offerName=id=>{const s=state(),d=(s?.decisions||[]).find(x=>x.id===id);if(d)return d.skill?.name || d.passive?.name || d.what || id;
        const o=(s?.decisions||[]).find(x=>x.kind==='class')?.options?.find(x=>x.id===id);return o?.name || id;};
    // his own words with one person named (E10 "Ansprechen…", E8 a teacher's lesson): put into the input, never sent
    const wordsWith=(id,make)=>{const s=state(),label=s?.entities?.[id]?sceneHandle(s,content(),id):id,field=textarea();
        if(draft() || /^\s*[#/]/.test(field.value) || field.disabled || field.readOnly){tell('Finish the current entry or selection first.');return;}
        field.value=make(label,id,field.value);
        field.dispatchEvent(new Event('input',{bubbles:true}));field.focus();return true;};
    const actions={
            travelOption:id=>travelById(state(),content(),id),
            travel:id=>{const o=travelById(state(),content(),id);if(o)proposeTravel(o);else tell('Destination unavailable from here.');},
            // E9: a map node is the travel option of "Wege & Ziele" with that key (the map has no way of its own)
            travelKey:(key,stealth=false)=>{
                const o=travelOptions(state(),content()).options.find(x=>x.key===key);
                if(o)return proposeTravel(o,stealth);
                tell('Destination unavailable from here.');return false;
            },
            usable:()=>options.filter(a=>a.kind==='use').map(a=>a.object),
            use:id=>{const a=options.find(x=>x.kind==='use' && x.object===id);if(!a){tell('You cannot use this item right now.');return;}choice.action=a.key;choice.band=null;selectChoice();},
            // .276 (review C4): the same foe check as #equip itself, before anything is sent
            equip:id=>{const s=state(),why=adminBlocked(s)?FOES:null;if(why){tell(why);return;}return sendSystem('#equip '+id);},
            board:()=>proposeTyped({kind:'board.read'},'Read guild board',{immediate:true}),
            turnIn:id=>proposeTyped({kind:'quest.turn_in',quest:id},`Turn in ${questTitle(id)}`,{immediate:true}),
            // MV-03 (.317): his explicit claim of a reached partial tier (typed field partial), the same handler
            turnInPartial:id=>proposeTyped({kind:'quest.turn_in',quest:id,partial:true},`Claim partial reward: ${questTitle(id)}`,{immediate:true}),
            abandon:id=>proposeTyped({kind:'quest.abandon',quest:id},`Abandon ${questTitle(id)}`,{immediate:true}),
            // MV-02 (.317): field work from the contract pane, read again from the current state (gone once done or out of
            // sight); removing a feature is the typed field.clear, the rest the field command, as on the stage sheet
            field:(quest,act,id)=>{const s=state(),q=s?.quests?.[quest];const o=q&&fieldOptions(s,q).find(x=>x.act===act&&x.id===id);
                if(!o){tell('That field work is not open here now.');return false;}
                return o.act==='clear'?proposeTyped({kind:'field.clear',target:o.id},o.label,{immediate:true}):sendSystem(o.command);},
            useNow:id=>systemAction('#use '+id,{type:'use',object:id,qty:1}),
            useTurn:id=>proposeTyped({kind:'use',object:id},`Use ${itemName(id)}`),
            unequip:slot=>{const r=state()?.entities?.pc?.sheet?.equipment?.[slot];const ref=typeof r==='string'?r:r?.object || r?.id;
                if(!ref){tell('That item is not equipped.');return;}return systemAction('#unequip '+slot,{type:'unequip',object:'item.'+ref});},
            // .318: the quiver's buttons are the #quiver command itself (no time, no narrated turn)
            quiver:arg=>{const why=adminBlocked(state())?FOES:null;if(why){tell(why);return;}return sendSystem('#quiver '+arg);},
            take:(id,qty)=>moveStack('take',id,qty),
            drop:(id,qty)=>moveStack('drop',id,qty),
            give:(id,to,qty)=>proposeTyped({kind:'give',object:id,to,...(qty?{qty}:{})},`Give ${itemName(id)}${qty?` ×${qty}`:''} to ${to && state()?.entities?.[to] ? sceneHandle(state(),content(),to) : to}`,{immediate:true}),
            // User29 P16 (E5): an offered Passive is answered by the System command itself (the same path as typing it);
            // MV-07 (E3/G4, .317): a Skill and the class choice the same way – a growth decision, no time, no PULSE, no
            // narrated turn; "Later" is no turn at all. Typed words in the story ("I choose …") stay possible.
            accept:(offer,replace)=>isPassiveOffer(offer)?sendSystem(`#passives accept ${offer}${replace?` replace ${replace}`:''}`)
                :isClassOption(offer)?sendSystem(`#class choose ${offer}`)
                :isSkillOffer(offer)?sendSystem(`#skills accept ${offer}`)
                :proposeTyped({kind:'development.accept',offer,...(replace?{replace}:{})},`Accept ${offerName(offer)}`,{immediate:true}),
            decline:offer=>isPassiveOffer(offer)?sendSystem(`#passives decline ${offer}`)
                :isClassDecision(offer)?sendSystem('#class later')
                :isSkillOffer(offer)?sendSystem(`#skills decline ${offer}`)
                :proposeTyped({kind:'development.decline',offer},`Decline ${offerName(offer)}`,{immediate:true}),
            // U38-04 (.321): practising a Skill he knows is the #practice command, mechanically like #rest (a panel unless
            // the turn's window opens); a goal, a manual, a teacher or a new technique stays the typed turn of the story
            learn:(selection,what,duration)=>selection.kind==='train' && !selection.teacher && state()?.entities?.pc?.sheet?.skills?.[selection.learn]
                ? sendSystem(`#practice ${selection.learn} ${selection.until?'until '+selection.until:selection.minutes}`,adminBlocked(state())?FOES:null)
                : proposeTyped(selection,`Learn ${what}${duration?` (${duration})`:''}`),
            // .281 Etappe 7 (ENT-356): giving up a learning goal is the System command, confirmed in the pane
            abandonGoal:id=>sendSystem('#abandon '+id),
            // GV-03 (.317): new class options from new evidence, his System command (the rule decides, src/commands.js)
            workshop:arg=>sendSystem('#workshop '+arg),
            linkSkills:key=>sendSystem('#skills link '+key),
            preferClass:key=>sendSystem('#class prefer '+key),
            renewClass:()=>sendSystem('#class renew'),
            pay:id=>{const d=(state()?.decisions||[]).find(x=>x.id===id);if(!d){tell('This payment is no longer valid.');return;}return sendSystem('#pay '+id);},
            // E10 (§6.9): the jumps of a person card; nothing here is sent but the party's invitation (a request)
            talk:id=>wordsWith(id,talkDraft),
            // E8 (review of .275): a teacher's lesson starts with his own words (what to learn is his to name)
            teach:id=>wordsWith(id,teachDraft),
            tradeWith:id=>setTimeout(()=>{const sel=box.querySelector('#avereth-trade select[aria-label="Other party"]');
                if(sel && [...sel.options].some(o=>o.value===id)){sel.value=id;sel.dispatchEvent(new Event('change'));}},60),
            // a mark is no draft and no hint (a hint holds back every send): it is told in the status line only
            // review of .275: a skill already chosen follows the new mark (its draft is made again, as a target button does)
            attackTarget:id=>{choice.target=id;choice.openFight=true;if(choice.action)selectChoice();else refresh();
                tell(`Target selected ${sceneHandle(state(),content(),id)}. Choose a skill, then press “Send action” to attack.`);
                controls.querySelector('#avereth-action-targets')?.scrollIntoView?.({block:'nearest'});},
            invite:id=>sendSystem('#party invite '+id),
    };
    const hub=installHub(box,{state,content,generating:()=>generating,tell,
        panes:{travel,rest,party:box.querySelector('#avereth-party-panel'),trade:box.querySelector('#avereth-trade')},
        counts:s=>({travel:travelCount,travelBlocked,trade:s?.entities?.pc?.sheet?tradePartners(s).length:0,partyShown:!!s?.party || s?.mode==='story',restOk:!!s?.entities?.pc?.sheet && canRestHere(s),
            map:!!(s?.scene?.at && dungeonOf(s,s.scene.at))}),
        actions});
    function updateStatus(){
        stageUpdate?.();
        partyPanel.update();
        const v=status(),text=typeof v==='string'?v:v.text;
        const block=blocked({view:v});
        updateRest(null,block);
        tell(block || text);
        statusLine.dataset.blocked=String(!!v?.blocked);
        const retryButton=box.querySelector('#avereth-action-retry');
        retryButton.hidden=typeof v==='string' || !v.retry;
        // Arch-Paket 4 (§13.7.4): an incomplete world takeover offers "Erneut übernehmen" (a user action, never automatic)
        retryButton.textContent=typeof v==='object' && v.retryLabel || 'Check or resume turn';
        retryButton.toggleAttribute('data-reread',!!v?.reread);
        retryButton.disabled=generating || !!binding || (!!v?.reread && !!block);
        controls.querySelector('#avereth-action-send').disabled=generating || !!block;
    }
    // U28-02: the line under the aims of an area attack: what a fixed band and a foe as anchor do, and, when foes may act
    // before him, that a fixed band can lose them (the attack is then not made this turn and costs nothing)
    function aimHint(d){
        const name=id=>actionLabel(state(),content(),id),a=d?.area;
        // User29 P23 (Fachplan §6 P23; U28-02-R1): what the engine checks. A fixed band is the band the reference foe stands in
        // now (combat.js expected_band against act.target): if that foe leaves it before his turn or falls, the attack lapses
        // at no cost, even if others stand there; a foe as anchor is followed, and only on his turn does the engine check
        // reach and whom the area strikes there
        const ahead=a?.ahead.length?`${a.ahead.map(name).join(', ')} may act before you. `:'';
        const band=a=>`The attack targets the ${a.band} range band where ${name(a.target)} stands. If ${name(a.target)} leaves or falls before your turn, the attack is cancelled at no cost, even if others remain.`;
        const follow=a=>`The attack follows ${name(a.target)} to their range band. Range and hits are checked on your turn.`;
        if(a?.aim==='band' && a.target)return (ahead?'Warning '+ahead:'')+band(a)+(ahead?' Select an enemy to follow their position.':'');
        if(a?.aim==='target' && a.target)return ahead+follow(a);
        return 'Fixed range targets the current band. If the chosen enemy leaves or falls before your turn, the attack is cancelled at no cost. Follow target instead tracks the enemy and checks range on your turn.';
    }
    function refresh(){
        box.hidden=!enabled();controls.hidden=box.hidden;if(box.hidden){view=null;stageUpdate?.();return;}
        // .280 (FV2): a draft kept across an instruction within the agreed lead takes the world after it as its base, once
        // the instruction is booked and the drafted action is still valid there (else it is refused on sending, as ever)
        rebaseKept();
        const owner=key();if(controlsOrigin!==owner){clearControls();controlsOrigin=owner;travelFilter='';hub?.reset();}
        const selected=draft()?.selection;
        const draw=selected?.kind==='switch_weapon' ? selected.object :
            choice.minorFirst && minor.value.startsWith('switch:') ? minor.value.slice('switch:'.length) : null;
        const s=state(),projected=availableActions(s,content(),draw);options=projected.actions;targets=projected.targets;
        view={state:s,menu:projected,routes:travelOptions(s,content())};
        partyPanel.draw(s);
        drawTravel(s);
        rest.hidden = !canRestHere(s);
        refreshTrade(s,content());
        hub.refresh();
        const panels=[...document.querySelectorAll('#chat :is(.avereth-combat-hud,.custom-avereth-combat-hud)')];
        activePanel=s.encounter?panels.at(-1):null;
        if(activePanel)areaGuard.add(activePanel);
        // Historical panels remain history, never additional input surfaces.
        for(const p of panels)p.querySelectorAll('[data-avereth-select-skill],[data-avereth-select-target]').forEach(b=>b.disabled=p!==activePanel);
        const home=(!document.body.classList.contains('avs-active') && activePanel) || box.querySelector('#avereth-action-home');if(controls.parentNode!==home)home.append(controls);
        const button=(a)=>`<button type="button" data-avereth-action="${escape(a.key)}" aria-pressed="${choice.action===a.key}">${escape(a.label)}${a.kind==='negotiation_answer' && !a.accept ? ' · Resume combat' : ''}</button>`;
        const items=options.filter(a=>a.kind==='use');
        // N5 B / N10 B (HUD matrix, ENT-421/426): before a fight "Näher gehen" and "Zurückweichen" stand beside the attacks
        // (the scene's step, one band; nothing starts): the step alone the engine accepts there had no button of its own
        // User29 P04: and the sprint, his whole action before a fight with a foe here (action_input offers it only then)
        const actions=options.filter(a=>a.protect || a.kind!=='use' && (s.encounter || a.kind==='attack' || a.kind==='move' || a.kind==='sprint') && (!activePanel || ['hold','move','sprint','flee','sidestep','switch_weapon','surrender','negotiation_answer'].includes(a.kind)));
        // User20 R1 (UI-1 §4.1): outside a fight the attacks are "Kampf beginnen", open while foes are present, folded
        // when only someone attackable is; choosing a target or a skill only marks, the sent draft attacks
        const startFight=!s.encounter && targets.length && actions.length;
        const fightStart=startFight?`<details class="avereth-combat-start"${projected.tactical || choice.openFight?' open':''}><summary>Start combat</summary><div class="avereth-action-buttons">${actions.map(button).join('')}</div><div class="av-note av-dim">Choose a target and skill, then press “Send action” to attack.${actions.some(a=>a.kind==='move')?' Moving closer alone does not start combat.':''}</div></details>`:'';
        paint('#avereth-action-choices',`${s.encounter?`<div class="avereth-action-buttons">${actions.map(button).join('')}</div>`:fightStart}${items.length?`<details><summary>Items</summary><div class="avereth-action-buttons">${items.map(button).join('')}</div></details>`:''}`);
        const a=options.find(a=>a.key===choice.action);
        const offer=controls.querySelector('#avereth-surrender-terms');
        offer.hidden=a?.kind!=='surrender';
        if (!offer.hidden) {
            const recipients=negotiators(s).map(n=>new Option(n.label || n.name,n.id));
            const who=document.createElement('select');
            who.setAttribute('aria-label','Negotiator');
            who.replaceChildren(new Option('Speak to someone here',''),...recipients);
            who.value=choice.recipient || '';
            who.onchange=()=>{choice.recipient=who.value;selectChoice();};
            offer.replaceChildren(Object.assign(document.createElement('legend'),{textContent:'Offer'}),who);
            for (const asset of surrenderAssets(s,content())) {
                const label=document.createElement('label');
                label.append(asset.name+(asset.slot?' (equipped)':'')+' · available '+asset.qty+' ');
                const qty=document.createElement('input');
                Object.assign(qty,{type:'number',min:'0',step:'1',max:String(asset.qty),value:String(choice.quantities?.[asset.object] ?? 0)});
                qty.dataset.averethAsset=asset.object;
                qty.onchange=()=>{(choice.quantities ||= {})[asset.object]=qty.valueAsNumber;selectChoice();};
                label.append(qty);offer.append(label);
            }
        }
        const negotiation=s.encounter?.negotiation;
        let statusText=negotiation?'On offer · '+describeTerms(negotiation.terms):'';
        if (negotiation?.reply) {
            const reply=negotiation.reply, assets=surrenderAssets(s,content());
            const terms=reply.terms.map(l=>({...l,name:[...assets,...negotiation.released].find(a=>a.object===l.object)?.name}));
            statusText=actionLabel(s,content(),reply.speaker)+' · '+reply.evidence+
                ' · demand '+(terms.length?describeTerms(terms):'nothing in return');
        }
        if (negotiation?.released.length) statusText+=' · Already handed over '+describeTerms(negotiation.released);
        controls.querySelector('#avereth-negotiation-status').textContent=statusText;
        const mobility=mobilitySkill(a);
        controls.querySelector('#avereth-mobility-label').hidden=!mobility;
        // G2: an attack before a fight may take its step closer as the side action wherever a target may be approached
        const allowMinor=(projected.tactical || projected.approach) && a && a.kind!=='negotiation_answer' && (s.encounter || a.kind==='attack' || a.kind==='use' && a.needsTarget) && combatSlot(a,content(),s)==='major';
        controls.querySelector('#avereth-phase-controls').hidden=!allowMinor;
        const prior=minor.value;
        minor.replaceChildren(new Option('No secondary action',''));
        if (allowMinor) for (const m of minorChoices()) minor.add(new Option(m.kind==='sidestep'?'Dodge · ranged defense':m.label,m.key));
        minor.value=[...minor.options].some(o=>o.value===prior)?prior:'';
        // User29 P02: the step's own aim beside the area's anchor and band (three choices, each visible)
        const moveBox=controls.querySelector('#avereth-move-target-label'),moveSel=controls.querySelector('#avereth-move-target');
        const moving=movingMinor();
        const way=controls.querySelector('#avereth-way');
        way.value=choice.way || '';
        controls.querySelector('#avereth-way-label').hidden=!(s.encounter?.line && (moving || a?.optionalTarget || mobility));
        moveBox.hidden=!moving;
        if(!moveBox.hidden){
            moveSel.replaceChildren(new Option('(all visible enemies)',''),...targets.filter(t=>t.hostile || t.quarry).map(t=>new Option(t.label+(t.band?' · '+t.band:''),t.id)));
            moveSel.value=[...moveSel.options].some(o=>o.value===(choice.moveTarget || ''))?(choice.moveTarget || ''):'';
        }
        order.hidden=!minor.value;
        if (!minor.value) choice.minorFirst=false;
        order.setAttribute('aria-pressed',String(!!choice.minorFirst));
        let aims='';
        if(a?.area){
            const choices=bands({id:'preview',kind:a.kind,skill:a.skill,approach:false});
            view.bands=choices;
            aims=choices.map(b=>`<button type="button" data-avereth-band="${b.band}" data-avereth-reference="${escape(b.target)}" aria-pressed="${choice.band===b.band}">${b.band}${b.at && b.at!==b.band?' → '+b.at:''} · ${b.targets.map(id=>escape(actionLabel(s,content(),id))).join(', ')}</button>`).join('');
            // U28-02 (User28 T18: Arcane Wave on MEDIUM, both beetles sprinted to ENGAGED before his turn and the wave was
            // lost): the two ways to aim an area attack side by side, named: a fixed band, or a foe the area follows to the
            // band it stands in on his turn (the existing aim 'target', .281 GPT-280-05; the fight rules are unchanged)
            const anchors=[...new Set(choices.flatMap(b=>b.targets))].map(id=>targets.find(t=>t.id===id)).filter(t=>t?.hostile || t?.quarry);
            if(choices.length)aims=`<span class="av-dim avereth-aim-group">Fixed range</span>${aims}`
                +(anchors.length?`<span class="av-dim avereth-aim-group">Follow target</span>${anchors.map(t=>`<button type="button" data-avereth-aim="${escape(t.id)}" aria-pressed="${choice.aim==='target' && choice.target===t.id}">${escape(t.label)}${t.band?' · '+escape(t.band):''}</button>`).join('')}`:'')
                +`<div class="av-note av-dim" id="avereth-aim-hint">${escape(aimHint(draft()))}</div>`;
        } else if(!activePanel && (a?.needsTarget || projected.tactical || choice.openFight)){
            aims=targets.filter(t=>projected.tactical?t.hostile || t.id===choice.target:true).map(t=>`<button type="button" data-avereth-aim="${escape(t.id)}" aria-pressed="${choice.target===t.id}">${escape(t.label)} · ${escape(t.band || '')}${t.surrendered?' · surrendered':''}</button>`).join('');
            // User29 P01: a step or sprint needs no target; the first choice is the step among all visible foes
            if(a?.optionalTarget && !a.needsTarget)aims=`<button type="button" data-avereth-aim="" aria-pressed="${!choice.target}">(all visible enemies)</button>`+aims;
            else if(a?.optionalTarget && a.needsTarget)aims=`<span class="av-dim avereth-aim-group">Choose a direction, left or right</span>`+aims;
        } else if(activePanel && a?.optionalTarget && !a.needsTarget){
            // in a fight the foes are chosen in the combat panel; the step among all of them is chosen here
            aims=`<button type="button" data-avereth-aim="" aria-pressed="${!choice.target}">(all visible enemies)</button>`;
        }
        paint('#avereth-action-targets',aims);
        const d=draft();chip.hidden=!d && !choice.hint;controls.querySelector('#avereth-action-send-row').hidden=!d;
        // Kampfregie (.303): in a fight that is not told round by round, the player may ask for this round's story
        const narrateRow=controls.querySelector('#avereth-action-narrate-row');
        const walk=d?.selection.kind==='go' && settings().travelNarration==='visited';
        const caption=walk?' Narrate journey':' Narrate round';
        if(narrateRow.lastChild.textContent!==caption)narrateRow.lastChild.textContent=caption;
        narrateRow.title=walk?'Tell this journey even on a familiar route':'Narrate this round even without a message';
        narrateRow.hidden=!walk && !(d && (state().encounter || ['attack','phase'].includes(d.selection.kind)) && combatNarration(settings())!=='narrated');
        if(narrateRow.hidden)narrateRow.querySelector('input').checked=false;
        chip.querySelector('span').textContent=d?.label || choice.hint || '';
        if(d)mode.value=d.mode;
        // D11: one stealth switch, in the row of the chosen travel step; its label and scope follow the step
        const quiet=controls.querySelector('#avereth-travel-stealth');
        // MV-12: the same switch on a step of the scene outside a fight (a quiet approach, rolled by the engine)
        const quietStep=d?.selection.kind==='move' && !state().encounter && !state().pending_combat?.length;
        quiet.hidden=!((d?.selection.kind==='go' && d.stealth) || quietStep);
        if(!quiet.hidden) {
            const load=sheetSneakPct(s.entities.pc.sheet,content());
            const hint=load?' · AGI '+load+'% near creatures':'';
            quiet.querySelector('span').textContent=(quietStep?'Sneak':d.stealth.label)+hint;
            quiet.title=load?'Armor affects stealth AGI only with a visible creature at MEDIUM or closer.':'';
            quiet.querySelector('input').checked=!!d.selection.stealth;
        }
        travel.querySelectorAll('[data-avereth-travel]').forEach(b=>b.setAttribute('aria-pressed',String(d?.selection.kind==='go' && d.optionKey===b.dataset.averethTravel)));
        const c=context(),u=c.chat.findLastIndex(m=>m.is_user),r=c.chat[u]?.extra?.avereth;
        controls.querySelector('#avereth-action-revise').hidden=!(d && r?.action_error && !r.events?.length);
        activePanel?.querySelectorAll('[data-avereth-select-skill]').forEach(b=>b.setAttribute('aria-pressed',String(choice.action===`skill:${b.dataset.averethSelectSkill}`)));
        activePanel?.querySelectorAll('[data-avereth-select-target]').forEach(b=>b.setAttribute('aria-pressed',String(choice.target===b.dataset.averethSelectTarget)));
        markLine();
        drawTacticAsk(s,!!d);
        updateStatus();
    }
    // .279 (K4.1, variant C; GPT-279-06): the chosen target's marker and the reach of the chosen attack in the passive
    // combat line, and under each band to Alaric the band to that target; all from the panel's own data (lineBand), no
    // distance measured here. The line has no buttons: choosing stays with the table and the skill row.
    function markLine(){
        const line=activePanel?.querySelector('[data-line-bands]');
        if(!line)return;
        const id=choice.action?.startsWith('skill:')?choice.action.slice(6):null;
        const skillButton=id?[...activePanel.querySelectorAll('[data-avereth-select-skill]')].find(b=>b.dataset.averethSelectSkill===id):null;
        line.dataset.lineRange=skillButton?.dataset.averethSkillReach ?? '';
        let bands={};try{bands=JSON.parse(line.dataset.lineBands || '{}');}catch{bands={};}
        const of=choice.target?bands[choice.target] || {}:{};
        const name=choice.target?[...activePanel.querySelectorAll('[data-avereth-select-target]')].find(b=>b.dataset.averethSelectTarget===choice.target)?.firstChild?.textContent?.trim():'';
        activePanel.querySelectorAll('[data-line-of]').forEach(el=>{const b=of[el.dataset.lineOf];el.textContent=b && name?`to ${name}: ${b}`:'';});
        line.querySelectorAll('[data-line-id]').forEach(el=>el.toggleAttribute('data-line-chosen',!!choice.target && el.dataset.lineId===choice.target));
    }
    // .279 (K4.2): "Taktik anfragen" in the action draft: the party tab's request (same options, same command)
    let tacticStamp=null,tacticModel=null;
    // .281 (GPT-280-06): with the lead agreed by one companion and not by another, the note and the button say what the
    // chosen option is: an instruction (no turn) or a request (his turn)
    function tacticMode(){
        const box=controls.querySelector('#avereth-tactic-ask'),ask=tacticModel;if(!ask)return;
        const o=ask.options.find(o=>o.value===box.querySelector('select').value);
        box.querySelector('#avereth-tactic-note').textContent=o?.note || ask.note;
        box.querySelector('#avereth-tactic-send').textContent=o?.button || ask.button;
    }
    controls.querySelector('#avereth-tactic-ask select').onchange=tacticMode;
    function drawTacticAsk(s,drafted){
        const box=controls.querySelector('#avereth-tactic-ask'),ask=tacticAsk(s,content(),{draft:drafted});
        tacticModel=ask;box.hidden=!ask;if(!ask){tacticStamp=null;return;}
        box.querySelector('summary').textContent=ask.summary;
        const stamp=key()+'|'+stampNow()+'|'+ask.options.map(o=>o.value).join(',');
        if(stamp!==tacticStamp) {
            tacticStamp=stamp;
            const select=box.querySelector('select'),prior=select.value;
            select.replaceChildren(...ask.options.map(o=>new Option(o.label,o.value)));
            if(ask.options.some(o=>o.value===prior))select.value=prior;
        }
        tacticMode();
    }
    // HUD-01: a single attack out of reach that the step closer before it reaches – the hint says how to choose both
    function reachHint(selection,check,area=false){
        if(selection.kind!=='attack' || selection.approach || !check.range || check.range.moved)return {text:'',approach:false};
        const step=minorChoices().find(m=>m.kind==='move' && m.dir==='closer');
        const both=step && {id:selection.id,kind:'phase',steps:[{kind:'move',id:uid(),dir:'closer',target:area?null:selection.target},selection]};
        // N1-B-41003 Zug 15: Bei LONG bringt der Schritt nur auf MEDIUM; die Kombination ist gültig (ENT-421 N5 B), aber der
        // Angriff bleibt aus (preview.approach_only). Der Hinweis verspricht dann nicht mehr, dass beides zusammen geht.
        const v=both && validateActionSelection(both,state(),content());
        if(!v?.ok || area && !v.preview?.targets?.includes(selection.target))return {text:'',approach:false};
        // GPT-K307 (Nichtblocker): die Stufe der Annäherung kommt aus der Vorschau, nicht aus dem eigenen Hinweistext
        const only=!!v.preview?.approach_only;
        return {approach:only?'only':'both',text:only ? ' — Choose “Move closer” to approach. You will still be out of range to attack.' : ' — Choose “Move closer” to move and attack together.'};
    }
    function selectChoice(){
        drafts.delete(key());
        choice.hint='';choice.approach=false;
        function explain(message) {
            choice.hint=message;
            refresh();
        }
        const a=options.find(a=>a.key===choice.action);if(!a){refresh();return;}
        const {kind,skill,object,dir}=a;
        let selection={id:uid(),kind,...(skill?{skill}:{}),...(object?{object}:{}),...(dir?{dir}:{})};
        if(a.link) {
            selection.link=a.link;
            selection.target=choice.target=a.target;
        }
        if(a.together) selection.together=true;
        if(a.protect) selection.target=a.protect;
        if(kind==='surrender') {
            if(a.group) selection.group=true;
            selection.target=choice.recipient || null;
            selection.terms=Object.entries(choice.quantities || {}).filter(([,qty])=>qty!==0).map(([object,qty])=>({object,qty,mode:'offer'}));
        }
        if(kind==='negotiation_answer')selection.accept=a.accept;
        if(kind==='secure') Object.assign(selection,{anchorRef:a.anchorRef,intentId:a.intentId});
        if(kind==='refill' && a.ammo)selection.ammo=a.ammo;
        if(kind==='attack')selection.approach=false;
        // .318 (Munition): a bow attack takes the arrow he picked in the arrow row; none picked, the quiver's active sort
        // (the engine's rule, pickSort). A pick no longer in the quiver is dropped, never refused
        const arrows=kind==='attack' && skillOf(content(),skill,state())?.ammo?arrowChoices(state(),content(),choice.ammo):[];
        if(choice.ammo && arrows.some(x=>x.key===choice.ammo))selection.ammo=choice.ammo;
        if(mobilitySkill(a)) {
            selection.dir=direction.value;
            if(choice.way)selection.direction=choice.way;
            if(choice.target)selection.target=choice.target;
        }
        if(a.area){
            const available=bands(selection);
            // .280 (FV4): a foe he chose (in the table) stays his target; a band he chose stays his band.
            // .281 (GPT-280-05): a chosen foe no band reaches is said so, never turned into the band chosen before it
            const aim=areaAim(available,choice);
            if (aim.missing) {
                const anchor=aim.missing==='target' ? targets.find(t=>t.id===choice.target)
                    : targets.find(t=>t.hostile && !t.surrendered && t.band===choice.band) || (!available.length && targets.find(t=>t.hostile && !t.surrendered));
                const attempted=anchor && compose({...selection,target:anchor.id});
                const check=attempted && validateActionSelection(attempted,state(),content());
                if(aim.missing==='target' && check?.range) {
                    const hint=reachHint(attempted,check,true);
                    choice.approach=hint.approach;
                    return explain(check.reason+hint.text);
                }
                const reason=check?.reason;
                return explain(reason || (aim.missing==='target'?'Out of reach. Choose another target or range.'
                    : available.length?'Select a range band.':'No range band in reach.'));
            }
            selection.target=aim.target;selection.band=aim.band;selection.aim=aim.aim;
        }else if(a.optionalTarget && choice.way) {
            selection.direction=choice.way;
            selection.target=null;
        }else if(a.needsTarget){
            // Mechanik-Naturtest HUD-10 (M3-W-32047-T1 #11, #22: "Aktionsziel wählen." in a fight with one foe left, one more
            // look each): the one foe there is is the target of an action against a foe; with several he chooses
            if(!choice.target){const foes=targets.filter(t=>t.hostile && !t.surrendered);if(foes.length===1)choice.target=foes[0].id;}
            if(!choice.target)return explain(a.optionalTarget?'Choose a target to the left or right.':'Choose a target.');selection.target=choice.target;}
        // User29 P01: a target he chose for his step or sprint is kept; without one the step goes among all visible foes
        else if(a.optionalTarget && choice.target)selection.target=choice.target;
        const main=selection;
        selection=compose(main);
        if (!selection) return explain('Choose who to approach.');
        const check=validateActionSelection(selection,state(),content());
        if(!check.ok){
            // G2: the step closer that makes this attack possible is offered as one choice (the stage's button)
            const hint=reachHint(selection,check);choice.approach=hint.approach;
            return explain(check.reason+hint.text);
        }
        const affected=check.preview?.targets || [];
        // .281 (GPT-280-05): the label says whether he aims at a foe ("Ziel …") or at a band ("Band …")
        let label=a.label+aimLabel(main,id=>actionLabel(state(),content(),id))+(affected.length>1?` · hits ${affected.map(id=>actionLabel(state(),content(),id)).join(', ')}`:'');
        const walks=check.preview?.paths || (check.preview?.move?[check.preview.move]:[]);
        for(const m of walks) if(Number.isFinite(m.from)) label+=' · '+[m.from,m.via,m.to].filter(Number.isFinite).join(' → ');
        if(a.kind==='surrender'){
            const assets=surrenderAssets(state(),content());
            label+=' · '+(main.terms.map(l=>l.qty+' × '+assets.find(a=>a.object===l.object).name).join(' + ') || 'nothing in return');
        }
        // .318: the arrow the shot takes, with its bonus and effect (the same sort the strike books)
        const shot=arrows.find(x=>x.on);if(shot)label+=` · ${shot.name}${shot.bonus?' +'+shot.bonus:''}`;
        if(a.kind==='skill' && main.dir)label+=main.dir==='away'?' · back':' · closer';
        // User29 P01/P04: the bands the step or sprint changes now (the engine's own functions; no promise for after the
        // others' turns)
        if(check.preview?.chase)label+=` · Chase: it flees · ${check.preview.chase.chance}% it gets away`;
        else if(check.preview?.steps?.length)label+=' · '+check.preview.steps.map(x=>`${actionLabel(state(),content(),x.id)} ${x.from} → ${x.to}`).join(', ');
        if(selection.kind==='phase') {
            const m=minorChoices().find(o=>o.key===minor.value);
            const step=selection.steps[choice.minorFirst?0:1];
            const second=m.label+(m.protect?'':step.target?' · '+actionLabel(state(),content(),step.target):step.direction==='left'?' ←':step.direction==='right'?' →':'');
            if (check.preview.band && main.band && check.preview.band!==main.band) label+=' · range '+check.preview.band;
            label=choice.minorFirst?second+' → '+label:label+' → '+second;
            if(check.preview.costs.length) label+=' · '+check.preview.costs.map(c=>c.amount+' '+c.resource.toUpperCase()).join(' + ');
            // N5 B (Mechanikrunde, ENT-421): before a fight the step is made, the attack still out of reach is not
            if(check.preview.approach_only) label+=' · move only, still out of attack range';
        } else if(check.preview.cost && a.skill) {
            const resource=skillOf(content(),a.skill,state())?.cost?.resource;
            if(resource)label+=' · '+check.preview.cost+' '+resource.toUpperCase();
        }
        // MV-08 (.317): a side action sent alone is his whole turn – said before he sends it
        if(state().encounter && selection.kind!=='phase' && combatSlot(a,content(),state())==='minor')label+=' · side action only · ends your turn';
        // .280 (FV4): before the fight begins, who may act first (no promise: the order is drawn as it begins)
        // U28-02: a fixed band is no promise that the foes stay in it; a chosen foe is followed (aimHint says it in full)
        const opening=openingWarning(check.preview,id=>actionLabel(state(),content(),id));
        if(opening)label+=' · '+opening+(main.aim==='band'?' (fixed range)':main.aim==='target'?' (follows target)':'');
        const area=a.area && main.band?{aim:main.aim,band:main.band,target:main.target,ahead:check.preview?.ahead || []}:undefined;
        drafts.set(key(),{selection,label,mode:settings().actionTextMode || 'hud_free',base_revision:stampNow(),...(area?{area}:{})});refresh();
    }
    // the mode chosen for a fight or a board draft is the default of the next such draft; a pane's typed draft (F5,
    // always "Text ist nur Rollenspiel" at first) and travel keep it unchanged (review of .275)
    mode.onchange=()=>{const d=draft();if(d){d.mode=mode.value;if(d.selection.kind!=='go' && !d.pane){settings().actionTextMode=mode.value;context().saveSettingsDebounced();}refresh();}};
    controls.querySelector('#avereth-travel-stealth input').onchange=e=>{
        const d=draft();if(!d || !['go','move'].includes(d.selection.kind))return;
        const selection={...d.selection};if(e.target.checked)selection.stealth=true;else delete selection.stealth;
        const check=validateActionSelection(selection,state(),content());
        if(!check.ok){tell(check.reason);refresh();return;}
        d.selection=selection;
        d.label=d.selection.kind==='move'?`${d.label.replace(/ · sneak$/,'')}${selection.stealth?' · sneak':''}`:`Travel ${selection.label}${selection.stealth?` · ${d.stealth.label.toLowerCase()}`:''}`;refresh();
    };
    direction.onchange=selectChoice;
    // HUD-01: a side action that steps closer goes before the attack unless he turns the order (⇄ Tauschen)
    minor.onchange=()=>{if(!minor.value)choice.minorFirst=false;else if(minorChoices().find(m=>m.key===minor.value)?.dir==='closer' && options.find(a=>a.key===choice.action)?.kind==='attack')choice.minorFirst=true;selectChoice();};
    order.onclick=()=>{choice.minorFirst=!choice.minorFirst;selectChoice();};
    controls.querySelector('#avereth-way').onchange=e=>{
        choice.way=e.target.value;
        if(choice.way) {
            choice.moveTarget=null;
            if(!minor.value) choice.target=null;
        }
        selectChoice();
    };
    controls.querySelector('#avereth-move-target').onchange=e=>{choice.moveTarget=e.target.value || null;choice.way=null;selectChoice();};
    controls.querySelector('#avereth-action-clear').onclick=()=>{drafts.delete(key());clearControls();refresh();};
    // .279 (K4.2): asking is his turn: the drafted action is set aside first, said in the button and the note; only a
    // request that can be sent sets it aside (typed text or a closed input keep both as they are)
    controls.querySelector('#avereth-tactic-send').onclick=()=>{
        const box=controls.querySelector('#avereth-tactic-ask'),value=box.querySelector('select').value;
        if(!value || box.hidden)return;
        const field=textarea(),busy=blocked() || (generating && 'Narration in progress.') || ((field.disabled || field.readOnly) && 'Input locked.')
            || (field.value.trim() && 'Send or clear your message first.') || null;
        if(busy){tell(busy);return;}
        const ask=tacticAsk(state(),content(),{draft:!!draft()}),option=ask?.options.find(o=>o.value===value);
        if(!option){refresh();tell('The world has changed. Check your selection.');return;}
        // .280 (FV2): within an agreed lead the instruction costs no turn: the drafted action stays for his own send (its
        // base follows the booked instruction once it still holds there: rebase, see refresh). .281 (GPT-280-06, ENT-306):
        // whether the lead holds is the chosen companion's, not everyone's: a request to one outside it is his turn
        if(draft() && !option.lead){drafts.delete(key());clearControls();}
        box.open=false;
        const kept=option.lead ? draft() : null,stamp=stampNow();
        // .281 (GPT-280-06): the instruction it is kept across, sent on the draft's own revision; any other is none
        if(sendSystem('#party tactic '+value,null,{keepDraft:!!kept}) && kept) kept.rebase=kept.base_revision===stamp ? leadInstruction(stamp,value) : null;
    };
    controls.querySelector('#avereth-action-send').onclick=()=>{if(draft() && !generating && !blocked())document.getElementById('send_but')?.click();};
    box.querySelector('#avereth-action-retry').onclick=async event=>{
        const button=event.currentTarget;
        if(button.hidden || button.disabled)return;
        button.disabled=true;
        try { await retry({reread:button.hasAttribute('data-reread')}); refresh(); }
        catch(e){refresh();tell(e.message);}
    };
    controls.querySelector('#avereth-action-revise').onclick=async()=>{
        try {
            const c=context(),d=draft(),u=c.chat.findLastIndex(m=>m.is_user),m=c.chat[u],r=m?.extra?.avereth,old=actionInputOf(m);
            if(!d || !old || !r?.action_error || r.events?.length || c.chat.slice(u+1).some(m=>m.extra?.avereth?.events?.length))throw new Error('Only the last pending selection can be replaced here');
            const check=validateActionSelection(d.selection,state(),content());if(!check.ok)throw new Error(check.reason);
            m.extra.avereth_action_input={...old,revision:old.revision+1,text:m.mes,mode:'hud_roleplay',selection:structuredClone(d.selection),label:d.label,base_revision:actionPrefix(c.chat,u)};
            displayInput(m,m.extra.avereth_action_input);
            const owner=key();while(c.chat.at(-1)?.extra?.avereth_notice_for===u)c.chat.pop();
            await save(c);drafts.delete(owner);
            if(key()!==owner)throw new Error('Chat changed');
            await c.reloadCurrentChat();if(key()!==owner)throw new Error('Chat changed');
            await context().generate('regenerate');
        }catch(e){tell(e.message);}
    };
    // .281 (GPT-280-06): only after exactly the instruction it was kept across is booked within the lead, as the last input on
    // the draft's revision (not after a foreign edit, a swipe, a failed send or a request outside the lead), and only while
    // the drafted action still holds in the world after it
    function rebaseKept(){
        const kept=draft();
        if(kept?.rebase && !generating && kept.base_revision!==stampNow() && leadBooked(context().chat,state(),kept.rebase)
            && validateActionSelection(kept.selection,state(),content()).ok){kept.base_revision=stampNow();kept.rebase=null;}
    }
    function refusal(){
        // a slash command is SillyTavern's (no turn of the engine): the lock of a record that no longer applies lets it
        // pass, so /cut can delete what the lock names (review of .275)
        const block=blocked({slash:/^\s*\//.test(textarea().value)});if(block)return block;
        if(status()?.localOnly) {
            const text=textarea().value.trim();
            if(draft()?.selection?.kind!=='attack' || (text && text!==capture?.generatedLabel) ||
                document.getElementById('avereth-action-narrate')?.checked) return localOnlyNotice;
        }
        if(passSystem && textarea().value.trim()===passSystem)return null;
        // HUD-01: a mark that is no action yet stops the send and says that "Entfernen" sends his words alone
        const d=draft();if(!d)return choice.hint ? `Cannot send selection ${choice.hint} or press “Remove” to send just the text` : null;
        if(/^\s*[#/]/.test(textarea().value))return 'Remove the selection before using a command';
        if(d.expectedText !== undefined && d.expectedText !== textarea().value)return 'Trade text changed. Remove and confirm the selection again.';
        rebaseKept();
        if(d.base_revision!==stampNow())return 'The world has changed. Select your action again.';
        const valid=validateActionSelection(d.selection,state(),content());return valid.ok?null:valid.reason;
    }
    function intercept(e){
        if(!enabled())return;
        const target = e.type === 'click' && e.target.closest?.('[data-avereth-target-choice]');
        if (target) {
            e.preventDefault();
            const chat = context().chat, index = Number(target.dataset.source), id = target.dataset.averethTargetChoice;
            if (chat.length !== index + 2 || !chat[index]?.is_user || !state().scene.present.includes(id) || blocked() || generating || draft() || textarea().value.trim()) return;
            textarea().value = chat[index].mes + ' (Target: ' + target.textContent + ', ' + id + '.)';
            textarea().dispatchEvent(new Event('input', {bubbles:true}));
            textarea().focus();
            return;
        }
        const send=e.type==='click'?e.target.closest?.('#send_but'):e.target===textarea() && e.key==='Enter' && !e.shiftKey && !e.isComposing;
        if(!send)return;
        if(document.body.classList.contains('avs-active') && (e.repeat || e.detail>1 || generating || binding)){
            e.preventDefault();e.stopImmediatePropagation();return;
        }
        if (textarea().value.trim().toLowerCase()==='#party') {
            e.preventDefault(); e.stopImmediatePropagation();
            textarea().value='';
            partyPanel.open();
            return;
        }
        const no=refusal();if(no){e.preventDefault();e.stopImmediatePropagation();tell(no);return;}
        armedUI={origin:origin(),type:'normal',blocked:null};
        // User29 P27: the send click fills the empty field first (as reserve would): his natural sentence, else the label
        const d=draft();armedUI.selection=!passSystem && d?.selection;if(d && !textarea().value.trim()){const said=naturalText(d.selection,state(),content()) || d.label;textarea().value=said;armedUI.generatedLabel=said;}
        // .277 (E3): a system action ("#equip …", "#party …") is no narrated turn: its pane stays open
        armedUI.system=/^#/.test(textarea().value.trim());
    }
    document.addEventListener('click',intercept,true);document.addEventListener('keydown',intercept,true);
    document.addEventListener('click',event=>{
        if(!enabled())return;
        const quest=event.target.closest?.('[data-avereth-quest]');
        if(quest && quest.closest('#chat')){
            event.preventDefault();
            if(blocked() || generating){tell(blocked() || 'Narrating');return;}
            if(draft()){tell('Send or remove the selected action first.');return;}
            const selection={id:uid(),kind:'quest.accept',quest:quest.dataset.averethQuest},check=validateActionSelection(selection,state(),content());
            if(!check.ok){tell(check.reason);return;}
            drafts.set(key(),{selection,label:`Accept ${state().quests[selection.quest].title}`,mode:settings().actionTextMode || 'hud_free',base_revision:stampNow()});
            refresh();if(!textarea().value.trim())document.getElementById('send_but')?.click();return;
        }
        const go=event.target.closest?.('[data-avereth-travel]');
        if(go && travel.contains(go)){event.preventDefault();const o=travelKeys.get(go.dataset.averethTravel);if(o)proposeTravel(o);return;}
        const skill=event.target.closest?.('[data-avereth-select-skill]'),aim=event.target.closest?.('[data-avereth-select-target]'),action=event.target.closest?.('[data-avereth-action]'),target=event.target.closest?.('[data-avereth-aim]'),band=event.target.closest?.('[data-avereth-band]');
        if(!skill && !aim && !action && !target && !band)return;
        if((skill || aim) && (!activePanel || !(skill || aim).closest(':is(.avereth-combat-hud,.custom-avereth-combat-hud)')?.isSameNode(activePanel)))return;
        if((action || target || band) && !controls.contains(action || target || band))return;
        event.preventDefault();
        chooseAction(skill || action ? {action:skill?`skill:${skill.dataset.averethSelectSkill}`:action.dataset.averethAction}
            : band ? {band:band.dataset.averethBand,reference:band.dataset.averethReference}
            : {target:aim?aim.dataset.averethSelectTarget:target.dataset.averethAim});
    });
    function chooseAction(input) {
        if(input.moveTarget!==undefined){choice.moveTarget=input.moveTarget || null;choice.way=null;}
        if(input.action){
            const next=input.action;
            // HUD-01 (Mechanik-Naturtest 10.12.2026, M1-G-31015 Rogue, M1-E-31008 Warrior; ENT-421): "Näher gehen" and an
            // attack chosen one after the other are both his choices – the attack with the step as its side action, the step
            // first (the approach before the strike); neither replaces the other any more. Nothing is chosen for him.
            const was=options.find(a=>a.key===choice.action),now=options.find(a=>a.key===next);
            const step=[was,now].find(a=>a?.kind==='switch_weapon' || a?.kind==='move' && a.dir==='closer'),strike=[was,now].find(a=>a?.kind==='attack');
            if(step && strike && was!==now){
                choice.action=strike.key;choice.band=null;refresh();
                if([...minor.options].some(o=>o.value===step.key)){minor.value=step.key;choice.minorFirst=step.kind!=='switch_weapon' || was===step;}
                selectChoice();return;
            }
            // MV-08 (.317): the same for every other side action (dodge, potion, guard, …) – chosen before or after a main
            // action it stays the side action in his order of choice; a side action alone stays possible after "Clear"
            const slot=a=>a && combatSlot(a,content(),state());
            const side=[was,now].find(a=>slot(a)==='minor' && minorChoices().some(m=>m.key===a.key)),
                main=[was,now].find(a=>slot(a)==='major' && a.kind!=='negotiation_answer');
            if(side && main && was!==now){
                choice.action=main.key;choice.band=null;refresh();
                if([...minor.options].some(o=>o.value===side.key)){minor.value=side.key;choice.minorFirst=was===side;selectChoice();return;}
                choice.action=was.key;
            }
            if(next!==choice.action){delete choice.moveTarget;delete choice.way;delete choice.reference;delete choice.quantities;delete choice.recipient;minor.value='';choice.minorFirst=false;direction.value='away';}
            choice.action=next;choice.band=null;
        }
        // .280 (FV4): what he chose last, a foe or a band, is what an area attack aims at (.281, GPT-280-05: a foe chosen
        // after a band clears the band, so no band stays marked or is used in the foe's place)
        if(input.target!==undefined){if(!minor.value)choice.way=null;choice.target=input.target;choice.aim='target';choice.band=null;}
        if(input.band){choice.reference=input.reference;choice.band=input.band;choice.aim='band';}
        // .318: the arrow sort he picks; changing it is free and keeps the rest of his choice
        if(input.ammo!==undefined)choice.ammo=input.ammo || null;
        selectChoice();
    }
    function stageState(snapshot) {
        const a=options.find(a=>a.key===choice.action);
        const current=snapshot && view?.state===snapshot?view:null;
        return {choice:{...choice},minor:minor.value,minorMoves:movingMinor(),direction:direction.value,options,targets,draft:draft(),
            view:current,
            bands:a?.area?current?.bands ?? bands({id:'preview',kind:a.kind,skill:a.skill,approach:false}):[],
            arrows:a?.kind==='attack' && skillOf(content(),a.skill,state())?.ammo?arrowChoices(state(),content(),choice.ammo):[],
            generating,localOnly:!!status()?.localOnly,busy:generating || !!binding || !!blocked()};
    }
    function stageChoice(input,revision) {
        if(!enabled() || revision!==stampNow() || controlsOrigin!==key() || generating || binding || blocked()){
            tell('Turn in progress or scene changed. Select again.');return false;
        }
        if(draft()?.pane || ['go','trade.accept','trade.ask','quest.accept'].includes(draft()?.selection.kind)){
            tell('Send or clear the prepared action first.');return false;
        }
        if(input.action && !options.some(a=>a.key===input.action))return false;
        if([input.moveTarget,input.reference].some(id=>id && !targets.some(t=>t.id===id)))return false;
        if(input.ammo && !arrowChoices(state(),content()).some(x=>x.key===input.ammo))return false;
        // A visible bystander need not have joined the tactical roster yet.
        // Match the native single-target path, never turn a bystander into a movement reference.
        if(input.target && !targets.some(t=>t.id===input.target)){
            const s=state(), member=s.party?.members?.[input.target];
            if(!s.encounter || !attackTargetHere(s,input.target) || (member && member.mode!=='left'))return false;
        }
        chooseAction(input);return true;
    }
    function started(type,params,dryRun){
        if(dryRun || !enabled())return;
        generating=true;capture=armedUI || {origin:origin(),type:type || 'normal',blocked:null};armedUI=null;updateStatus();
    }
    function reserve(type,params,dryRun){
        if(dryRun || !enabled() || type && type!=='normal')return;
        if(!capture || originKey(capture.origin)!==key()){if(capture)capture.blocked='Chat changed';return;}
        capture.blocked=refusal();if(capture.blocked){tell(capture.blocked);return;}
        // .277 (decision E3): the narrated turn has started: the open pane closes (not for a system action)
        if(!capture.system)hub?.closeForTurn?.();
        if(capture.system && passSystem){passSystem=null;return;}
        const d=draft();if(!d)return;
        // User29 P27 (Fachplan §6 P27): with nothing written, the message is his natural sentence for the choice (action_text.js);
        // the label and its costs stay beneath it (displayInput), the selection stays the authority; no template: the label
        if(!textarea().value.trim()){const said=naturalText(d.selection,state(),content()) || d.label;textarea().value=said;capture.generatedLabel=said;}
        const c=context(),text=textarea().value;
        const input={v:1,id:uid(),revision:1,origin:{...origin(),campaign:c.chat[0]?.extra?.avereth?.events?.find(e=>e.t==='campaign.started')?.d?.seed},base_revision:d.base_revision,
            encounter:state().encounter?.id || null,mode:capture.generatedLabel===text?'hud_roleplay':d.mode,selection:structuredClone(d.selection),text,label:d.label,
            ...(d.tradeRoutine && text===d.label && text===d.expectedText ? {tradeRoutine:true} : {}),
            ...(capture.generatedLabel===text && text!==d.label?{generated:true,...(d.guildRoutine?{guildRoutine:true}:{})}:{}),
            ...(!document.getElementById('avereth-action-narrate-row')?.hidden && document.getElementById('avereth-action-narrate')?.checked?{narrate:true}:{})};
        c.chatMetadata.pending_action_input={index:c.chat.length,input,expectedText:text};capture.reserved=true;
    }
    async function bind(index){
        const c=context(),owner=capture,p=c.chatMetadata.pending_action_input;if(!p)return;
        if(index!==p.index || !c.chat[index]?.is_user || c.chat[index].mes!==p.expectedText || originKey(p.input.origin)!==key() || actionPrefix(c.chat,index)!==p.input.base_revision){
            if(capture)capture.blocked='Action skipped. Selection and saved message differ.';
            tell('Check your selection and message');return;
        }
        c.chat[index].extra ||= {};c.chat[index].extra.avereth_action_input=structuredClone(p.input);
        displayInput(c.chat[index],p.input);
        delete c.chatMetadata.pending_action_input;
        const job={key:originKey(p.input.origin)};
        job.promise=save(c).then(()=>{drafts.delete(job.key);if(capture===owner && owner)owner.bound=index;if(key()===job.key){clearControls();refresh();}})
            .catch(e=>{if(capture===owner && owner)owner.blocked=e.message;throw e;}).finally(()=>{if(binding===job)binding=null;});
        binding=job;await job.promise;
    }
    async function guard(){
        if(binding?.key===key())await binding.promise;
        if(capture && (capture.blocked || originKey(capture.origin)!==key()))return capture.blocked || 'Chat changed';
        const c=context(),p=c.chatMetadata.pending_action_input;
        if(p){await bind(p.index);if(c.chatMetadata.pending_action_input)return 'Ambiguous HUD selection';}
        if(capture?.selection && !capture.reserved)return 'Selection not bound. No turn spent. Select the action again.';
        if(capture?.reserved && capture.bound===undefined)return 'HUD selection unconfirmed';
        return null;
    }
    const c=context(),e=c.eventTypes;
    c.eventSource.on(e.GENERATION_ENDED,()=>{generating=false;updateStatus();});
    c.eventSource.on(e.GENERATION_STARTED,started);c.eventSource.on(e.GENERATION_AFTER_COMMANDS,reserve);c.eventSource.on(e.MESSAGE_SENT,bind);
    // Reload may finish only an exact persisted reservation. No draft is inferred from an arbitrary user message.
    async function resume(){try{if(context().chatMetadata.pending_action_input)await bind(context().chatMetadata.pending_action_input.index);refresh();}catch(e){tell(e.message);}}
    return {refresh,updateStatus,guard,resume,stageState,stageChoice,actions,hub,tradeHandlers,proposeTyped,sendSystem,
        onStageUpdate:fn=>{stageUpdate=fn;},invalidate:reason=>{if(capture)capture.blocked=reason;if(armedUI)armedUI.blocked=reason;},inspect:()=>({capture,binding:!!binding,generating}),selected:()=>draft()};
}
