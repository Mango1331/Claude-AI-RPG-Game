// Dramatic situations within the existing PULSE kinds. These are directions to
// the storyteller, never commands, loot tables, quest offers or new identities.
// A tag changes relative weight. 'only' and 'needs' are hard prerequisites.
export const families = [
    {id:'relay', kind:'meeting', tag:'trade', glimpse:'a relay changing hands', variants:[
        'A courier with an empty case needs a witness to the seal on its lining',
        'Two carriers exchange loads by touch, each keeping one mismatched parcel']},
    {id:'salvage', kind:'meeting', tag:'trade', glimpse:'a repairer with samples', variants:[
        'A travelling mender offers a demonstration on their own split buckle before quoting a price',
        'A factor offers odd lots one at a time, keeping a matching piece to test each buyer’s claim']},
    {id:'survey', kind:'meeting', tag:'frontier', glimpse:'scouts comparing routes', variants:[
        'Two adventurers sketch incompatible ways back on opposite sides of the same glove',
        'An exhausted scout offers a warning but admits the last stretch is hearsay']},
    {id:'watch', kind:'meeting', tag:'civic', glimpse:'a patrol on relief', variants:[
        'A relief patrol checks its countersign with a recruit who remembers only the rhythm',
        'A watchkeeper is trying to return a little warning bell to the right carrier']},
    {id:'guest', kind:'meeting', tag:'kin', glimpse:'a place held for a guest', variants:[
        'A travelling household leaves one place open and asks what welcome means where strangers come from',
        'A host offers directions in exchange for the last verse of a song, still open to bargaining']},
    {id:'exchange', kind:'meeting', tag:'trade', local:'exchange', glimpse:'a local bargain'},
    {id:'neighbours', kind:'meeting', tag:'kin', only:'village farm', outside:true, glimpse:'neighbours sharing work', variants:[
        'Neighbours take turns keeping birds off the seed, saving the loudest rattle for a volunteer',
        'A beekeeper needs someone to hold a dark cloth while a stray swarm settles']},
    {id:'fieldcraft', kind:'meeting', tag:'frontier', only:'forest mountain shore wild trail', outside:true, glimpse:'a lesson in tracking', variants:[
        'A forager demonstrates how a snapped stem distinguishes an old trail from a fresh one',
        'A tracker beckons for silence, pointing out the one patch of ground with no prints']},
    {id:'crossing', kind:'meeting', tag:'fauna', needs:'animal', glimpse:'a wary crossing', variants:[
        'Waits for a gap in the noise before crossing, wary of pursuit',
        'Approaches a scent, then backs away from the first movement']},
    {id:'migration', kind:'meeting', tag:'fauna', needs:'herd', glimpse:'a herd changing direction', variants:[
        'The adults leave a corridor for the stragglers, then close ranks around them',
        'A sudden change of leader turns the grazing line back on itself']},
    {id:'standoff', kind:'meeting', tag:'fauna', needs:'territorial', neutral:true, glimpse:'a territorial warning', variants:[
        'Defends a narrow patch with warning displays, leaving a clear way past',
        'Shadows passers-by only as far as a particular stone, then turns back']},
    {id:'mimic', kind:'meeting', tag:'fauna', needs:'guardian', neutral:true, glimpse:'a gesture echoed back', variants:[
        'Mirrors the movements of passers-by, always stopping one gesture short',
        'Rehearses the same small fragment of a forgotten ceremony, paying the living no heed']},
    {id:'parley', kind:'meeting', tag:'kin', needs:'social', neutral:true, glimpse:'lookouts signalling', variants:[
        'Lookouts signal a boundary with measured taps and wait for an answering rhythm',
        'A scout lays out a pattern of pebbles to ask which way the strangers are headed']},
    {id:'returners', kind:'meeting', tag:'frontier', outside:true, neutral:true, glimpse:'a party carrying a wounded scout', variants:[
        'Adventurers are carrying their scout on two spears and a cloak. One asks for help with a slipping knot while the scout tries to warn them about the stairs',
        'A limping delver cuts a crushed boot off her partner. She offers to show where the ceiling gave way on a charcoal sketch']},
    {id:'breakdown', kind:'meeting', tag:'trade', only:'highway country city town village farm', outside:true, local:'breakdown',
        glimpse:'a caravan making repairs off to one side'},
    {id:'haul', kind:'meeting', tag:'frontier', only:'forest trail wild mountain farm village', outside:true, glimpse:'hunters with a broken game drag', variants:[
        'Hunters have snapped a pole under a heavy carcass. One wants help shifting the load, another points to fresh tracks following the blood trail',
        'A hunter is cutting the lashing on a broken game drag. Her partner wants a lookout before they try lifting the carcass again']},
    {id:'flight', kind:'meeting', tag:'frontier', only:'dense wild trail forest pass', outside:true, neutral:true, glimpse:'travellers fleeing with cut packs', variants:[
        'Travellers with slashed pack straps warn of a rope stretched across a bend behind them. Only the last runner saw who pulled it tight',
        'Two runners drop their packs and shout a warning. One heard a hunting cry, the other insists it came from someone blowing a horn']},
    {id:'snare', kind:'meeting', tag:'fauna', needs:'animal', neutral:true, glimpse:'a creature caught in a snare', variants:[
        'One animal strains against a snare. The knot is tucked against its body, but the other end of the line runs clear',
        'One animal drags a trailing wire. It backs away from anyone approaching its head, exposing the stake caught on the wire']},
    {id:'relief', kind:'life', tag:'civic', only:'city town village', outside:true, variants:[
        'The watch is taking a stretcher through a crowd. A guard asks for someone to hold a screen while the healer works',
        'A patrol is helping a lost child find the right caravan. Two drivers recognise the painted toy, but each points to a different wagon']},
    {id:'rivals', kind:'trouble', tag:'frontier', neutral:true, only:'city town village outdoors', outside:true, variants:[
        'Two adventuring parties both hired the same guide for a dungeon descent. The guide asks for a witness as each captain unfolds a different map',
        'A rival crew offers to share its route down if another party will haul up the injured on the way out. Neither side trusts the other to keep watch']},
    {id:'apprentice', kind:'life', tag:'civic', variants:[
        'An apprentice has made two left gloves and is pitching them to a pair of rivals',
        'A master sets out three identical repairs for the neighbours to judge by sound']},
    {id:'hearth', kind:'life', tag:'kin', variants:[
        'A household passes a bowl in silence until someone can name the absent cook',
        'A child rehearses the greeting for a guest much taller than any of the onlookers']},
    {id:'public', kind:'life', tag:'civic', only:'city capital', variants:[
        'Petitioners rehearse each other’s complaints to make better use of their hearing',
        'An interpreter repeats the public announcements in gestures for those out of earshot']},
    {id:'custom', kind:'life', tag:'kin', local:'custom'},
    {id:'turns', kind:'trouble', tag:'kin', neutral:true, variants:[
        'Two people claim the same place in line, one by seniority and one by proxy',
        'Neighbours demand a witness after a borrowed tool comes back better than it was']},
    {id:'switch', kind:'trouble', tag:'trade', neutral:true, variants:[
        'A porter notices that the knots on two parcels have changed places and challenges the last handler',
        'A dealer refuses a coin which rings true but bears the same nick as the one just returned']},
    {id:'surety', kind:'trouble', tag:'civic', neutral:true, variants:[
        'A witness withdraws a name halfway through an oath and the guarantor demands an explanation',
        'A collector wants payment from a stranger who merely inherited a coat']},
    {id:'claim', kind:'trouble', tag:'kin', neutral:true, local:'dispute'},
    {id:'landmark', kind:'trace', tag:'ground', terrain:true, glimpse:'a change in the ground'},
    {id:'remnant', kind:'trace', tag:'kin', local:'trace', glimpse:'an abandoned keepsake'},
    {id:'signal', kind:'trace', tag:'frontier', neutral:true, glimpse:'a reversed trail mark', variants:[
        'A row of private trail marks ends in one reversed sign, with a much fresher print beside it',
        'Charcoal arrows point back at one another, one drawn by a much smaller hand']},
    {id:'mislaid', kind:'trace', tag:'trade', glimpse:'a lost tally', variants:[
        'One half of a split tally lies beneath a mark matching the missing half',
        'A stitched label has been cut free with the owner’s mark carefully left intact']},
    {id:'cold_camp', kind:'trace', tag:'frontier', only:'outdoors', neutral:true, glimpse:'an abandoned bivouac', variants:[
        'A rainproof bed is still dry beneath the dew, but the sleeper took only one boot',
        'At a deserted camp every bowl is clean except the one turned upside down']},
    {id:'sign', kind:'trace', tag:'fauna', needs:'sign', neutral:true, glimpse:'fresh animal signs', variants:[
        'Fresh signs overlay yesterday’s trail in the opposite direction',
        'One fresh sign among old ones suggests the same haunt is in use again']},
    {id:'echo', kind:'strange', tag:'wonder', neutral:true, glimpse:'a misplaced echo', variants:[
        'A small sound returns twice, the second time from underfoot',
        'An intermittent ringing pauses whenever the wind picks up']},
    {id:'afterimage', kind:'strange', tag:'wonder', neutral:true, glimpse:'a lingering silhouette', variants:[
        'A shadow keeps the shape of the last thing that passed for a heartbeat',
        'Dust hangs in a narrow arch, then falls straight through it']},
    {id:'memory', kind:'strange', tag:'wonder', local:'wonder', neutral:true, glimpse:'a local wonder'},
    {id:'marvel', kind:'strange', tag:'wonder', rare:true, neutral:true, glimpse:'a seam of starlight', variants:[
        'A hairline crack shows a different night sky from each side, fading without leaving anything behind',
        'A column of sparks falls upwards, each briefly outlining a vanished nest']},
    {id:'washout', kind:'obstacle', tag:'ground', cue:'crossing', neutral:true, variants:[
        'A fresh break divides the path, with the old crossing stranded on the far side',
        'The weight-bearing lip of the crossing has given way, leaving a visible route back']},
    {id:'closure', kind:'obstacle', tag:'ground', cue:'disruption', neutral:true, variants:[
        'Loose ground keeps sliding into the only gap, leaving the approach clear for retreat',
        'A collapse has taken the whole width of the way, but the edge can be inspected from here']},
    {id:'rough', kind:'obstacle', tag:'ground', cue:'footing', neutral:true, glimpse:'a strip of awkward ground', variants:[
        'A seam of loose gravel rattles underfoot but the way remains open',
        'A gust lifts a veil of grit, briefly hiding the edge of the path']},
    {id:'brigands', kind:'danger', tag:'trade', npc:'bandit', variants:[
        'A false toll line, a demand for payment and room to talk or retreat',
        'A robbery in progress, the threat now turned on witnesses']},
    {id:'decoy', kind:'danger', tag:'frontier', npc:'bandit', variants:[
        'An outlaw imitates a distress call, then closes in from cover, one flank still open',
        'Outlaws step out to silence witnesses before they can report the gang’s trail']},
    {id:'hunt', kind:'danger', tag:'fauna', needs:'predator', variants:[
        'Closes in on the exposed side, testing the distance before a rush',
        'Breaks off pursuit of other prey and comes straight for the nearest traveller']},
    {id:'defend', kind:'danger', tag:'fauna', needs:'guard', variants:[
        'Moves to strike anyone nearing a guarded hollow, with room to withdraw',
        'Lunges to drive intruders away from a fiercely guarded feeding place']},
    {id:'encroach', kind:'danger', tag:'fauna', needs:'creep', variants:[
        'Spreads across the only firm footing, reaching for anything that brushes the edge',
        'Peels away from a surface that seemed safe and advances on the nearest warmth']},
    {id:'undertow', kind:'danger', tag:'fauna', needs:'water', variants:[
        'Rushes the waterline from below, leaving the higher bank clear',
        'A racing wake converges on the shallows, ready to drag prey under']},
    {id:'spring', kind:'danger', tag:'fauna', needs:'coil', variants:[
        'A sudden strike from a concealed coil, a moment to move back before the next',
        'Tracks each footfall from cover, poised to strike at the next vibration']},
    {id:'feint', kind:'danger', tag:'fauna', needs:'runner', variants:[
        'A first rush tests the travellers’ guard, the next is aimed at the unprotected side',
        'Charges in a hooked line to drive intruders away from a hidden nest']},
    {id:'vigil', kind:'danger', tag:'fauna', needs:'guardian', variants:[
        'Guards a threshold that has long since vanished and strikes at anyone crossing its shadow',
        'Echoes a challenge in a lost voice, advancing each time the echo fades']},
    {id:'raid', kind:'danger', tag:'frontier', needs:'social', variants:[
        'Armed raiders threaten to close the gap unless the strangers turn back',
        'A hostile lookout signals a challenge, demanding surrender from a distance']},
];

