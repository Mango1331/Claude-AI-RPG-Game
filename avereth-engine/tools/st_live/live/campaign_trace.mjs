import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {gzipSync,gunzipSync} from 'node:zlib';
import {ENGINE_VERSION, NARRATOR_CONTRACT_REVISION} from '../../../src/util.js';
import {PLANNER_VERSION} from '../../../src/v4/planner.js';
import {EXTRACTOR_VERSION} from '../../../src/v4/extract.js';
import {FORGE_VERSION} from '../../../src/v4/forge.js';
import {BOARD_VERSION} from '../../../src/v4/guild.js';
import {foldChat,messageEvents} from '../../../src/host.js';
import {ENGINE} from './lib.mjs';
import {WORLD_FILE} from './profile.mjs';
import {ST_COMMIT} from '../sandbox.mjs';
import {preset} from './desktop.mjs';
import {visibleRefusal} from './stage_player.mjs';
import {INTERPRETER_VERSION} from '../../../src/v4/interpret.js';
import {hash,safe,liveBudget,reserve,validateCharge} from './campaign_calls.mjs';

export function versions() {
    const file = f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex');
    const tree = dir=>{
        const root=path.join(ENGINE,dir);
        return hash(fs.readdirSync(root,{recursive:true}).sort().filter(f=>fs.statSync(path.join(root,f)).isFile())
            .map(f=>[f.replaceAll('\\','/'),file(path.join(root,f))]));
    };
    return {engine:ENGINE_VERSION, src:tree('src'), content:tree('content'), regex:tree('regex'),
        host:file(path.join(ENGINE,'index.js')), style:file(path.join(ENGINE,'style.css')),
        lore:file(WORLD_FILE), preset:file(preset), st:ST_COMMIT,
        runner:tree('tools/st_live/live'),interpret:INTERPRETER_VERSION,
        delta:JSON.parse(fs.readFileSync(path.join(ENGINE,'content/deltas.json'),'utf8')).version,
        forge:FORGE_VERSION, plan:PLANNER_VERSION, extract:EXTRACTOR_VERSION, board:BOARD_VERSION, narrator:NARRATOR_CONTRACT_REVISION};
}

export function commit() {
    return execFileSync('git',['rev-parse','HEAD'],{cwd:ENGINE,encoding:'utf8'}).trim();
}

function pick(o,keys) {
    return Object.fromEntries(keys.filter(k=>o?.[k]!==undefined).map(k=>[k,o[k]]));
}

// Keep active engine inputs, revisions and booked events. The live models,
// generated panels, per-call clocks, settings and ST account are not a save.
export function project(chat) {
    return chat.map(m=>{
        const r=m.extra?.avereth;
        const extra=pick(m.extra,['avereth_action_input','avereth_reply_parent','avereth_notice_for']);
        if (r) extra.avereth={...pick(r,['v','build','input_hash','action_input_hash','text_hash','route','action_error']),
            events:(r.events || []).map(e=>{
                if (!['cmd.interpreted','extract.applied','extract.failed'].includes(e.t)) return e;
                const {ms,...d}=e.d;
                return {...e,d};
            })};
        return {...pick(m,['mes','avereth_unplayed','avereth_parent','avereth_fork','avereth_inactive']),
            is_user:!!m.is_user,is_system:!!m.is_system,swipe_id:m.swipe_id??0,extra};
    });
}

export function fold(chat) {
    const {state,errors}=foldChat(chat);
    if (errors.length || chat.flatMap(messageEvents).filter(e=>e.t==='campaign.started').length!==1)
        throw Error('invalid campaign or fold');
    return hash(state);
}

export function delta(old,chat) {
    let from=0;
    while (from<old.length && from<chat.length && hash(old[from])===hash(chat[from])) from++;
    return {from,tail:chat.slice(from)};
}

export function compare(kind,expected,actual) {
    if (hash(actual)!==hash(expected)) throw Error('divergent '+kind+' ['+hash(expected).slice(0,10)+' / '+hash(actual).slice(0,10)+']');
}

