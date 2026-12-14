// Einstieg für das Browser-Bündel der Avereth-Engine (Forschungsprototyp, kein Produkt).
// build_prototyp.mjs ersetzt @ENGINE@ durch den Pfad eines Checkouts von avereth-engine (Referenz .289, 9bef629d).
// Gebündelt werden die unveränderten Engine-Quellen und Inhalte. Neu ist nur views.mjs, das die vorhandenen
// Ansichtsmodelle zusammenstellt.
import manifest from '@ENGINE@/content/manifest.json';
import rules from '@ENGINE@/content/rules.json';
import classes from '@ENGINE@/content/classes.json';
import monsters from '@ENGINE@/content/monsters.json';
import npc_templates from '@ENGINE@/content/npc_templates.json';
import gear from '@ENGINE@/content/gear.json';
import lore from '@ENGINE@/content/lore.json';
import rules_text from '@ENGINE@/content/rules_text.json';
import narrator from '@ENGINE@/content/narrator.json';
import campaign_start from '@ENGINE@/content/campaign_start.json';
import commands from '@ENGINE@/content/commands.json';
import deltas from '@ENGINE@/content/deltas.json';
import npc_names from '@ENGINE@/content/names/npc_names.json';
import { loadContentPack, skillOf, startClasses, starterPool, kitOf, rulesetOf } from '@ENGINE@/src/content.js';
import { foldChat, rec } from '@ENGINE@/src/host.js';
import { startCampaign, playerTurn } from '@ENGINE@/src/engine.js';
import { fold } from '@ENGINE@/src/state.js';
import { prepareGenerationAsync } from '@ENGINE@/src/v4/runtime.js';
import { actionPrefix, availableActions, validateActionSelection } from '@ENGINE@/src/action_input.js';
import { statusModel } from '@ENGINE@/src/ui/model/status.js';
import { growthModel } from '@ENGINE@/src/ui/model/growth.js';
import { sheetModel, inventoryModel, questsModel, presentModel, paymentsModel } from '@ENGINE@/src/ui/model/panes.js';
import { peopleModel } from '@ENGINE@/src/ui/model/people.js';
import { dungeonMapModel } from '@ENGINE@/src/ui/model/dungeon_map.js';
import { combatLine } from '@ENGINE@/src/ui/model/combat_line.js';
import { restPlaceLine } from '@ENGINE@/src/ui/model/rest.js';
import { atmosphereSituation, placeClass } from '@ENGINE@/src/ui/model/atmosphere.js';
import { musicCategory, ambientCategory, audioChoice, trackFile } from '@ENGINE@/src/ui/model/audio_select.js';
import { backgroundSteps, chooseBackground } from '@ENGINE@/src/ui/model/background.js';
import { MEDIA_CATALOG } from '@ENGINE@/src/ui/model/media_catalog.js';
import { turnChanges } from '@ENGINE@/src/ui/model/turn_changes.js';
import { travelOptions } from '@ENGINE@/src/v4/travel_options.js';
import { skillCostAmount } from '@ENGINE@/src/passives.js';
import { targetLabel } from '@ENGINE@/src/combat.js';
import { playerLabel, statusOf, truth, momentsWith, sharedHistory, historyText } from '@ENGINE@/src/knowledge.js';
import { agreementsWith } from '@ENGINE@/src/context.js';
import { tradePartners, tradePartnerOrder, localOffers, offerRows, remoteOffers, tradeDraft } from '@ENGINE@/src/trade_input.js';
import { sceneHandle } from '@ENGINE@/src/v4/scene_handles.js';
import { placeName, hallOf } from '@ENGINE@/src/v4/domain.js';
import { formatClock } from '@ENGINE@/src/util.js';
import { knownPlace } from '@ENGINE@/src/v4/place_book.js';
import { arrivalFloor } from '@ENGINE@/src/v4/arrival.js';
import { goalText } from '@ENGINE@/src/v4/guild.js';
import { deriveCharacter } from '@ENGINE@/src/derived.js';
import { naturalText } from '@ENGINE@/src/action_text.js';
import { makeViews } from './views.mjs';

const FILES = { 'manifest.json': manifest, 'rules.json': rules, 'classes.json': classes, 'monsters.json': monsters, 'npc_templates.json': npc_templates, 'gear.json': gear,
    'lore.json': lore, 'rules_text.json': rules_text, 'narrator.json': narrator, 'campaign_start.json': campaign_start, 'commands.json': commands, 'deltas.json': deltas,
    'names/npc_names.json': npc_names };

export const E = { foldChat, rec, startCampaign, playerTurn, fold, prepareGenerationAsync, actionPrefix, availableActions, validateActionSelection, statusModel, growthModel,
    sheetModel, inventoryModel, questsModel, presentModel, paymentsModel, peopleModel, dungeonMapModel, combatLine, restPlaceLine, atmosphereSituation, musicCategory,
    ambientCategory, backgroundSteps, chooseBackground, audioChoice, trackFile, placeClass, turnChanges, travelOptions, skillOf, skillCostAmount, targetLabel, playerLabel, statusOf, truth, momentsWith, sharedHistory, historyText,
    agreementsWith, tradePartners, tradePartnerOrder, localOffers, offerRows, remoteOffers, tradeDraft, sceneHandle, placeName, hallOf, formatClock, knownPlace, arrivalFloor, goalText,
    deriveCharacter, naturalText, startClasses, starterPool, kitOf, rulesetOf };
export { MEDIA_CATALOG };
export const ENGINE_VERSION = '@VERSION@';

/** Lädt die Inhalte und gibt Engine-Funktionen samt Projektionsbausatz zurück. */
export async function boot() {
    const content = await loadContentPack(async (name) => structuredClone(FILES[name]));
    return { E, content, V: makeViews(E, content), version: ENGINE_VERSION };
}
