"""The zip for the tech team. Usage: python3 scripts/lms_zip.py <week folder or local-drops> "Drops for LMS.zip"
Day files on top, videos in videos/<day>/, practice files in practice-files/<day>/, no index.html. Changes only the copies inside the zip.
Stops, and writes nothing, if a video or a practice file is missing, or a file is packed inside a page."""
import html,re,sys,urllib.parse,zipfile,pathlib
DAYS='monday tuesday wednesday thursday friday saturday sunday'.split()
SRC=re.compile(r'\bsrc="((?!https?:|//)[^"]+\.mp4)"');LINK=re.compile(r'(<a\b[^>]*?\shref=")([^"]*)(")')
def read(D,flat=False):
    """Every day page with its local videos and practice files, and where each goes. flat = all videos in one videos/ folder (local-drops)."""
    pages=[D/f'{d}.html' for d in DAYS if (D/f'{d}.html').exists()];out=[];used={};bad=[]
    if not pages: sys.exit('no day files found')
    for p in pages:
        s=p.read_text();V={};F={}
        def video(m):
            x=m[1];n=x.rsplit('/',1)[-1];t=f'videos/{n}' if flat else f'videos/{p.stem}/{n}'
            if not (D/x).is_file(): bad.append(f'{p.name}: {x} is missing')
            if used.setdefault(n,p.name)!=p.name: bad.append(f'{n} is used by {used[n]} and {p.name}')
            V[t]=D/x;return f'src="{t}"'
        def link(m):
            h=html.unescape(m[2])
            if h.startswith('data:'): bad.append(f'{p.name}: a file is packed inside the page; the LMS removes it. Link to a file beside the page');return m[0]
            if not h or re.match(r'[a-z][a-z0-9+.-]*:|//|#',h,re.I): return m[0]
            x=urllib.parse.unquote(h);n=x.rsplit('/',1)[-1];t=f'practice-files/{p.stem}/{n}'
            if not (D/x).is_file(): bad.append(f'{p.name}: practice file {x} is missing');return m[0]
            if t in F and F[t].read_bytes()!=(D/x).read_bytes(): bad.append(f'{p.name}: two different practice files are called {n}')
            F[t]=D/x;return m[1]+html.escape(urllib.parse.quote(t))+m[3]
        n=len(re.findall(r'\.mp4"',s));s,k=SRC.subn(video,s);s=LINK.sub(link,s)
        if k!=n: bad.append(f'{p.name}: a video path was not changed')
        out.append((p.name,s,V,F))
    if bad: sys.exit('\n'.join(dict.fromkeys(bad)))
    there=[x for x in [*D.glob('*.mp4'),*D.glob('videos/**/*.mp4'),*D.glob('practice-files/**/*')] if x.is_file() and not x.name.startswith('.')];got={q.resolve() for _,_,V,F in out for q in [*V.values(),*F.values()]}
    left=sorted(str(x.relative_to(D)) for x in there if x.resolve() not in got)
    if left: print('not used by any page:',', '.join(left))
    return out
if __name__=='__main__':
    D=pathlib.Path(sys.argv[1]);out=sys.argv[2];T=pathlib.Path(out).stem;P=read(D)
    with zipfile.ZipFile(out,'w',zipfile.ZIP_STORED) as z:
        for name,s,V,F in P:
            for t,f in {**V,**F}.items(): z.write(f,f'{T}/{t}')
            z.writestr(f'{T}/{name}',s);print(name,len(V),'videos',len(F),'practice files')
    print('ok',out,len(P),'pages',sum(len(V) for _,_,V,_ in P),'videos',sum(len(F) for *_,F in P),'practice files')