// A large prompt segment is written once. References only point backwards
// within this recording. The digest chain always covers the expanded form.
export function segments(record,seen,reading=false) {
    const row=structuredClone(record);
    for (const call of row.calls || []) for (const m of call.request.messages) {
        if (reading && m.content?.segment) {
            const text=seen.get(m.content.segment);
            if (!text) throw Error('missing prompt segment');
            m.content=text;
        } else if (typeof m.content==='string' && m.content.length>1024) {
            const id=hash(m.content);
            if (!reading && seen.has(id)) m.content={segment:id};
            else seen.set(id,reading?m.content:true);
        }
    }
    return row;
}

export function append(file,record,key,seen) {
    const bytes=gzipSync(JSON.stringify(segments(safe(record,key),seen))+'\n');
    fs.writeFileSync(file,bytes,{flag:record.type==='start'?'wx':'a',mode:0o600,flush:true});
}

export function read(file) {
    const seen=new Map();
    const [head,...rows]=gunzipSync(fs.readFileSync(file)).toString().trim().split('\n').map(line=>segments(JSON.parse(line),seen,true));
    if (head.format!=='avereth-stage-2' || head.type!=='start') throw Error('unknown recording');
    const end=rows.at(-1)?.type==='end'?rows.pop():null;
    return {head,steps:rows,end};
}

// The analyst sees receipts. Do not disclose engine details to the player.
export function findings(step) {
    const {action,patch,visible}=step;
    const issues=new Set();
    if (visibleRefusal(action,visible)) issues.add('clarification');
    for (const m of patch.tail) {
        const record=m.extra?.avereth;
        if (record?.action_error || m.extra?.avereth_notice_for!=null) issues.add('not_executed');
        for (const {t,d} of record?.events || []) {
            if (t==='extract.failed' || t==='delta.rejected' || t==='cmd.expired') issues.add(t);
            if (t==='cmd.resolved' && ['refused','clarify'].includes(d.status)) issues.add('cmd.'+d.status);
            if (t==='cmd.completed' && d.ok===false) issues.add('cmd.incomplete');
            if (t==='cmd.interpreted' && d.failed) issues.add('plan.failed');
        }
    }
    return [...issues];
}

// A failed extraction is still a failed checkpoint unless the player's very next click
// verifiably replaces just that reply's receipt. Keep the failed step and both sets of charges.
export function extractionCheckpoint(chat,step,unresolved) {
    if (unresolved && !step.action.reread) throw Error('failed extraction left unresolved');
    if (step.action.reread) {
        const {from,tail}=step.patch, before=chat[from], after=tail[0];
        if (step.action.kind!=='click' || step.inputs.length || step.calls.length<2 || step.calls.length>3 ||
            step.calls.slice(1).some(call=>call.role!=='extract') || from!==chat.length-1 || tail.length!==1 ||
            !before || before.is_user || before.mes!==after.mes || before.swipe_id!==after.swipe_id ||
            !messageEvents(before).some(e=>e.t==='extract.failed' || !unresolved && e.t==='extract.applied') ||
            !messageEvents(after).some(e=>e.t==='extract.applied')) throw Error('failed extraction recovery');
    }
    return step.patch.tail.some(row=>messageEvents(row).some(e=>e.t==='extract.failed'));
}

