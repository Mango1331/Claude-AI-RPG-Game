const types={sword:'Schwert',longsword:'Langschwert',shortsword:'Kurzschwert',sabre:'Säbel',rapier:'Rapier',shield:'Schild',kite_shield:'Spitzschild',tower_shield:'Turmschild',buckler:'Faustschild',gambeson:'Wams',mantel:'Mantel',staff:'Stab',wand:'Zauberstab',orb:'Sphäre',focus:'Fokus',rod:'Rute',sceptre:'Zepter',robe:'Robe',robes:'Robe',brooch:'Fibel',bow:'Bogen',axe:'Axt',battleaxe:'Streitaxt',leathers:'Lederzeug',jerkin:'Koller',ring:'Ring',hammer:'Hammer',brigandine:'Brigantine',amulet:'Amulett',dagger:'Dolch',leather_armor:'Lederpanzer',light_armor:'Leichte Rüstung',heavy_armor:'Schwere Rüstung',plate_armor:'Plattenpanzer',shortbow:'Kurzbogen',longbow:'Langbogen',chainmail:'Kettenhemd',clasp:'Spange',spear:'Speer',mace:'Keule',horn:'Horn'};
function form(x){
 if(!x)return 'none';
 let k=x.kind;
 if(x.slot==='armor')return /robe/.test(k)?'robe':/heavy|plate|chain|brig/.test(k)?'heavy':'light';
 if(x.slot==='offhand')return 'shield';
 if(/staff|wand|rod|sceptre/.test(k))return 'staff';
 if(/focus|orb/.test(k))return 'focus';
 if(/bow/.test(k))return 'bow';
 if(/axe/.test(k))return 'axe';
 if(/hammer|mace/.test(k))return 'club';
 if(k==='dagger')return 'knife';
 return x.slot==='weapon'&&k!=='spear'?'sword':k;
}
const metal='url(#steel)',gold='url(#gold)',ink='#122128';
function glyph(x){
 const f=form(x), c=regions[x.place][1], n=+x.id;
 const p=(d,fill=metal,stroke=ink,w=1.3)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const l=(d,a='#ffe5aa',w=1.5)=>p(d,'none',a,w);
 const gem=(u,v,r)=>'<g transform="translate('+u+' '+v+') scale('+r/10+')">'+p('M0 -13 10 0 0 13 -10 0Z',gold)+p('M0 -9 7 0 0 9 -7 0Z',c)+p('M0 -8 0 1 -6 0Z','#fff9','none')+p('M0 1 6 0 0 8Z','#071b3460','none')+'</g>';
 const half=d=>d+'<g transform="translate(120 0) scale(-1 1)">'+d+'</g>';
 const lamp=p('M45 79 42 74 40 77 40 85 48 85Z',gold)+p('M40 85H48L50 96H38Z','#ffb43f')+p('M43 87 46 93 42 94Z','#fff7a4','none')+l('M37 96H51',gold,3);
 const rod=p('M56 30H64L63 107 60 115 56 106Z',gold)+p('M56 53H64V90H56Z',c)+l('M56 58l8 5-8 5 8 5-8 5 8 5');
 const tilted=d=>'<g transform="rotate('+(n%2?34:42)+' 60 60)">'+d+'</g>';
 let art;
 if(f==='sword'||f==='knife'||f==='spear'){
 const tip=f==='knife'?28:5, w=f==='spear'?12:x.kind==='rapier'?4:8;
 if(x.kind==='sabre')art=tilted(p('M50 75Q78 40 80 4Q91 47 62 81Z')+l('M56 74Q81 42 81 15',gold,2)+p('M56 74H64V111H56Z',gold)+l('M42 67Q20 91 57 108M36 67L77 80',gold,5)+gem(60,76,8));
 else art=tilted((f==='spear'?rod:'')+p('M60 '+tip+' L'+(60+w)+' '+(tip+19)+' 65 72 60 82 55 72 '+(60-w)+' '+(tip+19)+'Z')+l('M60 '+(tip+7)+'V68','#fffbdb',1)+p('M60 '+(tip+12)+'L63 60 60 67 57 60Z',c)+p('M56 72H64V107H56Z','#5d3633')+l('M56 81l8 4-8 4 8 4-8 4 8 4')+half(p('M60 67L45 73 33 67 37 78 46 80 60 76Z',gold))+gem(60,73,9)+gem(60,108,6)+(n===2?lamp:''));
 }else if(['club','axe','staff'].includes(f)){
 art=tilted(rod+(f==='club'?p('M31 19 40 14H83L92 23 86 43H36L28 36Z')+half(p('M40 14H48V44H40Z',gold)):
 f==='axe'?p('M59 19Q83 24 90 8Q105 28 90 56Q79 39 61 39L39 49 30 33 39 15Z')+l('M90 13Q98 35 89 51','#fff',3):
 half(p('M60 53Q25 37 42 13L46 28 55 5 52 33 60 39Z',gold)+l('M40 25Q42 40 60 47',c,3)))+gem(60,28,f==='staff'?15:11));
 }else if(f==='bow'){
 art=tilted(l('M42 8 33 60 42 112','#ddd7ab')+p('M39 4Q81 16 81 47L76 60 81 73Q81 104 39 116Q74 91 65 66V54Q74 29 39 4Z',gold)+l('M54 12Q86 39 70 60Q86 81 54 108',c,3)+p('M19 58H87L84 52 105 60 84 68 87 62H19L11 68 13 60 11 52Z')+gem(70,60,8));
 }else if(f==='shield'){
 art=x.kind==='buckler'?'<circle cx="60" cy="60" r="44" stroke="url(#gold)" stroke-width="8" fill="'+c+'"/>'+half(p('M60 17 42 43 20 60 42 77 60 103Z',metal))+gem(60,60,21):p('M60 10Q75 22 101 19Q104 90 60 111Q16 90 19 19Q45 22 60 10Z',gold)+p('M60 19 93 27Q94 78 60 101Q26 78 27 27Z',c)+half(p('M60 28L33 32Q39 68 59 92L48 62Z','#0c1a32a0','#fff3bf')+p('M60 51 24 37 35 53 53 63 36 67 51 73 60 65Z'))+gem(60,57,15);
 }else if(['light','robe','heavy','mantel'].includes(f)){
 art=f==='mantel'?p('M60 9Q41 7 28 36L12 109Q56 90 106 108L89 33Q80 11 60 9Z',c)+p('M38 40Q58 2 82 40L60 57Z','#14303c')+p('M60 53 37 102 80 102Z','#1d333e')+l('M17 101 36 42 60 57 84 42 102 101',gold,3)+gem(60,55,9):half(p('M60 28L41 13 20 24 10 53 27 62 35 51 28 103 60 112Z',c)+p('M60 30L39 17 20 27 16 44 31 39 43 62 36 77 60 86Z',f==='heavy'?metal:'#193447')+l('M60 42 38 23 32 41 45 67 60 74M30 98L60 108')+p('M60 67 37 59 38 69 60 78Z',gold)+p('M60 26 41 11 31 18 60 51Z',gold)+l('M44 76L39 96M54 82V102',gold,3))+gem(60,43,9)+gem(60,73,6);
 }else if(f==='horn'){
 art=p('M20 88Q77 90 66 19L102 27Q96 108 20 88Z')+p('M61 14 106 23 102 37 60 27Z',gold)+gem(77,51,10);
 }else{
 art=(f==='amulet'?l('M22 8Q18 47 60 56Q102 47 98 8',gold,4):'')+'<g transform="translate(0 '+(f==='amulet'?16:0)+')"><circle cx="60" cy="61" r="31" fill="#122636" stroke="url(#gold)" stroke-width="9"/>'+half(l('M60 15Q30 42 17 59Q39 90 60 104',c,2)+p('M25 42 15 34 21 55 30 62 38 51Z',gold))+(f==='ring'?gem(60,28,15):gem(60,60,f==='focus'?27:20))+gem(60,98,5)+'</g>';
 }
 return '<svg class="glyph" viewBox="0 0 120 120" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
}
