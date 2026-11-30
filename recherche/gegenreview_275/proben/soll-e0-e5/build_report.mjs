// Builds the target/actual matrix of part soll-e0-e5: the JSON result and the readable REPORT.md.
// usage: node build_report.mjs
import fs from 'node:fs';
import path from 'node:path';

const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
const P = `${R}/agents/soll-e0-e5/`;
const OUT_JSON = `${R}/results/sollist_soll-e0-e5.json`;
const OUT_MD = `${P}REPORT.md`;
const SHOTS = '/home/user/Claude-AI-RPG-Game/recherche/abnahme_272/shots/';

const rows = [];
const row = (item, requirement, binding, status, evidence, deviation = '', note = '') => rows.push({ item, requirement, binding, status, evidence, deviation, note });
const V = 'verbindlich', S = 'vorschlag';
const OK = 'vollstaendig', DEV = 'sinnvolle_abweichung', PART = 'teilweise', NO = 'nicht_umgesetzt', BAD = 'fehlerhaft';

// ---------------------------------------------------------------------------------------------- decisions
row('D1', 'Layout A only: status bar, one tab row, one open pane above the input; no width switch, no side panel, setting uiLayout dropped (§3 D1, §6.4).', V, OK,
    'src/ui/view/hub.js:231-254, 268-279; index.js:41 (no layout key); grep for uiLayout or a side panel in src, index.js, style.css: no hit (run). DOM behaviour only in the host smoke tools/st_live/hub272_smoke.mjs:71 (reported 46/46, not run).',
    '', 'The Node suite has no stand-in for the DOM of the hub.');
row('D2', 'One bronze/gold design system on a warm dark ground, prototype as basis, no web fonts, no CDN (§3 D2, §6.3).', V, OK,
    'style.css:237-253 (tokens), 256-296 (blocks), 299-367 (composer, panels), 370-414 (saved markup), 416-498 (hub, card, background); grep for @import, @font-face, url(, http in style.css: no hit (run).',
    '', 'One exception by code reading: the hover, focus and pressed states of buttons inside messages (row §6.3 "selection and focus").');
row('D3', 'Immediate action or draft by the kind of action; no blanket confirmations; a second step only for loss of property or money or a final character decision (§3 D3, §5.3).', V, OK,
    'src/action_composer.js:142-153 (travel: draft), 231-243 (at once only with an empty input), 273-292 (equip, use, take, drop without a second step; abandon, give, accept/decline, assign, pay after the pane asked again); confirm rows src/ui/view/hub.js:106-109, 168-172, 197, 306-311, 345-387. read.',
    '', 'The second step lives in the click handlers of hub.js; the flag confirm: true of the type table (src/action_input.js:140, 157, 176, 182) is read by no code (grep run).');
row('D5', 'Turn card only when something changed or matters (§3 D5, §6.5).', V, OK,
    'src/ui/view/turncard.js:12-13, 44; test e4_turncard.test.js:52-57 (run; the five UI test files of E2-E5 pass 34/34). Own scan ' + P + 'cards_probe.mjs: 55 of 237 archived turns get no card.', '', '');
row('D6', 'Automatic backgrounds with manual precedence (§3 D6, §6.7).', V, OK,
    'src/ui/model/background.js:46; src/ui/view/background_layer.js:33-37, 51-53; index.js:957 (chat lock of SillyTavern), 859 (setting). Tests e5_background.test.js:60-101 (run). Host tools/st_live/bg272_smoke.mjs:110-139 (reported 50/50, not run).', '', '');
row('F3', 'Combat controls stay in the last active combat message; no second combat surface in the action area (§3a F3, §6.4).', V, OK,
    'src/ui/view/hub.js:25, 68, 86 (travel, quests, trade, rest closed with "Nicht während eines Kampfes.", also while an attack is about to begin); src/action_composer.js:323-327; src/ui/model/panes.js:93-112. Test e3_hub.test.js:41-54 (run). Screenshot ' + SHOTS + 'hub272_fight_1180.jpg (viewed).',
    '', 'In a fight the trade tab is absent instead of closed with a reason (tradePartners is empty then; src/action_composer.js:264).');
row('F4', 'Per-reply character, world and party HUDs stay, collapsed; older ones dimmed and shown with their time; nothing removed (§3a F4; §6.3 "Aktuell und historisch").', V, DEV,
    'style.css:378-380 (every HUD before the last reply: opacity .7, summary prefixed "Stand · "); index.js:41 (hud: closed); src/hud.js and src/display.js unchanged since .270 (git diff, run); party marks in the status bar src/ui/model/status.js:24-28. No test (CSS). read.',
    'No day or time is added: the style sheet can only prefix the word "Stand · " because saved markup is not rewritten. The World line carries its own "Day n, hh:mm"; the character line gets none.', '');
row('F6', 'Turn card: plain text and the important actual numbers visible (damage, recovery, time, XP, coin); rolls, chances of completed checks and technical details collapsed (§3a F6).', V, OK,
    'src/ui/model/turn_changes.js:72-86, 115-122, 145-152; src/ui/view/turncard.js:15. Tests e4_turncard.test.js:23-50, 90-104 (run). Own scan (the script named in row D5): no visible chip of 237 archived turns holds %, d100 or "chance".', '', '');
row('F7', 'Backgrounds: manual precedence, day/evening/night variants, place function from the existing trade detection (option b), campaign-specific mapping of generated place ids (§3a F7).', V, OK,
    'src/ui/model/background.js:18-29, 32-70; src/v4/settlement.js:25-28, 67-75 (placeTrade: work of the people there first, then the place name, the trade words of knownShops); index.js:905-945. Tests e5_background.test.js:21-129, nine tests (run).',
    '', 'The button "Bild für diesen Ort" sits in the extension settings (index.js:860), not in the hub as the decision template recommended.');
row('F11', 'Targets: desktop and narrow windows from 760 px; smaller as functional as possible (§3a F11; §6.3: full rows from 1100 px, two-row status bar 760-1100 px, tabs as symbols below 760 px, pane at most 46 % of the height).', V, DEV,
    'style.css:461-473 (container queries on the width of the composer: 900, 620, 460 px), 367, 445. Host hub272_smoke.mjs:116 (no overflow at 760 px; reported). Viewed ' + SHOTS + 'hub272_town_travel_760.jpg and ' + SHOTS + 'hub272_town_travel_1180.jpg.',
    'Break points are widths of the composer, not of the window. SillyTavern\'s chat column is about half the window (590 px at 1180 px), so at 1180 px the hub is already in its narrow form (bars 2x2, tab row wrapped into two rows), while a 760 px window gives the full width. Tabs never become symbols at 760 px.', '');
row('F12', 'E0 completely against SillyTavern 1.19.1, then 1.19.1 as the test base; personal profile untouched (§3a F12, §6.1).', V, OK,
    'tools/st_live/sandbox.mjs:16-17 (pins, default 1.19.1), 53-70 (never a personal or unmarked directory); report recherche/abnahme_271/E0_ST_1191.md. read; smokes not rerun.', '', '');
row('GPR4', 'Revision-safe projection: validity not by chat length and last message alone; record and revision changes invalidate also mid-chat; a continued fold only on proven prefixes; failing prefixes not continued; in doubt a full fold; the authoritative turn independent of the UI cache (§3a GPR4, §5.4).', V, OK,
    'src/ui/projection.js:18-25 (stamp of every message), 43-47, 97-107 (compared on every read), 49-91 (continues only from a failure-free checkpoint); src/host.js:97-105; src/v4/runtime.js:908-909. Tests projection.test.js:22-118 (run). Own runs: all 843 prefixes of the longest archived chat equal the full fold (' + P + 'prefix_equal.mjs), likewise 1899 prefixes of the 33 chats of tests/replay/modern, and edit, swipe, deletion through onEditedV4/onSwipedV4.',
    '', 'The limit named in projection.js is confirmed (' + P + 'inplace_probe.mjs): an event object changed in place under the same record is not seen, and verify: true does not notice it either. No product path writes so (the 29 call sites of setRec replace the record).');

