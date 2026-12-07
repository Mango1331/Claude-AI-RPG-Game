"""Audit itemised product paths against the immutable regular reference."""
import subprocess,json,sys
from pathlib import Path
branch, candidate, dest=sys.argv[1:]
original='851f6278268222d7be73aa454c069f900884486c'
def git(*args):return subprocess.check_output(['git','-C',branch,*args],text=True).strip()
changed=git('diff','--name-only',original,candidate).splitlines()
assets=[p for p in changed if p.startswith(('avereth-engine/content/','avereth-engine/presets/','lorebook/','characters/')) or p.endswith(('manifest.json','package.json','.png'))]
contracts=['avereth-engine/content/commands.json','avereth-engine/content/deltas.json']
commit=git('rev-parse',candidate)
data={'reference':original,'candidate':commit,'sourceTree':git('rev-parse',commit+':avereth-engine/src'),'changedPaths':changed,'contentOrVersionPaths':assets,'outsideModelContracts':[p for p in assets if p not in contracts],'firstParentSinceA1':git('log','--format=%H %s','b304f651..'+commit).splitlines()}
Path(dest).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
if data['outsideModelContracts']:raise SystemExit('Gemeldete Inhaltspfade einzeln prüfen')
