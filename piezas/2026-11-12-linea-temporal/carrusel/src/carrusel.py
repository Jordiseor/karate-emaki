# Carrusel 1080x1350 · KARATE EMAKI · Pillow, supersampling x2. Uso: python3 carrusel.py
import math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
S=2; W,H=1080*S,1350*S
PAPEL=(244,239,230); TINTA=(26,26,26); ROJO=(200,16,46); GRIS=(150,144,134); AGUA=(222,214,200)
FB='/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'; FM='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def F(sz,b=FB): return ImageFont.truetype(b,int(sz*S),index=0)
def P(*pts): return [(x*S,y*S) for x,y in pts]
def papel():
    im=Image.new('RGB',(W,H),PAPEL); r=random.Random(3); d=ImageDraw.Draw(im)
    for _ in range(900):
        x=r.randint(0,W);y=r.randint(0,H);l=r.randint(10,40)*S
        c=tuple(PAPEL[i]-r.randint(2,6) for i in range(3)); d.line([(x,y),(x+l,y+r.randint(-3,3))],fill=c,width=S)
    return im
def txt_c(d,s,cx,y,font,fill): 
    w=d.textlength(s,font=font); d.text((cx*S-w/2,y*S),s,font=font,fill=fill)
def wrap(d,s,font,maxw):
    out=[];cur=''
    for w in s.split(' '):
        t=(cur+' '+w).strip()
        if d.textlength(t,font=font)<=maxw*S: cur=t
        else: out.append(cur);cur=w
    out.append(cur);return out
# ---------- figuras ----------
def persona(d,x,y,h=300,tipo='de pie',col=TINTA,flip=1):
    """Silueta sin rostro. (x,y)=pies. h=altura."""
    u=h/10
    def p(*pts): return P(*[(x+flip*a*u,y+b*u) for a,b in pts])
    if tipo=='rei':   # saludo: tronco inclinado
        d.polygon(p((-1,-4.5),(1,-4.5),(1.2,0),(-1.2,0)),fill=col)             # piernas (hakama/gi)
        d.polygon(p((-1.3,-4.5),(1.3,-4.5),(3.2,-7.4),(1.6,-8.6)),fill=col)    # tronco inclinado
        d.ellipse(P(*[(x+flip*(3.2-.9)*u,y+(-9.6)*u),(x+flip*(3.2+.9)*u,y+(-7.8)*u)]),fill=col)
        d.polygon(p((2.2,-6.8),(3.1,-5.2),(3.5,-5.6),(2.9,-7.2)),fill=col)     # brazo
        d.rectangle(P((x-1.3*u,y-4.7*u),(x+1.3*u,y-4.2*u)),fill=ROJO if False else col)
    else:
        d.polygon(p((-1,-4.5),(1,-4.5),(1.1,0),(-1.1,0)),fill=col)
        d.polygon(p((-1.4,-8.4),(1.4,-8.4),(1.2,-4.4),(-1.2,-4.4)),fill=col)
        d.ellipse(P((x-.9*u,y-10*u),(x+.9*u,y-8.3*u)),fill=col)
        if tipo=='kihon':  # puño adelante
            d.polygon(p((1,-7.8),(3.4,-7.4),(3.4,-6.9),(1,-7.0)),fill=col)
            d.polygon(p((-1,-7.6),(-2.2,-6.4),(-1.8,-6.0),(-.6,-7.0)),fill=col)
            d.polygon(p((-1,-4.5),(-3,0),(-2,0),(0,-4.5)),fill=col)
        if tipo=='rollo':
            d.polygon(p((1,-7.8),(1.8,-6),(1.4,-5.6),(.6,-7.2)),fill=col)
            d.rounded_rectangle(P(*[(x+flip*.9*u,y-6.4*u),(x+flip*2.5*u,y-5.5*u)]) if flip>0 else P(*[(x-2.5*u,y-6.4*u),(x-.9*u,y-5.5*u)]),radius=3*S,fill=ROJO)