// ---------------------------------------------------------------------------------------------- §5 architecture
row('§5.1', 'Base: state is foldChat of the event log; one send path (composer with base_revision); the selection is checked again before execution; locks from actionStatusView; no second state store.', V, OK,
    'index.js:128-134, 163-170; src/action_composer.js:487-520, 554-586; src/v4/runtime.js:908-909. Grep for localStorage, sessionStorage, indexedDB in src/ui and the composer: no hit (run).', '', '');
row('§5.2', 'Module layout: style.css in four parts; src/ui/projection.js; src/ui/model/*.js (status, travel, quests, inventory, present, party, turn_changes, background, dungeon_map); src/ui/view/*.js (components, hub, panes/*, turncard, background_layer, dungeon_map_svg).', S, DEV,
    'Models status.js, panes.js, people.js, growth.js, rest.js, system_actions.js, turn_changes.js, background.js, dungeon_map.js; views components.js, hub.js, turncard.js, background_layer.js, dungeon_map_svg.js; style.css:230-235.',
    'No view/panes directory: the HTML of every pane and all click handling are in hub.js (456 lines); one model file panes.js for quests, present, inventory, character; no model travel.js or party.js. Model and view stay apart (the HTML builders are exported pure functions).', '');
row('§5.2', 'Read boundary: modules under src/ui import no writing functions and none that reveal hidden data; a Node test checks the import lines against an ALLOW list.', V, PART,
    'Imports at d853050e (grep run): none of applyEvent, emit, save*, firstStop, trapsOnWay, pendingSpring, wayTrap, trackOf, trackLength, aheadEvents. Test projection.test.js:170-187 (run). Mutation probe in a private copy (restored): src/ui/model/status.js importing setRec, hiddenWayFinds, springHidden, searchFinds, pulseChance leaves the test green.',
    'The test is a deny list of 21 names, not an allow list: any other writing or revealing function passes. An import test cannot see an option such as featuresAt(..., {hidden: true}).',
    'Imports worth a look in other parts: truth (src/ui/model/panes.js:68, people.js:35), previewCommand (system_actions.js:4), blockerOf (dungeon_map.js:8).');
row('§5.2', 'Model before view: what a surface shows is a pure function of (state, content) that runs in Node on archived states; the view only sets markup.', V, OK,
    'src/ui/model/status.js:16, panes.js:27, 64, 91, 122, background.js:32, turn_changes.js:41; src/ui/view/hub.js:28-225. Own probe ' + P + 'purity_probe.mjs: every model and HTML builder on 488 archived states, state unchanged, no error.', '', '');
row('§5.3', 'One table of selection types (fields, check, lowering, bound fields, host-guided); go first; older combat, trade and contract types stay; later types only through the table.', S, OK,
    'src/action_input.js:93-229 (go, board.read, quest.turn_in, quest.abandon, give, development.accept/decline, study, train), 234, 245-252. read; tested in parts E1, E6-E8.', '', '');
row('§5.3', 'Host-guided types (trade.*, go): the host fixes the details; in the mixed mode the planner only places the step and the host puts its checked command back.', V, OK,
    'src/action_input.js:96, 192, 201, 234; src/v4/runtime.js:485-497. read only; tested in part E1.', '', '');
row('§5.3', 'Three input paths (system action without a model call, typed turn without planner, free text) and three send kinds (at once when the input is empty, draft, confirmation in the same row).', V, OK,
    'src/action_composer.js:218-225, 249-253 (system command through the send button), 151, 231-243 (typed draft, mode hud_roleplay; at once only with an empty input), 386-388 (chip and send row); src/v4/native_actions.js:36-94. read.', '', '');
row('§5.3', 'One function for all panels: each surface hands the composer {label, sub, tags, disabled?, send, confirm?}; propose() checks uniformly: locks, running narration, existing draft or text, validity, revision stamp, confirmation.', S, DEV,
    'No propose() (grep run). Entry functions src/action_composer.js:142-153 (proposeTravel), 231-243 (proposeTyped), 218-225 and 249-253 (sendSystem, systemAction), 258-261 (wordsWith); beside them selectChoice 400-456, the trade panel 199-215, the party panel 82-91. One gate behind all: 487-520, 554-586.',
    'Four entry functions with nearly the same checks instead of one function and one description object; three wordings of the same lock ("Eine andere Aktion ist bereits gewählt. …", "Vorbereitete Aktion zuerst senden oder entfernen.", "Vorhandene Eingabe oder Auswahl zuerst abschließen."); the confirmation is written per button in hub.js; the blocks optionCard and confirmRow (src/ui/view/components.js:23-27, 51-53) are used nowhere. Sensible in that the send kinds have different preconditions and the gate is single; a new surface still needs code of its own.', '');
row('§5.3', 'Every pane action goes through the one send path of the composer with revision binding (base_revision).', V, OK,
    'Drafts carry base_revision: src/action_composer.js:151, 210, 239, 455, 531; compared at 494 and 567 and in src/v4/runtime.js:909. System commands are # text through the same send button (224). read.', '', '');
row('§5.4', 'Interface: current(chat), turn(chat, answerIndex), invalidate(from | "all"), verify(chat).', S, DEV,
    'src/ui/projection.js:174 (current, before, revision, turns, invalidate, verify, stats).',
    'turns(chat, pairs, build) instead of turn(chat, i): a batch with the model builder passed in, which gives the one ascending pass and keeps projection.js free of the card model. revision() added; before() is used nowhere.', '');
row('§5.4', 'Validity: invalidate wherever the host changes records or revisions (chat change, edit, swipe, deletion, MESSAGE_UPDATED, booked player turn, received reply, world reading done or failed, system action); plus a cheap head probe on every read.', V, DEV,
    'Explicit calls index.js:996, 748, 1008, 619. Own probe ' + P + 'turn_folds.mjs (one real User20 turn offline): booking and world reading are seen without a call and equal the full fold.',
    'No invalidate call for MESSAGE_UPDATED, the booked turn, the world reading, system actions: the stamps of all messages on every read (src/ui/projection.js:97-107) replace these calls and the head probe. Stronger than planned.', '');
row('§5.4', 'Kept: head state with errors and failures, the state before the last player turn, the revision stamp once per state; no regular checkpoints; for cards only the finished change model.', V, OK,
    'src/ui/projection.js:75-81, 117-122, 140-165. Test projection.test.js:120-143 (run).', '', 'On the 843-message chat that is three copies of a 634 KB state.');
row('§5.4', 'Continued fold: foldChat gets an optional start point and runs unchanged otherwise; the authoritative path calls without it.', V, OK,
    'src/host.js:97-105; no call with a third argument outside src/ui (grep run). Test projection.test.js:145-157 (run). Full fold of the 843-message chat 24 ms on .275, 25 ms on .270 (' + P + 'perf_turns.mjs).', '', '');
row('§5.4', 'The state is read-only: intermediate states copied with structuredClone; no surface changes a state.', V, OK,
    'src/ui/projection.js:66, 74, 81; src/host.js:102. Tests projection.test.js:159-168, e5_background.test.js:103-118 (run); own purity probe over all models (488 states).', '', 'All readers share the one head copy.');
row('§5.4', 'Verify mode runs along in ALL Node tests and ST smokes; a regression test runs ALL archived chats message by message against the full fold.', V, PART,
    'src/ui/projection.js:86-90, 169-172; index.js:194-195 (product instance without verify). verify: true in two tests (projection.test.js:72, 96); one call in one smoke (hub272_smoke.mjs:131), none in continuity_revision_smoke (grep run). Prefix regression on User20 and eight scenarios, at most 111 messages (projection.test.js:22-37).',
    'Missing: verify in every smoke and in the other UI tests; the replay corpora and the long archived chats in the regression.', 'My runs close the gap once: 843 + 1899 prefixes, 0 different.');
