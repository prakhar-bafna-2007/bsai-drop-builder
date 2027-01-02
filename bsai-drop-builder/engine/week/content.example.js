// EXAMPLE of quality and format, not of topics: the Social Media week, Draft 18. Replace the drops, the examples and the drawings.
// Each W.<file> is one drop: a title, a one-line goal (for us, never shown) and its screens. Screen types: references/week-engine.md.
const {pic,scene}=require('./art.js');
const fr=(c,h,x='')=>`<div class="fr ${c}">${h}${x}</div>`;
const row=(...a)=>`<div class="picrow" data-visual>${a.join('')}</div>`;
const rows=(...a)=>`<div class="rows">${a.map((t,i)=>`<div class="rw"><b>${i+1}</b><span>${t}</span></div>`).join('')}</div>`;
const prompt=t=>`<div class="prompt" data-visual>${t}</div>`;
const W={};
const {art,land}=require('./art2.js');
const g4=`<div class="five four4" data-visual>${['g1','g2','g3','g4'].map(n=>fr('',art(n))).join('')}</div>`;
const sheet=`<div class="five three3 sheet" data-visual>${[[{},'Happy'],[{mood:'sad'},'Sad'],[{arm:'up'},'Waving']].map(([o,t])=>`<div><div class="fr">${art('ele',o)}</div><small class="sec">${t}</small></div>`).join('')}</div>`;
const cap=(n,t)=>`<div class="reel" data-visual>${art(n)}<div class="cap"><span>${t}</span></div><div class="bar"><i style="width:60%"></i></div></div>`;
const say=(...a)=>`<div class="cm" data-visual>${a.map(t=>`<div>${t}</div>`).join('')}</div>`;
const tn=(t,long)=>`<span class="tn${long?' lg':''}">${pic(4,{},'20 60 140 120')}<b>${t}</b></span>`;
const endc=(t)=>`<span class="tn en">${pic(6,{},'0 60 180 130')}<b>${t}</b></span>`;
const capd2=(...a)=>`<div class="five three3">${a.map(([n,t])=>`<div><div class="fr">${art(n)}</div><small class="sec">${t}</small></div>`).join('')}</div>`;
const vid=(q,src)=>({t:'video',ar:1,q,label:q,src,cta:'Let me try'});

// ================= WEEKDAYS: two short drops a day, at most 3 questions a day =================
W.mon1={title:'See what you can create with AI',goal:'Four kinds of content, and choosing the goal before the style.',screens:[
 {t:'hero',say:'You’ve seen AI videos. But what else can you make?',reply:'Show me'},vid('What you can create','c_mon1.mp4')]};
W.mon2={title:'See how people earn from AI content',goal:'Four ways to earn, what UGC is, and how to find a first client.',screens:[
 {t:'hero',say:'People get paid for AI content. How does that work?',reply:'Tell me'},vid('Four ways to earn','c_mon2.mp4'),
 {t:'quiz',q:'Which one is it?',cards:[
  {t:'A shoe brand pays you for a video, then posts it on its own page.',opts:['UGC','Your own channel'],r:0,s:'The shoe brand’s video',why:'You make it. The brand posts it.'},
  {t:'You found your first client. What do you send?',opts:['A price list','A sample made for them'],r:1,s:'First message to a client',why:'They can see what you’d do for them.'},
  {t:'Which one usually takes longer to earn from?',opts:['Your own channel','A video for a brand'],r:0,s:'Takes longer to earn from',why:'Enough people have to be watching first.'}],
  win:{h:'Now you know the four ways',p:'Pick one to start with. You can add others later.'}}]};
