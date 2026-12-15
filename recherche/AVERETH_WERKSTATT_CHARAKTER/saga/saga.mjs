import {stamp} from './chronik.mjs';

// A fictional biography on a copy of the large equipment test. No new class or item rules.
export function longStory(base,other=false) {
    const view=structuredClone(base);
    view.id='mira';view.pc.name='Mira';view.title='Mira · 2.000 Züge';view.campaign='saga';
    view.pc.cls='Gezeitenweberin';view.pc.guild='Proven';
    view.label='Synthetische Saga';view.turn=2000;
    view.log=[];view.offers=[];
    const look={hair:'tied',hairColor:'copper',eyes:'green',cloth:'pine',armor:'gold'};
    for(const f of [view.avatar,...view.worn.map(w=>w.off?.figure),...view.pack.map(w=>w.on?.figure)])if(f)f.look=look;
    view.pack=view.pack.filter(o=>o.sample);
    // Keep similarly named workshop staves distinct from Mira's sold keepsake in searches.
    for(const obj of view.pack)if(obj.name.startsWith('Weidenstab'))obj.name=obj.name.replace('Weidenstab','Haselstab');
    for(const s of view.skills){s.history=[];s.example=true}
    const byName=name=>view.skills.find(x=>x.name===name).id;
    const heirloom=name=>view.pack.find(x=>x.name===name).anchor;
    const chapters=[
        ['Die erste Überfahrt','road','Mira bezahlt die Fähre mit ihrem letzten Kupferstück. An Land wartet die Gilde.',[
            [1,'class','Mage','Ein F-Rang-Abzeichen, zwei Zauber und ein viel zu langer Stab.',{main:true}],
            [4,'relic','Der krumme Weidenstab','Miras erste Waffe. Die Kerbe am Griff stammt vom Fährseil.',{art:'staff',past:'In Zug 286 verkauft'}],
            [17,'guild','Das Siegel im Wachs','In der Gildenhalle schreibt Mira sich als Novice ein.'],
            [38,'companion','Die Fährfrau','Linn zeigt ihr, wie man die Tiefe an der Farbe des Wassers erkennt.'],
            [78,'quest','Lichter am Steg','Mit den letzten Laternen kehren die verschollenen Fischer zurück.',{main:true}]
        ]],
        ['Unter den Erlen','forest','Am Morgen steht der Weg unter Wasser. Eine Spur aus Esche führt vom Ufer weg.',[
            [120,'place','Der Wald der leeren Nester','Zwischen den Erlen hängen kleine Boote in den Ästen.'],
            [164,'skill','Ember Seed','Aus dem Glimmen im nassen Zunder entwickelt Mira ihren eigenen Funken.',{skill:byName('Ember Seed')}],
            [217,'quest','Die Hohe Wurzel','Der erste geräumte Dungeon gibt den alten Treidelweg wieder frei.',{main:true}],
            [286,'relic','Ein Platz im Boot','Für den Erlös des ersten Stabes bringt Linn drei Kinder ans andere Ufer.'],
            [315,'growth','Stufe 5','In den Flussdörfern kennt man Miras Namen.']
        ]],
        ['Mauern aus Salz','city','Hinter den Toren der Salzstadt trägt jeder zweite Mensch ein Stück blauen Stein bei sich.',[
            [324,'place','Ankunft in den Salzgärten','Mira folgt der Spur der blauen Steine bis zum Stadttor.'],
            [388,'class','Funkenleserin','In der Glaswerkstatt lernt Mira, die Hitze im Kern eines Steins zu lesen.',{main:true}],
            [425,'relic','Sternendolch','Die erste Arbeit aus blauem Glas, schmal wie eine Scherbe.',{art:'knife',item:heirloom('Sternendolch')}],
            [469,'skill','Twin Needles','Zwei schnelle Bewegungen, ein gemeinsamer Rhythmus.',{skill:byName('Twin Needles')}],
            [500,'quest','Die Nacht der offenen Tore','Die Belagerung endet. Zum ersten Mal läuten alle sieben Glocken.',{main:true}]
        ]],
        ['Die Stimmen im Eis','mountain','Über der Passstraße verstummt der Fluss. Tief im Eis klingt noch immer eine Glocke.',[
            [568,'companion','Die Kartografin Nel','Die beiden teilen sich die Arbeit. Nel zeichnet den Weg, Mira sichert ihn.'],
            [613,'place','Der stille Pass','Von hier aus sehen sie die Stadt nur noch als weißen Strich.'],
            [675,'skill','Rimed Aegis Ward','Mira öffnet den gefrorenen Fähigkeitsstein.',{skill:byName('Rimed Aegis Ward'),main:true}],
            [701,'quest','Unter dem Eis','Die Hüterin der Quelle gibt den verschütteten Weg frei.',{main:true}],
            [786,'growth','Stufe 10','Mira kehrt mit der ersten vollständigen Karte des Passes zurück.']
        ]],
        ['Die versunkene Halle','crypt-gate','Die Karte führt unter die Stadt. Mit jeder Stufe steht das Wasser höher.',[
            [801,'place','Der achte Glockenturm','Sein Eingang liegt unter den Fundamenten der Stadt.'],
            [874,'skill','Frost Arc','Ein Bogen aus Reif weist den Weg über den schwarzen See.',{skill:byName('Frost Arc')}],
            [918,'quest','Der stumme Glöckner','Mit dem Fall des Wächters endet der Bann der Halle.',{main:true}],
            [929,'relic','Zunge der achten Glocke','Nel birgt das schmale Stück Bronze im Schutt.',{art:'gem',past:'Dem Stadtarchiv überlassen'}],
            [1000,'guild','Gildenrang Proven','Zum Fest der Glocken bringt Linn die neue Marke vom anderen Ufer.']
        ]],
        ['Das gläserne Ufer','crystal-hall','Wo das Licht der Quelle auf den Stein fällt, wächst Glas in dünnen Schichten.',[
            [1040,'growth','Machtrang E','Mira erreicht Stufe 15.',{main:true}],
            [1143,'class','Spiegelhüterin','Sie legt den Eid der gläsernen Halle ab.',{main:true}],
            [1198,'relic','Nachtglas','In dem Kristall spiegeln sich alle acht Türme.',{art:'staff',item:heirloom('Nachtglas')}],
            [1270,'skill','Storm Shell','Am Ufer formt Mira einen Schutz aus dem ersten Gewitter des Sommers.',{skill:byName('Storm Shell')}],
            [1336,'companion','Nels Abschied','Nel bringt die fertige Karte zurück in die Stadt.']
        ]],
        ['Ein Feuer für die Nacht','road-night','Die acht Glocken bleiben still. Diesmal sollen die Feuer den Fährleuten den Weg zeigen.',[
            [1390,'quest','Die Kette der Leuchtfeuer','Vom Pass bis zur Stadt brennen wieder die Signalfeuer.'],
            [1452,'skill','Flame Lance · P5','Mira meistert ihre erste Angriffskunst.',{skill:byName('Ascendant Flame Lance')}],
            [1571,'skill','Ascendant Flame Lance','Die Flamme überbrückt zum ersten Mal die ganze Schlucht.',{main:true,skill:byName('Ascendant Flame Lance'),from:'Flame Lance'}],
            [1638,'growth','Stufe 20','Die Gilde bittet Mira um die Rückkehr an den Fluss.'],
            [1745,'quest','Heimkehr der Nachtfähre','Ein Licht auf der anderen Seite antwortet.',{main:true}]
        ]],
        ['Wo der Fluss beginnt','river','Nach zweitausend Zügen steht Mira wieder am alten Steg. Diesmal wartet die Fähre auf sie.',[
            [1780,'companion','Linn am Ufer','Die Fährfrau erkennt Mira schon von der anderen Seite.'],
            [1824,'relic','Robe der Gezeiten','In den Saum ist der Lauf des Flusses gestickt.',{item:heirloom('Robe der Gezeiten'),art:'robe'}],
            [1906,'class','Gezeitenweberin','Mira verbindet die Spiegelkunst mit dem ruhigen Strom unter der Fähre.',{main:true}],
            [1962,'growth','Stufe 22','Ein letzter Aufstieg vor der Heimfahrt.'],
            other?[2000,'quest','Das Floß der Heimkehrer','Mira führt das Floß der Heimkehrer sicher zwischen den Felsen hindurch.',{main:true}]:
                [2000,'quest','Die letzte Überfahrt','Zum ersten Mal seit dem Hochwasser fährt Linn wieder mit voller Fähre.',{main:true}]
        ]]
    ];
    // The full synthetic input has one signal per turn. Routine entries never reach the page.
    const turns=Array.from({length:2000},(_,i)=>({kind:['shopping','skirmish','use'][i%3]}));
    const book=chapters.map(([title,scene,lead,rows],idx)=>{
        for(const [turn,cat,title,desc,more] of rows){
            const id=stamp(['Mira',turn,cat,title,desc]);
            turns[turn-1]={idx,entry:{turn,id,cat,title,desc,...more}};
        }
        return {title,scene,lead,rows:[]};
    });
    for(const {idx,entry} of turns)if(entry)book[idx].rows.push(entry);
    view.book=book;
    return view;
}
