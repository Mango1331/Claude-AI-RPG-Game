import {partyControls,tacticOptions} from './ui/model/party_visible.js';
import {partyView,membersOf} from './party.js';
import {knownHandle} from './ui/model/visibility.js';

// Selections belong to this chat revision. Opening or reading the panel never sends input.
// The second steps of the panel (D3): money out, and the end of a bond that only the person can renew.
const ASK={
    pay:()=>({text:'Wirklich zahlen? Die Münzen gehen sofort über.',yes:'Ja, zahlen'}),
    remove:(who)=>({text:`${who || 'Diese Person'} wirklich aus der Party entlassen? Ob sie wieder mitkommt, entscheidet sie selbst.`,yes:'Ja, entlassen'}),
    disband:()=>({text:'Die Party wirklich auflösen? Alle Gefährten gehen; ob jemand wieder mitkommt, entscheidet jede Person selbst.',yes:'Ja, auflösen'}),
};
export function installPartyPanel(box,{state,content,revision,blocked,send,tell}) {
    const el=(tag,parent,text)=>{
        const node=document.createElement(tag);
        if (text) node.textContent=text;
        parent.append(node);
        return node;
    };
    const panel=el('details',box);
    panel.className='avereth-shop'; panel.id='avereth-party-panel';
    const summary=el('summary',panel,'Party');
    summary.dataset.averethParty='open';
    const reason=el('div',panel);
    reason.setAttribute('role','status');
    const body=el('div',panel);
    let drawn=null;
    function draw(s=state()) {
        const members=membersOf(s), active=members.filter(m=>m.mode!=='left');
        // User29 P06: in a fight without a party too, where a person here can be asked for help
        panel.hidden=!s.party && !(s.meta?.ruleset>=2 && (s.mode==='story' || (s.encounter && partyControls(s,content()).some(a=>a.act==='help'))));
        const waiting=active.filter(m=>m.mode==='wait').length;
        summary.textContent='Party · '+active.length+(waiting?' · wartend '+waiting:'');
        if (!panel.open) return;
        const stamp=revision(), why=blocked();
        const organisation=s.encounter?'Partyverwaltung nach der Begegnung.':'';
        reason.textContent=why || organisation;
        const lockControls=()=>body.querySelectorAll('button,input,select').forEach(b=>{
            b.disabled=!!why || !!organisation && !b.closest('[data-party-tactics],[data-party-help]');
        });
        if (stamp===drawn) {
            lockControls();
            return;
        }
        drawn=stamp;
        body.replaceChildren();
        const button=(parent,label,act,ref,who=null)=>{
            const b=el('button',parent,label);
            b.type='button'; b.dataset.partyAction=act;
            if (typeof ref==='string') b.dataset.ref=ref;
            const go=()=>{
                if (revision()!==stamp) {draw();tell('Die Welt hat sich geändert. Auswahl prüfen.');return;}
                const message=blocked() || (!['tactic','help'].includes(act) && organisation);
                if (message) {reason.textContent=message;return;}
                const value=typeof ref==='function'?ref():ref;
                if (value===null) {reason.textContent='Bitte zuerst eine Auswahl treffen.';return;}
                panel.open=false;
                send(['#party',act,value].filter(Boolean).join(' '));
            };
            // E10 (§6.9, D3): paying a claim is money out; .276 (review B7, D3): dismissing a companion or disbanding the
            // party ends a bond that only the person can renew: each is asked again in the same row first
            const ask=ASK[act]?.(who);
            b.onclick=!ask?go:()=>{
                if (b.nextElementSibling?.dataset?.partyConfirm) return;
                const row=document.createElement('span');row.className='av-confirm';row.dataset.partyConfirm='1';row.dataset.partyAsk=act;row.setAttribute('role','group');
                const text=document.createElement('span');text.textContent=ask.text;
                const yes=document.createElement('button');yes.type='button';yes.textContent=ask.yes;yes.dataset.partyYes=act;if(act==='pay')yes.dataset.partyPayYes='1';yes.className='av-btn av-btn-danger';yes.onclick=go;
                const no=document.createElement('button');no.type='button';no.textContent='Abbrechen';no.className='av-btn av-btn-small';no.onclick=()=>{row.remove();b.focus();};
                row.append(text,' ',yes,' ',no);b.after(row);no.focus();
            };
            return b;
        };
        for (const m of members) {
            const detail=el('details',body), lines=partyView(s,content(),false,m.who);
            el('summary',detail,lines.shift() || m.who);
            for (const line of lines) el('div',detail,line);
            // E10 (§6.9): the contract work credited to this companion (quest.party_work); no new rule, display only
            const worked=Object.values(s.quests||{}).filter(q=>q.status==='active' && Object.values(q.party_work||{}).flat().includes(m.who)).map(q=>q.title);
            if (worked.length) el('div',detail,'Angerechnet: '+worked.join(', '));
            const options=tacticOptions(s,m.who,content());
            if (!options.length) continue;
            const tactics=el('details',detail);tactics.dataset.partyTactics='';
            el('summary',tactics,'Taktik anfragen');
            const select=el('select',tactics);
            select.setAttribute('aria-label','Taktik für '+knownHandle(s,content(),m.who));
            for(const o of options) el('option',select,o.label).value=[m.who,o.kind,o.target].filter(Boolean).join(' ');
            button(tactics,s.encounter?'Fragen und eigenen Zug abwarten':'Gefährten fragen','tactic',()=>select.value);
        }
        const actions=partyControls(s,content());
        if (!actions.length && !members.length) el('div',body,'Keine Gefährten oder verfügbaren Einladungen.');
        const candidates=actions.filter(a=>a.act==='invite');
        if(candidates.length) {
            const group=el('fieldset',body);
            el('legend',group,'Anwesende einladen');
            for (const a of candidates) {
                const label=el('label',group);
                const check=el('input',label); check.type='checkbox';check.value=a.ref;
                label.append(knownHandle(s,content(),a.ref));
            }
            button(group,'Auswahl einladen','invite',()=>[...group.querySelectorAll('input:checked')].map(i=>i.value).join(',') || null);
        }
        // User29 P06: asking a person here for help in this fight (no party): before it or in it (his Turn there)
        const helps=actions.filter(a=>a.act==='help');
        if(helps.length) {
            const group=el('div',body);group.dataset.partyHelp='';
            for (const a of helps) button(group,a.label,a.act,a.ref);
        }
        for(const a of actions.filter(a=>!['invite','help'].includes(a.act))) button(body,a.label,a.act,a.ref,a.act==='remove'?knownHandle(s,content(),a.ref):null);
        lockControls();
    }
    panel.ontoggle=()=>{ if (panel.open) draw(); else drawn=null; };
    return {draw,update(){if(panel.open) draw();},open(){panel.hidden=false;panel.open=true;draw();}};
}