W.mon_learned={kind:'learned',title:'What did you learn today?',screens:[{t:'learned',idea:'One skill can earn in four ways.',points:['Goal first, style second','UGC: you make it, the brand posts it','To win a client, show a sample'],when:'Come back tomorrow',hook:'See how an AI video is made.'}]};
W.tue1={title:'Know how an AI video is made',goal:'The six building blocks of an AI video, each with a plain meaning.',screens:[
 {t:'hero',say:'Most AI story videos have the same 6 building blocks.',reply:'What are they?'},
 {t:'video',q:'How an AI video is made',label:'How an AI video is made',src:'tue1.mp4',cta:'Got it'}]};
W.tue2={title:'Know what each step does',goal:'Recognise script, character sheet, storyboard, animation, voiceover and edit.',screens:[
 {t:'hero',say:'Script, storyboard, voiceover, edit. Can you tell which is which?',reply:'Let me try'},
 {t:'quiz',q:'Which one is this?',cards:[
  {vis:sheet,t:'An elephant character: happy, sad, waving',opts:['Storyboard','Character sheet'],r:1,s:'One character, three moods',why:'It shows how one character looks.'},
  {vis:g4,t:'A story about sharing an umbrella, in 4 pictures',opts:['Storyboard','Script'],r:0,s:'The story in 4 pictures',why:'A story told in pictures is a storyboard.'},
  {vis:'',t:'You record yourself reading the story',opts:['Edit','Voiceover'],r:1,s:'Reading the story aloud',why:'A voice over the video is the voiceover.'}],
  win:{h:'You can speak the language now',p:'These are the words video makers use every day.'}}]};
W.tue_learned={kind:'learned',title:'What did you learn today?',screens:[{t:'learned',idea:'Most AI story videos have 6 building blocks.',points:['Script, character sheet, storyboard','Animation, voiceover, edit','A storyboard is the story in pictures'],when:'Come back tomorrow',hook:'See what this skill can do for you.'}]};
W.wed1={title:'Get better pictures with a clear prompt',goal:'A clear prompt gets a better picture, and a style word sets the look.',screens:[
 {t:'hero',say:'Same AI, two people. One gets a dull picture, one gets a beautiful one.',reply:'What’s different?'},{t:'still',q:'The prompt',p:'A prompt is the message you type to AI. The more clearly you describe it, the better the result.',vis:`<div class="five three3 pr2" data-visual><div><div class="fr">${art('tea0')}</div><small class="sec">“A cup of tea.”</small></div><div><div class="fr">${art('tea1')}</div><small class="sec">“Clay cup of chai on a railway bench, sunrise, steam, warm light.”</small></div></div>`,cta:'What else helps?'},
 {t:'still',q:'Add a style word',p:'One word can change the whole look.',vis:capd2(['kid','“Cartoon”'],['anime','“Anime”'],['film','“Cinematic”']),cta:'Let me build one'},
 {t:'build',tpl:'{0} on a rainy city street, soft sunrise light. {1}. Tall phone-shaped picture, no text.',slots:[
  {label:'What',q:'What’s in the picture?',opts:[{t:'An auto-rickshaw',v:'A green and yellow auto-rickshaw'},{t:'A street dog',v:'A brown street dog in a tiny scarf'},{t:'A tea seller',v:'A smiling tea seller with a steaming kettle'}]},
  {label:'Style',q:'Which style?',opts:[{t:'Papercraft',v:'Papercraft, made of cut paper'},{t:'Anime',v:'Anime style'},{t:'Cinematic',v:'Cinematic, like a scene from a film'},{t:'Clay',v:'Made of clay, like a stop-motion film'}]}],
  made:'Your picture prompt',madep:'Paste it in ChatGPT. Then change only the style and compare.',copy:1}]};
