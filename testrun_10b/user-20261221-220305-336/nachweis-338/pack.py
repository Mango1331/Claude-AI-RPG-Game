"""Reproducible installer from the archived tree plus import files; run from avereth-engine."""
import subprocess as sp,json,hashlib,zipfile,sys,re,os,datetime
from pathlib import Path
def git(*args):return sp.check_output(['git',*args])
head=git('rev-parse','HEAD').decode().strip()
assert not git('status','--porcelain')
files=git('ls-tree','-rz','--full-tree',head).split(b'\0')
tracked={r.split(b'\t')[1].decode():r.split(b'\t')[0].split()[2].decode() for r in files if r and r.split(b'\t')[1].startswith(b'avereth-engine/')}
assert all(k.startswith('avereth-engine/')for k in tracked)
timestamp=datetime.datetime.fromtimestamp(int(git('show','-s','--format=%ct',head)),tz=datetime.timezone.utc).timetuple()[:6]
ver=json.load(open('manifest.json'))['version']
assert json.load(open('package.json'))['version']==ver and ver in Path('src/util.js').read_text()
zipname=Path(sys.argv[1])/('Avereth-'+ver+'-'+head[:8]+'.zip')
card='Avereth .338'
world='Avereth World Lore 338'
preset='Avereth Narrator V4'
text=Path('content/narrator/Avereth_Narrator_Contract_v4.txt').read_text()
greeting=json.loads(sp.check_output(['node','--input-type=module','-e',"import {FALLBACK_GREETING as first} from './tools/st_live/live/profile.mjs';console.log(JSON.stringify(first))"]))
fields=dict(name=card,description=text,personality='',scenario='',first_mes=greeting,mes_example='')
obj=dict(spec='chara_card_v2',spec_version='2.0',**fields,data=dict(**fields,creator_notes='A0 .338 · Glassmere, Caelreth',system_prompt='',post_history_instructions='',alternate_greetings=[],tags=[],creator='',character_version=ver,extensions=dict(world=world)))
manual=f"""# Avereth {ver} für SillyTavern Desktop

Kandidat auf experiment/211-openrouter-helper-single-runner · {head}
A0 .338 mit Gruppenreaktion und PULSE B. Technischer Kandidat für den persönlichen Usertest.

1. Das ZIP außerhalb von ST entpacken. Eine gesonderte ST-Installation oder ein leeres Profil benutzen. ST beenden. Den vollständigen Ordner avereth-engine nach `SillyTavern/data/<user>/extensions/` kopieren. Im Standardprofil liegt die Datei danach unter `SillyTavern/data/default-user/extensions/avereth-engine/manifest.json`. Kein Überschreiben des alten Ordners. ST starten und Seite neu laden.
2. Unter Import zuerst das Weltbuch „{world}.json“ in World Info und dann die Charakterkarte „{card}.json“ über den Charakterimport laden. Die Karte verweist auf „{world}“. Die Zuordnung prüfen und nur bei fehlendem Eintrag von Hand setzen. Kein zweites globales Avereth-Weltbuch aktivieren.
3. Das Chat-Completion-Preset „{preset}.json“ importieren und wählen. Eigene Verbindung in ST konfigurieren. Im früher getesteten OpenRouter-Custom-Profil mit z-ai/glm-5.3-flash wurde der zusätzliche Body-Eintrag `reasoning_effort: low` benötigt. Keine Zugangsdaten enthalten. Eigene Anbietergebühren sind möglich.
4. Persona Alaric anlegen oder auswählen. Mit der neuen Karte einen neuen Chat beginnen. Der mitgelieferte Start in Glassmere ist die neutrale Begrüßung aus der isolierten Testinstallation. Eine eigene gültige Startnachricht ist möglich. Der Erzählervertrag D2 ist in der Karte enthalten.
5. Version im Erweiterungsmenü prüfen, Klasse und Startstil wählen. Nach dem ersten Spielzug speichern, neu laden und Charakter, Ort und Bühne prüfen. Kein automatisches Umschreiben früherer Kampagnen. Bei einem Timeout zuerst den Anbieter prüfen. Allow one request… reserviert einen Versuch. Apply again liest die letzte Antwort erneut. Rein lokale Angriffe ohne Begleittext oder Erzählung bleiben bei abgeschlossener Buchung möglich.

Die drei Importdateien enthalten dieselben Inhalte wie Vertrag, Weltbuch und V4-Preset im Produktordner. Die Erweiterung enthält die integrierten Bühnenmedien. Zusätzliche externe Musik und Atmosphärenmedien sowie ST selbst gehören nicht zum Paket.
"""
extras={'START.md':manual.encode(),'Import/'+card+'.json':json.dumps(obj,ensure_ascii=False,indent=2).encode(),'Import/'+world+'.json':Path('lorebook/Avereth_World_Lore_v0.15.json').read_bytes(),'Import/'+preset+'.json':Path('presets/'+preset+'.json').read_bytes()}
with zipfile.ZipFile(zipname,'w')as z:
 for k in sorted([*tracked,*extras]):
  raw=extras[k] if k in extras else (Path('..')/k).read_bytes()
  if k in tracked:assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()==tracked[k]
  assert not re.search(rb'sk-or-v1-[0-9a-zA-Z]{10,}|Bearer [a-zA-Z0-9._-]{20,}|-----BEGIN (RSA |OPENSSH )?PRIVATE KEY-----',raw),k
  item=zipfile.ZipInfo(k,timestamp)
  item.create_system=3
  item.external_attr=(0o100755 if k in tracked and os.access(Path('..')/k,os.X_OK) else 0o100644)<<16
  z.writestr(item,raw,compress_type=zipfile.ZIP_DEFLATED,compresslevel=5)
with zipfile.ZipFile(zipname)as z:
 assert not z.testzip() and len(z.namelist())==len(tracked)+len(extras)
 for k in extras:
  if k.endswith('json'):json.loads(z.read(k))
 assert json.loads(z.read('Import/'+card+'.json'))['data']['description']==z.read('avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt').decode()
 print(json.dumps(dict(commit=head,version=ver,name=zipname.name,files=len(tracked),extras=list(extras),bytes=zipname.stat().st_size,sha256=hashlib.sha256(zipname.read_bytes()).hexdigest(),allGitBlobsMatch=True,crcOK=True),indent=2))
