// Isoliertes Experiment. ST behält Chat, Composer, Generate, Save und Revision.
globalThis.mountFrame = async function (image) {
  const {E,V}=await AverethEngine.boot(), ctx=()=>SillyTavern.getContext(), c=ctx();
  const root=document.createElement('aside');
  root.id='av-lab';
  root.innerHTML=`<header><b>AVERETH</b><output></output><button id="leaveLab">Zurück zu ST</button></header>
    <main><strong></strong><div data-book hidden></div><div data-cast></div></main>
    <footer></footer><nav><button id="sheetLab">Charakter</button><button id="bagLab">Inventar</button>
    <button id="lanceLab">Flame Lance</button><button id="againLab">Neu erzählen</button> <small>Mock · Ersatzkulisse</small></nav>`;
  const q=s=>root.querySelector(s), find=s=>document.querySelector(s);
  document.body.append(root);document.body.classList.add('av-lab');
  q('main').style.backgroundImage='url('+image+')';
  let dirty=true, locked=false, last='', view, key='', book='', active=true;
  const trace=[], events=c.eventTypes||c.event_types, listeners=[];
  const log=(name)=>trace.push({ms:Math.round(performance.now()),name,n:ctx().chat.length});
  for(const name of ['MESSAGE_SENT','MESSAGE_RECEIVED','MESSAGE_SWIPED','MESSAGE_EDITED','MESSAGE_UPDATED','MESSAGE_DELETED','CHAT_CHANGED','GENERATION_STARTED','GENERATION_ENDED','GENERATION_STOPPED']){
    if(!events[name]) continue;
    const fn=()=>{dirty=true;log(name)};
    c.eventSource.on(events[name],fn);listeners.push([events[name],fn]);
  }
  function showBook(){
    const el=q('[data-book]');el.hidden=!book;
    el.textContent=book==='sheet'?Stage.status(view).join('   ·   ')+'   ·   '+view.sheet.rows.map(r=>r.label+' '+r.value).join(' / '):
      book==='bag'?view.inventory.groups.map(g=>g.label+' · '+g.items.map(i=>i.name).join(', ')).join(' — '):'';
  }
  function refresh(){
    const chat=ctx().chat, m=chat.at(-1), x=m?.extra?.avereth?.extraction?.status;
    const user=chat.findLast(a=>a.is_user), booked=E.rec(user)?.events?.length||0;
    const generating=getComputedStyle(find('#mes_stop')).display!=='none';
    const phase=x==='pending'?'Weltabgleich':generating?booked?'Gebucht · Erzählung':'Eingabe':x==='failed'?'Abgleich fehlgeschlagen':'Bereit';
    if(phase!==last){last=phase;log(phase);q('output').textContent=phase;}
    if(generating||x==='pending') locked=true;
    else locked=false;
    const next=[ctx().chatId,chat.length,m?.swipe_id,booked,x,E.rec(m)?.events?.length].join('/');
    if(!dirty && key===next) return;
    key=next;dirty=false;
    const t=performance.now(), state=E.foldChat(chat).state;
    if(!state.entities?.pc?.sheet || !state.scene?.at)return;
    view=V.situation(chat,chat.length,state);
    q('strong').textContent=[view.status.place,view.status.clock].join('   ·   ');
    q('main').dataset.plate=Stage.plate(view);
    q('footer').textContent=Stage.status(view).join('   ·   ');
    q('[data-cast]').replaceChildren(...Stage.cast(view).map(f=>{
      const el=document.createElement('section'), label=document.createElement('small');
      el.innerHTML=AvFig.figureFor(f); label.textContent=[f.label,Stage.distance(f)].filter(Boolean).join(' · ');
      el.append(label);return el;
    }));
    q('#lanceLab').disabled=!find('[data-avereth-select-skill="mage.flame_lance"]:not([disabled])');
    showBook();
    trace.push({name:'render',ms:Math.round(t),cost:Math.round(performance.now()-t),n:chat.length,booked,x});
  }
  // Keine eigene Generierung. Schützen auch synchrones Doppelklicken bis ST die Sperre meldet.
  const gate=e=>{
    const enter=e.type==='keydown' && e.key==='Enter' && !e.shiftKey && e.target.id==='send_textarea';
    if(!enter && !(e.type==='click' && e.target.closest('#send_but,#option_regenerate,.swipe_right'))) return;
    if(locked || ctx().chat.at(-1)?.extra?.avereth?.extraction?.status==='pending'){
      e.preventDefault();e.stopImmediatePropagation();log('gesperrt');return;
    }
    if(!enter){locked=true;}
  };
  document.addEventListener('keydown',gate,true);document.addEventListener('click',gate,true);
  q('#sheetLab').onclick=()=>{book=book==='sheet'?'':'sheet';showBook()};
  q('#bagLab').onclick=()=>{book=book==='bag'?'':'bag';showBook()};
  q('#lanceLab').onclick=()=>{if(!locked)find('[data-avereth-select-skill="mage.flame_lance"]:not([disabled])')?.click()};
  q('#againLab').onclick=()=>find('#option_regenerate').click();
  const timer=setInterval(refresh,80);
  function close(){
    active=false;clearInterval(timer);
    for(const [k,f] of listeners)c.eventSource.removeListener(k,f);
    document.removeEventListener('keydown',gate,true);document.removeEventListener('click',gate,true);
    root.remove();document.body.classList.remove('av-lab');
  }
  q('#leaveLab').onclick=close;refresh();
  return {trace,close,get view(){return view},get locked(){return locked},get active(){return active}};
};
