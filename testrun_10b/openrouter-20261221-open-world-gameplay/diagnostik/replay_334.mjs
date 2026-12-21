// Offline diagnostic for old, unmodified .334 archives. Use a copy of af46ae90 with
// continuation.patch + replayfix.diff; no ST, provider, credentials or network.
// Unlike "campaign verify" this checks replay events/state, not the runner version.
// Usage: node replay_334.mjs PATH_TO_ENGINE PATH_TO_334_ARCHIVE [Mara|Ivo|Linn]
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [, ,root,dir,one] = process.argv;
const get=f=>import(pathToFileURL(path.resolve(root,'tools/st_live/live',f)));
const {read,compare,project,fold}=await get('campaign_trace.mjs');
const {engine}=await get('campaign_engine.mjs');
const {assertOwnership}=await get('../../../src/v4/world.js');
const json=file=>JSON.parse(readFileSync(file,'utf8'));
const disk=file=>gunzipSync(readFileSync(file)).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
for(const [player,files] of Object.entries(json(path.join(dir,'segments.json')))){
    if (one && one!==player) continue;
    for (const [j,key] of files.entries()){
        const base=path.join(dir,'kampagnen',player,key);
        const rec=read(base+'.jsonl.gz');
        if (j) {
            rec.head.recovery=disk(base+'.opened.raw.gz');
            compare('opening projection',rec.head.opening,project(rec.head.recovery));
            compare('opening fold',rec.head.state,fold(rec.head.recovery));
        }
        let chat=[...rec.head.opening];
        for (const s of rec.steps) chat.splice(s.patch.from,Infinity,...s.patch.tail);
        const raw=disk(base+'.chat.jsonl.gz');
        compare('disk prefix',chat,project(raw.slice(0,chat.length)));
        let result, strict=true, error;
        assertOwnership(true);
        try {
            result=await engine(rec);
        } catch(e) {
            if (!/^Decision Ownership:/.test(e.message)) throw e;
            strict=false;
            error=e.message;
            // Do not suppress the diagnostic. Compare separately with ST defaults.
            assertOwnership(false);
            try {result=await engine(rec);} finally {assertOwnership(true);}
        }
        compare('last recorded state',rec.steps.at(-1).state,result.state);
        if (j) compare('complete chat',fold(raw),result.state);
        console.log(JSON.stringify({player,key,complete:!!rec.end,messagesAfterTape:raw.length-chat.length,strict,error,...result}));
    }
}
