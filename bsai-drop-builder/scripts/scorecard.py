"""The checklist that goes with every draft. It runs the checks itself; nobody fills in the script part by hand.
Usage: python3 scripts/scorecard.py <week folder> <draft no> [--ban "word,word"] [--out review]
Writes <out>/scorecard.html (send it with the draft), <out>/packet.txt (for the reviewer), <out>/strips/*.png,
<out>/compare_<video>.jpg (approved look on top, this week's video below), and prints the summary for the reply.
Slow part (playing every day at three sizes) is saved as it goes: if it is cut off, run the same command again.

Judged rules come from <out>/review.json, written by the REVIEWER, never by whoever built the drops:
  {"build":"<build id from packet.txt>","items":{"V1":{"result":"pass","evidence":"sat1.mp4 opens: 'Step one of your film...'"}}}
No evidence, or a review of an older build, counts as "not checked". Items P* need the person: add "by":"person" and quote them.
Exit code 1 = something failed. Never edit this file to make a rule pass."""
import sys,re,json,hashlib,subprocess,pathlib,html,datetime
a=sys.argv[1:]
def opt(n,d=''):
    if n in a: i=a.index(n);v=a[i+1];del a[i:i+2];return v
    return d
ban=opt('--ban');O=pathlib.Path(opt('--out','review'));D=pathlib.Path(a[0]).resolve();N=a[1];S=pathlib.Path(__file__).resolve().parent;R=S.parent
(O/'strips').mkdir(parents=True,exist_ok=True);O=O.resolve()
norm=lambda f:re.sub(rb'Draft \d+',b'Draft',f.read_bytes()) if f.suffix=='.html' else f.read_bytes()
hsh={f.name:hashlib.sha1(norm(f)).hexdigest()[:12] for f in sorted(D.iterdir()) if f.is_file()}
# the build id is about what a learner sees, so a new draft number alone doesn't change it; storage keys carry the number too
BUILD=hashlib.sha1(json.dumps({k:v for k,v in hsh.items() if k!='index.html'}).encode()).hexdigest()[:8]
pages=sorted(f.stem for f in D.glob('*.html') if f.stem!='index');wknd=[p for p in pages if re.match('weekend|sat|sun',p)]
rows=[]  # (group,id,rule,result,detail)
def add(g,i,r,res,det=''): rows.append((g,i,r,res,det))
def run(c,**k): return subprocess.run(c,capture_output=True,text=True,**k)