def tejado(d,cx,y,w,h,col=TINTA,pisos=1):
    """Tejado de dos aguas con aleros curvados. y=línea de alero."""
    for k in range(pisos):
        ww=w*(1-.28*k); yy=y-k*h*1.15; hh=h
        pts=[]
        n=24
        for i in range(n+1):
            t=i/n; xx=cx-ww/2+ww*t; yv=yy-hh*(1-abs(2*t-1)**1.8)*0+0
            pts.append((xx,yy+ (hh*0.55)*(abs(2*t-1)**3)*-1*-1*-1*0))
        left=cx-ww/2;right=cx+ww/2
        d.polygon(P((left-w*.07,yy+hh*.05),(left+ww*.12,yy-hh*.45),(cx-ww*.2,yy-hh),(cx+ww*.2,yy-hh),(right-ww*.12,yy-hh*.45),(right+w*.07,yy+hh*.05),(right-ww*.05,yy+hh*.25),(left+ww*.05,yy+hh*.25)),fill=col)
        d.rectangle(P((left+ww*.08,yy+hh*.25),(right-ww*.08,yy+hh*.25+hh*.45)),fill=col if k==0 else col)
def cinta_rollo_pared(d,x0,x1,y,col=AGUA): d.rectangle(P((x0,y),(x1,y+8)),fill=col)
def rollo_abierto(d,x0,x1,y0,y1):
    d.rectangle(P((x0,y0),(x1,y1)),fill=(234,226,210),outline=TINTA,width=3*S)
    for x in (x0,x1):
        d.rounded_rectangle(P((x-16,y0-16),(x+16,y1+16)),radius=14*S,fill=(120,84,52),outline=TINTA,width=3*S)
def pétalos(d,n=26,seed=1,zona=(80,980,420,900)):
    r=random.Random(seed)
    for _ in range(n):
        x=r.randint(zona[0],zona[1]);y=r.randint(zona[2],zona[3]);a=r.random()*6;s=r.randint(9,18)
        d.polygon(P((x,y),(x+s*math.cos(a),y+s*math.sin(a)*.6-s*.4),(x+s*1.6*math.cos(a+.5),y+s*math.sin(a+.5))),fill=ROJO)
def llama(d,cx,base,h,w,col):
    pts=[(cx-w/2,base),(cx-w*.5,base-h*.4),(cx-w*.2,base-h*.55),(cx-w*.3,base-h*.85),(cx,base-h),(cx+w*.1,base-h*.6),(cx+w*.3,base-h*.75),(cx+w*.5,base-h*.35),(cx+w/2,base)]
    d.polygon(P(*pts),fill=col)
def ciudad(d,x0,x1,base,seed=2):
    r=random.Random(seed);x=x0
    while x<x1:
        w=r.randint(40,90);h=r.randint(60,230);d.rectangle(P((x,base-h),(x+w,base)),fill=GRIS)
        if r.random()<.3: d.polygon(P((x,base-h),(x+w/2,base-h-30),(x+w,base-h)),fill=GRIS)
        x+=w+r.randint(0,12)
