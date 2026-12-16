// Gegenreview AP-02: Namenskern (headOf) der SUPPLY-Prüfung für typische Warenbezeichnungen (nur lesend, A0 6a32b6ca).
const A = process.env.A0 || '/home/user/a0/avereth-engine';
const { headOf } = await import(A + '/src/v4/guild.js');
for (const s of ['rations','three hardtack parcels, sealed in oil-paper','3 × three hardtack parcels, sealed in oil-paper','trail rations','ration pack','dried meat rations','sacks of grain','bundle of healing herbs','healing herbs','lamp oil','flask of lamp oil']) console.log(JSON.stringify(s),'→',headOf(s));
