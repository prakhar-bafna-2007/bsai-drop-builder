# Lessons from past weeks: read before planning, and again before showing a draft

Each one cost the person a round of feedback. Add new ones after every week (last section).

## Before planning
| What went wrong | Do this instead |
|---|---|
| Planned the content week as production steps (research, script, edit) across Mon–Fri, twice. The context note listed those steps and they became the days. | Cover the 8 items (SKILL.md). Shuffle the days: the week must still make sense. |
| Polished screens for four drafts while the teaching itself was "very average". | Judge the teaching first. For every drop, say in one line what a beginner knows afterwards that they didn't before. If it's obvious or vague, redesign it before building. |
| Had no source material, so the content came out generic. | Ask for the recording in the first reply, and whether they have a transcript or you should make one. Read all of it, then tell the person what you learned and which gaps it fills before planning. |
| Assumed learners had a channel or an audience. | They start from zero and are aspirational. |
| Asked learners to make something before teaching it. | Teach, show a real example, then a quiz or a small try. |

## Weekdays (Dec 28, 2026: Drafts 14 to 17)
| What went wrong | Do this instead |
|---|---|
| Nobody asked what the LMS accepts until 14 drafts were built with JavaScript. All of them broke the rules. | Read lms-rules.md first. Ask each week whether the rules changed. |
| Eleven screens were cut as "very, very redundant": goal lists, "you need both of these", why a personal brand matters, a café owner's story, "tell it as a story" cards. | They said what anyone would guess. Take ideas from the class transcript that a beginner wouldn't know. One or two parts on what the skill opens up, the rest concepts. |
| Three or four drops a day, with questions in nearly every one. "Remove", then "reduce", then a hard limit. | Two drops a day, at most three questions a day. When in doubt, one question fewer. |
| A set of flip cards repeated the six steps a video had just taught. | Never teach the same thing twice in a row. After a video goes a question, not a recap. |
| Watch time was taught with a graph on a card. | A short video: a hundred dots watching, half of them leaving. |
| What he kept: the six-step video, "Same AI, two people: one gets a dull picture, one gets a beautiful one", thumbnail/captions/call to action, "Goal first, style second". | These share something: a difference you can see, one useful name for it, very few words. Aim for that. |
| Higgsfield had 1.7 credits left when six videos needed about 10. | Check the balance while planning. Until the voice is in, make the pictures with a silent timing track and say plainly that the voice is missing. |
| "Click the box, then press Ctrl + C" confused people. | "Click the text to select it, then copy it." |
| 26 files for one week: "Why are there multiple files per day?" | One file per day, drops one after another inside it. Not merged into one long page. |
| Shortened a set of hints before reading them, and lost two useful ones. Named the wrong screen as too wordy. | Read the screen itself before changing or reporting it. |
| The review tabs opened on Tuesday because the drops were listed in the wrong order. | Look at index.html itself before sending; the engine now sorts by `DAYS`. |

## Viral Ads week (Dec 29, 2026: Drafts 1 to 3)
| What went wrong | Do this instead |
|---|---|
| All seven days were built before the person saw one. The same few problems came back on every day. | Show one finished weekday drop and one project video first. |
| First pages and videos opened on the tiffin service: "very complex". | The idea first, then the example. |
| Every drop opened with "After this, you can…". | A hook plus the objective, worded differently each time. |
| "Your ad is ready. Where will the right people see it?" made them feel they had missed days. | Open on something true for anyone: "Google, Instagram or YouTube? Learn where an ad finds the right people." |
| Videos of 45 seconds and more, with three terms in one. | One idea a video. Three terms are three videos. But never cut one idea in two because it runs a few seconds over (class-video.md, section 3). |
| CTR, CAC and ROAS were explained, but not why to look at them. | What it is, one simple sum, then what a business does with it. |
| Project videos were cropped to a phone shape and the address bar was cut off. | The full desktop screen. Show how to open each site, and give the link. |
| "Paste in" looked like a box to fill; "I've clicked Create" was fussy. | "Copy this prompt" and "Done". |
| An ad account number and a Page ID were noticed only after the videos were made. | Look for private details before cutting. |
| 43 loose files in the zip looked like one page per drop. | Pages on top, videos in folders by day. |

