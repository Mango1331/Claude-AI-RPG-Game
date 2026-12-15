import {icon,art} from '../quelle/zeichen.js';
const kinds={class:['Klasse','crest'],skill:['Fähigkeit','star'],place:['Ort','tower'],guild:['Gilde','shield'],
    companion:['Gefährten','hero'],growth:['Aufstieg','up'],quest:['Abenteuer','history'],relic:['Fund','bag']};
const roman=['I','II','III','IV','V','VI','VII','VIII'];
const pages=['Chronik','Höhepunkte','Klassenweg','Erinnerungen'];
const cache=new Map();
const key=e=>e.item||e.id;
const count=v=>v.toLocaleString('de-DE');

export function scribe({action,escape,hint,pressed,select,search,modal,rig,badge,part}){
    let state,chapter,page,cat,query,marks,ids,events,extra,disk,variant;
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
        // The two shorter archive samples are a window into the same, still valid history.
        later=['u5','m83'].includes(state.id)?saved.filter(k=>!ids.has(k)):[];
        marks=new Set(saved.filter(k=>ids.has(k)));
        save();
    };
    const save=()=>{
        const list=[...later,...marks];
        cache.set(vault(),list);
        try{localStorage.setItem(vault(),JSON.stringify(list))}catch{disk=false}
    };
    const locationOf=e=>state.worn.some(w=>w.anchor===e.item)?'Aktuell getragen':'Im Gepäck';
    function rebuild(){
        events=state.book.flatMap((c,ch)=>c.rows.map(e=>({...e,ch})));
        const known=new Set(events.map(key));
        extra=[...state.pack,...state.worn].filter(o=>!known.has(o.anchor)).map(o=>({
            id:o.anchor,item:o.anchor,title:o.name,cat:'relic',turn:o.turn,
            desc:state.worn.includes(o)?'Aktuell getragen':'Im Gepäck',obj:o
        }));
        ids=new Map([...events,...extra].map(e=>[key(e),e]));
        read();
    }
    function init(s){
        state=s.other?{...s,book:structuredClone(s.book)}:s;
        chapter=s.book.length-1;page=0;cat=query='';
        variant=false;
        rebuild();
    }
    const label=e=>e.turn?'Zug '+count(e.turn):e.turn===0?'Start':'Bestand';
    const when=e=>label(e)+(e.n?' · M'+e.n:'');
    function mark(k,full=false){
        const on=marks.has(k),name=on?'Aus Erinnerungen entfernen':'Als Erinnerung markieren';
        return action('keep:'+k,icon('star',18)+(full?(on?'Gemerkt':'Merken'):''),'saveMark'+(full?' wideMark':''),hint(name)+' '+pressed(on));
    }
    const insignia=e=>{
        const faces={Mage:['spark',222],Warrior:['shield',25],Rogue:['knife',167],Funkenleserin:['flame',16],
            Spiegelhüterin:['gem',282],Gezeitenweberin:['wave',173],"Spellweaver's Insight":['ward',44]};
        const [kind,tint]=faces[e.title]||['spark',210];
        return art(kind,42,tint);
    };
    const em=e=>e.cat==='class'?insignia(e):e.skill?badge(state.skills.find(s=>s.id===e.skill),42):e.art?art(e.art,42):e.obj?part(e.obj,42):icon(kinds[e.cat][1],22);
    const scene=e=>e.scene||state.book[e.ch??chapter].scene;
    function left(){
        const c=state.book[chapter],start=c.rows[0].turn,other=state.book[chapter+1];
        const from=start?'Zug '+count(start)+' – '+count(other?other.rows[0].turn-1:state.turn):'Start';
        const hero=state.pc.name;
        const spread=state.book.map((b,i)=>action('chapter:'+i,
            '<span>'+roman[i]+'</span>','leaflet',hint('Kapitel '+roman[i]+' · '+b.title)+' '+pressed(i===chapter)+' style="--image:var(--'+b.scene+')"')).join('');
        return `<aside class="stage sagaStage">
            <div class="folioTitle">${icon('star',15)} ${escape(hero)} · Werdegang ${icon('star',15)}</div>
            <div class="landscape" style="--image:var(--${c.scene})">
                <div class="landArt"></div>
                <div class="actor" title="Heutige Figur als Buchillustration">${rig(state.avatar)}</div>
                <span class="seal">${icon('crest',30)}</span>
                <div class="caption"><div>Kapitel ${roman[chapter]}　·　${from}</div><h1>${escape(c.title)}</h1></div>
            </div>
            <p class="leadText">${escape(c.lead)}</p>
            <div class="flip">${action('prev',icon('arrow'),'prior',hint('Vorheriges Kapitel')+(chapter?'':' disabled'))}
            <span>Kapitel ${chapter+1} von ${state.book.length}</span>${action('next',icon('arrow'),'',hint('Nächstes Kapitel')+(other?'':' disabled'))}</div>
            <div class="thumbs">${spread}</div>
            <div class="byline">${escape(state.label)} · ${count(state.turn)} Züge ${state.other?action('revision',icon('swap',14)+(variant?'Fassung B':'Fassung A'),'link',hint('Verlauf vergleichen')):''}</div>
        </aside>`;
    }
    function entry(e){
        const id=key(e);
        const stamp=page===2?(e===events.filter(x=>x.cat==='class').at(-1)?'Heute':e===events[0]?'Ursprung':'Entwicklung'):kinds[e.cat][0];
        const note=page===3?(e.past||e.obj?.source||(e.item?locationOf(e):kinds[e.cat][0])):e.desc;
        return `<div class="memory ${e.main?'major':''}">
        ${action('entry:'+id,`<span class="medal">${em(e)}</span><span class="entryCopy">
        <small>${label(e)} · ${stamp}${(page===1||query||cat)&&e.ch!=null?' · '+roman[e.ch]:''}</small>
        <strong>${escape(e.title)}</strong><span>${escape(note)}</span></span>`,'inspectMemory')}
        ${mark(id)}</div>`;
    }
    function card(e){
        return `<div class="memory tile">
            ${action('entry:'+key(e),`<span class="tileArt" style="--image:var(--${scene(e)})">${em(e)}</span>
               <span class="entryCopy"><small>${label(e)} · ${kinds[e.cat][0]}</small><strong>${escape(e.title)}</strong>
               ${page===3?'<span>'+escape(e.past||e.obj&&e.desc||(e.item?locationOf(e):'Persönlich markiert'))+'</span>':''}</span>`,'inspectMemory')}
            ${mark(key(e))}</div>`;
    }
    function right(){
        const collection=[...events,...extra].filter(e=>marks.has(key(e)));
        const types=Object.fromEntries(Object.entries(kinds).filter(([k])=>events.some(e=>e.cat===k)).map(([k,[v]])=>[k,v]));
        const q=query.trim().toLowerCase();
        const all=q||cat;
        const list=page===3?collection:events.filter(e=>page===2?e.cat==='class':page===1?e.main:
            (!all?e.ch===chapter:(!cat||cat===e.cat)&&[e.title,e.desc,label(e),kinds[e.cat][0],state.book[e.ch].title].join(' ').toLowerCase().includes(q)));
        const empty=page===3?'Markiere mit dem Stern einen Moment oder ein Stück aus dem Inventar.':all?'Keine passende Wegmarke.':'Dieses Kapitel hat noch keine Wegmarken.';
        const offer=state.offers.length?action('offers',icon('crest',16)+' Zwei offene Entscheidungen '+icon('arrow',15),'offers'):'';
        const tabs=pages.map((t,i)=>action('page:'+i,t+(i===3&&marks.size?' <b>'+marks.size+'</b>':''),'',pressed(page===i))).join('');
        const relics=events.filter(e=>e.cat==='relic'&&e.art&&!marks.has(key(e)));
        return `<article class="leaf sagaPage">
         <div class="sections">${tabs}</div>
         ${offer}
         ${page===0?`<div class="filters">${search('history',query,'Alle Kapitel durchsuchen')}${select('theme',{'':'Alle Themen',...types},cat,'Thema')}${all?action('clearHistory',icon('reset',16),'mini',hint('Suche zurücksetzen')):''}</div>`:''}
         <div class="entryHeading"><h2>${[all?'Alle Kapitel':'Wegmarken','Große Taten','Der Weg der Klasse','Mein Schatzbuch'][page]}</h2><small>${list.length} ${page===0?'von '+events.length:''}</small></div>
         <div class="sagaScroll scroll" data-scroll="saga">
         ${page===3?`<small class="storage">${disk?'Sterne werden je Kampagne in diesem Browser gespeichert.':'Sterne bleiben in diesem Fenster, da der Browserspeicher gesperrt ist.'}</small>`:''}
         <div class="${page===1||page===3?'tileGrid':'pathLine'} ${page===2?'classLine':''}">
          ${list.length?list.map(page===1||page===3?card:entry).join(''):`<div class="empty">${empty} ${all?action('clearHistory','Alle zeigen','link'):''}</div>`}
         </div>
         ${page===3&&relics.length?`<h3>Fundstücke der Reise</h3><div class="tileGrid">${relics.map(card).join('')}</div>`:''}
         ${page===3?action('tab:2','Zum Inventar '+icon('arrow',15),'link'):''}
         ${page===2?action('tab:0','Aktuelle Klasse ansehen '+icon('arrow',15),'link'):''}
         </div>
        </article>`;
    }
    function details(id){
        const e=ids.get(id);
        const x=state.pack.findIndex(o=>o.anchor===e.item);
        const w=state.worn.find(o=>o.anchor===e.item);
        const sk=state.skills.findIndex(s=>s.id===e.skill);
        const route=sk>=0?action('skill:'+sk,'Zur heutigen Kunst','gold'):
            x>=0?action('find:'+x,'Im Inventar ansehen','gold'):w?action('slot:'+w.slot,'Zum Ausrüstungsplatz','gold'):
            e.cat==='growth'||e.cat==='class'?action('tab:0','Zum aktuellen Bogen','gold'):'';
        const history=e.ch!=null?action('locate:'+id,'Im Kapitel zeigen','outline'):'';
        const source=e.n?'Archiv · '+e.source+(e.memory?' · auch im Weltgedächtnis belegt':''):e.obj?'Bestand · '+state.label:state.other?'Erfundene Episode · Langzeitprobe':'Technische Startprobe';
        modal(escape(e.title),`<div class="storyArt" style="--image:var(--${scene(e)})">${em(e)}</div>
          <p>${escape(e.desc)}</p>
          ${e.cat==='class'&&e.n&&e.source==='class.evolved'?'<p>'+escape(state.thin.evolution.description)+'</p>':''}
          ${e.past?'<p class="gone">'+escape(e.past)+' · Nur noch eine Erinnerung. Kein Gegenstand im Inventar.</p>':''}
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
        if(act==='revision'){
            modal('Die letzte Überfahrt',`<p>Diese Probe tauscht den letzten Zug der erfundenen Saga gegen eine andere Antwort aus. Frühere Sterne bleiben. Der Stern der verworfenen Antwort wird gelöscht.</p>
              <p>Aktiv ist Fassung ${variant?'B':'A'} · ${escape(events.at(-1).title)}</p>
              ${action('replace','Zu Fassung '+(variant?'A':'B')+' wechseln','gold')}`,'Verlaufsprobe · Zug 2.000');
            return 'modal';
        }
        if(act==='replace'){
            const last=state.book.at(-1).rows;
            [last[last.length-1],state.other]=[state.other,last.at(-1)];
            rebuild();variant=!variant;chapter=state.book.length-1;clear();
        }else if(act==='chapter'||act==='next'||act==='prev'||act==='locate'){
            chapter=act==='chapter'?+v:act==='locate'?ids.get(v).ch:chapter+(act==='next'?1:-1);clear();
        }else if(act==='page'){clear();page=+v}
        else if(act==='clearHistory')clear();
        else return null;
        return 'redraw';
    }
    return {init,left,right,command,mark,details,
        equipment:({pack,worn,avatar})=>{
            // Keep the selected chapter and the current narrative variant.
            state={...state,pack,worn,avatar};
            rebuild();
        },
        filter:(f,v)=>{if(f==='theme')cat=v;else query=v},
        title:()=>state.book[chapter].title,
        locate:v=>{const el=document.querySelector('[data-a="entry:'+v+'"]');el?.scrollIntoView({block:'nearest'});el?.focus({preventScroll:true})}
    };
}