row('§5.4', 'From E2 on the composer reads from the projection; hub, travel options, present and background need no fold of their own.', V, OK,
    'index.js:1050, 800, 927, 956; no foldChat call left in index.js, src/action_composer.js, src/ui_party.js, src/ui_trade.js (grep run).', '', '');
row('§5.5', 'Edit of a player message: projection dropped from there; a draft lapses through base_revision; the card of that turn goes until it is played again.', V, OK,
    'index.js:747-748; src/action_composer.js:494; src/ui/view/turncard.js:24-28. Own probe ' + P + 'lifecycle_probe.mjs: User20 message 49 edited through onEditedV4: head equals the full fold, pair 49/50 gone, stamp changed.', '', 'No product test combines the projection with onEditedV4.');
row('§5.5', 'Swipe, regenerate: only the active revision counts; card and background follow; the PULSE and trap roll stays the same.', V, OK,
    'index.js:1007-1034, 1066-1072; src/ui/view/turncard.js:24-25. Own probe (the script named in the row above): a swipe to an empty swipe and back through onSwipedV4, equal both times.', '', 'The unchanged roll is engine behaviour of E1, not checked here.');
row('§5.5', 'Deletion: projection dropped from there; panes show the new head.', V, OK,
    'index.js:1007-1008, 1032; src/ui/projection.js:101-104, 125-133. Test projection.test.js:106-118 (run).', '', '');
row('§5.5', 'Reload: nothing is guessed from a draft; only an exactly stored reservation is finished; all displays arise anew from the fold.', V, OK,
    'src/action_composer.js:22 (drafts only in memory), 590-591; index.js:1053-1054. read.', '', '');
row('§5.5', 'Chat change: drafts separate per chat (originKey); open pane and filter reset; background follows.', V, OK,
    'src/action_composer.js:23-24, 316; src/ui/view/hub.js:454; index.js:995-1006, 1072. read.', '', 'No test and no smoke changes to ANOTHER chat with the hub: hub272 reloads the same chat, where reset() is not called.');
row('§5.5', 'Narration running: panes readable, actions locked with "Erzählung läuft.".', V, OK,
    'src/ui/view/hub.js:88; src/action_composer.js:83, 144, 163, 219, 233. Test e3_hub.test.js:56-61 (run).', '', 'The tab flag busy has no visible effect (hub.js:440-447 never reads it).');
row('§5.5', 'World reading running or failed, save open, remote completion unknown: actions locked with the text of actionStatusView; the card shows "Weltabgleich läuft" or "fehlgeschlagen".', V, OK,
    'index.js:128-134, 163-164, 355-368; src/action_composer.js:144, 219, 233, 310; src/ui/model/turn_changes.js:141-143. Test e4_turncard.test.js:59-66 (run).', '', '');
row('§5.5', 'Broken fold: the projection hands on the failures; every action is refused with the notice of the host.', V, OK,
    'src/ui/projection.js:81; index.js:163-170 ("Gesperrt: Nachricht N lässt sich nicht mehr anwenden. …"). Own probe (the lifecycle script named in the first row of §5.5): a failing record at message 11 yields the block for 11; cards from that turn on are empty.', '', 'No Node test and no smoke of this lock (grep run).');
row('§5.5', 'System action (#rest, #party ...): this path too redraws status bar and pane.', V, OK,
    'index.js:504-516; src/action_composer.js:314-322; src/ui/view/hub.js:428-453. read. Card of the archived system action User20 27/28 (#rest 120) shows time and recovery (own scan).', '', '');
row('§5.5', 'Older messages are pure view; buttons in older fight and board messages are no input surface (§6.3: buttons in older messages inactive).', V, PART,
    'src/action_composer.js:323-326, 538 (only the last fight panel is live).',
    'Board buttons [data-avereth-quest] and draft buttons in older messages still act (src/action_composer.js:524-533; src/ui_actions.js identical to .270); the selection is validated against the current state. Unchanged since .270: the line the plan cites (action_composer.js:177 of .270) only ever covered fight panels.', 'Low effect.');
row('§5.6', 'E2 to E5 change no handler and no prompt; their replay fingerprints stay unchanged (acceptance criterion).', V, OK,
    'git diff 3a4160fc..19b4e8f5 (run): UI files plus reading additions (src/v4/settlement.js placeTrade, export of traderHere in src/v4/planner.js:193, labels of src/v4/party_actions.js behind an optional parameter, the start point in src/host.js); no new tests/replay/accepted_* file since .270. Replays on d853050e green per the briefing (not rerun).',
    '', 'In content/narrator only the line "Contract revision: 4.3.0-c.6.6.272" changed (the version stamp follows every build).');
row('§5.6', 'No surface causes a model call by opening, reading, choosing or cancelling; all smokes check the provider call counter.', V, OK,
    'src/ui/view/hub.js:268-279, 398-427; src/ui/view/background_layer.js:15 (only SillyTavern\'s own file list). Host hub272_smoke.mjs:81, bg272_smoke.mjs:166 (reported).', '', '');
row('§5.7', 'UI-D, UI-H, UI-2, UI-4 are pure display and operation, no mechanics.', V, OK,
    'Same diff as row §5.6; the fight lock of the tabs only closes ways of operating, free text stays (src/ui/view/hub.js:86).', '', 'M1-M10 belong to parts E1 and E6-E8.');

// ---------------------------------------------------------------------------------------------- §6
row('§6.1', 'From E4 on CHARACTER_MESSAGE_RENDERED and USER_MESSAGE_RENDERED put the card back after every render. Not used: MessageFormatter, Quick Replies, Function Calling, tracker extensions, popup API.', V, OK,
    'index.js:1066-1067, 1074-1075; tools/st_live/host_contract_smoke.mjs:11-13, 141-142. Grep for popup, quick reply, function tool in src and index.js: no hit (run).', '', '');
row('§6.3', 'Tokens: colours with panels opaque 94-96 %; resources HP red, MP blue, STA green, XP gold with number and label as role="meter"; states; "gehört" dashed, "Dungeon" red, "Auftrag/Ziel" gold; system serif titles, tabular numbers; few Unicode symbols with text; 140 ms fade-in, off with prefers-reduced-motion.', S, OK,
    'style.css:238-246, 273-285, 291-296, 445-449, 366; src/ui/view/components.js:34-40; src/ui/view/hub.js:14-24, 250. Test e2_design.test.js:48-64 (run).', '', 'The title font list starts with "Cinzel", used only if installed; nothing is loaded.');
row('§6.3', 'Radius 8/5 px; 1 px line; one spacing grid; shadow only for the open pane.', S, PART,
    'style.css:244, 247, 359.', 'The token --av-gap (style.css:244) is used nowhere (grep run): gaps are single values per rule. The composer box has its own shadow (style.css:302).', 'Cosmetic.');
row('§6.3', 'Blocks: panel, card, tab, chips, tag, badge, button (standard, quiet, small, send), field, list, note line, confirm row, disclosure, empty state.', S, DEV,
    'src/ui/view/components.js:11-55; style.css:256-296, 316-318.',
    'Button kinds in use are small, primary, danger; "quiet" and "send" have no rule. optionCard and confirmRow are tested (e2_design.test.js:48-64) but used nowhere: the travel card and every confirm row are written by hand (src/action_composer.js:100-106; hub.js:50, 107, 168-172, 197).', '');