export function audit({head,steps,end},partial=false) {
    if (!/^[0-9a-f-]{36}$/.test(head.campaign.id)) throw Error('invalid campaign identity');
    compare('product and contracts',head.versions,versions());
    let last=hash(head), chat=head.opening;
    let budget=head.campaign.demo ? null : liveBudget(head.budget);
    let elapsedMs=0,inputCount=0,text=0,unresolved=false;
    const issues=[],quests=[],families=new Map();
    for (const {t,d} of chat.flatMap(messageEvents)) if (t==='quest.created') families.set(d.quest.id,d.quest.family);
    if (budget && head.planned!==budget.steps) throw Error('step plan mismatch');
    const byRole=Object.create(null),totals={calls:0,tokens:0,usd:0};
    compare('opening',head.state,fold(chat));
    for (const [i,s] of steps.entries()) {
        const id=head.campaign.id+'/'+(i+1);
        if (!Number.isSafeInteger(s.patch?.from) || s.patch.from<0 || s.type!=='step' || s.id!==id || s.previous!==last || !s.saved || s.patch.from>chat.length)
            throw Error('broken checkpoint '+id);
        if (s.newBudget) {
            if (!budget || !i) throw Error('unexpected budget change');
            budget=liveBudget(s.newBudget);
        }
        if (s.calls[0]?.role!=='player' || s.calls.slice(1).some(c=>c.role==='player') ||
            s.local!==(s.calls.length===1) || !Number.isSafeInteger(s.ms) || s.ms<0 ||
            steps[i-1]?.decision.stop) throw Error('invalid step '+id);
        const inputs=s.patch.tail.flatMap((m,n)=>m.is_user?[s.patch.from+n]:[]);
        compare('actual inputs '+id,inputs,s.inputs);
        inputCount+=inputs.length;
        if (budget && (i>=budget.steps || inputCount-inputs.length>=budget.maxInputs || inputCount>budget.maxInputs)) throw Error('campaign limit exceeded');
        elapsedMs+=s.ms;
        if (s.action.kind==='text') text++;
        const reasons=findings(s);
        if (reasons.length) issues.push({step:i+1,action:s.action.kind,reasons});
        unresolved=extractionCheckpoint(chat,s,unresolved);
        for (const {t,d} of s.patch.tail.flatMap(messageEvents)) {
            if (t==='quest.created') families.set(d.quest.id,d.quest.family);
            if (t==='quest.status') quests.push({step:i+1,id:d.id,family:families.get(d.id),status:d.to});
        }
        for (const [n,c] of s.calls.entries()) {
            if (c.id!==id+'/'+n || !c.role || !Array.isArray(c.request.messages) || typeof c.response?.text!=='string' || !c.response.text.trim() ||
                !Number.isSafeInteger(c.response.tokens) || c.response.tokens<=0 || !Number.isFinite(c.response.usd) ||
                c.response.usd<0 || !Number.isSafeInteger(c.response.ms) || c.response.ms<0) throw Error('broken response '+id);
            if (budget) {
                if (reserve(budget,totals,c.role,c.request)!==c.model) throw Error('model mismatch '+id);
                validateCharge(budget.models[c.role],c.response);
            } else if (c.response.usd!==0 || c.model!=='stub-model') throw Error('charged rehearsal');
            const meter=byRole[c.role]??={calls:0,tokens:0,usd:0,ms:0};
            meter.ms+=c.response.ms;
            meter.calls++;
            meter.tokens+=c.response.tokens;
            meter.usd+=c.response.usd;
            totals.calls++;
            totals.tokens+=c.response.tokens;
            totals.usd+=c.response.usd;
        }
        chat=chat.slice(0,s.patch.from).concat(s.patch.tail);
        compare('revision '+id,s.revision,hash(chat));
        compare('fold '+id,s.state,fold(chat));
        last=hash(s);
    }
    if (end && unresolved) throw Error('failed extraction in completed run');
    if (end) compare('end',end,{type:'end',last,totals,state:fold(chat)});
    else if (!partial) throw Error('incomplete recording');
    const events={};
    for (const e of chat.flatMap(messageEvents)) events[e.t]=(events[e.t]||0)+1;
    return {campaign:head.campaign.id,complete:!!end,steps:steps.length,unresolved,
        local:steps.filter(s=>s.local).length,inputs:inputCount,
        elapsedMs,text,ui:steps.filter(s=>['click','fill','choose'].includes(s.action.kind)).length,issues,quests,
        byRole,totals,events,revision:hash(chat),state:fold(chat)};
}
