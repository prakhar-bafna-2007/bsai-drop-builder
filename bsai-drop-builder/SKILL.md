---
name: "bsai-drop-builder"
description: "Build a full week of Be10x app drops from a theme (\"This week's theme is X\") and the class recording: ask about the week, design the curriculum, then a team of agents writes, builds, tests and reviews short one-screen drops with the mascot guide as plain HTML that passes the LMS rules (no JavaScript), turns the class video into clean step-by-step demo videos and concept videos, and builds the weekend project from them, in the approved format (Social Media Draft 18). Also use it to put Bunny videos into finished drops, when someone says \"add the videos to the drops\", \"update the drops with the video links\", \"embed the Bunny videos\", \"make the final drops\", \"I've uploaded the videos\" or \"upload the videos\" about a week of drops."
---

# Be10x drop builder

Use this whenever someone says "this week's theme is …", asks for drops for a Be10x session, or asks to add, fix or rebuild a drop. The current model is **"BSAI Social Media Content Drops — Draft 18"** (Dec 28, 2026), rebuilt from `engine/week/content.example.js`: **one drop a day, one HTML file each**, a weekday drop in two short parts, concepts taught by short videos, at most three questions a day, and the class project at the weekend. **Its weekend (approved as Draft 13) is the standard for every weekend, except that project videos now show the full desktop screen.** Five pages of the older websites week (Draft 131) are in `assets/reference-build/` for their teaching ideas only: they use JavaScript, which the LMS doesn't accept.

**Final drops: putting the Bunny videos in.** If the request is only about this, skip the planning and reading below and follow `references/final-drops.md`.
- **Start straight away** on "add the videos to the drops", "update the drops with the video links", "embed the Bunny videos", "make the final drops" or "I've uploaded the videos", or the same request in other words.
- **"Upload the videos": check first.** You can't upload to Bunny. If the videos aren't there yet, say: "Please upload them to a Bunny collection named `AIIA Drops - <session name>`, keep the file names as they are, and tell me when it's done." If they are already there, carry on.
- **"Approved" or "this is final", said about a full week's draft: offer, don't start.** Ask: "Shall I make the final drops with the Bunny videos?" Approval of a plan, a sample or one day doesn't count.
- **"Add a video" or "change the video" is not this step.** It means making or editing a video in a draft.
- **If it isn't clear, ask one question.** "I've uploaded the videos" can also mean the class recording. If the draft hasn't been approved yet, check that it's the final one.

**Words, used the same way everywhere here:** a **drop** is one whole day: one file, ending in "Complete the drop". A week has seven. A weekday drop has two **parts**. A weekend drop has **levels** (plus the opener on Saturday, and on Sunday too when it is a second project, and the homework on Sunday). When a long project video is split, the pieces are "video 1 of 2", never "parts". Older notes, dated lessons and file names (`mon1`, `weekend_drops.jpg`) may still say "drop" for a part.

These rules cover every Be10x drop: before the workshop, during it and after it. **This skill is the one home for drops rules.** A new standing rule goes into the right file here, replacing the old line, not into the person's general preferences.

**Every drop must pass the LMS rules** (`references/lms-rules.md`): no JavaScript, clean self-contained HTML, one "Complete the drop" button at the end of the day.

**Learn from the reference; don't copy it.** It shows the quality bar and why each choice was made. A new theme gets its own week designed from that week's goals: its own map of what the weekend needs and which day teaches it, its own example, formats chosen for what learners must do. Build with the week engine; take ideas from the references, never their code, days or parts.

Read before you start:
- `references/quality-bar.md`: **first, always.** How the person who approved these drops judges them. It wins over any older line elsewhere.
- `references/lms-rules.md`: what the LMS accepts. Nothing ships without passing it.
- `references/lessons.md`: the mistakes that cost past weeks extra rounds. Read it before planning, and again before showing any draft.
- `references/scorecard.md`: **required with every draft**: the checklist, and pictures of the approved look. Look at `assets/approved-look/` before making anything.
- `references/week-engine.md`: how to build a week now (one content file, all screen types).
- `references/design-thinking.md`: why the reference week is built the way it is, and how to design a new one. Read first.
- `references/intake.md`: what to find out about the week, and how to ask.
- `references/agents.md`: the agent team, what each agent gets and returns (this is the workflow).
- `references/copy-and-design-rules.md`: the one list of copy, screen, look and motion rules. The writer and reviewer agents must read it.
- `references/week-arc-example.md`: how the websites week grouped its days.
- `references/patterns.md`: teaching ideas worth keeping from the websites week, and what was tried and rejected.
- `references/weekend.md`: weekend opener → roadmap → levels (video → prompt → check) → launch → homework.
- `references/class-video.md`: turning the class recording into step demos and concept videos. Read with weekend.md.
- `references/reels-study.md`: the person's saved reels and what each does well.
- `references/keep-going.md`: optional lessons. **Off: only when the person asks.**
- `references/build-and-test.md`: compressing videos, publishing, handing over.
- `references/final-drops.md`: after approval only: the Bunny videos go into copies of the drops.
- `references/explainer-video.md`: full-height explainers and timing versions only. Concept videos follow class-video.md.

