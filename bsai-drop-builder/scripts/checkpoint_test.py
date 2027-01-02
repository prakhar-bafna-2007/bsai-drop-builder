"""Checkpoint test. Plays each day the way the LMS shows it (JavaScript off), going Back and forward twice on every screen.
Usage: python3 checkpoint_test.py <folder> <width> <height> [--wrong] [--jumps] [pages]
--wrong = answer wrongly first, --jumps = also start from every weekend shortcut
Catches: a checkpoint that is missing, out of order, not visible at the start, not evenly spread, or that unticks after Back; a shortcut that breaks
after Back; and "Complete the drop" doing nothing after one, two or three steps back. Prints the screen each checkpoint is on. Every line must end OK."""
import sys,re,pathlib
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright as P
A=sys.argv[1:];wrong='--wrong' in A;jumps='--jumps' in A;A=[a for a in A if not a.startswith('--')]
D=pathlib.Path(A[0]).resolve();W,H=int(A[1]),int(A[2]);N=A[3:] or [d for d in 'monday tuesday wednesday thursday friday saturday sunday'.split() if (D/(d+'.html')).exists()]
J=r'''()=>{const v=e=>e.getClientRects().length>0,all=[...document.querySelectorAll('input')],s=[...document.querySelectorAll('.stage')].filter(v),pop=[...document.querySelectorAll('.pop')].find(v);
const top=l=>{if(!l)return true;const r=l.getBoundingClientRect(),z=document.elementFromPoint(r.left+r.width/2,Math.min(innerHeight-1,r.top+r.height/2));return !!z&&l.contains(z)};
const L=s.length?[...(pop||s[0]).querySelectorAll('input')].filter(e=>v(e)&&(pop||!e.closest('.pop'))&&!e.closest('details')).map(e=>{const l=e.closest('label');return {n:all.indexOf(e),type:e.type,c:e.checked,name:e.name,val:e.value,ok:!!e.closest('.ok'),no:!!e.closest('.no'),btn:!!e.closest('.btn'),tick:e.type==='checkbox'&&(!!e.closest('.card')||e.classList.contains('find')),top:top(l),t:l?l.innerText.trim():''}}):[];
const cp={};document.querySelectorAll('[data-checkpoint]').forEach(e=>{if(e.tagName!=='BUTTON')cp[e.dataset.checkpoint]=[e.tagName==='FIELDSET'?!!e.querySelector('input:checked'):e.checked,v(e)]});
const nav=e=>e.type==='checkbox'&&e.btn;const back=[...document.querySelectorAll('.goback')].filter(v).map(e=>all.indexOf(e.querySelector('input')));
return {id:s.map(x=>x.className.match(/\bs\d+\b/)[0]).join(),n:s.length,pop:!!pop,L,back,cp,end:[...document.querySelectorAll('button')].some(v),go:L.filter(e=>nav(e)&&e.top)}}'''
def play(b,f,jump=None):
    cx=b.new_context(viewport={'width':W,'height':H},java_script_enabled=False,has_touch=True,reduced_motion='reduce');g=cx.new_page();g.goto((D/(f+'.html')).as_uri())
    bad=[];at={};reached=set();seen=0;tried=set();cur=[0]
    def st():
        g.wait_for_timeout(25);s=g.evaluate(J)
        if s['n']!=1:bad.append(f"{s['n']} screens at once {s['id']}")
        now={k for k,x in s['cp'].items() if x[0]}
        lost=reached-now
        if lost:bad.append(f"checkpoint {','.join(sorted(lost))} unticked on {s['id']}")
        for k in now-reached:at[k]=cur[0]
        reached.update(now);return s
    def tap(i):g.locator('input').nth(i).locator('xpath=ancestor::label').tap(timeout=4000)
    def choose(s):  # the tap that moves this screen on (or the next answer on it)
        L=s['L'];txt=[x for x in L if x['type']=='text']
        if txt and not g.locator('input').nth(txt[0]['n']).input_value():g.locator('input').nth(txt[0]['n']).fill('chatgpt.com/share/abc123');return None
        if s['pop']:return [x for x in L if x['btn']][0]
        R=[x for x in L if x['type']=='radio' and x['top']];on=[x for x in R if x['c']]
        nm=R[0]['name'] if R else ''
        if R and not s['go']:
            ok=[x for x in R if x['ok']];no=[x for x in R if not x['ok']]
            if nm.startswith('posted'):return R[0]
            if wrong and nm.startswith(('answer','check')) and nm not in tried and no:tried.add(nm);return no[-1]
            return (ok or R)[0]
        if s['go']:return s['go'][0]
        return next((x for x in L if x['tick'] and not x['c']),None)
    def fwd(s):  # forward to the next screen
        for _ in range(12):
            c=choose(s)
            if c:tap(c['n'])
            z=st()
            if z['id']!=s['id'] or bad:return z
            s=z
        bad.append('stuck on '+s['id']);return s
    cur[0]=1;s=st()
    if not s['cp'].get('1',[0,0])[1]:bad.append('checkpoint 1 not visible on load')
    if jump is not None:
        def hop():
            if not g.evaluate("()=>document.querySelector('details.again').open"):g.locator('.stage summary').first.tap()
            g.wait_for_timeout(30);v=g.evaluate("()=>{const a=[...document.querySelectorAll('input')];return [...document.querySelectorAll('.again .list label')].filter(e=>e.getClientRects().length).map(e=>[a.indexOf(e.querySelector('input')),e.innerText])}")
            tap(v[jump][0]);return v[jump][1]
        first=s['id'];name=hop();s=st();here=s['id']
        if here==first:bad.append('the shortcut did nothing')
        for _ in range(2):
            tap(s['back'][0]);s=st()
            if s['id']!=first:bad.append('Back from the shortcut went to '+s['id'])
            hop();s=st()
            if s['id']!=here:bad.append(f"shortcut again went to {s['id']}, not {here}")
    while not s['end'] and not bad and cur[0]<80:
        old=s;s=fwd(s)
        if bad:break
        cur[0]+=1
        for _ in range(2):  # Back and forward twice, so both halves of every switch are used
            if len(s['back'])!=1:bad.append(f"{len(s['back'])} Back buttons on {s['id']}");break
            tap(s['back'][0]);o=st()
            if o['id']!=old['id']:bad.append(f"Back from {s['id']} went to {o['id']}, not {old['id']}");break
            z=fwd(o)
            if z['id']!=s['id']:bad.append(f"forward again went to {z['id']}, not {s['id']}");break
            s=z
    for k in (1,2,3):  # from the last screen: k Backs, k forwards; 1 is the reported bug
        if bad:break
        for _ in range(k):
            tap(s['back'][0]);s=st()
        for _ in range(k):s=fwd(s)
        if not s['end']:bad.append(f'{k} back and {k} forward did not reach the last screen')
    if not bad:
        have=sorted(reached);g.click('button');g.wait_for_timeout(80)
        if '?' not in g.url:bad.append('Complete the drop does nothing')
        if jump is None and not wrong and cur[0]>4:  # evenly spread: near 1/4, 1/2 and 3/4 of the way through
            off=[k for k in '234' if k in at and abs(at[k]-1-(cur[0]-1)*(int(k)-1)/4)>1.5]
            if off:bad.append('not evenly spread: '+','.join(off))
        if jump is None and have!=['1','2','3','4']:bad.append('ticked at the end: '+(','.join(have) or 'none'))
    where=' '.join(f"{k}@S{at[k]}" for k in sorted(at))
    out=' '.join(map(str,(f,W,'wrong first' if wrong else 'all right',('shortcut "'+name+'"') if jump is not None else '',f'{cur[0]} screens |',where,'|',' | '.join(dict.fromkeys(bad)) or 'OK')));cx.close();return out
