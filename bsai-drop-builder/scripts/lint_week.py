"""Static checks on a built week. Usage: python3 lint_week.py <folder> <draft number> [--ban "word,word"]
--ban: words the person asked to remove this week (e.g. "clip,shot"). Must print "lint clean". LMS rules: lms_check.py."""
import sys,re,pathlib,collections,html,urllib.parse
D=pathlib.Path(sys.argv[1]);N=sys.argv[2];ban=[w.strip() for w in sys.argv[sys.argv.index('--ban')+1].split(',')] if '--ban' in sys.argv else []
bad=[];files={f.name for f in D.iterdir()}
idx=(D/'index.html').read_text();tabs=re.findall(r'data-f="([^"]+)"',idx)
for t,c in collections.Counter(tabs).items():
    if c>1: bad.append(f'index: tab {t} appears {c} times')
    if t not in files: bad.append(f'index: tab {t} has no file')
for f in files:
    if f.endswith('.html') and f!='index.html' and f not in tabs: bad.append(f'index: {f} has no tab')
for d in set(re.findall(r'Draft (\d+)',idx)):
    if d!=N: bad.append(f'index.html: says Draft {d}')
DAYS='monday|tuesday|wednesday|thursday|friday|saturday|sunday'
plain=lambda h:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<(style|svg)\b.*?</\1\s*>',' ',h,flags=re.S)))).strip()
asked=collections.defaultdict(list);opens=[]
for f in sorted(D.glob('*.html')):
    if f.name=='index.html': continue
    s=f.read_text();txt=plain(s.split('<main>')[-1]);title=plain(s.split('<h1>')[-1].split('</h1>')[0]);say=lambda t:bad.append(f'{f.name}: {t}')
    st=re.split(r'<section\b',s)[1:];wk=f.name[:3] in('mon','tue','wed','thu','fri')
    for w in ban:
        if re.search(r'\b'+re.escape(w)+r's?\b',title+' '+txt,re.I): say(f'banned word "{w}"')
    if wk and '_learned' not in f.name:
        for m in re.finditer(r'\b(yesterday|earlier this week|remember when|from ('+DAYS+r')|on ('+DAYS+r')|this weekend)\b',txt,re.I): say(f'points to another day: "{m.group(0)}"')
    if re.search(r'\b(takes|in|about|only) (just )?\d+ (minutes|mins?|hours?)\b',txt,re.I): say('check for a time estimate')
    if 'class="soon"' in s: print(f'placeholder  {f.name}: a video is missing (tell the person)')
    # questions: a quiz card, a "what do you see" pick, a choice or an ordering game each count once; building a prompt doesn't
    q=sorted(set(re.findall(r'name="((?:answer|check|choice)-\d+|step-1)"',s)))
    if wk: asked[f.name[:3]]+=[f'{f.stem} {x}' for x in q]
    pos=[]
    for n in [x for x in q if x.startswith('answer')]:
        fs=next(x for x in re.findall(r'<fieldset\b.*?</fieldset>',s,re.S) if f'name="{n}"' in x)
        pos.append([('ok' in c.split()) for c in re.findall(r'<label[^>]*class="([^"]*)"',fs)].index(True))
    if len(pos)>1 and len(set(pos))==1: say(f'the right answer is always in place {pos[0]+1}')
    opens+=[plain(x) for x in re.findall(r'<p\s+class="bub"\s*>(.*?)</p',s,re.S)]
    for x in re.findall(r'<p\s+class="where"\s*>(.*?)</p',s,re.S):
        if re.match('paste',plain(x),re.I): say(f'copy label "{plain(x)}" looks like a box to fill; say "Copy this prompt"')
    for x in re.findall(r'<label\b[^>]*class="btn[^"]*"[^>]*>(.*?)</label',s,re.S):
        if re.match('i.ve (clicked|pasted|copied|typed|opened)',plain(x),re.I): say(f'button "{plain(x)}": say "Done"')
    for m in sorted({x.lower() for x in re.findall(r'mentor link|community link|book a 1:1|still stuck\?|next week.s theme',txt,re.I)}): say(f'"{m}" was removed from every week on Dec 29, 2026; take it out')
    for x in re.findall(r'<ol\s+class="todo"\s*>(.*?)</ol',s,re.S):  # short steps stay a sentence (copy-and-design-rules.md, Copy)
        if len(plain(x))<75: say(f'numbered list for short steps: "{plain(x)[:60]}"; write them as one sentence')
    for h in re.findall(r'<a\b[^>]*?\shref="([^"]*)"',s):  # a practice file must be beside the page
        h=urllib.parse.unquote(html.unescape(h))
        if h and not re.match(r'[a-z][a-z0-9+.-]*:|//|#',h,re.I) and not (D/h).is_file(): say(f'practice file {h} is missing')
    if 'type="file"' in s: say('asks for an upload; the LMS has none (ask for a link instead)')
    if (m:=re.search(r"miss(ed)? (a |any |some )?(day|class|drop|it)\b|catch(es)? (you )?up|fallen behind|didn.t (watch|attend)",txt,re.I)): say(f'hints that the learner missed something: "{m.group(0)}"')
    # a day file holds several parts or levels: split it at each mascot screen and pair the pieces with the titles in the header
    heads=[plain(x) for x in re.findall(r'<span\s+class="part part-\d+"\s*>(.*?)</span',s.split('<h1')[1].split('</h1>')[0],re.S)] or [title]
    cuts=[k for k,x in enumerate(st) if re.search(r'^[^>]*class="[^"]*\bhero\b',x)] if len(heads)>1 else [0]
    if len(heads)>1 and len(cuts)!=len([h for h in heads if h!='What did you learn today?']): say(f'{len(cuts)} parts open with the mascot but the header names {len(heads)-1}; every part and level must open with a hero screen')
    for title,a,b in zip(heads,cuts,cuts[1:]+[len(st)]):
        g=st[a:b];vids=[k for k,x in enumerate(g) if ('<video' in x and '<details' not in x) or 'class="soon"' in x or ('<video' in x and '<h2' in x and 'class="prompt' not in x)]
        if title=='Put your week together': say('opener title sounds as if the whole week was needed; name the goal instead')
        if f.name[:3] in('sat','sun','wee') and not re.match('Level|Homework|What did you',title):  # a weekend opener (Sunday has its own when it is a second project)
            if any('<fieldset' in x for x in g): say('the weekend opener has a question; it only teaches')
            if len(vids)>2: say(f'{len(vids)} videos; two is the limit')
        if title.startswith('Level'):
            ask=[k for k,x in enumerate(g) if 'class="prompt' in x]
            if any('class="gap' in x for x in g): say(f'{title[:7]} asks questions to build the prompt; give one ready prompt instead')
            if vids and ask and ask[0]<vids[0]: say(f'{title[:7]}: prompt comes before the video; show the video first')
            if vids and re.search(r'before you start|credits|18 or older',plain(' '.join('<section '+x for x in g[:vids[0]])),re.I): say(f'{title[:7]} opens with conditions or credits; keep those for the "it won\'t work" answer')
for w,c in collections.Counter(' '.join(re.findall(r"[\w’']+",x.lower())[:2]) for x in opens).items():
    if c>2: bad.append(f'{c} opening lines start with "{w}"; word each one differently')
for d,a in asked.items():
    if len(a)>3: bad.append(f'{d}: {len(a)} questions in one day; three is the limit ({", ".join(a)})')
print('\n'.join(bad) if bad else 'lint clean');sys.exit(bool(bad))