row('§6.3', 'Selection and focus: aria-pressed with gold edge and inner glow; focus as a double ring; both independent of the SillyTavern theme.', S, PART,
    'style.css:248, 311-312 (composer, hub), 488-489 (composer controls inside the fight message). read.',
    'For buttons INSIDE messages (board "Annehmen", skill and target buttons of the fight HUD, draft buttons) the states of build .161 still win: style.css:187-196 nests &:hover:enabled, &[aria-pressed="true"], &:focus-visible, &:disabled under a selector list that contains #avereth-party-panel, so & has the specificity of an id and beats the new rules style.css:401-404. Hover is black with underline, focus a black outline with white rings, pressed a white inner ring.',
    'Code reading of the cascade (CSS Nesting: & takes the highest specificity of the parent list), not seen in a browser. It fits the implementer\'s smoke still expecting outlineWidth 2px on the focused board button (tools/st_live/ui161_smoke.mjs:85) although the new rule sets outline: none. Cosmetic (R4).');
row('§6.3', 'Closed actions: 45 % opacity, disabled plus a VISIBLE reason line (not only a tooltip).', S, PART,
    'style.css:313, 404, 438; reason lines src/action_composer.js:105, src/ui/view/hub.js:115, 450.',
    'src/ui/view/components.js:17-19 writes the reason only into the value of the disabled attribute. Buttons closed that way show neither a line nor a tooltip: "Bezahlen…" (hub.js:51), "Wählen…", "Später", "Annehmen…", "Ablehnen…" (hub.js:201-206), "Verteilen…" (hub.js:212).', 'Surfaces of E8, block of E2.');
row('§6.3', 'Keyboard: tab row as a tablist with arrow keys; Esc closes the pane and returns the focus; every action reachable without a mouse; no global shortcuts.', V, OK,
    'src/ui/view/hub.js:233, 243-249, 258-264, 284-298. Host hub272_smoke.mjs:76, 79, 151 (reported). read.', '', '');
row('§6.3', 'Restyle in E2 without a change of markup or mechanics: character and world HUD, system and turn panel, combat HUD with target and skill choice, guild board, trade, party, rest, payment card, target question, status line; saved markup only through its existing classes; records not rewritten.', V, PART,
    'style.css:370-414, 354-365, 304; src/hud.js and src/display.js not in the diff since .270 (run).', 'Missing: hover, focus and pressed states of buttons inside messages (row above).', '');
row('§6.3', 'Small faults E2 takes along: the party invite list showed unnamed people as "null"; the trade panel preselected the companion.', V, OK,
    'src/v4/party_actions.js:46-51; src/ui_party.js:75, 88; src/trade_input.js:21-27; src/ui_trade.js:122. Tests e2_design.test.js:17-46 (run).', '', '');
row('§6.4', 'Status bar: name, level, class, rank, guild rank; HP, MP, STA, XP bars; coin; place with settlement; day, time, part of the day (dayPart); hints on free stat points and open offers; one mark per companion.', V, OK,
    'src/ui/model/status.js:16-37; src/ui/view/hub.js:28-39. Test e3_hub.test.js:29-39 (run). Viewed ' + SHOTS + 'hub272_inventory_1180.jpg.', '', '');
row('§6.4', 'One tab row, one open pane; tabs Wege & Ziele, Aufträge, Anwesende, Inventar, Party, Handel, Rasten, Karte, Charakter; counters and attention marks; nothing open on load, nothing opens by itself.', V, OK,
    'src/ui/view/hub.js:14-24, 74-85, 246, 268-279, 440-447. Host hub272_smoke.mjs:54-56, 71, 73 (reported).', '', '');
row('§6.4', 'Context: a tab is absent when the situation has none; closed with a reason when only temporarily impossible (fight, running narration).', S, DEV,
    'src/ui/view/hub.js:80-88, 442-450. Tests e3_hub.test.js:41-61 (run).', 'During a running narration the tabs stay open and readable, as §5.5 asks (§6.4 and §5.5 contradict each other here).', '');
row('§6.4', 'Free text: the input stays free; a draft is a chip in the selection row; "Aktion senden" is the normal send path of SillyTavern.', V, OK,
    'src/action_composer.js:42-43, 386-388, 471, 497-520. read.', '', '');
row('§6.4', 'No parallel surfaces: "Bekannte Wege" gone; rest, party, trade become panes as the same DOM nodes with the same ids; quests, inventory, present, character as display with the existing actions (E3 point 12: no double action surface).', V, PART,
    'src/action_composer.js:263; src/ui/view/hub.js:239-245; "Bekannte Wege" only in a comment (grep run).',
    'Outside a fight an item can be used from two places: the composer\'s list "Gegenstände" (src/action_composer.js:329, 335) and the pane Inventar ("Benutzen…", hub.js:174-175); the same typed selection behind both. Own probe ' + P + 'use_surfaces.mjs: 12 of 432 calm archived states.', 'A second entry, no second mechanic.');
row('§6.4', 'Space for the story: closed at most status bar and tab row; open at most 46 % of the window height; the input never covered.', V, OK,
    'style.css:445, 359; src/action_composer.js:35. Host hub272_smoke.mjs:90-91 (reported).', '', 'In the 1180x900 screenshot the open pane takes about 39 % of the height, the whole action area about 60 %; the 46 % hold for the pane, as §6.3 words it.');
row('§6.5', 'Card groups: place, time, HP/MP/STA, XP, level, coin; inventory, equipment, skills; people new and gone; interrupted journey and destination not reached; expired conditionals; checks in plain text; world reading running or failed; other rejections only under "Details (n)".', V, OK,
    'src/ui/model/turn_changes.js:55-96, 110-128, 141-143, 150-151. Tests e4_turncard.test.js:23-50, 59-66, 106-111 (run). PULSE halt turn of fixture s05 (23/24) by own run: "Reise unterbrochen: Alderwatch nicht erreicht (jetzt in roadside west of Alderwatch)".', '', '');
row('§6.5', 'Card group: quest progress and readiness (ready, status, counters).', V, PART,
    'src/ui/model/turn_changes.js:98-108. Test e4_turncard.test.js:44-47 (run).', 'No chip for a counter that moved without making the contract ready; only status and readiness are compared.', '');
row('§6.5', 'Card group: a refusal that matters in play in plain text: action_error of the player turn; refused payment, purchase, turn-in, arrival.', V, BAD,
    'src/ui/model/turn_changes.js:26, 48, 129-136, 145-149. Proof by run on d853050e: ' + P + 'arrival_pending.mjs. Example s07_kampf 19/20, input "I go to the provisioner\'s stall at the market to buy a trail ration.": the card shows "Ort: provisioner\'s stall on the north row of the market" and "Kauf nicht erfolgt: „to buy a trail ration“ – die Ankunft steht noch aus".',
    'A step refused before the narration with the reason "arrival pending" (purchase, sale, search at the destination in the same message as the walk) is told as "… – die Ankunft steht noch aus" whatever the answer booked. In all 10 archived turns with this refusal the same card shows the new place: he has arrived, the card says the arrival is pending. Two refused steps with the same quote give the same chip twice (s08_handel 51/52). action_error, payments and the unreached destination are told correctly.',
    'R3: wording only, nothing booked wrongly; the pattern "go to X and do Y there" is common (10 of 237 archived turns). Direction: once the answer confirmed the place, tell the step as not carried out on arrival, and merge equal chips. Counter-probe: the script must find no "steht noch aus" beside an "Ort:" chip of the destination.');
row('§6.5', 'Acceptance case User20 M50: place "part 2 of level 1"; "Reise unterbrochen: Gildenhalle nicht erreicht"; "Auftrag nicht abgegeben"; "Falle ausgewichen"; booked time; MP.', V, OK,
    'Test e4_turncard.test.js:23-37 (six chips; die and rule only in the details) (run).', '', '');
row('§6.5', 'Rules: pure derivation, nothing stored, no display_text changed, no model asked; set again after every re-render; effects, never future chances; only the active revision gets a card; the System panel stays; no chip "Keine mechanische Änderung".', V, OK,
    'src/ui/view/turncard.js:24-25, 35-60; index.js:1056-1077; src/display.js unchanged. Test e4_turncard.test.js:52-57 (run).', '', '');