W.wed2={title:'Keep your character the same in every picture',goal:'A reference picture stops AI from guessing.',screens:[
 {t:'hero',say:'AI drew a lovely character. In the next picture, he’s someone else.',reply:'Why?'},vid('Keep your character the same','c_wed2.mp4'),
 {t:'quiz',q:'What should you do?',cards:[
  {t:'Your elephant looks different in every picture.',opts:['Give AI the first picture','Ask again with the same words'],r:0,s:'A different elephant each time',why:'With a reference picture, AI doesn’t have to guess.'},
  {t:'You need him sad in the next scene.',opts:['Describe him again from the start','Add his picture, and say he’s sad'],r:1,s:'Making him sad',why:'Same picture, new mood. He stays the same.'}],
  win:{h:'Same character, every time',p:'Save one good picture and use it as your reference.'}}]};
W.wed_learned={kind:'learned',title:'What did you learn today?',screens:[{t:'learned',idea:'Tell AI clearly, and show it a picture.',points:['A clear prompt gets a better picture','A style word sets the look','A reference picture keeps a character the same'],when:'Come back tomorrow',hook:'Learn why people keep watching.'}]};
W.thu1={title:'Keep people watching your video',goal:'Hook and watch time.',screens:[
 {t:'hero',say:'Many people leave a video in the first few seconds. How do you keep them?',reply:'Show me how'},vid('Why people keep watching','c_thu1.mp4')]};
W.thu2={title:'Get people to tap and follow',goal:'Thumbnail, captions and call to action.',screens:[
 {t:'hero',say:'Three small things decide if people tap, understand and follow you.',reply:'Which three?'},{t:'frames',frames:[
  {mid:1,vis:`<div class="thb" data-visual><b>She never came back</b>${art('anime',0,'14 60 152 170')}</div>`,h:'Thumbnail',p:'The picture people see before they play. Use one face, and a few big words.'},
  {mid:1,vis:row(cap('g3','Gopu shares his umbrella.')),h:'Captions',p:'The spoken words shown on the video. Many people watch with the sound off.'},
  {vis:say('“Follow me for one story every Sunday.”'),h:'Call to action',p:'One line telling people what to do next. Give them a reason, and ask for one thing.'}]},{t:'quiz',q:'Which works better?',cards:[
  {q:'Which thumbnail would you open?',look:'stack',opts:[tn('My full story about the day I lost my first job and what I learned',1),tn('I lost my job')],r:1,s:'“I lost my job”',why:'A few big words are easy to read on a phone.'},
  {q:'Which ending would make you follow?',look:'stack',opts:[endc('Follow for one recipe every Sunday'),endc('Like, share, comment, save and follow')],r:0,s:'“One recipe every Sunday”',why:'It asks for one thing, and gives a reason.'}],
  win:{h:'Tap, understand, follow',p:'Thumbnail, captions, call to action.'}}]};
W.thu_learned={kind:'learned',title:'What did you learn today?',screens:[{t:'learned',idea:'People stay when the first line gives them a reason.',points:['Hook: a problem, a surprise or a result','Watch time: how long people stay','Thumbnail, captions, call to action'],when:'Come back tomorrow',hook:'Learn what makes a video look professional.'}]};
W.fri1={title:'Direct AI like a filmmaker',goal:'Wide shot, close-up, slow motion and light, said in a prompt.',screens:[
 {t:'hero',say:'Same drink, two ads. One looks cheap, one looks expensive. What’s different?',reply:'Show me'},vid('Four shots that change a video','c_fri1.mp4')]};
W.fri2={title:'Make videos that are truly yours',goal:'Why copying gets videos removed, and why YouTube asks for original work.',screens:[
 {t:'hero',say:'Your video is doing well. Then it disappears.',reply:'What happened?'},vid('Why original videos win','c_fri2.mp4'),
 {t:'quiz',q:'What would you do?',cards:[
  {t:'You want to make a video with a famous superhero.',opts:['Make it, everyone loves him','Invent a hero of your own'],r:1,s:'The famous superhero',why:'He belongs to someone else.'},
  {t:'One of your videos did well. What next?',opts:['Tell a new story','Post it again with small changes'],r:0,s:'After a video does well',why:'YouTube wants original videos, not repeats.'},
  {t:'You want to show the cold drops on a bottle.',opts:['Wide shot','Close-up'],r:1,s:'Cold drops on a bottle',why:'A close-up shows one small detail.'}],
  win:{h:'You think like a creator now',p:'Your own idea, shown with the right shots.'}}]};
