const {items,effects,facts,portraits}=data;
const regions={V:['Valedorn Crown','#65d6c1'],C:['Caelreth','#79caff'],D:['Duskreach','#ce97dc'],A:['Ashen Scale Dominion','#ff8a60'],G:['Verdant Fang Court','#99d375'],N:['Rimewall Wilds','#b8e3f1'],S:['Saltgrass Downs','#ffc775']};
const quality=['Grob','Gewöhnlich','Fein','Meisterlich','Außergewöhnlich'],levels={A:'Einfach',B:'Fortgeschritten',C:'Komplex',0:'Ohne Merkmal'};
const slots={weapon:'Waffe',armor:'Rüstung',offhand:'Nebenhand',clothing:'Kleidung',jewel:'Schmuck ✧'};
const builds=[
 ['Nahwache','02 19 04','In Bindung steigen Angriff und Schutz. Vergleiche Doppelstrom (28) mit und ohne Feindkontakt.'],
 ['Glutweber','18 10 46','Zweiten Feuerzauber nach eigener Giftwirkung setzen. Für kurze Kämpfe Tauglas testen.'],
 ['Bollwerk','28 41 30','Für den Block stehen bleiben oder die Stellung aufgeben? Weidenwacht ist beweglicher.'],
 ['Taktfechter','38 15 16','Das Ziel halten. Kritischen Mehrschaden nur für dringend benötigte MP abgeben.'],
 ['Schilfschütze','12 22 06','Mit Abstand eröffnen. Bei nahen Gegnern Blattstich probieren.'],
 ['Quellenhüter','43 45 52','Verletzte unterstützen oder einen Rückzug ermöglichen. Solo lieber Tauglas?'],
 ['Brandungswechsler','51 39 04','Bei niedrigen HP Magie mit physischen Aktionen abwechseln. Probiere 40 und 41 %.'],
 ['Glaswette','09 39 11','Der erste Kratzer kippt die Wette. Vergleiche den kontrollierbaren Fokus Drittes Ufer.'],
 ['Winterlot','49 48 23','Bei Eis einen Teil der Stärke für Schutz reservieren. Ohne Eisquelle verpufft der Vorteil.'],
 ['Fährdienst','29 19 31 32','Das Paar braucht einen tauschbaren DEF-Bonus. Ohne ihn bleibt die Wahl leer.'],
 ['Schleiferlehre','07 10','Vergleiche Arcane Bolt und Flame Lance nach Rundung. Ein höherer Vorrat wird beim Anlegen nicht aufgefüllt.']
];
const id=x=>items.find(i=>i.id===x),ef=x=>effects.find(i=>i.id===x?.e),by=x=>document.getElementById(x);
const outfit=i=>Object.fromEntries(builds[i][1].split(' ').map(k=>[id(k).slot,k]));
const stat=['atk','matk','def','mdef'];
const points=x=>stat.filter(s=>x?.profile?.[s]).map(s=>s.toUpperCase()+' '+x.profile[s]).join(' · ')||(!'FE'.includes(x.rank)?'Werte offen':'Kein Grundbonus');
const opts=(list,val)=>list.map(([k,a])=>`<option value="${k}" ${String(k)===String(val)?'selected':''}>${a}</option>`).join('');
const select=(key,values,val,label)=>`<label><span>${label}</span><select data-k="${key}">${opts(values,val)}</select></label>`;
const btn=(a,t,on=false)=>`<button data-a="${a}" aria-pressed="${on}">${t}</button>`;
const tag=x=>`<small class="q${x.q}">${x.rank} · ${quality[x.q]}</small>`;
const art=x=>`<div class="art" style="--j:${regions[x.place][1]}">${glyph(x)}</div>`;
const card=x=>`<button class="card" data-a="show:${x.id}">${art(x)}<div>${tag(x)} <small> · ${types[x.kind]}</small><h3>${x.name}</h3><span>${points(x)}</span><p>${ef(x)?.text||'Verlässliche Grundwerte.'}</p><small>${x.origin} · ${regions[x.place][0]}</small></div></button>`;
let s={build:0,base:outfit(0),plan:{...outfit(0),weapon:'28'},hp:40,close:true,cap:0,slot:'weapon',rank:'',q:'',group:'',place:'',search:'',tier:'',family:'',origin:'',test:'02',model:1,step:0,path:0,chapter:0,notice:''};
const pages={start:'Übersicht',kammer:'Fundstücke',atelier:'Anprobe',wege:'Überfahrt',probe:'Rangprobe',effekte:'Effekte',buch:'Lesebuch'};
const link=(k,name)=>`<a class="action" href="#${k}">${name} <span>→</span></a>`;
function heading(k,title,sub){return `<div class="intro"><small>${k}</small><h1>${title}</h1><p>${sub}</p></div>`}
function start(){return `<section class="cover"><div><small>WERKSTATT DER SIEBEN GEBIETE　 /　 01</small><h1>Was bleibt,<br>wenn die Klinge<br>wechselt?</h1><p>Alaric erreicht Rang E. Sein neues Schwert ist stärker.<br>Doch am alten hängt die Laterne der letzten Fähre.</p>${link('atelier','Beide Klingen anprobieren')}</div></section>
<div class="between"><h2>Drei Wege durch die Sammlung</h2><small>Forschung · A0 .302</small></div>
<div class="tri">${[['kammer','02','Die Rüstkammer','57 Stücke nach Rang, Herkunft und Merkmal durchsehen.'],['wege','04','Die letzte Überfahrt','Am Steg eine Spur wählen und die Belohnung prüfen.'],['probe','07','Der Rangwechsel','Vier Entwürfe am selben Fund vergleichen.']].map(([key,i,t,d],n)=>`<a class="gate" href="#${key}">${art(id(i))}<div><small>0${n+1}　/　→</small><h3>${t}</h3><span>${d}</span></div></a>`).join('')}</div>
<div class="quote"><h2>Meine Empfehlung</h2><p>Die Qualität erklärt die Grundwerte. Ein besonderes Stück erzählt, woher es kommt, und bietet höchstens eine neue Möglichkeit. Beginnen würde ich mit Flutwacht, Tauglas und Nachtzins.</p>${link('buch','Fünf Kapitel lesen')} ${link('effekte','60 Effekte entdecken')}</div>`}
function gallery(){
return heading('01　 /　 KATALOG','Die Rüstkammer','Eine Karte öffnet die Geschichte, die genaue Wirkung und den Vergleich mit deinem Plan.')+
`<div class="filters"><label><span>Suche</span><input id="query" placeholder="Name, Effekt, Nr. …"></label>`+
[['rank','Rang',[...'FEDCBAS']],['q','Qualität',quality],['group','Platz',Object.keys(slots)],['place','Gebiet',Object.keys(regions)],['origin','Herkunft',['Markt','Werkstatt','Fund','Einzelstück']]].map(([k,t,arr])=>select(k,[['','Alle'],...arr.map((v,i)=>[k==='q'?i:v,k==='group'?slots[v]:k==='place'?regions[v][0]:v])],s[k],t)).join('')+btn('clear','Zurücksetzen')+`</div><p id="count"></p><div id="grid" class="grid"></div>`}
function filter(){
const found=items.filter(x=>(!s.rank||s.rank===x.rank)&&(!s.group||s.group===x.slot)&&(!s.place||s.place===x.place)&&(!s.origin||s.origin===x.origin)&&(s.q===''||+s.q===x.q)&&[x.id,x.name,types[x.kind],x.art,x.source,x.e,ef(x)?.name,ef(x)?.text].join(' ').toLowerCase().includes(s.search.toLowerCase().trim()));
by('count').textContent=found.length+' von 57 Stücken · ✧ Gedachter Zusatzplatz · D–S als Ausblick';
by('grid').innerHTML=found.map(card).join('')||'<p>Keine passenden Stücke. Entferne einen Filter.</p>';
}
function show(k){
const x=id(k),e=ef(x),old=id(s.plan[x.slot]);
by('detail').innerHTML=`<div class="between"><small>Nr. ${x.id} · ${x.origin} · ${regions[x.place][0]}</small>${btn('close','Schließen ×')}</div>${art(x)}
${tag(x)} · ${types[x.kind]} · ${slots[x.slot]}<h2>${x.name}</h2><i>${x.art}</i><h4>${points(x)}</h4><p>${x.source} · ${x.note}</p>
<div class="box"><small>${e?e.id+' · '+levels[e.id[0]]:'Klassisch'}</small><h3>${e?.name||'Ohne Merkmal'}</h3><p>${e?.text||'Die Grundwerte stehen für sich.'}</p>${e?.limit||''}</div>
<p>Im Plan · ${old?old.name+' · '+points(old)+' · '+(ef(old)?.name||'ohne Merkmal'):'Platz frei'}</p>
${'FE'.includes(x.rank)?btn('try:'+x.id,'Im Atelier vergleichen →'):'Späterer Rang · keine F/E-Anprobe'} ${btn('test:'+x.id,'Konzepte vergleichen')}`;
by('detail').showModal();by('detail').scrollTop=0;
}
function total(plan){
const t={atk:0,matk:0,def:0,mdef:0},traits=[],pool={},arr=Object.values(plan).map(id).filter(Boolean);
for(const x of arr)for(const k of stat)t[k]+=x.profile?.[k]||0;
for(const x of arr){
 const e=ef(x); if(!e)continue;
 const d=e.def,c=d?.condition;
 let line=e.text,status='Entwurf',on=false;
 if(d){
 on=!c||(c.kind==='foe_engaged'?s.close:s.hp<=c.pct);
 const a=d.effects[0], k=a.stat?.toLowerCase()||a.resource||a.damage_type;
 status=on?'Aktiv':'Bedingung fehlt';
 if(on){
 if(a.kind==='stat_bonus'){
 const used=pool[k]||0, delta=Math.min(a.value,10-s.cap-used);
 pool[k]=used+delta;t[k]+=delta;
 if(delta<a.value)status='Grenze · +'+delta+' '+a.stat;
 }
 if(a.kind==='cost_reduction'&&a.tag==='Arcane')line+=' P1 · '+facts.costs.map(([n,a,b])=>n+' '+a+' → '+b).join(' / ')+'.';
 }}
 if(e.id==='C01'){
 if(traits.some(v=>v.code==='C01'))continue;
 status=arr.filter(i=>i.e==='C01').length===2?'Paar · Aktion offen':'Paar fehlt';
 }
 traits.push({code:e.id,txt:`<div class="trait"><small class="${on?'yes':''}">${status} · ${x.name}</small><b>${e.name}</b> ${line}</div>`});
}
return {t,traits};
}
function figure(plan,title){
const key=[form(id(plan.weapon)),plan.armor?form(id(plan.armor)):'cloth',!!plan.offhand].join('-');
return `<div><small>${title}</small>${portraits[key]}<strong>${id(plan.weapon)?.name||"Freie Hand"}</strong></div>`;
}
function atelier(){
const a=total(s.base),b=total(s.plan);
return heading('02　 /　 HELDENATELIER','Vor dem Wechsel','Probe für Rang E. Ändere mehrere Plätze und prüfe, welche Vorteile dabei verloren gehen.')+
`<div class="filters">${select('build',builds.map((b,i)=>[i,b[0]]),s.build,'Spielweise')}
<label><span>HP im Kampf · ${s.hp} %</span><input type="range" min="1" max="100" value="${s.hp}" data-k="hp"></label>
${btn('contact',s.close?'In Feindkontakt':'Auf Abstand',s.close)}
${select('cap',[[0,'0 von 10'],[9,'9 von 10'],[10,'10 von 10']],s.cap,'Schon belegt je Kampfwert')}
${btn('undo','Plan verwerfen')}${btn('save','Als Vergleich merken')}</div>
<p class="notice" role="status">${s.notice||builds[s.build][2]}</p>
<div class="fit"><div><div class="mirror">${figure(s.base,'Vergleich')+figure(s.plan,'Anprobe')}</div><div class="metrics">${stat.map(k=>{const v=b.t[k]-a.t[k];return `<div><small>${k.toUpperCase()}</small><b>${a.t[k]} → ${b.t[k]}</b><span class="${v<0?'minus':'yes'}">${v>0?'+':''}${v||'–'}</span></div>`}).join('')}</div>
<details><summary>Was wird berechnet?</summary><p>Ausrüstungsanteile und aktive A-Kampfwertboni. Die gewählte Vorbelegung verringert nur den Spielraum für Boni, nicht die Grundwerte. Keine Charakter- oder Schadenssumme. Kostenbeispiel P1 ohne weitere Rabatte. Maxima, Resistenz, PER und weitere Kosten werden beschrieben. B und C bleiben Ideen. Aussehen nach Form, keine eigene Schmuck- oder Mantelgrafik am Körper.</p></details></div>
<div class="box"><small>Plätze · ✧ zusätzlicher Entwurf</small>
${Object.entries(slots).map(([k,t])=>`<div class="slot">${select('slot-'+k,[['','Ablegen'],...items.filter(x=>x.slot===k&&'FE'.includes(x.rank)).map(x=>[x.id,x.id+' · '+x.rank+' · '+x.name])],s.plan[k]||'',t)}
${s.plan[k]?btn('show:'+s.plan[k],glyph(id(s.plan[k]))+'<span class="sr">Details '+id(s.plan[k]).name+'</span>'):''}</div>
<small>${s.plan[k]!==s.base[k]?'Bisher '+(id(s.base[k])?.name||'leer')+' → ':''}${s.plan[k]?quality[id(s.plan[k]).q]+' · '+points(id(s.plan[k])):'Frei'}</small>`).join('')}</div>
<div class="box"><small>Wirkung im Plan</small>${b.traits.map(x=>x.txt).join('')||'<p>Keine zusätzlichen Merkmale.</p>'}
${a.traits.filter(x=>!b.traits.some(y=>y.code===x.code)).map(x=>`<p class="minus">Entfällt · ${effects.find(e=>e.id===x.code).name}<br>${effects.find(e=>e.id===x.code).text}</p>`).join('')}
<p>Nur diese Sitzung. Kein Kauf und keine Änderung im Spiel.</p></div></div>`;
}
