import { mountGuild } from '../src/ui/stage/guild.js';
import { foldChat, rec } from '../src/host.js';
import { actionPrefix } from '../src/action_input.js';
import { prepareGenerationAsync } from '../src/v4/runtime.js';
const by = id => document.getElementById(id);
const {content,shops} = JSON.parse(by('data').textContent, (_,v) => v?.mapEntries ? new Map(v.mapEntries) : v);
const drafts = shops.map(o => structuredClone(o.chat));
const example = by('example');
shops.forEach((s,i) => example.add(new Option(s.label,i)));
const notice = by('notice');
function message(text,done=false) {
    notice.textContent=text;
    notice.classList.toggle('done',done);
}
let busy = false;
function draw(info,done,lastTrade) {
    const i=+example.value;
    const chat=drafts[i];
    const {state,errors} = foldChat(chat);
    if (errors.length) throw Error('Fold failed');
    const revision = () => actionPrefix(chat);
    const notify = text => message(text);
    const trade = {
        revision,live:()=>state,notice:notify,
        draftText(text) {
            message('Freitextentwurf · im Prüfstand ohne Versand');
            const area=document.createElement('textarea');
            area.id='text';
            area.value=text;
            notice.append(area);
            area.focus();
            return true;
        },
        submit(result,stamp) {
            if (busy || stamp !== revision()) return false;
            if (!result.direct) return this.draftText(result.label);
            busy=true;
            void confirmOrder(result).finally(()=>{busy=false;});
            return true;
        },
    };
    async function confirmOrder(result) {
        const input = {base_revision:revision(),text:result.label,mode:'hud_roleplay',selection:{id:'probe',...result.selection},tradeRoutine:true};
        const copy=structuredClone(chat);
        copy.push({is_user:true, mes:input.text,extra:{avereth_action_input:input}});
        const out=await prepareGenerationAsync(copy,content,{llm:async()=>{throw Error('offline');}});
        if (out.action !== 'panels' || !rec(copy.at(-1)).events.some(e=>e.t==='transaction.completed')) {
            return draw(out.notice || 'Dieser Vorgang braucht eine Erzählung. Der Teststand bleibt unverändert.');
        }
        copy.at(-1).is_system=true;
        drafts[i]=JSON.parse(JSON.stringify(copy));
        draw(out.panels[0].split('\n').slice(1).join(' · '),true,result.selection);
    }
    by('undo').disabled=chat.length===shops[i].chat.length;
    message(info || 'Teststand · Auswählen und anprobieren ist kostenlos.',done);
    mountGuild(by('shop'),{book:'trade',memory:{lastTrade},state,content,chat,trade,notify,motion:'full',close(){},open(){}});
}
example.onchange=()=>draw();
by('day').onclick=()=>{
    if (busy) return;
    const chat=drafts[+example.value], minute=foldChat(chat).state.clock.minute;
    chat.push({is_system:true,mes:'Test · +24 h',extra:{avereth:{events:[{t:'time.advanced',d:{minutes:1440,why:'lab'}}]}}});
    const moved=foldChat(chat).state.clock.minute===minute+1440;
    if (!moved) chat.pop();
    draw(moved?'Ein Spieltag ist vergangen. Ausverkaufte Standardware prüfen.':'Zeitsprung nicht möglich.');
};
by('undo').onclick=()=>{if (!busy) {drafts[+example.value].pop();draw('Letzten Schritt im Testverlauf verworfen.');}};
by('restart').onclick=()=>{if (!busy) {drafts[+example.value]=structuredClone(shops[+example.value].chat);draw();}};
draw();
