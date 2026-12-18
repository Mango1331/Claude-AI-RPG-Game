// Offline specimen sheet. No world loop, no balancing policy, no model.
// Run from avereth-engine. The same probe can be copied to the .313 tree.
import {loadProductContent} from '../tests/helpers.js';
import {campaign} from '../tests/v4/patch8_lib.js';
import {atlasPlaces} from '../src/v4/geography.js';
import {pulseBegin,pulseFinish,pulseClaimLeg,eventCue,playOf} from '../src/v4/pulse.js';

const c=await loadProductContent();
const s=(await campaign(c,{seed:1})).state();
for(const [id,a] of atlasPlaces) if(a.kind==='settlement' || a.type==='wild') {
    s.places[id]={id,name:a.name,atlas:id,parent:a.realm,realm:a.realm,kind:a.kind,
        known:a.type==='wild'?'visited':'reported',tags:[]};
}
const routes=[
    ['alderwatch','matwick'], ['mast-end','asterhall'], ['redhurdle','blackgate'],
    ['second-bowl','black-mirror'], ['thornheart','peltwater'],
    ['tine','high-wool'], ['highfair','shellbank'],
];
const sites=[
    ['town.crownheart','vale-15a','vale-03b'], ['town.asterhall','cael-04b','cael-14b'],
    ['town.blackgate','dusk-11c','dusk-13c'], ['town.cinder','ash-13e','ash-11e'],
    ['town.thornheart','fang-12d','fang-09c'], ['town.sounding','nord-12a','nord-11d'],
    ['town.highfair','sued-07c','sued-13b'],
];
const records=[];
function record(d,from,to,minute,seed) {
    const encounter=d?.encounter;
    records.push({from,to,minute,seed,open:!!d?.open,kind:d?.kind,halt:d?.halt,
        checks:d?.road?.checks,at:d?.road?.site.after,minutes:d?.road?.minutes,
        p:d?.p,roll:d?.roll,phase:d?.phase,encounter,
        cue:d?.open ? eventCue(d,{content:c}) : '',
        old:d?.open ? (playOf(c,d)?.key || d.cue || d.kind) : null});
}
for(const [a,b] of routes){
    const from='town.'+a, to='town.'+b;
    s.scene.at=from;

    for(const minute of [540,1180,1380])for(let seed=1;seed<=24;seed++){
        s.rng.seed=seed;
        s.clock.minute=minute;
        const go={to,seq:1,mode:'travel'}, command={type:'go',to,seq:1};
        const ctx={pulse:pulseBegin(s,c,[command],{c:true}),extra:[],auth:{gos:[go]},resolutions:[{seq:1,status:'ok'}]};
        let d;
        const emit=e=>{if(e.t==='pulse.rolled') d=e.d;};
        pulseClaimLeg(s,c,ctx,emit,command,go,[command]);
        pulseFinish(s,c,ctx,emit,[command]);
        record(d,from,to,minute,seed);
    }
}
// Independent snapshots, not fabricated visits or chained decisions. No force.
for(const from of sites.flat()){
    s.scene.at=from;
    for(let seed=1;seed<=96;seed++){
        const minute=[540,1180,1380][(seed-1)%3];
        s.rng.seed=seed;
        s.clock.minute=minute;
        const ctx={pulse:pulseBegin(s,c,[],{c:true}),extra:[],auth:{},resolutions:[]};
        pulseFinish(s,c,ctx,e=>{if(e.t==='pulse.rolled')record(e.d,from,null,minute,seed);},[]);
    }
}
if(process.argv.includes('--json')) {
    console.log(JSON.stringify(records));
} else {
    const out=console.log;
    const day={day:'Tag',evening:'Abend',night:'Nacht'};
    const tone={peaceful:'friedlich',neutral:'neutral',hostile:'feindlich'};
    out('# Stichprobe · Ausgaben der Engine\n');
    out('Die englischen Zeilen sind die tatsächlichen Regiehinweise des Spiels. Die [deutsche Lesefassung](KATALOG.md) gestaltet eine Auswahl davon aus. Die Tabellen zeigen getrennte Versuche. Jede Reise beginnt neu, jeder Ortsbesuch ebenso.\n');
    out('## Reisen bis zum ersten Halt oder zum Ziel\n');
    out('| Route | Plan | Starts | Ohne Öffnung | Nur im Vorbeigehen | Gefahr hält | Hindernis hält |');
    out('|---|---:|---:|---:|---:|---:|---:|');
    for(const [a,b] of routes){
        const from='town.'+a, to='town.'+b;
        const rows=records.filter(r=>r.to===to);
        const count=f=>rows.filter(f).length;
        out('| '+[s.places[from].name+' → '+s.places[to].name,rows.find(r=>r.minutes).minutes+' min',rows.length,
            count(r=>!r.open),count(r=>r.open&&!r.halt),count(r=>r.halt&&r.kind==='danger'),count(r=>r.halt&&r.kind==='obstacle')].join(' | ')+' |');
    }
    out('\n## Wie unterschiedlich sind die Hauptfenster?\n');
    out('| Reihe | Fälle | Offen | Friedlich | Neutral | Feindlich | Familien | Verschiedene Regiezeilen |');
    out('|---|---:|---:|---:|---:|---:|---:|---:|');
    for(const [label,rows] of [['Reise',records.filter(r=>r.to)],['Ort',records.filter(r=>!r.to)],['Gesamt',records]]) {
        const open=rows.filter(r=>r.open);
        const size=f=>new Set(open.map(f)).size;
        out('| '+[label,rows.length,open.length,...Object.keys(tone).map(t=>open.filter(r=>r.encounter.tone===t).length),
            size(r=>r.encounter.family),size(r=>r.cue)].join(' | ')+' |');
    }
    out('\n## Sieben neue Handlungsmöglichkeiten\n');
    out('Je ein tatsächliches Hauptfenster, bevorzugt am Ort. Eine Begegnung auf der Straße lässt die Reise weiterlaufen.\n');
    out('| Familie | Ort oder Weg | Startminute · Seed | Regie im Spiel |');
    out('|---|---|---|---|');
    for(const family of ['returners','breakdown','haul','flight','snare','relief','rivals']){
        const hits=records.filter(r=>r.encounter?.family===family);
        const r=hits.find(x=>!x.to) || hits[0];
        if(!r)continue;
        const where=s.places[r.from].name+(r.to?' → '+s.places[r.to].name+' (+'+r.at+' min)':'');
        out('| `'+family+'` | '+where+' | '+r.minute+' · '+r.seed+' | '+r.cue+' |');
    }
    out('\n## Sieben Länder, sieben Routen\n');
    out('Pro Land stehen zuerst bis zu drei verschiedene Reiseausgänge und danach je zwei weitere Familien an drei Orten. Orts- und Geländemotive sowie lokale Arten haben in der Sichtung Vorrang. Δ ist die Minute seit Reisebeginn. Kampf und Rast sind nicht eingerechnet.\n');
    for(const [i,[a,b]] of routes.entries()){
        const rows=records.filter(r=>r.open && (r.to==='town.'+b || (!r.to && sites[i].includes(r.from))));
        const seen=new Set(),shown=new Set(),counts=new Map();
        const score=r=>r.to?0:['exchange','custom','claim','remnant','memory','landmark'].includes(r.encounter.family)?1:r.encounter.group?2:3;
        rows.sort((a,b)=>score(a)-score(b));
        out('### '+atlasPlaces.get(rows[0].encounter.land).name+' · '+s.places['town.'+a].name+' → '+s.places['town.'+b].name+'\n');
        out('| Ort oder Δ | Startminute · Seed | Lage | Familie | Regie im Spiel |');
        out('|---|---|---|---|---|');
        for(const r of rows){
            const e=r.encounter,key=r.to?(r.halt?r.kind:'passing'):e.family;
            const n=counts.get(r.from)||0;
            if(seen.has(key) || (!r.to && (shown.has(e.family) || n>=2)))continue;
            if(!r.to)counts.set(r.from,n+1);
            seen.add(key);shown.add(e.family);
            const where=r.to?'+'+r.at+' min':s.places[r.from].name;
            const state=r.to?(r.halt?' · Halt':' · weiter'):'';
            out('| '+[where,r.minute+' · '+r.seed,day[r.phase]+' · '+tone[e.tone]+state,'`'+e.family+'`',r.cue].join(' | ')+' |');
        }
        out('');
    }
}