// Multipliers within a kind. No value here can open a window or turn a
// peaceful meeting into a danger. The default multiplier is one.
export const cultures = {
    human: {trade:1.6, civic:1.5},
    north: {frontier:2,fauna:1.7,civic:0.35,trade:0.6},
    south: {trade:1.7,kin:1.6,frontier:1.2,civic:0.4},
    monster: {kin:2.6, fauna:1.3, civic:0.8},
};
export const lands = {
    vale: {
        culture:'human', weights:{trade:1.4},
        breakdown:['A beekeeper’s wagon has slipped off its jack. She asks for a steady hand while her brother tries to save the hives'],
        exchange:['A raft broker offers to match a split timber stamp to its owner',
            'A wax trader offers samples pressed with two different hive seals'],
        custom:['A ferryman teaches children to read two currents from streaks in a jar',
            'Coopers knock a rhythm to invite the next household to test a barrel'],
        dispute:['Two carriers claim the same raft by different halves of a river brand'],
        trace:['Two timber stamps overlap on a broken splinter, one pressed into the other while still wet'],
        wonder:['Two threads of silt flow uphill side by side without mixing'],
    },
    cael: {
        culture:'human', weights:{civic:1.6,trade:1.1},
        breakdown:['A cracked axle tilts a crate of lenses. The merchant calls for a blanket to catch the glass before anyone lifts the cart'],
        exchange:['A lens grinder lets customers compare the same letter through two flawed lenses',
            'A surveyor offers a fresh slate in return for a rubbing of a disputed measure'],
        custom:['Apprentices compare the drift of pocket weights against a master hanging by a hair',
            'Two glassworkers turn their benches to catch the same fine line of light'],
        dispute:['A timber buyer insists the pole was never a mast and so owes no year of ferry duty'],
        wonder:['A single bright point travels the wrong way through a string of glass beads'],
        trace:['A slate bears two measurements of the same shadow, both signed by the same hand'],
    },
    dusk: {
        culture:'human', weights:{frontier:1.6,civic:1.3},
        breakdown:['A stone hauler wants to cut a slab loose to spare the oxen. The quarry crew thinks one more lever could save the load'],
        exchange:['A harness maker invites travellers to try to tear a strip of hardened hide',
            'A resin carrier offers to identify the smoke signals used by different forts'],
        custom:['A contract reader knots a cord at every place two witnesses remember differently',
            'Shepherds lay out the miniature quarry lots they will lease for the season'],
        dispute:['A drover disputes a bridge toll on hides still attached to living sheep'],
        wonder:['A twist of signal resin gives off a silent thread of smoke without burning away'],
        trace:['A strip of freshly scraped hide holds a contract seal but no trace of writing'],
    },
    fang: {
        culture:'monster', weights:{kin:1.6,frontier:1.4},
        breakdown:['A caravan driver signals for quiet. A nesting bird has settled in the stack of spare wheels. Another driver raises a stick to chase it off'],
        exchange:['A horned rain-catcher offers to mend a traveller’s cloak with woven bark',
            'A travelling monster family offers news in a game of silent gestures'],
        custom:['A horn carver lets the youngest guest read the winter in a shed antler',
            'Two monster households pass a guest basket back and forth in formal silence'],
        dispute:['A roof maker refuses a sack of feathers until the seller can show how they were shed'],
        wonder:['A hand-shaped shadow on a leaf finishes a greeting after the hand is gone'],
        trace:['A bark cord has been parted and rejoined with a knot big enough for a small animal to slip through'],
    },
    nord: {
        culture:'north', weights:{frontier:1.4},
        breakdown:['A broken runner has tipped a load of hides. The driver needs someone to hold the towline while he frees a trapped dog'],
        exchange:['A shipwright sorts salvaged nails by sound, offering to trade only the silent ones',
            'A guide offers a lesson in reading the pitch of a taut snow line'],
        custom:['Two foster families exchange small wooden boats before trading news of their children',
            'Sinew workers tune a new cord to the remembered pitch of ice breaking'],
        dispute:['Two crews claim salvage from opposite ends of the same broken hull'],
        wonder:['A thin strand of frost tightens like a bowstring and rings with a sound from deep below'],
        trace:['A loop of guide line is dusted black on one side, a warning of warm ground beneath the crust'],
    },
    sued: {
        culture:'south', weights:{trade:1.3,kin:1.2},
        breakdown:['A salt wagon has lost a wheel. The drovers need shade for their team, but the only canvas is holding the salt together'],
        exchange:['A salt tester offers to judge a brine filter by a single dried drop',
            'An itinerant dyer offers a different rate for each colour of unwashed fleece'],
        custom:['Drovers draw lots with knotted grass for the next turn in the shade',
            'A granary keeper counts empty spaces aloud to arrange a loan of storage'],
        dispute:['Two households contest the shade of a sail after its owner moves the pole'],
        wonder:['A passing whistle leaves salt crystals in the shape of a tiny fan'],
        trace:['Several scraps of fleece are braided into a moving marker for the next grazing band'],
    },
    ash: {
        culture:'monster', weights:{kin:1.4},
        breakdown:['A cracked wheel has tipped a kiln cart. A potter calls for long poles to lift the still-hot trays before they slide'],
        exchange:['A scale-clad trader offers to test oath clay by warming it in a closed palm',
            'A travelling monster cook invites bids for a place at the next guest table'],
        custom:['A monster household sets aside the first bowl for a stranger yet to come',
            'Young kobolds practise pressing an oath into warm clay without breaking the surface'],
        dispute:['Two hosts quarrel over which household owes a guest the next meal'],
        trace:['A thumbprint in an abandoned clay token has been carefully filled with a second colour of ash'],
        wonder:['A cold patch of ground exhales a perfect ring of steam with each distant hammer stroke'],
    },
};

// A landmark is observable here. Never use a hidden atlas place, road name
// or population as a destination for an unsolicited trip.
export const landmarks = {
    mountain:['A guide rope runs into open air, the newer knots lead back uphill',
        'A stone shelter is built for the echo of falling rock to reach it first'],
    forest:['A row of sap cups has been turned upside down one tree at a time',
        'A fallen trunk has been hollowed just enough to carry a whisper to the other end'],
    farm:['A strip of grain has been left standing in the shape of the old field boundary',
        'The scarecrows all face the same hole in the hedge, their pockets full of chaff'],
    grass:['Three windbreaks face three different winds, only the smallest is still warm'],
    shore:['A reed float knocks above the old high-water mark, warning of a fast rise',
        'A line of shell markers records a crossing that has shifted in the current'],
    marsh:['An abandoned peat sled has begun to sprout, still tied to a sinking post'],
    ice:['A tether line runs under the new ice and comes back up freshly spliced'],
    steam:['A ring of drying cords has been moved just ahead of a creeping steam fissure'],
};
