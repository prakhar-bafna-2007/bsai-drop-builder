"""Puts the Bunny videos and the Google Drive file links into copies of approved drops (references/final-drops.md).
  python3 -I scripts/final_drops.py list  IN              each day's videos, in order, and its files
  python3 -I scripts/final_drops.py embed IN OUT links.json [--reuse]
links.json: {"c_mon1.mp4":"<direct play link>","orders.xlsx":"<Google Drive share link>"}
Matches by file name, so the order can't be mixed up. Never changes IN. Stops, writing nothing, if a link is missing, repeated or unknown.
A day with none of its links given is skipped and named. --reuse: the same Bunny video under two names is meant.
File buttons open the file's Drive view page in a new tab, and "Download the … ↓" becomes "Open the … ↗". The text around them is not changed: each
one is listed, to rewrite by hand. Two different files with the same name on two days: use "saturday/orders.xlsx" and "sunday/orders.xlsx"."""
import sys,re,json,pathlib,html,urllib.parse
CDN='https://vz-aaf3ef7a-e4a.b-cdn.net'  # keep the same as BUNNY in lms_check.py
UUID=r'[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}'
VID=re.compile(r'<video\b([^>]*)>(.*?)</video\s*>',re.S|re.I)
def att(t,k):
    m=re.search(rf'''\s{k}\s*=\s*(?:"([^"]*)"|'([^']*)')''',t,re.I);return (m[1] if m[1] is not None else m[2]) if m else None
def videos(s):  # (match, file name), or (match, None) if the video is already on the web
    for m in VID.finditer(s):
        src=att(m[1],'src') or att(m[2],'src') or ''
        yield m,(None if re.match(r'(https?:)?//',src) else src.split('?')[0].rsplit('/',1)[-1].lower())
def need(s): return list(dict.fromkeys(n for _,n in videos(s) if n is not None))
LINK=re.compile(r'<a\b([^>]*)>(.*?)</a\s*>',re.S|re.I)
VIEW='https://drive.google.com/file/d/{}/view'
def drive(u):  # the file's ID in any Google Drive file link, or None (a folder, a Google Sheet or Doc, another site)
    m=re.match(r'https://drive\.google\.com/(?:file/(?:u/\d+/)?d/|(?:uc|open)\?(?:[^#]*&)?id=)([\w-]{20,})(?=[/?&#]|$)',html.unescape(str(u)).strip());return m and m[1]
def files(s):  # (match, file name, path in the draft, Drive ID): a file beside the page, packed inside it, or already a direct Drive download
    for m in LINK.finditer(s):
        h=html.unescape(att(m[1],'href') or '');name=html.unescape(att(m[1],'download') or '').lower()
        if re.match(r'https://drive\.google\.com/uc\?',h): yield m,None,h,drive(h)
        elif h.startswith('data:'): yield m,name or 'a file packed inside the page, with no name',h,None
        elif h and not re.match(r'[a-z]+:|//|#',h,re.I): h=urllib.parse.unquote(h);yield m,h.split('?')[0].rsplit('/',1)[-1].lower(),h,None
def fneed(s): return list(dict.fromkeys(n for _,n,_,_ in files(s) if n))
def button(m,i):
    a=re.sub(r'''\s(?:href|target|rel|download)(?:\s*=\s*(?:"[^"]*"|'[^']*'))?(?=[\s/]|$)''','',m[1]).rstrip()
    return f'<a{a} href="{VIEW.format(i)}" target="_blank" rel="noopener">{re.sub(r"^(\s*)Download ",r"\1Open ",m[2]).replace("↓","↗")}</a>'
def rest(s): return LINK.sub(lambda m:'' if 'drive.google.com' in m[1] or any(True for _ in files(m[0])) else m[0],VID.sub('',s))
def screen(s,at):  # the heading of the screen a button is on
    b=s[max(s.rfind('<section',0,at),0):at];h=re.findall(r'<h[123][^>]*>(.*?)</h',b,re.S);return ' '.join(re.sub('<[^>]+>','',h[-1]).split()) if h else '?'
def video(a,vid,cover):
    b=f'{CDN}/{vid}';a=re.sub(r'''\s(?:src|preload|poster)\s*=\s*(?:"[^"]*"|'[^']*')''','',a).rstrip()
    for k in('controls','playsinline'):
        if not re.search(rf'\s{k}\b',a): a+=' '+k
    return (f'<video{a} preload="none" poster="{cover or b+"/thumbnail.jpg"}">\n'
        +''.join(f'<source src="{b}/play_{q}p.mp4" type="video/mp4" />\n' for q in(720,480,360,240))
        +f'<source src="{b}/playlist.m3u8" type="application/vnd.apple.mpegurl" />\n</video>')
