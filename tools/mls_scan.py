import wave, json, numpy as np, warnings
warnings.filterwarnings("ignore")
from piper import PiperVoice, SynthesisConfig
v=PiperVoice.load("tools/voices/de_DE-mls-medium.onnx")
text="Guten Abend! Haben Sie noch Karten für die Vorstellung heute um acht?"
res=[]
def f0(x,sr):
    x=x.astype(float); fr=int(sr*.04); hop=int(sr*.01); vals=[]
    for i in range(0,len(x)-fr,hop):
        seg=x[i:i+fr]; seg=seg-seg.mean()
        if np.sqrt((seg**2).mean())<500: continue
        ac=np.correlate(seg,seg,'full')[fr-1:]
        lo,hi=int(sr/400),int(sr/70)
        k=lo+np.argmax(ac[lo:hi])
        if ac[k]>0.4*ac[0]: vals.append(sr/k)
    return float(np.median(vals)) if vals else 0
for sid in range(236):
    fn=f"tools/samples/mls/{sid}.wav"
    with wave.open(fn,"wb") as w: v.synthesize_wav(text,w,syn_config=SynthesisConfig(speaker_id=sid))
    with wave.open(fn) as w: sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16)
    res.append((sid,round(f0(x,sr)),round(len(x)/sr,2)))
json.dump(res,open("tools/samples/mls/f0.json","w"))
m=[r for r in res if 0<r[1]<145]; f=[r for r in res if r[1]>185]
print("male",len(m),"female",len(f),"total",len(res))