W.fri_learned={kind:'learned',title:'What did you learn today?',screens:[{t:'learned',idea:'Good shots and an original idea make a video stand out.',points:['Wide shot, close-up, slow motion, warm light','Say the shot in your prompt','Invent your own character'],when:'Come back tomorrow',hook:'Make your own AI film and post it.'}]};

// ================= WEEKEND: the class project, level by level =================
const STUCK={t:'I’m stuck',tag:'Let’s fix it',h:'Rewatch the video and pause at each step',p:'',btn:'Try again'};
const NOVID={t:'Flow won’t make videos now',tag:'Try later',h:'Out of credits, or free video is paused',p:'You get 50 free credits a day. Free video can pause from 7:30 to 10:30 PM. Try again when it’s back.',exit:1};
W.weekend_dots={kind:'drop',day:0,label:'Weekend',title:'How is an AI film made?',goal:'Everyone starts the project knowing how an AI film is made, and what they’ll build.',screens:[
 {t:'hero',say:'A film with no camera and no actors. See how it’s made, then make your own.',reply:'Show me'},
 {t:'video',ar:1,q:'How an AI film is made',label:'How an AI film is made',src:'dots1.mp4',cta:'Next'},
 {t:'video',ar:1,q:'Your project this weekend',label:'Your project this weekend',src:'dots3.mp4',cta:'Open your roadmap'}]};
const LV=[{f:'sat1',t:'Create your character'},{f:'sat2',t:'Give it friends'},{f:'sat3',t:'Write the script'},{f:'sat4',t:'Make it talk'},{f:'sun1',t:'Make it longer'},{f:'sun2',t:'Make a thumbnail'},{f:'sun3',t:'Post it on YouTube'}];
W.weekend_map={kind:'map',label:'Weekend',title:'Make your own AI film',screens:[{t:'map',h:'Make your own AI film',p:'7 levels to clear.',end:'Film posted',levels:LV,sat:4}]};
W.sat1={title:'Level 1: Create your cartoon character',goal:'One original cartoon character, saved in ChatGPT.',screens:[
 {t:'hero',say:'You’re making an AI film for YouTube. First, it needs a star.',reply:'Create my star'},
 {t:'video',ar:1,q:'See how it’s done',label:'Creating a character in ChatGPT',src:'sat1.mp4',cta:'Now make yours'},
 {t:'copy',q:'Your character prompt',where:'Copy this prompt for ChatGPT',text:'Act as a cartoon expert. Create an image of a cartoon character: [[Chiku, a talking elephant who lives in a village]]. [[He is orange, wears big round glasses and carries a tiny red backpack]]. Style: [[papercraft]], colourful, like a scene from an animated film. Make it an original character. No words in the picture.',p:'Change the blue words to make it yours.',back:1,cta:'I’ve made mine'},
 {t:'pick',q:'Look at your character. What do you see?',opts:[{t:'I love it, and it’s new',ok:1,tag:'Level 1 clear',h:'You have a star',p:'Keep this chat open. You’ll use it for the next two levels.'},{t:'It looks like a famous cartoon',tag:'Let’s fix it',h:'Make it your own',p:'Don’t use characters other people own.',fix:'Change this character so it doesn’t look like any famous cartoon. Give it a different face shape, clothes and colours. Keep its name.'},{t:'Something looks wrong',tag:'Let’s fix it',h:'Ask for one fix at a time',p:'Check the face, hands and eyes.',fix:'Keep everything the same. Fix only [what is wrong].'},STUCK]}]};
