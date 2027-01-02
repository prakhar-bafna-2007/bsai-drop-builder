# Checklist and approved look

Added Dec 28, 2026. The person asked how anyone would know the skill was followed. Until then, only the agent's word said so, and a whole week had once been built without following it. **No draft goes out without its checklist.**

## What "good" looks like
Open these before making anything, and again before showing it:
- `assets/approved-look/project_video_desktop.jpg`: a project video in the current shape, the full desktop screen.
- `assets/approved-look/step_video.jpg`: an older 4:5 step video, for pace and circles only.
- `assets/approved-look/concept_video_1.jpg`, `concept_video_2.jpg`: the two put-together videos.
- `assets/approved-look/weekend_drops.jpg`: the put-together drop, the roadmap, Levels 1 and 2, screen by screen. Between levels the button now reads "Next level".
- `assets/approved-look/weekday_drops.jpg`: a whole weekday from Draft 18, screen by screen, then three more parts. These pictures are older than the Back button, so they don't show it.
- `assets/approved-look/weekday_videos.jpg`: the six weekday concept videos, a frame every few seconds.
- The full videos with sound: artifact `2db01fb0-1c4e-4ad9-a5a4-f3794853b9cc` (Social Media Draft 14, opens only for its owner), and the folder "Class video cuts" in the person's Downloads.

Match the layout, sizes, pace and style. Don't copy the monkey, the words or the project: those belong to that week.

## Running it
```
python3 scripts/scorecard.py week <draft no> --ban "words,removed"      # needs playwright, pillow, ffmpeg
```
A full first run takes several minutes. If it is cut off, run the same command again: finished pages are remembered, and only changed pages are played again.

1. **Producer** runs it, fixes everything that failed, runs it again.
2. **Reviewer** (a fresh agent that built nothing) gets `review/packet.txt`, the strips and the `compare_*.jpg` pictures, and writes `review/review.json`. Each answer needs its evidence: a quoted line, a day and part, a time in a video. Leaving a rule out is fine; it shows as "not checked".
3. **Producer** fills in only W1–W5, quoting the person's own messages. P1–P3 stay "not checked" until the person has answered; then record their words with `"by":"person"`.
4. Fixing drops or videos after the review resets the reviewer's passes, because they were about an older version. Have the changed parts looked at again and update the evidence.
5. Run it a last time and **send `review/scorecard.html` with the draft link**. In the reply, name everything that failed or wasn't checked, in plain words. Never say "all checks passed" when some weren't done.

## Honesty rules
- LMS rule 3 has two rows. "Five checkpoints a day, in order" can pass. "Only where the learner gives an answer" shows as **"Your choice"** with the number on Next buttons: the person broke that rule knowingly (lms-rules.md, section 3). Say so in the reply; don't call the LMS rules "all passed".
- **"Your decision"** is a question, not a pass: today only for videos over 40 seconds. Name them in the reply's YOUR DECISION NEEDED block, and ask until it's answered.
- **W4 is the list of drawn screens and untested steps.** Every draft has it, even if it says "none".
- Never edit the scripts, or word a screen oddly, to turn a failure into a pass. If a rule is wrong for this week, leave it failed and tell the person why.
- Never write the reviewer's answers for them.
- When the person corrects something the checklist passed, that is a hole: add a script check for it, or a judged rule if a script can't see it. Test the new check on a copy broken on purpose.
