import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { processReplyAny, applyExtraction, restoreStoredReply, refreshRevisionDisplay, onSwipedV4, campaignSupport } from '../../src/v4/runtime.js';
import { actionPrefix } from '../../src/action_input.js';
import { createProjection } from '../../src/ui/projection.js';
import { createChatPersistence, chatOrigin } from '../../src/v4/action_persistence.js';
import { savedPrefixMatches } from '../../src/v4/continuation.js';
import { persistView } from '../../src/v4/persist_view.js';
import { ENGINE_VERSION } from '../../src/util.js';

const content = await loadProductContent();
const fixture = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user24_originals.json.gz', import.meta.url))));
function campaign() {
    // Use real world/context data with the new campaign's revision protocol.
    const chat = structuredClone(fixture.chat.slice(1, 59));
    chat[0].extra.avereth.events.find(e => e.t === 'campaign.started').d.engine_version = ENGINE_VERSION;
    const first = chat.length;
    for (let i = 0; i < 22; i++) {
        const msg = {mes:'Alaric waits quietly.', is_user:false, is_system:false, extra:{}, swipe_id:0, swipes:['Alaric waits quietly.'], swipe_info:[{}]};
        chat.push(msg);
        processReplyAny(chat, first+i, content, {hud:i % 2 ? 'closed+world' : 'open'});
        // ADAPTED (Arch-P5, GPT-P34-06): the hand-built report of nothing says so (nothing: true, as parseExtraction
        // reads the line {"type":"nothing"}); a parse without any line is no report any more
        applyExtraction(chat, first+i, content, {valid:true, complete:true, missing:[], nothing:true, value:{deltas:[], expected:{}}},
            {hash:msg.extra.avereth.text_hash, hud:i % 2 ? 'closed+world' : 'open'});
    }
    return {chat, first};
}

test('F12-1 retains twenty live replies, all evidence, foreign displays, drafts and swipe alternatives', () => {
    const {chat, first} = campaign();
    const m = chat[first], last = chat.at(-1), before = JSON.stringify(chat);
    const projection = createProjection();
    const stored = JSON.parse(JSON.stringify(persistView(chat)));
    assert.equal(JSON.stringify(chat), before);
    assert.ok(stored[first].extra.avereth.reply_view);
    assert.equal(stored[first+1].extra.display_text, undefined);
    assert.equal(stored[first+2].extra.display_text,chat[first+2].extra.display_text);
    assert.equal(stored.at(-1).extra.display_text,last.extra.display_text);
    assert.equal(stored.at(-1).swipe_info[0].extra.display_text,undefined);
    assert.deepEqual(stored[first].extra.avereth.extraction,JSON.parse(JSON.stringify(m.extra.avereth.extraction)));
    assert.deepEqual(foldChat(stored),foldChat(chat));
    assert.equal(actionPrefix(stored),actionPrefix(chat));
    const altered = structuredClone(stored);
    altered.at(-1).extra.avereth.perf = {engine_ms:313};
    altered.at(-1).extra.avereth.narration = {ms:4532, context:{budget:2400}};
    altered.at(-1).extra.avereth.extraction.ms = 5400;
    assert.equal(actionPrefix(altered),actionPrefix(chat));
    altered.at(-1).extra.avereth.extraction.status = 'pending';
    assert.notEqual(actionPrefix(altered),actionPrefix(chat));
    for (const id of [first,first+1]) {
        assert.ok(restoreStoredReply(stored,id,content,projection));
        assert.equal(stored[id].extra.display_text,chat[id].extra.display_text);
        assert.equal(stored[id].extra.avereth.hud,chat[id].extra.avereth.hud);
        assert.equal(stored[id].extra.avereth.panel,chat[id].extra.avereth.panel);
    }
    assert.equal(JSON.stringify(persistView(stored)), JSON.stringify(persistView(chat)));
    const copy = structuredClone(last.swipe_info[0]);
    copy.extra.display_text = 'Translated by another extension';
    last.swipes.push(last.mes);
    last.swipe_info.push(copy);
    m.avereth_edits = [{swipe:0, text:m.mes, hash:m.extra.avereth.text_hash, record:m.extra.avereth}];
    const archived = JSON.parse(JSON.stringify(persistView(chat)));
    const savedEdit = archived[first].avereth_edits[0];
    assert.equal(savedEdit.record.hud, undefined);
    assert.deepEqual(savedEdit.record.events, m.extra.avereth.events);
    const swipe = archived.at(-1);
    swipe.extra = swipe.swipe_info[1].extra;
    swipe.swipe_id = 1;
    assert.ok(restoreStoredReply(archived,archived.length-1,content,createProjection()));
    assert.equal(swipe.extra.display_text,copy.extra.display_text);
    assert.ok(swipe.extra.avereth.hud);
    assert.notEqual(actionPrefix(archived), actionPrefix(chat));
    archived[first].mes += ' Changed';
    assert.notEqual(actionPrefix(archived,first+1),actionPrefix(chat,first+1));
});

