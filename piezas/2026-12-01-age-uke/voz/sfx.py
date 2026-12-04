# SFX y cama musical sintetizados con numpy (sin derechos). Salida: voz/fondo.wav (30 s, 48 kHz estéreo)
import numpy as np, scipy.signal as sg, scipy.io.wavfile as w
sr=48000; N=30*sr; o=np.zeros(N); rng=np.random.default_rng(7)
def add(t,x,g=1):
    i=int(t*sr); x=x[:max(N-i,0)]; o[i:i+len(x)]+=g*x
T=lambda d: np.arange(int(d*sr))/sr
def tick(): t=T(.05); return np.sin(2*np.pi*1500*t)*np.exp(-t/.012)
def snap():
    t=T(.12); x=rng.standard_normal(len(t)); b,a=sg.butter(2,[1500/(sr/2),6000/(sr/2)],'band')
    return sg.lfilter(b,a,x)*np.exp(-t/.02)*1.5+np.sin(2*np.pi*140*t)*np.exp(-t/.04)
def fiu():
    t=T(.28); f=2200-1500*t/.28; ph=2*np.pi*np.cumsum(f)/sr
    return np.sin(ph)*np.hanning(len(t))*.6
# cama: acorde suave la-mi-do# + pulso ligero, fundido antes de 26 s
t=T(30); pad=sum(np.sin(2*np.pi*f*t+p) for f,p in ((110,0),(164.8,1),(220,2),(277.2,3)))*.06
pad*=(0.8+0.2*np.sin(2*np.pi*t/7.5))
pulso=np.zeros(N)
for k in np.arange(0.5,26,0.75):
    i=int(k*sr); tt=T(.25); pulso[i:i+len(tt)]+=np.sin(2*np.pi*98*tt)*np.exp(-tt/.07)*.12
env=np.clip(np.minimum(t/1.5,(26.5-t)/2.5),0,1)
o+= (pad+pulso)*env
for k in (8.1,11.3,14.3,16.7): add(k,tick(),.35)
add(.45,snap(),.9); add(2.95,snap(),.9); add(5.8,fiu(),.5); add(19.5,fiu(),.4)
o/=np.abs(o).max(); o*=.6
w.write('/home/claude/karate-emaki/piezas/2026-12-01-age-uke/voz/fondo.wav',sr,(np.stack([o,o],1)*32767).astype(np.int16))
