import test from 'node:test';
import assert from 'node:assert/strict';
import {wardrobe} from '../../src/ui/stage/look-store.js';
import {normalizeLook} from '../../src/ui/stage/look.js';

const origin=seed=>({chatMetadata:{integrity:'existing'},chat:[{extra:{avereth:{events:[{t:'campaign.started',d:{seed}}]}}}]});
const look={hair:'braid',hairColor:'copper',eyes:'violet',cloth:'pine',armor:'gold'};
test('Costume travels in the existing chat header. No new record, no bleed into a second campaign',()=>{
    const a=origin(14),b=origin(27),chat=structuredClone(a.chat);
    let saves=0,snapshot;
    assert.ok(wardrobe(a,'first').submit('warrior',look,()=>{
        saves++;snapshot=structuredClone(a);return true;
    }));
    assert.equal(saves,1);
    assert.deepEqual(a.chat,chat);
    assert.equal(a.chatMetadata.integrity,'existing');
    assert.deepEqual(wardrobe(snapshot,'reloaded').read('Warrior'),look);
    assert.equal(wardrobe(snapshot,'reloaded').read('mage'),undefined);
    assert.equal(wardrobe(b,'second').read('warrior'),undefined);
    b.chatMetadata=structuredClone(a.chatMetadata);
    assert.equal(wardrobe(b,'second').read('warrior'),undefined);
});
test('Refusal, exceptions and invalid keys do not alter any prior choice or write SVG content',()=>{
    const a=origin(12),closet=wardrobe(a,'current'),original=structuredClone(a);
    assert.equal(closet.submit('rogue',look,()=>false),false);
    assert.deepEqual(a,original);
    closet.submit('rogue',{...look,cloth:'"><style>',hair:{},extra:'x'},()=>true);
    assert.deepEqual(closet.read('rogue'),{...look,cloth:normalizeLook('rogue').cloth,hair:normalizeLook('rogue').hair});
    assert.ok(!JSON.stringify(a).includes('style'));
    const snapshot=structuredClone(a);
    assert.throws(()=>closet.submit('mage',look,()=>{throw Error('refused');}));
    assert.deepEqual(a,snapshot);
});
test('Local fallback works with an unavailable header and rejects unrelated campaigns',()=>{
    const key=Object.getOwnPropertyDescriptor(globalThis,'localStorage'),map=new Map();
    Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{setItem:(k,v)=>map.set(k,v),getItem:k=>map.get(k)}});
    try{
        const a=origin(82);Object.freeze(a.chatMetadata);
        const closet=wardrobe(a,'test');
        assert.equal(closet.submit('mage',look,()=>true),true);
        assert.deepEqual(wardrobe(a,'test').read('mage'),look);
        assert.equal(wardrobe(a,'other').read('mage'),undefined);
        assert.equal(wardrobe(origin(83),'test').read('mage'),undefined);
    }finally{
        if(key)Object.defineProperty(globalThis,'localStorage',key);else delete globalThis.localStorage;
    }
});