mode,D=sys.argv[1],pathlib.Path(sys.argv[2])
days=[d for d in 'monday tuesday wednesday thursday friday saturday sunday'.split() if (D/f'{d}.html').exists()]
T={d:open(D/f'{d}.html',encoding='utf-8',newline='').read() for d in days}
if not days: sys.exit('no day files (monday.html to sunday.html) in '+str(D))
if mode=='list':
    for d in days:
        v=need(T[d]);w=sum(n is None for _,n in videos(T[d]))
        print(f'{d}: {len(v)} video(s): '+(', '.join(x or 'NO FILE NAME' for x in v) or '-')+(f' | already on the web: {w}' if w else '')+(' | A VIDEO IS MISSING (dashed frame)' if 'class="soon"' in T[d] else '')+''.join(f' | file: {n or "already on Drive, as a direct download"}' for n in dict.fromkeys(n for _,n,_,_ in files(T[d]))))
    sys.exit()
O=pathlib.Path(sys.argv[3]);L=json.load(open(sys.argv[4]));bad=[]
if O.resolve()==D.resolve() or D.resolve() in O.resolve().parents: sys.exit('OUT must be a separate folder: the draft is never changed')
ids,own,fid={},{},{}
for n,u in L.items():
    if not n.lower().endswith('.mp4'):
        n=n.lower();i=drive(u)
        if not i: bad.append(f'{n}: not a Google Drive link to one file: {u}');continue
        if i in own and '--reuse' not in sys.argv: bad.append(f'{n}: same Drive file as {own[i]}')
        own[i]=n;fid[n]=i;continue
    m=re.search(rf'({UUID})/?(?:\?.*)?$',str(u).strip().lower());n=n.lower()
    if not m: bad.append(f'{n}: not a direct play link: {u}');continue
    if m[1] in own and '--reuse' not in sys.argv: bad.append(f'{n}: same Bunny video as {own[m[1]]}')
    own[m[1]]=n;ids[n]=m[1]
want={d:need(T[d]) for d in days};go=[];used=set();at={}
def link(d,n):  # the key for this day's file: "saturday/orders.xlsx" first, then "orders.xlsx"
    return next((k for k in(f'{d}/{n}',n) if k in fid),None)
for d in days:
    for _,n,h,i in files(T[d]):
        if not n and not i: bad.append(f'{d}: a Drive download link with no file ID: {h}')
        if n and link(d,n): at.setdefault(link(d,n),set()).add(h)
for n,P in at.items():  # one link for two files is fine only if they are the same file
    if len(P)>1 and len({(D/p).read_bytes() if not p.startswith('data:') and (D/p).is_file() else p for p in P})>1: bad.append(f'{n}: used in {len(P)} places, and they are not the same file (or not in {D}). Give one link per day, as "saturday/NAME", or rename one in the draft')
for d in days:
    v=want[d];f=fneed(T[d]);lack=[x or 'a video with no file name' for x in v if x not in ids]+[x for x in f if not link(d,x)]
    used|={link(d,x) for x in f}
    if not v and not any(True for _ in files(T[d])): print(f'{d}: nothing to replace, copied as it is')
    elif lack and len(lack)==len(v)+len(f): print(f'{d}: NOT MADE, no links given');continue
    elif lack: bad.append(f'{d}: no link for '+', '.join(lack))
    go.append(d)
extra=(set(ids)-{x for v in want.values() for x in v})|(set(fid)-used)
if extra: bad.append('given but not in any drop: '+', '.join(sorted(extra)))
if bad: sys.exit('STOPPED, nothing written:\n'+'\n'.join(bad))
O.mkdir(parents=True,exist_ok=True)
for d in go:
    s=T[d];cover={}  # the drop's own cover; "Watch the video again" has none, so it takes the first showing's
    for m,n in videos(s):
        if n and att(m[1],'poster'): cover.setdefault(n,att(m[1],'poster'))
    new,p='',0
    for m,n in videos(s):
        if n: new+=s[p:m.start()]+video(m[1],ids[n],cover.get(n));p=m.end()
    new+=s[p:];out,p,say='',0,[]
    for m,n,_,i in files(new):
        b=button(m,i or fid[link(d,n)]);out+=new[p:m.start()]+b;p=m.end();say.append(f'  file button on "{screen(new,m.start())}": {" ".join(re.sub("<[^>]+>","",b).split())} -> {att(b,"href")}')
    new=out+new[p:]
    with open(O/f'{d}.html','w',encoding='utf-8',newline='') as h: h.write(new)
    v=want[d]
    print(f'{d}: videos: {", ".join(v) or "-"} | rest unchanged: {rest(new)==rest(s)} | own covers: {sum(x in cover for x in v)} of {len(v)} | left behind: {", ".join(need(new)+fneed(new)) or "none"}')
    if say: print('\n'.join(say)+'\n  NOW REWRITE THE TEXT on each of these screens by hand (final-drops.md, File buttons)')
