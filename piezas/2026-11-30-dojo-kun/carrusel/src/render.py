import subprocess,os,glob
d=os.path.dirname(os.path.abspath(__file__))
for h in sorted(glob.glob(d+'/diapo-*.html')):
    o=os.path.join(d,'..',os.path.basename(h)[:-5]+'.png')
    subprocess.run(['google-chrome','--headless','--no-sandbox','--disable-gpu','--hide-scrollbars','--window-size=1080,1350','--screenshot='+o,'file://'+h],capture_output=True)
from PIL import Image
ims=[Image.open(os.path.join(d,'..',f'diapo-{i:02d}.png')) for i in range(1,7)]
s=Image.new('RGB',(6*360+70,480+20),'#888')
for i,im in enumerate(ims): s.paste(im.resize((360,450)),(10+i*370,10))
s.save(os.path.join(d,'..','hoja.png'))
