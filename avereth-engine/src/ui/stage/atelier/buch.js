import {icon,art} from './zeichen.js';
const kinds={class:['Class','crest'],skill:['Skill','star'],place:['Location','tower'],guild:['Guild','shield'],
    companion:['Companions','hero'],growth:['Level up','up'],quest:['Adventure','history'],relic:['Fund','bag']};
const roman=['I','II','III','IV','V','VI','VII','VIII'];
const folio=i=>roman[i]||String(i+1);
const pages=['Journal','Highlights','Class path','Memories'];
const cache=new Map();
const key=e=>e.item||e.id;
const count=v=>v.toLocaleString('de-DE');

export function scribe({root,action,escape,hint,pressed,select,search,modal,rig,badge,part}){
    let state,chapter,page,cat,query,marks,ids,events,extra,disk;
    let later=[];
    const vault=()=>'avereth.saga.v1.'+state.campaign;
    const read=()=>{
        disk=true;
        if(!cache.has(vault())){
            try{
                const values=JSON.parse(localStorage.getItem(vault())||'[]');
                if(Array.isArray(values))cache.set(vault(),values);
            }catch{disk=false}
        }
        const saved=cache.get(vault())||[];
        // Hide inactive branches without deleting marks on returning swipes.
        later=saved.filter(k=>!ids.has(k));
        marks=new Set(saved.filter(k=>ids.has(k)));
    };
    const save=()=>{
        const list=[...later,...marks];
        cache.set(vault(),list);
        try{localStorage.setItem(vault(),JSON.stringify(list))}catch{disk=false}
    };
    const locationOf=e=>state.worn.some(w=>w.anchor===e.item)?'Equipped':'In pack';
    function rebuild(){
        events=state.book.flatMap((c,ch)=>c.rows.map(e=>({...e,ch})));
        const known=new Set(events.map(key));
        extra=[...state.pack,...state.worn].filter(o=>!known.has(o.anchor)).map(o=>({
            id:o.anchor,item:o.anchor,title:o.name,cat:'relic',turn:o.turn,
            desc:state.worn.includes(o)?'Equipped':'In pack',obj:o
        }));
        ids=new Map([...events,...extra].map(e=>[key(e),e]));
        read();
    }
    function init(s){
        state=s;
        chapter=s.book.length-1;page=0;cat=query='';
        rebuild();
    }
    const label=e=>e.turn?'Turn '+count(e.turn):e.turn===0?'Start':'Stock';
    const when=e=>label(e)+(e.n?' · M'+e.n:'');
    function mark(k,full=false){
        const on=marks.has(k),name=on?'Remove from memories':'Save as memory';
        return action('keep:'+k,icon('star',18)+(full?(on?'Saved':'Remember'):''),'saveMark'+(full?' wideMark':''),hint(name)+' '+pressed(on));
    }
    const insignia=e=>{
        const faces={Mage:['spark',222],Warrior:['shield',25],Rogue:['knife',167],Funkenleserin:['flame',16],
            Spiegelhüterin:['gem',282],Gezeitenweberin:['wave',173],"Spellweaver's Insight":['ward',44]};
        const [kind,tint]=Object.hasOwn(faces,e.title)?faces[e.title]:['spark',210];
        return art(kind,42,tint);
    };
    const em=e=>e.cat==='class'?insignia(e):e.skill?badge(state.skills.find(s=>s.id===e.skill)||{name:e.title},42):e.art?art(e.art,42):e.obj?part(e.obj,42):icon(kinds[e.cat][1],22);
    const scene=e=>e.scene||state.book[e.ch??chapter].scene;
    function left(){
        const c=state.book[chapter],start=c.rows[0]?.turn,other=state.book[chapter+1];
        const from=start?'Turn '+count(start)+' – '+count(other?other.rows[0].turn-1:state.turn):'Start';
        const hero=state.pc.name;
        const spread=state.book.map((b,i)=>action('chapter:'+i,
            '<span>'+folio(i)+'</span>','leaflet',hint('Chapter '+folio(i)+' · '+b.title)+' '+pressed(i===chapter)+' style="--image:var(--'+b.scene+')"')).join('');
        return `<aside class="stage sagaStage">
            <div class="folioTitle">${icon('star',15)} ${escape(hero)} · History ${icon('star',15)}</div>
            <div class="landscape" style="--image:var(--${c.scene})">
                <div class="landArt"></div>
                <div class="actor" title="Current character illustration">${rig(state.avatar)}</div>
                <span class="seal">${icon('crest',30)}</span>
                <div class="caption"><div>Chapter ${folio(chapter)}　·　${from}</div><h1>${escape(c.title)}</h1></div>
            </div>
            <p class="leadText">${escape(c.lead)}</p>
            <div class="flip">${action('prev',icon('arrow'),'prior',hint('Previous chapter')+(chapter?'':' disabled'))}
            <span>Chapter ${chapter+1} of ${state.book.length}</span>${action('next',icon('arrow'),'',hint('Next chapter')+(other?'':' disabled'))}</div>
            <div class="thumbs">${spread}</div>
            <div class="byline">${escape(state.label)} · ${count(state.turn)} Turns</div>
        </aside>`;
    }
    function entry(e){
        const id=key(e);
        const stamp=page===2?(e===events.filter(x=>x.cat==='class').at(-1)?'Today':e===events[0]?'Origin':'Growth'):kinds[e.cat][0];
        const note=page===3?(e.past||e.obj?.source||(e.item?locationOf(e):kinds[e.cat][0])):e.desc;
        return `<div class="memory ${e.main?'major':''}">
        ${action('entry:'+id,`<span class="medal">${em(e)}</span><span class="entryCopy">
        <small>${label(e)} · ${stamp}${(page===1||query||cat)&&e.ch!=null?' · '+folio(e.ch):''}</small>
        <strong>${escape(e.title)}</strong><span>${escape(note)}</span></span>`,'inspectMemory')}
        ${mark(id)}</div>`;
    }
    function card(e){
        return `<div class="memory tile">
            ${action('entry:'+key(e),`<span class="tileArt" style="--image:var(--${scene(e)})">${em(e)}</span>
               <span class="entryCopy"><small>${label(e)} · ${kinds[e.cat][0]}</small><strong>${escape(e.title)}</strong>
               ${page===3?'<span>'+escape(e.past||e.obj&&e.desc||(e.item?locationOf(e):'Starred'))+'</span>':''}</span>`,'inspectMemory')}
            ${mark(key(e))}</div>`;
    }
    function right(){
        const collection=[...events,...extra].filter(e=>marks.has(key(e)));
        const types=Object.fromEntries(Object.entries(kinds).filter(([k])=>events.some(e=>e.cat===k)).map(([k,[v]])=>[k,v]));
        const q=query.trim().toLowerCase();
        const all=q||cat;
        const list=page===3?collection:events.filter(e=>page===2?e.cat==='class':page===1?e.main:
            (!all?e.ch===chapter:(!cat||cat===e.cat)&&[e.title,e.desc,label(e),kinds[e.cat][0],state.book[e.ch].title].join(' ').toLowerCase().includes(q)));
        const empty=page===3?'Star a moment or an item in your inventory.':all?'No matching milestone.':'No milestones in this chapter yet.';
        const offer=state.offers.length?action('offers',icon('crest',16)+ ' Pending choices · '+state.offers.length+' '+icon('arrow',15),'offers'):'';
        const tabs=pages.map((t,i)=>action('page:'+i,t+(i===3&&marks.size?' <b>'+marks.size+'</b>':''),'',pressed(page===i))).join('');
        const relics=events.filter(e=>e.cat==='relic'&&e.art&&!marks.has(key(e)));
        return `<article class="leaf sagaPage">
         <div class="sections">${tabs}</div>
         ${offer}
         ${page===0?`<div class="filters">${search('history',query,'Search all chapters')}${select('theme',{'':'All topics',...types},cat,'Topic')}${all?action('clearHistory',icon('reset',16),'mini',hint('Clear search')):''}</div>`:''}
         <div class="entryHeading"><h2>${[all?'All chapters':'Milestones','Great deeds','Class path','My collection'][page]}</h2><small>${list.length} ${page===0?'of '+events.length:''}</small></div>
         <div class="sagaScroll scroll" data-scroll="saga">
         ${page===3?`<small class="storage">${disk?'Stars are saved per campaign in this browser.':'Storage blocked. Stars last only in this window.'}</small>`:''}
         <div class="${page===1||page===3?'tileGrid':'pathLine'} ${page===2?'classLine':''}">
          ${list.length?list.map(page===1||page===3?card:entry).join(''):`<div class="empty">${empty} ${all?action('clearHistory','Show all','link'):''}</div>`}
         </div>
         ${page===3&&relics.length?`<h3>Finds</h3><div class="tileGrid">${relics.map(card).join('')}</div>`:''}
         ${page===3?action('tab:2','Inventory '+icon('arrow',15),'link'):''}
         ${page===2?action('tab:0','View current class '+icon('arrow',15),'link'):''}
         </div>
        </article>`;
    }
    function details(id){
        const e=ids.get(id);
        const x=state.pack.findIndex(o=>o.anchor===e.item);
        const w=state.worn.find(o=>o.anchor===e.item);
        const sk=state.skills.findIndex(s=>s.id===e.skill);
        const route=sk>=0?action('skill:'+sk,'Current skill','gold'):
            x>=0?action('find:'+x,'View in inventory','gold'):w?action('slot:'+w.slot,'Equipment slot','gold'):
            e.cat==='growth'||e.cat==='class'?action('tab:0','Current sheet','gold'):'';
        const history=e.ch!=null?action('locate:'+id,'Show in chapter','outline'):'';
        const source=e.n?'Message '+e.n+' · '+e.source:'Current stock';
        modal(escape(e.title),`<div class="storyArt" style="--image:var(--${scene(e)})">${em(e)}</div>
          <p>${escape(e.desc)}</p>
          ${e.past?'<p class="gone">'+escape(e.past)+' · Memory only. This item is no longer in your inventory.</p>':''}
          <small>${escape(source)}</small>
          <div class="row wrap">${mark(id,true)}${route}${history}</div>`,state.label+' · '+when(e));
    }
    const clear=()=>{cat=query='';page=0};
    function command(act,v){
        if(act==='entry'){details(v);return 'modal'}
        if(act==='keep'){
            if(!ids.has(v))return 'stay';
            marks.has(v)?marks.delete(v):marks.add(v);save();
            return 'stay';
        }
        if(act==='chapter'||act==='next'||act==='prev'||act==='locate'){
            chapter=act==='chapter'?+v:act==='locate'?ids.get(v).ch:chapter+(act==='next'?1:-1);clear();
        }else if(act==='page'){clear();page=+v}
        else if(act==='clearHistory')clear();
        else return null;
        return 'redraw';
    }
    return {init,left,right,command,mark,details,
        filter:(f,v)=>{if(f==='theme')cat=v;else query=v},
        locate:v=>{const el=root.querySelector('[data-a="entry:'+v+'"]');el?.scrollIntoView({block:'nearest'});el?.focus({preventScroll:true})}
    };
}
