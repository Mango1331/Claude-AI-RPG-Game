import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { testBrowser, skip } from '../helpers/browser.js';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { sceneryFor } from '../../src/ui/stage/scenery.js';

const content = await loadProductContent();
const scenarios = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz',import.meta.url)))).scenarios;
const scene = key => foldChat(scenarios[key].chat).state;
const view = s => sceneryFor(s,content);
const base = scene('s01_stadt');

test('Stage III | all mapped plates ship as full-size WebP files',()=>{
    const plates = [
        'road','road-night','river','mountain','forest','forest-night','quarry','meadow',
        'city','village','street','street-night','market','market-evening',
        'guild','guild-night','inn','room','shop','smith','house','study','temple',
        'crypt-gate','crypt','sanctum','warrens-gate','warrens','palisade','hollow',
        'grotto-gate','grotto','crystal-hall','cave',
    ];
    for (const key of plates) {
        const bytes = fs.readFileSync(new URL('../../src/ui/stage/scenery/'+key+'.webp',import.meta.url));
        assert.equal(bytes.toString('ascii',8,16),'WEBPVP8 ',key);
        assert.equal(bytes.readUInt32LE(4),bytes.length-8,key);
        assert.deepEqual([bytes.readUInt16LE(26),bytes.readUInt16LE(28)],[1536,1024],key);
    }
});

function visit(name,kind='wilderness') {
    const s = structuredClone(base);
    const parent = kind === 'wilderness' ? 'realm.duskreach' : 'loc.ashbridge';
    s.places.test = {id:'test',name,parent,kind,by:'reply',tags:[],realm:'realm.duskreach'};
    s.scene = {...s.scene,at:'test',place:name,present:['pc']};
    return s;
}

test('Stage III | day, twilight, night and underground use the recorded clock',()=>{
    for (const [fixture,day,evening,night] of [
        ['s02_gildenbrett','guild','guild','guild-night'],
        ['s05_pulse_halt','road','road','road-night'],
        ['s01_stadt','market','market-evening','market'],
        ['s10_charakter','crypt-gate','crypt-gate','crypt-gate'],
        ['s06_dungeon','crypt','crypt','crypt'],
        ['s07_kampf','sanctum','sanctum','sanctum'],
    ]) {
        const s = scene(fixture);
        for (const [minute,want] of [[359,night],[360,day],[1139,day],[1140,evening],[1320,night]]) {
            s.clock.minute = 1440 + minute;
            assert.equal(view(s).key,want,fixture+' '+minute);
        }
        if (['crypt','sanctum'].includes(day)) assert.equal(view(s).light,'natural');
    }
});

test('Stage III | painted scenery follows the actual place, not text about another place',()=>{
    for (const [label,want,kind] of [
        ['the old quarry track east of Ashbridge','road'], ['the old quarry','quarry'],
        ['the river','river'], ['Windy Pass','mountain'], ['the sheep pastures','meadow'],
        ['Quiet Grove','forest'], ['the cave','cave'], ['The Golden Goose Inn','inn','site'],
        ['Room 3','room','interior'], ['smithy with a crossed hammer and tongs sign','smith','site'],
        ["broad low shop with a smith's sign and a painted tusk-and-pelt board",'shop','site'],
        ['Library','study','site'], ['Chapel of the Dawn','temple','site'],
        ['Millhouse','house','interior'], ['Chapel Street','street','site'],
        ['the vault under the Walmsley orchards','crypt','interior'],
        ['the inn by the vault','inn','site'], ['Vault Street','street','site'],
    ]) {
        const state = visit(label,kind);
        const snapshot = structuredClone(state);
        assert.equal(view(state).key,want,label);
        assert.deepEqual(state,snapshot);
    }
});

test('Unmarked wilderness and its camp use the terrain of the current atlas area',()=>{
    const s=visit('White Toll');
    s.places.test.atlas='vale-02b';
    assert.equal(view(s).key,'river');
    s.places.camp={id:'camp',name:'Watchfires',kind:'site',parent:'test',wildCamp:{},tags:[]};
    s.scene.at='camp';
    assert.equal(view(s).key,'river');
    s.places.test.atlas='vale-02a';
    assert.equal(view(s).key,'forest');
});

test('Stage III | gate, passage and great hall stay distinct, concealed or absent guards never affect the plate',()=>{
    const s = scene('s07_kampf');
    const boss = s.scene.present.find(id=>s.entities[id]?.kind === 'creature');
    assert.ok(boss);
    for (const [root,title,passage,chamber] of [
        ['loc.mossback_warrens','Palisade Chief','warrens','palisade'],
        ['loc.mossback_warrens','Moss Shaman','warrens','hollow'],
        ['loc.glimmerdeep_grotto','Glimmer Queen','grotto','crystal-hall'],
        ['loc.old_crown_catacombs','Gallery Warden','crypt','sanctum'],
    ]) {
        s.places[root] = {id:root,name:'Gallery',parent:'realm.duskreach',kind:'site',rooms:true,dungeon:{real:true}};
        s.scene.at = root;
        assert.equal(view(s).key,passage+'-gate');
        s.places.gallery = {id:'gallery',name:'part 1 of level 1',parent:root,level:1,section:1,kind:'interior'};
        s.scene.at = 'gallery';
        s.entities[boss].name = title;
        s.scene.present = ['pc',boss];
        s.scene.concealed = [boss];
        assert.equal(view(s).key,passage);
        s.scene.concealed = [];
        assert.equal(view(s).key,chamber);
        s.scene.present = ['pc'];
        assert.equal(view(s).key,passage);
    }
});

