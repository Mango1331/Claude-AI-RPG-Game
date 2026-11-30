# convert PNG screenshots to JPG into the shots directory of r2-host-verify (PIL); usage: tojpg.py <png>...
import sys, os
from PIL import Image
dst = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/r2-host-verify/shots'
for p in sys.argv[1:]:
    im = Image.open(p).convert('RGB')
    out = os.path.join(dst, os.path.splitext(os.path.basename(p))[0] + '.jpg')
    im.save(out, 'JPEG', quality=82)
    print(out, im.size)