row('§6.5', 'Cache: at load the last twelve cards arise in one pass; each new answer costs one small re-fold from the state before the player turn.', V, OK,
    'src/ui/projection.js:140-165; src/ui/view/turncard.js:9. Tests e4_turncard.test.js:68-88, projection.test.js:120-143 (run).', '', 'On the 843-message chat: 24 continued folds in one pass beside the pass of the head, 174-395 ms on the shared machine.');

// ---------------------------------------------------------------------------------------------- §7 / §9
row('§7', 'Performance measured on a short chat, User20 and the LONGEST archived chat (guild-warrior, 843 messages) at E2, E4 and every milestone (§7 table, §9).', V, PART,
    'tools/ui_perf.mjs:23-39 takes the longest chat of tests/replay/modern (127 messages); recherche/abnahme_272/M2_ABNAHME_272.md lists 15, 53, 127 messages. Run of the tool confirms.',
    'Missing: the 843-message chat, in the tool and in the host; never measured: one hub rebuild, the memory of the projection, the time after a chat change in the host.',
    'My measurement on that chat at d853050e (' + P + 'perf843.mjs and two sibling probes; shared machine under load): full fold 21-28 ms warm (.270: 25 ms); cached read 0.2 ms; revision stamp 80-140 ms once per state; one appended message 16-28 ms; chat load: first read 59-217 ms, first twelve cards 174-395 ms; models of one hub refresh about 8 ms. Nothing slow enough to be felt.');
row('§7', 'Conclusions of the plan\'s measurement: no checkpoints beyond the head and the state before the last player turn; revision stamp once per state; cards in one pass and one re-fold per answer; UI-D only CSS; UI-4 one image change per place change, image loaded beforehand.', V, OK,
    'src/ui/projection.js:75-79, 117-122, 140-165; src/action_composer.js:21; src/ui/view/background_layer.js:60-65. Tests projection.test.js:35, 120-143 (run).',
    '', 'At 843 messages a continued fold of one message costs about 0.6 of a plain full fold: the 634 KB state is copied three to five times per rebuild. The plan\'s table expected 4-6 ms against 20-28 ms. The saving that counts is the revision stamp.');
row('§9', 'Test levels for every stage: M model, P preparation, Z full turn, H host, R replay, S picture (screenshot run of fixed scenes in three widths).', V, PART,
    'M: e2_design, e3_hub, e4_turncard, e5_background, projection tests (34 tests, run green). H: hub272, bg272, host_contract (reported, not run). R: no new accepted file.',
    'S only in part: single screenshots per smoke (hub272 twelve, bg272 five), no fixed scene set in three widths, no image comparison; only one scene exists in 1180/900/760 px.', 'P and Z do not apply to display-only stages.');
row('§9', 'Lifecycle pattern: swipe, edit, regenerate, deletion, reload, chat change for every new surface (H) and for the projection (M/Z with onSwipedV4, onEditedV4).', V, PART,
    'projection.test.js:39-68, 106-118 simulate the changes by hand; hub272_smoke.mjs covers reload, Esc during a running turn, a late world reading.',
    'No test calls onEditedV4 or onSwipedV4 with the projection (grep run); the hub smoke leaves out swipe, edit, regenerate, deletion, a change to another chat.', 'My lifecycle probe (named in the first row of §5.5) ran the M level with the host functions: all equal.');
row('§9', 'Secrecy pattern; call counter (open, read, choose, cancel: zero events, zero calls); fingerprints; SillyTavern only in the marked sandbox.', V, OK,
    'e5_background.test.js:103-118 (run); hub272_smoke.mjs:81, bg272_smoke.mjs:166 (reported); row §5.6; tools/st_live/sandbox.mjs:53-70, 84.', '', '');

// ---------------------------------------------------------------------------------------------- E0
row('E0.1', 'Goal: all isolated smokes on SillyTavern 1.19.1 against the unchanged .270; host contract probe; then the pin of the sandbox to 1.19.1; no product change.', V, OK,
    'git show --stat fd3319ad, 6b9f9bdb (run): only tools/st_live and docs/ST_SMOKE_ISOLATED.md; tools/st_live/sandbox.mjs:16-17; report recherche/abnahme_271/E0_ST_1191.md (26 modes and the revision smoke on both versions).', '', 'The runs rest on the implementer\'s report; I checked tools and commits only.');
row('E0.2-3', 'Files: sandbox.mjs (version and commit), continuity_revision_smoke.mjs (own commit pin), a new probe under tools/st_live. Engine functions: none.', S, OK,
    'tools/st_live/sandbox.mjs:16-24; continuity_revision_smoke.mjs:14-19; host_contract_smoke.mjs; no file under src in either commit (run).', '', '');
row('E0.4', 'New component: the host contract probe (§6.1) for the anchors and events the engine relies on.', V, OK,
    'tools/st_live/host_contract_smoke.mjs:11-19 (15 events, 12 context functions, 8 members, 7 anchors), 123-148 (20 checks incl. the event order of one turn and one swipe, display_text, the interceptor); mode in tools/st_live/isolated.mjs:32. Raw data recherche/abnahme_271/e0_vertragsprobe_matrix.json: four variants, every check true. read.', '', '');
row('E0.5-6', 'Dependencies: none (precondition of the host acceptance of E1). Risk: smokes with outdated expectations (five known in npc169/172); the same smoke on 1.19.0 must give the same result.', S, OK,
    'E0 report section (A): the five checks fail on both versions alike. read only.', '', 'Standard and failsoft ran on 1.19.0 with the tools of .270 (378 and 384 checks), on 1.19.1 with the E0 tools (398 and 404 checks): not literally the same smoke.');
row('E0.7', 'Acceptance: pairwise the same result on 1.19.0 and 1.19.1; contract probe green; 0 provider calls.', V, OK,
    'E0 report table (mode host_contract 46/46 in all four variants after the probe fix 6b9f9bdb); the archived matrix holds the 20 contract checks of each variant, all true. Not rerun (no browser in this review).', '', 'Rests on the report. Differences explained there: five outdated checks, two faults of the first probe version (fixed), random page errors of the SillyTavern autosave (known).');
row('E0.8-9', 'No regression tests (no product code). Runs: smoke:st:check, smoke:st:isolated in all modes, continuity_revision, action_hud, trade_hud, party217, stealth, ui smokes.', V, OK,
    'package.json:15-16; 26 modes in tools/st_live/isolated.mjs at fd3319ad, all in the report table; stealth and ui smokes are modules of the standard mode (tools/st_live/run_c.mjs:50-51).', '', 'Rests on the report; not rerun.');
row('E0.10', 'One commit (only tools/); reset point .270.', S, DEV, 'git log (run).', 'Two commits (fd3319ad and the probe fix 6b9f9bdb); both also touch docs/ST_SMOKE_ISOLATED.md. No product file.', '');
row('E0.11', 'Effect on the personal profile: none.', V, OK, 'tools/st_live/sandbox.mjs:53-70. read.', '', '');
row('E0.12', 'Diff review: only tool files changed; logs of both SillyTavern versions archived; smokes not run reported as not run.', V, PART,
    'git show --stat; ls of recherche/abnahme_271 (run).', 'The logs are not archived: the repository holds the result table and the contract matrix, not the logs of the 26 modes on the two versions.', '');

// ---------------------------------------------------------------------------------------------- E2
row('E2.1', 'Goal: complete design system; restyle of all existing surfaces without a change of markup or mechanics; the projection of §5.4, at first used by the composer only; the party "null" fault; the order of the trade partners.', V, PART,
    'Rows D2, §6.3, GPR4, §5.4.', 'Missing in the restyle: the states of buttons inside messages (row §6.3 "selection and focus").',
    'The projection never ran "for the composer only": E2-E5 are one product commit, so the cache was not accepted alone in a build without a new surface, as §5.4 planned.');
