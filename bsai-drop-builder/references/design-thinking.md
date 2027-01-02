# How the reference week was designed (learn this, don't copy the week)

Draft 131 is one answer to one brief ("build and sell websites with AI"). A new theme needs its own answer. What carries over is the reasoning below; the HTML is only for study. The LMS now accepts only plain HTML, so its components can't be reused either: build with the week engine. Before planning, open the five pages in `assets/reference-build/` (patterns.md) in a browser and, for each one, be able to say: what does the learner know or have after it, and why this format teaches that better than text would.

## 0. Days are independent; the curriculum is not
Two different things, don't mix them up:
- **Curriculum relevance**: the weekdays cover the 8 items in SKILL.md ("What weekdays must teach"), so the learner reaches the weekend already knowing the why, the possibilities, the terms, the process and AI's role. That's how you choose *what* to teach.
- **Topic independence**: each day answers its own question. The days must not follow the production steps.
- **Independent days**: no drop needs anything from an earlier day to make sense or to finish. That's how you *build* it.
A day teaches its concept on the week's example from scratch: it introduces the example in one line, does the whole exercise inside the day, and ends on its own summary page. The weekend hands the learner everything it needs ready-made (the prompt, the features), so someone who skipped Monday–Friday can still build. Learners join late, miss days and open drops out of order; sequential drops lose them.

## 1. Start from the 8 coverage items; work backwards only for the terms and steps
- The week ends with the learner having **made a real thing** (the weekend project) and being able to **use it for money or work** (the homework). Every weekday part exists because it covers one of the 8 items.
- Work backwards from the project to choose *which terms and process steps* to teach (items 6–8). Never use it to cut the avenues, the why, their own job or what people are making (items 1, 2, 4 and 5; item 3, clients and selling, is optional and agreed in the plan): the build doesn't technically need them, but they are why a learner builds at all.
- **What went wrong once:** for the content creation week, working backwards from "make a video" produced topic → script → character → video → publish across Monday to Friday. Every drop was tidy and passed QA, but the week was a production line: nobody learned what content could open up for them, and joining on Thursday meant landing on step 4.
- Reference map: website that catches orders (project) needs one clear prompt (taught Wed) and an idea of frontend vs backend (taught Tue), and is worth doing because businesses pay for it (Mon). Yet Saturday hands over the finished prompt itself, and Wednesday builds its own prompt from scratch: neither needs the other.

## 2. Each day has one job (how the websites week grouped it; not fixed roles)
| Day | Job | Why it's there |
|---|---|---|
| Mon | Make the problem felt, show the outcome is possible and valuable | Without a reason, nobody comes back on Tuesday |
| Tue | The one concept the build depends on | Learners who skip it build blindly and get stuck at the weekend |
| Wed | The method, as steps the learner performs | Turns understanding into the exact input the build needs (the prompt) |
| Thu | Show the result of that method + a reward | Proof it works before they invest the weekend; the gift pulls them to Friday |
| Fri | Tools set up, with help paths (now done inside the weekend levels, never on a weekday) | Setup failures are the biggest weekend drop-off |
| Sat–Sun | The project, level by level | Rebuilds the class project so it works on its own |
| Sun eve | Homework: real client or own work | Moves the skill from the app into their life |
This is one grouping that worked for one theme. For a new theme, start from the 8 items and group them freely; say in one line what each day is about.

## 3. One idea per part, one action per screen
- A part teaches one thing the learner can state afterwards in one line (that line becomes a point on the day summary page).
- A screen asks for one action. Text on a screen only sets up that action (≤ 40 words). If you need to explain more, the explanation is the action: tap the parts, fix the broken thing, compare two versions, change the price and see what happens.
- Phases (meet the problem → learn → test) each get their own screen with the mascot and one reply, so the learner always knows where they are.

## 4. Choose the format from what the learner must do
| The learner must… | Format that worked | Reference |
|---|---|---|
| feel a problem | a real-looking screen of the problem with the cost shown in the visual (missed orders, ₹ lost) | mon1 |
| see that a solution works | do it themselves in a mock (place the order, watch it land) | mon1 |
| grasp a value or principle | pick, then a popup that states the rule ("Charge for impact, not hours") | mon3 |
| tell things apart | short card quiz, answer all → review with one-line why → retry misses | tue2 |
| understand a mechanism | change something and see the consequence (₹1 price, backend rejects) | tue3 |
| learn a method | perform each step on the week's example, ending with the artefact (problem statement → features → prompt) | wed3 |
| believe it's possible | a real video of the result | |
| set something up | follow-along video inside the weekend level, rewatch first, then human help | weekend.md |
| build | video → one ready prompt → check your result, with fixes | weekend.md |
| a concept that is pure explanation | a voiced explainer video, or `frames` of real visuals with one line each | class-video.md |
**First choice for any concept since Draft 17: a short video (length: class-video.md, section 3), then a few questions on the same idea** (class-video.md, section 7b).
Never: a silent animation acting the concept out, a wall of text, a decorative picture, a game with nothing to learn.

## 5. The example business
One per week, chosen so the project is small enough for a weekend and the problem is felt instantly by someone in India (missed WhatsApp orders). Each drop explains it in its own words ("a tiffin service", "the owner"), so any day works alone. It's the vehicle, never the title.

## 6. What makes learners leave (design against it)
Too much text; a tap that does nothing visible; not knowing what to tap; an empty screen above the button; two taps to leave; a reward without a next step; time estimates; having to remember yesterday (any reference to another day); animations they can't follow. The QA script and the reviewer check for these, but design them out first.

## 7. Where the reference itself fell short (don't inherit)
- Weekend levels and homework run 60–100 words per screen: split them into smaller screens.
- Finished steps pile up as ticked rows; prefer replacing the screen and showing progress as dots.
