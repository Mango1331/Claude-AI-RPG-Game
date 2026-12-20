// Rebuild the embedded combat records in the self-contained field book. No renderer rerolls a strike.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {load} from '../sim/combat.mjs';
import {matrix,fixture} from './profiles.mjs';
import {fight} from './fights.mjs';
import {opening,simulate,encounters} from './geleit/escort.mjs';

const c=await load(), pages=[];
const names={pc:'Du',scout:'Ria'};
function line(actor,action,hits,step,party) {
    const move=step?.from!=null?' · '+step.from+' → '+step.to:'';
    const struck=(hits||[]).map(([id,a,b])=>party[id]+' '+a+' → '+b+' HP').join(', ');
    return [party[actor],action+move,struck];
}
function scene(title,subtitle,scene,build,quality,first,party,why,choices) {
    const seed=7200;
    const cell=[...matrix()].find(q=>q.scene===scene&&q.build===build&&q.quality===quality);
    const make=fixture(c,cell);
    let common;
    const answers=choices.map(([policy,label])=>{
        const ctx=make(seed), trace=[];
        const result=fight(ctx,'bind',policy,first,trace);
        const point=trace.findIndex(r=>r.warning);
        assert.ok(point>0 && result.signals===1);
        const start=trace[point-1], turn=trace[point];
        const positions=Object.entries(start.x).map(([id,x])=>{
            const before=trace.slice(0,point).flatMap(r=>r.events).flatMap(r=>r.hits||[]).findLast(h=>h[0]===id);
            return [party[id],x,before?.[2]??ctx.enc.combatants[id].fixed.max_hp];
        });
        const mark=turn.warning.slice(turn.warning.indexOf(' '+(first==='sweep'?'holt':'duckt')));
        const info={positions,warning:party[scene==='bear'?'foe0':scene==='pack'?'foe2':'foe1']+mark,
            stamina:start.pools[1],prefix:trace.slice(0,point)};
        if (common) assert.deepEqual(info,common);
        common=info;
        const log=trace.map(t=>t.events.map(e=>line(e.actor,e.action==='hold'?'Schlag geht ins Leere':e.action,e.hits,e.step,party)));
        return {label,policy,hp:result.hp,next:result.next,spent:result.sta,rounds:result.round,
            immediate:log[point],log:log.flat(),act:turn.act};
    });
    const {prefix,...start}=common;
    pages.push({title,subtitle,scene,build,quality,first,seed,...start,answers,why});
}

const bear=[['stay','Heavy Slash und Guard'],['leave','Heavy Slash und einen Schritt zurück'],['jab','Grundangriff und Guard'],['press','Nur Heavy Slash']];
scene('Die erhobene Pranke','Warrior · Schild · L10','bear','shield','starter','sweep',{...names,foe0:'Elitebär'},
    'Mit dem Rückschritt behältst du den Angriff und entziehst dem Hieb sein Ziel. Im nächsten Zug brauchst du den Schritt zurück zum Bären. Der geschwächte Hieb kostet mit Guard nur 11 HP, doch der Grundangriff lässt dem Bären Zeit für einen weiteren Schlag.',bear);
scene('Der geduckte Bär','Warrior · Schild · L10','bear','shield','starter','spring',{...names,foe0:'Elitebär'},
    'Derselbe Bär, dieselben Würfe. Diesmal beschleunigt ihn der freie Schritt. Guard erlaubt dir, nah zu bleiben. Auch der bloße Heavy Slash reicht hier knapp. Der Grundangriff sieht nach dem ersten Gegenschlag am sichersten aus und verliert auf Dauer.',bear);
scene('Der dritte Wolf','Rogue · Dolch · L10','pack','knife','common','spring',{...names,foe0:'Wolf A',foe1:'Wolf B',foe2:'Leitwolf'},
    'Der Leitwolf ist sichtbar gefährlich. Der verwundete Wolf A kostet dich aber weiter einen Biss pro Runde, solange er lebt. Wer ihn zuerst erledigt und im Kontakt bleibt, nimmt sofort einen Angreifer aus dem Kampf.',
    [['focus','Long Lunge gegen den Leitwolf'],['leave','Wolf A treffen und zurücktreten'],['stay','Wolf A treffen und stehen bleiben'],['jab','Grundangriff gegen den Leitwolf']]);
for(const first of ['sweep','spring']) scene(first==='sweep'?'Ein Schritt nach vorn':'Offene Flanke','Rogue · Dolch · L10','rear','fan','exceptional',first,{...names,foe0:'Schamane',foe1:'Elitekeiler'},
    first==='sweep'?'Der Schritt zum Schamanen bringt dich zugleich aus der Reichweite des Keilers. Eine Bewegung beantwortet zwei Probleme.':'Am Schamanen vorbeizukommen hat jetzt einen Preis. Der kurze Grundangriff schwächt den Keiler. Ein anderer Seed kann die knappe Reihenfolge umkehren.',
    [['press','Zum Schamanen treten und Guarded Cut'],['focus',first==='sweep'?'Guarded Cut gegen den Keiler und zurück':'Guarded Cut gegen den Keiler im Kontakt'],['jab','Den Keiler mit einem Grundangriff binden']]);

const party={...names,foe0:'Boss-Eber'};
const answers=[['strike','Zweimal Arcane Bolt'],['once','Erst Ward für Ria, dann Bolt'],['watch','Ria bei Gefahr erneut schützen']].map(([policy,label])=>{
    const a=simulate(opening(c,'mage',encounters[13],61403),'mage',policy,true);
    const log=a.log.map(([,id,act,,hits])=>line(id,c.skills.get(act)?.name||'Stoß',hits,null,party));
    return {policy,label,log,hp:a.hp,ally:a.ally,next:a.log[7][4][0][2],spent:a.spent,rounds:a.rounds,immediate:log.slice(5,8)};
});
pages.push({title:'Ria hält die Linie',subtitle:'Mage · Stab · L10',seed:61403,scene:'escort',
    positions:[['Du',0,125],['Ria',0,26],['Boss-Eber',0,147]],warning:'Ria ist als Nächste vor dem Eber am Zug. Ward für Ria kostet dich den Hauptzug. Wer nach dem nächsten Stoß noch steht, entscheidet über das Geleit.',
    answers,why:'Ein Schild fängt den Stoß ab. Ein zweites kostet den Angriff, den Ria zum Abschluss braucht. Hier gewinnt der Held auf jedem Weg. Nur einmal kehren beide zurück.'});
const path=new URL('Spielprobe.html',import.meta.url);
const html=readFileSync(path,'utf8');
const re=/(<script id="battles" type="application\/json">)[\s\S]*?(<\/script>)/;
assert.ok(re.test(html));
writeFileSync(path,html.replace(re,(_,a,b)=>a+JSON.stringify(pages).replaceAll('<','\\u003c')+b));
