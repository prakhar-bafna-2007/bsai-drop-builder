# The agent team

The main session is the **producer**: it talks to the person, owns the plan, starts the agents with the Agent tool, merges their work and publishes. Agents run in parallel where the work splits by day. Each agent gets a self-contained brief (they start cold): paste the parts of the plan they need and point them at the files to read. Every agent works in the same build folder; give each one its own files so they never write the same file.

**Every agent, the reviewer included, reads references/quality-bar.md first**, and every agent that writes or builds a drop reads references/lms-rules.md too. Paste this into each brief: "No JavaScript. One file per day: a day is one drop; its parts follow each other with 'Next' (levels: 'Next level'), and it ends in a single 'Complete the drop'. Two parts a day, at most three questions a day. Nothing a beginner would already guess. Explain the idea first, then the example. The video, the page text and the question teach the same idea. Examples suit anyone in any field; a seller or business owner only occasionally. Every opening line blends a hook with the objective, makes sense alone to someone new to the topic (never 'it' or 'the file' before saying what it is) and never sounds as if they missed a day. A numbered list only when the steps would become a paragraph. Buttons say 'Done'; labels say 'Copy this…'."

Folder layout for a week (in the working directory):
```
week/            the build (one html per day, index.html, mp4s, practice-files/<day>/)
week/specs/      writer output, one <day>.md per day
engine/          copy of the skill's engine/ (week/build.js, week/content.js, week/art.js)
review/          checklist, strips, comparisons
```
Start by copying `engine/` and `scripts/` into the working directory (week-engine.md). `week/` holds only the videos until the first build. `assets/reference-build/` is for study.

## 0. Study and intake (the producer, before any agent)

Read design-thinking.md and intake.md. Look at assets/approved-look/ and build the example week to play it. Ask whether they have a transcript or you should make one from the recording, and for the trainer's other files. Read everything the person gave about the week. Ask the gaps in one message (intake.md), play back your understanding, then plan.

---

## 1. Planner (the producer itself, in chat)

Input: the theme, the week's context, and the answers to your intake questions.
Output in chat, short:
- the example business and its one-line problem, the users, the 3 things the project will build;
- the arc table (day → the question it answers → parts → terms), with the 8 coverage items from SKILL.md marked against days, after passing the three curriculum checks in intake.md, and one line saying whether clients and selling are covered this week, for the person to decide;
- the title and time list, one of each a day, for the person only;
- every part and level as: title (an outcome or a real question) · opening line (hook + objective) · learning goal in one line · format and why · reply · screens (a few words each) · way out;
- the weekend: the class project, the goal it teaches, the 5–7 levels with the time in the recording each comes from, and the two concept videos;
- the two samples you will show first: one finished weekday part and the Level 1 video;
- open questions that block the build (links, videos, tools).
Then stop and wait for "build".

## 2. Writer agents (one per day, parallel)

Brief to give each writer:
> You are writing the screen-by-screen copy for <Day> of the Be10x drops on "<theme>". Read references/lms-rules.md, references/design-thinking.md, references/copy-and-design-rules.md and the screen types in references/week-engine.md. Look at assets/approved-look/weekday_drops.jpg to see the quality bar, not to copy it. Here is the week's context: <paste the outcome, example business, tools, what the live session covered>. Here is the approved plan for your day: <paste>. Write week/specs/<day>.md: for every part, every screen in order, exact copy for the title, mascot line, reply button, each label, each option, each popup. Hard limits: at most 40 words readable on any one screen (count them and write the count next to each screen); titles a few words, an outcome or a question a learner would really ask; the opening line (mascot, 1–2 short lines) blends a hook with what they'll learn or make, is about the idea and not the example business, makes sense alone to someone new to the topic (never "it" or "the file" before saying what it is), and never sounds as if they missed a day; replies 2–4 words; no time estimates; no jargon; the example business never in a title. If a screen needs more than 40 words, split it into two screens. Each part must state its learning goal in one line at the top of its spec; every screen must serve it. For each screen add what a beginner knows afterwards that they didn't before, and where the idea is in the class transcript; if you can't, cut the screen. If the idea is easier to see than to read, write it as a concept video (class-video.md, section 7b; length in section 3) instead of cards; two ideas are two videos, but never cut one idea in two to fit the time. The video, the page text and the question after it teach the same idea. Explain the idea first, then give the example. For each term or number, say why anyone would look at it. Use examples people have really seen and anyone in any field understands; a seller or business owner only occasionally. Write each question in this order: question, context, white box (only what they judge), options; everything needed for the answer, any scale or rule included, is on the page. Use a numbered list only when steps would become a paragraph; up to about one and a half lines stays a sentence. Your day must work on its own: introduce the example in one line, never mention another day, never rely on anything the learner did on another day; if your day needs an artefact (a prompt, a list), hand it over in full. Where something is unknown (a link, a video, a fact about the tool), write a visible placeholder and list it; never invent. Return the file path, the placeholders, and any screen you could not fit.

