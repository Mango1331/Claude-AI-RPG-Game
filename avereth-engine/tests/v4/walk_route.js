// Fixed HUD choices from the recorded Glassmere run. Only the opening prefix
// is loaded. From the first walk on, A0 creates all records, NPCs and bookings.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { actionPrefix, registrationClerks } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { NOTHING_LINE } from '../../src/v4/extract.js';

const script = gunzipSync(readFileSync(new URL('./fixtures/online1912_browser1.jsonl.gz', import.meta.url)))
    .toString().trim().split('\n').map(l => JSON.parse(l));
export const hall = 'loc.glassmere.guild_hall';

export async function playHud(chat, content, settings, selection, overrides = {}) {
    const before = foldChat(chat).state;
    const input = { selection:{id:'walk-'+chat.length,...selection}, mode:'hud_roleplay',
        text:naturalText(selection,before,content), generated:true, base_revision:actionPrefix(chat),
        guildRoutine:/^(guild|quest|board)\./.test(selection.kind), ...overrides };
    const user = {is_user:true, mes:input.text, extra:{avereth_action_input:input}};
    chat.push(user);
    const calls = [];
    const llm = async ({purpose}) => {
        calls.push(purpose);
        if (selection.kind === 'go') return JSON.stringify({type:'answer',step:'1',with:null,met:null});
        if (selection.kind === 'hunt.search') return JSON.stringify({type:'answer',step:'1',done:true,minutes:10});
        return NOTHING_LINE;
    };
    const result = await prepareGenerationAsync(chat,content,{settings,llm,type:'normal'});
    const record = rec(user);
    if (result.action === 'panels') {
        user.is_system = true;
        chat.push({is_system:true,is_user:false,mes:result.panels.join('\n'),extra:{avereth_panel:true}});
    } else {
        assert.equal(result.action,'context',result.notice || JSON.stringify(selection));
        calls.push('narrator');
        chat.push({is_system:false,is_user:false,mes:'He looks around.',extra:{}});
        const id = chat.length-1;
        assert.ok(processReplyAny(chat,id,content,{}).extract);
        const x = await runExtraction(chat,id,content,llm,{readGuildOnArrival:settings.combatStage});
        assert.ok(x.applied,JSON.stringify(x));
    }
    const {state,errors} = foldChat(JSON.parse(JSON.stringify(chat)));
    assert.deepEqual(errors,[]);
    return {calls,result,record,state};
}

export async function route(content,travelNarration) {
    const chat = structuredClone(script.slice(0,7));
    const steps = [], settings = {combatStage:true, combatNarration:'adaptive',travelNarration};
    for (const i of [7,9,11,13,15,17,19,21,23,25]) {
        const choice = structuredClone(rec(script[i]).action_input.selection);
        const s = foldChat(chat).state;
        if (choice.clerk) [choice.clerk] = registrationClerks(s,content);
        if (choice.kind === 'attack') choice.target = s.scene.present.find(id => s.entities[id].kind === 'creature');
        const {calls,result,state,record} = await playHud(chat,content,settings,choice);
        steps.push({kind:choice.kind, calls, at:state.scene.at, minute:state.clock.minute,
            local:!!record.travel_local, panel:result.panels?.[0]});
    }
    return {chat,steps,state:foldChat(chat).state};
}
