// Kleine gemeinsame Schicht für Rahmen und Labor. Nur Werte aus der Spielersicht.
globalThis.Stage = {
  plate(v) {
    const s=v.atmosphere || {};
    if (/burrow|cave/i.test(v.status?.place) || s.dungeon || v.dungeon?.nodes) return 'crypt';
    if (s.fn==='guild_hall' || s.frame==='inside') return 'hall';
    return s.frame==='wild' || s.frame==='road' ? 'ford' : 'town';
  },
  cast(v) {
    return [{id:'pc',label:v.status.name},...(v.combat?.figures||v.people||[]).filter(f=>!f.dead && !f.out)];
  },
  // Separat vom Bühnenplatz. Nur echte Engine-Bänder werden beschriftet.
  distance(f) {
    return ({ENGAGED:'Kontakt',SHORT:'Nah',MEDIUM:'Mittel',LONG:'Weit'})[f.band] || '';
  },
  status(v) {
    const s=v.status;
    return [s.name+' · '+s.cls+' · '+s.level, ...['hp','mp','sta'].map(k=>k.toUpperCase()+'  '+s[k].v+' / '+s[k].max), s.coin];
  }
};

// Reihen sind ausschließlich Grafik. Reichweite und Vorschau kommen aus der Engine.
Stage.places = function(figures){
  const pos={};
  for(const team of [true,false]){
    const list=figures.filter(f=>!!(f.party||f.side==='ally')===team);
    const rows=Math.ceil(list.length/4)||1;
    list.forEach((f,i)=>{
      const row=Math.floor(i/4), count=Math.min(4,list.length-row*4);
      pos[f.id]=team ? {x:12+18*(i%2),y:43+row*18,ds:.75,back:true}
        : {x:32+(i%4+.5)*64/count,y:16+row*(33/rows+8),ds:row?.74:1,back:row>0};
    });
  }
  return pos;
};