row('E2.2', 'Files: style.css; view/components.js; projection.js; host.js; index.js; ui_party.js; party_actions.js; ui_trade.js; docs/HUD_STYLE.md.', S, PART,
    'git diff 3a4160fc..19b4e8f5 --stat (run): all code files changed.', 'docs/HUD_STYLE.md is unchanged since before .270 (9 lines, still names "Known Routes"); the design system is described only in the header of style.css:230-235.', '');
row('E2.3, E2.5', 'Functions foldChat, activeMessage, rec, sceneHandle; traderHere provided for reading. Dependency E1.', S, OK,
    'src/v4/planner.js:193; src/trade_input.js:6, 21-27; style.css:231.', '', '');
row('E2.4', 'New components: the projection with verify mode; the block library; the import boundary test.', V, PART,
    'src/ui/projection.js; src/ui/view/components.js; projection.test.js:170-187.', 'The boundary test is a deny list (row §5.2); verify runs in two tests and one smoke (row §5.4); two blocks are unused (row §6.3).', '');
row('E2.6', 'Risks: stale cache; SillyTavern themes override colours; old markup without the expected classes; labels of party_actions.js that enter events or System lines must not change.', S, OK,
    'Row GPR4; style.css:237-253 and the contrast fix 19b4e8f5; substring selectors style.css:370-412; src/v4/party_actions.js:46-51 (old labels without the optional parameter).', '', '');
row('E2.7', 'Acceptance a: the projection equals the full fold for every prefix of ALL archived chats.', V, PART,
    'projection.test.js:22-37 (run): User20 and eight scenario chats, at most 111 messages.', 'The replay corpora and the long chats under testrun_10b are not in the test.',
    'Closed once by my runs: 843 + 1899 prefixes, 0 different (' + P + 'prefix_equal_corpus.mjs for the corpus).');
row('E2.7', 'Acceptance b: the surface folds at most three times per turn instead of six (once per changed state) and computes the revision stamp once per state.', V, DEV,
    'Own probe (the script named in row §5.4 "Validity"): User20 turn 49/50 offline with the archived answers, read after every host step: four rebuilds of the head over one or two messages each, two continued folds per redraw of the card, no full fold; repeated reads fold nothing. Stamp: src/ui/projection.js:117-122, projection.test.js:35.',
    'More than three fold calls per turn but none over the whole chat: the criterion counted full folds and the UI side has none left. No test asserts the count (hub272 only checks that no full fold happens).', '');
row('E2.7', 'Acceptance c: image comparison of the 17 scenes; contrast, focus, 820 px, light SillyTavern theme.', V, PART,
    'tools/st_live/ui161_smoke.mjs:53-86 (WCAG contrast at least 4.5 at rest and on hover, focus, light and dark theme); screenshots at 820, 760, 900 px. Not rerun.',
    'No run over the 17 scenes of the prototype and no comparison: seven screenshots of M2 are archived.', '');
row('E2.8', 'Regression tests: projection regression; import boundary test; party label; partner order.', V, OK,
    'projection.test.js (9 tests), e2_design.test.js (3 tests) (run).', '', 'With the limits of rows §5.2 and E2.7 a.');
row('E2.9', 'Runs: Node suite; replays without deviation; ST: ui, action_hud, trade_hud, party217, continuity_revision smokes WITH verify mode; screenshot run.', V, PART,
    'recherche/abnahme_272/M2_ABNAHME_272.md: 29 modes and the revision smoke on 1.19.1. Not rerun.', 'Verify mode does not run in those smokes (only one call in hub272).', '');
row('E2.10, E3.10, E4.10, E5.10', 'Intermediate commits per stage (E2: C1 projection, C2 composer reads from it, C3 restyle, C4 faults, with C1-C2 and C3 revertible on their own; E3: C1-C4; E4: C1-C3; E5: C1-C3); §8.2: Node suite and both replays at every intermediate commit.', S, NO,
    'git log 5ae062b9..588de253 (run): E2-E5 are one product commit c0867b00, then the contrast fix 19b4e8f5; the smokes came with d409daed.',
    'No intermediate commits: no stage of M2 can be reverted on its own, and "suite and replays at every intermediate commit" shrinks to one run per milestone build.', '');
row('E2.11', 'Personal profile: new build, purely visual and internal; with an own SillyTavern theme the Avereth surfaces still appear in bronze/gold.', V, OK,
    'style.css:237-253 (own tokens, opaque surfaces); fix 19b4e8f5.', '', '');
row('E2.12', 'Diff review: replays unchanged; no handler, no prompt; records not rewritten; foldChat without a start point bit-identical.', V, OK,
    'Row §5.6; src/host.js:97-105; test projection.test.js:145-157 (run).', '', '');

// ---------------------------------------------------------------------------------------------- E3
row('E3.1', 'Goal: Layout A of §6.4; existing panels as panes; quests, inventory, present, character as display with the existing actions.', V, OK,
    'Rows D1, §6.4; src/ui/view/hub.js:231-456; src/action_composer.js:262-305.', '', '');
row('E3.2-3', 'Files: view/hub.js, view/panes/*.js; model/{status,quests,inventory,present}.js; action_composer.js (hook-in, propose()); index.js; style.css. Engine functions as listed (characterRows ... equipmentComparison).', S, DEV,
    'src/ui/view/hub.js; src/ui/model/status.js:4-12, panes.js:5-18; style.css:416-473.', 'No panes directory and one model file for the four display panes (row §5.2); no propose() (row §5.3). hudRows was not needed.', '');
row('E3.4-5', 'New components: hub; propose() as the common action path; pane models. Dependency E2.', S, DEV,
    'src/ui/view/hub.js:231-456; src/ui/model/panes.js; index.js:1050.', 'The common action path is four entry functions before one send gate (row §5.3).', '');
row('E3.6', 'Risks: re-hanging panels breaks their queries or smoke selectors (ids stay); pane covers story or input; tabs wrap at a narrow width; two surfaces in a fight; status bar stands still after system actions.', S, OK,
    'src/action_composer.js:77, 95, 263 (ids kept); style.css:445; row F3; index.js:513.', '', 'The tabs do wrap into two rows at SillyTavern\'s default column width (1180 px screenshots).');
row('E3.7', 'Acceptance: exactly one pane open; nothing opens by itself; status values equal to the fold after every event; lock texts as actionStatusView; full keyboard operation; opening and closing without event or call; input always usable.', V, OK,
    'src/ui/view/hub.js:246, 268-293; src/action_composer.js:306-313; test e3_hub.test.js:29-39 (run). Host hub272_smoke.mjs:54-91 (reported 46/46).', '', 'Every DOM criterion rests on the host smoke alone, which I could not run.');
row('E3.8', 'Regression tests: model tests against archived states; a lifecycle test of §5.5.', V, PART,
    'e3_hub.test.js, five tests (run).', 'No lifecycle test of the hub (row §9).', '');
row('E3.9', 'Runs: Node suite; replays; ST: new hub smoke (tabs, keyboard, swipe, edit, regenerate, reload, chat change, running narration, open world reading), existing HUD smokes; screenshots of all scenes in three widths.', V, PART,
    'tools/st_live/hub272_smoke.mjs: tabs, keyboard, reload, running narration, a late world reading (reported, not rerun).', 'Not in the smoke: swipe, edit, regenerate, a change to another chat. Three widths only for one scene.', '');
row('E3.11', 'Personal profile: new build; operation changes visibly (tabs instead of disclosures); no change of data.', V, OK,
    'Hub state only in memory (src/ui/view/hub.js:255, 299-305); no new setting or chat metadata for it (grep run).', '', '');
row('E3.12', 'Diff review: no double action surface; all actions through propose(); panes read only from the projection; replays unchanged; D1 kept.', V, PART,
    'Rows §6.4, §5.3, §5.4, §5.6, D1.', 'One double entry (item use outside a fight); propose() does not exist as one function.', '');

