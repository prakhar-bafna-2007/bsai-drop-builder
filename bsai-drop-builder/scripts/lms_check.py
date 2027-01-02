"""Checks built drops against the LMS team's rules. Usage: python3 lms_check.py <folder>   Rule 3 (five checkpoints): fails if a day hasn't exactly five, in order, each with a name and a value. It then says how many sit on Next buttons, which the
LMS team's written rule doesn't allow: the person chose that on Dec 29, 2026 (lms-rules.md, section 3). Never call that part passed."""
import sys,re,pathlib,html.parser
BUNNY='https://vz-aaf3ef7a-e4a.b-cdn.net/'  # the only outside address a drop may use, and only for videos and their covers (lms-rules.md, section 2)
bad=[];n=0;three=[];nxt=0
for f in sorted(pathlib.Path(sys.argv[1]).glob('*.html')):
    if f.stem=='index':continue
    n+=1;s=f.read_text();say=lambda t:bad.append(f'{f.name}: {t}');tags=[]
    class P(html.parser.HTMLParser):
        def handle_starttag(self,t,a):tags.append((t,dict(a),self.getpos()))
        handle_startendtag=handle_starttag
        def handle_endtag(self,t):
            if t=='fieldset':tags.append(('/fieldset',{},self.getpos()))
    P().feed(s);T=[t for t,_,_ in tags]
    for t in('script','iframe','object','embed','base','link'):
        if t in T:say(f'<{t}> is not allowed')
    for t,a,_ in tags:
        if any(k.startswith('on') for k in a):say('event attribute on '+t)
        if t=='meta' and 'http-equiv' in a:say('meta http-equiv')
        if 'style' in a:say('inline style on '+t)
        if any('javascript:' in str(v).lower() for v in a.values()):say('javascript: link')
        for k in('src','poster'):
            if re.match(r'(https?:)?//',a.get(k) or '') and not(t in('video','source') and a[k].startswith(BUNNY)):say(f'external {t} {k}')
        if t=='a':  # links and files (lms-rules.md, section 5)
            h=a.get('href') or ''
            if re.match(r'(https?:)?//(drive|docs)\.google\.com/',h) and re.search(r'[?&]export=download|/export\?',h):say(f'direct download link, use the view page: {h}')
            if h.startswith('data:'):say('a file packed inside the page: the LMS removes it')
            if re.match(r'(https?:)?//',h) and a.get('target')!='_blank':say(f'link does not open in a new tab: {h}')
        if t=='input' and a.get('type') in('radio','text') and not a.get('name'):say('answer without a name')
        if t=='input' and a.get('type')=='radio' and not a.get('value'):say('answer without a value')
        if [k for k in a if k.startswith('data-') and k!='data-checkpoint']:say('extra data attribute')
    # rule 3: 1 to 5 in order; on a question (the fieldset around its answers) or on a named button; 1 on the first screen
    C=[(t,a,k) for k,(t,a,_) in enumerate(tags) if 'data-checkpoint' in a];no=lambda t:three.append(f'{f.name}: {t}')
    if [a['data-checkpoint'] for _,a,_ in C]!=list('12345'):no('checkpoints are '+(', '.join(a['data-checkpoint'] for _,a,_ in C) or 'missing')+', not 1 to 5 in order')
    for t,a,k in C:
        if t=='fieldset':
            I=[]
            for u,b,_ in tags[k+1:]:
                if u=='/fieldset':break
                if u=='input':I.append(b)
            if not I or any(not b.get('name') or not b.get('value') for b in I):no(f'checkpoint {a["data-checkpoint"]}: an answer has no name or value')
        elif t=='input':
            nxt+=1
            if not a.get('name') or not a.get('value'):no(f'checkpoint {a["data-checkpoint"]} has no name or value')
        elif t!='button':no(f'checkpoint {a["data-checkpoint"]} is on <{t}>')
    if C and [t for t,_,_ in tags[:C[0][2]]].count('section')!=1:no('checkpoint 1 is not on the first screen')
    if T.count('style')!=1:say('needs one <style>')
    if re.search(r'@import|url\(',s):say('@import or url()')
    if not s.startswith('<!doctype html>') and not s.startswith('<!DOCTYPE html>'):say('doctype')
    if 'lang="en"' not in s:say('lang')
    for t in('title','header','main','h1','form'):
        if T.count(t)!=1:say(f'needs one <{t}>')
    if 'section' not in T:say('no <section>')
    b=re.findall(r'<button[^>]*>.*?</button>',s,re.S)
    if len(b)!=1 or re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',b[0])).strip()!='Complete the drop' or 'type="submit"' not in b[0] or 'data-checkpoint="5"' not in b[0]:say('button must be one "Complete the drop" submit')
    if b and not re.match(r'\s*</section>\s*</form>',s[s.rfind('</button>')+9:]):say('button is not last in the form')
    fa=[a for t,a,_ in tags if t=='form'][0]
    if fa:say('form has attributes')
    h=[int(t[1]) for t in T if re.fullmatch('h[1-6]',t)]
    if h[0]!=1 or any(y-x>1 for x,y in zip(h,h[1:])) or max(h)>3:say(f'heading order {h}')
    ids=[a['id'] for _,a,_ in tags if 'id' in a]
    if len(ids)!=len(set(ids)):say('duplicate id')
print('\n'.join(bad) or f'{n} drops: rules 1, 2 and 4 pass');print('\n'.join(three) or 'five checkpoints a day, in order');print(f'{nxt} of {4*n} checkpoints before "Complete the drop" sit on Next buttons: against the LMS team\'s written rule, by choice');sys.exit(bool(bad or three))