# ---- 1. scripts
G='Checked by script'
p=run([sys.executable,str(S/'lms_check.py'),str(D)]);t=p.stdout.strip()
add(G,'S1','LMS rules: no JavaScript, clean HTML, one "Complete the drop" button','pass' if 'rules 1, 2 and 4 pass' in t else ('fail' if t else 'not checked'),'' if 'rules 1, 2 and 4 pass' in t else (t or p.stderr)[:300]);t3=[x for x in t.splitlines() if ': checkpoint' in x];on=re.search(r'\d+ of \d+ checkpoints',t)
add(G,'S1b','Five checkpoints a day, in order, each with an answer to collect','pass' if 'five checkpoints a day, in order' in t else ('fail' if t else 'not checked'),'' if 'five checkpoints a day, in order' in t else '; '.join(t3)[:300])
add(G,'S1c','LMS rule 3: checkpoints only where the learner gives an answer','your choice' if on and not on.group(0).startswith('0 ') else 'pass' if on else 'not checked',(on.group(0)+' before the last button sit on Next buttons. You chose the even spread on Dec 29, 2026, knowing the tech team\'s rule does not allow it.') if on and not on.group(0).startswith('0 ') else '')
p=run([sys.executable,str(S/'lint_week.py'),str(D),N]+(['--ban',ban] if ban else []));L=[x for x in p.stdout.splitlines() if x.strip()];ran='lint clean' in L or bool([x for x in L if not x.startswith('placeholder')])
miss=[x for x in L if x.startswith('placeholder')];L=[x for x in L if x!='lint clean' and x not in miss];used=set()
for i,r,pat,need in [
 ('S2','Review tabs are right and the draft number is correct',r'index:|says Draft',pages),
 ('S3','Weekdays never point to another day',r'points to another day',[x for x in pages if x[:3] in('mon','tue','wed','thu','fri')]),
 ('S4','No time estimates',r'time estimate',pages),
 ('S5','Nothing suggests the learner missed something',r'missed something',pages),
 ('S6','No uploads',r'upload',pages),
 ('S7','Weekend opener: no questions, two videos at most, title names the goal',r'only teaches|is the limit|opener title',[x for x in pages if x in('weekend_dots','saturday','sunday')]),
 ('S8','Each level: video first, then one ready prompt',r'comes before the video|to build the prompt',wknd),
 ('S9','No conditions or credits up front',r'conditions or credits',wknd),
 ('S9c','Opening lines are not a repeated formula',r'opening lines start',pages),
 ('S9d','Copy labels and buttons: "Copy this…", "Done"',r'copy label|say "Done"',pages),
 ('S9e','Short steps are a sentence, not a numbered list',r'numbered list for short steps',pages),
 ('S9f','Every practice file is there',r'practice file .* is missing',pages),
 ('S9b','At most three questions a day, right answers not always in the same place',r'questions in one day|always in place',[x for x in pages if x[:3] in('mon','tue','wed','thu','fri')])]+([('S10','No words you asked to remove: '+ban,r'banned word',pages)] if ban else []):
    h=[x for x in L if re.search(pat,x)];used|=set(h)
    add(G,i,r,'not checked' if not ran or not need else 'fail' if h else 'pass',('No such pages in this draft' if not need else '')+'; '.join(h[:4]))
if set(L)-used: add(G,'S11','Other problems the script found','fail','; '.join(x for x in L if x not in used)[:400])
C=O/'play_cache.json';cache=json.loads(C.read_text()) if C.exists() else {}
SZ=((360,640),(412,760),(1200,900),(1201,900))  # 1201 = laptop, keyboard only
for w,h in SZ:
    todo=[x for x in pages if f'{w}:{x}:{hsh[x+".html"]}' not in cache]
    for k in range(0,len(todo),4):
        b=todo[k:k+4];q=run([sys.executable,str(S/'play_week.py'),str(D),str(w),str(h),'s' if w==360 else 'n']+(['--key'] if w==1201 else [])+b,cwd=O)
        for l in q.stdout.splitlines():
            x=l.split(' ',4)
            if len(x)>4 and x[0] in b: cache[f'{w}:{x[0]}:{hsh[x[0]+".html"]}']=x[4]
        if q.returncode: print('play_week:',q.stderr[-300:],file=sys.stderr)
        C.write_text(json.dumps(cache))
pl={(w,x):cache.get(f'{w}:{x}:{hsh[x+".html"]}') for w,h in SZ for x in pages};gaps=sorted({x for (w,x),v in pl.items() if v is None})
for i,r,pat in(('S12','Fits one screen, no scrolling (small phone, phone, laptop)',r'scroll \d'),('S12b','Buttons and answers are big enough to tap (48px)',r'small button'),('S12c','Pressing Enter never sends an unfinished drop',r'too early'),('S13','No cut-off text or buttons off the screen',r'cut text|button off'),('S14','Every day has a way out',r'NO WAY OUT'),('S15','No screen over 50 words (aim is 40)',r'(\d+) words:')):
    h=sorted({x+(' ('+re.search(pat,v).group(1)+' words)' if i=='S15' else '') for (w,x),v in pl.items() if v and re.search(pat,v)})
    add(G,i,r,'fail' if h else 'not checked' if gaps else 'pass',', '.join(h) or ('Not played: '+', '.join(gaps) if gaps else f'{len(pages)} pages played to the end with JavaScript off: 3 sizes by tap, and by keyboard'))