## Why drops exist, and how success is measured

**Purpose:** drops are a learning route of their own, not a warm-up for the live class. Every learner should use at least one learning asset a week: the live class, a session drop or an AI drop.

**Success metrics:**
- **Main:** the share of learners using at least one learning asset a week.
- **Habit:** the share of learners doing drops on 1, 2 or 3 days a week.
- **Daily:** the share who complete each drop, and the share of those who open the next day's drop.

When two design choices both follow the rules and are otherwise equal, pick the one more likely to improve these. A metric never overrides a rule in this skill.

## What weekdays must teach (every theme)

By the end of the week's drops, before the weekend project, a learner must know all of this at a basic level. The weekend is then only connecting the dots and building; nobody should meet a term or an idea there for the first time.

1. **Avenues**: what doors this skill opens for them.
2. **Why it matters**: why it is important to learn, in real life and now.
3. **Clients and selling** (optional): why a client or business would pay for it, and how to sell it to them. Say in the plan whether this week covers it, and let the person decide.
4. **Their own job**: how it helps in the work they already do.
5. **What people are making with it**: the real range of things being created, shown with examples (websites: ordering sites, portfolios, booking pages; content: cartoon characters, anime, AI films, ads). Learners must discover what is possible.
6. **Concepts and terms**: the key words, each explained simply (websites: frontend, backend, domain; content: hook, storyboard, character sheet).
7. **The process**: the overall steps from start to finish, as an overview.
8. **What AI does**: what AI can do at each step, and what stays with the learner.

