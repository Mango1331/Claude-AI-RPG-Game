// Kleine gemeinsame Schicht für Rahmen und Labor. Nur Werte aus der Spielersicht.
globalThis.Stage = {
  plate(v) {
    const s=v.atmosphere || {};
    if (s.dungeon || v.dungeon?.nodes) return 'crypt';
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
