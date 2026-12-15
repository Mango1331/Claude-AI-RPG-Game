const clips = [
  {
    "id": "M15",
    "group": "Fünf Spielzüge in ST",
    "title": "Flame Lance am Steinbruch",
    "source": "User33 · M15",
    "note": "Vom ruhenden Magier über die Auswahl des Wolfs bis zum Sieg. Alaric setzt 16 MP ein. Nach dem Fall schließen Beute und die normale Szene an.",
    "other": null,
    "seconds": 22.83,
    "sound": true
  },
  {
    "id": "M29",
    "group": "Fünf Spielzüge in ST",
    "title": "Drei Scouts",
    "source": "User33 · M29",
    "note": "Die Figur markieren, Arcane Wave wählen und das Band bestätigen. Nach der gemeinsamen Welle rücken alle drei Scouts nacheinander vor. Die nächste Kampfentscheidung steht bereit.",
    "other": null,
    "seconds": 30.83,
    "sound": true
  },
  {
    "id": "M43",
    "group": "Fünf Spielzüge in ST",
    "title": "Durch die Palisaden",
    "source": "User33 · M43",
    "note": "Die Goblin Warriors greifen ein. Nach der Wahl des Ankers erreicht die Welle die Gruppe. Es folgen die gebuchten Annäherungen und Gegenangriffe.",
    "other": null,
    "seconds": 34.83,
    "sound": true
  },
  {
    "id": "M45",
    "group": "Fünf Spielzüge in ST",
    "title": "Letzte Reserven",
    "source": "User33 · M45",
    "note": "Bereits im Nahkampf. A und B fallen. C steht mit 18 HP und trifft Alaric von 31 auf 11 HP. Die Kamera kehrt in die Folgewahl zurück. Die 48 verbleibenden MP gehören zu diesem Zug.",
    "other": null,
    "seconds": 19.67,
    "sound": true
  },
  {
    "id": "M47",
    "group": "Fünf Spielzüge in ST",
    "title": "Der letzte Funke",
    "source": "User33 · M47",
    "note": "Aus der laufenden Kampfaufstellung heraus den letzten Gegner wählen und mit Basic Attack besiegen. Nach dem Ergebnis kehrt die normale Bühne zurück.",
    "other": null,
    "seconds": 21.67,
    "sound": true
  },
  {
    "id": "Figuren",
    "group": "Klassenwahl in ST",
    "title": "Vom Entwurf zum ersten Auftritt",
    "source": "IV Plus · Warrior",
    "note": "Die Nahansicht zeigt die Augenfarbe. Nach der Klassenwahl folgen Heavy Slash und Guard. Die Figur betritt die Startszene mit derselben Frisur und denselben Farben.",
    "other": null,
    "seconds": 17.71,
    "sound": false
  },
  {
    "id": "Gelenke",
    "group": "Bewegungsstudien",
    "title": "Hände, Waffen und Gang",
    "source": "Chromium · Modulprobe",
    "note": "Oben Runde III, in der Mitte die Vorauswahl IV, unten Alternativen. Auf den ersten Lauf folgt eine langsamere Wiederholung. Die Figuren laufen hier auf der Stelle.",
    "other": null,
    "seconds": 9.0,
    "sound": false
  },
  {
    "id": "Welle",
    "group": "Bewegungsstudien",
    "title": "Drei Wege zur Fläche",
    "source": "Chromium · Modulprobe",
    "note": "Oben links der Wellenzeichner aus III, daneben die Druckfront. Unten Energiewand und Bodenentladung. Alle vier Ausschnitte verwenden dieselbe Bühne aus IV und denselben Zug M29.",
    "other": null,
    "seconds": 5.08,
    "sound": false
  },
  {
    "id": "Stahl",
    "group": "Bewegungsstudien",
    "title": "Drei Varianten je Bewegung",
    "source": "Chromium · Modulprobe",
    "note": "Gesteuerte Zeitachse mit drei gleichzeitigen Proben. Cleave, Fan of Blades, Long Lunge, Evasive Step und der Schlag von Skelett C. Die Ausschnitte zeigen die jeweils entscheidenden Phasen.",
    "other": null,
    "seconds": 14.7,
    "sound": false
  },
  {
    "id": "Skelett-III",
    "group": "Skelett im Vergleich",
    "title": "Skelett · bisherige Fassung",
    "source": "User32 · M33",
    "note": "Originalprüfung in der Galerie III. Beobachte den Abstand beim ersten und letzten Schlag und die Reaktion des Magiers. Die Folge ist C, A, C.",
    "other": "Skelett-IV",
    "seconds": 19.57,
    "sound": false
  },
  {
    "id": "Skelett-IV",
    "group": "Skelett im Vergleich",
    "title": "Skelett · neue Fassung",
    "source": "User32 · M33",
    "note": "Gleiche öffentliche Kampffolge mit der Regie von IV. Der Prankenhieb kommt näher an den Magier heran. Das dazwischen stehende Skelett A tritt beim letzten Treffer in den Hintergrund.",
    "other": "Skelett-III",
    "seconds": 21.4,
    "sound": false
  }
];
'use strict';
const byId=id=>document.getElementById(id);
const film=byId('film'),nav=document.querySelector('nav');
const items=new Map();
for(const clip of clips){
    const {id,group,title,source,sound,seconds}=clip;
    if(nav.lastChild?.dataset.group!==group){
        const heading=document.createElement('h2');
        heading.textContent=group;
        nav.append(heading);
    }
    const a=document.createElement('a'),caption=document.createElement('span'),img=new Image();
    a.href='#'+id;a.dataset.group=group;
    img.loading='lazy';img.src='bilder/'+id+'.jpg';img.alt='';
    caption.textContent=title;
    const desc=document.createElement('small');
    desc.textContent=source+' · '+seconds+' s'+(sound?' · Ton':' · stumm');
    caption.append(desc);a.append(img,caption);nav.append(a);
    a.addEventListener('click',event=>{
        if(event.ctrlKey||event.metaKey||event.shiftKey)return;
        event.preventDefault();
        if(location.hash!=='#'+id)history.pushState(null,'','#'+id);
        show(id,true);
    });
    items.set(id,{...clip,a});
}
function show(id,play){
    const clip=items.get(id)||clipsFirst();
    const {title,source,sound,seconds,note,a,other}=clip;
    for(const entry of items.values())entry.a.removeAttribute('aria-current');
    a.setAttribute('aria-current','true');
    film.pause();film.poster='bilder/'+clip.id+'.jpg';film.src='filme/'+clip.id+'.mp4';
    byId('direct').href=film.src;
    document.querySelector('h1').textContent=title;
    byId('origin').textContent=source;
    byId('duration').textContent=seconds+' s · '+(sound?'mit Ton':'stumm');
    byId('note').textContent=note;
    const link=byId('compare');
    link.hidden=!other;
    if(other){
        link.href='#'+other;
        link.textContent=other.endsWith('-III')?'Zum Vergleich in III →':'Zum Vergleich in IV →';
    }
    if(play)film.play().catch(()=>{});
    if(matchMedia('(max-width:850px)').matches)film.scrollIntoView({block:'nearest'});
    else if(nav.scrollHeight>nav.clientHeight && (a.offsetTop<nav.scrollTop+nav.offsetTop||a.offsetTop+a.offsetHeight>nav.scrollTop+nav.offsetTop+nav.clientHeight))
        nav.scrollTop=a.offsetTop-nav.offsetTop-36;
}
function clipsFirst(){return items.values().next().value;}
show(location.hash.slice(1),false);
window.addEventListener('hashchange',()=>show(location.hash.slice(1),false));
