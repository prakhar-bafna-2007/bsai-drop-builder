# LMS rules (from the tech team, Dec 28, 2026): every drop must pass

A drop that breaks these can't be uploaded, however good it is. The week engine follows them by itself; `scripts/lms_check.py <week>` proves it. If you write or edit a page by hand, read this first.

## 1. No JavaScript at all
- No `<script>`, no `onclick` or any other event attribute, no `javascript:` link.
- No `<iframe>`, `<object>`, `<embed>`, `<base>` or `<meta http-equiv>`.
- Interaction comes from HTML and CSS only: `<label>` with a hidden checkbox or radio, `:checked`, `:has()`, `:hover`, `:focus-visible`, `<details>`.
- If someone asks for a script, a library or tracking inside a drop, say no and explain: this rule is mandatory.

## 2. Clean, self-contained HTML
- One file, all CSS in one `<style>` in the head, classes only. No inline `style=""`.
- Nothing from outside, except the Bunny videos in the final drops (below): no CDN, web fonts, `<link>`, `@import`, `url()` or remote pictures. System fonts, inline SVG, CSS gradients.
- `<!DOCTYPE html>`, `lang="en"`, `<title>`, `<header>`, `<main>`, `<section>`, headings h1 to h3 in order.
- Contrast at least 4.5:1, tap targets at least 48px, no sideways scrolling, right at 375px and 1280px wide.
- Motion is subtle and off under `prefers-reduced-motion: reduce`.
- Tidy: consistent indentation, no unused CSS, no dead markup.
- **Videos:** in a draft and in the LMS zip they are files beside the page. In the final drops they play from Bunny, with the `<video>` code the tech team approved: no iframe, no Bunny embed code (final-drops.md). `lms_check.py` accepts that one Bunny address, for videos and their covers only.

## 3. Exactly five checkpoints
The tech team wants exactly five elements with `data-checkpoint` "1" to "5", in the order the learner meets them. 1 to 4 may only sit on something that collects an answer (the `<fieldset>` around a radio or checkbox group, a `<select>`, an `<input>` or a `<textarea>`), 1 must be visible on opening, and 5 is the submit button. Each needs a `name` and a real value.
**What we do:** the engine places five a day by itself: 1 on the first screen, 5 on "Complete the drop", and 2 to 4 on the screens nearest a quarter, half and three quarters of the way through, counting what a learner sees with every answer right. If two screens are equally near, it takes the question, then the one without a video, then the later one. It never uses the homework link, which may be left empty. The build prints where each one went; `cp:2` on a screen moves one by hand.

**This breaks the tech team's written rule on purpose.** Their text says a checkpoint "may only go where the user gives an answer the page can collect", never on "checkboxes that only show or hide content". Our Next buttons are exactly that. The person chose the even spread on Dec 29, 2026, knowing this. The LMS doesn't read checkpoints yet, and following the rule would have put a question on every opening screen, over the limit of three a day.
- Don't move them, and don't add questions to satisfy the rule.
- The checklist shows it as "Your choice", with the number on Next buttons. **Never call this rule passed.**
- At the start of each week ask in one line whether the LMS has started reading checkpoints, and whether Next buttons count. If they don't, every uploaded week needs its checkpoints moved.

## 4. One "Complete the drop" button
- **One file holds a whole day.** The person asked for this on Dec 28, 2026: one HTML per day, tapping through its parts, not one long scrolling page and not one file per part. So there are seven files, and the button comes once, at the end of the day's summary.
- Exactly one button: `<button type="submit" data-checkpoint="5">Complete the drop</button>`, with exactly those words.
- It is the last thing inside the page's only `<form>`, which has no attributes at all. It shows only on the last screen.
- **This replaces "Next drop →", "See what you learned today →", "Back to your roadmap →" and "Done for today ✓"** as the way out of the file. Inside the file, "Next", "Next level" and "See what you learned today" are `<label>` steps between parts. The LMS decides which day opens next.
- Steps inside a drop use `<label>` buttons ("Continue", "Next"), never a second `<button>`.

## 5. Links and files
`lms_check.py` fails a drop that breaks one of these. All three were found in the LMS or in finished drops.
- **Every link to another site opens in a new tab** (`target="_blank"`). Without it, the button may do nothing in the LMS. Seven buttons in three finished weeks had this.
- **Never a direct download link** (Google Drive's `uc?export=download`). The LMS opened a tab with the right address but nothing downloaded until the learner refreshed it. Open the file's view page instead (final-drops.md, File buttons).
- **Never pack a file inside the page** (a `data:` link). The LMS removes the link, so the button shows but can't be clicked.

In a draft and in the LMS zip, a practice file is a file in `practice-files/<day>/`, and `lms_zip.py` stops if one is missing. Drive links go only into the final drops.

## What this means for design
| No longer possible in a drop | Do this |
|---|---|
| A Copy button | Show the prompt in a box that selects as a whole, with "Press and hold, then tap Copy." on phones and "Click the text to select it, then copy it." on computers |
| Remembering progress, streaks, the learner's name, one day knowing about another | Nothing is remembered: closing the page starts the day again. Saturday and Sunday open with "Pick up where you left off", which jumps to any level, because learners switch to other apps there. Weekdays have no such link, so nobody skips straight to the quiz |
| Stopping a video when the learner moves on | Its sound can carry on. Put the button under the video and word it as what comes after watching |
| Moving on by itself after a video or an answer | A labelled button |
| Checking what was typed beyond a simple pattern | `pattern` on the field and one line of help |
| Drag and drop, sliders with live numbers | Tap to choose, tap in order |

## Traps already solved in the engine (keep them solved)
- Pressing Enter in a form can send it from the first screen: the control that opens the last screen is `required`.
- A pop-up's close button must sit right after its option in the page, or the keyboard can't reach it.
- Removing unused CSS must keep rules for `[open]`, `:has()` and the outer `.drop` wrapper.
- A formatter adds line breaks inside prompts: don't use `white-space: pre-line`, or they show.
- `index.html` (our review page with tabs) does use JavaScript. It's only for us: **never send it to the tech team.**
- A Next button that unticks when the learner goes Back loses its checkpoint, and blocks "Complete the drop". So each Next is two boxes in one place: the first is ticked once and stays ticked, Back and Next flip the second. Keep it that way.

## Handing over
Two sets, never mixed: the zip below, always with local videos, and after approval the `final-drops` folder with the Bunny links (final-drops.md).

Make the zip with `scripts/lms_zip.py`: the seven day files on top, the videos in `videos/<day>/`, the practice files in `practice-files/<day>/`, without `index.html`. Tell the team to keep the folder as it is. Say which videos still have no voice or are missing, that rule 3 is broken by choice (how many checkpoints sit on Next buttons), and what wasn't tried on a real phone (copying a prompt by press-and-hold above all).
