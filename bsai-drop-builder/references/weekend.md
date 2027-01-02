# The weekend project

The weekend rebuilds **the exact project from the live class**, step by step, so it works for someone who never saw the class or the weekday drops. **Saturday and Sunday each open by saying what they'll make.** Make the videos first (`class-video.md`), then the drops with the week engine.

Flow: **Opener → Roadmap → the levels, one after another → launch → homework.**

In the finished files, Saturday is one page (the opener, its levels, the summary) and Sunday is another (its levels, homework, the summary).

**One project or two.** When the weekend is one project, Sunday's first opening line says what they are making, and the day hands over whatever it needs from Saturday. When Sunday is a second project, each day has its own opener and its own roadmap (`sat_map` and `sun_map`, week-engine.md), with its own levels from 1.

## 1. The opener (`weekend_dots`)
- Titled with the goal, as a question or an outcome: "How does an ad campaign come together?" Not "Put your week together": it sounds as if the whole week was needed.
- Mascot line, hook plus goal: "Want to run ads for any business? This weekend, you'll build your own ads machine." → "How does it work?".
- At most two concept videos, one per screen: how it's made, then your project. With two projects, one video a day is enough: what they'll build today. The last button is "Open your roadmap →".
- **It only teaches.** No quiz, no question between videos, no day-by-day recap cards.
- **Never hint that they missed something**: no "Missed a day?", "This catches you up", "In case you skipped". People who did come feel tested; people who didn't feel behind.

## 2. Roadmap (`weekend_map`)
A drawing, not a page: it closes the opener and every level. One stop per level (any number), cleared ones ticked, the mascot on the next one. The LMS opens the next drop, so nothing on it is a link. Titled with the goal ("Make your own AI film").

## 3. Each level: video → prompt → check
1. **Mascot, one line**: a hook and what they'll make in this level ("No camera, no actors. Let's make a video ad with AI.").
2. **The class video**, straight away, in one video or a few, one per screen (length: class-video.md, section 3), showing the full desktop (`wide:1`). Each screen's heading says the job; the button says "Done". Nothing before it: no questions, no choices, no conditions.
3. **One ready prompt to copy**, labelled "Copy this prompt". It works as it is, as a complete example. The parts to change are blue (`[[...]]` in the content file), with one line: "Change the blue words to make it yours." `back:1` adds "Watch the video again". Keep it close to what the trainer typed.
   Never make them answer questions to build the prompt: they came to make the thing, and every extra tap loses some of them.
4. **A check of what they made**: "Look at your character. What do you see?" One good answer, two or three common problems each with a fix prompt to copy, and "I'm stuck" (rewatch the video and pause at each step; no mentor line). The good answer opens the last screen: "Level 1 clear", the roadmap with this level ticked, and "Next level".

If the learner pastes something they already have (their script), skip the prompt screen. If the class didn't show a step they still need (posting it), use short written steps, checked against the tool's help pages, and tell the person it has no class video.

**Written steps** follow the list rule: a numbered list only when they would become a paragraph (`p` as a list, week-engine.md). Practice files sit in `practice-files/<day>/`, with a button on the step that needs them.

**Test the steps for real where possible**, in the real tool or in a local copy, exactly as the drop words them. Whatever you couldn't test, and every screen you drew instead of recording, goes on the list that comes with the draft.

**One small story runs through the prompts** (someone ate his lunch → he finds out who → "Who ate my lunch?" on the thumbnail), so someone who changes nothing still ends up with a film that makes sense.

**Leave out:**
- **A mentor or community link, "Still stuck?", or next week's theme.** All were built once and taken out.
- **Uploads.** The LMS has none. Ask for a link, or for nothing.
- **"Before you start" lists, credits, age limits, busy hours.** Mention a limit only as the answer to "it won't work now", with "We'll keep your place".
- Separate setup levels for tools. Setup happens inside the level, as the class did it.

The first time a site is used, its link is in the drop and the video shows the address bar.

Put levels that use up a daily free allowance on different days, without explaining why.

## 4. Launch and homework
- The last level ends in a link and the full-screen celebration, once: "Your first AI film!", with one tick per level.
- Homework is a step up from the weekend with some new parts, and its title must not repeat the weekend's result (after "your first AI film" it became "Make a longer AI film"). It is one of three kinds, alternated or mixed: a real client; their own job or business (an IT person on their systems, an owner on their own data); or a client brief with something new to work out. Learners submit a link; "How we made ours" unlocks after that.

## Check before showing it
`lint_week.py` catches: prompt before video, questions that build a prompt, uploads, conditions screens, missed-something wording, questions or more than two videos in an opener, a missing practice file, a numbered list for short steps, the old opener title, "Paste in" labels, repeated opening lines. `lms_check.py` proves the LMS rules, and `checkpoint_test.py --jumps` tries every shortcut in "Pick up where you left off". Then play the whole weekend in one go, from the first tap to the celebration, inside `index.html`.