W.sat2={title:'Level 2: Give your character friends',goal:'A second picture with the same character and new friends. Both pictures saved.',screens:[
 {t:'hero',say:'Your star is ready. Now give it friends to act with.',reply:'Add friends'},
 {t:'video',ar:1,q:'See how it’s done',label:'Adding friends and saving both pictures',src:'sat2.mp4',cta:'Now make yours'},
 {t:'copy',q:'Your friends prompt',where:'Copy this, for the same ChatGPT chat',text:'Create one more image of the same character, this time with [[3 animal friends]]. Keep my character exactly the same: same face, colours and clothes. No words in the picture.',p:'Change the blue words to make it yours.',back:1,cta:'I’ve made mine'},
 {t:'pick',q:'Put both pictures side by side. Is your star the same?',opts:[{t:'Yes, the same',ok:1,tag:'Level 2 clear',h:'Your cast is ready',p:'Save both pictures now. You’ll need them in Level 4.'},{t:'It looks different',tag:'Let’s fix it',h:'Ask for the same character',p:'',fix:'Remake this picture. My character must match my first picture exactly: same face, colours and clothes. Keep the friends.'},{t:'It added words',tag:'Let’s fix it',h:'Ask for no words',p:'',fix:'Keep everything the same. Remove all the words from the picture.'},STUCK]}]};
W.sat3={title:'Level 3: Write a 10-second script',goal:'A 10-second script that opens with a hook.',screens:[
 {t:'hero',say:'Your characters need something to say. ChatGPT writes it, you choose the idea.',reply:'Write it'},
 {t:'video',ar:1,q:'See how it’s done',label:'Getting a 10-second script from ChatGPT',src:'sat3.mp4',cta:'Now make yours'},
 {t:'copy',q:'Your script prompt',where:'Copy this, for the same ChatGPT chat',text:'Act as a content script expert. Write a 10-second script for my character. The story: [[someone ate his lunch, and he wants to know who]]. The first line must be a hook: a problem, a surprise or a question. My character speaks 20 words or fewer. Tell me what happens, what he says, and the music.',p:'Change the blue words to make it yours.',back:1,cta:'I’ve got mine'},
 {t:'pick',q:'Read your character’s lines aloud. How are they?',opts:[{t:'Short, with a good first line',ok:1,tag:'Level 3 clear',h:'Your script is ready',p:'Next, your character says it.'},{t:'Too long for 10 seconds',tag:'Let’s fix it',h:'Ask for fewer words',p:'',fix:'Shorten it. My character must speak 20 words or fewer. Keep the first line.'},{t:'The first line is boring',tag:'Let’s fix it',h:'Ask for more hooks',p:'',fix:'Give me 5 new first lines. Each must be a problem, a surprise or a question. No greetings.'},STUCK]}]};
W.sat4={title:'Level 4: Make your character talk',goal:'A 10-second video where the character moves and speaks.',screens:[
 {t:'hero',say:'You have pictures and a script. Google Flow turns them into a video.',reply:'Bring it to life'},
 {t:'video',ar:1,q:'See how it’s done',label:'Making the character talk in Google Flow',src:'sat4.mp4',cta:'I’ve made mine'},
 {t:'pick',q:'Play your video. What happens?',opts:[{t:'It moves and talks',ok:1,tag:'Level 4 clear',h:'Your character is alive',p:'The first part of your film is made.'},{t:'It looks different',tag:'Let’s fix it',h:'Ask Flow to match your pictures',p:'',fix:'Make this video again. Keep every character exactly as in my two pictures: same face, colours and clothes.'},{t:'It says the wrong words',tag:'Let’s fix it',h:'Give it the exact line',p:'',fix:'Make this video again. The character says exactly this, and nothing else: “[your line]”'},NOVID]}]};