Not a rule yet: the weekend had 7 levels and 18 videos, which may be a lot for a beginner. Look at how many finish Saturday before deciding.

## Prompt Engineering week (Dec 29, 2026: Drafts 1 to 3)
Here "drop" means the whole day.

| What went wrong | Do this instead |
|---|---|
| There was no way back to the screen before. | Back on every screen except the day's first, always top left. The engine adds it. |
| "Next drop" in the middle of a day: "it should be next, because we are within the same day, same drop". | A drop is the whole day. Between its parts the button says "Next". |
| "Complete the drop" did nothing after one step back, on all seven days, and every test had passed. The test walked all the way back first, which hid it. | Test the smallest step too: one back from the last screen, forward, send. |
| Next buttons lost their tick, and so their checkpoint, after Back and Next. | The first tick stays; Back and Next flip a second box (lms-rules.md, traps). |
| Mentor, community and next-week lines went in as placeholders, and the person was asked for the links. All three were removed. | Leave them out, and don't ask. |
| The five-checkpoint rule stayed "parked" until the end, then changed every page. | The engine spreads them evenly from the first draft. |
| The person's prompts ran to 20 lines. The line breaks were lost and the page scrolled. | Long prompts keep their lines and scroll in their own box. |
| The setup check called two fonts and jsdom missing on a Mac that had them, and the person was told so. | It now looks where a Mac keeps them. Check before passing on "missing". |
| A new zip was made by hand with every file loose. | Always `scripts/lms_zip.py`. |

## Seven weeks, Dec 29, 2026 to Jan 2, 2027
| What went wrong | Do this instead |
|---|---|
| Opening lines that needed something said earlier: "its number", "busy days", "your app". The most repeated complaint of all. | Read each line alone, as someone new to the topic. Say what the thing is first. |
| Examples kept going back to a salesperson, a seller or a business owner. | Examples anyone in any field has lived through. |
| Instructions ran into a paragraph. Then every instruction was numbered, even the short ones. | A numbered list only when the steps would become a paragraph. |
| A video taught one idea, and the page and question were about another. | One idea for all three. Check it when any of them changes. |
| A question needed a scale the page didn't show. | Everything needed for the answer is on the page. |
| The question came after the context, and was forgotten by the time they reached the options. | Question, context, white box, options. |
| Day titles that didn't mention AI, or didn't show what gets made at the weekend. | See Titles in copy-and-design-rules.md. |
| Practice files were left out of the LMS zip. | `lms_zip.py` packs them, and stops if one is missing. |
| With three options, one of the wrong answers was never caught. | Fixed in the engine. Test every wrong option after changing `quiz`. |

## Examples
- **Use a situation the learner has been in themselves, from their side.** "Two tax consultants, equally good" failed because only a tax consultant can picture it. "You need a birthday cake for Saturday. Two bakers live near you. Who do you message?" worked: the learner chooses, then the idea gets its name.
- Test: could a shopkeeper, a student and an office worker all answer it with no explanation?
- When the person says the format is good, keep the format and change only the example.

## Screens
- **A list of terms or steps with one-line meanings is a missed video.** Show them in a short video first. Coloured flip cards are the second choice, and never a repeat of the video.
- **White boxes with blue text read as bland.** Options and cards have solid colour; two-option questions use the coloured A and B style.
- **Every question says what to do and who you are**: "Which thumbnail would you open?", not "Which works better?" over a topic label. Add "Tap your answer".
- **Compare real-looking things, not sentences about them**: two thumbnails, two video endings, the same video with and without captions.
- No interface pieces competing with the one thing to read.
- Keep one word for one thing. Extra terms ("clip", "shot") confused learners: say "video" or "picture". Once the person removes a word, it's gone everywhere (`lint_week.py --ban`).
- Define a term by what it is in the finished thing ("the words spoken in the video"), not with a clever line.