def suelo(d,y,col=AGUA): d.rectangle(P((0,y),(1080,y+10)),fill=col)
# ---------- ilustraciones (zona y 380-920) ----------
def ilu(n,d):
    if n==1:
        rollo_abierto(d,120,960,430,860)
        d.line(P((540,430),(540,860)),fill=AGUA,width=2*S)
        tejado(d,290,640,300,95,TINTA,2); d.rectangle(P((200,660),(380,780)),fill=TINTA)   # castillo
        tejado(d,790,690,280,70,TINTA,1); d.rectangle(P((700,705),(880,790)),fill=TINTA)   # dōjō
        d.rectangle(P((770,730),(810,790)),fill=PAPEL)
        persona(d,540,900,250,'rei',TINTA)
    if n==2:
        suelo(d,880)
        tejado(d,540,520,620,110,TINTA,2); d.rectangle(P((300,540),(780,640)),fill=TINTA)
        for i in range(6): d.rectangle(P((330+i*80,560),(350+i*80,640)),fill=PAPEL)
        for fila,(yy,hh) in enumerate([(760,150),(880,170)]):
            for i in range(7): persona(d,150+i*130+(fila*40),yy+ (0 if fila else 0),hh,'kihon',GRIS if fila==0 else TINTA)
    if n==3:
        ciudad(d,0,1080,880)
        suelo(d,880,AGUA)
        persona(d,420,890,480,'rollo',TINTA)
        rollo_abierto(d,640,980,640,720) if False else None
        for i in range(3): d.rounded_rectangle(P((700+i*60,560+i*40),(740+i*60,780+i*20)),radius=8*S,fill=(234,226,210),outline=TINTA,width=3*S)
    if n==4:
        d.ellipse(P((230,560),(850,790)),fill=(150,104,66),outline=TINTA,width=4*S)
        d.ellipse(P((290,585),(790,765)),fill=(168,122,82))
        pos=[(300,540),(440,500),(640,500),(780,540),(240,690),(840,690),(380,830),(700,830)]
        for i,(x,y) in enumerate(pos):
            persona(d,x,y+70,170,'de pie',TINTA,1)
        # asiento vacío (contorno punteado, junto al borde frontal)
        for a in range(0,360,18):
            pass
        d.rounded_rectangle(P((505,815),(575,875)),radius=10*S,outline=ROJO,width=5*S)
        d.text((540*S-d.textlength("?",font=F(46))/2,822*S),"?",font=F(46),fill=ROJO)
        for i in range(5): d.rounded_rectangle(P((420+i*45,650+(i%2)*14),(450+i*45,670+(i%2)*14)),radius=3*S,fill=PAPEL)  # papeles sin texto
    if n==5:
        suelo(d,900)
        d.rectangle(P((250,610),(830,900)),fill=TINTA)
        tejado(d,540,610,720,120,TINTA,1)
        d.rectangle(P((420,690),(660,900)),fill=PAPEL)
        d.line(P((540,690),(540,900)),fill=TINTA,width=4*S)
        for x in (330,750): d.rectangle(P((x-40,720),(x+40,860)),fill=(70,66,60))
        # linterna
        d.line(P((540,520),(540,610)),fill=TINTA,width=4*S) if False else None
        for x in (190,890):
            d.line(P((x,500),(x,560)),fill=TINTA,width=4*S)
            d.rounded_rectangle(P((x-34,560),(x+34,680)),radius=20*S,fill=ROJO,outline=TINTA,width=4*S)
            d.line(P((x-34,590),(x+34,590)),fill=TINTA,width=3*S);d.line(P((x-34,650),(x+34,650)),fill=TINTA,width=3*S)
    if n==6:
        suelo(d,900,AGUA)
        d.rectangle(P((250,640),(830,900)),fill=TINTA); 
        tejado(d,540,640,720,120,TINTA,1)
        for cx,h,w in [(300,420,150),(540,560,230),(780,440,160),(420,330,110),(660,350,120)]: llama(d,cx,900,h,w,ROJO)
        for cx,h,w in [(540,330,120),(330,250,70),(760,260,80)]: llama(d,cx,900,h,w,PAPEL)
        r=random.Random(5)
        for _ in range(30): x=r.randint(200,880);y=r.randint(330,620);d.ellipse(P((x,y),(x+8,y+8)),fill=ROJO)
    if n==7:
        suelo(d,900)
        d.rectangle(P((180,520),(900,900)),fill=GRIS)
        d.polygon(P((140,520),(540,430),(940,520)),fill=TINTA)
        for i in range(5):
            for j in range(2): d.rectangle(P((230+i*140,570+j*130),(290+i*140,650+j*130)),fill=PAPEL)
        d.rectangle(P((810,700),(880,900)),fill=TINTA)            # puerta lateral
        d.rectangle(P((822,712),(868,900)),fill=(70,66,60))
        persona(d,720,895,300,'de pie',TINTA,1)
    if n==8:
        d.ellipse(P((290,430),(790,930)),outline=TINTA,width=8*S)
        d.ellipse(P((330,470),(750,890)),fill=TINTA)
        # emblema genérico: círculo rojo + dos barras (no logo JKA)
        d.ellipse(P((440,580),(640,780)),fill=ROJO)
        d.rectangle(P((400,800),(680,820)),fill=PAPEL)
        d.rectangle(P((450,840),(630,856)),fill=PAPEL)
        txt_c(d,'ASOCIACIÓN',540,515,F(40,FM),PAPEL)
    if n==9:
        suelo(d,900)
        persona(d,540,900,520,'rei',TINTA)
        pétalos(d,40,9,(100,980,400,880))
        d.rounded_rectangle(P((820,820),(1000,868)),radius=24*S,fill=(234,226,210),outline=TINTA,width=4*S)   # rollo que se cierra
        d.ellipse(P((790,812),(850,876)),fill=(120,84,52),outline=TINTA,width=4*S)
    if n==10:
        suelo(d,900)
        d.rounded_rectangle(P((400,700),(900,860)),radius=70*S,fill=(234,226,210),outline=TINTA,width=5*S)
        d.ellipse(P((360,690),(480,870)),fill=(120,84,52),outline=TINTA,width=5*S)
        d.ellipse(P((820,690),(940,870)),fill=(120,84,52),outline=TINTA,width=5*S)
        d.rectangle(P((600,700),(680,860)),fill=ROJO)
        persona(d,540,690,330,'rei',TINTA) if False else persona(d,200,900,340,'rei',TINTA,1)
        pétalos(d,16,4,(250,980,420,680))