W.sat_learned={kind:'learned',title:'What did you learn today?',screens:[{t:'learned',idea:'You invented a character and made it talk.',points:['Ask AI to keep your character the same','Open your script with a hook','Pictures plus a script make a video'],when:'Come back tomorrow',hook:'Make it longer, add a thumbnail and post it on YouTube.'}]};
W.sun1={title:'Level 5: Make a longer video',goal:'Two 10-second videos joined into one film and downloaded.',screens:[
 {t:'hero',say:'Your first video is 10 seconds. Make a second one and join them.',reply:'Make it longer'},
 {t:'video',ar:1,q:'See how it’s done',label:'Making a second video and joining both',src:'sun1.mp4',cta:'Now make yours'},
 {t:'copy',q:'Your second video prompt',where:'Copy this, for the same Flow chat',text:'Create another video of the same concept. This time, [[he finds out who ate his lunch]]. Keep the same characters, place and voice.',p:'Change the blue words to make it yours.',back:1,cta:'I’ve joined mine'},
 {t:'pick',q:'Play the whole film. Do both parts play in one video?',opts:[{t:'Yes, one film',ok:1,tag:'Level 5 clear',h:'Your film is ready',p:'Download it now. You’ll post it in Level 7.'},{t:'The voice changed',tag:'Let’s fix it',h:'Ask for the same voice',p:'',fix:'Make the second video again. My character must sound exactly like in the first video.'},{t:'I can’t find Add clip',tag:'Easy fix',h:'Open your first video',p:'Click the plus sign after it on the strip at the bottom. Then choose Add clip.',btn:'I’ll try it'},NOVID]}]};
W.sun2={title:'Level 6: Make a thumbnail',goal:'A wide thumbnail with a few big words.',screens:[
 {t:'hero',say:'A thumbnail is the picture people see before they click.',reply:'Make mine'},
 {t:'video',ar:1,q:'See how it’s done',label:'Making a thumbnail with Canva in ChatGPT',src:'sun2.mp4',cta:'Now make yours'},
 {t:'copy',q:'Your thumbnail prompt',where:'Copy this, for the same ChatGPT chat',text:'Create a YouTube thumbnail of the same character with its friends. Wide picture, 16:9. Add this title in very big, bold letters: “[[Who ate my lunch?]]”. Bright colours, easy to read on a phone.',p:'Change the blue words. No ChatGPT Plus? Paste it without Canva.',back:1,cta:'I’ve made mine'},
 {t:'pick',q:'Make it as small as a stamp. Can you still read it?',opts:[{t:'Yes, every word',ok:1,tag:'Level 6 clear',h:'Your thumbnail is ready',p:'Save it. One level left.'},{t:'The words are too small',tag:'Let’s fix it',h:'Use fewer, bigger words',p:'',fix:'Keep the picture the same. Use only 3 words, and make them much bigger.'},{t:'A word is spelt wrong',tag:'Let’s fix it',h:'Give it the exact words',p:'',fix:'Keep everything the same. The words must say exactly: “[your words]”'},STUCK]}]};
W.sun3={title:'Level 7: Post it on YouTube',goal:'The film is live on the learner’s own YouTube channel.',screens:[
 {t:'hero',say:'Last level. Your film goes out into the world.',reply:'Let’s post it'},
 {t:'still',q:'Get your channel ready',vis:rows('Sign in at youtube.com.','Tap your picture, then Create a channel.','Pick a name and a picture.','Verify your phone at youtube.com/verify, so you can add a thumbnail.'),cta:'My channel is ready'},
 {t:'copy',q:'Get your title and description',where:'Copy this, for the same ChatGPT chat',text:'Write a YouTube title and description for my short AI animated film. Title: 8 words or fewer, make people curious, and be true to the film. Description: 2 short lines, then 3 hashtags. Simple words.',cta:'I have them'},
 {t:'still',q:'Upload your film',vis:rows('At studio.youtube.com, click Create, then Upload videos.','Choose your film. Paste your words.','Add your thumbnail.','Answer the audience question.'),cta:'Which answer?'},
 0]};
