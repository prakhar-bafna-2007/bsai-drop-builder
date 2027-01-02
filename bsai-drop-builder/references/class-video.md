# From the class recording to the weekend videos

This is how the weekend is made (approved Dec 28, 2026, Social Media week). The live class already contains the project and a demonstration of every step. Find the project, split it into steps, and re-cut the recording into one clean demo per step. It must look like a demonstration filmed on its own, not a class.

Tools: `scripts/class_video/`. Style library: `references/reels-study.md` (30 saved Instagram posts, what each does well).

**See the target first:** `assets/approved-look/project_video_desktop.jpg` (project videos, since Dec 29, 2026) and `concept_video_1.jpg` show finished, approved videos. `step_video.jpg` is the older 4:5 shape: use it for pace and circles, not for size. Compare every video you make with them (`scripts/scorecard.py` puts them side by side).

## 1. Find the project and the steps
1. Match recording and transcript first. Two classes often run in one weekend and file names mislead (`isshita_content.mp4` was Sunday's class, not Saturday's). Compare a transcript time with what is on screen at that second (`sheet.py`).
2. Read the whole transcript, then look at the screen at each step. Write down exactly what the trainer built, every prompt typed, every click, and the time of each.
3. Split it into 5–7 levels. One level = one thing the learner ends up with (a character, a script, a talking video).
4. Tell the person in chat, briefly: the project, the levels, the time range each comes from, what is left out, what the class never showed. Get a yes.

**The project is the vehicle, the skill is the goal.** Bingo the cartoon monkey was the example; the learner's goal is "make an AI film". Titles, the roadmap, the celebration and the narration name the goal. Name the example only where it is on screen.

## 2. What stays and what goes
| Keep | Remove |
|---|---|
| Every action, in order: opening the tool, logging in, installing or allowing something, as the class showed it | The trainer's face and voice |
| The exact prompts the trainer typed | Chat replies, questions, waiting, repeats, mistakes, pages loading |
| The finished result, playing with its own sound | Anything the class didn't show: leave it out, don't invent it |
| | The recording's dock, taskbar and participant strip |

**Test every step for real where possible**, in the real tool or in a local copy, before its video is made. Prompts, settings and buttons change after a class. If a screen has to be drawn because it can't be recorded, make it match the real one and write it down. **With every draft, list which screens were drawn and which steps weren't tested**, by day and level, even if the list is "none".

**Private details.** Before cutting, look for account numbers, page IDs, emails and client names on screen. Blur them, or ask. Leave the rest of the screen as it is.

## 3. The look (don't redesign it)
**Project videos: the full desktop screen, 1440×1024, address bar included.** Learners do the project on a computer, and a phone-shaped crop hid where to go ("why is that screen so squeezed?"). One thin strip below holds the mascot and the caption together. The camera starts on the whole screen and pushes in gently only when a click is small; an orange circle marks each click. A "Step 2 of 7" marker shows during the opening, in every part. Concept videos stay 4:5, 1080×1350.

**Length, for every video.** Try to keep each video within 30 seconds, but never at the cost of the learning content, a clear and intuitive flow, or how easily the learner can grasp it. Don't split a video just because it runs 5 to 10 seconds over. A level with separate jobs can have two or three videos, each on its own screen (sat1a, sat1b), split where one job ends and never to fit the time. The checklist flags videos over 40 seconds, and the person decides.

## 4. Writing the narration
- **The first seconds set the context, in every level's first video** (later videos show the step marker and the page heading says what is being done): what they are making, which step this is, why this step comes now. "Step four of your YouTube film. You have your characters and your script. Now let's bring them to life."
  Never open with the example ("You'll create this monkey"): it makes no sense to someone who just arrived. Show the finished result while saying it.
- **The first time a site is used, show how to open it**: the address bar, with the link on the next screen.
- **A new screen gets introduced before it is used.** Show all of it, say what it is, point to the exact box they will use, and only then go to another app for the text. (The first Level 4 jumped from "New project" to copying the script, and the person asked "where do I paste it?")
- **Show every move between apps**: the tab being clicked, the copy, the way back, the same box again.
- One action per line, 6–14 words, words anyone knows. Name the button as it is written on screen.
- End on the result.
- No credits, age limits or "before you start" lists. If the tool's own screen shows a cost, say it in passing.

## 5. The voice: Grady, always
Higgsfield `generate_audio_batch`, model `text2speech_v2`, variant `elevenlabs`, voice_type `preset`, voice_id `e2a2d2e6-9ed2-59cd-82af-feaa27f8a678`. The offline voice was rejected as robotic: use it only for silent timing tests, never in something you show.