# ---------- cinta inferior ----------
HITOS=[1921,1922,1936,1939,1945,'45-52',1948,1957]
def cinta(d,actual,cap):
    y=1262; x0,x1=70,1010
    d.rectangle(P((30,y-50),(1050,y+58)),fill=(234,226,210),outline=TINTA,width=3*S)
    for x in (30,1050): d.rounded_rectangle(P((x-12,y-62),(x+12,y+70)),radius=10*S,fill=(120,84,52),outline=TINTA,width=3*S)
    X=lambda a:x0+(a-1921)/36*(x1-x0)
    d.line(P((x0,y),(x1,y)),fill=TINTA,width=3*S)
    for a in range(1921,1958):
        h=14 if a%5 else 24
        d.line(P((X(a),y),(X(a),y-h)),fill=GRIS,width=2*S)
    for a in (1921,1930,1940,1950,1957):
        txt_c(d,str(a),X(a),y+10,F(22,FM),GRIS)
    hitos=[1921,1922,1936,1939,1945,1948.5,1957]
    for a in hitos: d.ellipse(P((X(a)-7,y-7),(X(a)+7,y+7)),fill=TINTA)
    if actual:
        xa,xb=actual
        d.rounded_rectangle(P((X(xa)-12,y-14),(X(xb)+12,y+14)),radius=14*S,fill=ROJO)
        txt_c(d,cap,(X(xa)+X(xb))/2,y-48,F(24),ROJO)
