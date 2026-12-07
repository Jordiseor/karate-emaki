# SFX y cama sintetizados con numpy (sin derechos). Salida: voz/fondo.wav (25 s, 48 kHz)
import numpy as np, scipy.signal as sg, scipy.io.wavfile as w
sr=48000; N=25*sr; o=np.zeros(N); rng=np.random.default_rng(11)
def add(t,x,g=1):
    i=int(t*sr); x=x[:max(N-i,0)]; o[i:i+len(x)]+=g*x
T=lambda d: np.arange(int(d*sr))/sr
def tap():
    t=T(.12); x=rng.standard_normal(len(t)); b,a=sg.butter(2,[300/(sr/2),2500/(sr/2)],'band')
    return sg.lfilter(b,a,x)*np.exp(-t/.025)+np.sin(2*np.pi*110*t)*np.exp(-t/.05)
def ding():
    t=T(.5); return (np.sin(2*np.pi*1320*t)+.4*np.sin(2*np.pi*1980*t))*np.exp(-t/.12)*.5
def clic():
    t=T(.05); return np.sin(2*np.pi*1500*t)*np.exp(-t/.012)
t=T(25); pad=sum(np.sin(2*np.pi*f*t+p) for f,p in ((110,0),(164.8,1),(220,2),(277.2,3)))*.05
pad*=(0.8+0.2*np.sin(2*np.pi*t/7.5))
o+=pad*np.clip(np.minimum(t/1.5,(22.5-t)/2.5),0,1)
add(1.4,tap(),.8); add(9.9,ding(),.5); add(24.0,clic(),.5)
o/=np.abs(o).max(); o*=.6
w.write('/home/claude/karate-emaki/piezas/2026-11-30-kiba-dachi/voz/fondo.wav',sr,(np.stack([o,o],1)*32767).astype(np.int16))
