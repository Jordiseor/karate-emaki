import numpy as np, scipy.signal as sg, scipy.io.wavfile as w
sr=48000; D=30; N=D*sr; o=np.zeros(N); rng=np.random.default_rng(7)
def add(t,x,g=1):
    i=int(t*sr); x=x[:max(N-i,0)]; o[i:i+len(x)]+=g*x
T=lambda d: np.arange(int(d*sr))/sr
def thud():
    t=T(.35); return np.sin(2*np.pi*(70+60*np.exp(-t/.04))*t)*np.exp(-t/.09)
def whoosh():
    t=T(.4); b,a=sg.butter(2,[500/(sr/2),3500/(sr/2)],'band'); return sg.lfilter(b,a,rng.standard_normal(len(t)))*np.sin(np.pi*t/.4)**2*.5
def tick():
    t=T(.05); return np.sin(2*np.pi*1500*t)*np.exp(-t/.012)*.5
t=T(D); pad=sum(np.sin(2*np.pi*f*t+p) for f,p in ((98,0),(146.8,1),(196,2),(246.9,3)))*.05
pad*=0.8+0.2*np.sin(2*np.pi*t/7.5)
o+=pad*np.clip(np.minimum(t/1.5,(27.0-t)/2.0),0,1)
for f in (45,285,635): add(f/30,thud(),.9)
for f in (330,435,765): add(f/30,whoosh(),.6)
for f in (100,175,545,555,720): add(f/30,tick(),.6)
add(24.0,thud(),1.0); add(26.0,whoosh(),.5)
o/=np.abs(o).max(); o*=.6
w.write('/home/claude/karate-emaki/piezas/2026-12-04-itosu/voz/fondo.wav',sr,(np.stack([o,o],1)*32767).astype(np.int16))
