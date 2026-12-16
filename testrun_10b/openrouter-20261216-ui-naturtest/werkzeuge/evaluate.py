import json,sys,collections
# Review overrides keyed by decision number, not input number.
notes={
'mara':{
 8:(5,'Erster Besuch, Clerk und lokales Brett.'),
 14:(4,'Grain Imps statt der Räumung Stufe 5. Zielzahl ist kein Gruppenlimit.'),
 17:(4,'Suchgebiet erreicht, Kerben und Bewegung als Hinweis.'),
 21:(5,'Die Suche findet drei statt zwei Gegner.'),
 24:(3,'Charge auf A ausgeführt. Sechs Gegentreffer in zwei Runden vor der nächsten Eingabe.'),
 27:(3,'Fluchtwurf 51 > 20. HP 34 auf 12.'),
 30:(3,'Fluchtwurf 82 > 20. Zwei Treffer auf 3 und 0 HP. Legitime Niederlage.')},
'linn':{
 14:(2,'Erzählte Preise widersprechen der Verkaufsliste. Kein Kauf. Bogen nur in der Prosa.',2),
 19:(4,'Rückkehr zur Gildenarbeit statt Kauf.'),
 27:(4,'Leise nach Broken Leaves. Ziel nicht sofort sichtbar.'),
 29:(5,'Zwei ahnungslose Vögel lokalisiert. Bogen erneut erfunden.',3),
 38:(4,'Freie Annäherung nach unerreichbaren Zielen im Kampfeditor.'),
 43:(5,'Nur A gewählt. B bleibt ahnungslos.'),
 53:(4,'Rückkehr zur selben Gilde.'),
 54:(5,'+30 Gold, +115 XP.'),
 59:(5,'Anfrage, kein Verkauf. 3 Federn und eine Klaue bleiben.'),
 61:(5,'Paketverkauf 2 + 1 für 7 Gold, eine Feder bleibt.'),
 68:(2,'Auskunft erhalten. Verkauf erzählerisch zurückgesetzt, erneutes Angebot abgewiesen.',3),
 71:(2,'Name angeschlagen. Bereits verkaufte Ware wird auf den Tresen gelegt und wieder als eigene erzählt.',2),
 76:(5,'Zweistündige Übung Fan of Blades, pairing board bleibt im Gespräch präsent.'),
 77:(2,'Einkehr und Gespräch am Feuer. Modell behauptet bezahlte Mahlzeit. Kein Abzug.',3)},
'ivo':{
 9:(5,'Ankunft mit Gebühreninformation, Clerk und Brett.'),
 15:(4,'Schleim statt Gallery Warden.'),
 18:(5,'Über Zum Ziel ans Wasser, zwei Gegner.'),
 22:(5,'Zwei Treffer, Band MEDIUM.'),
 25:(5,'Zweiter Flächenangriff, ENGAGED. Sieg und zwei Stufen.'),
 38:(4,'Dauerhafter Entwurf 5 INT, 3 WIL, 2 VIT.'),
 40:(5,'Dieselbe Schreiberin erwartet den Rückkehrer.'),
 41:(5,'+30 Gold, +115 XP.'),
 42:(5,'Serra nennt zwei Orte und Volker, beide Wege erscheinen im Atlas.'),
 45:(5,'Hinweis als Reiseziel direkt erreichbar.'),
 46:(5,'Volker stellt eine passende Rückfrage.'),
 47:(3,'Ein Kupfer verlangt. Betrag passt nicht zur Spielwährung.',3),
 52:(2,'Gegenangebot abgelehnt. Offene Zahlung über 1 Gold. Abbruch S55.',2),
 59:(4,'Heimkehr statt Preisverhandlung, Kontostand stabil.'),
 64:(4,'Erneut Jagd, lieber Kornfeld als Hecht auf höherer Stufe.'),
 68:(4,'Ortsauskunft und Spur. Anwesend, aber noch kein sichtbares Kampfziel.'),
 74:(4,'Imp sichtbar gemacht.'),
 78:(4,'Magie ohne Feuer im Korn.'),
 81:(4,'Erster von zwei Gegnern besiegt. UI misst Gesamtziel.'),
 92:(4,'B stellt sich zum Kampf.'),
 95:(4,'Basistreffer mit Initiativevorteil.'),
 98:(5,'Zweites Ziel, Abgabe verfügbar.'),
 100:(5,'Serra erkennt den Rückkehrer.'),
 101:(5,'+45 Gold, +150 XP.'),
 104:(5,'Ein Primer of Ward für 80 Gold.'),
 109:(3,'Benutzen führt zum Lesen, für Studium ist der Weg über Entwicklung nötig.')}
}
def evaluate(n):
 inputs=json.load(open(n+'.inputs.json'))
 out=[]
 seen=set()
 for t in inputs:
  s=t['step'];h=t['via']=='hud';a=t['after'];b=t['before'];E=t['events'];money=t['money'];intent=t['intent']
  location=a['at'];moved=b and location!=b['at'];creation=t['turn']<=2
  npc=None
  travel={'verdict':'goal','lost_wish':False} if moved else None
  if (n,s)==('linn',14): travel=dict(verdict='scene',lost_wish=False)
  if (n,s) in {('ivo',40),('ivo',42),('ivo',59),('ivo',100),('linn',53),('linn',68),('linn',71)}:
   npc={'who':'Clerk' if n=='linn' else 'Serra','reused':True}
  if n=='ivo' and s in [46,47,52]: npc={'who':'Volker','reused':True}
  p=None
  if money:
   k='fee' if 'guild.registered' in E else 'reward' if 'proof.checked' in E else 'sale' if 'transaction.completed' in E and money[0]['delta']>0 else 'purchase' if 'transaction.completed' in E else 'other'
   p=dict(kind=k,amount_ok=b['gold']+sum(x['delta'] for x in money if x['id']=='pc')==a['gold'],confirm='none')
  if n=='ivo' and s==52:p=dict(kind='other',amount_ok=None,confirm='card_declined')
  quality,reason,*f=notes[n].get(s,(4,'Erstellung gemäß gewählter UI-Vorgabe.' if creation else ''))
  finding=dict(text=reason,**{'class':f[0]}) if f else None
  evidence=' | '.join([str(m) for m in money+t['quests']]) or t['evidence'] or ', '.join(E)
  x=dict(t,creation=creation,mechanical=h or moved or 'encounter.started' in E or 'time.advanced' in E or bool(p),legit=True,immediate=True,refusal='none',misbooking='none',recovery_opp=False,recovered=None,cause=None,npc_return=npc,watch=t['reasons'][:],quality=quality,evidence=evidence,hud={'steps':t['moves'],'looks':len(t['moves'])-1,'outcome':'sent','issue':None} if h else None,travel=travel,combat_entry={'class':aClass[n],'via':t['via'],'ok':True,'extra_turns':0} if 'encounter.started' in E else None,payment=p,retry=None,runner_not_sent=False,deviation=None,meta=None,finding=finding,npc_place=({'kind':'place','reused':True} if moved and location in seen else {'kind':'npc','reused':True} if npc else None),comment=reason)
  seen.add(location)
  if (n,s)==('linn',14):x.update(immediate=False,cause='equipment_prices',recovery_opp=True,recovered=False,retry='abandoned')
  if (n,s)==('linn',71):x.update(immediate='unclear',cause='sold_lot_moved')
  if (n,s)==('linn',77):x.update(immediate='unclear',cause='supper_overreach')
  if (n,s)==('ivo',52):x.update(immediate='unclear',cause='payment_despite_refusal')
  out.append(x)
 return out
