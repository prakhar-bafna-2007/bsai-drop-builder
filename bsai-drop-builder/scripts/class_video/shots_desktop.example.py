"""Real shots from the Viral Ads week, Level 1, first part. Copy the pattern, not the content. one entry in LV = one video."""
A='source parts/L1a.mp4'                # a short piece cut from the recording
CROP=(1470,956,956)                     # the whole recorded screen
FULL=(0,16,1470)                        # x, y, width: the whole screen without the Mac menu bar
def push(rings,w=1090):
    """whole screen first, then a gentle push-in to the clicks; stays on the whole screen if they are far apart"""
    xs=[r[2] for r in rings];ys=[r[3] for r in rings];h=w*920/1440
    if max(xs)-min(xs)>w*.8: return STILL
    x=max(0,min(sum(xs)/len(xs)-w/2,CROP[0]-w));y=max(0,min(sum(ys)/len(ys)-h/2,CROP[1]-h))
    return [(0,)+FULL,(.18,)+FULL,(.42,x,y,w),(1,x,y,w)]
STILL=[(0,)+FULL,(1,)+FULL]
STEP={1:('Step 1 of 7',1)}
LV={1:[
 # what they are making and which step this is, over the finished result
 (A,303.6,307,STILL,"Step one of your ads machine. Let's find some ads worth learning from.",[]),
 # how to open the site: push in to the address bar. The link is on the next screen of the drop
 (A,60,63.5,[(0,)+FULL,(.2,)+FULL,(.4,0,16,1000),(1,0,16,1000)],"First, open the Ad Library. The link is on the next screen. Paste it at the top of your browser.",[(60.8,63.5,330,95,60)]),
 # a new screen: say what it is before using it
 (A,103.4,106.5,STILL,"This is the Meta Ad Library. It shows the ads that brands are running right now.",[]),
 (A,104.5,107.5,STILL,"See Search ads? You'll set three things here. A country, a category, and a brand.",[])]}
