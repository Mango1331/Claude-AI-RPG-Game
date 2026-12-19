import assert from 'node:assert/strict';
import {src,kits,selectStyle} from './adapter.mjs';
import {game} from './catalog.mjs';
import {encounter,execute,action,phase} from './combat.mjs';
import {supply} from './growth.mjs';
const {weaponOf,deriveCharacter,sheetSprintCost} = await src('derived');

// Nur ein Austausch bei gleicher Distanz. Jede Zeile beginnt in einem frischen Spiel.
function opening(id, pair, orders, anchor, band, gear=[]) {
    const proto=kits.styles.find(x=>x.id===id);
    const style={...proto,skill_pool:pair};
    const c=selectStyle(style), g=game(c,style,pair);
    for(const piece of gear) supply(g,piece);
    const target=encounter(g,anchor,1,band);
    const sh=g.s.entities.pc.sheet;
    const steps=orders.map(i=>action(g,pair[i],target));
    const r=execute(g,steps.length===1 ? steps[0] : phase(...steps));
    const records=r.records.filter(x=>x.actor==='pc');
    const hits=records.flatMap(r=>r.strikes||[]);
    const stats=deriveCharacter(sh,c);
    g.verify();
    return {anchor,band,gear:gear.length?gear:id,weapon:weaponOf(sh,c).family,sprint:sheetSprintCost(sh,c),
        actions:records.map(x=>x.skill),total:hits.reduce((n,h)=>n+h.final,0),raw:records.find(x=>x.raw)?.raw,
        hpLost:stats.maxHp-sh.hp,sta:stats.maxSta-sh.sta,mp:stats.maxMp-sh.mp,
        absorbs:r.records.flatMap(x=>x.strikes||[]).reduce((n,x)=>n+x.absorbed,0)};
}
export function variants() {
    const warrior=[
        opening('blade',['warrior.heavy_slash','warrior.cleave'],[0],'boar','ENGAGED',['greatsword','plate_armor']),
        opening('blade',['warrior.heavy_slash','warrior.cleave'],[0],'boar','ENGAGED'),
        opening('blade',['warrior.guard','warrior.heavy_slash'],[0,1],'boar','ENGAGED',['ring_mail']),
        opening('blade',['warrior.wake_cut','warrior.stormstep'],[0],'boar','SHORT'),
        opening('shield',['warrior.guard','warrior.heavy_slash'],[0,1],'boar','ENGAGED'),
        opening('shield',['warrior.bell_catch','warrior.heavy_slash'],[0],'spirit','ENGAGED')
    ];
    assert.equal(warrior[0].raw,warrior[1].raw);
    const mage=[
        opening('book',['mage.focused_ward','mage.flame_lance'],[0],'spirit','ENGAGED'),
        opening('book',['mage.folded_road','mage.arcane_wave'],[0],'spirit','ENGAGED'),
        opening('staff',['mage.blink','mage.arcane_bolt'],[0,1],'spirit','ENGAGED'),
        ...['spirit','boar'].flatMap(anchor=>[0,1].map(i=>opening('staff',['mage.forked_ember','mage.thunderstone'],[i],anchor,'ENGAGED')))
    ];
    return {warrior,mage};
}

export function spacing() {
    const style=kits.styles.find(x=>x.id==='blade');
    const g=game(selectStyle(style),style,['warrior.wake_cut','warrior.heavy_slash']);
    const target=encounter(g,'bear',1,'SHORT');
    const step={id:'step',kind:'move',dir:'away',target};
    const turn=execute(g,phase(action(g,'warrior.wake_cut',target),step));
    const [cut,move,bear]=turn.records;
    assert.equal(cut.skill,'warrior.wake_cut');
    assert.equal(move.kind,'move');
    assert.equal(bear.kind,'sprint');
    assert.equal(g.s.entities.pc.sheet.hp,85);
    g.verify();
    return {start:'SHORT',skill:cut.skill,hit:cut.strikes[0].final,minor:move.kind,enemy:bear.kind,hpLost:0};
}