def reported(b,f):  # the bug as it was reported: straight to the end, one step back, forward, press the button
    cx=b.new_context(viewport={'width':W,'height':H},java_script_enabled=False,has_touch=True,reduced_motion='reduce');g=cx.new_page();g.goto((D/(f+'.html')).as_uri())
    tap=lambda i:(g.locator('input').nth(i).locator('xpath=ancestor::label').tap(timeout=4000),g.wait_for_timeout(25))
    def on(s):
        for _ in range(400):
            if s['end']:break
            L=[x for x in s['L'] if x['top']];t=[x for x in s['L'] if x['type']=='text']
            if t and not g.locator('input').nth(t[0]['n']).input_value():g.locator('input').nth(t[0]['n']).fill('chatgpt.com/share/abc123')
            else:
                R=[x for x in L if x['type']=='radio'];c=[x for x in L if x['btn'] and x['type']=='checkbox'] or ([x for x in L if x['btn']] if s['pop'] else []) or [x for x in R if x['ok'] and not x['c']] or R or [x for x in L if x['tick'] and not x['c']]
                if not c:break
                tap(c[0]['n'])
            s=g.evaluate(J)
        return s
    s=on(g.evaluate(J))
    if s['end'] and s['back']:tap(s['back'][0]);s=on(g.evaluate(J))
    ok=s['end']
    if ok:g.click('button');g.wait_for_timeout(80);ok='?' in g.url
    cx.close();return f"{f} {W} straight to the end, one step back, forward, Complete the drop | {'OK' if ok else 'DOES NOTHING'}"
def one(a):
    f,j=a
    with P() as p:
        b=p.chromium.launch();o=reported(b,f) if j=='reported' else play(b,f,j);b.close();return o
if __name__=='__main__':
    jobs=[]
    for f in N:
        jobs+=[(f,None),(f,'reported')]
        if jumps:jobs+=[(f,k) for k in range(len(re.findall(r'id="jump\d+"',(D/(f+'.html')).read_text())))]
    with ProcessPoolExecutor(4) as x:
        for l in x.map(one,jobs):print(l,flush=True)
