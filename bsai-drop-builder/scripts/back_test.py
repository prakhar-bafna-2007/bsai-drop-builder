"""Back button test. On every screen: go forward, tap Back, compare with the screen we came from, then go forward again.
From the last screen: one step back, forward, and "Complete the drop" must send. Then all the way back and forward, and send again.
Usage: python3 back_test.py <folder> <width> <height> [--key] [--right] [pages]   --key = keyboard only, --right = every answer right first time
Catches: Back missing, on the first screen, going to the wrong screen, opening a pop-up, covering the header, making a page scroll, or not reachable
by keyboard; and a last button that does nothing after Back. Every line must end OK. JavaScript in the page is off, as on the LMS."""
import sys,pathlib
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright as P
A=sys.argv[1:];key='--key' in A;right='--right' in A;A=[a for a in A if not a.startswith('--')];D=pathlib.Path(A[0]).resolve();W,H=int(A[1]),int(A[2]);N=A[3:] or [d for d in 'monday tuesday wednesday thursday friday saturday sunday'.split() if (D/(d+'.html')).exists()]
J=r'''()=>{const v=e=>e.getClientRects().length>0,s=[...document.querySelectorAll('.stage')].filter(v),pop=[...document.querySelectorAll('.pop')].find(v),all=[...document.querySelectorAll('input')];
const L=[...(pop||s[0]).querySelectorAll('input')].filter(e=>v(e)&&(!pop||pop.contains(e))&&(pop||!e.closest('.pop'))&&!e.closest('details')).map(e=>({n:all.indexOf(e),type:e.type,c:e.checked,name:e.name,ok:!!e.closest('.ok'),no:!!e.closest('.no'),nav:(!e.name||e.name.startsWith('reached'))&&!e.closest('.card'),tick:e.type==='checkbox'&&(!!e.closest('.card')||e.classList.contains('find')),pop:!!e.closest('.pop'),top:(l=>{if(!l)return true;const r=l.getBoundingClientRect(),z=document.elementFromPoint(r.left+r.width/2,Math.min(innerHeight-1,r.top+r.height/2));return !!z&&l.contains(z)})(e.closest('label')),t:(e.closest('label')||e).innerText.trim()||''}));
const b=[...document.querySelectorAll('.goback')].filter(v),r=b[0]&&b[0].getBoundingClientRect(),hit=!!r&&[...document.querySelectorAll('header .bar li,header h1 span,header .week')].filter(v).some(e=>{const g=document.createRange();g.selectNodeContents(e);const q=e.matches('li')?e.getBoundingClientRect():g.getBoundingClientRect(),z=b[0].querySelector('span').getBoundingClientRect();return q.width>0&&q.left<z.right&&q.right>z.left&&q.top<z.bottom&&q.bottom>z.top}),bars=[...document.querySelectorAll('header .bar,header h1 span')].filter(v).map(e=>e.innerText).join('/');
return {n:s.length,id:s.map(x=>x.className.match(/\bs\d+\b/)[0]).join(),pop:!!pop,L,back:b.map(e=>all.indexOf(e.querySelector('input'))),box:r&&[r.left,r.top,r.width,r.height].map(Math.round).join(),bars,hit,end:[...document.querySelectorAll('button')].some(v),over:document.documentElement.scrollHeight-innerHeight}}'''
def one(f):
    with P() as p:
        b=p.chromium.launch()
        cx=b.new_context(viewport={'width':W,'height':H},java_script_enabled=False,has_touch=not key,reduced_motion='reduce');g=cx.new_page();g.goto((D/(f+'.html')).as_uri());bad=[];boxes=set();n=0;done=set();prev=None
        def st():g.wait_for_timeout(30);return g.evaluate(J)
        def tap(i):
            if key:
                for back in (0,1):
                    for _ in range(45):
                        x=g.evaluate("i=>{const a=document.activeElement,e=document.querySelectorAll('input')[i];return a===e?1:(a.type==='radio'&&a.name&&a.name===e.name?(a.compareDocumentPosition(e)&2?3:2):0)}",i)
                        if x==1:g.keyboard.press('Space');return True
                        if x>1:
                            g.keyboard.press('ArrowDown' if x==2 else 'ArrowUp');g.wait_for_timeout(20)
                            if g.evaluate("i=>document.querySelectorAll('input')[i].checked",i):return True
                        else:g.keyboard.press('Tab')
                bad.append(f'KEY cannot reach input {i} on {s["id"]}');return False
            g.locator('input').nth(i).locator('xpath=ancestor::label').tap(timeout=3000);return True
        s=st()
        if s['back']:bad.append('Back shows on the first screen')
        for step in range(300):
            if s['n']!=1:bad.append(f"{s['n']} screens at once: {s['id']}");break
            if s['over']>0:bad.append(f"scroll {s['over']} on {s['id']}")
            if s['end']:break
            L=[x for x in s['L'] if x['top'] or x['type']=='text'];R=[x for x in L if x['type']=='radio' and x['name']];nav=[x for x in L if x['nav']]
            txt=[x for x in L if x['type']=='text']
            if txt and not g.locator('input').nth(txt[0]['n']).input_value():g.locator('input').nth(txt[0]['n']).fill('chatgpt.com/share/abc123');s=st();continue
            if s['pop']:pick=[x for x in L if x['pop']][0]
            elif R and not (any(x['c'] and x['ok'] for x in R) and nav) and not (R[0]['name'].startswith('answer') and any(x['c'] for x in R)):
                c=[x for x in R if x['ok']];w=[x for x in R if x['no']];nm=R[0]['name']
                if w and not right and nm.startswith('answer') and nm not in done and int(nm.split('-')[1])%2:pick=w[0]
                elif c:pick=c[0]
                elif nm.startswith('check') and not right and nm not in done:pick=R[1]
                elif R[0]['name'].startswith('check'):pick=[x for x in R if x['n']==R[0]['n']][0]
                elif nm.startswith('posted'):pick=R[0]
                elif any(x['c'] for x in R) and nav:pick=nav[0]
                else:pick=R[0]
                done.add(nm)
            elif nav:pick=nav[0]
            elif any(x['tick'] and not x['c'] for x in L):pick=[x for x in L if x['tick'] and not x['c']][0]
            else:bad.append('stuck on '+s['id']);break
            old=s
            if not tap(pick['n']):break
            s=st()
            if s['id']==old['id'] or s['pop']:continue
            # a new screen: Back must bring the old one back
            n+=1
            if len(s['back'])!=1:bad.append(f"{len(s['back'])} Back buttons on {s['id']}");break
            boxes.add(s['box'])
            if s['hit']:bad.append('Back covers the header on '+s['id'])
            if not tap(s['back'][0]):break
            o=st()
            if (o['id'],o['bars'])!=(old['id'],old['bars']):bad.append(f"Back from {s['id']} went to {o['id']} ({o['bars']}), not {old['id']}");break
            if o['pop']:bad.append('Back opened a pop-up on '+o['id'])
            if o['over']>0:bad.append(f"scroll {o['over']} on {o['id']} after Back")
            fw=[x for x in o['L'] if x['nav'] and not x['pop']] or [x for x in o['L'] if x['top'] and not x['pop'] and not x['c'] and x['type']=='radio' and x['t']==pick['t']]
            if len(fw)!=1:bad.append(f"{len(fw)} ways forward on {o['id']} after Back");break
            if not tap(fw[0]['n']):break
            z=st()
            if z['id']!=s['id']:bad.append(f"forward again from {o['id']} went to {z['id']}, not {s['id']}");break
            s=z
        else:bad.append('loop at '+s['id'])
        def onward(s):  # from an earlier screen to the last one
            m=0
            while not s['end'] and m<200 and not bad:
                q=[x for x in s['L'] if x['nav'] and not x['pop']] or [x for x in s['L'] if x['top'] and x['type']=='radio' and not x['pop'] and not x['c'] and (x['ok'] or x['name'].startswith('posted'))]
                if not q:bad.append('no way forward on '+s['id']);break
                if not tap(q[0]['n']):break
                s=st();m+=1
            return s,m
        # one step back from the last screen, forward, and send
        if not bad and s['back'] and tap(s['back'][0]):
            s,_=onward(st())
            if not g.evaluate("()=>document.querySelector('form').checkValidity()"):bad.append('Complete the drop does nothing after one step back')
        # all the way back to the first screen, then to the end again
        k=0
        while s['back'] and k<200 and not bad:
            if not tap(s['back'][0]):break
            s=st();k+=1
            if s['n']!=1:bad.append(f"{s['n']} screens on the way back");break
        if not bad and s['id']!='s1':bad.append('the way back ended on '+s['id'])
        s,m=onward(s)
        if not bad and m!=k:bad.append(f'{k} steps back but {m} forward')
        if not bad:
            g.click('button');g.wait_for_timeout(80)
            if '?' not in g.url:bad.append('Complete the drop does nothing after going all the way back')
        out=' '.join(map(str,(f,W,'key' if key else 'tap','right' if right else 'mixed',f'{n} screens, {k} back, {m} forward','Back at '+' / '.join(sorted(map(str,boxes))),' | '.join(dict.fromkeys(bad)) or 'OK')));b.close();return out
if __name__=='__main__':
    with ProcessPoolExecutor(4) as x:
        for l in x.map(one,N):print(l,flush=True)