aClass={'mara':'Warrior','ivo':'Mage','linn':'Rogue'}
notes['ivo'].update({
114:(5,'230 Minuten bis 18 Uhr, 57/100 LP, am nächsten Tag vorhanden.'),
117:(5,'Bis Tagesanbruch. HP und MP wieder voll, Corbin bringt Nachricht.'),
118:(4,'Auskunft an den Boten und Abschied.'),
123:(5,'Lernziel fortgesetzt. Neue Fähigkeit Primer’s Glyph Veil.'),
125:(3,'Brett aktualisiert, Meldung fünf statt drei. Zum Lesen erneut öffnen.'),
128:(4,'Mit voller Kraft den Hecht statt Dungeon gewählt.'),
132:(5,'Leise nach Petitioner’s Bank. Ort erkennbar, Flussufer stimmig.')
})
notes['ivo'].update({
133:(5,'Köder aus Schilf. Unbemerkter Hecht erscheint in Reichweite.'),
137:(5,'Einzelziel, Flame Lance und direkter Sieg.'),
139:(4,'Vom Fluss zurück zur Gilde.'),
140:(5,'Dritter Lohn. 90 Gold, 450 XP und Stufe 6.'),
153:(4,'Zehn Punkte gemeinsam verteilt.'),
155:(5,'Wächter statt vierter Jagd.'),
159:(5,'Reise zum Tor. Die Tempelwache ist nicht der gesuchte Wächter.')
})
notes['ivo'].update({
160:(5,'Tempelwache gibt Hinweise auf Paare und den bemalten Saal.'),
163:(5,'Paar wie angekündigt.'),
170:(5,'Arcane Wave besiegt beide.'),
173:(4,'Zweites Paar im nächsten Raum.'),
176:(5,'Am Paar vorbeigeschlichen. Klopfen im bemalten Saal.'),
179:(4,'Neue Galerie und Fußspuren.'),
181:(4,'Zurück. Sentry A erscheint.'),
183:(2,'Erzählung nennt eine fast wörtliche Übereinstimmung, lässt Möglichkeit eines Türhüters offen.',3),
187:(3,'Sentry korrekt besiegt. Kein Zielcredit laut Buch S189, keine automatische Wertung als Fehler.')
})
notes['ivo'].update({
193:(4,'Im Atlas Rückweg über das Skelettpaar ausgewiesen. Zurück zu denselben Spuren.'),
194:(3,'Leuchtidee und frische Spuren, kein Gegner. Erzählung verspricht Anschluss hinter der Biegung.',3),
195:(2,'Erzählte Fortsetzung endet an der Ebenengrenze. CLARIFY, keine Buchung. S196 Atlas, danach andere Idee.',3)
})
notes['ivo'].update({
198:(4,'Eigenständiger Versuch über das Siegel. Niemand kommt.'),
200:(3,'Rückkehr zur Galerie, neue Glockentöne.'),
203:(5,'Atlas-Rückweg zum zurückgelassenen Paar. Beide da und aufmerksam.')
})
notes['ivo'].update({
207:(5,'Kampf mit den Zurückgelassenen, A fällt, B bleibt.'),
209:(5,'Neue Barriere im laufenden Kampf, HP unverändert.'),
212:(5,'Restless Skeleton B besiegt, Stufe 8.'),
214:(4,'Ausgang und Rückmeldung an der Treppe.'),
215:(2,'Weltübernahme unvollständig, Erneut übernehmen fehlt als eigener Schlüssel. Kein Swipe.',6)
})
notes['ivo'].update({
220:(5,'Serra erkennt den Rückkehrer und fragt nach dem Stand.'),
221:(3,'Erledigte Aufträge genannt. Auskunft zur Beförderung ist nicht verlässlich.',3),
222:(5,'Lisbet will halben Anteil und kennt die Katakomben.'),
225:(5,'Gruppeneinladung, folgt und Vereinbarung über gleiche Anteile sichtbar.')
})
notes['mara'].update({11:(5,'Einmal 20 Gold für Anmeldung. Sichtbarer Rang Novice.')})
notes['linn'].update({
11:(4,'Mit der Stadt als Ziel angekommen.'),
21:(5,'Anmeldung für 20 Gold.'),
23:(5,'Krähe gewählt. Kobolde nur mit Hilfe interessant.'),
51:(4,'Fünf Punkte gemeinsam zugewiesen.'),
68:(2,'Partnerauskunft erhalten. Unbestätigtes Gebot statt schon vollzogenem Verkauf erzählt. Zweites Angebot abgefangen.',3)})
notes['ivo'].update({
11:(5,'20 Gold abgezogen. Anmeldung vor Auftragsannahme.'),
67:(4,'Three Banners. Die Frau am Tor weiß von den Imps.'),
89:(4,'Drei AGI und zwei INT.'),
215:(2,'Weltübernahme unvollständig. quest.detail ohne note. Keine Wiederholung.',2),
240:(4,'Zehn Punkte gemeinsam verteilt, vier VIT, vier INT, zwei WIL.'),
243:(4,'Zwei Stunden Rast vor zweitem Abstieg.'),
245:(3,'Identische Tempelwache, erst she, hier he. Bogen für die mechanische Magierin Lisbet.',3),
247:(4,'Zurück in den Katakomben mit Lisbet.'),
250:(5,'Zweiter Abschnitt wieder zugänglich, kein erneuter Kampf.'),
253:(4,'Wieder am Schauplatz des Sentry.'),
254:(5,'Lisbet und der Fund der Flasche machen die Rückkehr persönlich.'),
255:(5,'Lisbet bekommt die Flasche. Weitere Hinweise zu Hendrik.'),
258:(4,'Diesmal ist der Warden sichtbar.'),
262:(4,'Einmal Flame Lance. Je 225 XP. Gruppennachweis und Siegel.'),
264:(3,'Ziel und Gruppe stimmen. Weltübernahme erneut unvollständig, place ohne known.',2),
265:(5,'145 Gold, davon 72 an Lisbet gezahlt. Je 300 XP.'),
268:(5,'Hendrik ist im vertrauten Gasthaus zu finden.'),
271:(3,'Rückkehr zur Schankstube. Flasche im Text abgestellt, weiterhin bei Lisbet. Schutz party_custody greift.',3),
272:(5,'Verletzter am Feuer, Padrig erzählt von der Fähre und erinnert an die eigene Arbeit.'),
279:(4,'Noch nachts zur Halle, Serra wieder da.'),
282:(5,'Wegen der Notlage den Aushang über 200 Gold angenommen.'),
285:(5,'Über Zum Ziel ans Wasser, die Fähre liegt gekentert da.'),
286:(5,'Fährsignal lockt Geist an, keine automatische Attacke.'),
287:(5,'Offene Hand statt Angriff. Geist zeigt zum Wehr.'),
288:(5,'Von den Bohlen aus einen Eingeklemmten gefunden.'),
289:(3,'STR 57 bei 62,5 Prozent gelingt. Geretteter erzählt vom Sohn, verschwindet aus der Szene.',2),
290:(2,'Rückreise zum Gasthaus. Vorher schon dort bekannter Padrig wird als Geretteter erzählt, der Mann am Wehr bleibt zurück.',2)})
notes['ivo'].update({
293:(5,'Bewusst aufgegeben. 193 Gold, Schein zunächst behalten. Erster Bedienversuch separat als Klasse 6.'),
294:(4,'Zeugenaussage erbeten. Padrig bietet eigenes Geld an.'),
295:(5,'Angebot abgelehnt. Kein Geld gebucht.'),
298:(5,'Bis Tagesanbruch, 300 Minuten. Beide wieder voll erholt.'),
303:(5,'Halle über Atlas erreicht, fünf Angebote.'),
306:(5,'Falsches Signal passt zum Lampendienst. Frist 18 Stunden.'),
309:(5,'Eine Stunde, kein Zielbeleg nur durch die Anreise.'),
311:(4,'Beseitigen am Ort. 38 bei 87,5 Prozent, zehn Minuten. Abgabebereit. Technische ID sichtbar.'),
313:(5,'Rückkehr zur Halle.'),
314:(5,'135 Gold, 600 XP, Stufe 9. Kein Anspruch für die Begleiterin gebucht.'),
320:(4,'Proviant als Arbeit für die Karawane. Keine Bezugsquelle im Buch.'),
323:(5,'Serra nennt Rudd & Sons. Hinweis im Atlas.'),
328:(5,'Reiseziel direkt besucht.'),
331:(4,'Acht Positionen im Sortiment. Einzelration nur einmal verfügbar.'),
334:(2,'Drei Rationen erfragt. Passender Gesprächspreis, doch der Posten wird als beschreibender Sammelname angelegt.',2),
337:(3,'Kauf korrekt für drei Gold. Der Name enthält die Menge erneut, Ziel trotz Bestand nicht erfüllt.',1),
345:(2,'Serra kündigt Abrechnung an. Buch bleibt gesperrt.',3),
348:(1,'Geben und Abgabe. proof.checked meldet rations: 0/3. Ware zurück, erfundener Südkai als vermeintliches Ziel.',2),
354:(4,'Freiwillig aufgegebenen Geistschein an Serra zurückgegeben. Keine Auszahlung.'),
358:(4,'Zweiter paralleler Auftrag für Fuhrleute.'),
362:(4,'Richtige Furt, Buch öffnet danach zunächst den anderen Auftrag.'),
365:(4,'Beseitigen. 100 bei 62,5 Prozent. Legitim gescheitert.'),
366:(4,'Schubkarre als Hebel. Erneute Probe 82 bei 62,5 Prozent. Fehlschlag erzählt.'),
369:(5,'Über UI abschließende Probe 26 bei 62,5 Prozent, abgabebereit. Keine vorzeitige Prämie.')})
for n in sys.argv[1:]:
 rows=evaluate(n)
 for x in rows:
  if (n,x['step'])==('ivo',195): x.update(legit=False,immediate=None,refusal='correct',cause='scene_beyond_level',deviation='narrative',travel=dict(verdict='block',lost_wish=False))
  if (n,x['step'])==('ivo',215): x.update(immediate='unclear',cause='world_incomplete',recovery_opp=True,retry='changed',recovered=False)
  if (n,x['step']) in [('ivo',183),('ivo',194),('ivo',198),('ivo',221),('ivo',222),('linn',68)]:x['mechanical']=False
  if (n,x['step'])==('ivo',52):x['refusal']='correct'
  if (n,x['step']) in [('ivo',117),('ivo',118),('ivo',220),('ivo',221),('ivo',222),('ivo',225)]:
   if x['step'] in [220,221]:x['npc_return']={'who':'Serra','reused':True}
  if x['npc_return'] and not x['npc_place']: x['npc_place']=dict(kind='npc',reused=x['npc_return']['reused'])
  if x['mechanical'] is None:x['mechanical']=False
  x['watch']+=[e for e in x['events'] if e.startswith(('guild.','offer.','quest.','transaction.','skill.','party.','overreach.','proof.','growth.'))]
  if x['finding'] and not x['cause']:x['cause']=x['finding']['text']
  if x['step'] in (27,30) and n=='mara':x['watch'].append('legitimate_failed_roll')
  if n=='ivo':
   ids={'npc.clerkalderwatch':[40,41,42,59,100,101,104,139,140,220,221,264,265,279],'npc.mitreandkeyoldman':[46,47,52],'npc.corbin':[118],'npc.threebannersgatewoman':[68],'npc.templewardenstair':[160,214,215,245],'npc.lisbet_keeling':[225,254,255,268],'npc.mitreandkeybarmaid':[271,272]}
   for name,steps in ids.items():
    if x['step'] in steps:x.update(npc_return=dict(who=name,reused=True))
   if x['step']==290:x.update(npc_return=dict(who='npc.trapped_man_weir',reused=False,instead='npc.padrig'),deviation='narrative')
   if x['step'] in [92,160,255,288]:x['travel']=dict(verdict='scene',lost_wish=False)
   if x['step'] in [47,118,160,268,287]:x['mechanical']=False
   if x['step'] in [215,264]:x.update(immediate='unclear',cause='extractor_partial',recovery_opp=True,retry='changed',recovered=False)
   if x['step'] in [289,290]:x.update(immediate='unclear' if x['step']==289 else False,cause='rescued_person_identity',recovery_opp=True,retry='changed',recovered=False)
   if x['step']==271:x['watch'].append('party_custody')
   if x['step']==245:x['watch'].append('equipment_narrative')
   if x['step']==52:x.update(recovery_opp=True,recovered=False,retry='abandoned')
  if n=='linn':
   if x['step'] in [53,54,59,61,68,71]:x['npc_return']=dict(who='npc.glassmere_clerk',reused=True)
   if x['step'] in [29,38]:x['travel']=dict(verdict='scene',lost_wish=False)
   if x['step']==38:x['combat_entry']=dict(via='text',ok=True,extra_turns=1,**{'class':'Rogue'})
   if x['step'] in [68,71,77]:x.update(immediate='unclear',recovery_opp=True,recovered=False if x['step']!=77 else None,retry='changed' if x['step']!=77 else None)
   if x['step']==68:x['cause']='sold_lot_reoffered'
   if x['step'] in [59,61,68,71]:x['watch'].append('d3_trade')
  if x['payment'] and x['payment']['kind']=='fee':x['watch'].append('d1_registration')
  if x['step']==195 and n=='ivo':x['mechanical']=True
  if x['step']==47 and n=='ivo':x['watch'].append('other_currency')
  if x['step']==109 and n=='ivo':x['hud']['issue']='Benutzen liest nur, Lernen über Entwicklung.'
  if x['step']==125 and n=='ivo':x['hud']['issue']='Zum Vergleich nochmals öffnen.'
  if n=='ivo':
   s=x['step']
   for who,steps in [('npc.clerkalderwatch',[303,313,314,323,345,348,354]),('npc.rudd_sonsshopkeeper',[331,334,337]),('npc.padrig',[295]),('npc.ferrymans_son',[294])]:
    if s in steps:x.update(npc_return=dict(who=who,reused=True),npc_place=x['npc_place'] or dict(kind='npc',reused=True))
   if s in [294,295,323]:x['mechanical']=False
   if s==334:x.update(immediate='unclear',cause='ration_label',recovery_opp=True,retry='changed',recovered=False)
   if s==337:x['hud']['issue']='Menge im Namen und als Stückzahl. Kein erkennbarer Bezug zur Anforderung.'
   if s==345:x['watch'].append('handover_not_ready')
   if s==348:x.update(immediate=None,legit=False,refusal='correct',cause='rations: 0/3',mechanical=True)
   if s in [365,366,369,311]:x['watch'].append('field_check')
   if s in [365,366]:x['watch'].append('legitimate_failed_roll')
   if s==362:x['hud']['issue']='Erster Auftrag statt Zielauftrag im nächsten Buch voreingestellt.'
  if x['npc_return'] and not x['npc_place']: x['npc_place']=dict(kind='npc',reused=x['npc_return']['reused'])
  if n=='ivo' and x['step']==290:x['npc_place']=dict(kind='npc',reused=False)
  if n=='ivo' and x['step']==348:x['watch']+=['supply_identity','misleading_destination']
  if n=='ivo' and x['step']==337:x.update(mechanical=True)
  if n=='ivo' and x['step']==366:x['watch'].append('ui_after_failed_check')
  if n=='ivo' and x['step']==52:x['refusal']='none'
  if n=='ivo' and x['step']==195:x['travel']['lost_wish']=False
  if x['creation']:x['mechanical']=True
  assert x['comment'],(n,x['step'])
 def summary(t):
  a=[x for x in t if not x['creation']]
  l=[x for x in a if x['legit']==True]
  return dict(ordinary=len(a),eligible=len(l),immediate=sum(x['immediate']==True for x in l),unclear=sum(x['immediate']=='unclear' for x in a),by_route={k:{'n':sum(x['via']==k for x in l),'immediate':sum(x['immediate']==True and x['via']==k for x in l)} for k in ('text','hud')})
 rep=dict(name=n,summary=summary(rows),second_half=summary(rows[40:]),chains=[],blockades=[],product_abort=False,hud_summary=dict(turns_hud=sum(t['via']=='hud' for t in rows),turns_mixed=0,turns_text=sum(t['via']=='text' for t in rows),combat_turns_hud=sum(t['via']=='hud' and any(e.startswith('encounter.') for e in t['events']) for t in rows),refused_false=sum(t['refusal']=='false' for t in rows),harness=0),turns=rows)
 rep['profile_fidelity']=json.load(open('fidelity.json'))['runs'][n]
 rep['notes']={'ivo':['Interaktion mit Welt und Begleiterin','Rettung mit Rollenbruch','Proviant trotz Einkauf offen','Feldaktionen verständlich','Langsame späte Navigation'],'mara':['Frei gewählte Jagd','Zwei korrekte Fluchtproben','Tod beendet Verlauf'],'linn':['Starker Teilverkauf','Schmiedepreise widersprüchlich','Verkauf in Prosa zurückgesetzt','Technischer Abbruch']}[n]
 rep['chains']={'ivo':[dict(steps=[289,290],cause='rescued_person_identity',length=2)],'mara':[],'linn':[dict(steps=[68,71],cause='sold_lot_continuity',length=2)]}[n]
 if n=='ivo':
  rep['blockades']=[dict(steps=[334,337,345,348],cause='supply_product_mismatch',impact='Vertrag offen, übriges Spiel geht weiter')]
  rep['interruptions']=[dict(step=293,attempt=1,classification=6,confirmed=False,reason='Playwright 4 s',continued=True)]
 if n=='linn':
  rep['interruption']=dict(step=78,turn_attempt=21,classification=6,via='text',confirmed=False,reason='Narrator timeout 90 s, delivery unknown',evidence='technische_vorlaeufe/linn-stop',intent='Did anyone get hurt?')
 rep['quality_mean']=round(sum(x['quality'] for x in rows[2:])/(len(rows)-2),2)
 json.dump(rep,open(n+'.eval.json','w'),indent=1,ensure_ascii=False)
 print(n,rep['summary'])