// ---------------------------------------------------------------------------------------------- E4
row('E4.1', 'Goal: the turn card of §6.5 with a cache of the change models.', V, OK,
    'src/ui/model/turn_changes.js; src/ui/view/turncard.js; src/ui/projection.js:140-165; index.js:1056-1077. Tests e4_turncard.test.js, eight tests (run).', '', 'Two rows of §6.5 fall short: the wording after an arrival (faulty) and quest counters (missing).');
row('E4.2-3', 'Files: model/turn_changes.js; view/turncard.js; projection.js; index.js; style.css. Functions rec, activeMessage, stepsOf, NOT_ARRIVED_RULES, placeName, sceneHandle, formatCoin, itemLabel, deriveCharacter.', S, OK,
    'All five files; style.css:476-481; src/ui/model/turn_changes.js:7-17.', '', 'stepsOf and itemLabel were not needed.');
row('E4.4-5', 'New components: change model; card view. Dependencies: E2; E3 not required.', S, OK,
    'src/ui/model/turn_changes.js:41-153; src/ui/view/turncard.js:5-6, 12-61.', '', '');
row('E4.6', 'Risks: wrong attribution of cause and effect in multi-part turns; card for an inactive revision; system messages between player turn and answer; meta knowledge (chances); SillyTavern re-renders and loses the card.', S, PART,
    'src/ui/view/turncard.js:24-25; index.js:1066-1075; chances only in the details (row F6).', 'The first risk came true in one form: "… – die Ankunft steht noch aus" beside the place of arrival (row §6.5).', '');
row('E4.7', 'Acceptance: User20 M50 as §6.5; no card without content; technical rejections only under details; world reading running and failed visible; card follows swipe, edit, regenerate; at most one pass at load and one re-fold per answer.', V, OK,
    'e4_turncard.test.js:23-37, 52-88, 106-111; projection.test.js:120-143 (run). Edit and swipe by my lifecycle probe (first row of §5.5).', '', '');
row('E4.8', 'Model tests from archived records: User20 M50, PULSE halt, refused arrival, purchase, end of a fight, level-up, contract ready, interrupted rest.', V, PART,
    'e4_turncard.test.js:23-50 (run): M50 with the refused arrival, purchase, level-up with XP, readiness, a completed contract.',
    'No test of a PULSE halt turn (fixture s05_pulse_halt is not used there) and none of an interrupted rest (no archived fixture holds one; the branch "rest interrupted" of turn_changes.js:26 is untested).', 'The halt turn of s05 shows correctly in my run.');
row('E4.9', 'Runs: Node suite; replays; ST: a card smoke with a runtime measurement on a short and the longest archived chat; screenshot run.', V, PART,
    'tools/st_live/hub272_smoke.mjs:119-137, 152-167 (cards drawn, time taken on the 111-message scenario, card follows the world reading); reported.', 'No card smoke of its own, no measurement on the longest archived chat, no threshold.', '');
row('E4.11', 'Personal profile: new build; a setting to switch the card off.', V, OK, 'index.js:41, 858, 898, 1060-1061.', '', '');
row('E4.12', 'Diff review: nothing stored, no display_text changed; no chance shown; the model imports only reading functions; measured values documented.', V, PART,
    'src/ui/view/turncard.js:35-60; src/ui/model/turn_changes.js:7-17; chances only of completed checks in the details.', 'The measured values do not cover the longest archived chat (row §7).', '');

// ---------------------------------------------------------------------------------------------- E5
row('E5.1', 'Goal: background per place by §6.7 and F7; source only the confirmed active place (scene.at of the active revision), never a draft or inactive history.', V, OK,
    'index.js:953-958; src/ui/model/background.js:32-70; rows F7, D6. Tests e5_background.test.js (run).', '', '');
row('E5.2-3', 'Files: model/background.js; view/background_layer.js; index.js; style.css; a reading function in src/v4/settlement.js. Functions lineage, trueDungeonOf, dungeonOf, settlementOf, settlementSize, dayPart, hallOf, campaign seed.', S, OK,
    'All five files; src/v4/settlement.js:67-75; src/ui/model/background.js:10-12; index.js:906.', '', 'The Guild hall is found by the tag guild_hall in the lineage (background.js:55), not by hallOf.');
row('E5.4-5', 'New components: candidate chain; image layer; mapping list in the settings and button "Bild für diesen Ort". Dependency E2.', V, OK,
    'src/ui/model/background.js:32-80; src/ui/view/background_layer.js:23-69; index.js:860-861, 907-945, 956.', '', '');
row('E5.6', 'Risks: parent picture covers gate and inside; missing file causes flicker or network errors; large images; layer covers a hand-picked SillyTavern background; bright images.', S, OK,
    'src/ui/model/background.js:48-53; src/ui/view/background_layer.js:33-37, 55-65 (only files of SillyTavern\'s own list, shown after loading); style.css:239, 250-252. Test e5_background.test.js:90-101 (run).', '', '');
row('E5.7', 'Acceptance: chain right per situation; lock and hand choice win; missing file without visible effect; change on place, part of the day, reload, swipe, chat change; never from a draft; no write but the mapping on a user action; no call. (§6.7: own layer above #bg1, exact file names in jpg, png, webp, no timer.)', V, OK,
    'src/ui/view/background_layer.js:12-30, 46-69; src/ui/model/background.js:73-80; index.js:919-945 (writes only from the settings actions), 1068-1073, 514, 358, 368 (events; a 150 ms debounce only). Tests e5_background.test.js, nine tests (run). Host bg272_smoke.mjs:87-168 (reported 50/50).', '', '');
row('E5.8', 'Model tests per situation: town, village, street, interior, Guild hall, realm halt, wilds, gate, inside, night, evening, own mapping, generated id in two campaigns.', V, OK,
    'e5_background.test.js:21-88 (run).', '', 'The village is a town state moved by hand to loc.marrows_ford (e5_background.test.js:42-44).');
row('E5.9', 'Runs: Node suite; replays; ST: background smoke with generated test images (present, missing, lock, hand choice, campaign change); screenshot run.', V, OK,
    'tools/st_live/bg272_smoke.mjs:16-31, 77 (plain colour pictures written and removed), 87-168. Reported 50/50.', '', 'The run rests on the report; I read the smoke only.');
row('E5.11', 'Personal profile: the player puts images into his own SillyTavern backgrounds folder; the list of names in the patch note; without images nothing changes.', V, OK,
    'src/ui/view/background_layer.js:58; names in recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md:204-216.', '', '');
row('E5.12', 'Diff review: no image in the repository; no SillyTavern setting and no chat metadata written; no prompt touched; replays unchanged.', V, OK,
    'git ls-tree d853050e: no image outside docs/img (run); chatMetadata only read (index.js:957); row §5.6.', '', '');

// ---------------------------------------------------------------------------------------------- texts
const count = (st) => rows.filter((r) => r.status === st).length;
const counts = { vollstaendig: count(OK), sinnvolle_abweichung: count(DEV), teilweise: count(PART), nicht_umgesetzt: count(NO), fehlerhaft: count(BAD), zurueckgestellt: count('zurueckgestellt') };

