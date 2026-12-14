(function(){
  const {$,$$}=AV;
  AV.route=()=>{
    try { history.replaceState(null,'','?szene='+AV.scene.key+'&design='+AV.settings.layout); }
    catch { /* lokal ohne History-API */ }
  };
  $$('[data-skin]').forEach(b=>b.onclick=()=>{
    AV.settings.layout=b.dataset.skin;
    AV.applySettings();AV.route();AV.render();
  });
  AV.lineReview=()=>{
    // Kein erfundener Zwischenzug. Ein einziges archiviertes Start-Ereignis.
    const {V,E}=AV.boot, a=AV.chats.party;
    const enc=E.rec(a[31]).events.find(e=>e.t==='encounter.started').d.encounter;
    const before=E.foldChat(a,31).state;
    const known=Stage.cast(V.situation(a,31,before));
    const lineup=known.filter(f=>Number.isInteger(enc.line.x[f.id]));
    const el=AV.h('<div><div class="pane review"><h2>Vor dem ersten Schlag</h2><p>Fixture s09 · Rückblick auf den Kampfbeginn in Nachricht 31. Die echten Felder der damaligen Partylinie stehen unten. Die Plätze auf der Bühne dienen nur der Gestaltung.</p><div class="ranks"></div><div class="line"></div><p>Die Begegnung endete im selben Zug. Diese Ansicht ist eine Momentaufnahme.</p><button class="btn">Zurück</button></div></div>');
    $('.ranks',el).innerHTML=lineup.map(f=>'<div>'+AvFig.figureFor(f)+'<br>'+AV.esc(f.label)+'</div>').join('');
    for(let i=enc.line.lo;i<=enc.line.hi;i++){
      const box=document.createElement('div');
      box.textContent=i+' · '+lineup.filter(f=>enc.line.x[f.id]===i).map(f=>f.label).join(', ');
      $('.line',el).append(box);
    }
    $('button',el).onclick=AV.closeOverlay;AV.overlay(el);
  };
  const render=AV.render;
  AV.render=()=>{
    const read=$('#narr'),scroll=read.scrollTop, same=read.turn===AV.last;
    render();
    read.turn=AV.last;read.scrollTop=same?scroll:0;
    for(const b of $$('[data-skin]'))b.setAttribute('aria-pressed',String(b.dataset.skin===AV.settings.layout));
    if(AV.settings.anim==='sofort') $('#fx').replaceChildren();
    if(AV.settings.anim!=='voll') $$('svg animate,svg animateTransform').forEach(el=>el.remove());
    if(document.body.dataset.fig==='sprite') drawSprites();
    $('#figures .pc').onclick=()=>AV.openBook('charakter');
    // Lange Legenden und Positionsangaben bleiben im Seitenbereich lesbar.
    $$('#figures .fig').forEach(b=>{if(!b.title)b.title=b.innerText});
    const old=$('#backdrop').dataset.place;
    const here=AV.view.atlas.here;
    if(AV.settings.anim!=='voll' || AV.settings.bg==='aus'){
      for(const a of $('#backdrop').getAnimations()) a.cancel();
    }else if(old && old!==here) $('#backdrop').animate([{opacity:.3},{opacity:1}],400);
    $('#backdrop').dataset.place=here;
  };
  window.addEventListener('resize',()=>{ if(AV.view)AV.render() });
  document.addEventListener('click',e=>{
    if(!e.target.closest('.settings,#btn-settings')) $('.settings').classList.add('hidden');
    if(!e.target.closest('.scenepick,#btn-scenes')) $('.scenepick').classList.add('hidden');
  });
  // Eigene kleine Paletten-Sprites. Formen folgen ausschließlich den Spielerlabels.
  const sprites={
    mage:[
      '.......XX......','......XooX...g.','.....XbboX..gyg','....XblbboX..g.','....XbXXXX..ggg','...XboXyyX...w.',
      '...XbbXXXoX..w.','..XblgggbboX.w.','..XblbgwXboXgw.','.XbbXbgwXbbXfw.','.XboXwwwwXoX.w.','XbboXbgwbXoX.w.',
      'XbloXbgwbbXoXw.','XbooXbgwbbbXXw.','XooXgbgbggbgXw.','XX.XggggggggXw.','...XwwXXwwX..w.','..XXXXX.XXXX.w.'],
    person:[
      '.....wwwww.....','....wggwwww....','....wfffgww....','....wXffXww....','....wfffsww....','...wwsffwww....',
      '...XggssggX....','..XrrgffgrrX...','..XrrXggXrrX...','..XrrXggXrrX...','..XffwwwwffX...','...XXgyygXX....',
      '...XrgyygrX....','...XrgyygrX....','..XrrgyygrrX...','..Xrrrgg rrrX...','..XXXXXXXXXX...','...XwwXXwwX....'],
    goblin:[
      '....XXXXX......','...XhhhhhX.....','...XhhhhhX..XX.','...XvhvhvXXXhX.','..XvXXvhXXhhX..','..XvggvvggvX...',
      '...XvvvhvvX....','....XggggX.....','..XwwXvvXwwX...','.XvhwwwwwwvhX..','XvvXwwrgwwXvhX.','XhhXwwwwwwXvvX.',
      '.XX.XvvvvX.XX..','...XwwXXwwX....','..XvvX..XvvX...','.XXXXX..XXXXX..'],
    beast:['..XX....XX......','.XooX..XooX.....','.XggoXXoooX.....','.XoXoXoXooXXXX..','XoogoogooooggoXX','XXoooXXXoogoogoX','.XgggXoXoogoogoX','..XXXooXoooooXX.','....XoX.XXXXoX..','....XoX....XoX..','...XXX....XXX...'],
    warden:['...X..g..X...','...XgXgXgX...','...XgggggX...','...XlllbbX...','...XoXXooX...','...XoyyyoX...','...XllblbX...','.XggglllgggX.','XllbbgggbbllX','XbbooXgXoobbX','XXoXblglbXoXX','XblXblglbXlbX','XblXgggggXlbX','XooXrgggrXooX','.XXrrglgrrXX.','.XrrXglgXrrX.','.XroXlXlXorX.','.XoXblXlbXoX.','.XXXboXobXXX.','..XXX...XXX..']
  };
  const colors={X:'#110f1b',w:'#6f412d',s:'#cf774d',f:'#ffbc78',l:'#a5e5ce',b:'#31758a',o:'#20374f',g:'#fbb751',y:'#fff1ad',r:'#993936',v:'#728736',h:'#b1c450'};
  function pixels(key){
    const rows=sprites[key], paths={};
    rows.forEach((line,y)=>[...line].forEach((c,x)=>{if(colors[c])paths[c]=(paths[c]||'')+'M'+x+' '+y+'h1v1h-1z'}));
    return '<svg viewBox="0 0 16 '+rows.length+'" shape-rendering="crispEdges">'+Object.entries(paths).map(([k,d])=>'<path fill="'+colors[k]+'" d="'+d+'"/>').join('')+'</svg>';
  }
  function drawSprites(){
    for(const b of $$('#figures .fig,.hero .medal')){
      const t=b.querySelector('.plate')?.textContent||'';
      const key=b.matches('.pc,.medal')?'mage':/goblin/i.test(t)?'goblin':/warden|skeleton|gravekeeper/i.test(t)?'warden':/wolves|wolf|boar/i.test(t)?'beast':'person';
      b.querySelector('svg')?.replaceWith(AV.h(pixels(key)));
    }
  }

  // Nicht blockierend. Ein neuer Zug ersetzt die Spuren des vorigen.
  AV.capture=()=>{
    const r=$('#stage').getBoundingClientRect();
    return Object.fromEntries($$('#figures .fig').map(el=>{
      const b=el.getBoundingClientRect();
      return [el.dataset.cf||el.dataset.fig||'pc',{x:b.x-r.x+b.width/2,y:b.y-r.y+b.height/2}];
    }));
  };
  const add=(name,at,text,frames,duration,delay=0)=>{
    if(!at || AV.settings.anim==='sofort')return;
    const n=document.createElement('span');n.className='effect '+name;
    n.style.left=at.x+'px';n.style.top=at.y+'px';n.textContent=text;
    $('#fx').append(n);
    const a=n.animate(frames,{duration,delay,fill:'both',easing:'ease-out'});a.onfinish=()=>n.remove();
  };
  const popup=(pos,t,cls,delay=0)=>add('points '+cls,pos,t,[{opacity:0,translate:'-50% 0'},{opacity:1,offset:.12},{opacity:1,offset:.7},{opacity:0,translate:'-50% -64px'}],740,delay);
  AV.heal=amount=>popup(AV.capture().pc,'+'+amount+' HP','plus');
  AV.effects=(o,positions=AV.capture())=>{
    if(!o || AV.settings.anim==='sofort')return;
    const full=AV.settings.anim==='voll';
    $('#fx').replaceChildren();
    let tick=0;
    for(const r of o.records){
      const a=positions[r.actor];
      if(!a)continue;
      if(['move','sprint','sidestep'].includes(r.kind)){
        if(full && ['move','sprint'].includes(r.kind)) add('steps',a,'◇ ◇ ◇',
          [{translate:'-50% 30px',opacity:0},{opacity:1,offset:.3},{translate:'-50% 5px',opacity:0}],450,tick);
        if(full)popup(a,{move:'Schritt',sprint:'Sprint',sidestep:'Ausweichen'}[r.kind],'move',tick);
        tick+=70;
      }
      for(const hit of r.strikes){
        const b=positions[hit.target];if(!b)continue;
        if(full && r.kind==='attack' && r.actor==='pc' && r.skill==='mage.flame_lance'){
          const angle=Math.atan2(b.y-a.y,b.x-a.x)+'rad';
          add('lance',a,'',[{translate:'0 0',rotate:angle,scale:'.1'},{scale:'1',offset:.4},{translate:(b.x-a.x)+'px '+(b.y-a.y)+'px',rotate:angle}],330,tick);
        }
        const start=tick+(full?330:0);
        if(full && !hit.miss)add('burst '+(r.area_band?'arcane':''),b,'',[{scale:0},{scale:1,opacity:1,offset:.6},{scale:1.55,opacity:0}],320,start);
        popup(b,hit.miss?'Verfehlt':'−'+hit.final,hit.target==='pc'?'hurt':'',start);
        tick+=95;
      }
    }
  };

  // Zwei unabhängige Kanäle. Lokale Dateien haben Vorrang. Bei leerem Bestand
  // spielen eine leise synthetische Harfenfigur und gefiltertes Rauschen.
  const media=AV.media;
  function synth(ch,category){
    const ac=media.context, len=ac.sampleRate*8, buffer=ac.createBuffer(1,len,ac.sampleRate), data=buffer.getChannelData(0);
    const base=category==='combat'?110:category==='dungeon'?130.81:146.83;
    const tones=[1,1.5,2,2.4,1.5,2,1.2,1.5];let z=0;
    for(let i=0;i<len;i++){
      const t=i/ac.sampleRate, f=t%1, p=Math.PI*2*base*tones[Math.floor(t)]*f;
      z=.976*z+.024*(Math.random()*2-1);
      data[i]=ch==='music'?(.22*Math.sin(p)+.08*Math.sin(2*p)+.04*Math.sin(3*p))*Math.min(1,f*100)*Math.exp(-5*f):z*(.6-.28*Math.cos(t*Math.PI/2));
    }
    const node=ac.createBufferSource();node.buffer=buffer;node.loop=true;
    const gain=ac.createGain();gain.gain.value=.18;node.connect(gain);gain.connect(ac.destination);node.start();
    return {pause:()=>node.stop()};
  }
  AV.playAudio=()=>{
    $('#tone').textContent=media.on?'♪ Ton an':'♪ Ton aus';
    if(media.on){media.context ||= new AudioContext();media.context.resume()}
    if(!AV.view)return;
    const pick=AV.boot.E.audioChoice(AV.view.atmosphere,{music:[...media.music.keys()],ambient:[...media.ambient.keys()]});
    for(const ch of ['music','ambient']){
      const k=ch+'Player', f=pick[ch], file=f.track && AV.boot.E.trackFile(f.track,[...media[ch].keys()]);
      const url=file && media[ch].get(file), key=media.on?(url||(!media[ch].size?'Demo '+(f.cat||ch):null)):null;
      if(key===media[k]?.key)continue;
      media[k]?.audio.pause();media[k]=null;
      if(!key)continue;
      const audio=url?new Audio(url):synth(ch,f.cat);
      if(url){audio.loop=true;audio.volume=.3;audio.play().catch(()=>AV.toast('Datei nicht abspielbar.','warn'))}
      media[k]={key,audio};
    }
  };
  $('#tone').onclick=()=>{media.on=!media.on;AV.playAudio()};
})();
