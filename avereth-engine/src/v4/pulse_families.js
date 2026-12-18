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
    {id:'neighbours', kind:'meeting', tag:'kin', only:'village farm', glimpse:'neighbours sharing work', variants:[
        'Neighbours take turns keeping birds off the seed, saving the loudest rattle for a volunteer',
        'A beekeeper needs someone to hold a dark cloth while a stray swarm settles']},
    {id:'fieldcraft', kind:'meeting', tag:'frontier', only:'forest mountain shore wild trail', glimpse:'a lesson in tracking', variants:[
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
    {id:'parley', kind:'meeting', tag:'kin', needs:'social', neutral:true, glimpse:'lookouts signalling', variants:[
        'Lookouts signal a boundary with measured taps and wait for an answering rhythm',
        'A scout lays out a pattern of pebbles to ask which way the strangers are headed']},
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
        'A porter spots the knots on two parcels have changed places and challenges the last handler',
        'A dealer refuses a coin which rings true but bears the same nick as the one just returned']},
    {id:'surety', kind:'trouble', tag:'civic', neutral:true, variants:[
        'A witness withdraws a name halfway through an oath and the guarantor demands an explanation',
        'A collector wants payment from a stranger who merely inherited a coat']},
    {id:'claim', kind:'trouble', tag:'kin', neutral:true, local:'dispute'},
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
        'Bandits hold a false toll line and demand payment, leaving room to talk or retreat',
        'Robbers threaten a stranded carrier and turn on witnesses']},
    {id:'decoy', kind:'danger', tag:'frontier', npc:'bandit', variants:[
        'A bandit distress call breaks off as the ambush closes, one flank still open',
        'Outlaws step out to silence witnesses before they can report the gang’s trail']},
    {id:'hunt', kind:'danger', tag:'fauna', needs:'predator', variants:[
        'Closes in on the exposed side, testing the distance before a rush',
        'Breaks off pursuit of other prey and comes straight for the nearest traveller']},
    {id:'defend', kind:'danger', tag:'fauna', needs:'territorial', variants:[
        'Moves to strike anyone nearing a guarded hollow, with room to withdraw',
        'Lunges to drive intruders away from a fiercely guarded feeding place']},
    {id:'raid', kind:'danger', tag:'frontier', needs:'social', variants:[
        'Armed raiders threaten to close the gap unless the strangers turn back',
        'A hostile lookout signals a challenge, demanding surrender from a distance']},
];

// Multipliers within a kind. No value here can open a window or turn a
// peaceful meeting into a danger. The default multiplier is one.
export const cultures = {
    human: {trade:1.6, civic:1.5},
    monster: {kin:2.6, fauna:1.3, civic:0.8},
};
export const lands = {
    vale: {
        culture:'human', weights:{trade:1.4},
        exchange:['A raft broker offers to match a split timber stamp to its owner',
            'A wax trader offers samples pressed with two different hive seals'],
        custom:['A ferryman teaches children to read two currents from streaks in a jar',
            'Coopers knock a rhythm to invite the next household to test a barrel'],
        dispute:['Two carriers claim the same raft by different halves of a river brand'],
        wonder:['Two threads of silt flow uphill side by side without mixing'],
    },
    ash: {
        culture:'monster', weights:{kin:1.4},
        exchange:['A scale-clad trader offers to test oath clay by warming it in a closed palm',
            'A travelling monster cook invites bids for a place at the next guest table'],
        custom:['A monster household sets aside the first bowl for a stranger yet to come',
            'Young scales practise pressing an oath into warm clay without breaking the surface'],
        dispute:['Two hosts quarrel over which household owes a guest the next meal'],
        wonder:['A cold patch of ground exhales a perfect ring of steam with each distant hammer stroke'],
    },
};