test('GK305-01: a campaign started before .305 is refused and the revision/restore hooks leave it untouched; a .305 one is restored and reconciled as before', () => {
    const {chat, first} = campaign();
    const projection = createProjection();
    const current = JSON.parse(JSON.stringify(persistView(chat)));
    const old = structuredClone(current);
    old[0].extra.avereth.events.find(e => e.t === 'campaign.started').d.engine_version = '4.3.0-c.6.6.304';
    assert.equal(campaignSupport(current), null);
    assert.ok(campaignSupport(old));
    const untouched = JSON.stringify(old);
    assert.ok(restoreStoredReply(current, first, content, projection));
    assert.equal(restoreStoredReply(old, first, content, projection), false);
    assert.deepEqual(refreshRevisionDisplay(old), []);
    assert.equal(JSON.stringify(old), untouched, 'no panel or HUD written back, no revision mark on load');
    refreshRevisionDisplay(current);
    // SillyTavern selects a new swipe of an earlier reply: in .305 the later rows become an inactive revision
    const swipe = (c) => { const m = c[first]; m.swipes.push('Alaric turns back at the gate.'); m.swipe_info.push({}); m.swipe_id = 1; m.mes = m.swipes[1]; };
    swipe(current); swipe(old);
    const swiped = JSON.stringify(old);
    assert.ok(onSwipedV4(current, first).length > 0);
    assert.ok(current[first].avereth_fork && current[first + 1].avereth_inactive);
    assert.deepEqual(onSwipedV4(old, first), []);
    assert.equal(JSON.stringify(old), swiped, 'no fork, parent or inactive mark, no display rewrite');
});

test('native and Engine saves verify the compact payload, detect a corrupted receipt and support full storage', async () => {
    const {chat, first} = campaign();
    const c = {chat,chatMetadata:{integrity:'fixture'},characters:[{name:'a',avatar:'a.png'}],characterId:0,getCurrentChatId:()=>'sample'};
    let disk = [], compact = true, corrupt = false;
    const adapter = createChatPersistence({active:()=>c,headers:()=>({}),compact:()=>compact,request:async (url, opts)=>{
        if (url.endsWith('/save')) {
            disk = JSON.parse(opts.body).chat;
            if (corrupt) disk[first+1].extra.avereth.extraction.status = 'other';
            return Response.json({ok:true});
        }
        return Response.json(disk);
    }});
    await adapter.save(c);
    assert.equal(disk[first+1].extra.display_text,undefined);
    assert.equal(disk[0].chat_metadata.integrity,'fixture');
    assert.ok(savedPrefixMatches(chat,disk.slice(1),chat.length-1));
    const broken = structuredClone(disk.slice(1));
    broken.at(-1).swipe_info[0].extra.avereth.extraction.status = 'failed';
    assert.equal(savedPrefixMatches(chat,broken,chat.length-1),false);
    const lean = JSON.stringify(disk).length;
    const native = () => ({...chatOrigin(c),chat:[{chat_metadata:structuredClone(c.chatMetadata)}, ...structuredClone(c.chat)]});
    await adapter.write(native());
    const changed = native();
    changed.chat[first+1].extra.plugin_property = 'belongs to a different snapshot';
    await assert.rejects(adapter.write(changed),/Stale/);
    corrupt = true;
    await assert.rejects(adapter.save(c),/read-back differs/);
    corrupt = false; compact = false;
    await adapter.save(c);
    assert.ok(JSON.stringify(disk).length > lean);
    assert.equal(disk[first+1].extra.display_text,c.chat[first].extra.display_text);
});
