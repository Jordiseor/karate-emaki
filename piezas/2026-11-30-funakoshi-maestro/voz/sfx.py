# SFX y música sintetizados con numpy (propios, sin derechos). Salida: sfx.wav estéreo 48 kHz, 25 s
import numpy as np, scipy.signal as sg, scipy.io.wavfile as w
sr=48000; D=25; N=sr*D; rng=np.random.default_rng(7)
o=np.zeros(N); m=np.zeros(N)
def add(buf,t,x,g=1):
    i=int(t*sr); x=x[:N-i]; buf[i:i+len(x)]+=g*x
def filt(x,lo=None,hi=None):
    if lo and hi: b,a=sg.butter(2,[lo/(sr/2),hi/(sr/2)],'band')
    elif hi: b,a=sg.butter(2,hi/(sr/2))
    else: b,a=sg.butter(2,lo/(sr/2),'high')
    return sg.lfilter(b,a,x)
def chalk(d):  # trazos de tiza: ruido agudo con rascado
    n=int(d*sr); t=np.arange(n)/sr; x=filt(rng.standard_normal(n),3000,9000)
    return x*(0.5+0.5*np.sin(2*np.pi*14*t)**2)*np.hanning(n)
def thud(g=1):
    n=int(.35*sr); t=np.arange(n)/sr
    return (np.sin(2*np.pi*(110-50*t)*t)*np.exp(-t/.09)+.3*filt(rng.standard_normal(n),hi=400)*np.exp(-t/.04))*g
def cricket(d):
    n=int(d*sr); t=np.arange(n)/sr; x=np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*55*t)>0.3)*(np.sin(2*np.pi*2.2*t)>-0.2)
    return x*np.hanning(n)
def wind(d):
    n=int(d*sr); return filt(rng.standard_normal(n),200,900)*np.hanning(n)*(0.6+0.4*np.sin(2*np.pi*.4*np.arange(n)/sr))
def murmur(d):
    n=int(d*sr); t=np.arange(n)/sr; x=filt(rng.standard_normal(n),250,1400)
    return x*(0.6+0.4*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.9*t))*np.hanning(n)
def pop(): 
    n=int(.12*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*(700-1500*t)*t)*np.exp(-t/.03)
# tiza
for t0,d in ((.2,1.0),(3.3,.9),(4.5,.8),(21.3,1.2),(23.6,.5)): add(o,t0,chalk(d),.25)
add(o,1.5,thud(),.7); add(o,21.0,thud(),.8)
add(o,7.0,cricket(3.5),.05); add(o,7.0,wind(3.5),.35); add(o,9.9,thud(.5),.3)
add(o,10.6,pop(),.0)
add(o,14.5,murmur(3.0),.35)
for k in range(3): add(o,18.2+k*.4,thud(.3),.0)
add(o,20.0,thud(.4),.5)
# música: acordes suaves Am-F-C-G, lentos, con ascenso a partir de 21 s
acordes=[(220,261.6,329.6),(174.6,220,261.6),(261.6,329.6,392),(196,246.9,293.7)]
t=np.arange(N)/sr
for i in range(0,D,5):
    ac=acordes[(i//5)%4]; seg=np.zeros(N)
    for f in ac:
        seg+=np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t)
    env=np.clip((t-i)/1.5,0,1)*np.clip((i+5.8-t)/1.5,0,1); m+=seg*env
m*=(0.5+0.5*np.clip((t-21)/2,0,1)*1.0)
m=filt(m,hi=2500)
m*=np.clip(t/1,0,1)*np.clip((D-t)/1.0,0,1)
m/=np.abs(m).max(); o/=max(np.abs(o).max(),1e-9)
w.write('music.wav',sr,(m*.5*32767).astype(np.int16)); w.write('sfx.wav',sr,(o*.6*32767).astype(np.int16))
