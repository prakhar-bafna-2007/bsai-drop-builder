"""The week's folder for the person. Usage: python3 scripts/local_drops.py <week folder> "<drops/week name/local-drops>"
Seven day files, every video in videos/, practice files in practice-files/<day>/, no index.html. Run it again after every change: it replaces the
pages, videos and practice files, and touches nothing else. Stops, and writes nothing, if a video or a practice file is missing."""
import sys,shutil,pathlib
from lms_zip import read
D=pathlib.Path(sys.argv[1]);O=pathlib.Path(sys.argv[2])
if O.resolve()==D.resolve(): sys.exit('choose another folder than the build folder')
P=read(D,flat=True);keep=set()
for name,s,V,F in P:
    for t,f in {**V,**F}.items():
        (O/t).parent.mkdir(parents=True,exist_ok=True);shutil.copy2(f,O/t);keep.add((O/t).resolve())
    (O/name).write_text(s);print(name,len(V),'videos',len(F),'practice files')
old=sorted(str(x.relative_to(O)) for x in [*O.glob('videos/**/*'),*O.glob('practice-files/**/*')] if x.is_file() and x.resolve() not in keep and not x.name.startswith('.'))
if old: print('from an earlier version, no longer used (ask before deleting):',', '.join(old))
print('ok',O,len(P),'pages',sum(len(V) for _,_,V,_ in P),'videos',sum(len(F) for *_,F in P),'practice files')