## Weekend and videos (Dec 28, 2026: seven drafts of feedback, all avoidable)
| What went wrong | Do this instead |
|---|---|
| Planned a weekend project of our own while the class had a complete one on video. | Rebuild the class project from the recording (class-video.md). |
| The first demo video had a small screen, a separate caption box and a robotic voice. | Big screen, one strip with mascot and caption, Grady's voice, from the first version. |
| A step video opened with "you'll create this monkey". | Open every video with the goal, the step number and why it comes now. |
| The demo went to fetch the script before showing the screen it goes into. | Introduce the new screen and the exact box first, then fetch. |
| Levels asked questions to build a prompt, then showed the video. | Video first, then one ready prompt with blue words to change. |
| "Before you start": credits, age, busy hours. | Cut it. Mention a limit only when something doesn't work. |
| Asked for uploads the LMS can't take. | Ask for a link, or nothing. |
| The weekend opener had quizzes and a third video. | It teaches, in two videos, then straight to the roadmap. |
| "Missed a day? This catches you up." | Never hint that they missed something. |
| Everything was named after the cartoon. | The cartoon is the example. Name the goal: an AI film. |
| Asked the person to download the same voice file again and again. | One trip for all the narration, opened for them in the built-in browser. Warn them they'll need to click Save. |
| "Cartoon" had to be re-recorded because the goal word was settled after the voice. | Agree the goal words before generating any audio. |
| "How do you know the skill was followed?" had no answer. | Every draft comes with its checklist: passed, failed, not checked (scorecard.md). |
| A page was still loading behind a click circle. One still per line didn't show it. | Three or four stills per line; heed the script's blank-page warning. |
| Direct download links opened an empty tab in the LMS and worked only after a refresh. | Open the file's view page instead (final-drops.md, File buttons). |

**The pattern behind most of these:** we put things between the learner and making something. When unsure, remove the step.

## After feedback
- **Change only what the person named, then ask about the rest.** Look for every screen with the same component or problem, and for the video that says the same words. Don't change them: list them in the "⚠ YOUR DECISION NEEDED" block at the very end of the reply (SKILL.md, Who decides what), and ask again until it's answered. (Once a text note was carried into the video without asking. Once a note was fixed on one screen and the others weren't mentioned. Both annoyed the person.)
- Go in this order: options, the exact list of changes, their approval, then everything at once. A change to the structure of a day is shown on one day first.
- Open the person's screenshot again after fixing, and compare it with the same screen in the new draft.
- If they say something still isn't fixed, look for where it's still true before explaining that it was done.
- "Fixed", "all" and "every" need a check behind them: search the content for the component and count.

## Videos and other assets
- **When a note about one video fits others too, ask about the others by name.** Don't change them first. A problem you find yourself, before the person has seen the draft, is fixed everywhere.
- **A finished video goes inside the drop in the same draft.** Don't leave the person to download and attach something you made. (The Tuesday explainer was finished but left outside the drop.) If the finished file can't be brought into the workspace, make it here instead: explainer-video.md, "Make it in the workspace".
- Before saying "I can't", check for another allowed way (packages, GitHub releases, rendering here).
- Vertical explainers fill the space: 9:16 (concept videos are 4:5, project videos show the full desktop), no black bars, and the button still visible on a laptop.
- Weekday concept videos: write all the narration, get the word timings, then hang every movement on those times, so a new voice needs no redrawing (class-video.md, section 7b).
- Transcribe generated narration before using it. One voice model silently dropped words. A person must still listen once: say so.

## Checking
- A check that only asks "does it open?" misses repeats and leftovers. The review tab row shipped with Setup 1–3 listed six times. Run `lint_week.py`.
- After changing shared styles, look at the other things that use them: a rename once broke the pop-ups. Give new components their own class names.
- Look at the changed screens at 360×640, 412×760 and laptop size, in the state after every card is open. That's where text gets cut.
- Run prompts and app steps in the real tool, or in a local copy, where you can. The rest are "not tested": list them with the draft, with every screen that was drawn, and ask for one run-through.

## Replies
- Short: what changed, where to look (Tue 2, Wed 1), what's still open. Say "created", not "published".
- When asked "where is X?" or "still not fixed", fix it first, then answer directly.

## After each week: update this skill
Several people may use it now. Changes go through whoever owns the skill, so there is one version. If you're working with someone else, write their corrections as a short list they can send to the owner, with the draft number, instead of changing the rules yourself.
When the person approves a week, ask in one line whether to save what was learned. Then propose changes that: add new lessons here, correct any older instruction they contradict, **rewrite a changed rule where it stands instead of adding a new section that overrides it**, turn anything a script can catch into a check, and save new screen types to `engine/week/`.
