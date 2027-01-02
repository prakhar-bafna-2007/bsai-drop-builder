# Final drops: the approved week with its Bunny videos and Drive files

The last step, only after the person approves the full draft. They upload the videos to Bunny. You find each video's link, put it in the right place in **copies** of the drops, and hand over seven HTML files that work on their own.

**Done means:** every video in every drop plays from Bunny, every file button opens its Google Drive page, the files are in the week's `final-drops` folder and in the chat, and the table in step 7 is in the reply.

## Rules for every run
1. **Never change the draft or the LMS zip.** They always keep their local videos and files. Bunny and Drive links go only into copies, in the separate `drops/<week>/final-drops` folder, beside `local-drops`.
2. **Only read in Bunny.** Don't upload, rename, move or delete anything there, or change a setting.
3. **If you don't know, ask.** Which collection, which draft, which video: never guess, and never reuse a link from another week. Put your questions in one message, and carry on with the days that don't depend on the answer.
4. **Raise a problem when you find it**: what is wrong, which day or video, what you suggest. Don't fix it silently.
5. **Change nothing but the video tags, the file buttons and the text around those buttons.** The engine has already placed the five checkpoints: don't move, add or remove any, even on Next buttons (lms-rules.md, section 3).

## Step 1: Take the approved draft
Use the seven day files of the approved draft: the week's `local-drops` folder, its unpacked LMS zip, or files the person gives you. If two drafts could be meant, ask. Copy them into a working folder, `in/`, then run:

`python3 -I scripts/final_drops.py list in`

It prints each day's videos in the order they are shown, and the files its buttons download. A video shown twice ("Watch the video again") counts once. If a day has a dashed "Video goes here" frame, stop and say which.

