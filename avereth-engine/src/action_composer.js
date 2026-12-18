import { installPartyPanel } from './ui_party.js';
import { travelOptions, travelById, stealthOf, OUT_SHOWN } from './v4/travel_options.js';
import { tradePartners } from './trade_input.js';
import { installHub } from './ui/view/hub.js';
import { restPlaceLine } from './ui/model/rest.js';
import { systemPreview, FOES } from './ui/model/system_actions.js';
import { adminBlocked } from './v4/native_actions.js';
import { talkDraft, teachDraft } from './ui/model/people.js';
import { attackTargetHere } from './v4/scene_handles.js';
import { knownHandle as sceneHandle } from './ui/model/visibility.js';
import { dungeonOf } from './v4/dungeon.js';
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
import {areaAim,aimLabel} from './ui/model/area_aim.js';
import {naturalText} from './action_text.js';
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
        const mode = input.mode === 'hud_roleplay' ? 'Auswahl + Rollenspiel' : 'Auswahl und Text gemeinsam geplant';
        m.extra.display_text = escape(m.mes) + '\n\n<small class="avereth-action-sent">'
            + (included ? '' : escape(input.label) + ' · ') + mode + '</small>';
    };
    const box=document.createElement('div');box.id='avereth-action-composer';box.className='avereth-action-composer av-ui';
    box.innerHTML=`<div><span id="avereth-action-status" role="status"></span> <button id="avereth-action-retry" type="button" hidden>Abschluss prüfen / fortsetzen</button></div><div id="avereth-action-home"></div>`;
    const area=textarea();if(!area)return null;area.closest('#send_form')?.prepend(box);
    const controls=document.createElement('section');controls.className='avereth-action-controls av-ui';
    controls.innerHTML=`<div id="avereth-action-choices"></div><div id="avereth-action-targets"></div>
      <div id="avereth-negotiation-status" role="status"></div><fieldset id="avereth-surrender-terms" hidden><legend>Angebot</legend></fieldset>
      <label id="avereth-mobility-label" hidden>Bewegungsrichtung <select id="avereth-mobility-dir"><option value="away">Zurück</option><option value="closer">Näher</option></select></label>
        <label id="avereth-way-label" hidden>Weg <select id="avereth-way"><option value="">Automatisch</option><option value="left">← Nach links</option><option value="right">Nach rechts →</option></select></label>
      <div id="avereth-phase-controls" hidden><select id="avereth-minor" aria-label="Nebenaktion"></select>
        <label id="avereth-move-target-label" hidden>Bewegungsziel <select id="avereth-move-target" aria-label="Bewegungsziel"></select></label>
        <button type="button" id="avereth-order" aria-label="Reihenfolge umkehren" hidden>⇄ Tauschen</button></div>
      <div id="avereth-action-chip" class="av-ui" hidden><span role="status"></span><label id="avereth-travel-stealth" class="av-check" hidden><input type="checkbox"> <span>Leise gehen</span></label><button id="avereth-action-clear" type="button">Entfernen</button></div>
      <div id="avereth-action-send-row" hidden><label>Optionaler Text im ST-Eingabefeld: <select id="avereth-action-mode" aria-label="Bedeutung des Begleittexts"><option value="hud_free">Auch Handlungen im Text berücksichtigen</option><option value="hud_roleplay">Text ist nur Rollenspiel</option></select></label><label id="avereth-action-narrate-row" hidden title="Kampfregie: diese Runde erzählen lassen, auch ohne eigenen Text"><input type="checkbox" id="avereth-action-narrate"> Runde erzählen</label><button id="avereth-action-send" type="button">Aktion senden</button></div>
      <details id="avereth-tactic-ask" hidden><summary></summary><select aria-label="Taktische Anfrage"></select> <button type="button" id="avereth-tactic-send"></button><div class="av-note av-dim" id="avereth-tactic-note"></div></details>
      <button id="avereth-action-revise" type="button" hidden>Ungebuchte Eingabe: nur Auswahl mit Rollenspiel ausführen</button>`;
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
    function minorChoices() {
        return options.filter(a=>combatSlot(a,content(),state())==='minor').flatMap(a=>a.skill
            ? ['away','closer'].map(dir=>({...a,key:a.key+':'+dir,dir,label:a.label+(dir==='away'?' · zurück':' · näher')})) : [a]);
    }
    function compose(s) {
        const m=minorChoices().find(a=>a.key===minor.value);
        if (s.kind==='negotiation_answer' || !m || combatSlot(s,content(),state())!=='major') return s;
        const area=options.find(a=>a.key===choice.action)?.anyArea;
        const focus=Object.hasOwn(choice,'moveTarget') ? choice.moveTarget :
            m.dir==='closer' && !area && !choice.way ? s.target || choice.target : null;
        const step={kind:m.kind,id:uid(),...(m.skill?{skill:m.skill}:{}),
            ...(m.kind==='move' || m.skill ? {dir:m.dir || 'away',target:focus??null,...choice.way?{direction:choice.way}:{}} : {})};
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
    rest.innerHTML = '<summary>Rasten</summary><select id="avereth-rest-duration" aria-label="Rastdauer"><option value="30">30 Minuten</option><option value="60">1 Stunde</option><option value="120">2 Stunden</option><option value="until dawn">Bis Tagesanbruch (06:00)</option><option value="until morning">Bis zum Morgen (08:00)</option><option value="">Eigene Dauer</option></select> <input id="avereth-rest-minutes" aria-label="Rastdauer in Minuten" type="number" min="1" max="1440" value="30" hidden> <button id="avereth-rest-start" type="button" aria-describedby="avereth-rest-reason">Rast beginnen</button> <span id="avereth-rest-reason" role="status"></span><div id="avereth-rest-place" class="av-dim"></div>';
    box.append(rest);
    const partyPanel=installPartyPanel(box,{state,content,revision:()=>key()+'|'+stampNow(),
        blocked:()=>blocked() || (generating?'Erzählung läuft.':null) ||
            (state().pending_combat?.length?'Begegnung zuerst auflösen.':null) ||
            (draft() || textarea().value.trim()?'Vorbereitete Eingabe zuerst senden oder entfernen.':null) || choice.hint ||
            (textarea().disabled || textarea().readOnly?'Eingabe gesperrt.':null),
        send:text=>{
            textarea().value=text;
            textarea().dispatchEvent(new Event('input',{bubbles:true}));
            document.getElementById('send_but')?.click();
        },tell});
    // UI-1 (E1): "Wege & Ziele" in place of "Bekannte Wege". The choices come from the one read-only target source
    // (src/v4/travel_options.js) that #go uses too; a click makes a draft (D3: "Aktion senden" plays it), never a turn.
    const travel=document.createElement('details');
    travel.id='avereth-travel';travel.className='avereth-shop av-ui av-panel';
    travel.innerHTML='<summary>Wege &amp; Ziele <small class="av-count"></small></summary><div class="av-travel-body"></div>';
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
            + `${tags?`<span class="av-tags">${tags}</span>`:''}${o.disabled?`<span class="av-why">Gesperrt: ${escape(o.disabled)}</span>`:''}</button>`;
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
        const party=[t.party.follow.length?`Folgt dir: ${t.party.follow.map(f=>escape(f.label)).join(', ')} (reist mit)`:'',
            t.party.wait.length?`Wartet: ${t.party.wait.map(w=>escape(w.label)+(w.at && s.places[w.at]?` (${escape(s.places[w.at].name)})`:'')).join(', ')} (bleibt)`:''].filter(Boolean).join(' · ');
        const html=[party?`<div class="av-note av-dim">${party}</div>`:''];
        if(t.options.length>=10)html.push(`<input type="search" class="av-search" aria-label="Ziel suchen" placeholder="Ziel suchen" value="${escape(travelFilter)}">`);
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
                +(more.length?`<details class="av-more" data-more="${g.key}"${travelOpen.has(g.key)?' open':''}><summary>Mehr (${more.length})</summary><div class="av-options">${more.map(travelCard).join('')}</div></details>`:'')+'</div>');
        }
        if(t.situation?.kind==='gate')html.push('<div class="av-note av-dim">Eine Reise zum Tor ist keine Zustimmung zum Eintritt oder zur Gebühr; das Tor fragt beim Eintreten.</div>');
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
        const why=blocked() || (generating && 'Erzählung läuft.') || ((field.disabled || field.readOnly) && 'Das Eingabefeld ist gesperrt.')
            || (/^\s*[#/]/.test(field.value) && 'Systembefehl im Eingabefeld: zuerst senden oder leeren.')
            || (d && d.selection.kind!=='go' && 'Eine andere Aktion ist bereits gewählt. Erst senden oder entfernen.') || (o.disabled && `Gesperrt: ${o.disabled}`) || null;
        if(why){tell(why);return false;}
        const selection={id:uid(),kind:'go',move:o.kind,...(o.kind==='go'?{to:o.to}:{}),...(o.gate?{gate:true}:{}),...(o.enter?{enter:true}:{}),label:o.label,...(stealth && stealthOf(o)?{stealth:true}:{})};
        const check=validateActionSelection(selection,state(),content());
        if(!check.ok){tell(check.reason);return false;}
        drafts.set(key(),{selection,label:`Reise: ${o.label}${selection.stealth?" · "+stealthOf(o).label:""}`,mode:'hud_roleplay',base_revision:stampNow(),optionKey:o.key,stealth:stealthOf(o)});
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
        const reason = block || (generating && 'Erzählung läuft.')
            || (selected && 'Vorbereitete Aktion zuerst senden oder entfernen: ' + selected.label)
            || ((field.disabled || field.readOnly) && 'Das Eingabefeld ist gesperrt.')
            || (field.value.trim() && 'Eingabetext zuerst senden oder leeren.')
            // review of .275: an open hint of "Kampf beginnen" holds back the rest as every send
            || choice.hint
            || (!restUntil() && (!Number.isInteger(n) || n < 1 || n > 1440) && 'Eine Rastdauer von 1 bis 1440 Minuten wählen.') || '';
        startRest.disabled = !!reason;
        restReason.textContent = reason;
        // the engine's own reading of the place (pulse.js pauseSafety): qualitative, never a chance
        const s = state(), place = rest.querySelector('#avereth-rest-place');
        if (place) place.textContent = s?.entities?.pc?.sheet ? restPlaceLine(s, content()) : '';
        return reason;
    }
    duration.onchange = () => { minutes.hidden = !!duration.value; updateRest(); };
    minutes.oninput = updateRest;
    area.addEventListener('input', updateRest);
    area.addEventListener('input', partyPanel.update);
    new MutationObserver(updateRest).observe(area, {attributes:true, attributeFilter:['disabled','readonly']});
    startRest.onclick = () => {
        if (!canRestHere(state()) || updateRest()) return;
        const field = textarea();
        field.value = '#rest ' + (restUntil() || restMinutes());
        field.dispatchEvent(new Event('input', {bubbles:true}));
        document.getElementById('send_but')?.click();
    };
    const tradeHandlers = {
        revision: tradeRevision, live: state, notice: tell,
        draftText(text, system = false) {
            const field = textarea();
            if (draft() || field.disabled || field.readOnly || (system && field.value.trim()) || /^\s*[#/]/.test(field.value)) {
                tell('Vorhandene Eingabe oder Auswahl zuerst abschließen.'); return false;
            }
            field.value = [text, field.value.trim()].filter(Boolean).join('\n');
            field.dispatchEvent(new Event('input',{bubbles:true})); field.focus();return true;
        },
        submit(result, stamp, companion) {
            const field = textarea(), extra = field.value.trim();
            if (draft() || field.disabled || field.readOnly || generating || blocked() || stamp !== tradeRevision() || /^\s*[#/]/.test(extra)) {
                tell(blocked() || 'Zug läuft oder die Auswahl muss erneuert werden.'); return false;
            }
            const settling = result.selection.kind === 'trade.accept';
            if (settling && extra && !companion) {
                tell('Bedingungen als freien Text vorbereiten. Für einen festen Abschluss den Zusatz als Begleitrede bestätigen.'); return false;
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
        const field=textarea(),busy=blocked() || (generating && 'Erzählung läuft.') || (!keepDraft && draft() && 'Vorbereitete Aktion zuerst senden oder entfernen.')
            || ((field.disabled || field.readOnly) && 'Das Eingabefeld ist gesperrt.') || (field.value.trim() && 'Eingabetext zuerst senden oder leeren.')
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
        const why=blocked() || (generating && 'Erzählung läuft.') || ((field.disabled || field.readOnly) && 'Das Eingabefeld ist gesperrt.')
            || (/^\s*[#/]/.test(field.value) && 'Systembefehl im Eingabefeld: zuerst senden oder leeren.')
            || (d && 'Eine andere Aktion ist bereits gewählt. Erst senden oder entfernen.') || null;
        if(why){tell(why);return false;}
        const local = guildRoutine && immediate && !field.value.trim();
        if(selection.kind==='guild.register' && !local){
            tell('Für die Registrierung zuerst die Eingabe senden oder leeren.');return false;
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
            tell('Bitte eine ganze Stückzahl zwischen 1 und 9999 wählen.');
            return false;
        }
        return systemAction('#'+type+' '+id+' '+qty,{type,object:id,qty});
    }
    const itemName=id=>tradeObject(state(),content(),id)?.name || id;
    const isPassiveOffer=id=>(state()?.decisions||[]).some(x=>x.id===id && x.kind==='passive');
    const offerName=id=>{const s=state(),d=(s?.decisions||[]).find(x=>x.id===id);if(d)return d.skill?.name || d.passive?.name || d.what || id;
        const o=(s?.decisions||[]).find(x=>x.kind==='class')?.options?.find(x=>x.id===id);return o?.name || id;};
    // his own words with one person named (E10 "Ansprechen…", E8 a teacher's lesson): put into the input, never sent
    const wordsWith=(id,make)=>{const s=state(),label=s?.entities?.[id]?sceneHandle(s,content(),id):id,field=textarea();
        if(draft() || /^\s*[#/]/.test(field.value) || field.disabled || field.readOnly){tell('Vorhandene Eingabe oder Auswahl zuerst abschließen.');return;}
        field.value=make(label,id,field.value);
        field.dispatchEvent(new Event('input',{bubbles:true}));field.focus();return true;};
    const actions={
            travelOption:id=>travelById(state(),content(),id),
            travel:id=>{const o=travelById(state(),content(),id);if(o)proposeTravel(o);else tell('Dieses Ziel ist von hier aus nicht verfügbar.');},
            // E9: a map node is the travel option of "Wege & Ziele" with that key (the map has no way of its own)
            travelKey:(key,stealth=false)=>{
                const o=travelOptions(state(),content()).options.find(x=>x.key===key);
                if(o)return proposeTravel(o,stealth);
                tell('Dieses Ziel ist von hier aus nicht verfügbar.');return false;
            },
            usable:()=>options.filter(a=>a.kind==='use').map(a=>a.object),
            use:id=>{const a=options.find(x=>x.kind==='use' && x.object===id);if(!a){tell('Dieser Gegenstand ist jetzt nicht als Aktion verfügbar.');return;}choice.action=a.key;choice.band=null;selectChoice();},
            // .276 (review C4): the same foe check as #equip itself, before anything is sent
            equip:id=>{const s=state(),why=adminBlocked(s)?FOES:null;if(why){tell(why);return;}return sendSystem('#equip '+id);},
            board:()=>proposeTyped({kind:'board.read'},'Gildenbrett lesen',{immediate:true}),
            turnIn:id=>proposeTyped({kind:'quest.turn_in',quest:id},`Abgeben: ${questTitle(id)}`,{immediate:true}),
            abandon:id=>proposeTyped({kind:'quest.abandon',quest:id},`Aufgeben: ${questTitle(id)}`,{immediate:true}),
            useNow:id=>systemAction('#use '+id,{type:'use',object:id,qty:1}),
            useTurn:id=>proposeTyped({kind:'use',object:id},`Benutzen: ${itemName(id)}`),
            unequip:slot=>{const r=state()?.entities?.pc?.sheet?.equipment?.[slot];const ref=typeof r==='string'?r:r?.object || r?.id;
                if(!ref){tell('Das ist nicht ausgerüstet.');return;}return systemAction('#unequip '+slot,{type:'unequip',object:'item.'+ref});},
            take:(id,qty)=>moveStack('take',id,qty),
            drop:(id,qty)=>moveStack('drop',id,qty),
            give:(id,to,qty)=>proposeTyped({kind:'give',object:id,to,...(qty?{qty}:{})},`Geben: ${itemName(id)}${qty?` ×${qty}`:''} an ${to && state()?.entities?.[to] ? sceneHandle(state(),content(),to) : to}`,{immediate:true}),
            // User29 P16 (E5): an offered Passive is answered by the System command itself (the same path as typing it); a
            // Skill or the class choice stays a typed turn
            accept:(offer,replace)=>isPassiveOffer(offer)?sendSystem(`#passives accept ${offer}${replace?` replace ${replace}`:''}`)
                :proposeTyped({kind:'development.accept',offer,...(replace?{replace}:{})},`Annehmen: ${offerName(offer)}`,{immediate:true}),
            decline:offer=>isPassiveOffer(offer)?sendSystem(`#passives decline ${offer}`)
                :proposeTyped({kind:'development.decline',offer},`Ablehnen: ${offerName(offer)}`,{immediate:true}),
            learn:(selection,what,duration)=>proposeTyped(selection,`Lernen: ${what}${duration?` (${duration})`:''}`),
            // .281 Etappe 7 (ENT-356): giving up a learning goal is the System command, confirmed in the pane
            abandonGoal:id=>sendSystem('#abandon '+id),
            pay:id=>{const d=(state()?.decisions||[]).find(x=>x.id===id);if(!d){tell('Diese Zahlungskarte gilt nicht mehr.');return;}return sendSystem('#pay '+id);},
            // E10 (§6.9): the jumps of a person card; nothing here is sent but the party's invitation (a request)
            talk:id=>wordsWith(id,talkDraft),
            // E8 (review of .275): a teacher's lesson starts with his own words (what to learn is his to name)
            teach:id=>wordsWith(id,teachDraft),
            tradeWith:id=>setTimeout(()=>{const sel=box.querySelector('#avereth-trade select[aria-label="Gegenpartei"]');
                if(sel && [...sel.options].some(o=>o.value===id)){sel.value=id;sel.dispatchEvent(new Event('change'));}},60),
            // a mark is no draft and no hint (a hint holds back every send): it is told in the status line only
            // review of .275: a skill already chosen follows the new mark (its draft is made again, as a target button does)
            attackTarget:id=>{choice.target=id;choice.openFight=true;if(choice.action)selectChoice();else refresh();
                tell(`Ziel markiert: ${sceneHandle(state(),content(),id)}. Fähigkeit wählen; angegriffen wird erst mit „Aktion senden“.`);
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
        const block=blocked();
        updateRest(null,block);
        tell(block || text);
        statusLine.dataset.blocked=String(!!v?.blocked);
        const retryButton=box.querySelector('#avereth-action-retry');
        retryButton.hidden=typeof v==='string' || !v.retry;
        // Arch-Paket 4 (§13.7.4): an incomplete world takeover offers "Erneut übernehmen" (a user action, never automatic)
        retryButton.textContent=typeof v==='object' && v.retryLabel || 'Abschluss prüfen / fortsetzen';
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
        const ahead=a?.ahead.length?`${a.ahead.map(name).join(', ')} ${a.ahead.length>1?'können':'kann'} vor ihm handeln. `:'';
        const band=a=>`Die Fläche zielt auf das Band ${a.band}, in dem ${name(a.target)} jetzt steht. Verlässt ${name(a.target)} es vor seinem Zug oder fällt aus, entfällt der Angriff (ohne Kosten), auch wenn andere dort stehen.`;
        const follow=a=>`Die Fläche folgt ${name(a.target)} in das Band, in dem er bei seinem Zug steht. Ob sie dort jemanden trifft und ob es in Reichweite liegt, prüft die Engine erst dann.`;
        if(a?.aim==='band' && a.target)return (ahead?'Achtung: '+ahead:'')+band(a)+(ahead?' Einen Gegner als Anker wählen, damit die Fläche ihm folgt.':'');
        if(a?.aim==='target' && a.target)return ahead+follow(a);
        return 'Festes Band: zielt auf das Band, in dem der gewählte Gegner jetzt steht; verlässt er es vor seinem Zug oder fällt aus, entfällt der Angriff (ohne Kosten), auch wenn andere dort stehen. Gegner als Anker: die Fläche folgt dem Gegner in sein Band; ob sie dort jemanden trifft, prüft die Engine bei seinem Zug.';
    }
    function refresh(){
        box.hidden=!enabled();controls.hidden=box.hidden;if(box.hidden){view=null;stageUpdate?.();return;}
        // .280 (FV2): a draft kept across an instruction within the agreed lead takes the world after it as its base, once
        // the instruction is booked and the drafted action is still valid there (else it is refused on sending, as ever)
        rebaseKept();
        const owner=key();if(controlsOrigin!==owner){clearControls();controlsOrigin=owner;travelFilter='';hub?.reset();}
        const s=state(),projected=availableActions(s,content());options=projected.actions;targets=projected.targets;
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
        const button=(a)=>`<button type="button" data-avereth-action="${escape(a.key)}" aria-pressed="${choice.action===a.key}">${escape(a.label)}</button>`;
        const items=options.filter(a=>a.kind==='use');
        // N5 B / N10 B (HUD matrix, ENT-421/426): before a fight "Näher gehen" and "Zurückweichen" stand beside the attacks
        // (the scene's step, one band; nothing starts): the step alone the engine accepts there had no button of its own
        // User29 P04: and the sprint, his whole action before a fight with a foe here (action_input offers it only then)
        const actions=options.filter(a=>a.kind!=='use' && (s.encounter || a.kind==='attack' || a.kind==='move' || a.kind==='sprint') && (!activePanel || ['move','sprint','flee','sidestep','surrender','negotiation_answer'].includes(a.kind)));
        // User20 R1 (UI-1 §4.1): outside a fight the attacks are "Kampf beginnen", open while foes are present, folded
        // when only someone attackable is; choosing a target or a skill only marks, the sent draft attacks
        const startFight=!s.encounter && targets.length && actions.length;
        const fightStart=startFight?`<details class="avereth-combat-start"${projected.tactical || choice.openFight?' open':''}><summary>Kampf beginnen</summary><div class="avereth-action-buttons">${actions.map(button).join('')}</div><div class="av-note av-dim">Ziel und Fähigkeit wählen markiert nur; angegriffen wird erst mit „Aktion senden“.${actions.some(a=>a.kind==='move')?' „Näher gehen“ allein ist ein Schritt in der Szene, kein Kampfbeginn.':''}</div></details>`:'';
        paint('#avereth-action-choices',`${s.encounter?`<div class="avereth-action-buttons">${actions.map(button).join('')}</div>`:fightStart}${items.length?`<details><summary>Gegenstände</summary><div class="avereth-action-buttons">${items.map(button).join('')}</div></details>`:''}`);
        const a=options.find(a=>a.key===choice.action);
        const offer=controls.querySelector('#avereth-surrender-terms');
        offer.hidden=a?.kind!=='surrender';
        if (!offer.hidden) {
            const recipients=negotiators(s).map(n=>new Option(n.label || n.name,n.id));
            const who=document.createElement('select');
            who.setAttribute('aria-label','Verhandlungspartner');
            who.replaceChildren(new Option('Anwesende ansprechen',''),...recipients);
            who.value=choice.recipient || '';
            who.onchange=()=>{choice.recipient=who.value;selectChoice();};
            offer.replaceChildren(Object.assign(document.createElement('legend'),{textContent:'Angebot'}),who);
            for (const asset of surrenderAssets(s,content())) {
                const label=document.createElement('label');
                label.append(asset.name+(asset.slot?' (ausgerüstet)':'')+' · verfügbar '+asset.qty+' ');
                const qty=document.createElement('input');
                Object.assign(qty,{type:'number',min:'0',step:'1',max:String(asset.qty),value:String(choice.quantities?.[asset.object] ?? 0)});
                qty.dataset.averethAsset=asset.object;
                qty.onchange=()=>{(choice.quantities ||= {})[asset.object]=qty.valueAsNumber;selectChoice();};
                label.append(qty);offer.append(label);
            }
        }
        const negotiation=s.encounter?.negotiation;
        let statusText=negotiation?'Antwort auf das Angebot steht aus.':'';
        if (negotiation?.reply) {
            const reply=negotiation.reply, assets=surrenderAssets(s,content());
            const terms=reply.terms.map(l=>({...l,name:[...assets,...negotiation.released].find(a=>a.object===l.object)?.name}));
            statusText=actionLabel(s,content(),reply.speaker)+' · '+reply.evidence+
                ' · Forderung '+(terms.length?describeTerms(terms):'ohne Gegenleistung');
            if (negotiation.released.length) statusText+=' · Bereits herausgegeben '+describeTerms(negotiation.released);
        }
        controls.querySelector('#avereth-negotiation-status').textContent=statusText;
        const mobility=a?.kind==='skill' && combatSlot(a,content(),s)==='minor';
        controls.querySelector('#avereth-mobility-label').hidden=!mobility;
        // G2: an attack before a fight may take its step closer as the side action wherever a target may be approached
        const allowMinor=(projected.tactical || projected.approach) && a && a.kind!=='negotiation_answer' && (s.encounter || a.kind==='attack' || a.kind==='use' && a.needsTarget) && combatSlot(a,content(),s)==='major';
        controls.querySelector('#avereth-phase-controls').hidden=!allowMinor;
        const prior=minor.value;
        minor.replaceChildren(new Option('Keine Nebenaktion',''));
        if (allowMinor) for (const m of minorChoices()) minor.add(new Option(m.kind==='sidestep'?'Ausweichen · Distanzschutz':m.label,m.key));
        minor.value=[...minor.options].some(o=>o.value===prior)?prior:'';
        // User29 P02: the step's own aim beside the area's anchor and band (three choices, each visible)
        const moveBox=controls.querySelector('#avereth-move-target-label'),moveSel=controls.querySelector('#avereth-move-target');
        const minorMove=minorChoices().find(m=>m.key===minor.value);
        const moving=minorMove?.kind==='move' || minorMove?.skill;
        const way=controls.querySelector('#avereth-way');
        way.value=choice.way || '';
        controls.querySelector('#avereth-way-label').hidden=!(s.encounter?.line && (moving || a?.optionalTarget || a?.kind==='skill' && combatSlot(a,content(),s)==='minor'));
        moveBox.hidden=!moving;
        if(!moveBox.hidden){
            moveSel.replaceChildren(new Option('(alle sichtbaren Gegner)',''),...targets.filter(t=>t.hostile || t.quarry).map(t=>new Option(t.label+(t.band?' · '+t.band:''),t.id)));
            moveSel.value=[...moveSel.options].some(o=>o.value===(choice.moveTarget || ''))?(choice.moveTarget || ''):'';
        }
        order.hidden=!minor.value;
        if (!minor.value) choice.minorFirst=false;
        order.setAttribute('aria-pressed',String(!!choice.minorFirst));
        let aims='';
        if(a?.area){
            const choices=bands({id:'preview',kind:a.kind,skill:a.skill,approach:false});
            aims=choices.map(b=>`<button type="button" data-avereth-band="${b.band}" data-avereth-reference="${escape(b.target)}" aria-pressed="${choice.band===b.band}">${b.band}${b.at && b.at!==b.band?' → '+b.at:''} · ${b.targets.map(id=>escape(actionLabel(s,content(),id))).join(', ')}</button>`).join('');
            // U28-02 (User28 T18: Arcane Wave on MEDIUM, both beetles sprinted to ENGAGED before his turn and the wave was
            // lost): the two ways to aim an area attack side by side, named: a fixed band, or a foe the area follows to the
            // band it stands in on his turn (the existing aim 'target', .281 GPT-280-05; the fight rules are unchanged)
            const anchors=[...new Set(choices.flatMap(b=>b.targets))].map(id=>targets.find(t=>t.id===id)).filter(t=>t?.hostile || t?.quarry);
            if(choices.length)aims=`<span class="av-dim avereth-aim-group">Festes Band:</span>${aims}`
                +(anchors.length?`<span class="av-dim avereth-aim-group">Gegner als Anker:</span>${anchors.map(t=>`<button type="button" data-avereth-aim="${escape(t.id)}" aria-pressed="${choice.aim==='target' && choice.target===t.id}">${escape(t.label)}${t.band?' · '+escape(t.band):''}</button>`).join('')}`:'')
                +`<div class="av-note av-dim" id="avereth-aim-hint">${escape(aimHint(draft()))}</div>`;
        } else if(!activePanel && (a?.needsTarget || projected.tactical || choice.openFight)){
            aims=targets.filter(t=>projected.tactical?t.hostile || t.id===choice.target:true).map(t=>`<button type="button" data-avereth-aim="${escape(t.id)}" aria-pressed="${choice.target===t.id}">${escape(t.label)} · ${escape(t.band || '')}</button>`).join('');
            // User29 P01: a step or sprint needs no target; the first choice is the step among all visible foes
            if(a?.optionalTarget && !a.needsTarget)aims=`<button type="button" data-avereth-aim="" aria-pressed="${!choice.target}">(alle sichtbaren Gegner)</button>`+aims;
            else if(a?.optionalTarget && a.needsTarget)aims=`<span class="av-dim avereth-aim-group">Richtung wählen: Gegner links oder rechts</span>`+aims;
        } else if(activePanel && a?.optionalTarget && !a.needsTarget){
            // in a fight the foes are chosen in the combat panel; the step among all of them is chosen here
            aims=`<button type="button" data-avereth-aim="" aria-pressed="${!choice.target}">(alle sichtbaren Gegner)</button>`;
        }
        paint('#avereth-action-targets',aims);
        const d=draft();chip.hidden=!d && !choice.hint;controls.querySelector('#avereth-action-send-row').hidden=!d;
        // Kampfregie (.303): in a fight that is not told round by round, the player may ask for this round's story
        const narrateRow=controls.querySelector('#avereth-action-narrate-row');
        narrateRow.hidden=!(d && (state().encounter || ['attack','phase'].includes(d.selection.kind)) && combatNarration(settings())!=='narrated');
        if(narrateRow.hidden)narrateRow.querySelector('input').checked=false;
        chip.querySelector('span').textContent=d?.label || choice.hint || '';
        if(d)mode.value=d.mode;
        // D11: one stealth switch, in the row of the chosen travel step; its label and scope follow the step
        const quiet=controls.querySelector('#avereth-travel-stealth');
        quiet.hidden=!(d?.selection.kind==='go' && d.stealth);
        if(!quiet.hidden){quiet.querySelector('span').textContent=d.stealth.label;quiet.querySelector('input').checked=!!d.selection.stealth;}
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
    function reachHint(selection,check){
        if(selection.kind!=='attack' || selection.approach || !/step closer first/.test(check.reason || ''))return {text:'',approach:false};
        const step=minorChoices().find(m=>m.kind==='move' && m.dir==='closer');
        const both=step && {id:selection.id,kind:'phase',steps:[{kind:'move',id:uid(),dir:'closer',target:selection.target},selection]};
        // N1-B-41003 Zug 15: Bei LONG bringt der Schritt nur auf MEDIUM; die Kombination ist gültig (ENT-421 N5 B), aber der
        // Angriff bleibt aus (preview.approach_only). Der Hinweis verspricht dann nicht mehr, dass beides zusammen geht.
        const v=both && validateActionSelection(both,state(),content());
        if(!v?.ok)return {text:'',approach:false};
        // GPT-K307 (Nichtblocker): die Stufe der Annäherung kommt aus der Vorschau, nicht aus dem eigenen Hinweistext
        const only=!!v.preview?.approach_only;
        return {approach:only?'only':'both',text:only ? ' — „Näher gehen“ zusätzlich wählen: der Schritt bringt dich näher, für den Angriff reicht er noch nicht (er bleibt aus).' : ' — „Näher gehen“ zusätzlich wählen: Schritt und Angriff gehen dann zusammen.'};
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
        if(a.together) selection.together=true;
        if(kind==='surrender') {
            if(a.group) selection.group=true;
            selection.target=choice.recipient || null;
            selection.terms=Object.entries(choice.quantities || {}).filter(([,qty])=>qty!==0).map(([object,qty])=>({object,qty,mode:'offer'}));
        }
        if(kind==='negotiation_answer')selection.accept=a.accept;
        if(kind==='attack')selection.approach=false;
        if(kind==='skill' && combatSlot(a,content(),state())==='minor') {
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
                    : targets.find(t=>t.hostile && t.band===choice.band) || (!available.length && targets.find(t=>t.hostile));
                const attempted=anchor && compose({...selection, target:anchor.id, band:anchor.band});
                const reason=attempted && validateActionSelection(attempted,state(),content()).reason;
                return explain(reason || (aim.missing==='target'?'Das gewählte Ziel ist mit diesem Angriff nicht erreichbar. Ziel oder Band neu wählen.'
                    : available.length?'Angriffsband wählen.':'Kein erreichbares Angriffsband.'));
            }
            selection.target=aim.target;selection.band=aim.band;selection.aim=aim.aim;
        }else if(a.optionalTarget && choice.way) {
            selection.direction=choice.way;
            selection.target=null;
        }else if(a.needsTarget){
            // Mechanik-Naturtest HUD-10 (M3-W-32047-T1 #11, #22: "Aktionsziel wählen." in a fight with one foe left, one more
            // look each): the one foe there is is the target of an action against a foe; with several he chooses
            if(!choice.target){const foes=targets.filter(t=>t.hostile);if(foes.length===1)choice.target=foes[0].id;}
            if(!choice.target)return explain(a.optionalTarget?'Richtung wählen: Gegner links oder rechts (ein Ziel wählen).':'Aktionsziel wählen.');selection.target=choice.target;}
        // User29 P01: a target he chose for his step or sprint is kept; without one the step goes among all visible foes
        else if(a.optionalTarget && choice.target)selection.target=choice.target;
        const main=selection;
        selection=compose(main);
        if (!selection) return explain('Ziel für die Annäherung wählen.');
        const check=validateActionSelection(selection,state(),content());
        if(!check.ok){
            // G2: the step closer that makes this attack possible is offered as one choice (the stage's button)
            const hint=reachHint(selection,check);choice.approach=hint.approach;
            return explain(check.reason+hint.text);
        }
        const affected=check.preview?.targets || [];
        // .281 (GPT-280-05): the label says whether he aims at a foe ("Ziel …") or at a band ("Band …")
        let label=a.label+aimLabel(main,id=>actionLabel(state(),content(),id))+(affected.length>1?` · trifft: ${affected.map(id=>actionLabel(state(),content(),id)).join(', ')}`:'');
        const walks=check.preview?.paths || (check.preview?.move?[check.preview.move]:[]);
        for(const m of walks) if(Number.isFinite(m.from)) label+=' · '+[m.from,m.via,m.to].filter(Number.isFinite).join(' → ');
        if(a.kind==='surrender'){
            const assets=surrenderAssets(state(),content());
            label+=' · '+(main.terms.map(l=>l.qty+' × '+assets.find(a=>a.object===l.object).name).join(' + ') || 'ohne Gegenleistung');
        }
        if(a.kind==='skill' && main.dir)label+=main.dir==='away'?' · zurück':' · näher';
        // User29 P01/P04: the bands the step or sprint changes now (the engine's own functions; no promise for after the
        // others' turns)
        if(check.preview?.steps?.length)label+=' · '+check.preview.steps.map(x=>`${actionLabel(state(),content(),x.id)} ${x.from} → ${x.to}`).join(', ');
        if(selection.kind==='phase') {
            const m=minorChoices().find(o=>o.key===minor.value);
            const step=selection.steps[choice.minorFirst?0:1];
            const second=m.label+(step.target?' · '+actionLabel(state(),content(),step.target):step.direction==='left'?' ←':step.direction==='right'?' →':'');
            if (check.preview.band && main.band && check.preview.band!==main.band) label+=' · Angriffsband '+check.preview.band;
            label=choice.minorFirst?second+' → '+label:label+' → '+second;
            if(check.preview.costs.length) label+=' · '+check.preview.costs.map(c=>c.amount+' '+c.resource.toUpperCase()).join(' + ');
            // N5 B (Mechanikrunde, ENT-421): before a fight the step is made, the attack still out of reach is not
            if(check.preview.approach_only) label+=' · nur die Annäherung: der Angriff bleibt danach außer Reichweite';
        } else if(check.preview.cost && a.skill) {
            const resource=skillOf(content(),a.skill,state())?.cost?.resource;
            if(resource)label+=' · '+check.preview.cost+' '+resource.toUpperCase();
        }
        // .280 (FV4): before the fight begins, who may act first (no promise: the order is drawn as it begins)
        // U28-02: a fixed band is no promise that the foes stay in it; a chosen foe is followed (aimHint says it in full)
        if(check.preview?.ahead?.length)label+=' · vor ihm am Zug möglich: '+check.preview.ahead.map(id=>actionLabel(state(),content(),id)).join(', ')+(main.aim==='band'?' (festes Band)':main.aim==='target'?' (folgt dem Ziel)':'');
        const area=a.area && main.band?{aim:main.aim,band:main.band,target:main.target,ahead:check.preview?.ahead || []}:undefined;
        drafts.set(key(),{selection,label,mode:settings().actionTextMode || 'hud_free',base_revision:stampNow(),...(area?{area}:{})});refresh();
    }
    // the mode chosen for a fight or a board draft is the default of the next such draft; a pane's typed draft (F5,
    // always "Text ist nur Rollenspiel" at first) and travel keep it unchanged (review of .275)
    mode.onchange=()=>{const d=draft();if(d){d.mode=mode.value;if(d.selection.kind!=='go' && !d.pane){settings().actionTextMode=mode.value;context().saveSettingsDebounced();}refresh();}};
    controls.querySelector('#avereth-travel-stealth input').onchange=e=>{
        const d=draft();if(!d || d.selection.kind!=='go')return;
        const selection={...d.selection};if(e.target.checked)selection.stealth=true;else delete selection.stealth;
        const check=validateActionSelection(selection,state(),content());
        if(!check.ok){tell(check.reason);refresh();return;}
        d.selection=selection;d.label=`Reise: ${selection.label}${selection.stealth?` · ${d.stealth.label.toLowerCase()}`:''}`;refresh();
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
        const field=textarea(),busy=blocked() || (generating && 'Erzählung läuft.') || ((field.disabled || field.readOnly) && 'Das Eingabefeld ist gesperrt.')
            || (field.value.trim() && 'Eingabetext zuerst senden oder leeren.') || null;
        if(busy){tell(busy);return;}
        const ask=tacticAsk(state(),content(),{draft:!!draft()}),option=ask?.options.find(o=>o.value===value);
        if(!option){refresh();tell('Die Welt hat sich geändert. Auswahl prüfen.');return;}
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
    box.querySelector('#avereth-action-retry').onclick=async()=>{try{await retry();refresh();}catch(e){tell(e.message);}};
    controls.querySelector('#avereth-action-revise').onclick=async()=>{
        try {
            const c=context(),d=draft(),u=c.chat.findLastIndex(m=>m.is_user),m=c.chat[u],r=m?.extra?.avereth,old=actionInputOf(m);
            if(!d || !old || !r?.action_error || r.events?.length || c.chat.slice(u+1).some(m=>m.extra?.avereth?.events?.length))throw new Error('Nur die letzte noch ungebuchte Auswahl kann hier ersetzt werden');
            const check=validateActionSelection(d.selection,state(),content());if(!check.ok)throw new Error(check.reason);
            m.extra.avereth_action_input={...old,revision:old.revision+1,text:m.mes,mode:'hud_roleplay',selection:structuredClone(d.selection),label:d.label,base_revision:actionPrefix(c.chat,u)};
            displayInput(m,m.extra.avereth_action_input);
            const owner=key();while(c.chat.at(-1)?.extra?.avereth_notice_for===u)c.chat.pop();
            await save(c);drafts.delete(owner);
            if(key()!==owner)throw new Error('Ursprungschat hat gewechselt');
            await c.reloadCurrentChat();if(key()!==owner)throw new Error('Ursprungschat hat gewechselt');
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
        if(passSystem && textarea().value.trim()===passSystem)return null;
        // HUD-01: a mark that is no action yet stops the send and says that "Entfernen" sends his words alone
        const d=draft();if(!d)return choice.hint ? `HUD-Auswahl nicht sendbar: ${choice.hint} (oder „Entfernen“: nur der Text wird gesendet)` : null;
        if(/^\s*[#/]/.test(textarea().value))return 'Systembefehl: Auswahl zuerst entfernen';
        if(d.expectedText !== undefined && d.expectedText !== textarea().value)return 'Handelstext geändert. Bitte Auswahl entfernen und neu bestätigen.';
        rebaseKept();
        if(d.base_revision!==stampNow())return 'Die Welt hat sich geändert. Aktion erneut auswählen.';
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
        const d=draft();if(d && !textarea().value.trim()){const said=naturalText(d.selection,state(),content()) || d.label;textarea().value=said;armedUI.generatedLabel=said;}
        // .277 (E3): a system action ("#equip …", "#party …") is no narrated turn: its pane stays open
        armedUI.system=/^#/.test(textarea().value.trim());
    }
    document.addEventListener('click',intercept,true);document.addEventListener('keydown',intercept,true);
    document.addEventListener('click',event=>{
        if(!enabled())return;
        const quest=event.target.closest?.('[data-avereth-quest]');
        if(quest && quest.closest('#chat')){
            event.preventDefault();
            if(blocked() || generating){tell(blocked() || 'Erzählung läuft');return;}
            if(draft()){tell('Eine Aktion ist bereits gewählt. Erst senden oder entfernen.');return;}
            const selection={id:uid(),kind:'quest.accept',quest:quest.dataset.averethQuest},check=validateActionSelection(selection,state(),content());
            if(!check.ok){tell(check.reason);return;}
            drafts.set(key(),{selection,label:`Annehmen: ${state().quests[selection.quest].title}`,mode:settings().actionTextMode || 'hud_free',base_revision:stampNow()});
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
            const step=[was,now].find(a=>a?.kind==='move' && a.dir==='closer'),strike=[was,now].find(a=>a?.kind==='attack');
            if(step && strike && was!==now){
                choice.action=strike.key;choice.band=null;refresh();
                if([...minor.options].some(o=>o.value===step.key)){minor.value=step.key;choice.minorFirst=true;}
                selectChoice();return;
            }
            if(next!==choice.action){delete choice.moveTarget;delete choice.way;delete choice.reference;delete choice.quantities;delete choice.recipient;minor.value='';choice.minorFirst=false;direction.value='away';}
            choice.action=next;choice.band=null;
        }
        // .280 (FV4): what he chose last, a foe or a band, is what an area attack aims at (.281, GPT-280-05: a foe chosen
        // after a band clears the band, so no band stays marked or is used in the foe's place)
        if(input.target!==undefined){if(!minor.value)choice.way=null;choice.target=input.target;choice.aim='target';choice.band=null;}
        if(input.band){choice.reference=input.reference;choice.band=input.band;choice.aim='band';}
        selectChoice();
    }
    function stageState(snapshot) {
        const a=options.find(a=>a.key===choice.action);
        return {choice:{...choice},minor:minor.value,direction:direction.value,options,targets,draft:draft(),
            view:snapshot && view?.state===snapshot?view:null,
            bands:a?.area?bands({id:'preview',kind:a.kind,skill:a.skill,approach:false}):[],
            generating,busy:generating || !!binding || !!blocked()};
    }
    function stageChoice(input,revision) {
        if(!enabled() || revision!==stampNow() || controlsOrigin!==key() || generating || binding || blocked()){
            tell('Zug läuft oder die Szene wurde geändert. Auswahl erneuern.');return false;
        }
        if(draft()?.pane || ['go','trade.accept','trade.ask','quest.accept'].includes(draft()?.selection.kind)){
            tell('Eine andere Aktion ist vorbereitet. Erst senden oder entfernen.');return false;
        }
        if(input.action && !options.some(a=>a.key===input.action))return false;
        if([input.moveTarget,input.reference].some(id=>id && !targets.some(t=>t.id===id)))return false;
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
        if(!capture || originKey(capture.origin)!==key()){if(capture)capture.blocked='Ursprungschat hat gewechselt';return;}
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
            if(capture)capture.blocked='HUD-Eingabe passt nicht zur gespeicherten Nachricht; nicht ausgeführt';
            tell('Eingabebindung offen – Auswahl und Text prüfen');return;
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
        if(capture && (capture.blocked || originKey(capture.origin)!==key()))return capture.blocked || 'Ursprungschat hat gewechselt';
        const c=context(),p=c.chatMetadata.pending_action_input;
        if(p){await bind(p.index);if(c.chatMetadata.pending_action_input)return 'Nicht eindeutig gebundene HUD-Auswahl';}
        if(capture?.reserved && capture.bound===undefined)return 'HUD-Bindung wurde nicht bestätigt';
        return null;
    }
    const c=context(),e=c.eventTypes;
    c.eventSource.on(e.GENERATION_ENDED,()=>{generating=false;updateStatus();});
    c.eventSource.on(e.GENERATION_STARTED,started);c.eventSource.on(e.GENERATION_AFTER_COMMANDS,reserve);c.eventSource.on(e.MESSAGE_SENT,bind);
    // Reload may finish only an exact persisted reservation. No draft is inferred from an arbitrary user message.
    async function resume(){try{if(context().chatMetadata.pending_action_input)await bind(context().chatMetadata.pending_action_input.index);refresh();}catch(e){tell(e.message);}}
    return {refresh,updateStatus,guard,resume,stageState,stageChoice,actions,hub,tradeHandlers,proposeTyped,sendSystem,
        onStageUpdate:fn=>{stageUpdate=fn;},invalidate:reason=>{if(capture)capture.blocked=reason;if(armedUI)armedUI.blocked=reason;},inspect:()=>({capture,binding:!!binding}),selected:()=>draft()};
}