**Get all the narration in one trip.** The workspace can't reach Higgsfield, so the file comes through the person's computer:
1. Write every line for every video first. Generate one job per video (a blank line between lines gives about a second of silence).
2. In the Higgsfield sandbox, join the jobs with 9 seconds of silence between them and upload the result to the person's Higgsfield library (`media_upload`, PUT, `media_confirm`). In the same command run faster-whisper with `word_timestamps=True` and keep the output: it proves every word and gives the timings for concept videos.
3. Tell the person: "A Save box will open in your Claude app. Please click Save." Then open the file's address in the built-in browser (`browser.tabs.create(url)`) and click a download link made in the page. **They must press Save**; without it nothing arrives. Don't fire it twice. Look in Downloads for a new file of the same size, whatever its name.
4. Stage it into the workspace and split it. Never move audio through chat as text, and don't make the person download the same thing twice.

A later wording change means another trip, so read the lines against the goal words first ("AI film", not "cartoon film").

## 6. Making the step videos
```
ffmpeg -ss <start> -t <length> -i class.mp4 -c copy "source parts/L4.mp4"        # short pieces; keep the full recording on their computer
python3 scripts/class_video/sheet.py s.jpg "source parts/L4.mp4:84,91,93,99"     # find exact seconds and positions
python3 scripts/class_video/split.py joined.mp3 n4 16 <from> <to>                 # n4/n0.wav ... one per line
python3 scripts/class_video/hear.py n4                                            # every word right, first words not clipped
python3 scripts/class_video/desktop_video.py shots.py 1 n4 sat4a.mp4              # shots.py: see shots_desktop.example.py
```
`demo_video.py` and `shots.example.py` make the older 4:5 shape; use them only if the person asks for it.

Give each cut 0.1–0.2 s of room before the first word. Files drift by a few hundredths of a second and "This" became "Sweet".

**Look before sending:** three or four stills per line, not one. Check that the picture matches the words, circles sit on the right button, nothing is cut off, and no page is blank or loading (the script holds the last real picture and prints a warning). Then run `hear.py` on the finished file.

## 7. Concept videos for the weekend opener
At most **two**: **how the thing is made** (the week's concepts, in order) and **your project this weekend** (what they'll build on Saturday and Sunday). A third on hooks made it too long and was cut.

Style taken from the saved reels (petroca.seo above all; our mascot, colours and pictures, never theirs):
- one main picture stays in the middle and is built up piece by piece;
- a counter fills as pieces arrive (0/5 → 5/5);
- the headline appears word by word as it's spoken, with one word in colour;
- real pictures from the class project, not icons;
- the mascot in the corner, talking and pointing;
- quiet pops and dings; open on the finished thing playing, then "So how was it made?"
End by widening it: "These same steps work for any film. A cartoon, an advert, or a short story."
```
cp scripts/class_video/concept.example.html story.html       # rewrite V[1], add V[2]; pictures in dv/
python3 scripts/class_video/concept_video.py story.html 1 voice.wav stills 1 5 12 21     # look first
python3 scripts/class_video/concept_video.py story.html 1 voice.wav out.mp4
```
Colour one word at a time with `*word*`; the marks can't span two words.

## 7b. Concept videos for weekdays
The main way weekdays teach. One idea per video, 4:5, same style as section 7, length as in section 3. Two ideas are two videos; one idea is never cut in two to fit the time. The page text and the question after it teach the same idea.
- **Which ideas**: something that is easier to see than to read, and that the class explained. Draft 17 had: what you can create, four ways to earn, reference pictures, hook and watch time, four camera shots, original work.
- **Shape**: say the question or the idea, explain it, then show it on one everyday example, and end on one line to remember ("Goal first. Style second."). Never open on the example business: a video that did was "very complex".
- **Terms and numbers**: what it is, one simple sum, then why a business looks at it.
- **Pictures**: real-looking things (two ads for one drink, a hundred dots leaving a video). Never a blank stage while someone talks.
- **Facts**: check anything about platforms or money against the platform's own help pages. Teach the lasting rule, not this month's numbers.
```
cp -r scripts/class_video/weekday_example v; cd v                       # lines.py = narration, scenes.js = pictures; rewrite both
python3 tts.py                                                           # timing voice only: w<n>.wav, t<n>.json
SKILL=<skill folder> node mk.js                                          # -> story.html
NOVOICE=1 python3 ../scripts/class_video/concept_video.py story.html 1 w1.wav stills 1 5 12 21
python3 ../scripts/class_video/concept_video.py story.html 1 w1.wav out1.mp4
```
Every movement hangs on the line times in `t<n>.json`. When Grady's voice arrives, write its times there, swap the wav and render again. Until then render with `NOVOICE=1`, and tell the person that the videos have no voice yet and what is needed (credits, one click on Save).

## 8. Into the drops, and to the person
Compress into the week folder: concept videos 720 px wide (`-vf scale=720:-2 -crf 22`), project videos 1280 px wide (`-vf scale=1280:-2 -crf 25`), all in the same draft. Save full-quality copies to a named folder on the person's computer ("Class video cuts") under readable names, and say which file to watch first. Don't change a finished video because the page text changed: ask (SKILL.md, Who decides what). You can't judge how a voice sounds: say so.
