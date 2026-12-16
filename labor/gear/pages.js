const scenes=[
 ['Zur Händlerin','„Das hier ist Silt. Keine Inschrift, keine Bedingung.“','Die Händlerin hat das Stück im Fenster. Erst ein bestätigter Kauf könnte den Besitz ändern.','Angebot prüfen','03'],
 ['Die letzte Fahrt begleiten','„Wenn das Boot heil übersetzt, gehört dir die Klinge mit der Laterne.“','Die Überfahrt gelingt im Beispiel. Die Fährfrau hält ihr Versprechen und bietet die Klinge zur Übergabe an.','Überfahrt abschließen','02'],
 ['Der Pegelmarke folgen','Auf einer alten Karte endet eine Linie am Fährstein. Ein heller Strich passt zur Zeichnung.','Der Zugang ist offen. Im Beispiel ist der Schild herrenlos. Fundort und Herkunft bleiben bei ihm.','Nische untersuchen','04']
];
function river(){
 const [name,quote,res,act,i]=scenes[s.path],x=id(i);
 return `<div class="story"><div><small>03　 /　 VALEDORN CROWN · SZENENPROBE</small><h1>Die letzte Überfahrt</h1>
 <p>${[ 'Am Steg hängt eine gelöschte Laterne. Auf der anderen Seite des Flusses schließt bald der Markt. Welcher Spur folgst du?',quote,res][s.step]}</p>
 ${!s.step?scenes.map(([t],i)=>btn('path:'+i,t+' →')).join(''):s.step===1?btn('reveal',act+' →'):`<small>${name} · Vorschau</small>${card(x)}${btn('try:'+i,'Im Atelier vergleichen →')}`}
 ${s.step?btn('again','Andere Spur wählen'):''}</div></div><div class="quote"><h2>Was die Spur verändert</h2><p>${['Marktware, eine persönliche Zusage und ein Versteck haben unterschiedliche Voraussetzungen. Jede Spur ist hier eine eigenständige Alternative.','Ein Hinweis darf neugierig machen. Er verleiht weder Eigentum noch eine zweite Chance auf dasselbe Einzelstück.','Die Karte zeigt eine mögliche Belohnung. Es wurde nichts gekauft, übertragen oder zufällig neu gewürfelt.'][s.step]}</p></div>`;
}
const models=['Obere zwei','Herkunft','Auftrag','Paar & Verzicht'];
s.sequence=[];
s.supply=40;
function budget(){
 const row=option=>{
 const start=s.supply+(option?0:10);
 let left=start,paid=0;
 for(const i of s.sequence){const cost=facts.costs[i][option+1];if(cost>left)break;left-=cost;paid++}
 return `<div class="box"><small>${option?'Gelehrtennaht · Rabatt':'Tiefglas · Vorrat'} ${option===Number(!!s.craft)?'· gewählt':''}</small>
 <h3>${paid} von ${s.sequence.length} bezahlbar</h3><progress max="${start}" value="${left}"></progress>
 <p>${left} von ${start} MP übrig. ${paid<s.sequence.length?'Stopp vor '+facts.costs[s.sequence[paid]][0]+'.':'Alle gewählten Aktionen gedeckt.'}</p></div>`;
 };
 return `<div class="quote"><h2>Wie weit reicht die Fassung?</h2>
 <p>Plane eigene Zauber nach einer vollständigen Rast. Bezahlt wird der Reihe nach, bis die MP fehlen. P1, keine weitere Erholung.</p>
 <div class="filters">${select('supply',[40,64,100,165].map(v=>[v,v+' MP']),s.supply,'Grundvorrat')}${facts.costs.map(([n,a,b],i)=>btn('cast:'+i,n+' · '+a+' / '+b)).join('')}${btn('backCast','Einen zurück')}${btn('resetCast','Leeren')}</div>
 <p>${s.sequence.map(i=>facts.costs[i][0]).join(' → ')||'Wähle oben den ersten Zauber. Versuche fünfmal Arcane Bolt mit 40 MP oder elfmal Flame Lance mit 165 MP.'}</p><div class="pair">${row(0)+row(1)}</div></div>`;
}
function compare(){
 const x=id(s.test),e=ef(x),f=x.origin==='Einzelstück',first=x.q>=3;
 const lines=[
 [first?'Merkmal vorgesehen':'Nur Grundwerte',first?(e?e.text:'Hier bräuchte selbst eine schlichte Marktserie einen zusätzlichen Entwurf.'):'Auch ein besonderes Stück wie der Salzläufer bleibt mechanisch schlicht.'],
 [f?'Herkunft belegt':'Kein Einzelstück',f?(e?.def?e.text:'Der Entwurf braucht neue Regeln. Für den ersten Schritt bliebe das Stück schlicht.'):'Die Qualität allein gibt keine Wirkung. Ein besonderer Fund braucht eine eigene geprüfte Herkunft.'],
 ['Werkstattwahl',['staff','focus'].includes(form(x))?'Für einen neuen Fokus zwischen Tiefglas und Gelehrtennaht wählen. Bestehende Stücke bleiben fest.':'Für diese Form ist in der Probe kein Auftrag vorbereitet. Wähle Tauglas (07).'],
 ['Andere Spielweise',x.e==='C01'?'Das Paar 31 + 32 tauscht einen vorhandenen DEF-Bonus. Eine einzelne Hälfte gibt keine Aktion.':x.e==='B24'?e.text:'Versuche Splitterchor (09) oder Fährstern (31). Eine spürbare Gegenleistung ersetzt die Qualitätsgrenze.']
 ];
 const r='FEDCBAS'.indexOf(x.rank);
 return heading('04　 /　 GEDANKENVERSUCH','Was macht ein Stück besonders?','Eine Karte, vier alternative Regeln. Die Tafel vergleicht darunter immer Schwertprofile, unabhängig vom ausgewählten Typ.')+
 `<div class="filters">${select('test',items.map(i=>[i.id,i.id+' · '+i.name]),x.id,'Beispiel')}${models.map((m,i)=>btn('model:'+i,m,i===s.model)).join('')}</div>
 <div class="pair">${card(x)}<div class="box"><small>Modell ${s.model+1} · ${models[s.model]}</small><h2>${lines[s.model][0]}</h2><p>${lines[s.model][1]}</p>${s.model===2&&!['staff','focus'].includes(form(x))?btn('test:07','Tauglas prüfen →'):s.model===3?btn('test:09','Splitterchor')+btn('test:31','Fährstern'):''}
 ${s.model===2&&['staff','focus'].includes(form(x))?`${btn('craft:0','+10 MP Maximum',!s.craft)} ${btn('craft:1','−5 % Arcane',!!s.craft)}<p>${s.craft?'P1 · Arcane Bolt 10 → 10 MP, Flame Lance 16 → 15 MP.':'Nach regulärer Auffüllung 10 MP mehr verfügbar. Kein Sofortgewinn.'}</p>`:''}</div></div>
 ${s.model===2&&['staff','focus'].includes(form(x))?budget():''}
 <div class="between"><h2>Schwert · ATK nach Rang</h2><small>Marktprofil .302</small></div>
 <div class="table"><table><thead><tr><th>Rang</th>${quality.map((n,i)=>`<th>${n}<br><small>${facts.tiers[i]}</small></th>`).join('')}</tr></thead><tbody>${facts.sword.map((v,j)=>`<tr><th>${'FEDCBAS'[j]} ${j>1?'*':''}</th>${v.map((a,i)=>`<td class="${i===x.q&&r===j?'pick':''}">${a}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>* Ab D unkalibrierte Fortschreibung. E exceptional liegt mit 31 bereits über D exceptional mit 29. Markiert ist die entsprechende Rang- und Qualitätsposition als Schwert.</p>`;
}
function indexFX(){
 const list=effects.filter(e=>(!s.tier||e.id[0]===s.tier)&&(!s.family||e.theme===s.family));
 return heading('05　 /　 NACHSCHLAGEN','Die Wirkungen','Einfach bezeichnet vorhandene Effektformen. Die Einbindung als getragenes Merkmal ist in allen Fällen offen.')+
 `<div class="filters">${select('tier',[['','Alle'],...['A','B','C'].map(i=>[i,levels[i]])],s.tier,'Aufwand')+select('family',[['','Alle'],...[...new Set(effects.map(e=>e.theme))].sort().map(v=>[v,v])],s.family,'Thema')}<small>${list.length} Treffer</small></div>
 <div class="grid">${list.map(e=>`<div class="box"><small>${e.id} · ${levels[e.id[0]]} / ${e.theme}</small><h3>${e.name}</h3><p>${e.text}</p><i>${e.limit}</i><div>${items.filter(x=>x.e===e.id).map(x=>btn('show:'+x.id,x.name+' ↗')).join('')}</div></div>`).join('')||'<p>Keine passende Kombination. Wähle eine andere Stufe.</p>'}</div>`;
}
function book(){
return `<div class="reader"><aside><small>Lesebuch</small>${chapters.map(([n],i)=>btn('chapter:'+i,n,s.chapter===i)).join('')}</aside><article>${chapters[s.chapter][1]}<hr>${btn('chapter:'+((s.chapter+1)%chapters.length),'Weiter · '+chapters[(s.chapter+1)%chapters.length][0])}</article></div>`;
}
function draw(){
 const page=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'start';
 by('nav').innerHTML=Object.entries(pages).map(([k,v])=>`<a href="#${k}" ${k===page?'aria-current="page"':''}>${v}</a>`).join('');
 by('main').innerHTML=({start,kammer:gallery,atelier,wege:river,probe:compare,effekte:indexFX,buch:book})[page]();
 if(page==='kammer'){by('query').value=s.search;filter()}
}
window.onhashchange=()=>{by('detail').close();draw();window.scrollTo(0,0)};
document.oninput=ev=>{if(ev.target.dataset.k==='hp')ev.target.previousElementSibling.textContent='HP im Kampf · '+ev.target.value+' %';if(ev.target.id==='query'){s.search=ev.target.value;filter()}};
document.onchange=ev=>{
 const k=ev.target.dataset.k,v=ev.target.value;if(!k)return;
 s.notice='';
 if(k.startsWith('slot-'))s.plan[k.slice(5)]=v;
 else s[k]=['build','hp','cap','supply'].includes(k)?Number(v):v;
 if(k==='build'){s.plan=outfit(s.build);s.base={...s.plan};if(s.build===0)s.plan.weapon='28'}
 draw();document.querySelector('[data-k="'+k+'"]')?.focus({preventScroll:true});
};
document.onclick=ev=>{
 const a=ev.target.closest('[data-a]')?.dataset.a;
 if(!a)return;
 const [cmd,v]=a.split(':');s.notice='';
 if(cmd==='close')return by('detail').close();
 if(cmd==='show')return show(v);
 if(cmd==='try'||cmd==='test'){
 by('detail').close();
 if(cmd==='try'){s.plan[id(v).slot]=v;s.notice=id(v).name+' im Plan · '+id(v).note; location.hash='atelier'}
 else{s.test=v;location.hash='probe'}
 window.scrollTo(0,0);
 }
 if(cmd==='save'){s.base={...s.plan};s.notice='Vergleich für diese Sitzung aktualisiert.'}
 if(cmd==='undo'){s.plan={...s.base};s.notice='Plan zurückgesetzt.'}
 if(cmd==='contact')s.close=!s.close;
 if(cmd==='clear')Object.assign(s,{rank:'',q:'',group:'',place:'',search:'',origin:''});
 if(cmd==='path'){s.path=+v;s.step=1}
 if(cmd==='again')s.step=0;
 if(cmd==='reveal')s.step=2;
 if(['chapter','model','craft'].includes(cmd))s[cmd]=+v;


 if(cmd==='chapter')window.scrollTo(0,0);
 if(cmd==='cast')s.sequence.push(+v);
 if(cmd==='resetCast')s.sequence=[];
 if(cmd==='backCast')s.sequence.pop();
 draw();
 document.querySelector('[data-a="'+a+'"]')?.focus({preventScroll:true});
};
draw();
