# Videos, publishing and handing over

Building and testing are in week-engine.md; the checklist is in scorecard.md.

## Videos
Class demos and concept videos: compress as class-video.md, section 8 says. Any other video:
`ffmpeg -i in.mp4 -vf scale=1280:-2 -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart out.mp4`
At most 32 MiB a file. A drop shows a dashed "video goes here" frame when its file is missing: list those in the reply.

## Folders
On the person's computer, every week has the same folder. Its name is the session's, in small letters with hyphens:
```
drops/<week>/
  local-drops/     the seven day files, videos/, practice-files/<day>/
  final-drops/     only the seven day files, with the Bunny videos (final-drops.md)
```
Practice files go in `week/practice-files/<day>/` before the build, and the drops link to them there. Then:
```
python3 scripts/local_drops.py week "<drops/week name>/local-drops"      # again after every change; stops if a file is missing
```
Temporary files go in `working files/` beside them. Ask before deleting that folder at the end.

## Publishing
A new artifact each time, titled `BSAI <Class> Drops — Draft N`, never overwriting one. Include index.html, the seven day files, every mp4 and the practice files. The draft number is an argument of `build.js` and shows only on index.html.

## Handing over to the LMS
Follow lms-rules.md. Send `Drops for LMS.zip`: the seven day files on top, the videos in `videos/<day>/` and the practice files in `practice-files/<day>/`, without index.html. It stops if a video or a practice file is missing. `scripts/lms_zip.py` makes it. The folder must be uploaded as it is, or the videos won't play and the files won't open. Only after `lms_check.py` passes and the videos have their voice.

**After the draft is approved**, final-drops.md makes a second set with the videos playing from Bunny, in the separate `final-drops` folder. The draft and this zip keep their local videos and are never changed for it.
