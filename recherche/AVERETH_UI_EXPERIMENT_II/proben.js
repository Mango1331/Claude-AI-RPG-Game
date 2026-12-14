'use strict';
const cues = {
  "M19-flash": {
    "move": 1575,
    "spell": 3671,
    "hit": 4131,
    "fall": 4771,
    "reward": 8708
  },
  "M19-clear": {
    "move": 1558,
    "spell": 3868,
    "hit": 4324,
    "fall": 4968,
    "reward": 8957
  },
  "M19-actor": {
    "move": 1677,
    "spell": 3733,
    "hit": 4197,
    "fall": 4816,
    "reward": 8785
  },
  "M33-flash": {
    "move": 1661,
    "counter": 2863,
    "spell": 4979,
    "hit": 5456,
    "fall": 6022
  },
  "M33-clear": {
    "move": 1677,
    "counter": 2930,
    "spell": 4962,
    "hit": 5425,
    "fall": 6129
  },
  "M33-actor": {
    "move": 1757,
    "counter": 2924,
    "spell": 5140,
    "hit": 5600,
    "fall": 6339
  },
  "M35-clear": {
    "spell": 1285,
    "hit": 1745,
    "fall": 2538,
    "counter": 4170
  },
  "M35-actor": {
    "spell": 1168,
    "hit": 1621,
    "fall": 2275,
    "counter": 3951
  },
  "M37-actor": {
    "spell": 1171,
    "hit": 1625,
    "fall": 2293,
    "reward": 6212
  },
  "M55-actor": {
    "move": 1582,
    "spell": 3666,
    "hit": 4129,
    "counter": 6528
  },
  "M57-actor": {
    "spell": 1075,
    "hit": 1522,
    "fall": 2166,
    "reward": 6127
  },
  "M61-actor": {
    "reward": 1757
  }
};
const styles = {flash:'A · Spektakel', clear:'B · Klar', actor:'C · Figuren'};
const cuts = {move:'Anlauf',spell:'Zauber',hit:'Treffer',fall:'Fall',counter:'Gegenschlag',reward:'Ertrag'};
const modeNotes = {
  actor:'C führt die Magie von der Stabspitze zum Ziel. Lauf, Rückstoß und Sturz haben eigene Gelenkbewegungen.',
  clear:'B dämpft das Licht und zeigt oben die Reihenfolge der Beteiligten. Die gemalten Körper bewegen sich als Ganzes.',
  flash:'A legt Lichtschweif, Glut und Partikel über das Bild. Bei mehreren Gegnern verdeckt das Leuchten kurz die Körper.'
};
function film(id,title,description,mark,sub) {
  const versions = Object.keys(styles).filter(k=>cues[id+'-'+k]);
  return {id,title,description,versions,sub,poster:'bilder/'+id+'-actor-'+mark+'.jpg',mark};
}
function still(id,title,description,sub) {
  return {id,title,description,sub,poster:'bilder/'+id+(id==='figuren'?'.png':'.jpg')};
}
const sections = [
 {name:'Kampf',heading:'Szenen aus User32',note:'SillyTavern 1.19.1 · Historische Buchungen, einmal auf der Bühne abgespielt. Das Spielbild im Film dient der Ansicht. Die Knöpfe im Film sind Teil der Aufnahme.',items:[
  film('M19','Der Wolf auf der Weide','Der Wolf sprintet von +2 über +1 auf 0. Alaric setzt 16 MP für Flame Lance ein. Der Treffer verursacht 39 Schaden bei 23 verbliebenen HP. Nach dem Sturz erscheinen 90 XP, Fell und zwei Fänge.','spell','Flame Lance'),
  film('M33','Die erste Welle','C erreicht Alaric zuerst. Auf SHORT trifft Arcane Wave nur A und B, beide für 30 Schaden. A bleiben 6 HP, B fällt. C steht außerhalb des Wirkungsbands. Alaric verliert in diesem Zug insgesamt 37 HP.','hit','Arcane Wave · Short'),
  film('M35','Im Nahkampf','Jetzt trifft die Welle auf ENGAGED. A verliert seine letzten 6 HP, C fällt von 48 auf 19 HP. B ist bereits ausgeschieden. C trifft Alaric für 15.','hit','Arcane Wave · Engaged'),
  film('M37','Zwei Stufen auf einmal','Flame Lance besiegt C. 630 XP bringen Alaric von Stufe 2 über 3 auf 4. Zehn Punkte stehen zur Verteilung bereit.','reward','Kampfabschluss'),
  film('M55','Der Gallery Warden','Der Wächter rückt von +3 auf +1 vor. Die Lanze halbiert seine 116 HP. Er überwindet den letzten Abstand und trifft Alaric für 25. Dem Magier bleiben 54 HP.','counter','Gegenangriff'),
  film('M57','Der feine Stab','Der zweite Treffer besiegt den Wächter. Die abgeschlossene Ebene bringt 945 XP und zwei Stufen. Links steht der angelegte Stab mit MATK +10. Die neue Beute hat MATK +14 und einen Richtwert von 140 Gold.','reward','Besondere Beute'),
  film('M61','Zurück in der Halle','Die Abgabe bringt 160 Gold, 1.125 XP und zwei weitere Stufen. Mit den zehn übrigen Punkten aus M57 sind jetzt 20 frei.','reward','Auftragsabgabe'),
  {id:'figuren',sub:'Studie',title:'Fünf Bewegungsabläufe',description:'Magier, Ritter, Skelett, Wächter und Wolf zeigen Bereitschaft, Sprint, Angriff, Rückstoß und Sturz nebeneinander. Die Bewegungen laufen auf der Stelle. Diese getrennte Chromium-Studie verwendet das Zeichenmodul ohne Kampf oder ST.',poster:'bilder/figuren.png',study:true}
 ]},
 {name:'Atlas',heading:'Karten und Wege',note:'Illustrationen und Abstände sind schematisch. Der Klick auf ein Bild öffnet die vollständige Aufnahme in einem neuen Tab.',items:[
  still('r2-world','Die bekannte Welt','Jedes bekannte Reich hat ein eigenes Erkennungszeichen. Die grüne Markierung weist auf den eigenen Standort, die goldene auf einen Auftrag.','Welt'),
  still('r2-land','Valedorn Crown','Drei Landschaftsstile mit denselben Ankern. Im Gemälde sind Siedlungen, Fluss und Berge am deutlichsten zu erkennen.','Reich · Gemälde'),
  still('r2-ink','Valedorn Crown','Die Tuschezeichnung nimmt Landschaftsdetails zurück und hebt die Schilder auf hellem Papier hervor.','Reich · Kupferstich'),
  still('r2-sky','Valedorn Crown','Das dunkle Blatt lässt Standort und Auftrag hervortreten. Die Kompassrose ist eine Orientierungshilfe ohne Reiseangaben.','Reich · Sterne'),
  still('r2-region','Das Umland','Der Standort liegt auf der Weide. Der Ausschnitt führt zu bekannten Zielen, zur Stadt und zur Gildenhalle.','Region'),
  still('r2-target','Alderwatch','Die Markierung öffnet die Gildenhalle in der Stadt. Erst der Reiseknopf setzt das Ziel in den Eingabeentwurf.','Stadt · Gilde'),
  still('r2-returns','Rückweg nach der Jagd','Die erfüllte Bedingung ändert den Schnellzugriff zur Abgabe.','Auftragsziel'),
  still('r2-vault','Old Crown Catacombs','Tor und vier Räume mit vier bekannten Verbindungen. Der echte Rückweg ist hervorgehoben.','Dungeon · vor Ort'),
  still('r2-archive','Eine frühere Erkundung','Vom Laden aus ist die bekannte Ebene einsehbar. Es gibt hier weder einen Standort in der Gruft noch Schritte zwischen den Räumen.','Dungeon · Archiv'),
  still('r2-trader','Beim Händler','Der Laden ist direkt der Stadt zugeordnet. Die vorige Station hilft, den tatsächlichen Weg über das Marktviertel wiederzufinden.','Unterort'),
  still('r2-market','Zurück am Markt','Ein Klick auf die vorherige Station zeigt das Viertel im Atlas. Der Spieler bleibt bis zu einer gebuchten Reise im Laden.','Vorherige Station'),
  still('r2-compact','Das kleine Fenster','Die Bücher dürfen intern scrollen, damit die Wege und die Ortsauswahl erreichbar bleiben.','760 × 740')
 ]},
 {name:'Spielwelt',heading:'Figuren und Bedienung',note:'Aufnahmen aus isolierten ST-Sitzungen mit historischen Spielständen und lokalen Testantworten. Ein Klick öffnet das Bild in Originalgröße.',items:[
  still('clerk','Am Gildenschalter','Ein Klick auf die Gildenkraft öffnet die Handlungen der Szene. Registrieren kostet sofort 20 Gold.','Gespräch'),
  still('guild-arrival','Vier Aushänge','Bei der Ankunft wurde das Testbrett erzeugt und nach bestätigtem Ortswechsel offengelegt.','Gildenbrett'),
  still('guild-notices','Die Auswahl am Brett','Bei einem älteren Stand kann „Brett lesen“ die verfügbaren Aufträge und das zugehörige Ortswissen offenlegen.','Aushänge'),
  still('pasture','Schäfer und Hütehund','Der Hund trägt ein eigenes Motiv. Der Verlauf lässt offen, wie gut beide von der Anhöhe aus die Senke sehen.','Figuren'),
  still('gate','Vor dem Tor','„Eintreten“ verwendet den bekannten Zugang der Engine. Die Reise bleibt bis zum Senden ein Entwurf.','Zugang'),
  still('passage','Die nächste Kammer','Weitergehen und Rückweg erscheinen passend zur erreichten Kammer.','Dungeon'),
  still('warden','Im Visier des Wächters','Das gemalte Motiv orientiert sich am sichtbaren schwer gerüsteten Skelett. Im Kampf übernimmt die animierte Figur.','Wiedererkennung'),
  still('r2-warden-busy','Während des Abgleichs','VIT +1 und INT +2 sind bereits geplant. Die Prüfung wartet auf den Abschluss des Weltabgleichs.','Vorschau'),
  still('r2-warden-ready','Nach der Antwort','Die Vorschau bleibt beim Wechsel der Revision erhalten. Erst der Spieler prüft und bestätigt.','Freigabe'),
  still('r2-warden-narrow','Punkte im kleinen Fenster','Sieben von zehn Punkten bleiben nach der Vorschau übrig. Die maximalen HP würden auf 115, die maximalen MP auf 164 steigen.','760 × 740'),
  still('r2-warden-confirm','Vor dem Buchen','Die letzte Rückfrage verwendet den aktuellen Stand. Bei einer neuen Revision verfällt diese Rückfrage.','Bestätigung'),
  still('r2-warden-assigned','Nach der Verteilung','Ein Doppelklick ergab genau einen Befehl für beide Attribute. Die aktuellen HP, MP und STA bleiben erhalten.','Einmalige Buchung'),
  still('M61-preview','Zwanzig Punkte','Die historische Abgabe öffnet die Vorschau. Ein Punkt Stärke ist hier nur vorgemerkt.','Auftragsabgabe'),
  still('market','Beim Händler','Das aktive Angebot führt zum bestehenden Handelsfenster. Eine geänderte Kondition verlangt eine neue Auswahl.','Handel'),
  still('g20-small','Kampf in der Gruppe','Die ältere Gruppenprobe zeigt die Wahl von Band und Anker sowie den noch ungesendeten Entwurf.','G20 · 980 × 770')
 ]}
];
const q = s=>document.querySelector(s);
const el = (tag,text)=>{const a=document.createElement(tag); if(text)a.textContent=text; return a};
const button = (parent,text,action)=>{
  const b=el('button',text);
  b.type='button';
  b.addEventListener('click',action);
  q(parent).append(b);
  return b;
};
const select = (parent,i)=>[...q(parent).children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
const link = (text,url)=>{
  const a=el('a',text); a.href=url; a.target='_blank'; a.rel='noopener'; return a;
};
const remember = [0,0,0];
let current=0, style='actor', shown, activeCue;
q('#dismiss').onclick=()=>q('#compare').close();
function cueName(item,key){
  return item.id==='M33' && key==='counter'?'Erster Angriff':cuts[key];
}
function compare(item,video){
  video.pause();
  const events=Object.keys(cues[item.id+'-actor']);
  q('#compareTitle').textContent=item.id+' · '+item.title;
  q('#phases').replaceChildren();
  const show=event=>{
    select('#phases',events.indexOf(event));
    q('#strip').replaceChildren();
    for(const mode of item.versions){
      const pic='bilder/'+item.id+'-'+mode+'-'+event+'.jpg';
      const frame=el('figure'),a=link('',pic),img=el('img');
      img.alt=styles[mode]+' · '+cueName(item,event);img.src=pic;
      a.append(img);frame.append(el('figcaption',styles[mode]),a);
      q('#strip').append(frame);
    }
  };
  for(const name of events)button('#phases',cueName(item,name),()=>show(name));
  show(activeCue||item.mark);
  q('#compare').showModal();
  q('#compare').scrollTop=0;
}
function timeline(item,mode) {
  const holder=q('#screen'), marks=q('#marks'), tools=q('#tools');
  const swapping=item===shown, old=q('video');
  const playing=swapping && old && !old.paused && !old.ended;
  const fraction=swapping && old && !old.ended && old.duration ? old.currentTime/old.duration : 0;
  if(old)old.pause();
  marks.replaceChildren();
  holder.replaceChildren();
  if(!swapping){tools.replaceChildren();activeCue=null}
  shown=item;
  q('h1').textContent=item.title;
  q('#kicker').textContent=item.id.startsWith('M') && current===0 ? item.id+'   /   '+item.sub : item.sub;
  q('#description').textContent=item.description;
  q('#notes').textContent=sections[current].note;
  if(!item.versions && !item.study){
    const a=link('',item.poster),img=el('img');img.src=item.poster;img.alt=item.title;
    a.append(img);holder.append(a);marks.append(link('Original öffnen ↗',item.poster));
    return;
  }
  const key=item.study?'figuren':item.id+'-'+mode;
  const src='filme/'+key+'.mp4';
  if(item.versions && item.versions.length>1){
    if(!swapping)item.versions.forEach(k=>button('#tools',styles[k],()=>{style=k;timeline(item,k)}));
    select('#tools',item.versions.indexOf(mode));
    q('#notes').textContent=modeNotes[mode]+' Ein Wechsel der Variante hält die ungefähre Filmposition. Die Sprungmarken halten das Video an.';
  } else if(!item.study) q('#kicker').textContent+='   /   '+(item.id==='M61'?'Gilde':styles[mode]);
  else q('#notes').textContent='Bewegungsstudie · 6,17 Sekunden · 24 Bilder pro Sekunde';
  const video=el('video');
  video.controls=true;video.playsInline=true;video.muted=true;video.preload='metadata';
  video.setAttribute('aria-label',item.title+(item.study?'':' · '+styles[mode]));
  video.poster=item.study?item.poster:'bilder/'+key+'-'+item.mark+'.jpg';
  video.onloadedmetadata=()=>{
    if(q('video')!==video)return;
    if(swapping && (fraction||activeCue)){
      video.currentTime=activeCue?cues[key][activeCue]/1000:fraction*video.duration;
      video.playbackRate=old.playbackRate;
    }
    if(playing)video.play().catch(()=>{});
  };
  video.onplay=()=>{if(q('video')===video)activeCue=null};
  video.onseeking=()=>{if(activeCue && q('video')===video && Math.abs(video.currentTime-cues[key][activeCue]/1000)>.12)activeCue=null};
  holder.append(video);video.src=src;
  if(!item.study){
    const label=el('span','Gehe zu');label.className='cue';marks.append(label);
    for(const [event,time] of Object.entries(cues[key])){
      const b=button('#marks',cueName(item,event),()=>{
        video.pause();activeCue=event;video.currentTime=time/1000;
      });
      b.title=(time/1000).toFixed(2).replace('.',',')+' s';
    }
  } else marks.append(link('Bewegungsbogen ↗',item.poster));
  if(item.versions?.length>1)button('#marks','Bilder vergleichen',()=>compare(item,video)).className='compare';
  marks.append(link('MP4 öffnen ↗',src));
}
function choose(index){
  remember[current]=index;
  select('#list',index);
  const item=sections[current].items[index];
  timeline(item,item.versions?.includes(style)?style:'actor');
}
function openSection(index){
  current=index;
  select('#categories',current);
  const section=sections[index];
  q('#chapter').textContent=section.heading;
  q('#list').replaceChildren();
  section.items.forEach((item,i)=>{
    const b=button('#list','',()=>{
      choose(i);
      if(matchMedia('(max-width:950px)').matches)q('.row').scrollIntoView();
    });
    const text=el('span'),cover=el('img'),t=el('span',item.title);
    t.className='name';cover.alt='';cover.src=item.poster;
    text.append(el('small',index===0 && !item.study?item.id+' · '+item.sub:item.sub),t);
    b.append(cover,text);
  });
  choose(remember[current]);
  const list=q('#list'),entry=list.children[remember[current]];
  list.scrollTop=entry.offsetTop-list.firstElementChild.offsetTop;
}
sections.forEach((s,i)=>button('#categories',s.name,()=>openSection(i)));
openSection(0);