W.sun3.screens[4]={t:'flip',open:1,q:'YouTube asks who your film is for',cards:[{f:'It’s for children',b:'Choose “Yes, it’s made for kids”. YouTube turns off comments.'},{f:'It’s for everyone',b:'Choose “No, it’s not made for kids”.'},{f:'Does it need an AI label?',b:'Not for a clearly animated cartoon. Realistic AI videos do.'}],cta:'It’s posted'};
W.sun3.screens.push({t:'input',q:'Paste your video link',p:'Open your video, tap Share, then Copy link.',ph:'youtu.be/abc123',btn:'Launch it',later:['I’ll post it later']},
 {t:'celebrate',h:'Your first AI film!',sub:'Your film is out in the world.',laterH:'Post it when you’re ready',laterP:'Come back to this level once your film is on YouTube.',wins:['Created a star','Gave it friends','Wrote the script','Made it talk','Made it longer','Made a thumbnail','Posted it']});
W.sun4={title:'Homework: Make a longer AI film',goal:'Use the skill on a longer story, with three things not taught yet.',screens:[
 {t:'hero',say:'You’ve made one AI film. Next, a longer one with a full story.',reply:'Tell me more'},
 {t:'brief',from:'A short-film page',quote:'A 60 to 90 second AI film about a small moment that changed someone’s day.',need:['Two characters who talk','A start, a problem, an ending','Music that fits']},
 {t:'still',q:'Three things are new this time',vis:rows('A second character','Spoken dialogue','Music'),p:'These are new to you. Try, get stuck, ask, work it out.',cta:'I’m in'},
 {t:'copy',q:'Start with the story',where:'Copy this prompt for ChatGPT',text:'Write a 60-second AI film with two characters about a small moment that changes someone’s day. Give it a start, a problem and an ending. Split it into 10 parts of 6 to 8 seconds. For each part: the picture, who speaks, and their line in 10 words or fewer. Describe both characters so they look the same in every picture.',cta:'I have my story'},
 {t:'flip',open:1,q:'Stuck? Tap for a hint',cards:[{f:'Two characters',b:'Make one picture with both. Use it every time.'},{f:'Dialogue',b:'Put the line in quotes: She says, “You came!”'},{f:'Music',b:'Meta’s Sound Collection has free music.'},{f:'Credits ran out',b:'Free credits refill daily.'}],cta:'Start my film'},
 {t:'input',q:'Paste your film link',p:'Upload it to YouTube, tap Share, then Copy link. Then see how we made ours.',ph:'youtu.be/abc123',btn:'Submit',later:['I’m still making it']},
 {t:'locked',laterH:'Take your time',laterP:'Come back and paste your link when your film is ready. Then you’ll see how we made ours.',q:'See how we made ours',label:'How we made our AI film',lock:'Submit your film to unlock this'}]};
W.sun_learned={kind:'learned',title:'What did you learn today?',screens:[{t:'learned',idea:'You went from an idea to a film on YouTube.',points:['Join short videos to make a longer one','A thumbnail needs few, big words','Check who your video is for before you post']}]};

// ================= THE PARTS OF EACH DAY'S DROP (order matters: tabs, progress bar, "2 of 2") =================
const DAYS={mon:['Monday','mon1 mon2'],tue:['Tuesday','tue1 tue2'],wed:['Wednesday','wed1 wed2'],thu:['Thursday','thu1 thu2'],fri:['Friday','fri1 fri2'],
 sat:['Saturday','sat1 sat2 sat3 sat4'],sun:['Sunday','sun1 sun2 sun3 sun4']};
// The engine spreads the five checkpoints by itself. To move one by hand, put cp:2, cp:3 or cp:4 on the screen it should sit on:
// W.mon2.screens[1].cp=2;            // a quiz question: W.mon2.screens[2].cards[0].cp=3;
module.exports={W,DAYS};
