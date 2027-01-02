"""Run first, before planning: does this workspace have what the quality depends on?  python3 scripts/preflight.py
It prints what is missing and how to add it. The connector checks at the end are for Claude to do with its own tools."""
import os,shutil,subprocess,pathlib,importlib.util as u
bad=0
def ok(name,good,fix):
    global bad;bad+=not good;print(('ok       ' if good else 'MISSING  ')+name+('' if good else '   -> '+fix))
for b,f in(('node','install Node.js'),('prettier','npm i -g prettier'),('ffmpeg','install ffmpeg'),('ffprobe','install ffmpeg')): ok(b,shutil.which(b) is not None,f)
# jsdom may be in this folder or installed for the whole computer (npm root -g), which node only finds through NODE_PATH
g=subprocess.run(['npm','root','-g'],capture_output=True,text=True).stdout.strip() if shutil.which('npm') else ''
env={**os.environ,'NODE_PATH':os.pathsep.join(x for x in(os.environ.get('NODE_PATH',''),g) if x)}
r=subprocess.run(['node','-e',"require('jsdom')"],capture_output=True,env=env) if shutil.which('node') else None
if r and r.returncode==0 and subprocess.run(['node','-e',"require('jsdom')"],capture_output=True).returncode: print('         (jsdom is installed for the whole computer: run  export NODE_PATH=$(npm root -g)  before building)')
ok('jsdom',bool(r) and r.returncode==0,'npm i jsdom (in the working folder)')
for m,p in(('playwright','playwright'),('PIL','pillow'),('cv2','opencv-python-headless'),('numpy','numpy'),('soundfile','soundfile')): ok(m,u.find_spec(m) is not None,f'pip install {p} --break-system-packages')
try:
    from playwright.sync_api import sync_playwright as P
    with P() as p: p.chromium.launch().close()
    ok('Chromium',True,'')
except Exception: ok('Chromium',False,'playwright install chromium')
# fc-list doesn't exist on a Mac: read the names in its font folders instead
fonts=subprocess.run(['fc-list'],capture_output=True,text=True).stdout if shutil.which('fc-list') else '\n'.join(p.name for d in('~/Library/Fonts','/Library/Fonts','/System/Library/Fonts','~/.fonts') for p in pathlib.Path(d).expanduser().rglob('*') if p.suffix.lower() in('.otf','.ttf','.ttc'))
ok('Inter font (all the videos use it)','Inter' in fonts,'npm i @fontsource/inter and copy its files to ~/.fonts, then fc-cache -f; without it the videos look different')
ok('FreeSerif font (Hindi text in pictures)','FreeSerif' in fonts,'install fonts-freefont-otf')
print(f'\n{bad} missing' if bad else '\nWorkspace ready')
print('''
Now check these with your own tools, and tell the person in one short message about any that fail:
1. Higgsfield is connected, and its balance covers the week (about 2 credits per video).
2. Grady is in list_voices, with the voice_id from class-video.md, section 5.
3. The Claude desktop app is linked and the folder with the class recording is connected.
4. You can start agents and create artifacts.
5. The class recording is there. Without a transcript the week comes out generic: ask whether they have one or you should make it from the recording (intake.md, step 1).
6. Which Claude model is in use. Draft 17 was made with Claude Opus 5.6. A smaller model gives weaker planning and drawings: say so once.''')