Only if the person asked for Keep going: the writer for that day also writes the lessons as ordinary parts (see keep-going.md), same budgets.

## 3. Builder (one agent for the whole week)

> For a new week use the week engine (week-engine.md): each writer's spec becomes entries in one content file, which one builder assembles. **Use only the week engine.** The older pages use JavaScript, which the LMS doesn't accept.

Brief:
> You are assembling the week from week/specs/*.md. Read references/lms-rules.md and references/week-engine.md. Put every part and level into engine/week/content.js, using the existing screen types; draw what the theme needs in art.js/art2.js. Don't add screens or words the specs don't have. Build, then run lms_check, lint_week, play_week (three sizes, and --key), back_test and checkpoint_test, and fix everything they report. Look at every strip. Return the final output of the checks and any screen type you had to add.

The weekend has its own team: see section 3b.

## 3b. The weekend team (starts as soon as the levels are approved)

Order: analyst → the person confirms the levels → demo makers and concept maker in parallel, using one shared narration file → weekend builder.

**Class analyst** (one agent)
> Read references/class-video.md sections 1–2. Here are the class recording and transcript: <paths>. First prove they belong together by comparing transcript times with the screen (scripts/class_video/sheet.py). Then find the one project the trainer built. Return: the project in one line; the skill a learner walks away with (the goal, not the example); 5–7 levels, each with the thing the learner ends up with, start and end time, every click and on-screen button in order, and the exact prompt typed; anything a learner needs that the class doesn't show; which steps you could try for real, and what happened; how the trainer opens each site (address bar, link); every moment that shows private details (account numbers, page IDs, emails, client names); and the best few seconds of the finished result playing. Quote prompts exactly. Don't invent steps.

**Narration** (the producer, not an agent): write every line for all the step videos and both concept videos in one go, following class-video.md section 4. Read them once for the goal words, once for "does each video say what they're making and why this step, in its first seconds?", once for "is every new screen introduced before it's used?". Then generate and fetch the audio in one trip (section 5).

**Demo video makers** (one per 2–3 levels)
> Read references/class-video.md sections 3–6 and scripts/class_video/shots_desktop.example.py. Show the full desktop screen, address bar included, with desktop_video.py. Length: class-video.md, section 3; split only where one job ends. Blur private details. Make the videos for levels <n>. Here are the level's times, clicks and prompts: <paste>; the narration lines: <paste>; the split audio: <folder>. Write your shots file, render, then look at three or four stills for every line. Fix anything where the picture doesn't match the words, a circle misses its button, a button is cut off or a page is blank. Run hear.py on the finished video. Return the mp4 paths, a contact sheet for each, every screen you drew instead of recording, every step nobody has tested, and anything in the footage that forced a compromise.

**Concept video maker** (one agent)
> Read references/class-video.md section 7, references/reels-study.md and scripts/class_video/concept.example.html. Make two videos: "<how it's made>" and "<your project this weekend>". Here are the lines with word timings: <paste>, the audio: <files>, and pictures from the class project: <folder>. Use the approved style: one picture that builds up, a counter, words landing as they're spoken. Look at stills of every line before rendering. Return the mp4s and contact sheets.

**Weekend builder** (one agent)
> Read references/weekend.md and references/week-engine.md. Saturday and Sunday each open by saying what they'll make, and work for someone who skipped the class. Build weekend_dots and weekend_map (or, for two projects, an opener for each day with sat_map and sun_map), one entry per level, the launch and the homework in the content file, with the finished videos in the week folder. Every level is: mascot line → one or more videos (`wide:1`) → one ready prompt with blue words → check with fixes. Run lms_check, lint_week, play_week at three sizes and with --key, back_test and checkpoint_test --jumps, then play the whole weekend in one go inside index.html. Return the lint output and the strips.

## 4. QA (scripts, run by the producer)

```
python3 scripts/scorecard.py week <draft no>   # week engine: runs every check, makes strips, comparisons and the checklist
```
Every line must read OK. The checks play each day with JavaScript off, by tap and by keyboard, back and forward, to the "Complete the drop" button.

## 5. Learner reviewer (a fresh agent, after QA passes)

Start a new general-purpose agent (not a fork: it must not have seen the build). Brief:
> You are a demanding product head reviewing a week of learning drops as the learner would see them on a phone. Read references/quality-bar.md, then references/copy-and-design-rules.md. Answer the four questions at the end of quality-bar.md for every part and level. Then look at every image in review/strips/ (each strip is one day, step by step, left to right). For each part and level, list concrete problems only: anything obvious or repeated (the person cut eleven screens as "very, very redundant"), a question too many, a screen that feels text-heavy or crowded, a tap with no visible effect, an unclear next step, an empty gap above the button, repeated lines, jargon, a title that is neither an outcome nor a question a learner would ask, an opening line that is only a hook or only an objective, repeats a formula, needs something said earlier to make sense, or sounds as if they missed a day (read all the week's opening lines side by side), a video with two ideas in it, a video that teaches another idea than the page text or the question after it, a question the page doesn't give enough to answer (a missing scale or rule), steps that run into a paragraph, a numbered list for steps that fit in a line and a half, a video that starts with the example before the idea, a term with no reason to care about it, a list or white box that should be a coloured card, a question that doesn't say what to do, an example only a specialist would picture, examples that keep going back to a seller or business owner, a picture that isn't a real thing, any motion that acts out a concept, a time estimate, a reward that doesn't say what happens next, and above all any day that depends on another day (mentions it, assumes the example was introduced before, or needs the learner's earlier work). Read each day as a learner who skipped every other day. Then list which of the 8 coverage items in SKILL.md ("What weekdays must teach") a learner still wouldn't know before the weekend (item 3, clients and selling, only if the approved plan includes it), and say whether the days follow a production sequence. For the weekend, also answer as someone who has never seen the class: Does anything stand between me and making something? Does each video tell me in its first seconds what I'm making and why this step? Do I ever see a new screen used before it's explained? Does anything suggest I missed a day, or list conditions first? Is anything named after the example instead of the goal? Can I copy the prompt unchanged and get a good result? Then open review/packet.txt and the compare_*.jpg pictures (approved look above, this week below) and write review/review.json: for each rule pass or fail, with the evidence it asks for. Don't answer W or P rules. Leave out anything you didn't actually look at. Give each problem as: day and part · screen number · problem · the fix in one line. No praise, no summaries.

The producer applies the fixes (or sends them back to the day's builder), re-runs QA, and only then publishes.

## 6. Publish and report

New artifact titled `BSAI <Class> Drops — Draft N` with every html and mp4 (`publish_files`). Save the same week in `drops/<week>/local-drops` on the person's computer (build-and-test.md, Folders). Send review/scorecard.html with it (scorecard.md). Reply in a few lines, naming what failed or wasn't checked: what the draft contains, anything changed beyond the plan, placeholders still open, **which screens were drawn and which steps weren't tested**, and the title and time list. Videos over 40 seconds go in the YOUR DECISION NEEDED block at the end.

## Changing an existing draft

Work on feedback in this order: options (with your pick) → the exact list of changes, in the words that will appear → their approval → everything at once. Notes that already give the exact words need no options. Small changes need no agents. After the approval, make a new draft folder (edit the content file, build into a new folder with the next draft number), re-run scorecard.py (it replays only what changed), publish as a new artifact with its checklist. **Change only what the person named.** Search the content, and the narration, for the same words or the same problem. Don't change what you find: ask about it in the YOUR DECISION NEEDED block at the very end of the reply (SKILL.md, Who decides what). Only a change to how a whole day is structured is shown on one day first. Before replying, compare the person's screenshot with the same screen in the new draft.
