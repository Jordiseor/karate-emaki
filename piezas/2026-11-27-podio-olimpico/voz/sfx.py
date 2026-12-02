#!/usr/bin/env python3
"""Música y SFX sintetizados con numpy (sin derechos, sin himnos). Salida: voz/fondo.wav (mono 48 kHz, 35 s)."""
import numpy as np, wave
SR=48000; N=35*SR; t=np.arange(N)/SR
rng=np.random.default_rng(7)
def env(a,d,n): # golpe: ataque a, caída exp d
    x=np.arange(n)/SR; return np.minimum(x/a,1)*np.exp(-x/d)
def put(buf,s,at,g=1):
    i=int(at*SR); j=min(i+len(s),len(buf)); buf[i:j]+=g*s[:j-i]
def tono(f,dur,d=0.2,a=0.003):
    n=int(dur*SR); x=np.arange(n)/SR; return np.sin(2*np.pi*f*x)*env(a,d,n)
# música: pad cálido (Am-F-C-G, 4 compases de 4 s... ) + pulso suave a 90 bpm
acordes=[(110,164.8,220,261.6),(87.3,130.8,174.6,220),(130.8,196,261.6,329.6),(98,146.8,196,246.9)]
mus=np.zeros(N)
for k in range(9):
    ac=acordes[k%4]; s=np.zeros(int(5*SR)); x=np.arange(len(s))/SR
    for f in ac: s+=np.sin(2*np.pi*f*x)+0.3*np.sin(2*np.pi*2*f*x)
    s*=np.minimum(x/1.0,1)*np.minimum((5-x)/1.0,1)*0.06; put(mus,s,k*4)
beat=60/90
for b in range(int(35/beat)):
    put(mus,tono(55,0.3,0.12,0.004),b*beat,0.35)
    put(mus,tono(880,0.1,0.03)*0.05,b*beat+beat/2)
# acentos ascendentes en 0 y 23.5
for at in (0.0,23.5):
    for q,f in enumerate((330,440,660)): put(mus,tono(f,1.2,0.5,0.01),at+q*0.12,0.12)
g=np.ones(N)
g*=np.interp(t,[0,0.3,26.5,29.0,35],[0.9,1,1,0,0])   # baja y desaparece en el plano 8; nada en el plano 9
g[t>=31.5]=0
fx=np.zeros(N)
def shing(at): 
    for f in (2400,3200,4800): put(fx,tono(f,0.7,0.18,0.001),at,0.07)
shing(0.3)
for at in (12.0,13.7): # pasos en tatami
    n=int(0.25*SR); r=rng.standard_normal(n); r=np.convolve(r,np.ones(40)/40,'same'); put(fx,r*env(0.004,0.05,n)*3+tono(70,0.25,0.07),at,0.5)
def ticks(a,b,step=0.045):
    for at in np.arange(a,b,step): put(fx,tono(1800,0.03,0.008,0.001),at,0.06)
ticks(15.2,16.4); ticks(21.2,22.4)
put(fx,tono(1200,1.5,0.5,0.001)+0.5*tono(2400,1.5,0.35,0.001),20.4,0.12)  # campana de saludo
put(fx,tono(1500,1.0,0.3,0.001),17.3,0.1) # medalla cae
for at in np.arange(23.6,25.0,0.02): # confeti
    n=int(0.04*SR); put(fx,rng.standard_normal(n)*env(0.001,0.01,n),at,0.05*rng.random())
n=int(3.5*SR); x=np.arange(n)/SR; sweep=np.sin(2*np.pi*(300*x-60*x*x))*np.minimum(x/0.3,1)*np.exp(-x/1.5)*0.12
put(fx,sweep,27.0)
y=mus*g+fx; y/=max(1,np.abs(y).max()*1.05)
w=wave.open('voz/fondo.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes()); w.close()
