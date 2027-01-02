// Builds every drop as one plain HTML file: no JavaScript, one <style> block, one form, one "Complete the drop" button.
// Every screen but the first has Back, and checkpoints 1 to 5 are placed evenly by themselves (see "five checkpoints" below).
// Usage: node build.js <content.js> <out folder> <draft no> "<Class name>" "<Short title for the artifact>"
// Videos: put the mp4s in the out folder first; a missing one shows a dashed frame. VIDEO_BASE=https://... points them elsewhere.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const [,,SRC,OUT,DR,CLASS,SHORT]=process.argv;if(!SHORT){console.log('Usage: node build.js <content.js> <out> <draft no> "<Class name>" "<Short title>"');process.exit(1)}
const {W,DAYS}=require(path.resolve(SRC)),VB=process.env.VIDEO_BASE||'';
for(const [k,[label,fs_]] of Object.entries(DAYS)){const a=fs_.split(' ');a.forEach((f,i)=>{if(!W[f])throw Error('DAYS lists '+f+' but there is no W.'+f);Object.assign(W[f],{day:1,label,N:i+1,T:a.length,kind:'drop'})});if(!W[k+'_learned'])throw Error('No summary page W.'+k+'_learned');W[k+'_learned'].label=label}
const LOOK=fs.readFileSync(path.join(__dirname,'look.css'),'utf8');
const esc=s=>String(s).replace(/&(?!\w+;)/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),text=s=>String(s).replace(/<br>/g,' ').replace(/<[^>]+>/g,'').trim();
const hue=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const at=(st,t)=>{for(let i=1;i<st.length;i++)if(t<=st[i][0])return hue(st[i-1][1],st[i][1],(t-st[i-1][0])/(st[i][0]-st[i-1][0]));return st[st.length-1][1]};
// ---- mascot, drawn with layered shapes instead of gradient links
const body=()=>{let s='';for(let i=0;i<14;i++){const t=i/13,w=48-32*t,h=56-38*t;s+=`<rect x="${(16+3.5*t).toFixed(1)}" y="${(20+3.5*t).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(w/2).toFixed(1)}" fill="${at([[0,'#3f30c4'],[.45,'#5e5cf2'],[1,'#8f84fb']],t)}"/>`}return s};
const MZ=`<ellipse cx="40" cy="81" rx="17" ry="2.8" fill="#15171a" opacity=".14"/><g class="mz-body"><path d="M40 21 Q40.5 13 44.5 8.5" stroke="#5E5CF2" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="45" cy="7.5" r="6.5" fill="#FFD84A" opacity=".28"/><circle cx="45" cy="7.5" r="4.8" fill="#FFE27A" opacity=".5"/><circle cx="45" cy="7.5" r="3.1" fill="#FFD84A"/><circle cx="44" cy="6.5" r="1" fill="#fff"/><ellipse cx="15.5" cy="53" rx="4.8" ry="7.5" fill="#4643DB" transform="rotate(22 15.5 53)"/><g class="mz-arm"><ellipse cx="64.5" cy="49" rx="4.8" ry="7.5" fill="#4643DB" transform="rotate(-28 64.5 49)"/></g><ellipse cx="32" cy="76.5" rx="5.6" ry="3" fill="#2A1D9E"/><ellipse cx="48" cy="76.5" rx="5.6" ry="3" fill="#2A1D9E"/>${body()}<ellipse cx="28" cy="29" rx="9" ry="4.6" fill="#fff" opacity=".34" transform="rotate(-28 28 29)"/><rect x="21.5" y="34" width="37" height="25" rx="12.5" fill="#E9EEFF"/><rect x="21.5" y="34" width="37" height="22" rx="11" fill="#fff"/><g class="mz-eyes"><ellipse cx="33" cy="45.5" rx="3.7" ry="4.7" fill="#15171a"/><ellipse cx="47" cy="45.5" rx="3.7" ry="4.7" fill="#15171a"/><circle cx="34.4" cy="43.6" r="1.35" fill="#fff"/><circle cx="48.4" cy="43.6" r="1.35" fill="#fff"/></g><ellipse cx="27" cy="52" rx="2.7" ry="1.6" fill="#FF8FB1"/><ellipse cx="53" cy="52" rx="2.7" ry="1.6" fill="#FF8FB1"/><path d="M36.8 52 Q40 55.4 43.2 52" stroke="#15171a" stroke-width="1.9" fill="none" stroke-linecap="round"/></g>`;
const mz=()=>`<svg class="mz" viewBox="0 0 80 84" aria-hidden="true">${MZ}</svg>`;
// ---- drawings: replace url(#gradient) fills with plain shapes
// cover picture for a video, from posters/<name>.jpg
function POST(f){const q=path.resolve('posters',f.replace('.mp4','.jpg'));return fs.existsSync(q)?` poster="data:image/jpeg;base64,${fs.readFileSync(q).toString('base64')}"`:''}
function plain(h){
 const G={};h=h.replace(/<(linear|radial)Gradient id="(\w+)"([^>]*)>(.*?)<\/\1Gradient>/g,(_,k,id,a,b)=>{G[id]=[...b.matchAll(/offset="([\d.]+)" stop-color="(#\w+)"/g)].map(m=>[+m[1],m[2]]);return ''}).replace(/<defs>\s*<\/defs>/g,'');
 h=h.replace(/<rect width="180" height="320" fill="url\(#(\w+)\)"\/>/g,(_,id)=>Array.from({length:40},(x,i)=>`<rect y="${i*8}" width="180" height="${i<39?9:8}" fill="${at(G[id],i/39)}"/>`).join(''));
 h=h.replace(/<(circle|ellipse)([^>]*?) fill="url\(#(\w+)\)"\/>/g,(_,k,a,id)=>k==='circle'?[1,.86,.6].map((z,i)=>`<circle${a.replace(/ r="([\d.]+)"/,(m,r)=>` r="${(r*z).toFixed(1)}"`)} fill="${at(G[id],[1,.8,.2][i])}"/>`).join(''):`<ellipse${a} fill="${at(G[id],.55)}"/>`);
 h=h.replace(/url\(#(\w+)\)/g,(_,id)=>at(G[id],.5));if(/url\(/.test(h))throw Error('url() left: '+h.match(/.{60}url\(.{30}/)[0]);return h}
// ---- one page
// Ds = the parts of this day, in order (weekday parts or weekend levels, then the summary), each with .end = the words on the button that leads to the next one
function page(file,Ds,o={}){
 let d,P=0,QN=0;const many=Ds.length>1,G=[];
 const css=[],S=[];let n=0;const id=p=>p+(++n),rule=(s,v)=>css.push(s+'{'+v+'}');
 // A Next button is two boxes in one place. The first is ticked by the first tap and never unticked, so a checkpoint on it stays done
 // and "Complete the drop" is never blocked. From then on the second box takes its place, and Back and Next flip that one.
 const again=i=>'again-'+i,btn=(i,t,c='')=>`<label class="btn ${c}"><input class="sr" type="checkbox" id="${i}" aria-label="${esc(text(t))}">${t}</label>`,duo=(i,t,c='')=>btn(i,t,'first '+c)+btn(again(i),t,c);
 const go=(t,c='')=>{const i=id('go');return {id:i,html:duo(i,t,c)}};
 // taken(i): button i has been tapped, and Back hasn't undone it since. done(c,i): the same, when something other than a tap on i (c) counts as the first tap
 const has=i=>`:has(#${i}:checked)`,no=i=>`:not(${has(i)})`,odd=(a,b)=>`:is(${has(a)}${no(b)},${has(b)}${no(a)})`,bk=i=>'back-'+i,B=[],done=(c,i)=>`${c}:not(${odd(again(i),bk(i))})`,taken=i=>done(has(i),i),lab=t=>text(t).replace(/\s*→$/,'');
 // cond: when the screen may show · off: when it has been left · from: the steps Back undoes on it, each [step, when it was the way in] · via: the step that ends it
 let cond='',prev=[];const add=(html,o={})=>{S.push({html,cond:o.cond===undefined?cond:o.cond,off:o.off||'',cls:o.cls||'',from:o.from||prev,retry:o.retry,cp:o.cp});if(o.next!==undefined){cond=o.next;prev=[[o.via,'']]}};
 // A screen left by something other than a Next button (an ordering game, a pop-up): after Back, this button leads on again
 const redo=(i,c)=>{rule(`form${c} .redo-${i}`,'display:flex');return btn(again(i),'Next','redo redo-'+i)};
 // An answer that opens the next screen by itself. A chosen answer can't be tapped again, so each has a twin:
 // Back is off -> the first one counts, Back is on -> the twin counts. Tapping it always moves on.
 const twins=(b,L)=>{const I=L.map(()=>[id('a'),id('a')]);return {ids:I,on:`:is(:has(${I.map(x=>`#${x[0]}:checked`).join(',')})${no(b)},:has(${I.map(x=>`#${x[1]}:checked`).join(',')})${has(b)})`,html:L.map((make,k)=>{const [x,y]=I[k];rule(`form${has(b)} .twin-${y}`,'display:block;z-index:2');rule(`form${no(b)}${has(y)} .twin-${y}`,'display:block');rule(`form${has(b)}${no(x)} .twin-${x}`,'display:none');return `<span class="duo"><span class="one twin-${x}">${make(x)}</span><span class="two twin-${y}">${make(y)}</span></span>`})}};
  const rewatch=()=>`<details class="again"><summary><span class="open">Watch the video again</span><span class="shut">Close the video</span></summary>${vid(lastVid).replace('preload="metadata"','preload="none"').replace(/ poster="[^"]*"/,'')}</details>`;
 const step=(html,label,cls)=>{const g=go(lab(label));add(html+g.html,{off:taken(g.id),next:taken(g.id),via:g.id,cls})};
 const h2=t=>t?`<h2>${t.replace(/^<span[^>]*>|<\/span>$/g,'')}</h2>`:'',p=t=>Array.isArray(t)?`<ol class="todo">${t.filter(x=>!/^<a /.test(x)).map(x=>`<li>${x}</li>`).join('')}</ol>${t.filter(x=>/^<a /.test(x)).join('')}`:t?`<p>${t}</p>`:'';
 const how='<p class="how"><span class="tap">Press and hold, then tap Copy.</span><span class="key">Click the text to select it, then copy it.</span></p>';
 const mark=t=>esc(t).replace(/\n/g,'<br>').replace(/\[\[/g,'<u>').replace(/\]\]/g,'</u>').replace(/\[([^\]]+)\]/g,'<u>[$1]</u>');
 // a prompt over about 11 lines scrolls inside its own box, so the page never does
 const tall=t=>t.split('<br>').reduce((n,x)=>n+Math.max(1,Math.ceil(text(x).length/38)),0)>11;
 const box=t=>`<div class="prompt pick${tall(t)?' long" tabindex="0" role="group" aria-label="Prompt to copy':''}">${t}</div>`,tell=L=>L.some(tall)?how.replace('</p>','<span> Scroll to read it all.</span></p>'):how,pick=t=>box(t)+tell([t]);
 const vid=s=>d.videos.has(s.src)?`<video class="vid${s.wide?' wide':s.ar?'':' tall'}" src="${VB+s.src}" controls playsinline preload="metadata"${POST(s.src)} aria-label="${esc(s.label)}"></video>`:`<div class="soon"><b>${s.label}</b><small>Video goes here</small></div>`;
 const radio=(name,value,i,x='')=>`<input class="sr" type="radio" name="${name}" value="${esc(value)}" id="${i}"${x}>`;
 const confetti=`<div class="confetti" aria-hidden="true">${'<i></i>'.repeat(16)}</div>`;
 let made=null,lastVid=null;const last=i=>i===d.screens.length-1;
 const T={
 hero(s){step(`<p class="bub">${s.say}</p>${mz()}`,s.reply,'hero')},
 still(s,i){const b=h2(s.q)+p(s.p)+(s.vis?`<div class="pic">${s.vis}</div>`:'');if(s.back&&lastVid&&!last(i)){const g=go(lab(s.cta||'Done'));add(b+g.html+rewatch(),{off:taken(g.id),next:taken(g.id),via:g.id})}else last(i)?add(b):step(b,s.cta||'Continue')},
 frames(s,i){s.frames.forEach((x,k)=>{const b=h2(x.h)+p(x.p)+(x.vis?`<div class="pic">${x.vis}</div>`:'');last(i)&&k===s.frames.length-1?add(b):step(b,'Next')})},
 video(s,i){lastVid=s;const b=h2(s.q)+p(s.top)+vid(s)+p(s.p);last(i)?add(b):step(b,s.cta||'I’m done',s.wide?'film'+(s.top?' two':''):'')},
 copy(s,i){const L=(s.parts||[s]).map(x=>[x.where,made?mark(x.text).replace('{M}',made):mark(x.text)]),b=h2(s.q)+p(s.p)+L.map(([w,t])=>`<p class="where">${w}</p>`+box(t)).join('')+tell(L.map(x=>x[1]));const g=last(i)?null:go(lab(s.cta||'Done'));
  const ag=s.back&&lastVid?rewatch():'';
  g?add(b+g.html+ag,{off:taken(g.id),next:taken(g.id),via:g.id}):add(b+ag)},
 quiz(s,i){const q0=QN;QN+=s.cards.length;const name=k=>`answer-${q0+k+1}`,Q=s.cards.map(()=>({}));const look=(c,k,nm,cls,re)=>{const pair=s.pair||c.look;const L=c.opts.map((o,z)=>{const j=id('a'),v=text(o)||'Without captions';if(!re){if(z===c.r)Q[k].ok=j;else Q[k].no=Q[k].no?Q[k].no+':checked,#'+j:j}else if(z===c.r)Q[k].re=j;return `<label class="${pair?'tile':'opt c'+(z+1)} ${z===c.r?'ok':'no'}">${radio(nm,v,j,(text(o)?'':' aria-label="Without captions"')+' required')}${o}</label>`}).join('');
   return `<fieldset class="${cls}"><legend>${h2(c.q||s.q)}${c.pre?`<span class="qpre">${c.pre}</span>`:''}${c.ask?`<span class="qpre qask">${c.ask[0]} <b>${c.ask[1]}</b></span>`:''}${c.post?`<span class="qpre qpost">${c.post}</span>`:''}</legend>${pair||c.ask||!(c.t||c.vis)?'':`<div class="qcard">${c.vis||''}<span>${c.t}</span></div>`}${c.lab?`<p class="qlab">${c.lab}</p>`:''}<div class="${pair?(c.look==='stack'?'stack':'side'):'opts'}">${L}</div></fieldset>`};
  s.cards.forEach((c,k)=>{const f=look(c,k,name(k),'once'),g=go('Next','nx');add(f+g.html,{off:taken(g.id),next:taken(g.id),via:g.id,cp:c.cp})});
  const all=cond,in_=prev,rv=go(s.cards.length>1?'Try these again':'Try it again');add(`${h2(s.cards.length>1?'Look at these again':'Look at this again')}${s.cards.map((c,k)=>{const j=id('m');rule(`form${has(Q[k].no)} .${j}`,'display:block');return `<div class="miss ${j}">${c.s}${s.pair||c.look?'':': <b>'+text(c.opts[c.r])+'</b>'}<small>${c.why}</small></div>`}).join('')}${rv.html}`,{cond:all+`:has(${Q.map(q=>`#${q.no}:checked`).join(',')})`,off:taken(rv.id),retry:1});
  const way=k=>{const L=[];let ok='';for(let j=k-1;j>=0;j--){L.push([Q[j].go,has(Q[j].no)+ok]);ok+=has(Q[j].ok)}return [L,ok]}; // the last question missed, or else the way in
  let fine='';s.cards.forEach((c,k)=>{const f=look(c,k,`retry-${q0+k+1}`,'retry',1).replace(/(<input[^>]*?) required(?=\s*\/?>)/g,'$1'),g=go('Next','nx');Q[k].go=g.id;add(f+`<p class="hint">Not yet. Try ${c.opts.length>2?'another':'the other'} one.</p>`+g.html,{cond:taken(rv.id)+has(Q[k].no)+fine,off:taken(g.id),from:[...way(k)[0],[rv.id,way(k)[1]]],retry:1});fine+=`:is(${has(Q[k].ok)},${taken(g.id)})`});
  cond=all+fine;prev=[...way(s.cards.length)[0],[in_[0][0],way(s.cards.length)[1]]];const w=confetti+h2(s.win.h)+p(s.win.p);last(i)?add(w,{cls:'win'}):step(w,'Continue','win')},
 // one myth or fact at a time: tap, read why at once, then Next. The person's own format: the one exception to "answer everything first"
 myth(s,i){s.cards.forEach((c,k)=>{const nm=`answer-${++QN}`,J=[id('a'),id('a')],R=c.fact?1:0;J.forEach((j,z)=>rule(`form${has(j)} .why-${j}`,'display:block'));const g=go(lab(s.cta||'Next'),'nx'),
  f=`<fieldset class="once"><legend>${h2(s.q||'Myth or fact?')}</legend><div class="myth"><i aria-hidden="true">${c.e}</i><span>${c.t}</span></div><div class="side mf">${['Myth','Fact'].map((o,z)=>`<label class="opt c${z+1} ${z===R?'ok':'no'}">${radio(nm,o,J[z],' required')}${o}</label>`).join('')}</div>${J.map((j,z)=>`<p class="why ${z===R?'yes':'nope'} why-${j}"><b>${z===R?'Right.':'Not quite.'}</b> ${c.why}</p>`).join('')}</fieldset>`;
  if(last(i)&&k===s.cards.length-1)add(f);else add(f+g.html,{off:taken(g.id),next:taken(g.id),via:g.id,cp:c.cp})})},
 choose(s,i){const nm='choice-'+(++T.c),R=[];const L=s.opts.map((o,k)=>{const j=id('a');R.push(j);return `<label class="tile">${radio(nm,s.grid?o.v:text(o.v.replace(/<small.*/,'')),j,' required')}<span class="${s.grid?'big':'who'}">${o.v}</span></label>`}).join('');
  const v=id('go');rule(`form:has(${R.map(r=>`#${r}:checked`).join(',')})${no(v)} .pop-${R[0]}`,'display:flex');
  const res=s.opts.map((o,k)=>{rule(`form${has(R[k])} .res-${R[k]}`,'display:block');return `<div class="res res-${R[k]}"><span class="tag">${o.tag}</span><h3>${o.h}</h3>${p(o.p)}</div>`}).join('');
  add(`<fieldset><legend>${h2(s.q)}</legend><div class="${s.grid?'side':'stack'}">${L}</div></fieldset><div class="pop pop-${R[0]}"><div class="pc">${res}${btn(v,'Continue')}</div></div>${redo(v,has(v))}`,{off:taken(v),next:taken(v),via:v})},
 pick(s,i){const nm='check-'+(++T.c);let ok;const v=id('go'),one=(o,q,j)=>`<label class="opt c${q+1}${o.ok?' ok':''}">${radio(nm,text(o.t),j,' required')}${o.t}</label>`;const L=s.opts.map((o,q)=>{if(o.ok){const n=twins(bk(v),[j=>one(o,q,j)]);ok=[n,o];return n.html[0]}const j=id('a');let pops='';{rule(`form${has(j)} .pop-${j}`,'display:flex');const b=o.exit?'OK':o.btn||(o.fix?'I’ll try it':'Try again');pops+=`<div class="pop pop-${j}"><div class="pc"><span class="tag bad">${o.tag||'Not quite'}</span><h3>${o.h}</h3>${p(o.p)}${o.fix?pick(mark(o.fix)):''}<label class="btn">${radio(nm,'Trying again',id('x'))}${b}</label></div></div>`}
   return one(o,q,j)+pops}).join('');
  add(`<fieldset><legend>${h2(s.q)}${s.p?`<span class="qpre qnote">${s.p}</span>`:''}</legend><div class="opts">${L}</div></fieldset>`,{off:ok[0].on,next:ok[0].on,via:v});
  const o=ok[1],lv=/^Level (\d)/.exec(d.title);{const w=`${lv?'':confetti}<span class="tag">${o.tag||'Yes'}</span>${h2(o.h)}${p(o.p)}${lv?map(+lv[1],file):''}`;last(i)?add(w,{cls:'win'}):step(w,'Continue','win')}},
 flip(s,i){const j=s.cards.map(c=>`<label class="card"><input class="sr" type="checkbox"><span class="front"><i>?</i>${c.f}</span><span class="back">${s.t==='story'?`<span class="shot">${c.vis}</span>`:c.vis||''}<span class="words"><strong>${c.h||c.f}${c.tag?` <mark>${c.tag}</mark>`:''}</strong>${c.b}</span></span></label>`).join('');
  const g=go(lab(s.cta||'Continue'),s.open?'':'nx');add(`${h2(s.q)}${p(s.p)}<div class="cards${s.t==='story'?' story':s.cards[0].vis?'':' plain'}">${j}</div>${g.html}`,{off:taken(g.id),next:taken(g.id),via:g.id})},
 build(s,i){const V=[];s.slots.forEach((sl,k)=>{V[k]={gap:`<span class="gap gap-${P}-${k}">${sl.label.toLowerCase()}…</span>`,o:sl.opts.map(o=>({t:o.t||o,v:o.v||o,id:id('a')}))};rule(`form:has(${V[k].o.map(o=>`#${o.id}:checked`).join(',')}) .gap-${P}-${k}`,'display:none');V[k].o.forEach(o=>rule(`form${has(o.id)} .v-${o.id}`,'display:inline'))});
  const sen=m=>s.tpl.replace(/\{(\d)\}/g,(_,k)=>(m?V[k].gap:'')+V[k].o.map(o=>`<u class="v v-${o.id}">${o.v}</u>`).join(''));made=sen(0);
  s.slots.forEach((sl,k)=>{const g=go('Next','nx');add(`<div class="prompt">${sen(1)}</div><fieldset class="pic"><legend>${h2(sl.q)}</legend><div class="chips">${V[k].o.map((o,q)=>`<label class="opt c${q+1}">${radio(sl.label.toLowerCase(),o.t,o.id,' required')}${o.t}</label>`).join('')}</div></fieldset>${g.html}`,{off:taken(g.id),next:taken(g.id),via:g.id})});
  const m=h2(s.made)+p(s.madep)+pick(sen(0));last(i)?add(m):step(m,s.cta)},
 spot(s){const f=[],b=[];const v=s.vis.replace(/<button([^>]*)><\/button>/g,(_,a)=>{const l=/aria-label="([^"]*)"/.exec(a)[1],st=/style="([^"]*)"/.exec(a)[1],bad=/data-bad="([^"]*)"/.exec(a),j=id('a');(bad?b:f).push([j,l,bad&&bad[1]]);return `<label class="hit" style="${st}"><input class="sr${bad?'':' find'}" type="checkbox" name="mistakes" value="${l}" id="${j}" aria-label="${l}"></label>`});
  f.forEach(x=>(rule(`form${has(x[0])} .got-${x[0]}`,'display:inline'),rule(`form${has(x[0])} .not-${x[0]}`,'display:none')));b.forEach(x=>rule(`form${has(x[0])} .fine-${x[0]}`,'display:block'));
  const g=go('Continue','nx');add(`<fieldset class="look"><legend>${h2(s.q)}</legend>${v}</fieldset><div class="found">${f.map((x,k)=>`<span class="not-${x[0]}">?</span><b class="v got-${x[0]}">${x[1]}</b>`).join('')}</div>${b.map(x=>`<p class="fine fine-${x[0]}">${x[2]}</p>`).join('')}<div class="all"><h3 class="tag">${s.done.h}</h3></div>${g.html}`,{off:taken(g.id),next:taken(g.id),via:g.id})},
 order(s,i){const v=id('go'),N=s.tiles.length,free=s.free||[],w=s.steps||['shock','start','problem','worse','fix'],I=[];for(let z=1;z<=N;z++)I[z]=s.tiles.map(()=>id('a'));const by=o=>s.tiles.findIndex(t=>t.o===o);
  // step z is right when the tile for z is tapped; two "free" steps accept either order
  const right=z=>free.includes(z)?free.map(o=>I[z][by(o)]):[I[z][by(z)]];const dn=z=>{if(z<1)return '';if(!free.length||z!==free[1])return `:has(${right(z).map(x=>`#${x}:checked`).join(',')})`;const[a,b]=free;return `:has(#${I[a][by(a)]}:checked,#${I[b][by(a)]}:checked):has(#${I[a][by(b)]}:checked,#${I[b][by(b)]}:checked)`};
  let before='';for(let z=1;z<=N;z++){rule(`form${before}:not(${dn(z)}) .step-${z}`,'display:block');rule(`form${before}:not(${dn(z)}) .ask-${z}`,'display:block');const wrong=s.tiles.map((t,k)=>k).filter(k=>!right(z).includes(I[z][k]));rule(`form${before}:not(${dn(z)}):has(${wrong.map(k=>`#${I[z][k]}:checked`).join(',')}) .oops-${z}`,'display:block');right(z).forEach(x=>{rule(`form${has(x)} .num-${x}`,'display:flex');rule(`form${has(x)} .spot:has(#${x}) .step`,'display:none!important')});before+=dn(z)}
  add(`<fieldset><legend>${h2(s.q)}</legend>${p(s.p)}${w.map((x,z)=>`<p class="ask ask-${z+1}">Tap the ${x}</p>`).join('')}<div class="order">${s.tiles.map((t,k)=>`<div class="spot"><div class="fr">${t.vis}</div>${t.t}${w.map((x,z)=>`<label class="step step-${z+1} tile ${right(z+1).includes(I[z+1][k])?'ok':'no'}">${radio('step-'+(z+1),text(t.t),I[z+1][k],` aria-label="${esc(text(t.t))}" required`)}</label>${right(z+1).includes(I[z+1][k])?`<b class="num num-${I[z+1][k]}">${z+1}</b>`:''}`).join('')}</div>`).join('')}</div></fieldset>${w.map((x,z)=>`<p class="oops oops-${z+1}">Not that one. Look for the ${x}.</p>`).join('')}${redo(v,before)}`,{off:done(before,v),next:done(before,v),via:v});
  add(confetti+`<span class="tag">${s.done.tag}</span>`+h2(s.done.h)+p(s.done.p),{cls:'win'})},
 brief(s){step(`<div class="brief"><p class="lab">${s.from}</p><blockquote>“${s.quote}”</blockquote><p class="lab">What they need</p>${s.need.map((x,k)=>`<div class="rw"><b>${k+1}</b><span>${x}</span></div>`).join('')}</div>`,s.cta||'Continue')},
 input(s,i){const k=id('t'),v=id('go'),nm='posted'+(P?'-'+(P+1):''),n=twins(bk(v),[j=>`<label class="btn send">${radio(nm,'Yes',j,' required')}${s.btn}</label>`,j=>`<label class="btn quiet">${radio(nm,'Later',j)}${s.later[0]}</label>`]);add(`<fieldset><legend>${h2(s.q)}</legend>${p(s.p)}<input class="text" type="text" id="${k}" name="link${P?'-'+(P+1):''}" inputmode="url" autocomplete="off" placeholder="${s.ph}" aria-label="${esc(s.q)}" pattern="(https?://)?[\\w\\-]+(\\.[\\w\\-]+)+(/\\S*)?"><p class="err">Paste the full link, like ${s.ph}</p></fieldset><fieldset class="ways"><legend class="sr">What next?</legend>${n.html.join('')}</fieldset>`,{off:n.on,next:n.on,via:v});const [[y,y2],[z,z2]]=n.ids;rule(`form:has(#${y}:checked,#${y2}:checked) .if-yes-${P}`,'display:block');rule(`form:has(#${z}:checked,#${z2}:checked) .if-later-${P}`,'display:block')},
 celebrate(s){if(s.always)return add(`<div class="cel">${confetti}${mz()}<h2>${s.h}</h2>${p(s.sub)}<ul class="wins">${s.wins.map(w=>`<li>✓ ${w}</li>`).join('')}</ul></div>`);add(`<div class="res if-yes-${P}"><div class="cel">${confetti}${mz()}<h2>${s.h}</h2>${p(s.sub)}<ul class="wins">${s.wins.map(w=>`<li>✓ ${w}</li>`).join('')}</ul></div></div><div class="res if-later-${P}">${h2(s.laterH)}${p(s.laterP)}${map(LV(file).length-1,file)}</div>`)},
 locked(s){add(`<div class="res if-yes-${P}">${h2(s.q)}<div class="soon"><b>${s.label}</b><small>Video goes here</small></div></div><div class="res if-later-${P}">${h2(s.laterH)}${p(s.laterP)}</div>`)},
 learned(s){add(`<div class="idea">${mz()}${h2(s.idea)}</div>${s.points.map(x=>`<div class="lp"><i>✓</i><span>${x}</span></div>`).join('')}${s.hook?`<p class="next"><small>${s.when}</small>${s.hook}</p>`:''}`)},
 map(s){add(h2(s.h)+p(s.p)+map(0,file))}};
 T.story=T.flip;T.c=0;
 Ds.forEach((x,k)=>{d=x;P=k;made=lastVid=null;const from=S.length;d.screens.forEach((s,i)=>{if(!T[s.t])throw Error(file+': no plain-HTML version of '+s.t);const n0=S.length;T[s.t](s,i);for(let z=n0;z<S.length;z++)S[z].t=s.t;if(s.cp)S[n0].cp=s.cp});
  if(k<Ds.length-1){const e=S[S.length-1],g=go(d.end||'Next',e.t==='myth'?'nx':''),j=id('jump');G.push({go:g.id,jump:j});e.html+=g.html;e.off=taken(g.id);cond=o.jump?`:is(${taken(g.id)},${taken(j)})`:taken(g.id);prev=[[g.id,taken(g.id)],[j,`${taken(j)}:not(${taken(g.id)})`]]}
  for(let z=from;z<S.length;z++)S[z].part=k});
 S[S.length-1].html+='<button type="submit" data-checkpoint="5">Complete the drop</button>';
 // ---- five checkpoints, evenly spread: 1 on the first screen, 5 on "Complete the drop", 2 to 4 on the screens nearest 1/4, 1/2 and 3/4 of the way
 // through, counting what a learner sees with every answer right. Two equally near: the question, then the one without a video, then the later one.
 // Never on the homework link, which may be left empty. cp:2 on a screen (or on a quiz card) moves one by hand.
 // On a question it sits on the whole set of answers, anywhere else on the button. This breaks the LMS team's written rule on purpose: lms-rules.md, section 3.
 if(many){const R=S.filter(s=>!s.retry),N=R.length,ask=s=>['quiz','myth','pick','choose','spot','order','build'].includes(s.t)&&/<fieldset/.test(s.html),at_=[0];if(N<5)throw Error(file+': a day needs at least 5 screens for its 5 checkpoints');
  for(let k=2;k<5;k++){const t=(N-1)*(k-1)/4,own=R.findIndex(s=>s.cp===k),end=Math.min(N-5+k,...[2,3,4].filter(q=>q>k).map(q=>[q,R.findIndex(s=>s.cp===q)]).filter(x=>x[1]>=0).map(([q,i])=>i-(q-k)+1)),C=R.map((s,i)=>i).filter(i=>i>at_[k-2]&&i<end&&R[i].t!=='input');if(own>=0&&!C.includes(own))throw Error(file+`: checkpoint ${k} can't go on screen ${own+1}`);
   if(own<0&&!C.length)throw Error(file+`: no room for checkpoint ${k}; move the ones set by hand`);const f=i=>[Math.abs(i-t),ask(R[i])?0:1,R[i].t==='video'?1:0,-i];at_.push(own>=0?own:C.sort((a,b)=>{const x=f(a),y=f(b);for(let z=0;z<4;z++)if(Math.abs(x[z]-y[z])>1e-9)return x[z]-y[z];return 0})[0])}
  const said=at_.map((i,k)=>{const s=R[i],c=` data-checkpoint="${k+1}"`,h=s.html;let w='question';if(ask(s))s.html=h.replace('<fieldset','<fieldset'+c);else s.html=h.replace(/type="checkbox" id="(go\d+)" aria-label="([^"]*)"/,(m,a,l)=>{w='"'+l+'"';return `type="checkbox" name="reached-${k+1}" value="${l}"${c} id="${a}" aria-label="${l}"`});if(s.html===h)throw Error(file+`: nothing on screen ${i+1} can hold checkpoint ${k+1}`);return `${k+1} on S${i+1} ${w}`});
  console.log(`${file}: checkpoints ${said.join(' · ')} · 5 on S${N}`)}
 // a day page: a screen shows only while no later part has been opened
 const later=k=>{const g=G.slice(k).flatMap(x=>o.jump?[taken(x.go),taken(x.jump)]:[taken(x.go)]);return g.length?`:not(:is(${g.join(',')}))`:''};
 const opened=k=>k?`:is(${taken(G[k-1].go)}${o.jump?','+taken(G[k-1].jump):''})`:'';
 if(o.jump&&Ds.length>2)S[0].html+=`<details class="again"><summary><span class="open">Pick up where you left off</span><span class="shut">Close</span></summary><div class="list">${Ds.slice(1).map((x,k)=>x.kind==='learned'?'':duo(G[k].jump,text(x.title))).join('')}</div></details>`;
 // the control that opens the last block is required, so pressing Enter early can't send the form
 const gate=G.length?[G[G.length-1].go]:[...S[S.length-1].cond.matchAll(/#(go\d+)/g)].map(m=>m[1]).slice(0,1);let forms=S.map((s,i)=>`<section class="stage s${i+1} ${s.cls}">${s.html}</section>`).join('');if(many)forms=forms.replace(/(<input[^>]*?) required(?=\s*\/?>)/g,'$1');if(gate.length===1)forms=forms.replace(`id="${gate[0]}"`,`id="${gate[0]}" required`);
 S.forEach((s,i)=>rule(`form${s.cond}${s.off?`:not(${s.off})`:''}${later(s.part)} .s${i+1}`,'display:flex'));
 // Back: one switch per step, in one fixed place; only the switch for the way in shows
 S.forEach(s=>s.from.forEach(([i,when])=>{if(!i||(!o.jump&&/^jump/.test(i)))return;if(!B.includes(i))B.push(i);rule(`form${s.cond}${s.off?`:not(${s.off})`:''}${later(s.part)}${when} .for-${i}`,'display:flex')}));
 const backs=B.map(i=>`<label class="goback for-${i}"><input class="sr" type="checkbox" id="${bk(i)}" aria-label="Back"><span>Back</span></label>`).join('');
 const bars=(n,t,c='')=>`<ol class="bar${c}" aria-label="Part ${n} of ${t}">${Array.from({length:t},(x,k)=>`<li class="${k+1<n?'was':k+1===n?'now':''}"></li>`).join('')}<li class="txt">${n} of ${t}</li></ol>`;
 let bar,h1;if(many){const L_=Ds.filter(x=>/^Level \d/.test(x.title)),P_=L_.length?L_:Ds.filter(x=>x.kind!=='learned'),T_=P_.length;bar=Ds.map((x,k)=>!P_.includes(x)||T_<2?'':bars(P_.indexOf(x)+1,T_,' part part-'+(k+1))).join('');h1=Ds.map((x,k)=>`<span class="part part-${k+1}">${x.title}</span>`).join('');Ds.forEach((x,k)=>{rule(`.drop${opened(k)}${later(k)} .bar.part-${k+1}`,'display:flex');rule(`.drop${opened(k)}${later(k)} span.part-${k+1}`,'display:inline')})}
 else{d=Ds[0];bar=d.day&&d.N?bars(d.N,d.T):'';h1=d.title}
 let h=`<header><p class="week">${CLASS} · ${o.label||d.label}</p>${bar}<h1>${h1}</h1></header><main><form>${backs}${forms}</form></main>`;
 h=plain(h).replace(/ data-(visual|hit)(="[^"]*")?/g,'');
 // inline styles become classes
 const st={};h=h.replace(/<(\w+)([^>]*?) style="([^"]*)"([^>]*)>/g,(_,t,a,v,b)=>{const c=st[v]=st[v]||'u'+(Object.keys(st).length+1);const r=a+b;return `<${t}${/ class="/.test(r)?r.replace(/ class="/,` class="${c} `):r+` class="${c}"`}>`});
 for(const[v,c]of Object.entries(st))rule('.'+c+'.'+c,v);
 h=h.replace(/class="([^"]*)"/g,(_,c)=>{c=c.trim().split(/\s+/).join(' ');return c?`class="${c}"`:''}).replace(/ +>/g,'>');
 return {html:h,css:LOOK+css.join('\n')}}
// ---- roadmap, one drawing; k = levels cleared
const MP=f=>(W[f.slice(0,3)+'_map']||W.weekend_map).screens[0],LV=f=>MP(f).levels;
function map(k,f){const L=LV(f),M=L.length,H=330,P=[];for(let i=0;i<=M;i++)P.push([i===M?169:i%2?290:48,34+i*(H-58)/M]);let q=`M${P[0]}`;for(let i=1;i<=M;i++){const m=((P[i-1][1]+P[i][1])/2).toFixed(1);q+=` C${P[i-1][0]} ${m} ${P[i][0]} ${m} ${P[i].map(x=>+x.toFixed(1))}`}
 return `<svg class="map" viewBox="0 0 338 ${H}" role="img" aria-label="Roadmap: ${k} of ${M} levels cleared.${k<M?' Next: '+L[k].t+'.':''}"><path d="${q}" fill="none" stroke="#c3c8d2" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 11"/>${P.map(([x,y],i)=>{const s=i===M?'star':i<k?'was':i===k?'now':'';y=+y.toFixed(1);const r=i%2&&i<M;return `${s==='now'?`<circle cx="${x}" cy="${y}" r="24" fill="#cfcdfb"/>`:''}<circle cx="${x}" cy="${y}" r="18" fill="${s==='was'?'#17733f':s==='now'?'#4a3fe0':s==='star'&&k===M?'#ffd84a':'#d9dce3'}"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${s==='was'||s==='now'?'#fff':'#4b515c'}">${s==='star'?'★':s==='was'?'✓':i+1}</text><text x="${r?x-30:x+30}" y="${y+5}" text-anchor="${r?'end':'start'}" fill="${s==='was'||s==='now'?'#15171a':'#565d67'}">${i===M?MP(f).end:L[i].t}</text>`}).join('')}${k<M?`<svg x="${P[k][0]-15}" y="${(P[k][1]-48).toFixed(1)}" width="30" height="32" viewBox="0 0 80 84">${MZ}</svg>`:''}</svg>`}
// ---- the roadmap now closes the weekend opener, so it is not a page of its own
if(W.weekend_map&&W.weekend_dots)W.weekend_dots.screens.push(W.weekend_map.screens[0]);
const O=path.resolve(OUT);fs.mkdirSync(O,{recursive:true});for(const f of fs.readdirSync(O))if(f.endsWith('.html'))fs.unlinkSync(path.join(O,f));
const videos=new Set(fs.readdirSync(O).filter(f=>f.endsWith('.mp4'))),{JSDOM}=require('jsdom'),list=[];
function purge(css,doc){ // keep only rules this page uses
 const out=[];const parts=s=>{const r=[];let d=0,b=0;for(let i=0;i<s.length;i++){if(s[i]==='{')d++;if(s[i]==='}'&&!--d){r.push(s.slice(b,i+1).trim());b=i+1}}return r};
 const used=sel=>sel.split(/,(?![^(]*\))/).some(x=>{x=x.replace(/::[\w-]+|\[open\]/g,'').replace(/:(hover|focus-visible|checked|valid|invalid|focus|placeholder-shown)/g,'');for(let k=0;k<14;k++)x=x.replace(/:(not|has|is)\([^()]*\)/g,'');x=x.trim();if(!x||x==='*')return true;try{return !!doc.querySelector(x)}catch(e){return true}});
 const keep=r=>{const i=r.indexOf('{'),h=r.slice(0,i);if(h.startsWith('@media')){const k=parts(r.slice(i+1,-1)).filter(keep);return k.length?h+'{'+k.join('')+'}':''}if(h.startsWith('@'))return r;return used(h)?r:''};
 for(const r of parts(css)){const i=r.indexOf('{'),h=r.slice(0,i);if(h.startsWith('@media')){const k=parts(r.slice(i+1,-1)).map(keep).filter(Boolean);if(k.length)out.push(h+'{'+k.join('')+'}')}else if(keep(r))out.push(r)}
 const t=out.join('\n');return out.filter(r=>!r.startsWith('@keyframes')||new RegExp('animation:'+/@keyframes (\w+)/.exec(r)[1]+'\\b').test(t)).join('\n')}
for(const d of Object.values(W))d.videos=videos;
function write(f,Ds,o,meta){const{html,css}=page(f,Ds,o),doc=new JSDOM(`<body><div class="drop desk">${html}</div></body>`).window.document;
 fs.writeFileSync(path.join(O,f+'.html'),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${meta.head}</title><style>
${purge(css,doc)}
</style></head><body><div class="drop${/^(sat|sun)/.test(f)?' desk':''}">${html}</div></body></html>`);list.push([f,meta])}
const learnt='See what you learned today';
if(process.env.PER_DROP)for(const[f,d]of Object.entries(W)){if(!/_map$/.test(f))write(f,[d],{},{title:d.title,head:text(d.title)+' · '+d.label})}
else for(const[k,[label,fl]]of Object.entries(DAYS)){ // one page a day: its parts one after another, then the summary
 const Ds=[...(k==='sat'&&W.weekend_dots?[W.weekend_dots]:[]),...fl.split(' ').map(f=>W[f]),W[k+'_learned']],lv=x=>/^Level (\d+)/.exec(x.title);
 Ds.forEach((x,i)=>{const n=Ds[i+1];if(n)x.end=n.kind==='learned'?learnt:/^Homework/.test(n.title)?'See your homework':lv(n)?(lv(x)?'Next level':'Start '+lv(n)[0]):'Next'});
 write(label.toLowerCase(),Ds,{label,jump:k==='sat'||k==='sun'},{title:label,head:label+' · '+CLASS})}
execFileSync('prettier',['--write','--log-level','warn','--print-width','150','--html-whitespace-sensitivity','css',...list.map(([f])=>path.join(O,f+'.html'))],{stdio:'inherit'});
// ---- review page: only for us, never uploaded to the LMS (it may use JavaScript)
const N={mon:'Mon',tue:'Tue',wed:'Wed',thu:'Thu',fri:'Fri',sat:'Sat',sun:'Sun'};
const tab=(f,d)=>!process.env.PER_DROP?d.title:f==='weekend_dots'?'Weekend · Put it together':/_learned/.test(f)?N[f.slice(0,3)]+' · Learned':/^Level (\d)/.test(d.title)?d.title.slice(0,7):/^Homework/.test(d.title)?'Homework':N[f.slice(0,3)]+' '+f.slice(3);
const has=f=>list.some(x=>x[0]===f),ORD=Object.entries(DAYS).flatMap(([k,[,a]])=>[...(k==='sat'?['weekend_dots']:[]),...a.split(' '),k+'_learned']).filter(has),TB=[...ORD,...list.map(x=>x[0]).filter(f=>!ORD.includes(f))].map(f=>[f,W[f]||list.find(x=>x[0]===f)[1]]);
fs.writeFileSync(path.join(O,'index.html'),`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${SHORT} — Draft ${DR}</title><style>*{box-sizing:border-box}html,body{height:100%}body{margin:0;display:flex;flex-direction:column;background:#dcdcd8;font-family:system-ui,sans-serif;color-scheme:light}.bar{flex:none;display:flex;gap:7px;padding:10px 14px;background:#15171a;overflow-x:auto}.bar button{flex:none;border:0;border-radius:10px;padding:9px 13px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;background:#33363c;color:#fff}.bar button.on{background:#fff;color:#15171a}iframe{flex:1;width:100%;border:0;min-height:0}</style></head><body><div class="bar">${TB.map(([f,d],k)=>`<button type="button" data-f="${f}.html"${k?'':' class="on"'}>${tab(f,d)}</button>`).join('')}</div><iframe id="f" src="${TB[0][0]}.html" title="Drop"></iframe><script>
var B=[].slice.call(document.querySelectorAll('.bar button')),F=document.getElementById('f');
function open(b){B.forEach(function(x){x.classList.toggle('on',x===b)});b.scrollIntoView({block:'nearest',inline:'center'});F.src=b.dataset.f}
B.forEach(function(b){b.onclick=function(){open(b)}});
// stands in for the LMS: after "Complete the drop", open the next one
F.addEventListener('load',function(){try{if(F.contentWindow.location.href.indexOf('?')>0){var i=B.findIndex(function(x){return x.classList.contains('on')});if(B[i+1])open(B[i+1])}}catch(e){}});
</script></body></html>`);
console.log(list.length+(process.env.PER_DROP?' drops':' days'));
