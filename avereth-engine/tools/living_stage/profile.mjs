// Loopback lab only. Cumulative, inclusive spans. Never load in the product.
const methods=/export function (tableau|pools|camera|bridge|breathe|setScenery|renderCombat|playRig|battleArt|playTrail|paintTrail|projectAtlas|indexSheets|followRoad|localActions|bindPeople)\(/g;
export function instrument(path,data){
    if(!path.startsWith('/src/ui/stage/')||!path.endsWith('.js'))return data;
    let src=data.toString();
    if(process.env.NOIDLE)src=src.replace('function breathe(root,api){','function breathe(root,api){return;');
    if(process.env.PROFILE)src=src.replace(methods,(_,key)=>
        'export function '+key+'(...args){const t=performance.now();try{return wrapped_'+key+'(...args)}finally{window.account("'+key+'",t)}} function wrapped_'+key+'(');
    return src;
}
export function measures(){
    window.account=(key,t)=>{
        const stats=window.stats;
        if(!stats)return;
        const entry=stats[key]??={calls:0,ms:0};
        entry.ms+=performance.now()-t;
        entry.calls++;
    };
    for(const [proto,key,kind] of [[Element.prototype,'animate'],[Element.prototype,'innerHTML','set'],
        [Element.prototype,'getBoundingClientRect'],[Animation.prototype,'currentTime','set'],[Element.prototype,'scrollTo']]){
        const d=Object.getOwnPropertyDescriptor(proto,key);
        const original=d[kind||'value'];
        Object.defineProperty(proto,key,{...d,[kind||'value']:function(...args){
            const t=performance.now();
            try{return original.apply(this,args)}finally{account(key,t)}
        }});
    }
}
export async function trace(cdp,logs){
    const events=[];
    cdp.on('Tracing.dataCollected',({value})=>{
        for(const e of value)if(e.name.startsWith('scene-')||e.ph==='X'&&
            /^(Layout|UpdateLayoutTree|Paint|PrePaint|Layerize|CompositeLayers|RasterTask|Decode Image|ImageDecodeTask|MinorGC|MajorGC)$/.test(e.name))
            events.push(e);
    });
    await cdp.send('Tracing.start',{categories:'devtools.timeline,blink.user_timing,v8,disabled-by-default-devtools.timeline'});
    return async()=>{
        const done=new Promise(resolve=>cdp.once('Tracing.tracingComplete',resolve));
        await cdp.send('Tracing.end');
        await done;
        for(const row of logs.filter(x=>x.round===1)){
            const {ts,pid}=events.find(e=>e.name==='scene-'+row.id);
            row.timeline={};
            for(const e of events)if(e.pid===pid&&e.ts>=ts&&e.ts<ts+150000&&e.ph==='X'){
                const m=row.timeline[e.name]??={calls:0,ms:0};
                m.ms+=e.dur/1000;
                m.calls++;
            }
        }
    };
}