const summary = [
    `Part soll-e0-e5 (E0, E2, E3, E4, E5 and the common architecture), product at d853050e, tests at 588de253: ${rows.length} rows; ${counts.vollstaendig} complete, ${counts.sinnvolle_abweichung} sensible deviations, ${counts.teilweise} partly, ${counts.nicht_umgesetzt} not implemented, ${counts.fehlerhaft} faulty, ${counts.zurueckgestellt} postponed. Trivially related points of a stage sheet share a row (for example E3.2-3).`,
    'Verified by run: the five UI test files of these stages (34/34), the product\'s tools/ui_perf.mjs, fourteen own read-only probe scripts and one mutation probe in a private copy. Not run: every SillyTavern smoke (no browser in this review); what rests on them is marked "reported".',
    'The binding decisions hold in the code: D1, D2, D3, D5, D6, F3, F6, F7, F12 and GPR4 are implemented; F4 and F11 are met in a different, sensible form. The projection equals the full fold on every prefix of the longest archived chat (843 messages) and of the 33 chats of the modern replay corpus (1899 prefixes), and after edit, swipe and deletion through the host functions.',
    'One fault (R3): the turn card tells a step refused with "arrival pending" as "… – die Ankunft steht noch aus" beside the chip of the place he has just reached; all 10 archived turns with that refusal show it.',
    'Partly: performance was measured on chats of 15, 53 and 127 messages, not on the longest archived chat the plan names (my measurement on it shows nothing slow); the read boundary test is a deny list and stays green when a UI model imports setRec or hiddenWayFinds; verify mode runs in two tests and one smoke; the hub has no lifecycle test and its smoke leaves out swipe, edit, regenerate and a change to another chat; the fixed screenshot set in three widths and the comparison of the 17 scenes do not exist; the logs of the E0 runs are not archived; by code reading the hover, focus and pressed states of buttons inside messages keep the black/white rules of .161; some closed buttons show no reason; older board buttons still act; item use has two entries outside a fight; quest counters are not on the card.',
    'Not implemented: the intermediate commits of the stage sheets. E2 to E5 are one product commit, so no stage of M2 can be reverted on its own.',
    `Product paths are relative to avereth-engine/ at d853050e; test files are under avereth-engine/tests/ui at 588de253. Files: ${OUT_JSON} and ${OUT_MD}; probes in ${P}`,
].join('\n\n');

const concept_assessment = [
    'Does the operating concept work as implemented? Yes for this part. One cached fold feeds the status bar, the tabs and panes, the turn cards and the background; every action ends in the one send gate of the composer, and the turn path folds and checks by itself. E2 to E5 are display only: the product diff of M2 holds no handler and no prompt change beyond the version line of the narrator contract. The models leave the state untouched on 488 archived states.',
    'Where the implementer improved on the plan. (1) Validity of the cache: the plan listed the host events that must invalidate and added a probe of the head; the implementation compares a stamp of every message on every read (0.2 ms at 843 messages), so a missed event cannot show a stale state. In my runs the booking of the player turn, the world reading and an edit were all seen without an invalidate call. (2) Narrow layouts follow the width of the composer, not of the window. (3) turns(pairs, build) gives the one pass over the last twelve turns and keeps the projection free of the card model; only two checkpoints and the models asked for are kept. (4) The background asks only for files SillyTavern itself lists, so a missing picture costs no failing request. (5) The implementer\'s host acceptance and own review found and fixed what the plan had not foreseen: translucent surfaces failing the contrast in light themes, Esc stopping a running generation, an attack about to begin counting as a fight for the tabs, the card following a late world reading.',
    'Where the plan turned out wrong or impractical. (1) The window break points of §6.3 (1100 and 760 px) do not fit SillyTavern: its chat column is about half the window, so on an ordinary desktop the hub is always in its narrow form (bars in two rows, the tab row wrapped into two) and "tabs as symbols below 760 px" never applies; at 1180x900 the open action area takes about 60 % of the height although the pane alone stays within its 46 %. (2) The single propose() with one description object did not survive the three send kinds: there are four entry functions with nearly the same checks and three wordings of one lock, the confirmation is written per button in a 456-line hub.js, and the confirm flag of the type table is dead data. What is really single is the send gate, and that is what protects the game. (3) The performance premise: the plan\'s own table showed that a full fold is cheap, so the continued fold buys little; at 843 messages one continued step costs about 0.6 of a full fold because the 634 KB state is copied three to five times, where the plan expected a fifth. What pays is the revision stamp once per state. "At most three folds per turn" measures the wrong thing: a turn has four changed states and each costs a fold of one or two messages. (4) §6.4 closes tabs during a running narration, §5.5 keeps panes readable; the implementation followed §5.5. (5) §5.5 and §6.3 take it as given that buttons in older board messages are no input surface; that was never true of .270 and still is not. (6) F4 "older HUDs with their time" cannot be done by a style sheet while records stay unwritten; the word "Stand" in front is what CSS can give. (7) The import test as an allow list became a deny list that a new import walks past; no import test sees an option such as hidden: true anyway, so the tests that change hidden state and demand the same display are the protection that counts. (8) The planned order (the cache alone in E2, then stage by stage with intermediate commits) was not followed: E2 to E5 came as one commit. The tests make up for much of it, but the measurement on the longest archived chat, the fixed screenshot set and verify mode in every smoke were dropped on the way.',
    'What to take from the one fault. The card was planned to end turns of misunderstanding ("am I there? is it handed in?"). For the commonest two-step message, "go to X and do Y there", it shows the place of arrival and beside it that the arrival is still pending. The model reads the reason the engine gave before the narration and never looks at what the answer booked: the plan\'s risk "wrong attribution of cause and effect in multi-part turns" names exactly this.',
].join('\n\n');

const result = { part: 'soll-e0-e5', summary, rows, concept_assessment };
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify(result, null, 1));

const cell = (t) => String(t || '').replace(/\|/g, '\\|').replace(/\n+/g, ' ');
const md = [
    '# Target/actual matrix, part soll-e0-e5: E0, E2, E3, E4, E5 and the common architecture',
    '',
    'Product: `d853050e` (checkout p275). Tests: `588de253` (checkout head). Product paths are relative to `avereth-engine/`.',
    '',
    '## Summary',
    '',
    summary,
    '',
    '| status | rows |', '|---|---|', ...Object.entries(counts).map(([k, v]) => `| ${k} | ${v} |`),
    '',
    '## Matrix',
    '',
    '| item | requirement | binding | status | evidence | deviation | note |',
    '|---|---|---|---|---|---|---|',
    ...rows.map((r) => `| ${cell(r.item)} | ${cell(r.requirement)} | ${r.binding} | **${r.status}** | ${cell(r.evidence)} | ${cell(r.deviation)} | ${cell(r.note)} |`),
    '',
    '## Concept assessment',
    '',
    concept_assessment,
    '',
    '## Probes of this part (all read-only on the checkouts)',
    '',
    '| script | what it shows |',
    '|---|---|',
    `| ${P}perf843.mjs | the projection on the 843-message archived chat: folds, times, what is held |`,
    `| ${P}perf_turns.mjs | cost per appended message against a plain full fold (.275 and .270) |`,
    `| ${P}perf_load.mjs | cost of a chat change to the 843-message chat (first read, revision stamp, first cards) |`,
    `| ${P}prefix_equal.mjs | projection equal to the full fold for all 843 prefixes |`,
    `| ${P}prefix_equal_corpus.mjs | the same for the 33 chats of tests/replay/modern (1899 prefixes) |`,
    `| ${P}lifecycle_probe.mjs | edit, swipe, deletion and a broken fold with onEditedV4/onSwipedV4 |`,
    `| ${P}turn_folds.mjs | fold calls of the UI side during one real offline turn of User20 |`,
    `| ${P}inplace_probe.mjs | the documented limit: an event changed in place is not seen |`,
    `| ${P}purity_probe.mjs | every UI model and HTML builder leaves the state unchanged (488 states) |`,
    `| ${P}cards_probe.mjs | turn cards of all 237 archived turns of the fixtures |`,
    `| ${P}cards_s05.mjs | the cards of the PULSE halt scenario |`,
    `| ${P}cards_show.mjs | one full card with its resolutions |`,
    `| ${P}arrival_pending.mjs | the line "die Ankunft steht noch aus" on archived turns |`,
    `| ${P}use_surfaces.mjs | item use offered in two places outside a fight |`,
    '',
].join('\n');
fs.writeFileSync(OUT_MD, md);
console.log(JSON.stringify({ rows: rows.length, counts, json: OUT_JSON, md: OUT_MD, bytes: JSON.stringify(result).length }));