const root = new URL('../../',import.meta.url);
test('Stage III | browser caps detail to native size, honours personal images and falls back on a missing plate',{
    skip,
},async t=>{
    const browser = await testBrowser();
    t.after(()=>browser.close());
    const page = await browser.newPage();
    const html = '<!doctype html><link rel="stylesheet" href="/src/ui/stage/frame.css">'+
        '<link rel="stylesheet" href="/src/ui/stage/scenery.css"><body class="avs-active">'+
        '<section id="avs-stage"><div id="avs-field"><div id="avs-land"></div></div></section>';
    await page.route('**/*',r=>{
        const path = new URL(r.request().url()).pathname;
        if (path === '/') return r.fulfill({contentType:'text/html',body:html});
        if (path === '/api/backgrounds/all') return r.fulfill({json:['avereth_guild_hall.png']});
        if (path === '/backgrounds/avereth_guild_hall.png') return r.fulfill({
            contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="300" height="100"/>'});
        if (path === '/src/ui/stage/scenery/crypt.webp') return r.abort();
        if (!/^\/(src|content)\//.test(path)) return r.abort();
        return r.fulfill({path:fileURLToPath(new URL(path.slice(1),root))});
    });
    await page.goto('http://avereth.test/');
    await page.evaluate(async ([guild,vault,hall])=>{
        const {loadContentPack} = await import('/src/content.js');
        const {setScenery} = await import('/src/ui/stage/scenery.js');
        const {applySceneBackground} = await import('/src/ui/view/background_layer.js');
        const content = await loadContentPack(file=>fetch('/content/'+file).then(r=>r.json()));
        const el = document.getElementById('avs-land');
        window.draw = (source,missing=false) => setScenery(el,missing ? vault : guild,content,source);
        window.hall = () => setScenery(el,hall,content,'pack');
        window.clearStage = () => setScenery(el,null);
        await applySceneBackground({state:guild,content,enabled:true});
    },[scene('s02_gildenbrett'),scene('s06_dungeon'),scene('s07_kampf')]);
    const measure = async (mode,width,height)=>{
        await page.evaluate(({mode,width,height})=>{
            Object.assign(document.getElementById('avs-field').style,{width:width+'px',height:height+'px'});
            window.draw(mode);
        },{mode,width,height});
        await page.waitForFunction(()=>document.querySelector('.avs-backdrop')?.style.getPropertyValue('--plate'));
        return page.locator('#avs-land').evaluate(el=>{
            const css = getComputedStyle(el.firstElementChild,'::after');
            return [el.dataset.scene,Math.round(parseFloat(css.width)),Math.round(parseFloat(css.height))];
        });
    };
    assert.deepEqual(await measure('pack',2560,1440),['guild',1536,1024]);
    assert.deepEqual(await measure('pack',900,600),['guild',900,600]);
    assert.deepEqual(await measure('local',900,600),['local',300,100]);
    assert.deepEqual(await measure('fit',210,400),['local',210,70]);
    assert.deepEqual(await measure('local',210,400),['local',210,93]);
    assert.equal(await page.locator('.avs-motes').count(),0);
    await measure('local',900,600);
    await page.evaluate(()=>window.hall());
    await page.waitForSelector('.avs-motes',{state:'attached'});
    const motes = motion=>page.evaluate(motion=>{
        document.getElementById('avs-stage').dataset.motion=motion;
        const el=document.querySelector('.avs-motes');
        return [getComputedStyle(el).display,el.getAnimations({subtree:true}).length];
    },motion);
    await page.emulateMedia({reducedMotion:'no-preference'});
    assert.deepEqual(await motes('full'),['block',2]);
    // A running animation could still be obscured by the opaque ::after plate.
    await page.locator('.avs-motes').evaluate(el=>el.getAnimations({subtree:true}).forEach(a=>{
        a.pause();
        a.currentTime=2250;
    }));
    const lit=await page.locator('#avs-land').screenshot();
    for (const setting of ['reduced','off']) assert.deepEqual(await motes(setting),['none',0]);
    assert.ok(!lit.equals(await page.locator('#avs-land').screenshot()),'lights visible above the artwork');
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.deepEqual(await motes('full'),['none',0]);
    await page.evaluate(()=>window.draw('local',true));
    await page.waitForSelector('#avs-land[data-scene="legacy"] .avs-backdrop-tile');
    assert.equal(await page.evaluate(()=>{
        window.draw('pack');
        const ready=!!document.querySelector('.avs-backdrop')?.style.getPropertyValue('--plate');
        window.clearStage();
        return ready;
    }),true,'a recent pack image returns in the same frame after local fallback');
    assert.equal(await page.locator('#avs-land > *').count(),0);
});