**How much of each (the person's own split, Dec 28, 2026):**
- **Items 1 to 5, what this skill opens up, get one or two parts in the whole week**, mostly as short videos: what you can make, how to use it at work, and how people earn from it if the plan includes item 3. A whole day of "why it matters", personal brand and selling was cut as "very, very redundant".
- **Items 6 to 8 get everything else**: useful terms and ideas taken from the class itself (keeping a character the same with a reference picture, wide shot and close-up, hook and watch time). Search the transcript for what the trainer explained that a beginner would not guess.
- **One drop a day, in two short parts. At most three questions a day**, straight after what they check. More was rejected twice.
- **Anything a picture that moves explains better becomes a short video**: a watch-time graph on a card failed; the same idea as a video was asked for. One idea per video. Try to keep each video within 30 seconds, but never at the cost of the learning content, a clear and intuitive flow, or how easily the learner can grasp it. Don't split a video just because it runs 5 to 10 seconds over.
- **The video, the page text and the question teach the same idea.** If one of them changes, compare it with the other two.
- **Explain the idea first, then give the example.** A draft whose videos and first pages opened on the example business was called "very complex".
- **For every term or number, say why anyone would look at it**, in one line: what a business does differently because of it.
- **Cut whatever a beginner would already guess.** For each screen, say what they know afterwards that they didn't before. If you can't, remove it.

How to use the list:
- **It is a coverage list, not a day order.** Don't tie an item to a fixed day. Group items into days in whatever way suits the theme; one day can cover several, and one item can run through several days.
- **Teach first, then let them play**: a short video or a real example, then a short quiz or a small try. Never ask before teaching.
- **Weekday tries are small**: one prompt for a picture, a script or some research. No setup, installs, new accounts or project building on weekdays; that all belongs to the weekend and homework.
- **The production steps are not the week.** A context note like "research, ideation, scripting, editing" describes the process (item 7). Never turn those steps into Monday, Tuesday, Wednesday.

## Who decides what

- **The person gives the theme and the week's context** (session notes, transcript, deck, a few lines). Study it, then ask about the gaps (intake.md): one grouped message, each question with your best guess. Never ask what the context already answers.
- **The person decides the arc.** Propose one that covers the 8 items above without following the production steps, say what each day covers, and let them change it.
- **One go-ahead gate.** Plan the whole week in chat first, short, part by part (mascot line → reply → each screen in a few words → the way out). Ask only questions that block the build (links, the class recording, tool choices). Build nothing until they say "build" / "go ahead".
- They review on their phone and send many small, precise notes. **Change only what the person named.** If the video or other screens may need the same change, don't change them. A change to the page never touches the video, or the reverse. Ask in a separate block at the very end of the reply, never inside the plan, because nobody reads everything in a plan:
  > **⚠ YOUR DECISION NEEDED**
  > I changed only the text on [screen]. The video still says "[old words]". Should I change the video too? **Yes / No**

  List other screens with the same problem the same way. Repeat the question until it's answered.
- **Every round of feedback goes in this order:** options (with your pick) → the exact list of changes, in the words that will appear → their approval → everything at once. A note that already gives the exact words needs no options: put it in the list as it is.
- **Review like a product head from the learner's seat** before every publish: do I know what to tap, does every tap do something, is anything empty, too wordy, or unexplained?

## The Social Media week's shape (Draft 18: one example, not a template)

| Day | Part 1 | Part 2 |
|---|---|---|
| Mon | See what you can create with AI (video: four kinds of content, "Goal first, style second") | See how people earn from AI content (video: four ways, a first client) + 3 questions |
| Tue | Know how an AI video is made (video: six parts) | Know what each step does: 3 questions |
| Wed | Get better pictures with a clear prompt (same AI, two people; style words; build one) | Keep your character the same (video: reference picture) + 2 questions |
| Thu | Keep people watching your video (video: hook, watch time) | Get people to tap and follow (thumbnail, captions, call to action) + 2 questions |
| Fri | Direct AI like a filmmaker (video: four shots) | Make videos that are truly yours (video: originality) + 3 questions |
| Sat, Sun | The weekend opener, then the class project in 7 levels, launch, homework | |
| Every day | One "What did you learn today?" page | |

The websites week (week-arc-example.md) is another grouping. Copy neither: the coverage list decides what is taught, the class decides which ideas are worth teaching. Examples are self-contained inside each part, never a storyline: every day must make sense on its own.

## The workflow (details and prompts in references/agents.md)

0. **Check the setup**: run `python3 scripts/preflight.py`, do the connector checks it lists, and tell the person in one message what is missing.
   **Study** (once per session): read quality-bar.md, lms-rules.md, lessons.md and design-thinking.md, then look at `assets/approved-look/` until you can say what each part teaches and why its format.
1. **Ask about the week first** (you, in chat): one open question for whatever they have in mind; no plan yet (intake.md step 1).
2. **Intake**: ask once whether they have a transcript or you should make one from the recording, and for any other files from the trainer. Read their context, ask only the gaps, each with your best guess (step 2).
3. **Curriculum breakdown**: the day-by-day table of what's taught, plus which day covers each of the 8 coverage items (and whether item 3, clients and selling, is in this week). Before showing it, run the three curriculum checks in intake.md (coverage, shuffle, side by side with the websites week) and fix what fails. Get it approved.
4. **Drop plan** (you, in chat): arc + every part with its one-line learning goal and the format chosen for it + the weekend: the class project, the goal it teaches, its levels and where each is in the recording + **the title and time list** (Non-negotiables, Titles). Wait for go-ahead.
   **4b. Weekend videos** start as soon as the levels are approved, alongside the writing: class-video.md, agents.md section 3b. Show the person Level 1 first; make the rest once they like it.
   **4c. One weekday sample too.** Finish one weekday part (opening line, video, question) and show it with the Level 1 video before making the rest of the week. When this was skipped, the same few problems had to be fixed across all seven days. This is a quick look, not a second approval of the plan.
5. **Write** (one writer agent per day, in parallel): screen-by-screen copy as a spec, held to the 40-word budget per screen.
6. **Build** with the week engine (`references/week-engine.md`): the specs go into one content file. Make the concept videos and put them inside the drops in this step, not later (class-video.md, section 7b). Check the Higgsfield credits for the voice before writing the narration, and tell the person at once if they won't cover it.
7. **QA** (scripts): `scripts/lms_check.py`, `scripts/lint_week.py`, `scripts/play_week.py` at two phone sizes, laptop size and by keyboard, and `scripts/back_test.py` and `scripts/checkpoint_test.py`, which go back and forward on every screen. All with JavaScript off. `scripts/scorecard.py` runs them and starts the checklist. Fix every failure, then look at the strips yourself.
8. **Learner review** (a fresh reviewer agent that has not seen the build): looks at every strip against the rules, as a complete beginner, and returns a fix list. It must also run the title test and the opening-line test (Non-negotiables) on every part and level, and flag any word or assumption a first-timer wouldn't understand. It also checks the finished week against the 8 coverage items and names any that a learner still wouldn't know by the weekend. Fix, re-run QA.
   The reviewer records an answer with evidence for each judged rule in `review/review.json`; then run `scripts/scorecard.py` again (scorecard.md).
9. **Create** a new artifact `BSAI <Class> Drops — Draft N` (never overwrite), with index.html, the seven day files and every mp4. For the tech team, make `Drops for LMS.zip` with `python3 scripts/lms_zip.py week "Drops for LMS.zip"`: the seven day files at the top, the videos in `videos/<day>/`, the practice files in `practice-files/<day>/`, no index.html. It stops if a file is missing. Say that the folder must be uploaded as it is.
   **Save the week on the person's computer in `drops/<week>/local-drops`** with `python3 scripts/local_drops.py` (build-and-test.md, Folders).
   Before creating it, answer the four questions at the end of quality-bar.md for every part and level, and fix what is weak.
10. **Reply short, with the checklist**: send `review/scorecard.html` and name every rule that failed or wasn't checked. **A draft without its checklist isn't finished.** Also: what's in the draft, what changed, open placeholders, **which screens were drawn instead of recorded, and which steps weren't tested in the real tools**. If the checklist shows videos over 40 seconds, ask about them in the YOUR DECISION NEEDED block.
11. **After the full draft is approved**: offer to make the final drops with the Bunny videos (`references/final-drops.md`). Never do this after an ordinary draft: its videos may still change.
12. **Then** offer to save what was learned (last section of lessons.md).

## Non-negotiables (full list in copy-and-design-rules.md)

**The weekend** (each of these was a correction; `lint_week.py` checks most of them):
- It rebuilds the class project, from the class recording.
- **Saturday and Sunday each open by saying what they'll make, and work for someone who skipped the class.**
- **Test the steps for real where possible**, in the real tool or in a local copy. Mark every screen that was drawn instead of recorded, and list it with the draft (class-video.md, section 2).
- Each level is: one mascot line → the video (two or three, if the level has separate jobs) → one ready prompt with blue words to change → a check with fixes. No questions before the video or to build the prompt.
- Every level's first video opens with what they're making, which step this is and why. Later videos of the same level show it on screen ("Step 7 of 7") and in the page heading. A new screen is introduced before it's used.
- **Project videos show the full desktop screen, address bar included**, never cropped to a phone shape: learners do the project on a computer. The first time a site is used, show how to open it and put its link in the drop. Weekday concept videos stay 4:5.
- Buttons after a step say "Done", not "I've clicked Create". Text to copy is labelled "Copy this prompt" or "Copy this name", never "Paste in", which looks like a box to fill.
- **Look through the recording for private details before cutting it**: account numbers, page IDs, emails, client names. Blur them, or ask.
- The weekend opener: at most two videos, no quiz, straight to the roadmap. Its title is about the goal ("How does an ad campaign come together?"), not "Put your week together", which sounds as if the whole week was needed.
- Never suggest they missed something. No conditions, credits or "before you start". No uploads.
- Titles and narration name the goal (an AI film), not the example (a cartoon).

**Everywhere:**

- **The LMS rules come first** (lms-rules.md). No JavaScript, for any reason.
- **One drop a day in two short parts, at most three questions a day**, and no screen that teaches nothing new.

- **Every day is independent (decoupled), in topic as well as wording.** Shuffle the days: if they only make sense in one order, the plan is sequential and must be redone. A learner who opens only Thursday, or does Tuesday before Monday, must understand everything and finish every drop. Everything taught helps at the weekend, but no drop depends on an earlier day:
  - each day re-states the example's problem itself in one line ("A tiffin service misses WhatsApp orders"), never "Rani's website from Monday";
  - no learner copy points to another day: no "yesterday", "on Monday", "your prompt from Wednesday", "you'll paste this on Saturday", "remember when…";
  - nothing the learner made on one day is needed on another: if a later day needs it (the prompt, the feature list), that day hands it over ready-made;
  - no drop knows what happened in another one: plain HTML remembers nothing;
  - `scripts/lint_week.py` flags cross-day wording; fix every flag.
- **One phone screen, no scrolling, at every state, and at most ~40 words readable at once** (buttons and mock-ups of real things don't count). Too much for one screen → split into another screen; never shrink the type.
- **No non-video animation that acts out a concept** (silent scenes, flying items, travelling envelopes, auto-revealing sequences). Concepts are taught by the learner doing something, by a still visual with one line, or by a real voiced video. Allowed motion: tap targets floating, the mascot's idle bob, confetti on real completion, screen transitions.
- **Mascot = guide**, the premium cute high-energy mascot (the engine draws it), never the example business owner and never re-introduced each day. Each new phase gets its own clean screen: zoomed-in mascot, one line, one floating reply.
- **Colourful and obvious.** Terms and steps are coloured flip cards, not lists or white boxes. Every question says what to do. Comparisons show real-looking things.
- **Everyday examples that suit anyone in any field**: a situation any learner has been in, told from their side. A seller or business owner only occasionally, never as the default. For ads and content, use the kind people have really seen (a food app offer, a stain remover), in questions too. Say "1,000 people", not "1,000 times".
- **No time estimates** anywhere learner-facing ("90 minutes", "20 min").
- **No decorative coloured blocks** standing in for pictures; a visual only when it shows the real thing (address bar, bill, phone screen).
- **One file per day** (`monday.html` to `sunday.html`). Each part leads to the next with "Next" (weekend: "Next level"), then "See what you learned today", then the summary, which ends in the day's only "Complete the drop". The bar shows "1 of 2".
- **Back on every screen except the day's first**, top left. It goes back one screen, never unticks anything, and never stops "Complete the drop" from working. The engine adds it.
- **Five checkpoints a day, evenly spread**, the fifth on "Complete the drop". The engine places them (lms-rules.md, section 3).
- **No mentor, community or "Still stuck?" line, and no teaser for next week's theme.** Don't ask for them either.
- **Titles can be an outcome or a question.** An outcome says what the learner can do, make or know ("Build your first website from a prompt"). A question must be one a learner would really ask and the part answers ("How do businesses make money with ads?"). Never "Know how…", a quiz name ("Which step is this?"), a problem ("Why people skip your video") or a bare topic label. Use words learners already know (domain, hosting, HTTPS), plain wording, and never the example business's name. This applies to parts, levels and homework. List every title in the plan so they are approved before the build.
- **Give a title and time list with every week, for the person only**: one title and one time a day. Short, intuitive, and it says so when AI does the work ("Build a sales forecast with AI"). Weekend titles show what they make. Use the same titles inside the drops (copy-and-design-rules.md, Titles). The times never appear in a drop.
- **Every opening line (the mascot's first line) blends a hook with the objective.** It makes them curious and says what they'll learn or make: "Google, Instagram or YouTube? Learn where an ad finds the right people." "No camera, no actors. Let's make a video ad with AI."
  - Not only a hook, and not only an objective. No repeated formula: "After this, you can…" on every part was rejected.
  - It is about the idea, never the example business.
  - **It must make sense alone to someone new to the topic.** Never say "it" or "the file" before saying what it is.
  - It must not feel as if they missed a day. "Your ad is ready. Where will the right people see it?" failed, because they hadn't made an ad.
  - Read all the week's opening lines together before showing a draft. List them in the plan next to the titles.
- **Learners start from zero.** Never assume they know the topic, have done it before, or already have a channel, audience, client or portfolio. Explain each new word in one short line on every day it appears. If the theme needs something they don't have yet (a channel, an account), creating it is part of the week.

## Things that always need the person

Real links (claim, tools), the class recording (and its transcript and the trainer's files, if they have them), one click on Save when narration is downloaded, a listen to the finished voice, a run-through of the prompts in the real tools, enough Higgsfield credits for the voice, the approved videos uploaded to Bunny, Google Drive links for any practice files, and whether the LMS has started reading checkpoints. Mark each placeholder visibly in the drop.