h=sorted({x for (w,x),v in pl.items() if v and v!='OK' and not re.search(r'scroll \d|small button|too early|cut text|button off|NO WAY OUT|\d+ words:',v)})
if h: add(G,'S16','Errors while playing','fail',', '.join(h))
# videos
uses={}
for f in D.glob('*.html'):
    for v in re.findall(r'src="(?:[^"]*/)?([^"/]+\.mp4)"',f.read_text()): uses.setdefault(v,f.stem)
vid=[v for v in uses if (D/v).exists()];cl=[v for v in vid if uses[v] in wknd]
add(G,'S17','Every video is inside its drop','fail' if miss else 'pass' if vid else 'not checked','; '.join(miss))
bs,bb,note=[],[],[]
for v in cl:
    j=json.loads(run(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height:format=duration','-of','json',str(D/v)]).stdout);st=j['streams'];V=[s for s in st if s['codec_type']=='video'][0];d=float(j['format']['duration']);note.append(f'{v} {d:.0f}s')
    ra=V['width']/V['height']  # opener videos are 4:5, project videos show the full desktop screen
    if v.startswith('dots') and abs(ra-.8)>.02: bs.append(f'{v} is not 4:5')
    if not v.startswith('dots') and ra<1.3: bs.append(f'{v} is not a full desktop screen')
    if not any(s['codec_type']=='audio' for s in st): bs.append(f'{v} has no sound')
    if v.startswith('dots') and d>65: bs.append(f'{v} is {d:.0f}s; keep it to a minute')
    if not v.startswith('dots'):  # a page still loading: the whole screen area is one flat colour
        r=subprocess.run(['ffmpeg','-v','error','-i',str(D/v),'-vf','fps=5,crop=iw*0.92:ih*0.72:iw*0.04:ih*0.04,scale=64:64','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
        fl=[]
        for k in range(len(r)//4096):
            x=r[k*4096:(k+1)*4096];m=sum(x)/4096
            if sum((y-m)**2 for y in x)/4096<9: fl.append(k/5)
        if fl: bb.append(f'{v} at {fl[0]:.1f}s')
    ref=R/'assets/approved-look'/('concept_video_1.jpg' if v.startswith('dots') else 'project_video_desktop.jpg');new=O/('_'+v+'.jpg')
    run([sys.executable,str(S/'class_video/sheet.py'),str(new),f'{D/v}:'+','.join(f'{d*(k+.5)/12:.1f}' for k in range(12))])
    run(['ffmpeg','-v','error','-y','-i',str(ref),'-i',str(new),'-filter_complex',"[0]drawtext=text='APPROVED LOOK':x=20:y=60:fontsize=70:fontcolor=white:box=1:boxcolor=green[a];[1]drawtext=text='THIS WEEK':x=20:y=60:fontsize=70:fontcolor=white:box=1:boxcolor=blue[b];[a][b]vstack",'-q:v','4',str(O/f'compare_{pathlib.Path(v).stem}.jpg')]);new.unlink(missing_ok=True)
add(G,'S18','Weekend videos: project videos full desktop, opener videos 4:5, all with sound',('fail' if bs else 'pass') if cl else 'not checked','; '.join(bs) or ', '.join(note))
ln={v:float(run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(D/v)]).stdout) for v in vid};lg=[f'{v} {d:.0f}s' for v,d in ln.items() if d>40]
add(G,'S20','Videos within 30 seconds as far as possible (over 40 is yours to decide)',('your decision' if lg else 'pass') if vid else 'not checked','; '.join(lg)+'. Keep, or shorten? Never at the cost of the learning content.' if lg else f'longest {max(ln.values(),default=0):.0f}s, {sum(d>31 for d in ln.values())} of {len(ln)} over 31s')
add(G,'S19','No blank or loading page in the step videos',('fail' if bb else 'pass') if cl else 'not checked','; '.join(bb))

# Back and the checkpoints, by tap at phone size and by keyboard at laptop size
for i,r,c in(('S12d','Back works on every screen, and "Complete the drop" still sends after it',[['back_test.py',str(D),'412','760'],['back_test.py',str(D),'1200','900','--key']]),('S12e','Checkpoints stay ticked after Back, are evenly spread, and the weekend shortcuts work',[['checkpoint_test.py',str(D),'412','760','--jumps'],['checkpoint_test.py',str(D),'412','760','--wrong']])):
    k=f'{i}:{BUILD}'
    if k not in cache:
        q=[subprocess.Popen([sys.executable,str(S/x[0])]+x[1:],stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True) for x in c];o=[x.communicate() for x in q]
        cache[k]=[l for a,_ in o for l in a.splitlines() if not l.endswith('OK')] if all(a.strip() for a,_ in o) and not any(x.returncode for x in q) else None
        C.write_text(json.dumps(cache))
    add(G,i,r,'not checked' if cache[k] is None else 'fail' if cache[k] else 'pass','; '.join(cache[k] or [])[:400])
# ---- 2. judged, with evidence
J=[('Videos','V1','Every level opens with what they are making, which step it is and why; later videos show the step','the first spoken line of each level, and the step marker on its later videos'),
('Videos','V2','A new screen is explained before it is used','a video and time where a new screen first appears, for each level'),
('Videos','V3','Looks like the approved videos: big screen, one strip with mascot and caption, circles on the right button','what you saw in each compare_*.jpg'),
('Videos','V4','What is said matches the script and the picture','hear.py run on which files, and what differed'),
('Videos','V5','Follows the class recording: same project, same steps and logins, nothing invented','the levels and their times in the recording'),
('Videos','V6','No private details can be read (account numbers, page IDs, emails)','the videos you looked through, and anything readable'),
('Drops','D1','Every title is an outcome or a question a learner would really ask','the titles you read, weakest one named'),
('Drops','D11','Every opening line blends a hook with the objective, makes sense alone to someone new to the topic, and none feels like a missed day','all opening lines side by side, weakest one quoted, and any "it" or "the file" used before saying what it is'),
('Drops','D13','The video, the page text and the question teach the same idea','for each part, the idea in one line, and the weakest match'),
('Drops','D14','Every question can be answered from the page, with any scale or rule it needs, in the order: question, context, white box, options','the hardest question, and where the page gives its answer'),
('Drops','D15','Examples suit anyone in any field; a seller or business owner only occasionally','how many examples are about selling or running a business, out of all of them'),
('Drops','D16','Saturday and Sunday each open by saying what they will make, and work for someone who skipped the class','the first lines of each day, and anything only the class explained'),
('Drops','D12','The idea comes before the example, and each term says why to look at it','the videos you checked and their first lines'),
('Drops','D2','Titles name the skill, not the example','any title or line that names the example'),
('Drops','D3','Each day makes sense on its own','which days you read alone'),
('Drops','D4','A complete beginner understands every word','the hardest word found and where it is explained'),
('Drops','D5','Terms are coloured cards, choices have colour, pictures show real things','days where you looked'),
('Drops','D6','Copied unchanged, each prompt is a complete example','which prompts you read'),
('Drops','D7','Weekdays cover everything on the coverage list (doors it opens, why, their job, what people make, terms, process, what AI does; clients and selling only if the approved plan includes it)','one part for each, and what the plan says about clients and selling'),
('Drops','D8','No in-page animation acts out an idea','days where you looked'),
('Drops','D9','Nothing redundant: every weekday screen teaches something a beginner would not already guess, and it comes from the class','the weakest screen, and where its idea is in the class'),
('Drops','D10','Weekday concept videos have a real voice, not only words on screen','which videos you listened to'),
('Process','W1','You were asked about the week before anything was planned','quote of your answer'),
('Process','W2','You approved the plan before the build','quote of your go-ahead'),
('Process','W3','You saw one step video before the rest were made','quote of your reply'),
('Process','W4','You were given the list of screens that were drawn and steps that were not tested','the list, or "none" with how that was checked'),
('Process','W5','You were given a title and time list, and the drops use the same titles','the seven titles'),
('Needs you','P1','The voice sounds right','your words'),
('Needs you','P2','The prompts were run once in the real tools','who ran them and what happened'),
('Needs you','P3','Links are real (claim, tools)','the links')]
rv=O/'review.json';rj=json.loads(rv.read_text()) if rv.exists() else {};old=bool(rj) and rj.get('build')!=BUILD
for g,i,r,ev in J:
    x=rj.get('items',{}).get(i,{});res=x.get('result');e=str(x.get('evidence','')).strip();why=e
    if res not in('pass','fail'): res,why='not checked',''
    elif len(e)<15: res,why='not checked','Marked without evidence'
    elif g=='Needs you' and x.get('by')!='person': res,why='not checked','Only you can confirm this'
    elif old and g in('Videos','Drops') and res=='pass': res,why='not checked','Last checked on an earlier version: '+e
    add('Judged by the reviewer: '+g.lower() if g!='Needs you' else g,i,r,res,why)

(O/'packet.txt').write_text(f'''Build id: {BUILD}   (put this in review.json as "build")
Week folder: {D}
Look at: strips/*.png (each day, screen by screen), compare_*.jpg (approved look above, this week below)
Videos: {", ".join(note) or "none"}
Weekend videos are used in: {", ".join(f"{v} -> {uses[v]}" for v in cl) or "none"}

For each rule give "pass" or "fail" and the evidence named. If you did not look, leave it out: "not checked" is an honest answer.
'''+'\n'.join(f'{i}  {r}\n      evidence: {ev}' for g,i,r,ev in J)+'\n')
cnt=lambda k:[x for x in rows if x[3]==k]
bad,no,ok,own,ask=cnt('fail'),cnt('not checked'),cnt('pass'),cnt('your choice'),cnt('your decision')
col={'pass':('#e3f6e8','#136b2e','Passed'),'fail':('#fde4e1','#a3190b','Failed'),'not checked':('#fff1d1','#7a4b00','Not checked'),'your choice':('#e4deff','#3b2a86','Your choice'),'your decision':('#dbe5ff','#12326e','Your decision')}
def tb(g): return f'<h2>{html.escape(g)}</h2><table>'+''.join(f'<tr><td class="s"><b style="background:{col[s][0]};color:{col[s][1]}">{col[s][2]}</b></td><td>{html.escape(r)}'+(f'<small>{html.escape(d)}</small>' if d else '')+'</td></tr>' for G_,i,r,s,d in rows if G_==g)+'</table>'
(O/'scorecard.html').write_text(f'''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Checklist, Draft {html.escape(N)}</title><style>
body{{font:16px/1.45 system-ui,sans-serif;color:#1c1b2b;background:#fff;max-width:760px;margin:0 auto;padding:24px 16px}}h1{{font-size:24px;margin:0 0 4px}}h2{{font-size:17px;margin:28px 0 6px}}table{{width:100%;border-collapse:collapse}}td{{border-top:1px solid #e6e5ee;padding:9px 6px;vertical-align:top;overflow-wrap:anywhere}}.s{{width:112px}}b{{font-size:13px;padding:3px 8px;border-radius:6px;white-space:nowrap;font-weight:600}}small{{display:block;color:#5b5a6e;font-size:14px;margin-top:2px}}</style>
<h1>Checklist for Draft {html.escape(N)}</h1><div>{len(ok)} passed, {len(bad)} failed, {len(no)} not checked{f', {len(own)} your choice' if own else ''}{f', {len(ask)} for you to decide' if ask else ''}. {datetime.date.today():%d %b %Y}</div>'''+''.join(tb(g) for g in dict.fromkeys(x[0] for x in rows))+'</html>')
print(f'Draft {N}, build {BUILD}: {len(ok)} passed, {len(bad)} failed, {len(no)} not checked{f", {len(own)} your choice" if own else ""}{f", {len(ask)} for the person to decide" if ask else ""}')
for k,l in((bad,'FAILED'),(ask,'ASK THEM'),(no,'NOT CHECKED'),(own,'YOUR CHOICE')):
    for x in k: print(f'{l:12}{x[1]:4}{x[2]}'+(f'  [{x[4][:200]}]' if x[4] else ''))
sys.exit(bool(bad))