# ---------- diapositivas ----------
DIAS={
 1:dict(fecha='36',txt=['36 años.','De Okinawa a Tokio.','Desliza.'],sub='1921–1957',act=(1921,1957),cap='1921–1957'),
 2:dict(fecha='1921',txt=['1921. Funakoshi dirige una exhibición en el castillo de Shuri.'],lab='Según fuentes',act=(1921,1921)),
 3:dict(fecha='1922',txt=['1922. Funakoshi presenta el karate en Tokio.'],lab='Seguro',act=(1922,1922)),
 4:dict(fecha='1936',txt=['1936. Naha debate cómo escribir «karate»; no se decide nada.'],lab='Según fuentes',act=(1936,1936)),
 5:dict(fecha='1939',peq='29 ene',txt=['29 ene 1939. Se inaugura en Tokio el dōjō Shōtōkan.'],lab='Seguro',act=(1939,1939)),
 6:dict(fecha='1945',txt=['1945. Arde el dōjō Shōtōkan en los bombardeos.'],lab='Seguro',act=(1945,1945)),
 7:dict(fecha='1945–52',txt=['1945–52. Ocupación: el karate sobrevive en clubes universitarios sin reconocimiento.'],lab='Según fuentes',act=(1945,1952)),
 8:dict(fecha='1948–49',txt=['1948–49. Nace la JKA; la propia JKA da dos fechas.'],lab='Según fuentes',act=(1948,1949)),
 9:dict(fecha='1957',txt=['26 abr 1957. Muere Gichin Funakoshi, a los 88 años.'],lab='Seguro',act=(1957,1957)),
 10:dict(fecha='36',txt=['36 años, de 1921 a 1957.','¿Qué hito te sorprende más?'],act=(1921,1957),cap='36 años'),
}
def etiqueta(d,s,x,y):
    f=F(36); w=d.textlength(s,font=f)/S+60; h=62
    if s=='Seguro':
        d.rounded_rectangle(P((x,y),(x+w,y+h)),radius=31*S,fill=TINTA); d.text(((x+30)*S,(y+8)*S),s,font=f,fill=PAPEL)
    else:
        d.rounded_rectangle(P((x,y),(x+w,y+h)),radius=31*S,outline=TINTA,width=4*S); d.text(((x+30)*S,(y+8)*S),s,font=f,fill=TINTA)
def hacer(n):
    c=DIAS[n]; im=papel(); d=ImageDraw.Draw(im)
    big=c['fecha']; sz=330 if len(big)<=2 else (260 if len(big)==4 else 190)
    if n in (1,10): sz=400
    f=F(sz); w=d.textlength(big,font=f)/S
    ytop=-30 if n not in (1,10) else -70
    d.text((70*S,ytop*S),big,font=f,fill=ROJO)
    if c.get('peq'): d.text((78*S,300*S),c['peq'],font=F(46,FM),fill=TINTA)
    if n==1: d.text((620*S,215*S),'años',font=F(90),fill=TINTA) if False else None
    ilu(n,d)
    # texto
    y=930; big_q=(n==10)
    for i,l in enumerate(c['txt']):
        fs=60 if (n in(1,10) and i==len(c['txt'])-1 and n==10) or n==1 else 46
        if n==10 and i==1: fs=64
        if n==1: fs=62 if i<2 else 52
        f2=F(fs,FB if (n==1 or (n==10 and i==1)) else FM)
        for ln in wrap(d,l,f2,960):
            d.text((60*S,y*S),ln,font=f2,fill=(TINTA if not(n==1 and i==2) else ROJO)); y+=int(fs*1.25)
    if n==1: d.text((60*S,(y+4)*S),c['sub'],font=F(40,FM),fill=GRIS)
    if c.get('lab'): etiqueta(d,c['lab'],60,y+8)
    cinta(d,c['act'],c.get('cap','')) if n in (1,10) else cinta(d,c['act'],'')
    im=im.resize((1080,1350),Image.LANCZOS); im.save(f'../d{n:02d}.png'); return im
if __name__=='__main__':
    ims=[hacer(i) for i in range(1,11)]
    h=Image.new('RGB',(5*360+60,2*450+60),(255,255,255))
    for i,im in enumerate(ims): h.paste(im.resize((360,450),Image.LANCZOS),(10+(i%5)*370,10+(i//5)*460))
    h.save('../hoja.png')
