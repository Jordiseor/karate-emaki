import subprocess,os,glob,sys
from PIL import Image
d=os.path.dirname(os.path.abspath(__file__))
os.chdir(d); subprocess.run(['python3','gen.py'],check=True)
only=sys.argv[1:] 
for h in sorted(glob.glob(d+'/diapo-*.html')):
    if only and h[-7:-5] not in only: continue
    o=os.path.join(d,'..',os.path.basename(h)[:-5]+'.png')
    subprocess.run(['google-chrome','--headless','--no-sandbox','--disable-gpu','--hide-scrollbars','--window-size=1080,1350','--screenshot='+o,'file://'+h],capture_output=True)
ims=[Image.open(os.path.join(d,'..',f'diapo-{i:02d}.png')) for i in range(1,8)]
s=Image.new('RGB',(4*370+10,2*460+10),'#888')
for i,im in enumerate(ims): s.paste(im.resize((360,450)),(10+(i%4)*370,10+(i//4)*460))
s.save(os.path.join(d,'..','hoja.png'))