### File buttons
**Google Drive is the working solution for now, not the final one** (the person's decision, Jan 2, 2027). It's the only route tested and approved in the LMS so far. Use it for every week without asking again, until the person chooses a permanent one. Then replace this section.

**Known risk:** Google can temporarily block a file when too many people download it in a short time. If learners report this, tell the person straight away. Don't switch to another route without their yes.

Ask the person to upload each file to Google Drive, set to "Anyone with the link, Viewer", and send the links. Keep each as the file it is, not turned into a Google Sheet or Doc. Then, in the final drops only:
- **The button opens the file's view page**, `https://drive.google.com/file/d/FILE_ID/view`, in a new tab. Never use a direct download link (`uc?export=download`): in the LMS it opens an empty tab.
- **The button says "Open"**: "Download the café file ↓" becomes "Open the café file ↗". Step 5's script changes the link, the new tab and "Download" to "Open". A button without the word, such as "Daily sales ↓", you change yourself ("Open daily sales ↗").
- **Rewrite the text around the button by hand.** It tells them to click the download icon at the top, then what to do with the file. If the file has to be opened on their computer, like a web form, say to download it first.
- Ask the person to try one button in the LMS.

| Draft | Final drop |
|---|---|
| First, get the café orders. [Download the café file ↓] Then import it into a new sheet. | First, get the café orders. [Open the café file ↗] Click the download icon at the top. Then import the file into a new sheet. |
| 1. Download the form, and double-click it. It opens in your browser. [Download the form ↓] | 1. Open the form file, and click the download icon at the top. 2. Double-click the file you downloaded. Your form opens in the browser. [Open the form file ↗] |

## Step 2: Find the collection in Bunny
Three ways, in this order:
1. **Claude in Chrome**, with the person's own Bunny sign-in.
2. **Claude's built-in browser**, if there is no Claude in Chrome. It needs its own Bunny sign-in, which the person does themselves. Never ask for a password, code or API key.
3. **Links pasted by the person**, if you have neither or they prefer it. Send them the list of file names from step 1 and ask for the direct play link of each.

In the browser, open Bunny's dashboard, then Stream, then the library and its collections. If you don't know which library, ask for the link to the collection. The collection's name starts with `AIIA Drops`, then the session, such as `AIIA Drops - Content Creation`. Ignore small differences in capitals, dashes and numbering, and look through every page of the list.
- Exactly one clear match: open it and tell the person its full name.
- None, several, or a session name worded differently: show the closest names and ask.
- Empty or missing: ask them to upload the videos, in the words given in SKILL.md.

List every title in it, down to the end, and compare the number with the count Bunny shows.

## Step 3: Match by file name
The videos keep their file names in Bunny, so `c_mon1` or `c_mon1.mp4` in Bunny is `c_mon1.mp4` in the drop. The file name decides the place, not the order in Bunny's list.

**Ask first if** a video in a drop has no match in Bunny, a video in Bunny fits no drop, two have the same name, or a name was changed and you would have to guess. If everything matches, carry on.

## Step 4: Copy the links
Open each video and copy its **Direct play URL** (`https://player.mediadelivery.net/play/LIBRARY/VIDEO-ID`). If the clipboard can't be read, take the same ID from the **Embed template** box on that page. Read the title and the link together. Never type an ID from memory.

Save them as `links.json`:

```json
{
  "c_mon1.mp4": "https://player.mediadelivery.net/play/LIBRARY/VIDEO-ID",
  "c_mon2.mp4": "https://player.mediadelivery.net/play/LIBRARY/VIDEO-ID",
  "cafe_orders.xlsx": "https://drive.google.com/file/d/FILE_ID/view"
}
```

Files go in the same list, by the name step 1 printed, with the Drive link the person sent. If two days have different files with the same name, write the day first: `"saturday/orders.xlsx"`.

## Step 5: Put them in
`python3 -I scripts/final_drops.py embed in "final-drops" links.json`

It stops and writes nothing if a link is missing, repeated, or belongs to no drop. Use `--reuse` only if the person confirms that one Bunny video or Drive file is meant for two file names. It writes the video code the tech team approved: a plain `<video>` with four MP4 sizes and `playlist.m3u8`, no iframe and no script. The size, label and **the drop's own cover picture** stay; Bunny's automatic picture is used only where a drop has none.

Then rewrite the text on every screen it lists under a file button (File buttons, above).

## Step 6: Check
- `python3 scripts/lms_check.py final-drops`: must pass as the draft did. It accepts the Bunny address for videos and covers, and no other. It fails a direct Drive download link, a file packed inside the page, and a link that doesn't open in a new tab.
- In step 5's output, every day says `rest unchanged: True` and `left behind: none`.
- **File buttons:** open each link signed out. It must show the right file, by name. Look at each changed screen at phone and laptop size: it must still fit without scrolling.
- Don't run `scorecard.py` here: it reads local video files, and the draft has already been through it.
- **Play every video** from the finished pages in a real browser, and compare its length with Bunny's. Claude's file preview blocks videos from other sites, so it proves nothing. Playing through any of the five links counts. The MP4 links are switched off in this library and the person knows: don't raise it, and don't change it.
- A video still `Queued` or `Encoding` in Bunny will play when it finishes, with no change to the drop. Say so.
- Never report something as working if you couldn't test it. Write "Not tested", and ask the person to open one page and press play.

## Step 7: Hand over
Save the seven files, with their names unchanged, in `final-drops` beside `local-drops`, with nothing else in that folder, and send them in the chat.

**Every reply that hands over final drops has this table**, one row per day in day order, including any day that couldn't be finished:

| Drop | Videos, in order | Videos play | File buttons | Checkpoints |
|---|---|---|---|---|
| Monday | c_mon1, c_mon2 | Yes | None | All 5 |
| Saturday | dots_sat, s_sat1 | s_sat1 not tested | cafe_orders.xlsx: opens signed out | All 5 |

- **Videos, in order:** as the script printed them, each once. "None" if there are none.
- **Videos play:** "Yes" only if every one was played. Otherwise "No" or "Not tested", with the names.
- **File buttons:** each file, and whether its page opens signed out. "None" if there are none. Say whether one was tried in the LMS.
- **Checkpoints:** "All 5", or exactly which are there.

Under it, list anything still open. The rows above are only an example.

**If a video changes later:** the person uploads the new one to Bunny. It gets a new link, even with the same file name, so run steps 3 to 7 again for that day.
